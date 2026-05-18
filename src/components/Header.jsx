import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      setShowBackToTop(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="header-content">
          <Link to="/" className="site-logo" onClick={() => setMobileMenuOpen(false)}>
            <img src="https://cdn.builder.io/api/v1/image/assets%2Fd37242cf14ef4ec995fd231b9a570484%2F00c4cabc4a4649d88f3d57813514ad19?format=webp&width=800&height=1200" alt="Lapetus Logo" />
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

      <button
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </header>
  )
}
