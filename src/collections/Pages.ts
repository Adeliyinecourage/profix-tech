import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { isStaff, publishedOrStaff } from '@/access'
import { slugField } from '@/fields/slug'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', '_status', 'updatedAt'], group: 'Content' },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  versions: { drafts: true, maxPerDoc: 20 },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField(),
    { name: 'heroHeading', type: 'text', localized: true },
    { name: 'heroSubheading', type: 'textarea', localized: true },
    { name: 'heroImage', type: 'upload', relationTo: 'media', admin: { description: 'Optional wide image for the page hero or banner.' } },
    { name: 'storyHeading', type: 'text', localized: true, admin: { description: 'Heading for the About page story section.' } },
    { name: 'storyText', type: 'textarea', localized: true, admin: { description: 'A short, factual introduction to the company. Avoid unverified claims.' } },
    { name: 'storyImage', type: 'upload', relationTo: 'media', admin: { description: 'Separate image used only in the About page story section.' } },
    { name: 'content', type: 'richText', editor: lexicalEditor(), localized: true },
  ],
}
