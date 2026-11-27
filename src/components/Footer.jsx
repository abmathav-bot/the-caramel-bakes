import logo from '../assets/logo.png'
import './Footer.css'

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Custom Cakes', href: '#custom-cakes' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function Footer({ onNavigate }) {
  const handleLinkClick = (e, href) => {
    if (!onNavigate) return
    e.preventDefault()
    if (href === '#menu') {
      onNavigate('menu')
    } else {
      onNavigate('home', href)
    }
  }

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <a
            className="footer__brand"
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
          >
            <img className="footer__logo" src={logo} alt="The Caramel Bakes" />
            <div>
              <p className="footer__name">The Caramel Bakes</p>
              <p className="footer__note">Custom Cakes &amp; Signature Bakes · Rajapalayam</p>
            </div>
          </a>

          <nav className="footer__links" aria-label="Footer">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">&copy; 2026 The Caramel Bakes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
