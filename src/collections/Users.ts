import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminField, isStaff } from '@/access'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    tokenExpiration: 60 * 60 * 8,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
  },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Administration',
  },
  access: {
    create: isAdmin,
    read: isStaff,
    update: ({ req: { user }, id }) => user?.role === 'admin' || user?.id === id,
    delete: isAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Technician', value: 'technician' },
      ],
      access: { create: isAdminField, update: isAdminField },
      admin: { description: 'Admins manage staff and settings. Editors manage content. Technicians handle bookings and enquiries.' },
    },
  ],
}
