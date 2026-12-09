import type { CollectionConfig } from 'payload'
import { anyoneCreate, isStaff } from '@/access'

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'status', 'createdAt'],
    group: 'Customers',
  },
  // Public forms may create records. Only staff can read or change them.
  access: { create: anyoneCreate, read: isStaff, update: isStaff, delete: isStaff },
  fields: [
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'general',
      options: [
        { label: 'General enquiry', value: 'general' },
        { label: 'Corporate quotation', value: 'quotation' },
        { label: 'Product enquiry', value: 'product' },
      ],
    },
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true, maxLength: 30 },
    { name: 'company', type: 'text', maxLength: 160 },
    { name: 'service', type: 'relationship', relationTo: 'services' },
    { name: 'product', type: 'relationship', relationTo: 'products' },
    { name: 'message', type: 'textarea', required: true, maxLength: 4000 },
    { name: 'budgetRange', type: 'text', admin: { condition: (data) => data?.type === 'quotation' } },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'In progress', value: 'in-progress' },
        { label: 'Quoted', value: 'quoted' },
        { label: 'Won', value: 'won' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
      // Public submitters cannot choose a status.
      access: { create: ({ req: { user } }) => Boolean(user) },
    },
    { name: 'internalNotes', type: 'textarea', access: { read: ({ req: { user } }) => Boolean(user), create: ({ req: { user } }) => Boolean(user), update: ({ req: { user } }) => Boolean(user) } },
    { name: 'consent', type: 'checkbox', required: true, admin: { description: 'Customer agreed to be contacted and to the Privacy Policy.' } },
  ],
}
