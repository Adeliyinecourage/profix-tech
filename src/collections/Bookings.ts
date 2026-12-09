import type { CollectionConfig } from 'payload'
import { anyoneCreate, canHandleCustomers, canHandleCustomersField, isAdmin } from '@/access'

const customerStaffFieldAccess = {
  read: canHandleCustomersField,
  create: canHandleCustomersField,
  update: canHandleCustomersField,
}

export const Bookings: CollectionConfig = {
  slug: 'bookings',
  labels: { singular: 'Repair booking', plural: 'Repair bookings' },
  admin: {
    useAsTitle: 'reference',
    description: 'Track customer repair requests from first contact through collection.',
    defaultColumns: ['reference', 'customerName', 'phone', 'deviceType', 'model', 'status', 'createdAt'],
    defaultSort: '-createdAt',
    listSearchableFields: ['reference', 'customerName', 'phone', 'email', 'model'],
    group: 'Customers',
  },
  // Customers can submit bookings. Only admins and technicians can view or process them.
  access: {
    create: anyoneCreate,
    read: canHandleCustomers,
    update: canHandleCustomers,
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [
      ({ data, operation }) => {
        if (operation === 'create' && data && !data.reference) {
          const stamp = Date.now().toString(36).toUpperCase()
          const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
          data.reference = `PFX-${stamp}-${rand}`
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'reference',
      type: 'text',
      unique: true,
      index: true,
      admin: { readOnly: true, position: 'sidebar', description: 'Generated automatically for tracking.' },
    },
    { name: 'customerName', type: 'text', required: true, maxLength: 120 },
    { name: 'phone', type: 'text', required: true, maxLength: 30 },
    { name: 'email', type: 'email' },
    {
      name: 'deviceType',
      type: 'select',
      required: true,
      options: [
        { label: 'Mobile phone', value: 'phone' },
        { label: 'iPhone', value: 'iphone' },
        { label: 'Laptop', value: 'laptop' },
        { label: 'Desktop computer', value: 'desktop' },
        { label: 'Printer', value: 'printer' },
        { label: 'Other electronics', value: 'other' },
      ],
    },
    { name: 'brand', type: 'text', maxLength: 80 },
    { name: 'model', type: 'text', maxLength: 120 },
    {
      name: 'issueCategory',
      type: 'select',
      options: [
        { label: 'Cracked or faulty screen', value: 'screen' },
        { label: 'Will not power on', value: 'no-power' },
        { label: 'Charging problem', value: 'charging' },
        { label: 'Water damage', value: 'water' },
        { label: 'Software or OS issue', value: 'software' },
        { label: 'Data recovery', value: 'data-recovery' },
        { label: 'Motherboard or board-level fault', value: 'board-level' },
        { label: 'Other', value: 'other' },
      ],
    },
    { name: 'issueDescription', type: 'textarea', required: true, maxLength: 4000 },
    {
      name: 'serviceMode',
      type: 'select',
      defaultValue: 'drop-off',
      options: [
        { label: 'Drop off at workshop', value: 'drop-off' },
        { label: 'Pickup / on-site visit', value: 'pickup' },
      ],
    },
    {
      name: 'location',
      type: 'select',
      options: [
        { label: 'Accra', value: 'accra' },
        { label: 'Bolgatanga', value: 'bolgatanga' },
        { label: 'Other', value: 'other' },
      ],
    },
    { name: 'preferredDate', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'received',
      options: [
        { label: 'Received', value: 'received' },
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Diagnosing', value: 'diagnosing' },
        { label: 'Awaiting customer approval', value: 'awaiting-approval' },
        { label: 'Repair in progress', value: 'repairing' },
        { label: 'Ready for collection', value: 'ready' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      admin: { position: 'sidebar', description: 'Update this as the repair progresses.' },
      access: { create: canHandleCustomersField, update: canHandleCustomersField },
    },
    {
      name: 'quotedPrice',
      type: 'number',
      min: 0,
      access: customerStaffFieldAccess,
      admin: { description: 'Quote in Ghana cedis (GHS). Visible only to admins and technicians.' },
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      access: customerStaffFieldAccess,
      admin: { description: 'Private workshop notes. Never shared with the customer.' },
    },
    { name: 'consent', type: 'checkbox', required: true },
  ],
}
