import {
  BadRequestException,
  Body,
  CanActivate,
  Controller,
  createParamDecorator,
  ExecutionContext,
  ForbiddenException,
  Get,
  Injectable,
  Module,
  Post,
  Req,
  Res,
  SetMetadata,
  UnauthorizedException,
  UseGuards,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtModule, JwtService } from "@nestjs/jwt";
import { Throttle } from "@nestjs/throttler";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { UserRole } from "@prisma/client";
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { PrismaService } from "../../prisma/prisma.module";
import { AuditService, escapeHtml, MailService } from "../../common/common.module";

function getJwtSecret(
  envKey: "JWT_ACCESS_SECRET" | "JWT_REFRESH_SECRET",
  devFallback: string
): string {
  const value = process.env[envKey];
  if (value && value.length >= 16) return value;
  if (process.env.NODE_ENV === "production") {
    throw new Error(`პროდაქშენში სავალდებულოა ${envKey} ცვლადის მითითება.`);
  }
  return devFallback;
}

export const ROLES_KEY = "roles";
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
  companyId?: string | null;
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): JwtPayload => {
    const request = ctx.switchToHttp().getRequest<Request & { user: JwtPayload }>();
    return request.user;
  }
);

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request & { user?: JwtPayload }>();
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.slice(7)
        : undefined;
    const cookieToken = req.cookies?.sp_access_token as string | undefined;
    const token = bearerToken || cookieToken;

    if (!token) {
      throw new UnauthorizedException("საჭიროა სისტემაში ავტორიზაცია.");
    }

    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret: getJwtSecret("JWT_ACCESS_SECRET", "dev_access_secret_smartplayer_ge"),
      });
      req.user = payload;
      return true;
    } catch {
      throw new UnauthorizedException("სესიის ვადა ამოიწურა ან ტოკენი არასწორია.");
    }
  }
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }
    const { user } = context
      .switchToHttp()
      .getRequest<Request & { user?: JwtPayload }>();
    if (!user || !requiredRoles.includes(user.role)) {
      throw new ForbiddenException("არ გაქვთ ამ ოპერაციის შესრულების უფლება.");
    }
    return true;
  }
}

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}

export class ForgotPasswordDto {
  @IsEmail()
  email: string;
}

export class ChangePasswordDto {
  @IsString()
  @MinLength(6)
  currentPassword: string;

  @IsString()
  @MinLength(8)
  newPassword: string;
}

