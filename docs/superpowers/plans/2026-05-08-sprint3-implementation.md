# Sprint 3 Implementation Plan: Finance & Management

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the financial management (personal payments, business accounting) and filiation approval workflow for the AGAFIM frontend using Astro SSR.

**Architecture:** Use Astro SSR pages. Data fetching for initial render happens in the `.astro` files. React islands handle interactive forms. `api.ts` provides data fetching utilities (client and server compatible).

**Tech Stack:** React, Astro, TailwindCSS, Payload API.

---

### Task 1: API Utilities and Endpoints

**Files:**

- Modify: `/home/guifavretto/Projects/agafim/frontend/src/lib/api.ts`

- [ ] **Step 1: Add API methods**

```typescript
export interface Payment {
  id: string;
  month: string;
  amount: number;
  receipt?: { url: string };
}

export interface Accounting {
  id: string;
  type: 'Income' | 'Expense';
  category: string;
  amount: number;
  date: string;
  description: string;
}

export async function uploadMedia(file: File): Promise<{ id: string } | null> {
  const token = getStoredToken();
  const formData = new FormData();
  formData.append('file', file);
  try {
    const res = await safeFetch(`${PAYLOAD_URL}/api/media`, {
      method: 'POST',
      headers: { Authorization: `JWT ${token}` },
      body: formData,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}

export async function fetchMyPayments(): Promise<Payment[]> {
  const token = getStoredToken();
  try {
    const data = await fetchJSON(`${PAYLOAD_URL}/api/payments?sort=-month`, {
      headers: { Authorization: `JWT ${token}` }
    });
    return data.docs || [];
  } catch { return []; }
}

export async function fetchAccounting(): Promise<Accounting[]> {
  const token = getStoredToken();
  try {
    const data = await fetchJSON(`${PAYLOAD_URL}/api/accounting?sort=-date`, {
      headers: { Authorization: `JWT ${token}` }
    });
    return data.docs || [];
  } catch { return []; }
}

export async function createAccounting(data: any): Promise<boolean> {
  const token = getStoredToken();
  try {
    const res = await safeFetch(`${PAYLOAD_URL}/api/accounting`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `JWT ${token}` },
      body: JSON.stringify(data),
    });
    return res.ok;
  } catch { return false; }
}

export async function fetchPendingFiliations(): Promise<any[]> {
  const token = getStoredToken();
  try {
    const data = await fetchJSON(`${PAYLOAD_URL}/api/filiation-requests?where[status][equals]=pending`, {
      headers: { Authorization: `JWT ${token}` }
    });
    return data.docs || [];
  } catch { return []; }
}

export async function approveFiliation(id: string): Promise<boolean> {
  const token = getStoredToken();
  try {
    const res = await safeFetch(`${PAYLOAD_URL}/api/filiation-requests/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `JWT ${token}` },
      body: JSON.stringify({ status: 'approved' }),
    });
    return res.ok;
  } catch { return false; }
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/lib/api.ts
git commit -m "feat(api): add financial and filiation endpoints"
```

---

### Task 2: Associate Financial Page (SSR)

**Files:**

- Create: `/home/guifavretto/Projects/agafim/frontend/src/components/react/FinanceiroAssociado.tsx`
- Create: `/home/guifavretto/Projects/agafim/frontend/src/pages/area-do-usuario/financeiro.astro`

- [ ] **Step 1: Create Component (Props-driven)**

```tsx
import React from 'react';
import type { Payment } from '../../lib/api';

