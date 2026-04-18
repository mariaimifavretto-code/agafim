import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    // Email added by default
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      options: ['admin', 'editor', 'user'],
      defaultValue: ['user'],
      required: true,
      saveToJWT: true,
      access: {
        update: ({ req: { user } }) => Boolean(user?.roles?.includes('admin')),
      },
    },
    {
      name: 'nome',
      type: 'text',
      label: 'Nome do Associado',
      required: true,
    },
    {
      name: 'municipio',
      type: 'text',
      label: 'Município',
    },
    {
      name: 'cargo',
      type: 'text',
      label: 'Cargo',
    },
    {
      name: 'associadoStatus',
      type: 'select',
      label: 'Status do Associado',
      options: [
        { label: 'Ativo', value: 'ativo' },
        { label: 'Pendente', value: 'pendente' },
        { label: 'Inativo', value: 'inativo' },
      ],
      defaultValue: 'pendente',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'statusFinanceiro',
      type: 'select',
      label: 'Status Financeiro',
      options: [
        { label: 'Adimplente', value: 'adimplente' },
        { label: 'Inadimplente', value: 'inadimplente' },
      ],
      defaultValue: 'adimplente',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
