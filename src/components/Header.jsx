import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="header-content">
          <Link to="/" className="site-logo" onClick={() => setMobileMenuOpen(false)}>
            <img src="https://cdn.builder.io/api/v1/image/assets%2F2f5d317238cc4637b792f179a8d9746b%2F6c44769eecd449cabf66e73880935c8a?format=webp&width=800&height=1200" alt="Lapetus Logo" />
            <span>Lapetus</span>
          </Link>

          <nav className="desktop-nav">
            <div className="nav-links">
              <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
              <Link to="/services" className={isActive('/services') ? 'active' : ''}>Our Services</Link>
              <Link to="/portfolio" className={isActive('/portfolio') ? 'active' : ''}>Our Work</Link>
              <Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link>
              <Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link>
            </div>
            <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary">Book a Meeting</a>
          </nav>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <i className={`fas fa-${mobileMenuOpen ? 'times' : 'bars'}`}></i>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu open">
          <div className="mobile-nav-links">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className={isActive('/') ? 'active' : ''}>Home</Link>
            <Link to="/services" onClick={() => setMobileMenuOpen(false)} className={isActive('/services') ? 'active' : ''}>Our Services</Link>
            <Link to="/portfolio" onClick={() => setMobileMenuOpen(false)} className={isActive('/portfolio') ? 'active' : ''}>Our Work</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className={isActive('/about') ? 'active' : ''}>About</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className={isActive('/contact') ? 'active' : ''}>Contact</Link>
            <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary">Book a Meeting</a>
          </div>
        </div>
      )}
    </header>
  )
}
