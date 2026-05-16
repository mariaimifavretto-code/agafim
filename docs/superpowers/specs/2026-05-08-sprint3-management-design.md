# Design Doc: Sprint 3 - Financial & Management (Astro Frontend)

## Context

Implementing the Financial and Management features (Sprint 3) entirely within the Astro frontend. The target audience is two-fold:

1. **Associado (Regular User):** Needs to see their personal payment history and upload receipts.
2. **Diretoria/Presidente (Admin):** Needs a dashboard to see overall Accounting (Income/Expense), and a workflow to approve/reject Filiation Requests.

## Architecture & Routing

Using Astro SSR pages. The `RestrictedLayout.astro` uses server-side middleware for session validation. Data is fetched on the server in `.astro` files and passed to React components as props for high-performance initial render, or fetched on the client for highly interactive lists.

### 1. Extrato de Pagamentos (Associado)

- **Route:** `/area-do-usuario/financeiro`
- **Component:** `FinanceiroAssociado.tsx` (React island)
- **SSR Handling:** Astro fetches `Payments` for the logged-in user and passes to the component.

### 2. Painel de Contabilidade (Admin)

- **Route:** `/area-do-usuario/contabilidade`
- **Component:** `ContabilidadeAdmin.tsx` (React island)
- **SSR Handling:** Astro checks user roles on the server. If not admin, redirects or shows 403. Fetches `Accounting` records and passes to component.

### 3. Workflow de Filiação (Admin)

- **Route:** `/area-do-usuario/filiacoes`
- **Component:** `GestaoFiliacoes.tsx` (React island)
- **SSR Handling:** Server-side role check. Fetches pending requests on the server.

## Data Layer (`api.ts` updates)

Need new endpoints wrapping Payload CMS:

- `fetchMyPayments()`
- `createPayment(data, file?)`
- `fetchAccountingRecords()`
- `createAccountingRecord(data, file?)`
- `fetchPendingFiliations()`
- `approveFiliation(id)`
- `rejectFiliation(id)`
- Optional `uploadMedia(file)` utility to get a Media ID before saving the record.

## Security

- All admin endpoints in Payload must be protected by Access Control (already done in Sprint 1). The frontend only hides the UI, the backend enforces the security.
