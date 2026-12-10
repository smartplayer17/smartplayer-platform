import {
  Body,
  Controller,
  Delete,
  Get,
  Injectable,
  Module,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { Allow, IsBoolean, IsEnum, IsInt, IsOptional, IsString } from "class-validator";
import { Locale, UserRole } from "@prisma/client";
import { PrismaService } from "../../prisma/prisma.module";
import { AuditService } from "../../common/common.module";
import {
  AuthModule,
  CurrentUser,
  JwtAuthGuard,
  JwtPayload,
  Roles,
  RolesGuard,
} from "../auth/auth.module";

export class UpsertSettingDto {
  @IsString()
  key: string;

  @Allow()
  value: unknown;

  @IsString()
  @IsOptional()
  description?: string;
}

export class UpsertPageDto {
  @IsString()
  slug: string;

  @IsString()
  category: string;

  @IsBoolean()
  @IsOptional()
  isPublished?: boolean = true;

  @IsString()
  @IsOptional()
  heroImageKey?: string;

  @IsEnum(Locale)
  locale: Locale;

  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  subtitle?: string;

  @IsString()
  @IsOptional()
  badge?: string;

  @IsOptional()
  kpiBlocks?: unknown;

  @IsOptional()
  contentBlocks?: unknown;

  @IsString()
  @IsOptional()
  seoTitle?: string;

  @IsString()
  @IsOptional()
  seoDescription?: string;
}

export class CreateNewsDto {
  @IsString()
  slug: string;

  @IsString()
  @IsOptional()
  coverKey?: string;

  @IsBoolean()
  @IsOptional()
  isPublished?: boolean = true;

  @IsString()
  titleGe: string;

  @IsString()
  @IsOptional()
  excerptGe?: string;

  @IsString()
  bodyHtmlGe: string;

  @IsString()
  titleEn: string;

  @IsString()
  @IsOptional()
  excerptEn?: string;

  @IsString()
  bodyHtmlEn: string;
}

export class CreateFaqDto {
  @IsString()
  @IsOptional()
  category?: string = "general";

  @IsInt()
  @IsOptional()
  sortOrder?: number = 0;

  @IsString()
  questionGe: string;

  @IsString()
  answerGe: string;

  @IsString()
  questionEn: string;

  @IsString()
  answerEn: string;
}

@Injectable()
export class CmsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService
  ) {}

  async getPublicSettings() {
    const settings = await this.prisma.siteSetting.findMany();
    return Object.fromEntries(settings.map((s) => [s.key, s.value]));
  }

  async upsertSetting(dto: UpsertSettingDto, adminId: string) {
    const saved = await this.prisma.siteSetting.upsert({
      where: { key: dto.key },
      update: {
        value: dto.value as object,
        description: dto.description,
      },
      create: {
        key: dto.key,
        value: dto.value as object,
        description: dto.description,
      },
    });

    await this.auditService.log({
      userId: adminId,
      action: "UPSERT_SETTING",
      entityType: "SiteSetting",
      entityId: dto.key,
    });
    return saved;
  }

  async listPagesAdmin() {
    return this.prisma.page.findMany({
      orderBy: [{ category: "asc" }, { sortOrder: "asc" }],
      include: { translations: true },
    });
  }

  async getPageBySlug(slug: string, locale: Locale = Locale.ge) {
    const page = await this.prisma.page.findUnique({
      where: { slug },
      include: { translations: { where: { locale } } },
    });

    if (!page || !page.isPublished) {
      throw new NotFoundException(`გვერდი ვერ მოიძებნა: ${slug}`);
    }

    return {
      slug: page.slug,
      category: page.category,
      heroImageKey: page.heroImageKey,
      translation: page.translations[0] || null,
    };
  }

  async upsertPage(dto: UpsertPageDto, adminId: string) {
    const normalizedHero =
      dto.heroImageKey === undefined
        ? undefined
        : dto.heroImageKey.trim() || null;

    const page = await this.prisma.page.upsert({
      where: { slug: dto.slug },
      update: {
        category: dto.category,
        isPublished: dto.isPublished ?? true,
        ...(normalizedHero !== undefined ? { heroImageKey: normalizedHero } : {}),
      },
      create: {
        slug: dto.slug,
        category: dto.category,
        isPublished: dto.isPublished ?? true,
        heroImageKey: normalizedHero ?? null,
      },
    });

    const translation = await this.prisma.pageTranslation.upsert({
      where: {
        pageId_locale: {
          pageId: page.id,
          locale: dto.locale,
        },
      },
      update: {
        title: dto.title,
        subtitle: dto.subtitle,
        badge: dto.badge,
        kpiBlocks: (dto.kpiBlocks as object) ?? undefined,
        contentBlocks: (dto.contentBlocks as object) ?? {},
        seoTitle: dto.seoTitle,
        seoDescription: dto.seoDescription,
      },
      create: {
        pageId: page.id,
        locale: dto.locale,
        title: dto.title,
        subtitle: dto.subtitle,
        badge: dto.badge,
        kpiBlocks: (dto.kpiBlocks as object) ?? undefined,
        contentBlocks: (dto.contentBlocks as object) ?? {},
        seoTitle: dto.seoTitle,
        seoDescription: dto.seoDescription,
      },
    });

    await this.auditService.log({
      userId: adminId,
      action: "UPSERT_PAGE",
      entityType: "Page",
      entityId: page.slug,
      metadata: { locale: dto.locale },
    });

    return { page, translation };
  }

  async getNews(locale: Locale = Locale.ge) {
    return this.prisma.newsArticle.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: "desc" },
      include: { translations: { where: { locale } } },
    });
  }

  async listNewsAdmin() {
    return this.prisma.newsArticle.findMany({
      orderBy: { createdAt: "desc" },
      include: { translations: true },
    });
  }

  async createNews(dto: CreateNewsDto) {
    return this.prisma.newsArticle.create({
      data: {
        slug: dto.slug,
        coverKey: dto.coverKey,
        isPublished: dto.isPublished ?? true,
        publishedAt: dto.isPublished ? new Date() : null,
        translations: {
          create: [
            {
              locale: Locale.ge,
              title: dto.titleGe,
              excerpt: dto.excerptGe,
              bodyHtml: dto.bodyHtmlGe,
            },
            {
              locale: Locale.en,
              title: dto.titleEn,
              excerpt: dto.excerptEn,
              bodyHtml: dto.bodyHtmlEn,
            },
          ],
        },
      },
      include: { translations: true },
    });
  }

  async deleteNews(id: string) {
    return this.prisma.newsArticle.delete({ where: { id } });
  }

  async getProjects(locale: Locale = Locale.ge) {
    const showSetting = await this.prisma.siteSetting.findUnique({
      where: { key: "show_projects" },
    });
    const isEnabled = Boolean(showSetting?.value ?? false);
    if (!isEnabled) {
      return { enabled: false, items: [] };
    }

    const items = await this.prisma.projectCase.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
      include: { translations: { where: { locale } } },
    });
    return { enabled: true, items };
  }

  async getFaqs(locale: Locale = Locale.ge) {
    return this.prisma.faqItem.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
      include: { translations: { where: { locale } } },
    });
  }

  async createFaq(dto: CreateFaqDto) {
    return this.prisma.faqItem.create({
      data: {
        category: dto.category ?? "general",
        sortOrder: dto.sortOrder ?? 0,
        translations: {
          create: [
            {
              locale: Locale.ge,
              question: dto.questionGe,
              answer: dto.answerGe,
            },
            {
              locale: Locale.en,
              question: dto.questionEn,
              answer: dto.answerEn,
            },
          ],
        },
      },
      include: { translations: true },
    });
  }

  async deleteFaq(id: string) {
    return this.prisma.faqItem.delete({ where: { id } });
  }
}

