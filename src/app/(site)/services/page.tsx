import type { Metadata } from 'next'
import config from '@payload-config'
import { getPayload } from 'payload'
import { serviceDepartments } from '@/collections/Services'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore ProFix Tech device repair, board-level engineering, IT infrastructure, security, automation and digital solutions.',
}

export const dynamic = 'force-dynamic'

async function getServices() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'services',
    where: { _status: { equals: 'published' } },
    sort: 'order',
    limit: 100,
    depth: 1,
    draft: false,
  })
  return result.docs
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <SiteHeader />
      <main className="inner-page">
        <section className="page-hero">
          <div className="container">
            <div className="section-kicker light"><span>WHAT WE DO</span><i /></div>
            <h1>Technology services<br /><em>that move you forward.</em></h1>
            <p>From fixing the devices you rely on to building connected, secure and practical technology systems, explore how ProFix Tech can help.</p>
            <div className="page-hero-meta"><span>FIX. BUILD. CONNECT.</span><span>OUR SERVICES</span></div>
          </div>
        </section>

        <section className="services-directory section-pad">
          <div className="container">
            <div className="directory-heading">
              <div>
                <div className="section-kicker"><span>OUR CAPABILITIES</span><i /></div>
                <h2>One technology partner.<br /><span>A broad range of expertise.</span></h2>
              </div>
              <p>Choose an area to learn more about the work we do, what each service covers and how to get started.</p>
            </div>

            {services.length > 0 ? (
              <div className="directory-grid">
                {services.map((service, index) => {
                  const department = serviceDepartments.find((item) => item.value === service.department)
                  const image = typeof service.image === 'object' && service.image !== null ? service.image : null
                  return (
                    <a className="directory-card" href={`/services/${service.slug}`} key={service.id}>
                      <div className="directory-card-image">
                        {image?.url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={image.url} alt={image.alt || service.title} />
                        ) : (
                          <div className="directory-image-placeholder"><span>{String(index + 1).padStart(2, '0')}</span></div>
                        )}
                        <span className="directory-card-arrow" aria-hidden="true">↗</span>
                      </div>
                      <div className="directory-card-content">
                        <span className="directory-category">{department?.label ?? 'Technology solutions'}</span>
                        <h3>{service.title}</h3>
                        <p>{service.summary}</p>
                        <span className="directory-link">Explore service <span aria-hidden="true">→</span></span>
                      </div>
                    </a>
                  )
                })}
              </div>
            ) : (
              <div className="services-empty">
                <span className="empty-index">01 — 00</span>
                <h3>Our service catalogue is being prepared.</h3>
                <p>Our team is organising the service information. Contact us and tell us what you need help with.</p>
                <a className="button button-dark" href="/contact">Talk to ProFix Tech <span aria-hidden="true">↗</span></a>
              </div>
            )}
          </div>
        </section>

        <section className="services-cta">
          <div className="container services-cta-inner">
            <div>
              <span>NOT SURE WHERE TO START?</span>
              <h2>Tell us what you need.<br /><em>We’ll help map the next step.</em></h2>
            </div>
            <a className="button button-primary" href="/contact">Discuss your requirements <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
