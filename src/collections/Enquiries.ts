import type { CollectionConfig } from 'payload'
import { anyoneCreate, canHandleCustomers, canHandleCustomersField, isAdmin } from '@/access'

const customerStaffFieldAccess = {
  read: canHandleCustomersField,
  create: canHandleCustomersField,
  update: canHandleCustomersField,
}

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  admin: {
    useAsTitle: 'name',
    description: 'Follow up on general questions, product enquiries and corporate quotation requests.',
    defaultColumns: ['name', 'type', 'phone', 'email', 'status', 'createdAt'],
    defaultSort: '-createdAt',
    listSearchableFields: ['name', 'email', 'phone', 'company', 'message'],
    group: 'Customers',
  },
  // Public forms may create enquiries. Only admins and technicians can view or process them.
  access: {
    create: anyoneCreate,
    read: canHandleCustomers,
    update: canHandleCustomers,
    delete: isAdmin,
  },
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
    {
      name: 'budgetRange',
      type: 'text',
      admin: {
        condition: (data) => data?.type === 'quotation',
        description: 'Customer-provided budget or expected project range.',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New — not reviewed', value: 'new' },
        { label: 'In progress', value: 'in-progress' },
        { label: 'Quote sent', value: 'quoted' },
        { label: 'Won — customer accepted', value: 'won' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar', description: 'Keep this updated so the team knows the next step.' },
      // Public submitters cannot set or change the workflow status.
      access: { create: canHandleCustomersField, update: canHandleCustomersField },
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      access: customerStaffFieldAccess,
      admin: { description: 'Private follow-up notes for admins and technicians only.' },
    },
    {
      name: 'consent',
      type: 'checkbox',
      required: true,
      admin: { description: 'Customer agreed to be contacted and to the Privacy Policy.' },
    },
  ],
}
