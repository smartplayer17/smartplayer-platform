# SmartPlayer.ge — Full-Stack B2B პლატფორმა

ერთიანი Monorepo პლატფორმა (`Next.js 15` + `NestJS 11` + `PostgreSQL 16` + `Prisma 6` + `Redis 7` + `MinIO S3` + `Nginx`).

## სტრუქტურა
- `apps/frontend` — Next.js 15 SSR/ISR საჯარო საიტი (`/ge/...`, `/en/...`), კლიენტის პირადი კაბინეტი (`/[locale]/portal`) და ადმინ-პანელი (`/[locale]/admin`).
- `apps/backend` — NestJS 11 REST API (`/api/v1`) + Swagger დოკუმენტაცია (`/api/docs`).
- `packages/shared` — საერთო TypeScript ტიპები და კონტრაქტები.
- `nginx/default.conf` — Reverse Proxy კონფიგურაცია ერთიანი დომენისთვის (`smartplayer.ge`).
- `scripts/backup.sh` — PostgreSQL ბაზის ყოველდღიური ავტომატური სარეზერვო ასლების სკრიპტი.

## სერვერზე გაშვება (Docker Compose)
```bash
cp .env.example .env
# შეცვალეთ პაროლები, JWT_ACCESS_SECRET და SMTP პარამეტრები .env ფაილში
docker compose up -d --build
```

## ლოკალური დეველოპმენტი (ჰიბრიდული რეჟიმი)
```bash
docker compose up -d postgres redis minio minio-init
npm install
npm run build:shared
npm run db:generate
npx --workspace=@smartplayer/backend prisma db push
npx --workspace=@smartplayer/backend prisma db seed

# ტერმინალი 1 — Backend (http://localhost:40000/api/v1 | Swagger: http://localhost:40000/api/docs)
npm run dev:backend

# ტერმინალი 2 — Frontend (http://localhost:30000/ge)
npm run dev:frontend
```

## საწყისი სატესტო ანგარიშები (Seed)
- **სუპერ-ადმინი (`/ge/admin`)**: `admin@smartplayer.ge` / `SmartAdmin2026!`
- **ტექნიკური მხარდაჭერა (`/ge/admin`)**: `support@smartplayer.ge` / `SmartAdmin2026!`
- **B2B კლიენტის დირექტორი (`/ge/portal`)**: `client@smartplayer.ge` / `SmartClient2026!`
- **B2B კლიენტის IT ინჟინერი (`/ge/portal`)**: `it@smartplayer.ge` / `SmartClient2026!`
