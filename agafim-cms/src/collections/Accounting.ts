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