@ApiTags("დინამიკური CMS (26 გვერდი, სიახლეები, პროექტები, FAQ)")
@Controller("cms")
export class CmsController {
  constructor(private readonly cmsService: CmsService) {}

  @Get("settings")
  @ApiOperation({ summary: "საჯარო: საიტის გლობალური პარამეტრები (show_projects, ჩატი, ანალიტიკა)" })
  async getSettings() {
    const data = await this.cmsService.getPublicSettings();
    return { ok: true, data };
  }

  @Get("pages/*slug")
  @ApiOperation({ summary: "საჯარო: გვერდის კონტენტის წამოღება slug-ით (GE/EN)" })
  async getPage(
    @Param("slug") slug: string | string[],
    @Query("locale") locale: Locale = Locale.ge
  ) {
    const normalizedSlug = Array.isArray(slug) ? slug.join("/") : slug;
    const data = await this.cmsService.getPageBySlug(normalizedSlug, locale);
    return { ok: true, data };
  }

  @Get("news")
  @ApiOperation({ summary: "საჯარო: გამოქვეყნებული სიახლეები (/news)" })
  async getNews(@Query("locale") locale: Locale = Locale.ge) {
    const data = await this.cmsService.getNews(locale);
    return { ok: true, data };
  }

  @Get("projects")
  @ApiOperation({ summary: "საჯარო: პროექტები (/projects — მოწმდება show_projects)" })
  async getProjects(@Query("locale") locale: Locale = Locale.ge) {
    const data = await this.cmsService.getProjects(locale);
    return { ok: true, data };
  }

