import type { TextField } from 'payload'
import { slugFromTitle } from '@/lib/slug'

export const slugField = (): TextField => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'Used in the page URL. Generated from the title if left empty.',
  },
  hooks: { beforeValidate: [slugFromTitle] },
})
