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
  } catch (error) {
    console.error('Unable to load published services for navigation:', error)
    return []
  }
}

function ServicesMenuContent({ services }: { services: MenuService[] }) {
  const groups = serviceDepartments
    .map((department) => ({
      ...department,
      services: services.filter((service) => service.department === department.value),
    }))
    .filter((group) => group.services.length > 0)

  return (
    <div className="mega-menu-inner">
      <div className="mega-menu-top">
        <div>
          <span className="mega-eyebrow">PROFIX TECH / SERVICES</span>
          <strong>Technology, handled.</strong>
          <p>Explore our capabilities, from device repairs to connected business systems.</p>
        </div>
        <a className="mega-view-all" href="/services">Explore all services <span aria-hidden="true">↗</span></a>
      </div>
      {groups.length ? (
        <div className="mega-menu-grid">
          {groups.map((group) => (
            <section className="mega-menu-group" key={group.value}>
              <h3>{group.label}</h3>
              <ul>
                {group.services.map((service) => (
                  <li key={service.id}>
                    <a href={`/services/${service.slug}`}>
                      {service.title}<span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div className="mega-empty">
          <p>Our service catalogue is being updated.</p>
          <a href="/services">View the services directory ↗</a>
        </div>
      )}
    </div>
  )
}

function DesktopServicesMenu({ services }: { services: MenuService[] }) {
  return (
    <div className="desktop-services-dropdown">
      <a className="desktop-services-trigger" href="/services" aria-haspopup="true">
        Services <span className="nav-chevron" aria-hidden="true">⌄</span>
      </a>
      <div className="mega-menu">
        <ServicesMenuContent services={services} />
      </div>
    </div>
  )
}

function MobileServicesMenu({ services }: { services: MenuService[] }) {
  return (
    <details className="mobile-services-dropdown">
      <summary>Services <span className="nav-chevron" aria-hidden="true">⌄</span></summary>
      <div className="mobile-services-content">
        <a className="mobile-all-services" href="/services">All services <span aria-hidden="true">↗</span></a>
        {serviceDepartments.map((department) => {
          const items = services.filter((service) => service.department === department.value)
          if (!items.length) return null
          return (
            <section className="mobile-service-group" key={department.value}>
              <h3>{department.label}</h3>
              {items.map((service) => (
                <a key={service.id} href={`/services/${service.slug}`}>{service.title}</a>
              ))}
            </section>
          )
        })}
      </div>
    </details>
  )
}

async function getBrandLogo() {
  try {
    const payload = await getPayload({ config })
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 1 })
    const logo = settings.logo
    if (logo && typeof logo === 'object' && 'url' in logo && typeof logo.url === 'string') {
      return { url: logo.url, alt: 'ProFix Tech logo' }
    }
  } catch (error) {
    console.error('Unable to load the ProFix Tech logo:', error)
  }
  return null
}

function LanguageSwitcher({ mobile = false }: { mobile?: boolean }) {
  return (
    <details className={mobile ? 'language-switcher language-switcher-mobile' : 'language-switcher'}>
      <summary aria-label="Choose website language">
        <span className="language-globe" aria-hidden="true">◎</span>
        <span>EN</span>
        <span className="language-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div className="language-menu">
        <span className="language-current"><strong>English</strong><small>Current language</small></span>
        <span className="language-unavailable" aria-disabled="true"><strong>Français</strong><small>French version coming soon</small></span>
      </div>
    </details>
  )
}

export async function SiteHeader() {
  const [services, logo] = await Promise.all([getMenuServices(), getBrandLogo()])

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
            {logo ? (
              <img className="brand-logo" src={logo.url} alt={logo.alt} />
            ) : (
              <>
                <span className="brand-mark">P<span>F</span></span>
                <span className="brand-name">ProFix<span>Tech</span></span>
              </>
            )}
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <DesktopServicesMenu services={services} />
            <a href="/#projects">Projects</a>
            <a href="https://shop.profixgh.com">Shop <span className="nav-external" aria-hidden="true">↗</span></a>
            <a href="/contact">Contact</a>
          </nav>

          <LanguageSwitcher />
          <a className="nav-cta" href="/book-repair">Book a repair <span aria-hidden="true">↗</span></a>

          <details className="mobile-nav">
            <summary aria-label="Open navigation menu"><span className="menu-icon" aria-hidden="true"><i /><i /><i /></span></summary>
            <div className="mobile-nav-panel">
              <a href="/">Home</a>
              <a href="/about">About</a>
              <MobileServicesMenu services={services} />
              <a href="/#projects">Projects</a>
              <a href="https://shop.profixgh.com">Shop <span aria-hidden="true">↗</span></a>
              <a href="/contact">Contact</a>
              <LanguageSwitcher mobile />
              <a className="mobile-booking-link" href="/book-repair">Book a repair <span aria-hidden="true">↗</span></a>
            </div>
          </details>
        </div>
      </header>
    </>
  )
}
