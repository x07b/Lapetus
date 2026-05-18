import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Create mailto link with form data
    const mailtoLink = `mailto:najd.benhmida@gmail.com?subject=New Inquiry from ${formData.name}&body=Name: ${formData.name}%0DEmail: ${formData.email}%0DPhone: ${formData.phone}%0DService: ${formData.service}%0D%0DMessage:%0D${formData.message}`
    
    window.location.href = mailtoLink
    
    // Show success message
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setFormData({ name: '', email: '', phone: '', service: '', message: '' })
    }, 3000)
  }

  return (
    <>
      <Header />
      
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Get In Touch</h1>
          <p>Have a project in mind? We'd love to hear about it. Let's talk.</p>
        </div>
      </section>
      
      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="card">
              <div className="card-header">
                <h2>Send us a Message</h2>
                <p>Fill out the form and we'll get back to you as soon as possible</p>
              </div>
              <div className="card-body">
                {formSubmitted ? (
                  <div className="form-success">
                    <div className="success-icon">
                      <i className="fas fa-check"></i>
                    </div>
                    <h3>Thank You!</h3>
                    <p>We've received your message and will be in touch soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input 
                          type="text" 
                          id="name" 
                          name="name" 
                          value={formData.name}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input 
                          type="email" 
                          id="email" 
                          name="email" 
                          value={formData.email}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="phone">Phone (Optional)</label>
                        <input 
                          type="tel" 
                          id="phone" 
                          name="phone" 
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="service">Service Interested In</label>
                        <select 
                          id="service" 
                          name="service" 
                          value={formData.service}
                          onChange={handleChange}
                        >
                          <option value="">Select a service</option>
                          <option value="Graphic Design">Graphic Design</option>
                          <option value="Media Management">Media Management</option>
                          <option value="Editing">Editing</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="message">Message</label>
                      <textarea 
                        id="message" 
                        name="message" 
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary btn-block">Send Message</button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <div className="card">
                <div className="card-header">
                  <h2>Contact Information</h2>
                  <p>Reach out to us directly</p>
                </div>
                <div className="card-body">
                  <div className="contact-info-item">
                    <div className="contact-icon">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <div className="contact-details">
                      <h3>Email</h3>
                      <a href="mailto:najd.benhmida@gmail.com">najd.benhmida@gmail.com</a>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <div className="contact-icon">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div className="contact-details">
                      <h3>Location</h3>
                      <p>Available Worldwide</p>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <div className="contact-icon">
                      <i className="fas fa-clock"></i>
                    </div>
                    <div className="contact-details">
                      <h3>Response Time</h3>
                      <p>Usually replies within 24 hours</p>
                    </div>
                  </div>

                  <div className="contact-social">
                    <h3>Follow Us</h3>
                    <div className="social-icons">
                      <a href="#" title="Instagram"><i className="fab fa-instagram"></i></a>
                      <a href="#" title="Twitter"><i className="fab fa-twitter"></i></a>
                      <a href="#" title="LinkedIn"><i className="fab fa-linkedin"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  )
}
