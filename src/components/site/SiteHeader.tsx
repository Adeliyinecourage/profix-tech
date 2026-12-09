import config from '@payload-config'
import { getPayload } from 'payload'
import { serviceDepartments } from '@/collections/Services'

type MenuService = { id: string | number; title: string; slug: string; department: string }

async function getMenuServices(): Promise<MenuService[]> {
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'services',
      where: { _status: { equals: 'published' } },
      sort: 'order',
      limit: 100,
      depth: 0,
      draft: false,
    })
    return result.docs.map((service) => ({
      id: service.id,
      title: service.title,
      slug: service.slug,
      department: service.department,
    }))
  } catch {
    return []
  }
}

function MenuContents({ services }: { services: MenuService[] }) {
  const groups = serviceDepartments
    .map((department) => ({
      ...department,
      services: services.filter((service) => service.department === department.value),
    }))
    .filter((group) => group.services.length > 0)

  return (
    <>
      <div className="mega-menu-top">
        <div>
          <span className="mega-eyebrow">WHAT WE DO</span>
          <strong>Technology, handled.</strong>
          <p>Explore our services by area of expertise.</p>
        </div>
        <a className="mega-view-all" href="/services">View all services <span aria-hidden="true">↗</span></a>
      </div>
      {groups.length > 0 ? (
        <div className="mega-menu-grid">
          {groups.map((group) => (
            <section className="mega-menu-group" key={group.value}>
              <h3>{group.label}</h3>
              <ul>
                {group.services.map((service) => (
                  <li key={service.id}><a href={`/services/${service.slug}`}>{service.title}<span aria-hidden="true">↗</span></a></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div className="mega-empty">
          <p>Our service catalogue is being updated.</p>
          <a href="/services">Explore the services page ↗</a>
        </div>
      )}
    </>
  )
}

function DesktopServicesMenu({ services }: { services: MenuService[] }) {
  return (
    <div className="desktop-services-dropdown">
      <a className="desktop-services-trigger" href="/services">
        Services <span className="nav-chevron" aria-hidden="true">⌄</span>
      </a>
      <div className="mega-menu">
        <MenuContents services={services} />
      </div>
    </div>
  )
}

function MobileServicesMenu({ services }: { services: MenuService[] }) {
  return (
    <details className="nav-dropdown">
      <summary>Services <span className="nav-chevron" aria-hidden="true">⌄</span></summary>
      <div className="mega-menu">
        <MenuContents services={services} />
      </div>
    </details>
  )
}

export async function SiteHeader() {
  const services = await getMenuServices()

  return (
    <>
      <div className="announcement">
        <div className="container announcement-inner">
          <span>Technology solutions for homes, businesses and institutions.</span>
          <a href="/contact">Talk to our team <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="/" aria-label="ProFix Tech home">
            <span className="brand-mark">P<span>F</span></span>
            <span className="brand-name">ProFix<span>Tech</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <DesktopServicesMenu services={services} />
            <a href="/book-repair">Book a repair</a>
            <a href="/about">About us</a>
            <a href="/#projects">Our work</a>
          </nav>
          <a className="nav-cta" href="/contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
          <details className="mobile-nav">
            <summary aria-label="Open navigation menu"><span aria-hidden="true">☰</span></summary>
            <div className="mobile-nav-panel">
              <MobileServicesMenu services={services} />
              <a href="/book-repair">Book a repair</a>
              <a href="/about">About us</a>
              <a href="/#projects">Our work</a>
              <a href="/contact">Contact</a>
            </div>
          </details>
        </div>
      </header>
    </>
  )
}
