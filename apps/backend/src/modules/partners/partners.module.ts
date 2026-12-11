import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Injectable,
  Module,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import { IsEmail, IsEnum, IsOptional, IsString } from "class-validator";
import {
  Locale,
  PartnerApplicationStatus,
  PartnerBusinessType,
  UserRole,
} from "@prisma/client";
import type { Request } from "express";
import { PrismaService } from "../../prisma/prisma.module";
import { escapeHtml, MailService, TurnstileService } from "../../common/common.module";
import { AuthModule, JwtAuthGuard, Roles, RolesGuard } from "../auth/auth.module";

export class ApplyPartnerDto {
  @IsString()
  companyName: string;

  @IsString()
  @IsOptional()
  taxId?: string;

  @IsString()
  contactPerson: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsString()
  @IsOptional()
  website?: string;

  @IsEnum(PartnerBusinessType)
  @IsOptional()
  businessType?: PartnerBusinessType = PartnerBusinessType.SYSTEM_INTEGRATOR;

  @IsString()
  @IsOptional()
  message?: string;

  @IsEnum(Locale)
  @IsOptional()
  locale?: Locale = Locale.ge;

  @IsString()
  @IsOptional()
  turnstileToken?: string;
}

export class UpdatePartnerStatusDto {
  @IsEnum(PartnerApplicationStatus)
  status: PartnerApplicationStatus;

  @IsString()
  @IsOptional()
  adminComment?: string;
}

@Injectable()
export class PartnersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mailService: MailService,
    private readonly turnstile: TurnstileService
  ) {}

  async apply(dto: ApplyPartnerDto, ip?: string) {
    const ok = await this.turnstile.verifyToken(dto.turnstileToken, ip);
    if (!ok) {
      throw new BadRequestException("უსაფრთხოების შემოწმება ვერ მოხერხდა.");
    }

    const app = await this.prisma.partnerApplication.create({
      data: {
        companyName: dto.companyName,
        taxId: dto.taxId,
        contactPerson: dto.contactPerson,
        email: dto.email,
        phone: dto.phone,
        website: dto.website,
        businessType: dto.businessType ?? PartnerBusinessType.SYSTEM_INTEGRATOR,
        message: dto.message,
        locale: dto.locale ?? Locale.ge,
      },
    });

    const targetEmail = process.env.LEAD_EMAIL_TO || "info.smartplayer@gmail.com";
    await this.mailService.sendEmail({
      to: targetEmail,
      replyTo: dto.email,
      subject: `[SmartPlayer.ge] პარტნიორობის განაცხადი — ${dto.companyName}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;padding:20px;border:1px solid #e7f5ff;border-radius:12px;">
          <h2 style="color:#0098ff;">ახალი პარტნიორული განაცხადი</h2>
          <p><strong>კომპანია:</strong> ${escapeHtml(dto.companyName)} (ს/კ: ${escapeHtml(dto.taxId) || "—"})</p>
          <p><strong>სფერო:</strong> ${escapeHtml(dto.businessType)}</p>
          <p><strong>საკონტაქტო პირი:</strong> ${escapeHtml(dto.contactPerson)}</p>
          <p><strong>ელ-ფოსტა:</strong> ${escapeHtml(dto.email)} | <strong>ტელეფონი:</strong> ${escapeHtml(dto.phone)}</p>
          <p><strong>ვებსაიტი:</strong> ${escapeHtml(dto.website) || "—"}</p>
          <p><strong>შეტყობინება:</strong> ${escapeHtml(dto.message) || "—"}</p>
        </div>
      `,
    });

    return app;
  }

  async listAll() {
    return this.prisma.partnerApplication.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  async updateApplication(id: string, dto: UpdatePartnerStatusDto) {
    return this.prisma.partnerApplication.update({
      where: { id },
      data: {
        status: dto.status,
        adminComment: dto.adminComment,
      },
    });
  }
}

@ApiTags("პარტნიორული პროგრამა (/partners)")
@Controller("partners")
export class PartnersController {
  constructor(private readonly partnersService: PartnersService) {}

  @Post("apply")
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @ApiOperation({ summary: "საჯარო: პარტნიორული პროგრამის განაცხადის გაგზავნა" })
  async apply(@Body() dto: ApplyPartnerDto, @Req() req: Request) {
    const data = await this.partnersService.apply(dto, req.ip);
    return { ok: true, data: { id: data.id } };
  }

  @Get("admin")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: პარტნიორული განაცხადების რეესტრი" })
  async listAll() {
    const data = await this.partnersService.listAll();
    return { ok: true, data };
  }

  @Patch("admin/:id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: პარტნიორული განაცხადის სტატუსის შეცვლა" })
  async update(@Param("id") id: string, @Body() dto: UpdatePartnerStatusDto) {
    const data = await this.partnersService.updateApplication(id, dto);
    return { ok: true, data };
  }
}

@Module({
  imports: [AuthModule],
  controllers: [PartnersController],
  providers: [PartnersService],
})
export class PartnersModule {}
