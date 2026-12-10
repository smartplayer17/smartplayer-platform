import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { PrismaModule } from "./prisma/prisma.module";
import { CommonModule } from "./common/common.module";
import { HealthModule } from "./modules/health/health.module";
import { AuthModule } from "./modules/auth/auth.module";
import { LeadsModule } from "./modules/leads/leads.module";
import { PartnersModule } from "./modules/partners/partners.module";
import { PortalModule } from "./modules/portal/portal.module";
import { CmsModule } from "./modules/cms/cms.module";
import { MediaModule } from "./modules/media/media.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: [".env", "../../.env"] }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 80,
      },
    ]),
    PrismaModule,
    CommonModule,
    HealthModule,
    AuthModule,
    LeadsModule,
    PartnersModule,
    PortalModule,
    CmsModule,
    MediaModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
