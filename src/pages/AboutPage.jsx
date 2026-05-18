import Header from '../components/Header'
import Footer from '../components/Footer'

export default function AboutPage() {
  return (
    <>
      <Header />
      
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>About Lapetus</h1>
          <p>Learn more about our mission, values, and the team behind your success</p>
        </div>
      </section>
      
      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2>Who We Are</h2>
              <p>Lapetus is a premier creative agency specializing in media management, professional editing, and graphic design. We partner with brands and creators to elevate their digital presence through strategic, visually compelling content.</p>
              <p>Founded with a passion for creativity and excellence, our team combines years of experience in visual design, content strategy, and digital marketing to deliver exceptional results.</p>
            </div>
            <div className="about-image">
              <div className="image-placeholder"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Mission & Values</h2>
            <p>What drives us every day</p>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-star"></i>
              </div>
              <h3>Excellence</h3>
              <p>We're committed to delivering the highest quality work that exceeds expectations and sets new standards in the industry.</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3>Innovation</h3>
              <p>We stay ahead of trends and constantly explore new techniques to create fresh, impactful content for our clients.</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>Partnership</h3>
              <p>Your success is our success. We work closely with you, understanding your goals and becoming an extension of your team.</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-rocket"></i>
              </div>
              <h3>Growth</h3>
              <p>We help your brand grow through strategic planning, creative execution, and continuous optimization of your content.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to work with us?</h2>
          <p>Let's discuss how we can help elevate your brand to the next level.</p>
          <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary">Book a Meeting</a>
        </div>
      </section>
      
      <Footer />
    </>
  )
}
