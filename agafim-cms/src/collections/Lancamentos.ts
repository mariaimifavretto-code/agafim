import type { CollectionConfig } from 'payload'

export const Lancamentos: CollectionConfig = {
  slug: 'lancamentos',
  admin: {
    useAsTitle: 'description',
    defaultColumns: ['date', 'type', 'category', 'valor'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user?.roles?.includes('admin') || user?.roles?.includes('editor')),
    update: ({ req: { user } }) => Boolean(user?.roles?.includes('admin') || user?.roles?.includes('editor')),
    delete: ({ req: { user } }) => Boolean(user?.roles?.includes('admin')),
  },
  fields: [
    {
      name: 'date',
      type: 'date',
      required: true,
      label: 'Data',
      admin: {
        date: {
          displayFormat: 'd/MM/yyyy',
        },
      },
    },
    {
      name: 'associado',
      type: 'relationship',
      relationTo: 'users',
      label: 'Associado',
      admin: {
        description: 'Vincula o lançamento ao associado quando for um pagamento ou mensalidade.',
      },
    },
    {
      name: 'mes',
      type: 'text',
      label: 'Mês',
      admin: {
        description: 'Mês de referência para pagamentos ou contribuições recorrentes.',
      },
    },
    {
      name: 'type',
      type: 'select',
      label: 'Tipo',
      required: true,
      options: [
        { label: 'Entrada', value: 'entrada' },
        { label: 'Despesa', value: 'despesa' },
      ],
      defaultValue: 'despesa',
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Mensalidades', value: 'mensalidades' },
        { label: 'Contribuição espontânea', value: 'contribuicao' },
        { label: 'Serviços jurídicos', value: 'servicos-juridicos' },
        { label: 'Serviços contábeis', value: 'servicos-contabeis' },
        { label: 'Eventos', value: 'eventos' },
        { label: 'Material/Infraestrutura', value: 'material' },
        { label: 'Comunicação/Marketing', value: 'comunicacao' },
        { label: 'Taxas bancárias', value: 'taxas-bancarias' },
        { label: 'Outros', value: 'outros' },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Descrição',
      required: true,
    },
    {
      name: 'valor',
      type: 'number',
      required: true,
      label: 'Valor',
    },
    {
      name: 'obs',
      type: 'textarea',
      label: 'Observações',
    },
    {
      name: 'comprovante',
      type: 'upload',
      relationTo: 'media',
      label: 'Comprovante',
    },
    {
      name: 'responsavel',
      type: 'relationship',
      relationTo: 'users',
      label: 'Responsável',
    },
  ],
  timestamps: true,
}
