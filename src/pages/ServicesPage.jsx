import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ServicesPage() {
  return (
    <>
      <Header />
      
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive solutions tailored to elevate your brand's digital presence</p>
        </div>
      </section>
      
      {/* Graphic Design Section */}
      <section id="graphic-design" className="service-detail-section">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-content">
              <div className="service-icon-large">
                <i className="fas fa-paint-brush"></i>
              </div>
              <h2>Graphic Design</h2>
              <p>Our graphic design services focus on creating visually stunning assets that communicate your brand's message effectively. From logo design to marketing materials, we ensure your visual identity stands out.</p>
              <ul className="service-features">
                <li><i className="fas fa-check"></i> Logo design and brand identity development</li>
                <li><i className="fas fa-check"></i> Social media graphics and templates</li>
                <li><i className="fas fa-check"></i> Marketing materials and promotional assets</li>
                <li><i className="fas fa-check"></i> Infographics and data visualization</li>
              </ul>
            </div>
            <div className="service-detail-image">
              <div className="image-placeholder"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Media Management Section */}
      <section id="media-management" className="service-detail-section bg-alt">
        <div className="container">
          <div className="service-detail-grid reverse">
            <div className="service-detail-content">
              <div className="service-icon-large">
                <i className="fas fa-th-large"></i>
              </div>
              <h2>Media Management</h2>
              <p>Our comprehensive media management services handle all aspects of your content strategy, from planning to publishing. We specialize in OnlyFans content management and optimization.</p>
              <ul className="service-features">
                <li><i className="fas fa-check"></i> OnlyFans content uploads and scheduling</li>
                <li><i className="fas fa-check"></i> Team operations and workflow management</li>
                <li><i className="fas fa-check"></i> Infloww Vault Pro implementation</li>
                <li><i className="fas fa-check"></i> Account structure optimization and backups</li>
              </ul>
            </div>
            <div className="service-detail-image">
              <div className="image-placeholder"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Editing Section */}
      <section id="editing" className="service-detail-section">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-content">
              <div className="service-icon-large">
                <i className="fas fa-film"></i>
              </div>
              <h2>Editing</h2>
              <p>Our editing services transform raw content into polished, professional assets. From photo retouching to video editing, we enhance your visual content to captivate your audience.</p>
              <ul className="service-features">
                <li><i className="fas fa-check"></i> Professional photo retouching and enhancement</li>
                <li><i className="fas fa-check"></i> Video editing and post-production</li>
                <li><i className="fas fa-check"></i> Feed cleaning and content curation</li>
                <li><i className="fas fa-check"></i> Motion graphics and animation</li>
              </ul>
            </div>
            <div className="service-detail-image">
              <div className="image-placeholder"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <div className="container">
          <div className="section-header">
            <h2>Pricing Plans</h2>
            <p>Flexible options to meet your specific needs and budget</p>
          </div>
          
          <div className="pricing-grid">
            {/* Basic Plan */}
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Basic</h3>
                <p>For individuals and small projects</p>
                <div className="pricing-amount">
                  <span className="price">$499</span>
                  <span className="period">/month</span>
                </div>
              </div>
              <div className="pricing-features">
                <ul>
                  <li><i className="fas fa-check"></i> Basic graphic design services</li>
                  <li><i className="fas fa-check"></i> Content scheduling (up to 10 posts/week)</li>
                  <li><i className="fas fa-check"></i> Basic photo editing</li>
                  <li><i className="fas fa-check"></i> Email support</li>
                </ul>
              </div>
              <div className="pricing-footer">
                <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary btn-block">Get Started</a>
              </div>
            </div>
            
            {/* Pro Plan */}
            <div className="pricing-card featured">
              <div className="pricing-badge">POPULAR</div>
              <div className="pricing-header">
                <h3>Pro</h3>
                <p>For growing brands and businesses</p>
                <div className="pricing-amount">
                  <span className="price">$999</span>
                  <span className="period">/month</span>
                </div>
              </div>
              <div className="pricing-features">
                <ul>
                  <li><i className="fas fa-check"></i> Advanced graphic design services</li>
                  <li><i className="fas fa-check"></i> Content scheduling (up to 25 posts/week)</li>
                  <li><i className="fas fa-check"></i> Advanced photo and video editing</li>
                  <li><i className="fas fa-check"></i> Priority email and chat support</li>
                  <li><i className="fas fa-check"></i> Monthly strategy consultation</li>
                </ul>
              </div>
              <div className="pricing-footer">
                <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary btn-block">Get Started</a>
              </div>
            </div>
            
            {/* Custom Plan */}
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Custom</h3>
                <p>For established brands with specific needs</p>
                <div className="pricing-amount">
                  <span className="price">Custom</span>
                  <span className="period"> pricing</span>
                </div>
              </div>
              <div className="pricing-features">
                <ul>
                  <li><i className="fas fa-check"></i> All Pro features included</li>
                  <li><i className="fas fa-check"></i> Unlimited content scheduling</li>
                  <li><i className="fas fa-check"></i> Premium editing and motion graphics</li>
                  <li><i className="fas fa-check"></i> Dedicated account manager</li>
                  <li><i className="fas fa-check"></i> Weekly strategy consultations</li>
                </ul>
              </div>
              <div className="pricing-footer">
                <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary btn-block">Contact Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to transform your digital presence?</h2>
          <p>Contact us today to discuss your project and discover how our services can help you achieve your goals.</p>
          <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary">Book a Consultation</a>
        </div>
      </section>
      
      <Footer />
    </>
  )
}
