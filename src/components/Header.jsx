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
              <a href="#services">Services</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#about">About</a>
              <a href="#updates">Updates</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#contact">Contact</a>
            </div>
            <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary ml-4">Book a Meeting</a>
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
            <Link to="/" className="active">Home</Link>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#about">About</a>
            <a href="#updates">Updates</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact</a>
            <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary">Book a Meeting</a>
          </div>
        </div>
      )}
    </header>
  )
}
