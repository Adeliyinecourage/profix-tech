import type { GlobalConfig } from 'payload'
import { isAdminField, isStaff, isStaffField } from '@/access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Administration' },
  access: { read: () => true, update: isStaff },
  fields: [
    { name: 'companyName', type: 'text', defaultValue: 'ProFix Tech', required: true, localized: true },
    { name: 'tagline', type: 'text', defaultValue: 'Fix. Build. Connect.', localized: true },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Main brand logo used in the website header and footer. Prefer a transparent PNG or WebP file with enough clear space around the mark.' },
    },
    {
      type: 'group',
      name: 'homepageImages',
      label: 'Homepage images',
      fields: [
        { name: 'heroImage', type: 'upload', relationTo: 'media', admin: { description: 'Main homepage hero photo.' } },
        { name: 'detailImage', type: 'upload', relationTo: 'media', admin: { description: 'Small overlapping image in the homepage hero.' } },
        { name: 'projectImage', type: 'upload', relationTo: 'media', admin: { description: 'Large image in the homepage project showcase.' } },
      ],
    },
    {
      type: 'group',
      name: 'contact',
      label: 'Contact information',
      fields: [
        { name: 'phone', type: 'text' },
        { name: 'whatsappNumber', type: 'text', admin: { description: 'International format without + or spaces, e.g. 233XXXXXXXXX.' } },
        { name: 'email', type: 'email' },
        { name: 'openingHours', type: 'textarea', localized: true },
      ],
    },
    {
      name: 'locations',
      type: 'array',
      labels: { singular: 'Location', plural: 'Locations' },
      fields: [
        { name: 'name', type: 'text', required: true, localized: true, admin: { description: 'e.g. Accra workshop' } },
        { name: 'address', type: 'textarea', required: true, localized: true },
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
