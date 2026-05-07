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
