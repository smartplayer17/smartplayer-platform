FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json ./
COPY packages/shared/package.json ./packages/shared/
COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
RUN npm install
COPY tsconfig.base.json ./
COPY packages/shared ./packages/shared
COPY apps/frontend ./apps/frontend

ARG NEXT_PUBLIC_API_URL=/api/v1
ARG NEXT_PUBLIC_MEDIA_BASE_URL=/media
ARG NEXT_PUBLIC_SITE_URL=https://smartplayer.ge
ARG NEXT_PUBLIC_CMS_LOGIN_URL=https://cms.smartplayer.org/#/login
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_MEDIA_BASE_URL=$NEXT_PUBLIC_MEDIA_BASE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_CMS_LOGIN_URL=$NEXT_PUBLIC_CMS_LOGIN_URL

RUN npm run build --workspace=@smartplayer/shared
RUN npm run build --workspace=@smartplayer/frontend

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/apps/frontend/.next/standalone ./
COPY --from=builder /app/apps/frontend/.next/static ./apps/frontend/.next/static
COPY --from=builder /app/apps/frontend/public ./apps/frontend/public
EXPOSE 3000
CMD ["node", "apps/frontend/server.js"]
