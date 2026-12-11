import { Global, Injectable, Logger, Module } from "@nestjs/common";
import nodemailer from "nodemailer";
import { PrismaService } from "../prisma/prisma.module";

export function escapeHtml(value?: string | null): string {
  if (!value) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  private createTransporter() {
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return null;
    }
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendEmail(options: {
    to: string;
    subject: string;
    html: string;
    replyTo?: string;
  }): Promise<boolean> {
    const transporter = this.createTransporter();
    if (!transporter) {
      this.logger.warn(
        `SMTP არ არის კონფიგურირებული — წერილი (${options.subject}) არ გაიგზავნა მისამართზე ${options.to}`
      );
      return false;
    }

    try {
      const fromName = process.env.SMTP_FROM_NAME || "SmartPlayer.ge";
      await transporter.sendMail({
        from: `"${fromName}" <${process.env.SMTP_USER}>`,
        to: options.to,
        replyTo: options.replyTo,
        subject: options.subject,
        html: options.html,
      });
      return true;
    } catch (err) {
      this.logger.error(`ელ-ფოსტის გაგზავნის შეცდომა (${options.to}): ${String(err)}`);
      return false;
    }
  }
}

@Injectable()
export class TurnstileService {
  private readonly logger = new Logger(TurnstileService.name);

  async verifyToken(token?: string, remoteIp?: string): Promise<boolean> {
    const secret = process.env.TURNSTILE_SECRET_KEY;
    if (!secret || secret === "your_cloudflare_turnstile_secret") {
      return true;
    }
    if (!token) {
      return false;
    }

    try {
      const formData = new URLSearchParams();
      formData.append("secret", secret);
      formData.append("response", token);
      if (remoteIp) formData.append("remoteip", remoteIp);

      const res = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          body: formData,
        }
      );
      const data = (await res.json()) as { success?: boolean };
      return Boolean(data.success);
    } catch (err) {
      this.logger.error(`Turnstile შემოწმების შეცდომა: ${String(err)}`);
      return false;
    }
  }
}

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  async log(params: {
    userId?: string;
    action: string;
    entityType: string;
    entityId?: string;
    metadata?: Record<string, unknown>;
    ipAddress?: string;
  }) {
    await this.prisma.auditLog.create({
      data: {
        userId: params.userId,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId,
        metadata: (params.metadata as object) ?? undefined,
        ipAddress: params.ipAddress,
      },
    });
  }
}

@Global()
@Module({
  providers: [MailService, TurnstileService, AuditService],
  exports: [MailService, TurnstileService, AuditService],
})
export class CommonModule {}
