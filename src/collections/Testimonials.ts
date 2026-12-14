import type { CollectionConfig } from 'payload'
import { isStaff, publishedOrStaff } from '@/access'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: { useAsTitle: 'authorName', defaultColumns: ['authorName', 'rating', 'featured', '_status'], group: 'Content' },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  versions: { drafts: true },
  fields: [
    { name: 'authorName', type: 'text', required: true },
    { name: 'authorRole', type: 'text', localized: true, admin: { description: 'e.g. "Operations Manager, Acme Ltd".' } },
    { name: 'quote', type: 'textarea', required: true, localized: true },
    { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'service', type: 'relationship', relationTo: 'services' },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
}
