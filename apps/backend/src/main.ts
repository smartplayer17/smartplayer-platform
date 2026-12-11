import { NestFactory } from "@nestjs/core";
import { NestExpressApplication } from "@nestjs/platform-express";
import { Logger, ValidationPipe } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { AppModule } from "./app.module";

function assertProductionSecrets() {
  if (process.env.NODE_ENV !== "production") return;
  const required = ["JWT_ACCESS_SECRET", "JWT_REFRESH_SECRET"] as const;
  for (const key of required) {
    const val = process.env[key] || "";
    if (
      val.length < 24 ||
      val.startsWith("change_me_") ||
      val.startsWith("dev_")
    ) {
      throw new Error(
        `უსაფრთხოების კრიტიკული შეცდომა: პროდაქშენში ${key} უნდა იყოს მინიმუმ 24-სიმბოლოიანი უნიკალური საიდუმლო.`
      );
    }
  }
}

function buildAllowedOrigins(): string[] {
  const origins = new Set<string>([
    "https://smartplayer.ge",
    "https://www.smartplayer.ge",
  ]);
  if (process.env.SITE_URL) {
    origins.add(process.env.SITE_URL.replace(/\/$/, ""));
  }
  if (process.env.CORS_ORIGINS) {
    for (const raw of process.env.CORS_ORIGINS.split(",")) {
      const cleaned = raw.trim().replace(/\/$/, "");
      if (cleaned) origins.add(cleaned);
    }
  }
  if (process.env.NODE_ENV !== "production") {
    origins.add("http://localhost:3000");
    origins.add("http://127.0.0.1:3000");
  }
  return Array.from(origins);
}

async function bootstrap() {
  assertProductionSecrets();

  const logger = new Logger("SmartPlayerAPI");
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Nginx reverse proxy-ს უკან რეალური IP-ის ამოსაცნობად (Rate Limiting & Audit Logs)
  app.set("trust proxy", 1);

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: "same-origin" },
    })
  );
  app.use(cookieParser());
  app.setGlobalPrefix("api/v1");

  const allowedOrigins = buildAllowedOrigins();
  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS აკრძალულია დომენისთვის: ${origin}`), false);
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    })
  );

  const enableSwagger =
    process.env.NODE_ENV !== "production" ||
    process.env.ENABLE_SWAGGER === "true";

  if (enableSwagger) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle("SmartPlayer.ge API")
      .setDescription(
        "B2B Digital Signage პლატფორმის, ადმინ-პანელისა და კლიენტის კაბინეტის API დოკუმენტაცია"
      )
      .setVersion("1.0.0")
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup("api/docs", app, document);
  }

  const port = Number(process.env.PORT || 4000);
  await app.listen(port);
  logger.log(
    `ბექენდ სერვერი გაშვებულია პორტზე: ${port} (/api/v1${
      enableSwagger ? ", Swagger: /api/docs" : ""
    })`
  );
}

bootstrap();