export class CreateSystemUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  fullName: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsEnum(UserRole)
  role: UserRole;

  @IsString()
  @IsOptional()
  companyId?: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
    private readonly auditService: AuditService
  ) {}

  private async signTokens(user: {
    id: string;
    email: string;
    role: UserRole;
    companyId: string | null;
  }) {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      companyId: user.companyId,
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: getJwtSecret("JWT_ACCESS_SECRET", "dev_access_secret_smartplayer_ge"),
      expiresIn: "2h",
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: getJwtSecret("JWT_REFRESH_SECRET", "dev_refresh_secret_smartplayer_ge"),
      expiresIn: "7d",
    });

    const refreshHash = await bcrypt.hash(refreshToken, 10);
    await this.prisma.user.update({
      where: { id: user.id },
      data: { refreshTokenHash: refreshHash, lastLoginAt: new Date() },
    });

    return { accessToken, refreshToken };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase().trim() },
      include: { company: true },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException("ელ-ფოსტა ან პაროლი არასწორია.");
    }

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException("ელ-ფოსტა ან პაროლი არასწორია.");
    }

    const tokens = await this.signTokens(user);
    return {
      ...tokens,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        companyId: user.companyId,
        companyName: user.company?.name ?? null,
      },
    };
  }

  async refresh(refreshToken?: string) {
    if (!refreshToken) {
      throw new UnauthorizedException("Refresh ტოკენი ვერ მოიძებნა.");
    }

    let decoded: JwtPayload;
    try {
      decoded = await this.jwtService.verifyAsync<JwtPayload>(refreshToken, {
        secret: getJwtSecret("JWT_REFRESH_SECRET", "dev_refresh_secret_smartplayer_ge"),
      });
    } catch {
      throw new UnauthorizedException("Refresh ტოკენი არავალიდურია.");
    }

    const user = await this.prisma.user.findUnique({
      where: { id: decoded.sub },
      include: { company: true },
    });

    if (!user || !user.isActive || !user.refreshTokenHash) {
      throw new UnauthorizedException("მომხმარებლის სესია დასრულებულია.");
    }

    const matches = await bcrypt.compare(refreshToken, user.refreshTokenHash);
    if (!matches) {
      throw new UnauthorizedException("Refresh ტოკენი არ ემთხვევა.");
    }

    const tokens = await this.signTokens(user);
    return {
      ...tokens,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        companyId: user.companyId,
        companyName: user.company?.name ?? null,
      },
    };
  }

  async logout(userId: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshTokenHash: null },
    });
  }

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { company: true },
    });
    if (!user) throw new UnauthorizedException("მომხმარებელი ვერ მოიძებნა.");
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      role: user.role,
      companyId: user.companyId,
      companyName: user.company?.name ?? null,
      cmsServerType: user.company?.cmsServerType ?? "CLOUD",
      cmsCustomUrl: user.company?.cmsCustomUrl ?? null,
    };
  }

  async createSystemUser(dto: CreateSystemUserDto, adminId: string) {
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const created = await this.prisma.user.create({
      data: {
        email: dto.email.toLowerCase().trim(),
        passwordHash,
        fullName: dto.fullName,
        phone: dto.phone,
        role: dto.role,
        companyId: dto.companyId || null,
      },
    });

    await this.auditService.log({
      userId: adminId,
      action: "CREATE_USER",
      entityType: "User",
      entityId: created.id,
      metadata: { email: created.email, role: created.role },
    });

    const portalUrl = `${process.env.SITE_URL || "https://smartplayer.ge"}/ge/portal`;
    await this.mailService.sendEmail({
      to: created.email,
      subject: "SmartPlayer.ge — თქვენი პირადი კაბინეტი გააქტიურდა",
      html: `
        <div style="font-family:sans-serif;max-width:600px;padding:20px;border:1px solid #e7f5ff;border-radius:12px;">
          <h2 style="color:#0098ff;">SmartPlayer.ge — კაბინეტის მონაცემები</h2>
          <p>გამარჯობა ${escapeHtml(created.fullName)},</p>
          <p>თქვენთვის შეიქმნა ანგარიში პლატფორმაზე SmartPlayer.ge:</p>
          <p><strong>ელ-ფოსტა:</strong> ${escapeHtml(created.email)}<br/><strong>დროებითი პაროლი:</strong> ${escapeHtml(dto.password)}</p>
          <p><a href="${escapeHtml(portalUrl)}" style="display:inline-block;padding:10px 20px;background:#0098ff;color:#fff;text-decoration:none;border-radius:8px;">კაბინეტში შესვლა</a></p>
        </div>
      `,
    });

    return {
      id: created.id,
      email: created.email,
      fullName: created.fullName,
      role: created.role,
      companyId: created.companyId,
    };
  }

  async requestPasswordReset(email: string) {
    const targetAdmin = process.env.LEAD_EMAIL_TO || "info.smartplayer@gmail.com";
    await this.mailService.sendEmail({
      to: targetAdmin,
      subject: `[SmartPlayer.ge] პაროლის აღდგენის მოთხოვნა — ${email}`,
      html: `<p>მომხმარებელმა <strong>${escapeHtml(email)}</strong> მოითხოვა კაბინეტის პაროლის განახლება.</p>`,
    });
    return { ok: true };
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException("მომხმარებელი ვერ მოიძებნა.");
    }

    const isMatch = await bcrypt.compare(dto.currentPassword, user.passwordHash);
    if (!isMatch) {
      throw new BadRequestException("მიმდინარე პაროლი არასწორია.");
    }

    if (dto.currentPassword === dto.newPassword) {
      throw new BadRequestException(
        "ახალი პაროლი უნდა განსხვავდებოდეს მიმდინარე პაროლისგან."
      );
    }

    const nextHash = await bcrypt.hash(dto.newPassword, 10);
    await this.prisma.user.update({
      where: { id: userId },
      data: { passwordHash: nextHash, refreshTokenHash: null },
    });

    await this.auditService.log({
      userId,
      action: "CHANGE_PASSWORD",
      entityType: "User",
      entityId: userId,
    });

    return { ok: true };
  }
}

