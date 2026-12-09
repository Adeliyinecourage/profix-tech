import type { CollectionConfig } from 'payload'
import { anyoneCreate, isStaff } from '@/access'

const staffOnly = { create: ({ req: { user } }: { req: { user?: unknown } }) => Boolean(user), read: ({ req: { user } }: { req: { user?: unknown } }) => Boolean(user), update: ({ req: { user } }: { req: { user?: unknown } }) => Boolean(user) }

export const Bookings: CollectionConfig = {
  slug: 'bookings',
  labels: { singular: 'Repair booking', plural: 'Repair bookings' },
  admin: {
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'customerName', 'deviceType', 'status', 'preferredDate'],
    group: 'Customers',
  },
  access: { create: anyoneCreate, read: isStaff, update: isStaff, delete: isStaff },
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
    { name: 'reference', type: 'text', unique: true, index: true, admin: { readOnly: true, position: 'sidebar', description: 'Generated automatically.' } },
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
    { name: 'issueCategory', type: 'select', options: [
      { label: 'Cracked or faulty screen', value: 'screen' },
      { label: 'Will not power on', value: 'no-power' },
      { label: 'Charging problem', value: 'charging' },
      { label: 'Water damage', value: 'water' },
      { label: 'Software or OS issue', value: 'software' },
      { label: 'Data recovery', value: 'data-recovery' },
      { label: 'Motherboard or board-level fault', value: 'board-level' },
      { label: 'Other', value: 'other' },
    ] },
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
    { name: 'location', type: 'select', options: [
      { label: 'Accra', value: 'accra' },
      { label: 'Bolgatanga', value: 'bolgatanga' },
      { label: 'Other', value: 'other' },
    ] },
    { name: 'preferredDate', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'received',
      options: [
        { label: 'Received', value: 'received' },
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Diagnosing', value: 'diagnosing' },
        { label: 'Awaiting approval', value: 'awaiting-approval' },
        { label: 'Repairing', value: 'repairing' },
        { label: 'Ready for collection', value: 'ready' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      admin: { position: 'sidebar' },
      access: { create: staffOnly.create },
    },
    { name: 'quotedPrice', type: 'number', min: 0, access: staffOnly, admin: { description: 'GHS' } },
    { name: 'internalNotes', type: 'textarea', access: staffOnly },
    { name: 'consent', type: 'checkbox', required: true },
  ],
}
