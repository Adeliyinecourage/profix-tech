import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { isStaff, publishedOrStaff } from '@/access'
import { slugField } from '@/fields/slug'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'category', 'price', 'stockStatus', '_status'], group: 'Shop' },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  versions: { drafts: true, maxPerDoc: 10 },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    slugField(),
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Laptops', value: 'laptops' },
        { label: 'Smartphones', value: 'smartphones' },
        { label: 'Computer accessories', value: 'computer-accessories' },
        { label: 'Phone accessories', value: 'phone-accessories' },
        { label: 'Other technology', value: 'other' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'brand', type: 'text', localized: true, admin: { position: 'sidebar' } },
    {
      name: 'condition',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Refurbished', value: 'refurbished' },
        { label: 'Used', value: 'used' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'price', type: 'number', required: true, min: 0, admin: { description: 'Price in Ghana cedis (GHS).' } },
    { name: 'compareAtPrice', type: 'number', min: 0, admin: { description: 'Original price, shown struck through for offers.' } },
    {
      name: 'stockStatus',
      type: 'select',
      defaultValue: 'in-stock',
      options: [
        { label: 'In stock', value: 'in-stock' },
        { label: 'Low stock', value: 'low-stock' },
        { label: 'Out of stock', value: 'out-of-stock' },
        { label: 'Order on request', value: 'on-request' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'shortDescription', type: 'textarea', maxLength: 280, localized: true },
    {
      name: 'images',
      type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    { name: 'description', type: 'richText', editor: lexicalEditor(), localized: true },
    {
      name: 'specifications',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true, localized: true },
        { name: 'value', type: 'text', required: true, localized: true },
      ],
    },
  ],
}
