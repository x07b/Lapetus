import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { usePortfolio } from '../hooks/usePortfolio'

export default function HomePage() {
  const { items: portfolioItems } = usePortfolio()

  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embed.process()
    }
  }, [])

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg"></div>
        <div className="particles-container" id="particles-js"></div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-logo">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F2f5d317238cc4637b792f179a8d9746b%2F36583dc9d21c4be3b10c00260e8126b5?format=webp&width=800&height=1200" alt="Lapetus Logo Mark" width="120" height="120" />
            </div>
            <h1 className="hero-title">
              We Make It <span>Happen</span>
            </h1>
            <p className="hero-description">
              Premium media management, professional editing, and creative graphic design services tailored to elevate your brand's digital presence.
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
            {portfolioItems.length > 0 ? (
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
            ) : (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px 20px', color: '#a8a8a8' }}>
                <p>No portfolio items yet. <a href="/admin/portfolio" style={{ color: '#dc143c' }}>Add some now</a></p>
              </div>
            )}
            {/* Instagram Embed */}
            <div className="instagram-embed-wrapper">
              <blockquote
                className="instagram-media"
                data-instgrm-captioned
                data-instgrm-permalink="https://www.instagram.com/p/DYckIDNiGak/?utm_source=ig_embed&utm_campaign=loading"
                data-instgrm-version="14"
                dangerouslySetInnerHTML={{__html: `<div style="padding:16px;"> <a href="https://www.instagram.com/p/DYckIDNiGak/?utm_source=ig_embed&utm_campaign=loading" style="background:#FFFFFF; line-height:0; padding:0 0; text-align:center; text-decoration:none; width:100%;" target="_blank"> <div style="display: flex; flex-direction: row; align-items: center;"> <div style="background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 40px; margin-right: 14px; width: 40px;"></div> <div style="display: flex; flex-direction: column; flex-grow: 1; justify-content: center;"> <div style="background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 100px;"></div> <div style="background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 60px;"></div></div></div><div style="padding: 19% 0;"></div> <div style="display:block; height:50px; margin:0 auto 12px; width:50px;"><svg width="50px" height="50px" viewBox="0 0 60 60" version="1.1" xmlns="https://www.w3.org/2000/svg" xmlns:xlink="https://www.w3.org/1999/xlink"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"><g transform="translate(-511.000000, -20.000000)" fill="#000000"><g><path d="M556.869,30.41 C554.814,30.41 553.148,32.076 553.148,34.131 C553.148,36.186 554.814,37.852 556.869,37.852 C558.924,37.852 560.59,36.186 560.59,34.131 C560.59,32.076 558.924,30.41 556.869,30.41 M541,60.657 C535.114,60.657 530.342,55.887 530.342,50 C530.342,44.114 535.114,39.342 541,39.342 C546.887,39.342 551.658,44.114 551.658,50 C551.658,55.887 546.887,60.657 541,60.657 M541,33.886 C532.1,33.886 524.886,41.1 524.886,50 C524.886,58.899 532.1,66.113 541,66.113 C549.9,66.113 557.115,58.899 557.115,50 C557.115,41.1 549.9,33.886 541,33.886 M565.378,62.101 C565.244,65.022 564.756,66.606 564.346,67.663 C563.803,69.06 563.154,70.057 562.106,71.106 C561.058,72.155 560.06,72.803 558.662,73.347 C557.607,73.757 556.021,74.244 553.102,74.378 C549.944,74.521 548.997,74.552 541,74.552 C533.003,74.552 532.056,74.521 528.898,74.378 C525.979,74.244 524.393,73.757 523.338,73.347 C521.94,72.803 520.942,72.155 519.894,71.106 C518.846,70.057 518.197,69.06 517.654,67.663 C517.244,66.606 516.755,65.022 516.623,62.101 C516.479,58.943 516.448,57.996 516.448,50 C516.448,42.003 516.479,41.056 516.623,37.899 C516.755,34.978 517.244,33.391 517.654,32.338 C518.197,30.938 518.846,29.942 519.894,28.894 C520.942,27.846 521.94,27.196 523.338,26.654 C524.393,26.244 525.979,25.756 528.898,25.623 C532.057,25.479 533.004,25.448 541,25.448 C548.997,25.448 549.943,25.479 553.102,25.623 C556.021,25.756 557.607,26.244 558.662,26.654 C560.06,27.196 561.058,27.846 562.106,28.894 C563.154,29.942 563.803,30.938 564.346,32.338 C564.756,33.391 565.244,34.978 565.378,37.899 C565.522,41.056 565.552,42.003 565.552,50 C565.552,57.996 565.522,58.943 565.378,62.101 M570.82,37.631 C570.674,34.438 570.167,32.258 569.425,30.349 C568.659,28.377 567.633,26.702 565.965,25.035 C564.297,23.368 562.623,22.342 560.652,21.575 C558.743,20.834 556.562,20.326 553.369,20.18 C550.169,20.033 549.148,20 541,20 C532.853,20 531.831,20.033 528.631,20.18 C525.438,20.326 523.257,20.834 521.349,21.575 C519.376,22.342 517.703,23.368 516.035,25.035 C514.368,26.702 513.342,28.377 512.574,30.349 C511.834,32.258 511.326,34.438 511.181,37.631 C511.035,40.831 511,41.851 511,50 C511,58.147 511.035,59.17 511.181,62.369 C511.326,65.562 511.834,67.743 512.574,69.651 C513.342,71.625 514.368,73.296 516.035,74.965 C517.703,76.634 519.376,77.658 521.349,78.425 C523.257,79.167 525.438,79.673 528.631,79.82 C531.831,79.965 532.853,80.001 541,80.001 C549.148,80.001 550.169,79.965 553.369,79.82 C556.562,79.673 558.743,79.167 560.652,78.425 C562.623,77.658 564.297,76.634 565.965,74.965 C567.633,73.296 568.659,71.625 569.425,69.651 C570.167,67.743 570.674,65.562 570.82,62.369 C570.966,59.17 571,58.147 571,50 C571,41.851 570.966,40.831 570.82,37.631"></path></g></g></g></svg></div><div style="padding-top: 8px;"> <div style="color:#3897f0; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:550; line-height:18px;">View this post on Instagram</div></div><div style="padding: 12.5% 0;"></div> <div style="display: flex; flex-direction: row; margin-bottom: 14px; align-items: center;"><div> <div style="background-color: #F4F4F4; border-radius: 50%; height: 12.5px; width: 12.5px; transform: translateX(0px) translateY(7px);"></div> <div style="background-color: #F4F4F4; height: 12.5px; transform: rotate(-45deg) translateX(3px) translateY(1px); width: 12.5px; flex-grow: 0; margin-right: 14px; margin-left: 2px;"></div> <div style="background-color: #F4F4F4; border-radius: 50%; height: 12.5px; width: 12.5px; transform: translateX(9px) translateY(-18px);"></div></div><div style="margin-left: 8px;"> <div style="background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 20px; width: 20px;"></div> <div style="width: 0; height: 0; border-top: 2px solid transparent; border-left: 6px solid #f4f4f4; border-bottom: 2px solid transparent; transform: translateX(16px) translateY(-4px) rotate(30deg)"></div></div><div style="margin-left: auto;"> <div style="width: 0px; border-top: 8px solid #F4F4F4; border-right: 8px solid transparent; transform: translateY(16px);"></div> <div style="background-color: #F4F4F4; flex-grow: 0; height: 12px; width: 16px; transform: translateY(-4px);"></div> <div style="width: 0; height: 0; border-top: 8px solid #F4F4F4; border-left: 8px solid transparent; transform: translateY(-4px) translateX(8px);"></div></div></div> <div style="display: flex; flex-direction: column; flex-grow: 1; justify-content: center; margin-bottom: 24px;"> <div style="background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 224px;"></div> <div style="background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 144px;"></div></div></a><p style="color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; line-height:17px; margin-bottom:0; margin-top:8px; overflow:hidden; padding:8px 0 7px; text-align:center; text-overflow:ellipsis; white-space:nowrap;"><a href="https://www.instagram.com/p/DYckIDNiGak/?utm_source=ig_embed&utm_campaign=loading" style="color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:normal; line-height:17px; text-decoration:none;" target="_blank">A post shared by lapetus (@lapetus_production)</a></p></div>`}}
              />
              <script async src="//www.instagram.com/embed.js"></script>
            </div>
          </div>

          <div className="section-footer">
            <a href="#portfolio" className="btn btn-outline">View All Projects</a>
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
          <a href="mailto:najd.benhmida@gmail.com" className="btn btn-primary">Get Started Today</a>
        </div>
      </section>
      
      <Footer />
      
      {/* Add particles script */}
      <script src="https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js"></script>
      <script>{`
        if (typeof particlesJS !== 'undefined') {
          particlesJS("particles-js", {
            particles: {
              number: {
                value: 80,
                density: {
                  enable: true,
                  value_area: 800
                }
              },
              color: {
                value: "#dc143c"
              },
              shape: {
                type: "circle"
              },
              opacity: {
                value: 0.5
              },
              size: {
                value: 3,
                random: true
              },
              line_linked: {
                enable: true,
                distance: 150,
                color: "#dc143c",
                opacity: 0.4,
                width: 1
              },
              move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out",
                bounce: false
              }
            },
            interactivity: {
              detect_on: "canvas",
              events: {
                onhover: {
                  enable: true,
                  mode: "repulse"
                }
              },
              modes: {
                repulse: {
                  distance: 200
                }
              }
            },
            retina_detect: true
          });
        }
      `}</script>
    </>
  )
}
