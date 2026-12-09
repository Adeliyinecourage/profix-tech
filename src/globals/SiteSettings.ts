import type { GlobalConfig } from 'payload'
import { isAdminField, isStaff, isStaffField } from '@/access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Administration' },
  access: { read: () => true, update: isStaff },
  fields: [
    { name: 'companyName', type: 'text', defaultValue: 'ProFix Tech', required: true },
    { name: 'tagline', type: 'text', defaultValue: 'Fix. Build. Connect.' },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      type: 'group',
      name: 'contact',
      label: 'Contact information',
      fields: [
        { name: 'phone', type: 'text' },
        { name: 'whatsappNumber', type: 'text', admin: { description: 'International format without + or spaces, e.g. 233XXXXXXXXX.' } },
        { name: 'email', type: 'email' },
        { name: 'openingHours', type: 'textarea' },
      ],
    },
    {
      name: 'locations',
      type: 'array',
      labels: { singular: 'Location', plural: 'Locations' },
      fields: [
        { name: 'name', type: 'text', required: true, admin: { description: 'e.g. Accra workshop' } },
        { name: 'address', type: 'textarea', required: true },
        { name: 'mapUrl', type: 'text' },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        { name: 'platform', type: 'select', options: ['facebook', 'instagram', 'x', 'linkedin', 'tiktok', 'youtube'], required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      type: 'group',
      name: 'analytics',
      access: { read: isStaffField, update: isAdminField },
      fields: [
        { name: 'googleAnalyticsId', type: 'text', admin: { description: 'GA4 measurement ID, e.g. G-XXXXXXXXXX.' } },
        { name: 'searchConsoleVerification', type: 'text' },
      ],
    },
  ],
}
