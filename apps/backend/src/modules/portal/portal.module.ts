import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Header,
  Injectable,
  Module,
  NotFoundException,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from "class-validator";
import {
  CmsServerType,
  DocumentType,
  InvoiceStatus,
  LicenseStatus,
  TicketPriority,
  TicketStatus,
  UserRole,
} from "@prisma/client";
import { PrismaService } from "../../prisma/prisma.module";
import { escapeHtml, MailService } from "../../common/common.module";
import {
  AuthModule,
  CurrentUser,
  JwtAuthGuard,
  JwtPayload,
  Roles,
  RolesGuard,
} from "../auth/auth.module";

export class CreateClientTicketDto {
  @IsString()
  subject: string;

  @IsString()
  message: string;

  @IsString()
  @IsOptional()
  screenLocation?: string;

  @IsString()
  @IsOptional()
  osPlatform?: string;

  @IsEnum(TicketPriority)
  @IsOptional()
  priority?: TicketPriority = TicketPriority.MEDIUM;
}

export class AddTicketMessageDto {
  @IsString()
  body: string;

  @IsOptional()
  isInternalNote?: boolean;
}

export class CreateCompanyDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  taxId?: string;

  @IsString()
  @IsOptional()
  industry?: string;

  @IsString()
  @IsOptional()
  contactEmail?: string;

  @IsString()
  @IsOptional()
  contactPhone?: string;

  @IsEnum(CmsServerType)
  @IsOptional()
  cmsServerType?: CmsServerType = CmsServerType.CLOUD;

  @IsString()
  @IsOptional()
  cmsCustomUrl?: string;
}

export class CreateLicenseDto {
  @IsString()
  companyId: string;

  @IsString()
  licenseCode: string;

  @IsString()
  planName: string;

  @IsInt()
  @Min(1)
  screenCount: number;

  @IsString()
  @IsOptional()
  osPlatform?: string;

  @IsDateString()
  startsAt: string;

  @IsDateString()
  @IsOptional()
  expiresAt?: string;

  @IsEnum(LicenseStatus)
  @IsOptional()
  status?: LicenseStatus = LicenseStatus.ACTIVE;
}

export class CreateInvoiceDto {
  @IsString()
  companyId: string;

  @IsString()
  invoiceNumber: string;

  @IsEnum(DocumentType)
  @IsOptional()
  documentType?: DocumentType = DocumentType.INVOICE;

  @IsNumber()
  amount: number;

  @IsString()
  @IsOptional()
  currency?: string = "GEL";

  @IsString()
  @IsOptional()
  description?: string;

  @IsDateString()
  dueAt: string;

  @IsString()
  @IsOptional()
  pdfFileKey?: string;
}

export class UpdateInvoiceStatusDto {
  @IsEnum(InvoiceStatus)
  status: InvoiceStatus;
}

export class UpdateTicketStatusDto {
  @IsEnum(TicketStatus)
  status: TicketStatus;
}

