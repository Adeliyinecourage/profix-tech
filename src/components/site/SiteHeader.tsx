export function SiteHeader() {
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
            <a href="/services">What we do</a>
            <a href="/book-repair">Book a repair</a>
            <a href="/about">About us</a>
            <a href="/#projects">Our work</a>
          </nav>
          <a className="nav-cta" href="/contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </div>
      </header>
    </>
  )
}
