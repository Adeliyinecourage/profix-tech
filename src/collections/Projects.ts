import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { isStaff, publishedOrStaff } from '@/access'
import { slugField } from '@/fields/slug'
import { serviceDepartments } from './Services'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'department', 'completedOn', '_status'], group: 'Content' },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  versions: { drafts: true, maxPerDoc: 20 },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField(),
    { name: 'department', type: 'select', options: [...serviceDepartments], required: true, admin: { position: 'sidebar' } },
    { name: 'client', type: 'text', admin: { description: 'Client name, or leave blank for confidential work.' } },
    { name: 'location', type: 'text' },
    { name: 'completedOn', type: 'date', admin: { position: 'sidebar', date: { pickerAppearance: 'monthOnly' } } },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'summary', type: 'textarea', required: true, maxLength: 280 },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    {
      name: 'gallery',
      type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    { name: 'details', type: 'richText', editor: lexicalEditor() },
    { name: 'relatedServices', type: 'relationship', relationTo: 'services', hasMany: true },
  ],
}
