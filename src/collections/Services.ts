import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { isStaff, publishedOrStaff } from '@/access'
import { slugField } from '@/fields/slug'

export const serviceDepartments = [
  { label: 'Device Repair and Maintenance', value: 'device-repair' },
  { label: 'Advanced Electronics and Board Repairs', value: 'board-repair' },
  { label: 'IT Infrastructure and Networking', value: 'networking' },
  { label: 'Security Systems', value: 'security' },
  { label: 'Automation', value: 'automation' },
  { label: 'Digital Solutions', value: 'digital' },
  { label: 'Technology Sales', value: 'sales' },
] as const

export const Services: CollectionConfig = {
  slug: 'services',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'department', '_status', 'order'], group: 'Content' },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  versions: { drafts: true, maxPerDoc: 20 },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField(),
    {
      name: 'department',
      type: 'select',
      required: true,
      options: [...serviceDepartments],
      admin: { position: 'sidebar' },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar', description: 'Lower numbers appear first.' } },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar', description: 'Show on the homepage.' } },
    { name: 'summary', type: 'textarea', required: true, maxLength: 280, localized: true },
    { name: 'icon', type: 'text', admin: { description: 'Icon name used by the design system.' } },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'description', type: 'richText', editor: lexicalEditor(), localized: true },
    {
      name: 'offerings',
      type: 'array',
      labels: { singular: 'Offering', plural: 'Offerings' },
      admin: { description: 'Bullet list of what is covered, e.g. "Screen replacement".' },
      fields: [{ name: 'label', type: 'text', required: true, localized: true }],
    },
    {
      name: 'faqs',
      type: 'array',
      labels: { singular: 'FAQ', plural: 'FAQs' },
      fields: [
        { name: 'question', type: 'text', required: true, localized: true },
        { name: 'answer', type: 'textarea', required: true, localized: true },
      ],
    },
    {
      name: 'locations',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Accra', value: 'accra' },
        { label: 'Bolgatanga', value: 'bolgatanga' },
        { label: 'Ghana-wide', value: 'ghana' },
      ],
      admin: { position: 'sidebar', description: 'Used for location-specific SEO landing pages.' },
    },
  ],
}
