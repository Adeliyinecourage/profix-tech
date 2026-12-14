import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Services } from './collections/Services'
import { Projects } from './collections/Projects'
import { Products } from './collections/Products'
import { Posts } from './collections/Posts'
import { Testimonials } from './collections/Testimonials'
import { Enquiries } from './collections/Enquiries'
import { Bookings } from './collections/Bookings'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export default buildConfig({
  serverURL: siteUrl,
  secret: process.env.PAYLOAD_SECRET || '',
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' — ProFix Tech Admin' },
    components: {
      beforeDashboard: ['@/components/admin/BeforeDashboard'],
    },
  },
  collections: [Users, Media, Pages, Services, Projects, Products, Posts, Testimonials, Enquiries, Bookings],
  globals: [SiteSettings],
  localization: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
    fallback: true,
  },
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || '' },
    // Schema changes go through migrations (`npm run migrate:create`, `npm run migrate`).
    push: process.env.NODE_ENV !== 'production',
  }),
  cors: [siteUrl],
  csrf: [siteUrl],
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  plugins: [
    seoPlugin({
      collections: ['pages', 'services', 'projects', 'products', 'posts'],
      uploadsCollection: 'media',
      tabbedUI: true,
      generateTitle: ({ doc }) => `${doc?.title || doc?.name || 'ProFix Tech'} | ProFix Tech`,
      generateDescription: ({ doc }) => doc?.summary || doc?.excerpt || doc?.shortDescription || '',
    }),
  ],
})
