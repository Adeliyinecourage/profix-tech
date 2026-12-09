import Link from 'next/link'
import config from '@payload-config'
import { getPayload } from 'payload'

type Metric = {
  label: string
  value: number | null
  href: string
  description: string
}

async function getMetric(
  payload: Awaited<ReturnType<typeof getPayload>>,
  collection: 'bookings' | 'enquiries' | 'services' | 'projects' | 'products',
  label: string,
  href: string,
  description: string,
  where?: { status: { equals: string } },
): Promise<Metric> {
  try {
    const result = await payload.count({
      collection,
      ...(where ? { where } : {}),
    })

    return { label, value: result.totalDocs, href, description }
  } catch {
    return { label, value: null, href, description }
  }
}

export default async function BeforeDashboard() {
  const payload = await getPayload({ config })

  const metrics = await Promise.all([
    getMetric(payload, 'bookings', 'Repair bookings', '/admin/collections/bookings', 'All customer repair requests'),
    getMetric(payload, 'enquiries', 'New enquiries', '/admin/collections/enquiries', 'Messages awaiting attention', {
      status: { equals: 'new' },
    }),
    getMetric(payload, 'services', 'Services', '/admin/collections/services', 'Services listed in your catalogue'),
    getMetric(payload, 'projects', 'Projects', '/admin/collections/projects', 'Work showcased on the website'),
    getMetric(payload, 'products', 'Shop products', '/admin/collections/products', 'Products in your shop catalogue'),
  ])

  const shortcuts = [
    { label: 'Add a service', description: 'Publish or update a service offering', href: '/admin/collections/services/create' },
    { label: 'Add a project', description: 'Showcase completed work', href: '/admin/collections/projects/create' },
    { label: 'Add a product', description: 'Update the shop catalogue', href: '/admin/collections/products/create' },
    { label: 'Upload media', description: 'Manage website images and files', href: '/admin/collections/media' },
    { label: 'Edit website settings', description: 'Contact details, locations and socials', href: '/admin/globals/site-settings' },
    { label: 'Manage website pages', description: 'Edit About and other content pages', href: '/admin/collections/pages' },
  ]

  return (
    <section className="pf-dashboard">
      <div className="pf-dashboard__intro">
        <div>
          <p className="pf-dashboard__eyebrow">PROFIX TECH · CONTROL CENTRE</p>
          <h2>Welcome to your workspace</h2>
          <p>Manage website content, customer requests and your product catalogue from one place.</p>
        </div>
        <Link className="pf-dashboard__primary" href="/admin/collections/bookings">
          View repair bookings <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="pf-dashboard__metrics">
        {metrics.map((metric) => (
          <Link className="pf-dashboard__metric" href={metric.href} key={metric.label}>
            <span className="pf-dashboard__metric-label">{metric.label}</span>
            <strong>{metric.value === null ? '—' : metric.value.toLocaleString()}</strong>
            <span className="pf-dashboard__metric-description">{metric.description}</span>
          </Link>
        ))}
      </div>

      <div className="pf-dashboard__section-heading">
        <div>
          <h3>Quick actions</h3>
          <p>Jump straight to common tasks.</p>
        </div>
      </div>

      <div className="pf-dashboard__shortcuts">
        {shortcuts.map((shortcut) => (
          <Link className="pf-dashboard__shortcut" href={shortcut.href} key={shortcut.label}>
            <span className="pf-dashboard__shortcut-icon" aria-hidden="true">↗</span>
            <span>
              <strong>{shortcut.label}</strong>
              <small>{shortcut.description}</small>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
