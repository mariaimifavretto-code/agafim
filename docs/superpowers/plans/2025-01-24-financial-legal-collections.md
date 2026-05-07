# Financial & Legal Collections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create Payments, Accounting, LegalCases, and FiliationRequests collections in Payload CMS.

**Architecture:** Define 4 new collection files in `src/collections`, register them in `payload.config.ts`, and verify via type generation.

**Tech Stack:** Payload CMS, TypeScript.

---

### Task 1: Create Payments Collection

**Files:**
- Create: `agafim-cms/src/collections/Payments.ts`

- [ ] **Step 1: Write Payments.ts**

```typescript
import type { CollectionConfig } from 'payload'

export const Payments: CollectionConfig = {
  slug: 'payments',
  admin: {
    useAsTitle: 'month',
    defaultColumns: ['user', 'month', 'amount', 'status'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'month',
      type: 'text', // Format: MM/YYYY or similar
      required: true,
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Paid', value: 'paid' },
        { label: 'Canceled', value: 'canceled' },
      ],
      defaultValue: 'pending',
      required: true,
    },
    {
      name: 'receipt',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'paymentDate',
      type: 'date',
    },
  ],
  timestamps: true,
}
```

### Task 2: Create Accounting Collection

**Files:**
- Create: `agafim-cms/src/collections/Accounting.ts`

- [ ] **Step 1: Write Accounting.ts**

```typescript
import type { CollectionConfig } from 'payload'

export const Accounting: CollectionConfig = {
  slug: 'accounting',
  admin: {
    useAsTitle: 'description',
    defaultColumns: ['date', 'type', 'category', 'amount'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Income', value: 'income' },
        { label: 'Expense', value: 'expense' },
      ],
      required: true,
    },
    {
      name: 'category',
      type: 'text', // e.g. Salary, Rent, Donation
      required: true,
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
    },
    {
      name: 'date',
      type: 'date',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'attachments',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
  ],
  timestamps: true,
}
```

### Task 3: Create LegalCases Collection

**Files:**
- Create: `agafim-cms/src/collections/LegalCases.ts`

- [ ] **Step 1: Write LegalCases.ts**

```typescript
import type { CollectionConfig } from 'payload'

export const LegalCases: CollectionConfig = {
  slug: 'legal-cases',
  admin: {
    useAsTitle: 'caseNumber',
    defaultColumns: ['municipality', 'type', 'status'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'caseNumber',
      type: 'text',
      required: true,
    },
    {
      name: 'municipality',
      type: 'text',
      required: true,
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Civil', value: 'civil' },
        { label: 'Labor', value: 'labor' },
        { label: 'Administrative', value: 'administrative' },
        { label: 'Other', value: 'other' },
      ],
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Open', value: 'open' },
        { label: 'In Progress', value: 'in-progress' },
        { label: 'Closed', value: 'closed' },
      ],
      defaultValue: 'open',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'updates',
      type: 'array',
      fields: [
        {
          name: 'date',
          type: 'date',
          required: true,
        },
        {
          name: 'content',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
  timestamps: true,
}
```

### Task 4: Create FiliationRequests Collection

**Files:**
- Create: `agafim-cms/src/collections/FiliationRequests.ts`

- [ ] **Step 1: Write FiliationRequests.ts**

```typescript
import type { CollectionConfig } from 'payload'

export const FiliationRequests: CollectionConfig = {
  slug: 'filiation-requests',
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'municipality', 'jobTitle', 'status'],
  },
  access: {
    read: () => true,
    create: () => true,
  },
  fields: [
    {
      name: 'fullName',
      type: 'text',
      required: true,
    },
    {
      name: 'cpf',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'municipality',
      type: 'text',
      required: true,
    },
    {
      name: 'jobTitle',
      type: 'text',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Approved', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
      ],
      defaultValue: 'pending',
      required: true,
    },
  ],
  timestamps: true,
}
```

### Task 5: Register Collections and Verify

**Files:**
- Modify: `agafim-cms/src/payload.config.ts`

- [ ] **Step 1: Update payload.config.ts**

```typescript
// Import new collections
import { Payments } from './collections/Payments'
import { Accounting } from './collections/Accounting'
import { LegalCases } from './collections/LegalCases'
import { FiliationRequests } from './collections/FiliationRequests'

// Add to collections array:
// collections: [Users, Media, Posts, News, Denuncias, Events, ForumThreads, ForumMessages, Payments, Accounting, LegalCases, FiliationRequests],
```

- [ ] **Step 2: Generate types to verify**

Run: `cd agafim-cms && npm run payload generate:types`
Expected: Success, `payload-types.ts` updated.
