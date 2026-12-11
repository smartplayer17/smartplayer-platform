import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Injectable,
  Module,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import { IsEmail, IsEnum, IsObject, IsOptional, IsString } from "class-validator";
import { LeadStatus, LeadType, Locale, UserRole } from "@prisma/client";
import type { Request, Response } from "express";
import { randomBytes } from "crypto";
import bcrypt from "bcrypt";
import ExcelJS from "exceljs";
import { PrismaService } from "../../prisma/prisma.module";
import {
  AuditService,
  escapeHtml,
  MailService,
  TurnstileService,
} from "../../common/common.module";
import {
  AuthModule,
  CurrentUser,
  JwtAuthGuard,
  JwtPayload,
  Roles,
  RolesGuard,
} from "../auth/auth.module";

export class CreateLeadDto {
  @IsEnum(LeadType)
  @IsOptional()
  type?: LeadType = LeadType.CALLBACK;

  @IsEnum(Locale)
  @IsOptional()
  locale?: Locale = Locale.ge;

  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  companyName?: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsObject()
  @IsOptional()
  quizAnswers?: Record<string, string[]>;

  @IsString()
  @IsOptional()
  sourcePage?: string;

  @IsString()
  @IsOptional()
  turnstileToken?: string;
}

export class UpdateLeadStatusDto {
  @IsEnum(LeadStatus)
  status: LeadStatus;
}

export class AddLeadNoteDto {
  @IsString()
  comment: string;
}

export class ConvertLeadDto {
  @IsString()
  @IsOptional()
  taxId?: string;

  @IsString()
  @IsOptional()
  tempPassword?: string;
}

@Injectable()
export class LeadsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mailService: MailService,
    private readonly turnstile: TurnstileService,
    private readonly auditService: AuditService
  ) {}

  async createLead(dto: CreateLeadDto, ipAddress?: string) {
    const captchaOk = await this.turnstile.verifyToken(dto.turnstileToken, ipAddress);
    if (!captchaOk) {
      throw new BadRequestException("უსაფრთხოების შემოწმება ვერ მოხერხდა.");
    }

    const lead = await this.prisma.lead.create({
      data: {
        type: dto.type ?? LeadType.CALLBACK,
        locale: dto.locale ?? Locale.ge,
        name: dto.name,
        companyName: dto.companyName,
        email: dto.email,
        phone: dto.phone,
        quizAnswers: dto.quizAnswers ?? undefined,
        sourcePage: dto.sourcePage,
        ipAddress,
      },
    });

    const targetEmail = process.env.LEAD_EMAIL_TO || "info.smartplayer@gmail.com";
    const sentToTeam = await this.mailService.sendEmail({
      to: targetEmail,
      replyTo: dto.email,
      subject: `[SmartPlayer.ge] ახალი მოთხოვნა (${dto.type}) — ${dto.companyName || dto.name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;padding:20px;border:1px solid #e7f5ff;border-radius:12px;">
          <h2 style="color:#0098ff;margin-top:0;">ახალი B2B ლიდი / კონსულტაციის მოთხოვნა</h2>
          <p><strong>ტიპი:</strong> ${escapeHtml(dto.type)}</p>
          <p><strong>სახელი:</strong> ${escapeHtml(dto.name)}</p>
          <p><strong>კომპანია:</strong> ${escapeHtml(dto.companyName) || "—"}</p>
          <p><strong>ელ-ფოსტა:</strong> ${escapeHtml(dto.email)}</p>
          <p><strong>ტელეფონი:</strong> ${escapeHtml(dto.phone)}</p>
          ${
            dto.quizAnswers
              ? `<h4>6-ბიჯიანი კითხვარის პასუხები:</h4><pre style="background:#f4f9ff;padding:12px;border-radius:8px;">${escapeHtml(
                  JSON.stringify(dto.quizAnswers, null, 2)
                )}</pre>`
              : ""
          }
        </div>
      `,
    });

    const isEn = dto.locale === Locale.en;
    await this.mailService.sendEmail({
      to: dto.email,
      subject: isEn
        ? "SmartPlayer.ge — Your request has been received"
        : "SmartPlayer.ge — თქვენი მოთხოვნა მიღებულია",
      html: isEn
        ? `<p>Hello ${escapeHtml(dto.name)},</p><p>Thank you for contacting SmartPlayer.ge. Our B2B specialist will contact you shortly.</p>`
        : `<p>გამარჯობა ${escapeHtml(dto.name)},</p><p>თქვენი მონაცემები მიღებულია. ჩვენი B2B სპეციალისტი მალე დაგიკავშირდებათ.</p>`,
    });

    if (sentToTeam) {
      await this.prisma.lead.update({
        where: { id: lead.id },
        data: { emailSent: true },
      });
    }

    return lead;
  }

  async listLeads(status?: LeadStatus) {
    return this.prisma.lead.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: "desc" },
      include: {
        notes: {
          orderBy: { createdAt: "desc" },
          include: { author: { select: { id: true, fullName: true } } },
        },
      },
    });
  }

  async updateStatus(id: string, status: LeadStatus, adminId: string) {
    const updated = await this.prisma.lead.update({
      where: { id },
      data: { status },
    });
    await this.auditService.log({
      userId: adminId,
      action: "UPDATE_LEAD_STATUS",
      entityType: "Lead",
      entityId: id,
      metadata: { status },
    });
    return updated;
  }

  async addNote(leadId: string, authorId: string, comment: string) {
    return this.prisma.leadNote.create({
      data: { leadId, authorId, comment },
      include: { author: { select: { id: true, fullName: true } } },
    });
  }

  async convertLeadToClient(leadId: string, dto: ConvertLeadDto, adminId: string) {
    const lead = await this.prisma.lead.findUnique({ where: { id: leadId } });
    if (!lead) throw new NotFoundException("ლიდი ვერ მოიძებნა.");

    const tempPassword =
      dto.tempPassword?.trim() || `SP-${randomBytes(9).toString("base64url")}`;
    const passwordHash = await bcrypt.hash(tempPassword, 10);

    const company = await this.prisma.company.create({
      data: {
        name: lead.companyName || `${lead.name} — B2B კლიენტი`,
        taxId: dto.taxId || null,
        contactEmail: lead.email,
        contactPhone: lead.phone,
      },
    });

    const existingUser = await this.prisma.user.findUnique({
      where: { email: lead.email.toLowerCase().trim() },
    });

    const clientUser =
      existingUser ||
      (await this.prisma.user.create({
        data: {
          email: lead.email.toLowerCase().trim(),
          passwordHash,
          fullName: lead.name,
          phone: lead.phone,
          role: UserRole.CLIENT_OWNER,
          companyId: company.id,
        },
      }));

    await this.prisma.lead.update({
      where: { id: leadId },
      data: { status: LeadStatus.WON },
    });

    await this.auditService.log({
      userId: adminId,
      action: "CONVERT_LEAD_TO_CLIENT",
      entityType: "Company",
      entityId: company.id,
      metadata: { leadId, clientEmail: clientUser.email },
    });

    return { company, clientEmail: clientUser.email, tempPassword };
  }

  async exportLeadsWorkbook(format: "xlsx" | "csv" = "xlsx"): Promise<Buffer> {
    const leads = await this.prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
    });

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("B2B ლიდები");

    sheet.columns = [
      { header: "თარიღი", key: "createdAt", width: 22 },
      { header: "ტიპი", key: "type", width: 24 },
      { header: "სტატუსი", key: "status", width: 18 },
      { header: "ენა", key: "locale", width: 8 },
      { header: "სახელი", key: "name", width: 24 },
      { header: "კომპანია", key: "companyName", width: 26 },
      { header: "ელ-ფოსტა", key: "email", width: 28 },
      { header: "ტელეფონი", key: "phone", width: 18 },
      { header: "კითხვარის პასუხები", key: "quizAnswers", width: 50 },
    ];

    for (const lead of leads) {
      sheet.addRow({
        createdAt: lead.createdAt.toISOString(),
        type: lead.type,
        status: lead.status,
        locale: lead.locale.toUpperCase(),
        name: lead.name,
        companyName: lead.companyName || "",
        email: lead.email,
        phone: lead.phone,
        quizAnswers: lead.quizAnswers ? JSON.stringify(lead.quizAnswers) : "",
      });
    }

    if (format === "csv") {
      const csvBuf = await workbook.csv.writeBuffer();
      return Buffer.from(csvBuf);
    }
    const xlsxBuf = await workbook.xlsx.writeBuffer();
    return Buffer.from(xlsxBuf);
  }
}

