import { getPayload } from 'payload';
import config from '../src/payload.config.ts';

async function seedContent() {
  const payload = await getPayload({ config });

  // Criar Notícia
  // @ts-ignore
  await payload.create({
    collection: 'noticias',
    data: {
      title: 'Nova Vitória Jurídica da AGAFIM',
      summary: 'Resumo da vitória',
      content: { root: { type: 'root', version: 1, direction: 'ltr', format: '', indent: 0, children: [{ type: 'paragraph', version: 1, direction: 'ltr', format: '', indent: 0, children: [{ type: 'text', version: 1, text: 'Conteúdo da notícia', detail: 0, format: 0, mode: 'normal', style: '' }] }] } },
      status: 'published',
      publishedAt: new Date().toISOString(),
      author: 1,
    },
    overrideAccess: true,
  });
// Criar Caso Jurídico
await payload.create({
  collection: 'legal-cases',
  data: {
    caseNumber: '12345/2026',
    municipality: 'Porto Alegre',
    type: 'civil',
    status: 'open',
    description: 'Ação coletiva sobre reenquadramento de vencimentos.',
  },
  overrideAccess: true,
});


  // Criar Post (ex: assunto parlamentar)
  // @ts-ignore
  await payload.create({
    collection: 'posts',
    data: {
      title: 'Projeto de Lei 456/2026',
      slug: 'projeto-lei-456-2026',
      summary: 'Resumo do PL 456',
      content: { root: { type: 'root', version: 1, direction: 'ltr', format: '', indent: 0, children: [{ type: 'paragraph', version: 1, direction: 'ltr', format: '', indent: 0, children: [{ type: 'text', version: 1, text: 'Estamos acompanhando de perto...', detail: 0, format: 0, mode: 'normal', style: '' }] }] } },
      category: 'parlamentar',
      status: 'published',
      author: 1,
    },
    overrideAccess: true,
  });

  console.log('Conteúdo semeado com sucesso!');
  process.exit(0);
}

seedContent().catch(err => {
  console.error(err);
  process.exit(1);
});
