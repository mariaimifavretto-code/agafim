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
import { gcsStorage } from '@payloadcms/storage-gcs'

import { Users } from './collections/Users.ts'
import { Media } from './collections/Media.ts'
import { Posts } from './collections/Posts.ts'
import { News } from './collections/News.ts'
import { Denuncias } from './collections/Denuncias.ts'
import { Events } from './collections/Events.ts'
import { ForumThreads } from './collections/ForumThreads.ts'
import { ForumMessages } from './collections/ForumMessages.ts'
import { Payments } from './collections/Payments.ts'
import { Accounting } from './collections/Accounting.ts'
import { LegalCases } from './collections/LegalCases.ts'
import { FiliationRequests } from './collections/FiliationRequests.ts'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  cors: [ process.env.SITE_URL ?? '' ],
  csrf: [ process.env.SITE_URL ?? '' ],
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
    gcsStorage({
      collections: {
        media: true,
      },
      bucket: process.env.GCS_BUCKET ?? '',
      options: {
        apiEndpoint: process.env.GCS_API_ENDPOINT,
        projectId: process.env.GCS_PROJECT_ID,
      }
    }),
  ],
})
