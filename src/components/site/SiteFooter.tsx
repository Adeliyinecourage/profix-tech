export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a className="brand footer-brand" href="/">
          <span className="brand-mark">P<span>F</span></span>
          <span className="brand-name">ProFix<span>Tech</span></span>
        </a>
        <p>Practical technology.<br />Built around you.</p>
        <div className="footer-links">
          <a href="/services">Solutions</a>
          <a href="/#about">About</a>
          <a href="/#projects">Our work</a>
          <a href="/#contact">Contact</a>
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
