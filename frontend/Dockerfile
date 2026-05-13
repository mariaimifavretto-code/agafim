FROM node:25-slim AS builder
WORKDIR /app

# Instala pnpm via npm
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates && \
npm install -g pnpm && \
rm -rf /var/lib/apt/lists/*

COPY package.json pnpm-lock.yaml* ./
# Desabilita o bloqueio de scripts de build para permitir a instalação do esbuild e sharp
RUN pnpm install --frozen-lockfile --ignore-scripts && \
pnpm rebuild esbuild sharp

COPY . .
RUN pnpm run build

FROM node:25-slim AS runner
WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package.json ./

ENV HOST=0.0.0.0
ENV PORT=8080
EXPOSE 8080

CMD ["node", "./dist/server/entry.mjs"]