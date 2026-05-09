import { postgresAdapter } from '@payloadcms/db-postgres'
import {
  lexicalEditor,
  BoldFeature,
  ItalicFeature,
  UnderlineFeature,
  LinkFeature,
  UploadFeature,
  HeadingFeature,
  OrderedListFeature,
  UnorderedListFeature,
  BlockquoteFeature,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { gcsAdapter } from '@payloadcms/storage-gcs'
import { cloudStorage } from '@payloadcms/plugin-cloud-storage'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { News } from './collections/News'
import { Denuncias } from './collections/Denuncias'
import { Events } from './collections/Events'
import { ForumThreads } from './collections/ForumThreads'
import { ForumMessages } from './collections/ForumMessages'
import { Payments } from './collections/Payments'
import { Accounting } from './collections/Accounting'
import { LegalCases } from './collections/LegalCases'
import { FiliationRequests } from './collections/FiliationRequests'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Posts, News, Denuncias, Events, ForumThreads, ForumMessages, Payments, Accounting, LegalCases, FiliationRequests],
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures, // Traz o básico (Bold, Italic, etc)
      HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }), // H1 é reservado para o título da página no Astro
      LinkFeature({
        enabledCollections: ['posts', 'noticias'], // Permite criar links internos facilmente
      }),
      UploadFeature({
        collections: {
          media: {
            fields: [
              {
                name: 'caption',
                type: 'text',
                label: 'Legenda da Imagem',
              },
            ],
          },
        },
      }),
      OrderedListFeature(),
      UnorderedListFeature(),
      BlockquoteFeature(),
    ],
  }),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [
    cloudStorage({
      collections: {
        media: {
          adapter: gcsAdapter({
            bucket: process.env.GCS_BUCKET || '',
            options: {
              projectId: process.env.GCS_PROJECT_ID || '',
            },
          }),
        },
      },
    }),
  ],
})