@ApiTags("B2B ლიდები და კითხვარი")
@Controller("leads")
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @ApiOperation({ summary: "საჯარო: ახალი B2B ლიდის / კითხვარის დაფიქსირება" })
  async create(@Body() dto: CreateLeadDto, @Req() req: Request) {
    const lead = await this.leadsService.createLead(dto, req.ip);
    return {
      ok: true,
      data: { id: lead.id },
      message: "მოთხოვნა წარმატებით გაიგზავნა!",
    };
  }

  @Get("admin")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: ლიდების სია და შენიშვნები" })
  async findAll(@Query("status") status?: LeadStatus) {
    const data = await this.leadsService.listLeads(status);
    return { ok: true, data };
  }

  @Patch("admin/:id/status")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: ლიდის სტატუსის განახლება" })
  async updateStatus(
    @Param("id") id: string,
    @Body() dto: UpdateLeadStatusDto,
    @CurrentUser() user: JwtPayload
  ) {
    const data = await this.leadsService.updateStatus(id, dto.status, user.sub);
    return { ok: true, data };
  }

  @Post("admin/:id/notes")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: მენეჯერის კომენტარის დამატება ლიდზე" })
  async addNote(
    @Param("id") id: string,
    @Body() dto: AddLeadNoteDto,
    @CurrentUser() user: JwtPayload
  ) {
    const data = await this.leadsService.addNote(id, user.sub, dto.comment);
    return { ok: true, data };
  }

  @Post("admin/:id/convert")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: ლიდის 1 კლიკით კონვერტაცია B2B კლიენტ კომპანიად" })
  async convertLead(
    @Param("id") id: string,
    @Body() dto: ConvertLeadDto,
    @CurrentUser() user: JwtPayload
  ) {
    const data = await this.leadsService.convertLeadToClient(id, dto, user.sub);
    return { ok: true, data };
  }

  @Get("admin/export")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: ლიდების ექსპორტი Excel (.xlsx) ან CSV ფორმატში" })
  async exportLeads(
    @Query("format") format: "xlsx" | "csv" = "xlsx",
    @Res() res: Response
  ) {
    const buffer = await this.leadsService.exportLeadsWorkbook(format);
    const ext = format === "csv" ? "csv" : "xlsx";
    const mime =
      format === "csv"
        ? "text/csv; charset=utf-8"
        : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

    res.setHeader("Content-Type", mime);
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="smartplayer-leads-${Date.now()}.${ext}"`
    );
    res.send(buffer);
  }
}

@Module({
  imports: [AuthModule],
  controllers: [LeadsController],
  providers: [LeadsService],
  exports: [LeadsService],
})
export class LeadsModule {}
