# Project Memory

## Project Map
- Stack: Next.js 15 (SSR/ISR) + NestJS 11 + PostgreSQL 16 + Prisma 6 + Redis 7 + MinIO (S3) + Nginx
- Commands: dev `npm run dev:backend` & `npm run dev:frontend` | db `npm run db:migrate` | docker `npm run docker:up`
- Key paths: `apps/backend/prisma/schema.prisma` (18 მოდელი), `apps/backend/src/modules/` (Auth, Leads, Partners, Portal, CMS, Media), `apps/frontend/src/app/[locale]/` (`(public)`, `(portal)`, `(admin)`)
- Architecture: ერთიანი B2B Digital Signage პლატფორმა (GE/EN), ადმინ-პანელი (CMS/CRM) და კლიენტის პირადი კაბინეტი

## Never Again
- Never default to English. Write chat, questions, terminal `toolSummary` labels, and script/CLI console outputs in Georgian (ქართული, UTF-8).
- Never include public tariffs/pricing; use B2B consultation & demo flows only.
- Header action button next to Partner Program must be `"სისტემაში შესვლა"` (`"Log in"` in EN) linking to `https://cms.smartplayer.org/#/login`.

## Last Session
- Done: Installed Node.js LTS (`v26.14.0`) & Docker Desktop (`v29.10.1`); verified full `npm install`, `prisma generate`, `nest build` (backend) and `next build` (frontend standalone) with 0 errors.
- State: All builds green; `.env` created from `.env.example`.
- Next: Start Docker Desktop (enable WSL2/reboot if prompted on first launch), then run `docker compose up -d --build`.
