import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Injectable,
  Module,
  NotFoundException,
  Param,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiTags } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString } from "class-validator";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { MediaCategory, UserRole } from "@prisma/client";
import { PrismaService } from "../../prisma/prisma.module";
import {
  AuthModule,
  CurrentUser,
  JwtAuthGuard,
  JwtPayload,
  Roles,
  RolesGuard,
} from "../auth/auth.module";

const ALLOWED_PUBLIC_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "video/mp4",
  "video/webm",
  "application/pdf",
]);

const ALLOWED_PUBLIC_EXT = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".mp4",
  ".webm",
  ".pdf",
]);

const ALLOWED_PRIVATE_MIME = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const ALLOWED_PRIVATE_EXT = new Set([".pdf", ".jpg", ".jpeg", ".png", ".webp"]);

function assertAllowedUpload(fileName: string, mimeType: string, isPrivate = false) {
  const lowerName = (fileName || "").toLowerCase();
  const dotIdx = lowerName.lastIndexOf(".");
  const ext = dotIdx >= 0 ? lowerName.slice(dotIdx) : "";
  const normalizedMime = (mimeType || "").toLowerCase().split(";")[0].trim();

  const allowedMime = isPrivate ? ALLOWED_PRIVATE_MIME : ALLOWED_PUBLIC_MIME;
  const allowedExt = isPrivate ? ALLOWED_PRIVATE_EXT : ALLOWED_PUBLIC_EXT;

  if (!allowedMime.has(normalizedMime) || !allowedExt.has(ext)) {
    throw new BadRequestException(
      "ფაილის ტიპი აკრძალულია. დაშვებულია მხოლოდ JPG, PNG, WebP, MP4, WebM და PDF ფაილები."
    );
  }
}

interface UploadedMediaFile {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

export class PresignUploadDto {
  @IsString()
  fileName: string;

  @IsString()
  mimeType: string;

  @IsInt()
  sizeBytes: number;

  @IsEnum(MediaCategory)
  @IsOptional()
  category?: MediaCategory = MediaCategory.GENERAL;

  @IsBoolean()
  @IsOptional()
  isPrivate?: boolean = false;

  @IsString()
  @IsOptional()
  sectorKey?: string;

  @IsString()
  @IsOptional()
  altGe?: string;

  @IsString()
  @IsOptional()
  altEn?: string;
}

@Injectable()
export class MediaService {
  private readonly s3: S3Client;
  private readonly publicBucket: string;
  private readonly privateBucket: string;

  constructor(private readonly prisma: PrismaService) {
    this.publicBucket = process.env.S3_BUCKET_PUBLIC || "smartplayer-public";
    this.privateBucket = process.env.S3_BUCKET_PRIVATE || "smartplayer-private";

    this.s3 = new S3Client({
      region: process.env.S3_REGION || "us-east-1",
      endpoint: process.env.S3_ENDPOINT || "http://localhost:9000",
      forcePathStyle: true,
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY || "minioadmin",
        secretAccessKey: process.env.S3_SECRET_KEY || "change_me_minio_secret",
      },
    });
  }

