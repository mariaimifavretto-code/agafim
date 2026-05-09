# Design Doc: Sprint 3 - Financial & Management (Astro Frontend)

## Context
Implementing the Financial and Management features (Sprint 3) entirely within the Astro frontend. The target audience is two-fold:
1. **Associado (Regular User):** Needs to see their personal payment history and upload receipts.
2. **Diretoria/Presidente (Admin):** Needs a dashboard to see overall Accounting (Income/Expense), and a workflow to approve/reject Filiation Requests.

## Architecture & Routing
Using the established React SPA pattern with HashRouter for complex views, or dedicated Astro pages with React islands depending on component size. Given we already have the `RestrictedLayout.astro`, we will add new SSG pages wrapping React applications.

### 1. Extrato de Pagamentos (Associado)
- **Route:** `/area-do-usuario/financeiro.astro`
- **React Component:** `<FinanceiroAssociado client:load />`
- **Features:** 
  - List `Payments` where `user` matches current user ID.
  - Form to register a new payment (inform month, amount) + File Upload for receipt.

### 2. Painel de Contabilidade (Admin)
- **Route:** `/area-do-usuario/contabilidade.astro`
- **React Component:** `<ContabilidadeAdmin client:load />`
- **Auth Guard:** Component explicitly checks if `user.roles.includes('diretoria') || user.roles.includes('presidente')`. Renders "Access Denied" otherwise.
- **Features:**
  - View all `Accounting` records (Income vs Expense).
  - Simple KPI cards (Total Income, Total Expense, Balance).
  - Form to add new `Accounting` record (Requires Media upload for receipts).

### 3. Workflow de Filiação (Admin)
- **Route:** `/area-do-usuario/filiacoes.astro`
- **React Component:** `<GestaoFiliacoes client:load />`
- **Auth Guard:** Same as Accounting.
- **Features:**
  - List `FiliationRequests` with status `pending`.
  - Buttons to `Approve` or `Reject`.
  - Action `Approve`: Updates request status to `approved`, and triggers a Payload endpoint (or manual API call sequence) to create a `User` record with role `associado`.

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
