import type { CollectionConfig } from 'payload'

export const ForumThreads: CollectionConfig = {
  slug: 'forum-threads',
  labels: {
    singular: 'Tópico',
    plural: 'Tópicos',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'category', 'status', 'createdAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Título',
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      label: 'Autor',
    },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Geral', value: 'Geral' },
        { label: 'Jurídico', value: 'Jurídico' },
        { label: 'Assuntos Parlamentares', value: 'Assuntos Parlamentares' },
      ],
      defaultValue: 'Geral',
      label: 'Categoria',
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Aberto', value: 'Aberto' },
        { label: 'Fechado', value: 'Fechado' },
      ],
      defaultValue: 'Aberto',
      label: 'Status',
    },
  ],
  timestamps: true,
}
