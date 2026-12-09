import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import config from '@payload-config'
import { getPayload } from 'payload'
import { notFound } from 'next/navigation'
import { serviceDepartments } from '@/collections/Services'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'

export const dynamic = 'force-dynamic'

type PageProps = { params: Promise<{ slug: string }> }

async function getService(slug: string) {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'services',
    where: {
      and: [
        { slug: { equals: slug } },
        { _status: { equals: 'published' } },
      ],
    },
    limit: 1,
    depth: 1,
    draft: false,
  })
  return result.docs[0] ?? null
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = await getService(slug)
  if (!service) return { title: 'Service not found' }
  return {
    title: service.title,
    description: service.summary,
  }
}

type RichNode = {
  type?: string
  text?: string
  tag?: string
  url?: string
  fields?: { url?: string; newTab?: boolean }
  children?: RichNode[]
}

function renderRichText(nodes: RichNode[] = []): ReactNode {
  return nodes.map((node, index) => {
    if (node.type === 'text') return <span key={index}>{node.text}</span>
    const children = renderRichText(node.children ?? [])
    switch (node.type) {
      case 'paragraph': return <p key={index}>{children}</p>
      case 'heading': {
        const Tag = node.tag === 'h1' ? 'h2' : node.tag === 'h3' ? 'h3' : 'h2'
        return <Tag key={index}>{children}</Tag>
      }
      case 'quote': return <blockquote key={index}>{children}</blockquote>
      case 'list': return node.tag === 'ol' ? <ol key={index}>{children}</ol> : <ul key={index}>{children}</ul>
      case 'listitem': return <li key={index}>{children}</li>
      case 'link': {
        const href = node.fields?.url ?? node.url ?? '#'
        return <a key={index} href={href} target={node.fields?.newTab ? '_blank' : undefined} rel={node.fields?.newTab ? 'noreferrer' : undefined}>{children}</a>
      }
      case 'linebreak': return <br key={index} />
      default: return <div key={index}>{children}</div>
    }
  })
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params
  const service = await getService(slug)
  if (!service) notFound()

  const department = serviceDepartments.find((item) => item.value === service.department)
  const image = typeof service.image === 'object' && service.image !== null ? service.image : null
  const description = service.description as unknown as { root?: { children?: RichNode[] } } | null

  return (
    <>
      <SiteHeader />
      <main className="inner-page service-detail-page">
        <section className="detail-hero">
          <div className="container">
            <div className="detail-breadcrumb"><a href="/">Home</a><span>/</span><a href="/services">Services</a><span>/</span><span>{service.title}</span></div>
            <div className="section-kicker light"><span>{department?.label ?? 'PROFIX TECH SERVICES'}</span><i /></div>
            <h1>{service.title}<br /><em>Built around what you need.</em></h1>
            <p>{service.summary}</p>
            <a className="button button-primary" href="/contact">Enquire about this service <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        {image?.url && (
          <div className="container detail-feature-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.url} alt={image.alt || service.title} />
          </div>
        )}

        <section className="detail-content-section section-pad">
          <div className="container detail-content-grid">
            <aside className="detail-sidebar">
              <span>THIS SERVICE</span>
              <strong>{service.title}</strong>
              <a href="/services">← All services</a>
              <a href="/contact">Talk to our team ↗</a>
            </aside>
            <div className="detail-main-content">
              <div className="section-kicker"><span>OVERVIEW</span><i /></div>
              <h2>Practical expertise.<br /><span>Clear solutions.</span></h2>
              <div className="rich-description">
                {description?.root?.children?.length
                  ? renderRichText(description.root.children)
                  : <p>{service.summary}</p>}
              </div>

              {!!service.offerings?.length && (
                <div className="detail-offerings">
                  <div className="section-kicker"><span>WHAT'S INCLUDED</span><i /></div>
                  <h2>How we can help</h2>
                  <div className="offering-list">
                    {service.offerings.map((offering, index) => (
                      <div className="offering-item" key={offering.id ?? offering.label}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <strong>{offering.label}</strong>
                        <span aria-hidden="true">↗</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!!service.faqs?.length && (
                <div className="detail-faqs">
                  <div className="section-kicker"><span>COMMON QUESTIONS</span><i /></div>
                  <h2>Frequently asked questions</h2>
                  {service.faqs.map((faq, index) => (
                    <details className="service-faq" key={faq.id ?? faq.question}>
                      <summary><span>{String(index + 1).padStart(2, '0')}</span>{faq.question}<b aria-hidden="true">+</b></summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="services-cta">
          <div className="container services-cta-inner">
            <div>
              <span>READY TO GET STARTED?</span>
              <h2>Let’s talk about<br /><em>{service.title.toLowerCase()}.</em></h2>
            </div>
            <a className="button button-primary" href="/contact">Make an enquiry <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
