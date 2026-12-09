import config from '@payload-config'
import { getPayload } from 'payload'
import { SiteHeader } from '@/components/site/SiteHeader'

const services = [
  {
    number: '01',
    slug: '',
    title: 'Device repair & maintenance',
    description: 'Professional diagnostics and repair for smartphones, laptops, desktops and printers.',
    tags: ['Phones & iPhones', 'Laptops & desktops', 'Data recovery'],
  },
  {
    number: '02',
    slug: '',
    title: 'Board-level engineering',
    description: 'Advanced motherboard diagnostics, component-level fault finding and microsoldering.',
    tags: ['Motherboard repair', 'Microsoldering', 'Board diagnostics'],
  },
  {
    number: '03',
    slug: '',
    title: 'IT infrastructure',
    description: 'Reliable connectivity and network systems designed around the way your organisation works.',
    tags: ['Structured cabling', 'Network setup', 'IT support'],
  },
  {
    number: '04',
    slug: '',
    title: 'Security systems',
    description: 'Practical security installations that help protect people, property and operations.',
    tags: ['CCTV', 'Access control', 'Electric fencing'],
  },
  {
    number: '05',
    slug: '',
    title: 'Automation',
    description: 'Smarter access and everyday operations through dependable automation solutions.',
    tags: ['Automatic gates', 'Gate motors', 'System integration'],
  },
  {
    number: '06',
    slug: '',
    title: 'Digital solutions & technology',
    description: 'Digital tools, creative services and carefully selected technology for work and life.',
    tags: ['Web & software', 'Graphics design', 'Devices & accessories'],
  },
]


async function getHomepageServices() {
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'services',
      where: { featured: { equals: true } },
      sort: 'order',
      limit: 6,
      depth: 1,
      draft: false,
    })

    if (result.docs.length === 0) return services

    return result.docs.map((service, index) => ({
      number: String(index + 1).padStart(2, '0'),
      slug: service.slug,
      title: service.title,
      description: service.summary,
      tags: service.offerings?.map((offering) => offering.label).filter(Boolean).slice(0, 3) ?? [],
    }))
  } catch (error) {
    console.error('Unable to load homepage services from Payload:', error)
    return services
  }
}


async function getHomepageImages() {
  const fallback = {
    heroImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85',
    detailImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=85',
    projectImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85',
  }
  try {
    const payload = await getPayload({ config })
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 1 })
    const imageGroup = (settings as unknown as {
      homepageImages?: {
        heroImage?: { url?: string } | string | null
        detailImage?: { url?: string } | string | null
        projectImage?: { url?: string } | string | null
      }
    }).homepageImages
    const url = (image: { url?: string } | string | null | undefined) =>
      typeof image === 'object' && image !== null && typeof image.url === 'string' ? image.url : fallback.heroImage
    return {
      heroImage: url(imageGroup?.heroImage) || fallback.heroImage,
      detailImage: url(imageGroup?.detailImage) || fallback.detailImage,
      projectImage: url(imageGroup?.projectImage) || fallback.projectImage,
    }
  } catch (error) {
    console.error('Unable to load homepage images from Site Settings:', error)
    return fallback
  }
}

const capabilities = [
  { number: '01', title: 'Diagnose', text: 'We take time to understand the problem before recommending a solution.' },
  { number: '02', title: 'Design', text: 'We plan around your requirements, environment and budget.' },
  { number: '03', title: 'Deliver', text: 'We focus on careful implementation, clear communication and dependable results.' },
]

