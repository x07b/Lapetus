import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { usePortfolio } from '../hooks/usePortfolio'

export default function HomePage() {
  const { items: portfolioItems } = usePortfolio()

  useEffect(() => {
    const isInViewport = (element) => {
      const rect = element.getBoundingClientRect()
      return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
      )
    }

    const handleScrollAnimation = () => {
      const elements = document.querySelectorAll('.animate-on-scroll')
      elements.forEach((element) => {
        if (isInViewport(element)) {
          element.classList.add('animate-in')
        }
      })
    }

    window.addEventListener('scroll', handleScrollAnimation)
    handleScrollAnimation()

    return () => {
      window.removeEventListener('scroll', handleScrollAnimation)
    }
  }, [])

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js'
    script.async = true
    script.onload = () => {
      if (typeof window.particlesJS !== 'undefined') {
        window.particlesJS('particles-js', {
          particles: {
            number: {
              value: 120,
              density: {
                enable: true,
                value_area: 800
              }
            },
            color: {
              value: '#dc143c'
            },
            shape: {
              type: 'circle'
            },
            opacity: {
              value: 0.15,
              random: false,
              anim: {
                enable: false
              }
            },
            size: {
              value: 3,
              random: true,
              anim: {
                enable: false
              }
            },
            line_linked: {
              enable: true,
              distance: 200,
              color: '#dc143c',
              opacity: 0.12,
              width: 1.5
            },
            move: {
              enable: true,
              speed: 1.5,
              direction: 'none',
              random: false,
              straight: false,
              out_mode: 'out',
              bounce: false,
              attract: {
                enable: false
              }
            }
          },
          interactivity: {
            detect_on: 'canvas',
            events: {
              onhover: {
                enable: true,
                mode: 'repulse'
              }
            },
            modes: {
              repulse: {
                distance: 150,
                duration: 0.4
              }
            }
          },
          retina_detect: true
        })
      }
    }
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return (
    <>
      <Header />

      {/* Page-level particles background */}
      <div className="page-particles-container" id="particles-js"></div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg"></div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-logo">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F2f5d317238cc4637b792f179a8d9746b%2F36583dc9d21c4be3b10c00260e8126b5?format=webp&width=800&height=1200" alt="Lapetus Logo Mark" width="120" height="120" />
            </div>
            <h1 className="hero-title">
              We Make It <span>Happen</span>
            </h1>
            <p className="hero-description">
              Premium media management, professional editing, and creative graphic design. We help brands stand out.
            </p>
            <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary">
              Book a Meeting <i className="fas fa-arrow-right ml-2"></i>
            </a>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="services-section" id="services">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2>Our Services</h2>
            <p>Comprehensive solutions to help your brand stand out in the digital landscape</p>
          </div>
          
          <div className="services-grid">
            {/* Graphic Design Card */}
            <div className="service-card animate-on-scroll">
              <div className="service-icon">
                <i className="fas fa-paint-brush"></i>
              </div>
              <h3>Graphic Design</h3>
              <p>Professional logo design, brand identity development, social media graphics, and marketing materials.</p>
              <a href="#graphic-design" className="service-link">
                Learn more <i className="fas fa-arrow-right"></i>
              </a>
            </div>
            
            {/* Media Management Card */}
            <div className="service-card animate-on-scroll animate-delay-200">
              <div className="service-icon">
                <i className="fas fa-th-large"></i>
              </div>
              <h3>Media Management</h3>
              <p>OnlyFans content uploads, scheduling, team operations, Infloww Vault Pro, and account structure.</p>
              <a href="#media-management" className="service-link">
                Learn more <i className="fas fa-arrow-right"></i>
              </a>
            </div>
            
            {/* Editing Card */}
            <div className="service-card animate-on-scroll animate-delay-400">
              <div className="service-icon">
                <i className="fas fa-film"></i>
              </div>
              <h3>Editing</h3>
              <p>Professional photo retouching, video editing, feed cleaning, and motion graphics design.</p>
              <a href="#editing" className="service-link">
                Learn more <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
      
      {/* Portfolio Section */}
      <section className="portfolio-section" id="portfolio">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2>Our Work</h2>
            <p>A glimpse of our recent projects and creative solutions</p>
          </div>
          
          <div className="portfolio-grid">
            {portfolioItems.length > 0 && (
              portfolioItems.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-item animate-on-scroll"
                >
                  <img src={item.image} alt={item.title} />
                  <div className="portfolio-overlay">
                    <h3>{item.title}</h3>
                    <p>{item.slogan}</p>
                  </div>
                </a>
              ))
            )}
            {/* Instagram Post Card 1 */}
            <a
              href="https://www.instagram.com/p/DYckIDNiGak/?utm_source=ig_embed&utm_campaign=loading"
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-post-card"
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F069358bf46744077a7380f69829cde43%2F42ba6d0514974c1da8dfbbdac44ab733?format=webp&width=800&height=1200"
                alt="Our work with development differently"
                className="instagram-card-image"
              />
              <div className="instagram-card-overlay">
                <i className="fas fa-eye"></i>
              </div>
            </a>

            {/* Instagram Post Card 2 */}
            <a
              href="https://www.instagram.com/p/DYcuEvhiEzN/?img_index=1"
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-post-card"
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F069358bf46744077a7380f69829cde43%2F7556df8a6c774b32aec5bb84e5884ed3?format=webp&width=800&height=1200"
                alt="The Festive Wonder Tree Team"
                className="instagram-card-image"
              />
              <div className="instagram-card-overlay">
                <i className="fas fa-eye"></i>
              </div>
            </a>

            {/* Instagram Post Card 3 */}
            <a
              href="https://www.instagram.com/p/DYcqowyCCDc/?img_index=1"
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-post-card"
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F069358bf46744077a7380f69829cde43%2F7f2d185d56d740afb05f622daaf66763?format=webp&width=800&height=1200"
                alt="Luxence"
                className="instagram-card-image"
              />
              <div className="instagram-card-overlay">
                <i className="fas fa-eye"></i>
              </div>
            </a>
          </div>

          <div className="section-footer">
            <a href="#portfolio" className="btn btn-outline">View All Projects</a>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section" id="process">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2>Our Process</h2>
            <p>A structured approach to delivering exceptional results</p>
          </div>

          <div className="timeline">
            {/* Step 1 */}
            <div className="timeline-item animate-on-scroll">
              <div className="timeline-marker">
                <div className="timeline-number">01</div>
              </div>
              <div className="timeline-content">
                <h3>Discovery & Strategy</h3>
                <p>We begin by understanding your brand, goals, and target audience. Through in-depth consultations, we develop a comprehensive strategy tailored to your unique needs.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="timeline-item animate-on-scroll animate-delay-200">
              <div className="timeline-marker">
                <div className="timeline-number">02</div>
              </div>
              <div className="timeline-content">
                <h3>Creative Development</h3>
                <p>Our creative team conceptualizes and designs compelling visuals and content. We iterate based on feedback to ensure your vision comes to life perfectly.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="timeline-item animate-on-scroll animate-delay-400">
              <div className="timeline-marker">
                <div className="timeline-number">03</div>
              </div>
              <div className="timeline-content">
                <h3>Implementation & Optimization</h3>
                <p>We execute the plan across all platforms and channels. Our team continuously monitors performance and optimizes for maximum impact and engagement.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="timeline-item animate-on-scroll animate-delay-600">
              <div className="timeline-marker">
                <div className="timeline-number">04</div>
              </div>
              <div className="timeline-content">
                <h3>Analysis & Refinement</h3>
                <p>We provide detailed analytics and insights, measuring success against goals. Continuous refinement ensures sustained growth and exceptional results.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section" id="testimonials">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2>Client Testimonials</h2>
            <p>What our clients say about working with us</p>
          </div>
          
          <div className="testimonials-grid">
            {/* Testimonial 1 */}
            <div className="testimonial-card animate-on-scroll">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
              </div>
              <p className="testimonial-text">"Lapetus delivered exceptional results for our brand. Their attention to detail and creative approach exceeded our expectations."</p>
              <div className="testimonial-author">
                <p className="author-name">John Smith</p>
                <p className="author-company">ABC Corp</p>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="testimonial-card animate-on-scroll animate-delay-200">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
              </div>
              <p className="testimonial-text">"Working with Lapetus was a game-changer for our social media presence. Their team is professional, responsive, and incredibly talented."</p>
              <div className="testimonial-author">
                <p className="author-name">Jane Doe</p>
                <p className="author-company">XYZ Inc</p>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="testimonial-card animate-on-scroll animate-delay-400">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
              </div>
              <p className="testimonial-text">"The quality of work provided by Lapetus is outstanding. They truly understand our brand and consistently deliver high-quality content."</p>
              <div className="testimonial-author">
                <p className="author-name">Michael Johnson</p>
                <p className="author-company">123 Studios</p>
              </div>
            </div>
          </div>
          
          <div className="section-footer">
            <a href="#testimonials" className="btn btn-outline">Read More Testimonials</a>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to elevate your brand?</h2>
          <p>Let's collaborate to create something extraordinary. Our team is ready to bring your vision to life.</p>
          <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary">Book a Meeting</a>
        </div>
      </section>
      
      <Footer />
    </>
  )
}