@ApiTags("ავტორიზაცია და როლები (Auth & RBAC)")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  private attachCookies(
    req: Request,
    res: Response,
    accessToken: string,
    refreshToken: string
  ) {
    const isHttps =
      req.protocol === "https" ||
      req.headers["x-forwarded-proto"] === "https";
    res.cookie("sp_access_token", accessToken, {
      httpOnly: true,
      secure: isHttps,
      sameSite: "lax",
      path: "/",
      maxAge: 2 * 60 * 60 * 1000,
    });
    res.cookie("sp_refresh_token", refreshToken, {
      httpOnly: true,
      secure: isHttps,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }

  @Post("login")
  @Throttle({ default: { limit: 8, ttl: 60000 } })
  @ApiOperation({ summary: "შესვლა კლიენტის კაბინეტში ან ადმინ-პანელში" })
  async login(
    @Body() dto: LoginDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response
  ) {
    const result = await this.authService.login(dto);
    this.attachCookies(req, res, result.accessToken, result.refreshToken);
    return {
      ok: true,
      data: {
        user: result.user,
      },
    };
  }

  @Post("refresh")
  @ApiOperation({ summary: "სესიის განახლება HttpOnly Refresh Cookie-ით" })
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response
  ) {
    const token = req.cookies?.sp_refresh_token as string | undefined;
    const result = await this.authService.refresh(token);
    this.attachCookies(req, res, result.accessToken, result.refreshToken);
    return {
      ok: true,
      data: {
        user: result.user,
      },
    };
  }

  @Post("logout")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "სისტემიდან გამოსვლა" })
  async logout(
    @CurrentUser() user: JwtPayload,
    @Res({ passthrough: true }) res: Response
  ) {
    await this.authService.logout(user.sub);
    res.clearCookie("sp_access_token", { path: "/" });
    res.clearCookie("sp_refresh_token", { path: "/" });
    return { ok: true };
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "მიმდინარე ავტორიზებული მომხმარებლის პროფილი" })
  async me(@CurrentUser() user: JwtPayload) {
    const data = await this.authService.getProfile(user.sub);
    return { ok: true, data };
  }

  @Post("forgot-password")
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @ApiOperation({ summary: "პაროლის აღდგენის მოთხოვნა" })
  async forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.requestPasswordReset(dto.email);
  }

  @Post("change-password")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ავტორიზებული მომხმარებლის პაროლის შეცვლა" })
  async changePassword(
    @CurrentUser() user: JwtPayload,
    @Body() dto: ChangePasswordDto
  ) {
    return this.authService.changePassword(user.sub, dto);
  }

  @Post("admin/users")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.SALES_MANAGER)
  @ApiBearerAuth()
  @ApiOperation({ summary: "ახალი თანამშრომლის ან კლიენტის ანგარიშის შექმნა და მოწვევა" })
  async createUser(
    @Body() dto: CreateSystemUserDto,
    @CurrentUser() admin: JwtPayload
  ) {
    const data = await this.authService.createSystemUser(dto, admin.sub);
    return { ok: true, data };
  }
}

@Module({
  imports: [JwtModule.register({})],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard, RolesGuard],
  exports: [AuthService, JwtAuthGuard, RolesGuard, JwtModule],
})
export class AuthModule {}
