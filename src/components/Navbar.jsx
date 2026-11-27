import { useState } from 'react'
import logo from '../assets/logo.png'
import './Navbar.css'

const NAV_LINKS = ['Home', 'Menu', 'Custom Cakes', 'About', 'Gallery', 'Contact']

function Navbar({ currentPage = 'home', onNavigate }) {
  const [active, setActive] = useState('Home')
  const [menuOpen, setMenuOpen] = useState(false)
  const effectiveActive = currentPage === 'menu' ? 'Menu' : active

  const handleLinkClick = (e, link) => {
    setActive(link)
    setMenuOpen(false)
    if (!onNavigate) return

    e.preventDefault()
    if (link === 'Menu') {
      onNavigate('menu')
    } else {
      const hash = `#${link.toLowerCase().replace(/\s+/g, '-')}`
      onNavigate('home', hash)
    }
  }

  return (
    <header className="navbar">
      <a
        className="navbar__brand"
        href="#home"
        onClick={(e) => handleLinkClick(e, 'Home')}
      >
        <img className="navbar__logo" src={logo} alt="The Caramel Bakes" />
      </a>

      <nav className="navbar__links" aria-label="Primary">
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
            className={link === effectiveActive ? 'is-active' : ''}
            onClick={(e) => handleLinkClick(e, link)}
          >
            {link}
            {link === 'Menu' && <span className="navbar__caret">▾</span>}
          </a>
        ))}
      </nav>

      <div className="navbar__actions">
        <a className="navbar__icon-btn" href="#cart" aria-label="Cart">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="9" cy="20" r="1.6" fill="currentColor" stroke="none" />
            <circle cx="18" cy="20" r="1.6" fill="currentColor" stroke="none" />
            <path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h9.2a1.5 1.5 0 0 0 1.5-1.1L21.5 7H6" />
          </svg>
        </a>
        <a className="navbar__icon-btn" href="#profile" aria-label="Profile">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
          </svg>
        </a>
        <button
          type="button"
          className={`navbar__burger${menuOpen ? ' is-open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="navbar__burger-line" />
          <span className="navbar__burger-line" />
          <span className="navbar__burger-line" />
        </button>
      </div>

      <div className={`navbar__mobile-wrap${menuOpen ? ' is-open' : ''}`}>
        <nav className="navbar__mobile-menu" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              className={link === effectiveActive ? 'is-active' : ''}
              onClick={(e) => handleLinkClick(e, link)}
            >
              {link}
            </a>
          ))}
        </nav>
      </div>

      <svg
        className="navbar__wave"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="navbar__wave-fill"
          d="M0 0h1440v6H600C500 6 440 38 270 38 140 38 60 33 0 30z"
        />
        <path
          className="navbar__wave-line"
          d="M1440 6H600C500 6 440 38 270 38 140 38 60 33 0 30"
        />
      </svg>
    </header>
  )
}

export default Navbar
