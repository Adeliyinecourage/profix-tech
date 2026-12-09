import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { RepairBookingForm } from '@/components/site/RepairBookingForm'

export const metadata: Metadata = {
  title: 'Book a Repair',
  description: 'Request a phone, laptop or electronics repair with ProFix Tech. Share the device details and our team will contact you to confirm the next step.',
}

export default function BookRepairPage() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page booking-page">
        <section className="page-hero booking-hero">
          <div className="container">
            <div className="section-kicker light"><span>REPAIR REQUEST</span><i /></div>
            <h1>Let’s put your device<br /><em>back in good hands.</em></h1>
            <p>Start with a few details about your device and the problem. Our team will review your request and get in touch.</p>
            <div className="page-hero-meta"><span>PROFIX TECH</span><span>BOOK A REPAIR</span></div>
          </div>
        </section>

        <section className="booking-section section-pad">
          <div className="container booking-layout">
            <aside className="booking-aside">
              <span className="section-kicker"><span>HOW IT WORKS</span><i /></span>
              <h2>A clear process.<br /><span>No guesswork.</span></h2>
              <ol>
                <li><b>01</b><div><strong>Send your request</strong><p>Share your contact details and tell us what is wrong with the device.</p></div></li>
                <li><b>02</b><div><strong>We get in touch</strong><p>Our team reviews the request and contacts you to discuss the next step.</p></div></li>
                <li><b>03</b><div><strong>Assessment and quote</strong><p>We assess the device and explain the recommended repair and cost before proceeding.</p></div></li>
              </ol>
              <div className="booking-help"><span>NEED TO ASK FIRST?</span><a href="/contact">Contact our team ↗</a></div>
            </aside>
            <RepairBookingForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
