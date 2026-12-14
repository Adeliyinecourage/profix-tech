import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import config from '@payload-config'
import { getPayload } from 'payload'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'About ProFix Tech',
  description:
    'Learn about ProFix Tech, our approach to practical technology, and the repair, infrastructure, security and digital services we provide.',
}

type RichNode = {
  type?: string
  text?: string
  tag?: string
  url?: string
  fields?: { url?: string; newTab?: boolean }
  children?: RichNode[]
}

async function getAboutPage() {
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'pages',
      where: {
        and: [
          { slug: { equals: 'about' } },
          { _status: { equals: 'published' } },
        ],
      },
      limit: 1,
      depth: 1,
      draft: false,
    })
    return result.docs[0] ?? null
  } catch (error) {
    console.error('Unable to load the About page from Payload:', error)
    return null
  }
}

function renderRichText(nodes: RichNode[] = []): ReactNode {
  return nodes.map((node, index) => {
    if (node.type === 'text') return <span key={index}>{node.text}</span>
    const children = renderRichText(node.children ?? [])
    switch (node.type) {
      case 'paragraph':
        return <p key={index}>{children}</p>
      case 'heading': {
        const Tag = node.tag === 'h1' ? 'h2' : node.tag === 'h3' ? 'h3' : 'h2'
        return <Tag key={index}>{children}</Tag>
      }
      case 'quote':
        return <blockquote key={index}>{children}</blockquote>
      case 'list':
        return node.tag === 'ol' ? <ol key={index}>{children}</ol> : <ul key={index}>{children}</ul>
      case 'listitem':
        return <li key={index}>{children}</li>
      case 'link': {
        const href = node.fields?.url ?? node.url ?? '#'
        return (
          <a
            key={index}
            href={href}
            target={node.fields?.newTab ? '_blank' : undefined}
            rel={node.fields?.newTab ? 'noreferrer' : undefined}
          >
            {children}
          </a>
        )
      }
      case 'linebreak':
        return <br key={index} />
      default:
        return <div key={index}>{children}</div>
    }
  })
}

export default async function AboutPage() {
  const page = await getAboutPage()
  const heroImage =
    typeof page?.heroImage === 'object' && page.heroImage !== null ? page.heroImage : null
  const storyImage =
    typeof page?.storyImage === 'object' && page.storyImage !== null ? page.storyImage : null
  const content = page?.content as unknown as { root?: { children?: RichNode[] } } | null

  return (
    <>
      <SiteHeader />
      <main className="inner-page about-page">
        <section className="about-hero">
          <div className="container">
            <div className="section-kicker light"><span>ABOUT PROFIX TECH</span><i /></div>
            <h1>{page?.heroHeading || <>Technology should work<br /><em>for people, not against them.</em></>}</h1>
            <p>
              {page?.heroSubheading ||
                'We bring repair expertise, practical engineering and connected technology solutions together to help people and organisations solve everyday challenges.'}
            </p>
            <div className="page-hero-meta">
              <span>FIX. BUILD. CONNECT.</span>
              <span>WHO WE ARE</span>
            </div>
          </div>
        </section>

        <section className="about-introduction section-pad">
          <div className="container about-intro-grid">
            <div className="about-intro-label">
              <div className="section-kicker"><span>OUR APPROACH</span><i /></div>
              <span className="about-index">01 / THE THINKING</span>
            </div>
            <div className="about-intro-copy">
              <h2>Good technology is more than equipment. <span>It is what people can do with it.</span></h2>
              <p>
                ProFix Tech is a technology services business focused on keeping devices useful,
                helping systems work together and making technology more accessible. Our work
                spans device repair, board-level diagnostics, IT infrastructure, security,
                automation and digital solutions.
              </p>
              <p>
                We approach each job by understanding the problem first, communicating the
                practical options and focusing on a solution that makes sense for the customer.
              </p>
            </div>
          </div>
        </section>

        {heroImage?.url && (
          <section className="about-image-section" aria-label="ProFix Tech">
            <div className="container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="about-feature-image" src={heroImage.url} alt={heroImage.alt || 'ProFix Tech technology services'} />
            </div>
          </section>
        )}

        <section className="about-story section-pad">
          <div className="container about-story-grid">
            <div className="about-story-visual">
              {storyImage?.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={storyImage.url} alt={storyImage.alt || 'ProFix Tech at work'} />
              ) : (
                <div className="about-story-placeholder">
                  <span>PROFIX TECH</span>
                  <strong>Fix.<br />Build.<br />Connect.</strong>
                  <small>TECHNOLOGY THAT WORKS FOR PEOPLE</small>
                </div>
              )}
              <div className="about-story-image-caption"><span>OUR STORY</span><span>01 / PROFIX TECH</span></div>
            </div>
            <div className="about-story-copy">
              <div className="section-kicker"><span>OUR STORY</span><i /></div>
              <h2>{page?.storyHeading || 'A practical approach to technology.'}</h2>
              <p>{page?.storyText || 'ProFix Tech brings device repair, electronics expertise and connected technology services together. We focus on understanding each customer’s needs, explaining practical options and delivering solutions designed around real-world use.'}</p>
              <a className="text-link" href="/services">Discover what we do <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="about-pillars section-pad">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="section-kicker"><span>WHAT GUIDES US</span><i /></div>
                <h2>Three ideas behind<br /><span>the work we do.</span></h2>
              </div>
              <p>Different projects call for different tools, but our approach stays grounded in practical problem-solving.</p>
            </div>
            <div className="about-pillar-grid">
              <article className="about-pillar">
                <span>01</span>
                <h3>Fix with purpose.</h3>
                <p>Understand the fault, assess the options and work towards a dependable repair rather than treating symptoms alone.</p>
              </article>
              <article className="about-pillar">
                <span>02</span>
                <h3>Build what works.</h3>
                <p>Bring devices, networks and systems together around real requirements, with usability and reliability in mind.</p>
              </article>
              <article className="about-pillar">
                <span>03</span>
                <h3>Connect possibilities.</h3>
                <p>Use technology to improve communication, access, security and the way people get things done.</p>
              </article>
            </div>
          </div>
        </section>

        {!!content?.root?.children?.length && (
          <section className="about-cms-content section-pad">
            <div className="container about-cms-layout">
              <div className="section-kicker"><span>MORE ABOUT US</span><i /></div>
              <div className="about-rich-content">{renderRichText(content.root.children)}</div>
            </div>
          </section>
        )}

        <section className="about-capabilities">
          <div className="container about-capabilities-inner">
            <div>
              <div className="section-kicker light"><span>ONE TECHNOLOGY PARTNER</span><i /></div>
              <h2>From individual devices<br />to connected systems.</h2>
              <p>Explore our services to see how we can support your next repair, installation or technology project.</p>
            </div>
            <a className="button button-primary" href="/services">Explore our services <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