export default function FinanceiroAssociado({ initialPayments }: { initialPayments: Payment[] }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Histórico de Pagamentos</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="p-2">Mês</th>
            <th className="p-2">Valor</th>
            <th className="p-2">Comprovante</th>
          </tr>
        </thead>
        <tbody>
          {initialPayments.map(p => (
            <tr key={p.id} className="border-b border-gray-700">
              <td className="p-2">{p.month}</td>
              <td className="p-2">R$ {p.amount}</td>
              <td className="p-2">{p.receipt ? <a href={p.receipt.url} className="text-blue-400">Ver</a> : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

- [ ] **Step 2: Create SSR Page**

```astro
---
import RestrictedLayout from '../../components/RestrictedLayout.astro';
import FinanceiroAssociado from '../../components/react/FinanceiroAssociado';
import { fetchMyPaymentsServer } from '../../lib/api'; // Assume server-side variant or updated fetch

const payments = await fetchMyPaymentsServer(Astro.cookies.get('payload-token')?.value);
---

<RestrictedLayout title="Financeiro">
  <div class="container page">
    <FinanceiroAssociado initialPayments={payments} client:load />
  </div>
</RestrictedLayout>
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/react/FinanceiroAssociado.tsx frontend/src/pages/area-do-usuario/financeiro.astro
git commit -m "feat(finance): add payment history page with SSR"
```

---

### Task 3: Accounting Dashboard (Admin SSR)

**Files:**

- Create: `/home/guifavretto/Projects/agafim/frontend/src/components/react/ContabilidadeAdmin.tsx`
- Create: `/home/guifavretto/Projects/agafim/frontend/src/pages/area-do-usuario/contabilidade.astro`

- [ ] **Step 1: Create Component**

```tsx
import React from 'react';
import type { Accounting } from '../../lib/api';

export default function ContabilidadeAdmin({ initialData }: { initialData: Accounting[] }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Livro Caixa</h2>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card p-4">Receita: R$ {initialData.filter(i => i.type === 'Income').reduce((a, b) => a + b.amount, 0)}</div>
        <div className="card p-4">Despesa: R$ {initialData.filter(i => i.type === 'Expense').reduce((a, b) => a + b.amount, 0)}</div>
        <div className="card p-4">Saldo: R$ {initialData.reduce((a, b) => a + (b.type === 'Income' ? b.amount : -b.amount), 0)}</div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create SSR Page**

```astro
---
import RestrictedLayout from '../../components/RestrictedLayout.astro';
import ContabilidadeAdmin from '../../components/react/ContabilidadeAdmin';
import { fetchAccountingServer } from '../../lib/api';

const data = await fetchAccountingServer(Astro.cookies.get('payload-token')?.value);
---
<RestrictedLayout title="Contabilidade">
  <div class="container page">
    <ContabilidadeAdmin initialData={data} client:load />
  </div>
</RestrictedLayout>
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/react/ContabilidadeAdmin.tsx frontend/src/pages/area-do-usuario/contabilidade.astro
git commit -m "feat(admin): add accounting dashboard with SSR"
```

---

### Task 4: Filiation Workflow (Admin SSR)

**Files:**

- Create: `/home/guifavretto/Projects/agafim/frontend/src/components/react/GestaoFiliacoes.tsx`
- Create: `/home/guifavretto/Projects/agafim/frontend/src/pages/area-do-usuario/filiacoes.astro`

- [ ] **Step 1: Create Component**

```tsx
import React from 'react';
import { approveFiliation } from '../../lib/api';

export default function GestaoFiliacoes({ initialRequests }: { initialRequests: any[] }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Filiações Pendentes</h2>
      {initialRequests.map(r => (
        <div key={r.id} className="card p-4 flex justify-between">
          <span>{r.fullName} ({r.email})</span>
          <button onClick={() => approveFiliation(r.id).then(() => window.location.reload())} className="bg-green-600 px-3 py-1 rounded">Aprovar</button>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create SSR Page**

```astro
---
import RestrictedLayout from '../../components/RestrictedLayout.astro';
import GestaoFiliacoes from '../../components/react/GestaoFiliacoes';
import { fetchPendingFiliationsServer } from '../../lib/api';

const reqs = await fetchPendingFiliationsServer(Astro.cookies.get('payload-token')?.value);
---
<RestrictedLayout title="Filiações">
  <div class="container page">
    <GestaoFiliacoes initialRequests={reqs} client:load />
  </div>
</RestrictedLayout>
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/react/GestaoFiliacoes.tsx frontend/src/pages/area-do-usuario/filiacoes.astro
git commit -m "feat(admin): add filiation approval workflow with SSR"
```
