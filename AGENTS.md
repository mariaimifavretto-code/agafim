# Agafim Project Guidelines

## Overview
This is a monorepo project consisting of:
- **agafim-cms/**: Payload CMS backend for content management (admin panel, API, database)
- **frontend/**: Astro-based static site frontend consuming the CMS API

## Architecture
- **Backend**: Payload CMS with PostgreSQL database, role-based access control, rich text content
- **Frontend**: Astro static site generator with TailwindCSS, fetches content from CMS API
- **Database**: Shared PostgreSQL instance with migrations
- **Deployment**: Docker Compose for full-stack orchestration

## Build and Test
- **Full stack**: `docker-compose up --build` (runs all services)
- **CMS**: `cd agafim-cms && bun dev` (dev), `bun build` (prod), `bun test` (all tests)
- **Frontend**: `cd frontend && bun run dev` (dev), `bun run build` (prod)
- **Database**: Auto-migrates on startup; requires Postgres

## Conventions
- **Language**: Portuguese (pt-BR) for UI and content
- **Code Style**: TypeScript everywhere, ESLint/Prettier
- **Content**: SEO-friendly slugs, rich text with limited features
- **Testing**: Vitest for integration, Playwright for e2e
- **Environment**: Use `.env` files; CMS needs `DATABASE_URL`, `PAYLOAD_SECRET`; frontend needs `PAYLOAD_PUBLIC_SERVER_URL`

## Pitfalls
- **Ports**: Dev mode has conflicts (CMS defaults to :3000); use Docker for isolated ports
- **Database**: Requires PostgreSQL; migrations in `agafim-cms/src/migrations/`
- **Auth**: Role-based permissions; test with seeded users
- **Static Build**: Frontend is static but dynamic—ensure CMS is available during build if needed

## Detailed Guides
- **CMS Development**: See [agafim-cms/AGENTS.md](agafim-cms/AGENTS.md) for comprehensive Payload CMS patterns
- **Frontend**: Standard Astro + TailwindCSS setup
- **Setup**: See root [README.md](README.md) for installation</content>
<parameter name="filePath">/home/guifavretto/Projects/agafim/AGENTS.md