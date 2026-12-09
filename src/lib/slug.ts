import type { FieldHook } from 'payload'

export const formatSlug = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/** Builds a URL-safe slug from the `title` field when no slug is provided. */
export const slugFromTitle: FieldHook = ({ value, data }) => {
  if (typeof value === 'string' && value.length > 0) return formatSlug(value)
  const title = data?.title ?? data?.name
  return typeof title === 'string' ? formatSlug(title) : value
}