@Injectable()
export class PortalService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mailService: MailService
  ) {}

  async getMyOverview(user: JwtPayload) {
    if (!user.companyId) {
      throw new ForbiddenException("მომხმარებელს არ აქვს მიბმული კლიენტი კომპანია.");
    }

    const canSeeBilling = user.role !== UserRole.CLIENT_MEMBER;

    const [company, licenses, invoices, tickets] = await Promise.all([
      this.prisma.company.findUnique({ where: { id: user.companyId } }),
      this.prisma.license.findMany({
        where: { companyId: user.companyId },
        orderBy: { expiresAt: "asc" },
      }),
      canSeeBilling
        ? this.prisma.invoice.findMany({
            where: { companyId: user.companyId },
            orderBy: { issuedAt: "desc" },
          })
        : Promise.resolve([]),
      this.prisma.supportTicket.findMany({
        where: { companyId: user.companyId },
        orderBy: { updatedAt: "desc" },
        include: {
          messages: {
            where: { isInternalNote: false },
            orderBy: { createdAt: "asc" },
            include: { sender: { select: { fullName: true, role: true } } },
          },
        },
      }),
    ]);

    return { company, canSeeBilling, licenses, invoices, tickets };
  }

  async createClientTicket(user: JwtPayload, dto: CreateClientTicketDto) {
    if (!user.companyId) {
      throw new ForbiddenException("კომპანია არ არის იდენტიფიცირებული.");
    }

    const ticket = await this.prisma.supportTicket.create({
      data: {
        companyId: user.companyId,
        authorId: user.sub,
        subject: dto.subject,
        screenLocation: dto.screenLocation,
        osPlatform: dto.osPlatform,
        priority: dto.priority ?? TicketPriority.MEDIUM,
        messages: {
          create: {
            senderId: user.sub,
            body: dto.message,
            attachmentKeys: [],
          },
        },
      },
      include: {
        company: true,
        messages: true,
      },
    });

    const supportEmail =
      process.env.SUPPORT_EMAIL_TO ||
      process.env.LEAD_EMAIL_TO ||
      "info.smartplayer@gmail.com";

    await this.mailService.sendEmail({
      to: supportEmail,
      subject: `[SmartPlayer Support #${ticket.ticketNumber}] ${dto.subject} (${ticket.company.name})`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;padding:20px;border:1px solid #e7f5ff;border-radius:12px;">
          <h2 style="color:#0098ff;">ახალი ტექნიკური მხარდაჭერის თიქეთი #${ticket.ticketNumber}</h2>
          <p><strong>კომპანია:</strong> ${escapeHtml(ticket.company.name)}</p>
          <p><strong>პრიორიტეტი:</strong> ${escapeHtml(ticket.priority)}</p>
          <p><strong>ეკრანის ლოკაცია:</strong> ${escapeHtml(dto.screenLocation) || "—"}</p>
          <p><strong>OS პლატფორმა:</strong> ${escapeHtml(dto.osPlatform) || "—"}</p>
          <p><strong>აღწერა:</strong><br/>${escapeHtml(dto.message)}</p>
        </div>
      `,
    });

    return ticket;
  }

  async addTicketMessage(
    ticketId: string,
    user: JwtPayload,
    dto: AddTicketMessageDto
  ) {
    const ticket = await this.prisma.supportTicket.findUnique({
      where: { id: ticketId },
    });
    if (!ticket) throw new NotFoundException("თიქეთი ვერ მოიძებნა.");

    const isStaff = (
      [
        UserRole.SUPER_ADMIN,
        UserRole.SUPPORT_AGENT,
        UserRole.SALES_MANAGER,
      ] as UserRole[]
    ).includes(user.role);

    if (!isStaff && ticket.companyId !== user.companyId) {
      throw new ForbiddenException("სხვის თიქეთზე წვდომა აკრძალულია.");
    }

    const msg = await this.prisma.ticketMessage.create({
      data: {
        ticketId,
        senderId: user.sub,
        body: dto.body,
        attachmentKeys: [],
        isInternalNote: isStaff ? Boolean(dto.isInternalNote) : false,
      },
      include: { sender: { select: { fullName: true, role: true } } },
    });

    await this.prisma.supportTicket.update({
      where: { id: ticketId },
      data: {
        status: isStaff ? TicketStatus.WAITING_ON_CLIENT : TicketStatus.OPEN,
      },
    });

    return msg;
  }

  async renderPrintableInvoiceHtml(invoiceId: string, user: JwtPayload): Promise<string> {
    const inv = await this.prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: { company: true },
    });
    if (!inv) throw new NotFoundException("დოკუმენტი ვერ მოიძებნა.");

    const isStaff = (
      [UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER] as UserRole[]
    ).includes(user.role);
    if (
      !isStaff &&
      (inv.companyId !== user.companyId || user.role === UserRole.CLIENT_MEMBER)
    ) {
      throw new ForbiddenException("დოკუმენტზე წვდომა აკრძალულია.");
    }

    const docLabel =
      inv.documentType === DocumentType.CONTRACT
        ? "ხელშეკრულება / CONTRACT"
        : inv.documentType === DocumentType.ACT
        ? "მიღება-ჩაბარების აქტი / ACT"
        : "ინვოისი / INVOICE";

    const safeInvoiceNumber = escapeHtml(inv.invoiceNumber);
    const safeCompanyName = escapeHtml(inv.company.name);
    const safeTaxId = escapeHtml(inv.company.taxId) || "—";
    const safeAddress = escapeHtml(inv.company.address);
    const safeStatus = escapeHtml(inv.status);
    const safeDescription =
      escapeHtml(inv.description) ||
      "SmartPlayer B2B ციფრული ეკრანების პლატფორმის მომსახურება";
    const safeCurrency = escapeHtml(inv.currency);

    return `<!DOCTYPE html>
<html lang="ka">
<head>
  <meta charset="UTF-8" />
  <title>${safeInvoiceNumber} — SmartPlayer.ge</title>
  <style>
    body { font-family: 'Noto Sans Georgian', Arial, sans-serif; max-width: 820px; margin: 32px auto; color: #0f172a; padding: 24px; }
    .hdr { display: flex; justify-content: space-between; border-bottom: 3px solid #0098ff; padding-bottom: 16px; }
    .badge { background: #e7f5ff; color: #0098ff; padding: 6px 12px; border-radius: 8px; font-weight: 700; font-size: 13px; }
    table { width: 100%; border-collapse: collapse; margin-top: 24px; }
    th, td { border: 1px solid #cbd5e1; padding: 12px; text-align: left; }
    th { background: #f4f9ff; }
    .print-btn { margin-bottom: 20px; background: #0098ff; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; font-weight: 600; }
    @media print { .print-btn { display: none; } }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">🖨️ დაბეჭდვა / PDF-ად შენახვა</button>
  <div class="hdr">
    <div>
      <h1 style="margin:0;color:#0098ff;">SMARTPLAYER.GE</h1>
      <p style="margin:4px 0 0;font-size:13px;">Smart Media Systems • info.smartplayer@gmail.com • თბილისი, საქართველო</p>
    </div>
    <div style="text-align:right;">
      <span class="badge">${docLabel}</span>
      <h2 style="margin:8px 0 0;">#${safeInvoiceNumber}</h2>
    </div>
  </div>
  <div style="margin-top:24px;display:flex;justify-content:space-between;">
    <div>
      <strong>მიმღები კომპანია:</strong><br/>
      ${safeCompanyName}<br/>
      ს/კ: ${safeTaxId}<br/>
      ${safeAddress}
    </div>
    <div style="text-align:right;">
      <strong>გამოწერის თარიღი:</strong> ${inv.issuedAt.toISOString().slice(0, 10)}<br/>
      <strong>გადახდის ვადა:</strong> ${inv.dueAt.toISOString().slice(0, 10)}<br/>
      <strong>სტატუსი:</strong> ${safeStatus}
    </div>
  </div>
  <table>
    <thead>
      <tr>
        <th>დანიშნულება</th>
        <th>ვალუტა</th>
        <th>ჯამური თანხა</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>${safeDescription}</td>
        <td>${safeCurrency}</td>
        <td><strong>${Number(inv.amount).toFixed(2)} ${safeCurrency}</strong></td>
      </tr>
    </tbody>
  </table>
</body>
</html>`;
  }

  // ==========================================
  // ადმინისტრატორის ოპერაციები
  // ==========================================

  async listCompaniesAdmin() {
    return this.prisma.company.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        users: { select: { id: true, email: true, fullName: true, role: true } },
        licenses: true,
        invoices: true,
      },
    });
  }

  async createCompanyAdmin(dto: CreateCompanyDto) {
    return this.prisma.company.create({ data: dto });
  }

  async createLicenseAdmin(dto: CreateLicenseDto) {
    return this.prisma.license.create({
      data: {
        companyId: dto.companyId,
        licenseCode: dto.licenseCode,
        planName: dto.planName,
        screenCount: dto.screenCount,
        osPlatform: dto.osPlatform,
        status: dto.status ?? LicenseStatus.ACTIVE,
        startsAt: new Date(dto.startsAt),
        expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : null,
      },
    });
  }

  async sendExpiringLicenseReminders() {
    const now = Date.now();
    const activeLicenses = await this.prisma.license.findMany({
      where: { status: LicenseStatus.ACTIVE, expiresAt: { not: null } },
      include: { company: true },
    });

    let sentCount = 0;
    for (const lic of activeLicenses) {
      if (!lic.expiresAt) continue;
      const daysLeft = Math.ceil(
        (lic.expiresAt.getTime() - now) / (1000 * 60 * 60 * 24)
      );
      const milestone = [30, 14, 3].find((m) => daysLeft <= m && daysLeft > 0);
      if (!milestone || lic.lastReminderDays === milestone) continue;

      if (lic.company.contactEmail) {
        await this.mailService.sendEmail({
          to: lic.company.contactEmail,
          subject: `SmartPlayer.ge — ლიცენზიის (${lic.licenseCode}) ვადა იწურება ${daysLeft} დღეში`,
          html: `<p>გაცნობებთ, რომ კომპანიის <strong>${escapeHtml(lic.company.name)}</strong> ლიცენზიას (${lic.screenCount} ეკრანი) ვადა გასდის ${lic.expiresAt.toISOString().slice(0, 10)}-ში.</p>`,
        });
        await this.prisma.license.update({
          where: { id: lic.id },
          data: { lastReminderDays: milestone },
        });
        sentCount++;
      }
    }

    return { sentCount };
  }

  async createInvoiceAdmin(dto: CreateInvoiceDto) {
    return this.prisma.invoice.create({
      data: {
        companyId: dto.companyId,
        invoiceNumber: dto.invoiceNumber,
        documentType: dto.documentType ?? DocumentType.INVOICE,
        amount: dto.amount,
        currency: dto.currency ?? "GEL",
        description: dto.description,
        dueAt: new Date(dto.dueAt),
        pdfFileKey: dto.pdfFileKey,
      },
    });
  }

  async updateInvoiceStatusAdmin(id: string, status: InvoiceStatus) {
    return this.prisma.invoice.update({
      where: { id },
      data: {
        status,
        paidAt: status === InvoiceStatus.PAID ? new Date() : undefined,
      },
    });
  }

  async listAllTicketsAdmin() {
    return this.prisma.supportTicket.findMany({
      orderBy: { updatedAt: "desc" },
      include: {
        company: { select: { id: true, name: true } },
        author: { select: { id: true, fullName: true, email: true } },
        messages: {
          orderBy: { createdAt: "asc" },
          include: { sender: { select: { fullName: true, role: true } } },
        },
      },
    });
  }

  async updateTicketStatusAdmin(id: string, status: TicketStatus) {
    return this.prisma.supportTicket.update({
      where: { id },
      data: { status },
    });
  }
}

@ApiTags("კლიენტის პირადი კაბინეტი და B2B ბილინგი")
@Controller("portal")
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class PortalController {
  constructor(private readonly portalService: PortalService) {}

  @Get("me/overview")
  @ApiOperation({ summary: "კლიენტი: ჩემი კომპანიის ლიცენზიები, ინვოისები და თიქეთები" })
  async getMyOverview(@CurrentUser() user: JwtPayload) {
    const data = await this.portalService.getMyOverview(user);
    return { ok: true, data };
  }

  @Post("tickets")
  @ApiOperation({ summary: "კლიენტი: ახალი ტექნიკური მხარდაჭერის თიქეთის გახსნა" })
  async createTicket(
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateClientTicketDto
  ) {
    const data = await this.portalService.createClientTicket(user, dto);
    return { ok: true, data };
  }

  @Post("tickets/:id/messages")
  @ApiOperation({ summary: "კლიენტი / საპორტი: შეტყობინების დამატება თიქეთში" })
  async addMessage(
    @Param("id") id: string,
    @CurrentUser() user: JwtPayload,
    @Body() dto: AddTicketMessageDto
  ) {
    const data = await this.portalService.addTicketMessage(id, user, dto);
    return { ok: true, data };
  }

  @Get("invoices/:id/print")
  @Header("Content-Type", "text/html; charset=utf-8")
  @ApiOperation({ summary: "ბეჭდვადი ინვოისის / აქტის გენერირება (HTML/PDF)" })
  async printInvoice(
    @Param("id") id: string,
    @CurrentUser() user: JwtPayload
  ) {
    return this.portalService.renderPrintableInvoiceHtml(id, user);
  }

  // --- Admin Endpoints ---

  @Get("admin/companies")
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER, UserRole.SUPPORT_AGENT)
  @ApiOperation({ summary: "ადმინი: ყველა B2B კლიენტი კომპანია" })
  async listCompanies() {
    const data = await this.portalService.listCompaniesAdmin();
    return { ok: true, data };
  }

  @Post("admin/companies")
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiOperation({ summary: "ადმინი: ახალი კლიენტი კომპანიის რეგისტრაცია" })
  async createCompany(@Body() dto: CreateCompanyDto) {
    const data = await this.portalService.createCompanyAdmin(dto);
    return { ok: true, data };
  }

  @Post("admin/licenses")
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiOperation({ summary: "ადმინი: კომპანიისთვის ახალი ლიცენზიის დამატება" })
  async createLicense(@Body() dto: CreateLicenseDto) {
    const data = await this.portalService.createLicenseAdmin(dto);
    return { ok: true, data };
  }

  @Post("admin/licenses/send-reminders")
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiOperation({ summary: "ადმინი: 30/14/3 დღიანი ვადის გასვლის შეხსენებების გაგზავნა" })
  async sendReminders() {
    const data = await this.portalService.sendExpiringLicenseReminders();
    return { ok: true, data };
  }

  @Post("admin/invoices")
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiOperation({ summary: "ადმინი: ინვოისის / ხელშეკრულების / აქტის გამოწერა" })
  async createInvoice(@Body() dto: CreateInvoiceDto) {
    const data = await this.portalService.createInvoiceAdmin(dto);
    return { ok: true, data };
  }

  @Patch("admin/invoices/:id/status")
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiOperation({ summary: "ადმინი: ინვოისის გადახდის სტატუსის შეცვლა" })
  async updateInvoiceStatus(
    @Param("id") id: string,
    @Body() dto: UpdateInvoiceStatusDto
  ) {
    const data = await this.portalService.updateInvoiceStatusAdmin(id, dto.status);
    return { ok: true, data };
  }

  @Get("admin/tickets")
  @Roles(UserRole.SUPER_ADMIN, UserRole.SUPPORT_AGENT, UserRole.SALES_MANAGER)
  @ApiOperation({ summary: "ადმინი / საპორტი: ყველა შემოსული ტექნიკური თიქეთი" })
  async listTickets() {
    const data = await this.portalService.listAllTicketsAdmin();
    return { ok: true, data };
  }

  @Patch("admin/tickets/:id/status")
  @Roles(UserRole.SUPER_ADMIN, UserRole.SUPPORT_AGENT)
  @ApiOperation({ summary: "საპორტი: თიქეთის სტატუსის განახლება" })
  async updateTicketStatus(
    @Param("id") id: string,
    @Body() dto: UpdateTicketStatusDto
  ) {
    const data = await this.portalService.updateTicketStatusAdmin(id, dto.status);
    return { ok: true, data };
  }
}

@Module({
  imports: [AuthModule],
  controllers: [PortalController],
  providers: [PortalService],
})
export class PortalModule {}
