import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { usePortfolio } from '../hooks/usePortfolio'

export default function PortfolioPage() {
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

  return (
    <>
      <Header />
      
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Our Work</h1>
          <p>A showcase of our recent projects and creative solutions</p>
        </div>
      </section>
      
      {/* Portfolio Section */}
      <section className="portfolio-section" id="portfolio">
        <div className="container">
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
              className="instagram-post-card animate-on-scroll"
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
              className="instagram-post-card animate-on-scroll animate-delay-200"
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
              className="instagram-post-card animate-on-scroll animate-delay-400"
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
            <a href="/" className="btn btn-outline">Back to Home</a>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  )
}