export default async function HomePage() {
  const [homepageServices, homepageImages] = await Promise.all([getHomepageServices(), getHomepageImages()])

  return (
    <main>
      <SiteHeader />

      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="eyebrow light"><span className="eyebrow-line" /> TECHNOLOGY, MADE PRACTICAL</div>
            <h1>We make technology <em>work for you.</em></h1>
            <p className="hero-intro">From precision device repairs to connected infrastructure and digital solutions, we help people and organisations move forward with confidence.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">Explore our solutions <span aria-hidden="true">↗</span></a>
              <a className="text-link light-link" href="#about">Get to know ProFix <span aria-hidden="true">→</span></a>
            </div>
            <div className="hero-footnote"><span className="status-dot" /> BUILT AROUND REAL-WORLD NEEDS <span className="footnote-divider" /> GHANA</div>
          </div>
          <div className="hero-visual">
            <div className="visual-main">
              <img src={homepageImages.heroImage} alt="Engineer working with technology equipment" />
              <div className="visual-shade" />
              <div className="visual-label"><span>ENGINEERING</span><strong>Precision in every detail.</strong></div>
            </div>
            <div className="visual-inset">
              <img src={homepageImages.detailImage} alt="Close-up of an electronic circuit board" />
            </div>
            <div className="visual-index"><span>01</span><span className="index-line" /><span>06</span></div>
            <div className="visual-caption">FIX. BUILD. CONNECT.</div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>ONE PARTNER. MULTIPLE TECHNOLOGY SOLUTIONS.</span>
          <span className="scroll-cue">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span>
        </div>
      </section>

      <section className="intro-section section-pad" id="about">
        <div className="container intro-grid">
          <div className="section-kicker"><span>01 / WHO WE ARE</span><i /></div>
          <div className="intro-content">
            <h2>Technology should solve problems. <span>Not create more of them.</span></h2>
            <div className="intro-bottom">
              <p>ProFix Tech is a technology solutions company built around one simple idea: make technology more useful, reliable and accessible. We bring technical repair expertise together with practical IT, security and digital services.</p>
              <a className="text-link" href="#approach">Discover how we work <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="section-kicker"><span>02 / WHAT WE DO</span><i /></div>
              <h2>One team. <span>Many ways to move forward.</span></h2>
            </div>
            <p>Whether you need a device fixed, a workplace connected or a new digital solution built, we bring the right technical thinking to the task.</p>
          </div>
          <div className="services-grid">
            {homepageServices.map((service) => (
              <a className="service-card" href={service.slug ? '/services/' + service.slug : '/services'} key={service.number}>
                <div className="service-top"><span>{service.number}</span><span className="service-arrow" aria-hidden="true">↗</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="statement-section">
        <div className="container statement-grid">
          <div className="statement-mark">“</div>
          <div>
            <p>Good technology is not just about what it can do. It is about <em>what it helps you achieve.</em></p>
            <span>THE PROFIX APPROACH</span>
          </div>
        </div>
      </section>

      <section className="approach-section section-pad" id="approach">
        <div className="container approach-layout">
          <div className="approach-intro">
            <div className="section-kicker"><span>03 / HOW WE WORK</span><i /></div>
            <h2>Clear thinking.<br /><span>Careful execution.</span></h2>
            <p>Every project starts with listening. We work to understand what you need, recommend a practical way forward and keep the process clear from start to finish.</p>
          </div>
          <div className="approach-list">
            {capabilities.map((item) => (
              <div className="approach-item" key={item.number}>
                <span className="approach-number">{item.number}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
                <span className="approach-plus" aria-hidden="true">+</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="work-section section-pad" id="projects">
        <div className="container work-layout">
          <div className="work-copy">
            <div className="section-kicker light"><span>04 / OUR WORK</span><i /></div>
            <h2>Built on skill.<br /><em>Proven through work.</em></h2>
            <p>From individual repairs to wider technology installations, the work matters. Our project portfolio will showcase selected solutions, the challenges behind them and the outcomes delivered.</p>
            <a className="button button-outline" href="#contact">Discuss a project <span aria-hidden="true">↗</span></a>
          </div>
          <div className="work-image">
            <img src={homepageImages.projectImage} alt="Modern network and server infrastructure" />
            <div className="work-image-note"><span>OUR FOCUS</span><strong>Reliable systems.<br />Thoughtful solutions.</strong></div>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="container contact-inner">
          <div className="section-kicker"><span>05 / START A CONVERSATION</span><i /></div>
          <div className="contact-main">
            <h2>Have a challenge?<br /><span>Let's work on it.</span></h2>
            <p>Tell us what you are trying to solve. We’ll help you identify a practical next step.</p>
            <a className="button button-dark" href="https://wa.me/233592184251" target="_blank" rel="noreferrer">Contact ProFix Tech <span aria-hidden="true">↗</span></a>
          </div>
          <div className="contact-side">
            <span className="contact-side-label">PROFIX TECH</span>
            <strong>Fix. Build.<br />Connect.</strong>
            <span className="contact-country">GHANA · TECHNOLOGY SOLUTIONS</span>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#">
            <span className="brand-mark">P<span>F</span></span>
            <span className="brand-name">ProFix<span>Tech</span></span>
          </a>
          <p>Practical technology.<br />Built around you.</p>
          <div className="footer-links"><a href="#services">Solutions</a><a href="#about">About</a><a href="#projects">Our work</a><a href="#contact">Contact</a></div>
          <a className="back-top" href="#">BACK TO TOP ↑</a>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} ProFix Tech. All rights reserved.</span><span>FIX. BUILD. CONNECT.</span></div>
      </footer>
    </main>
  )
}
