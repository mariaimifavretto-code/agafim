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
