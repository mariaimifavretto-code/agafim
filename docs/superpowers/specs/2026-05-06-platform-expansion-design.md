# Design Doc: AGAFIM Platform Expansion

## Context

Expansion of the current Astro + Payload CMS app to include full management features identified in the `agafim-final.html` prototype.

## Proposed Architecture

- **Astro SSR Frontend:**
  - `output: 'server'` in `astro.config.mjs`.
  - All pages rendered on the server to allow dynamic content and robust authentication.
  - `src/pages/area-do-usuario/*`: Auth protection via middleware.
- **Payload CMS Backend:**
  - Centralized data source for all features.
  - Custom Access Control based on user roles (`associado`, `diretoria`, `marketing`, `presidente`).

## Detailed Schema Design

### 1. Events (Collection)

- `title`: Text (required)
- `date`: Date (required)
- `time`: Text
- `location`: Text
- `description`: Textarea

### 2. Forum (Collections)

**ForumThreads:**

- `title`: Text (required)
- `author`: Relationship (Users, required)
- `category`: Select (Jurídico, Geral, etc.)
- `status`: Select (Aberto, Fechado)

**ForumMessages:**

- `thread`: Relationship (ForumThreads, required)
- `author`: Relationship (Users, required)
- `body`: RichText/Textarea (required)
- `attachments`: Upload (Media)

### 3. Filiation & Users

**FiliationRequests:**

- `fullName`: Text
- `cpf`: Text
- `email`: Email
- `municipality`: Text
- `jobTitle`: Text
- `phone`: Text
- `status`: Select (pending, approved, rejected)

### 4. Financial (Collections)

**Payments:**

- `user`: Relationship (Users, required)
- `month`: Date (month/year picker)
- `amount`: Number
- `receipt`: Upload (Media)

**Accounting:**

- `type`: Select (Income, Expense)
- `category`: Select (Mensalidade, Eventos, Marketing, etc.)
- `amount`: Number
- `date`: Date
- `description`: Text
- `attachments`: Upload (Media)

### 5. Legal (Collection)

**LegalCases:**

- `municipality`: Text
- `caseType`: Select
- `status`: Select
- `description`: Textarea
- `updates`: Array of { date: Date, text: Text }

## Auth Flow

- Astro Middleware checks for Payload JWT cookie.
- If missing/invalid, redirects to `/area-do-usuario/login`.
- Payload API `/api/users/me` used for server-side verification.

## Success Criteria

- [ ] All collections created and visible in Payload Admin.
- [ ] Astro SSR pages can fetch and display protected data.
- [ ] Roles correctly restrict access to Accounting/Filiation mgmt.