  async createPresignedUpload(dto: PresignUploadDto) {
    assertAllowedUpload(dto.fileName, dto.mimeType, Boolean(dto.isPrivate));
    const safeName = dto.fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
    const folder = dto.category?.toLowerCase() || "general";
    const fileKey = `${folder}/${Date.now()}-${safeName}`;
    const bucket = dto.isPrivate ? this.privateBucket : this.publicBucket;

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: fileKey,
      ContentType: dto.mimeType,
    });

    const uploadUrl = await getSignedUrl(this.s3, command, { expiresIn: 900 });
    const mediaBase =
      process.env.NEXT_PUBLIC_MEDIA_BASE_URL ||
      `${process.env.S3_ENDPOINT || "http://localhost:19000"}/${this.publicBucket}`;
    const publicUrl = dto.isPrivate ? null : `${mediaBase}/${fileKey}`;

    const asset = await this.prisma.mediaAsset.create({
      data: {
        fileKey,
        publicUrl,
        fileName: dto.fileName,
        mimeType: dto.mimeType,
        sizeBytes: dto.sizeBytes,
        category: dto.category ?? MediaCategory.GENERAL,
        sectorKey: dto.sectorKey,
        altGe: dto.altGe,
        altEn: dto.altEn,
      },
    });

    return { uploadUrl, asset };
  }

  async uploadFileDirect(
    file: UploadedMediaFile,
    category: MediaCategory = MediaCategory.GENERAL,
    sectorKey?: string
  ) {
    if (!file || !file.buffer) {
      throw new BadRequestException("ფაილი არ არის მიმაგრებული.");
    }
    assertAllowedUpload(file.originalname, file.mimetype, false);
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    const folder = category.toLowerCase();
    const fileKey = `${folder}/${Date.now()}-${safeName}`;

    await this.s3.send(
      new PutObjectCommand({
        Bucket: this.publicBucket,
        Key: fileKey,
        Body: file.buffer,
        ContentType: file.mimetype || "application/octet-stream",
      })
    );

    const mediaBase =
      process.env.NEXT_PUBLIC_MEDIA_BASE_URL ||
      `${process.env.S3_ENDPOINT || "http://localhost:19000"}/${this.publicBucket}`;
    const publicUrl = `${mediaBase}/${fileKey}`;

    return this.prisma.mediaAsset.create({
      data: {
        fileKey,
        publicUrl,
        fileName: file.originalname,
        mimeType: file.mimetype || "application/octet-stream",
        sizeBytes: file.size,
        category,
        sectorKey: sectorKey || undefined,
      },
    });
  }

  async getPrivateDownloadUrl(fileKey: string, user: JwtPayload) {
    const cleanedKey = (fileKey || "").trim();
    if (!cleanedKey || cleanedKey.includes("..") || cleanedKey.startsWith("/")) {
      throw new BadRequestException("არავალიდური ფაილის გასაღები.");
    }

    const isStaff = (
      [
        UserRole.SUPER_ADMIN,
        UserRole.SALES_MANAGER,
        UserRole.SUPPORT_AGENT,
      ] as UserRole[]
    ).includes(user.role);

    if (!isStaff) {
      if (!user.companyId) {
        throw new ForbiddenException("ამ ფაილზე წვდომა აკრძალულია.");
      }

      const canSeeBilling = user.role !== UserRole.CLIENT_MEMBER;
      const [ownedInvoice, ownedAttachment] = await Promise.all([
        canSeeBilling
          ? this.prisma.invoice.findFirst({
              where: { companyId: user.companyId, pdfFileKey: cleanedKey },
              select: { id: true },
            })
          : Promise.resolve(null),
        this.prisma.ticketMessage.findFirst({
          where: {
            attachmentKeys: { has: cleanedKey },
            ticket: { companyId: user.companyId },
          },
          select: { id: true },
        }),
      ]);

      if (!ownedInvoice && !ownedAttachment) {
        throw new ForbiddenException("სხვის პრივატულ დოკუმენტზე წვდომა აკრძალულია.");
      }
    }

    const command = new GetObjectCommand({
      Bucket: this.privateBucket,
      Key: cleanedKey,
    });
    return getSignedUrl(this.s3, command, { expiresIn: 600 });
  }

  async listAssets(category?: MediaCategory) {
    return this.prisma.mediaAsset.findMany({
      where: {
        publicUrl: { not: null },
        ...(category ? { category } : {}),
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async deleteAsset(id: string) {
    const existing = await this.prisma.mediaAsset.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException("ფაილი ვერ მოიძებნა.");
    await this.prisma.mediaAsset.delete({ where: { id } });
    return { ok: true };
  }
}

@ApiTags("მედია-საცავი (S3 / MinIO ვიდეოები, ფოტოები, PDF)")
@Controller("media")
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Get("public")
  @ApiOperation({ summary: "საჯარო: მედია რესურსების სია კატეგორიის მიხედვით" })
  async listPublic(@Query("category") category?: MediaCategory) {
    const data = await this.mediaService.listAssets(category);
    return { ok: true, data };
  }

  @Post("admin/presign-upload")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(
    UserRole.SUPER_ADMIN,
    UserRole.CONTENT_MANAGER,
    UserRole.SALES_MANAGER
  )
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: S3/MinIO პირდაპირი ატვირთვის Presigned URL" })
  async presignUpload(@Body() dto: PresignUploadDto) {
    const data = await this.mediaService.createPresignedUpload(dto);
    return { ok: true, data };
  }

  @Post("admin/upload")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(
    UserRole.SUPER_ADMIN,
    UserRole.CONTENT_MANAGER,
    UserRole.SALES_MANAGER
  )
  @ApiBearerAuth()
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(
    FileInterceptor("file", {
      limits: { fileSize: 250 * 1024 * 1024 },
    })
  )
  @ApiOperation({ summary: "ადმინი: ფაილის პირდაპირი ატვირთვა S3/MinIO საცავში" })
  async uploadDirect(
    @UploadedFile() file: UploadedMediaFile,
    @Body("category") category?: MediaCategory,
    @Body("sectorKey") sectorKey?: string
  ) {
    const validCategory =
      category && Object.values(MediaCategory).includes(category)
        ? category
        : file?.mimetype?.startsWith("video/")
        ? MediaCategory.SECTOR_VIDEO
        : MediaCategory.PAGE_IMAGE;
    const data = await this.mediaService.uploadFileDirect(
      file,
      validCategory,
      sectorKey
    );
    return { ok: true, data };
  }

  @Get("private-download")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "დაცული PDF დოკუმენტის დროებითი ჩამოსატვირთი ბმული" })
  async getPrivateDownload(
    @Query("key") key: string,
    @CurrentUser() user: JwtPayload
  ) {
    const url = await this.mediaService.getPrivateDownloadUrl(key, user);
    return { ok: true, data: { url } };
  }

  @Delete("admin/:id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.CONTENT_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: მედია ჩანაწერის წაშლა" })
  async remove(@Param("id") id: string) {
    return this.mediaService.deleteAsset(id);
  }
}

@Module({
  imports: [AuthModule],
  controllers: [MediaController],
  providers: [MediaService],
  exports: [MediaService],
})
export class MediaModule {}
