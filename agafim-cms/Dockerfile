FROM node:25-bullseye AS builder

# Install build deps (libvips for sharp, build tools)
RUN apt-get update && \
  apt-get install -y --no-install-recommends build-essential python3 libvips-dev ca-certificates curl && \
  npm install -g pnpm && \
  rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy manifests and install dependencies
COPY package.json pnpm-lock.yaml* ./
# Enable corepack and activate pnpm, then install using the lockfile for reproducible installs
RUN pnpm install --frozen-lockfile --ignore-scripts && \
pnpm rebuild esbuild sharp
    
# Copy source
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV CI=true

# Generate Payload admin importMap via the installed payload binary
RUN pnpm run generate:importmap
RUN ls -l src/"(payload)"/admin || true

# Build the Next.js standalone output
RUN pnpm run build

FROM node:25-bullseye-slim AS runner

# Runtime deps (libvips)
RUN apt-get update && \
  apt-get install -y --no-install-recommends libvips-dev ca-certificates && \
  rm -rf /var/lib/apt/lists/*

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=8080

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 payloadjs

# Copy public and standalone Next output
COPY --from=builder /app/public ./public/
COPY --from=builder --chown=payloadjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=payloadjs:nodejs /app/.next/static ./.next/static

USER payloadjs

EXPOSE 8080

# Run the Next standalone server
CMD ["node", "server.js"]