  @Get("faq")
  @ApiOperation({ summary: "საჯარო: ხშირად დასმული კითხვები (/faq)" })
  async getFaq(@Query("locale") locale: Locale = Locale.ge) {
    const data = await this.cmsService.getFaqs(locale);
    return { ok: true, data };
  }

  // --- Admin CMS Endpoints ---

  @Put("admin/settings")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.CONTENT_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: გლობალური პარამეტრის განახლება (მაგ: show_projects)" })
  async upsertSetting(
    @Body() dto: UpsertSettingDto,
    @CurrentUser() user: JwtPayload
  ) {
    const data = await this.cmsService.upsertSetting(dto, user.sub);
    return { ok: true, data };
  }

  @Get("admin/pages")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.CONTENT_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: ყველა დინამიკური გვერდის სია" })
  async listPagesAdmin() {
    const data = await this.cmsService.listPagesAdmin();
    return { ok: true, data };
  }

  @Put("admin/pages")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.CONTENT_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: გვერდის ტექსტების, KPI-ებისა და SEO-ს შენახვა (GE/EN)" })
  async upsertPage(
    @Body() dto: UpsertPageDto,
    @CurrentUser() user: JwtPayload
  ) {
    const data = await this.cmsService.upsertPage(dto, user.sub);
    return { ok: true, data };
  }

  @Get("admin/news")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.CONTENT_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: ყველა სიახლე" })
  async listNewsAdmin() {
    const data = await this.cmsService.listNewsAdmin();
    return { ok: true, data };
  }

  @Post("admin/news")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.CONTENT_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: ახალი სიახლის დამატება (GE/EN)" })
  async createNews(@Body() dto: CreateNewsDto) {
    const data = await this.cmsService.createNews(dto);
    return { ok: true, data };
  }

  @Delete("admin/news/:id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.CONTENT_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: სიახლის წაშლა" })
  async deleteNews(@Param("id") id: string) {
    await this.cmsService.deleteNews(id);
    return { ok: true };
  }

  @Post("admin/faq")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.CONTENT_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: ახალი FAQ კითხვა-პასუხის დამატება (GE/EN)" })
  async createFaq(@Body() dto: CreateFaqDto) {
    const data = await this.cmsService.createFaq(dto);
    return { ok: true, data };
  }

  @Delete("admin/faq/:id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.CONTENT_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ადმინი: FAQ ჩანაწერის წაშლა" })
  async deleteFaq(@Param("id") id: string) {
    await this.cmsService.deleteFaq(id);
    return { ok: true };
  }
}

@Module({
  imports: [AuthModule],
  controllers: [CmsController],
  providers: [CmsService],
})
export class CmsModule {}
