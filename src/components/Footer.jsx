import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear())

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-info">
            <Link to="/" className="footer-logo">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F2f5d317238cc4637b792f179a8d9746b%2F6c44769eecd449cabf66e73880935c8a?format=webp&width=800&height=1200" alt="Lapetus Logo" />
            </Link>
            <p>Premium media management, editing, and graphic design services. We make it happen.</p>
          </div>
          
          <div className="footer-links">
            <h3>Quick Links</h3>
            <div className="links-grid">
              <a href="#services">Services</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#about">About</a>
              <a href="#updates">Updates</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          
          <div className="footer-connect">
            <h3>Connect With Us</h3>
            <div className="social-icons">
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-linkedin"></i></a>
            </div>
            <div className="contact-info">
              <p><i className="fas fa-envelope"></i> <a href="mailto:najd.benhmida@gmail.com">najd.benhmida@gmail.com</a></p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {year} Lapetus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
