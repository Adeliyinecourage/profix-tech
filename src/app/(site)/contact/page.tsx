import type { Metadata } from 'next'
import config from '@payload-config'
import { getPayload } from 'payload'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { ContactForm } from '@/components/site/ContactForm'

export const metadata: Metadata = {
  title: 'Contact ProFix Tech',
  description: 'Contact ProFix Tech for device repairs, IT services, security installations, technology sales and business enquiries in Ghana.',
}

type ContactDetails = {
  phone: string
  whatsappNumber: string
  email: string
  openingHours: string
  locations: Array<{ name: string; address: string; mapUrl?: string | null }>
}

async function getContactDetails(): Promise<ContactDetails> {
  const fallback: ContactDetails = {
    phone: '0592184251',
    whatsappNumber: '233592184251',
    email: 'info@profixtech.com',
    openingHours: 'Contact us to confirm availability.',
    locations: [],
  }

  try {
    const payload = await getPayload({ config })
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    const contact = settings.contact
    return {
      phone: contact?.phone || fallback.phone,
      whatsappNumber: contact?.whatsappNumber || fallback.whatsappNumber,
      email: contact?.email || fallback.email,
      openingHours: contact?.openingHours || fallback.openingHours,
      locations: (settings.locations || []).map((location) => ({
        name: location.name,
        address: location.address,
        mapUrl: location.mapUrl,
      })),
    }
  } catch (error) {
    console.error('Unable to load contact information:', error)
    return fallback
  }
}

export default async function ContactPage() {
  const contact = await getContactDetails()
  const whatsapp = contact.whatsappNumber.replace(/[^0-9]/g, '')

  return (
    <>
      <SiteHeader />
      <main className="inner-page contact-page">
        <section className="page-hero">
          <div className="container">
            <div className="section-kicker light"><span>CONTACT PROFIX TECH</span><i /></div>
            <h1>Let’s talk about<br /><em>what you need.</em></h1>
            <p>Questions, a project to discuss, or looking for the right technology solution? Tell us how we can help.</p>
            <div className="page-hero-meta"><span>PROFIX TECH</span><span>HERE TO HELP</span></div>
          </div>
        </section>

        <section className="contact-page-section section-pad">
          <div className="container contact-page-grid">
            <aside className="contact-page-aside">
              <span className="section-kicker"><span>GET IN TOUCH</span><i /></span>
              <h2>Real people.<br /><span>Practical answers.</span></h2>
              <p>Reach our team directly or send a message using the form. For repair appointments, you can also use our dedicated booking page.</p>

              <div className="contact-detail-list">
                <a className="contact-detail" href={`tel:${contact.phone.replace(/[^+0-9]/g, '')}`}>
                  <span>CALL OUR TEAM</span><strong>{contact.phone}</strong>
                </a>
                <a className="contact-detail" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
                  <span>WHATSAPP</span><strong>Chat with ProFix Tech ↗</strong>
                </a>
                <a className="contact-detail" href={`mailto:${contact.email}`}>
                  <span>EMAIL</span><strong>{contact.email}</strong>
                </a>
                <div className="contact-detail">
                  <span>OPENING HOURS</span><strong>{contact.openingHours}</strong>
                </div>
              </div>

              {contact.locations.length > 0 && (
                <div className="contact-locations">
                  <span className="contact-detail-label">OUR LOCATIONS</span>
                  {contact.locations.map((location, index) => (
                    <div className="contact-location" key={`${location.name}-${index}`}>
                      <strong>{location.name}</strong>
                      <p>{location.address}</p>
                      {location.mapUrl && <a href={location.mapUrl} target="_blank" rel="noreferrer">Get directions ↗</a>}
                    </div>
                  ))}
                </div>
              )}
              <a className="contact-booking-link" href="/book-repair">Need a repair? Book a repair request ↗</a>
            </aside>
            <ContactForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
