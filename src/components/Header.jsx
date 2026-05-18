import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="header-content">
          <Link to="/" className="site-logo">
            <img src="https://cdn.builder.io/api/v1/image/assets%2F2f5d317238cc4637b792f179a8d9746b%2F6c44769eecd449cabf66e73880935c8a?format=webp&width=800&height=1200" alt="Lapetus Logo" />
          </Link>
          
          <nav className="desktop-nav">
            <div className="nav-links">
              <Link to="/" className="active">Home</Link>
              <a href="#services">Our Services</a>
              <a href="#portfolio">Our Work</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>
            <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary">Book a Meeting</a>
          </nav>
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <i className={`fas fa-${mobileMenuOpen ? 'times' : 'bars'}`}></i>
          </button>
        </div>
      </div>
      
      {mobileMenuOpen && (
        <div className="mobile-menu open">
          <div className="mobile-nav-links">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>Our Services</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)}>Our Work</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary">Book a Meeting</a>
          </div>
        </div>
      )}
    </header>
  )
}
