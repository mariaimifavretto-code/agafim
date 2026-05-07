import type { CollectionConfig } from 'payload'

export const ForumMessages: CollectionConfig = {
  slug: 'forum-messages',
  labels: {
    singular: 'Mensagem',
    plural: 'Mensagens',
  },
  admin: {
    defaultColumns: ['thread', 'author', 'createdAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'thread',
      type: 'relationship',
      relationTo: 'forum-threads',
      required: true,
      label: 'Tópico',
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      label: 'Autor',
    },
    {
      name: 'body',
      type: 'richText',
      required: true,
      label: 'Mensagem',
    },
    {
      name: 'attachments',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: 'Anexos',
    },
  ],
  timestamps: true,
}
