# Dockerfile for WCA UI Portal
FROM node:22-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
COPY packages/api-client/package.json ./packages/api-client/
COPY packages/ui-system/package.json ./packages/ui-system/
COPY apps/wca-ui-portal/package.json ./apps/wca-ui-portal/
# Include devDependencies for TypeScript compilation
RUN npm ci --include=dev

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules

COPY package.json package-lock.json* turbo.json ./
COPY packages/ ./packages/
COPY apps/wca-ui-portal/ ./apps/wca-ui-portal/

RUN npm run build --filter=wca-ui-portal

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=$DEPLOYMENT_ENV
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/apps/wca-ui-portal/public ./apps/wca-ui-portal/public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/apps/wca-ui-portal/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/wca-ui-portal/.next/static ./apps/wca-ui-portal/.next/staticßß

USER nextjs

EXPOSE 3000

CMD ["node", "apps/wca-ui-portal/server.js"]

