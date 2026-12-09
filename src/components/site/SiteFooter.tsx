import config from '@payload-config'
import { getPayload } from 'payload'

export async function SiteFooter() {
  let logoUrl: string | null = null
  try {
    const payload = await getPayload({ config })
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 1 })
    const logo = settings.logo
    if (logo && typeof logo === 'object' && 'url' in logo && typeof logo.url === 'string') {
      logoUrl = logo.url
    }
  } catch (error) {
    console.error('Unable to load the ProFix Tech footer logo:', error)
  }

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a className="brand footer-brand" href="/" aria-label="ProFix Tech home">
          {logoUrl ? (
            <img className="brand-logo footer-logo" src={logoUrl} alt="ProFix Tech logo" />
          ) : (
            <>
              <span className="brand-mark">P<span>F</span></span>
              <span className="brand-name">ProFix<span>Tech</span></span>
            </>
          )}
        </a>
        <p>Practical technology.<br />Built around you.</p>
        <div className="footer-links">
          <a href="/services">Solutions</a>
          <a href="/about">About</a>
          <a href="/#projects">Our work</a>
          <a href="/contact">Contact</a>
        </div>
        <a className="back-top" href="#">BACK TO TOP ↑</a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ProFix Tech. All rights reserved.</span>
        <span>FIX. BUILD. CONNECT.</span>
      </div>
    </footer>
  )
}
