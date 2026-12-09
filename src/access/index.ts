import type { Access, FieldAccess } from 'payload'

/** Any signed-in staff member. */
export const isStaff: Access = ({ req: { user } }) => Boolean(user)

/** Only users with the admin role. */
export const isAdmin: Access = ({ req: { user } }) => user?.role === 'admin'

export const isStaffField: FieldAccess = ({ req: { user } }) => Boolean(user)

export const isAdminField: FieldAccess =({ req: { user } }) => user?.role === 'admin'

/** Public can read published content, staff can read everything. */
export const publishedOrStaff: Access = ({ req: { user } }) => {
  if (user) return true
  return { _status: { equals: 'published' } }
}

/** Anyone may create (public forms), only staff may read or change. */
export const anyoneCreate: Access = () => true

/** Admins and technicians may handle customer requests. */
export const canHandleCustomers: Access = ({ req: { user } }) =>
  user?.role === 'admin' || user?.role === 'technician'

export const canHandleCustomersField: FieldAccess = ({ req: { user } }) =>
  user?.role === 'admin' || user?.role === 'technician'
