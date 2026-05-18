<?php
// Load portfolio items
$portfolio_items = json_decode(file_get_contents('admin/portfolio_data.json'), true) ?? [];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lapetus | We Make It Happen</title>
    <meta name="description" content="Premium media management, editing, and graphic design services">
    <link rel="stylesheet" href="css/styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body>
    <!-- Header -->
    <header class="site-header">
        <div class="header-container">
            <div class="header-content">
                <a href="index.php" class="site-logo">
                    <img src="https://cdn.builder.io/api/v1/image/assets%2F2f5d317238cc4637b792f179a8d9746b%2F6c44769eecd449cabf66e73880935c8a?format=webp&width=800&height=1200" alt="Lapetus Logo">
                </a>
                
                <nav class="desktop-nav">
                    <div class="nav-links">
                        <a href="index.php" class="active">Home</a>
                        <a href="services.html">Services</a>
                        <a href="portfolio.html">Portfolio</a>
                        <a href="about.html">About</a>
                        <a href="updates.html">Updates</a>
                        <a href="testimonials.html">Testimonials</a>
                        <a href="contact.html">Contact</a>
                    </div>
                    <a href="contact.html" class="btn btn-primary ml-4">Book a Meeting</a>
                </nav>
                
                <button class="mobile-menu-btn">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
        </div>
        
        <!-- Mobile Menu -->
        <div class="mobile-menu">
            <div class="mobile-nav-links">
                <a href="index.php" class="active">Home</a>
                <a href="services.html">Services</a>
                <a href="portfolio.html">Portfolio</a>
                <a href="about.html">About</a>
                <a href="updates.html">Updates</a>
                <a href="testimonials.html">Testimonials</a>
                <a href="contact.html">Contact</a>
                <a href="contact.html" class="btn btn-primary">Book a Meeting</a>
            </div>
        </div>
    </header>
    
    <!-- Hero Section -->
    <section class="hero-section">
        <div class="hero-bg"></div>
        <div class="particles-container" id="particles-js"></div>
        <div class="hero-container">
            <div class="hero-content">
                <div class="hero-logo">
                    <img src="https://cdn.builder.io/api/v1/image/assets%2F2f5d317238cc4637b792f179a8d9746b%2F36583dc9d21c4be3b10c00260e8126b5?format=webp&width=800&height=1200" alt="Lapetus Logo Mark" width="120" height="120">
                </div>
                <h1 class="hero-title">
                    We Make It <span>Happen</span>
                </h1>
                <p class="hero-description">
                    Premium media management, professional editing, and creative graphic design services tailored to elevate your brand's digital presence.
                </p>
                <a href="contact.html" class="btn btn-primary">
                    Book a Meeting <i class="fas fa-arrow-right ml-2"></i>
                </a>
            </div>
        </div>
    </section>
    
    <!-- Services Section -->
    <section class="services-section">
        <div class="container">
            <div class="section-header animate-on-scroll">
                <h2>Our Services</h2>
                <p>Comprehensive solutions to help your brand stand out in the digital landscape</p>
            </div>
            
            <div class="services-grid">
                <!-- Graphic Design Card -->
                <div class="service-card animate-on-scroll">
                    <div class="service-icon">
                        <i class="fas fa-paint-brush"></i>
                    </div>
                    <h3>Graphic Design</h3>
                    <p>Professional logo design, brand identity development, social media graphics, and marketing materials.</p>
                    <a href="services.html#graphic-design" class="service-link">
                        Learn more <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
                
                <!-- Media Management Card -->
                <div class="service-card animate-on-scroll animate-delay-200">
                    <div class="service-icon">
                        <i class="fas fa-th-large"></i>
                    </div>
                    <h3>Media Management</h3>
                    <p>OnlyFans content uploads, scheduling, team operations, Infloww Vault Pro, and account structure.</p>
                    <a href="services.html#media-management" class="service-link">
                        Learn more <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
                
                <!-- Editing Card -->
                <div class="service-card animate-on-scroll animate-delay-400">
                    <div class="service-icon">
                        <i class="fas fa-film"></i>
                    </div>
                    <h3>Editing</h3>
                    <p>Professional photo retouching, video editing, feed cleaning, and motion graphics design.</p>
                    <a href="services.html#editing" class="service-link">
                        Learn more <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Portfolio Showcase -->
    <section class="portfolio-section">
        <div class="container">
            <div class="section-header animate-on-scroll">
                <h2>Our Work</h2>
                <p>A glimpse of our recent projects and creative solutions</p>
            </div>
            
            <div class="portfolio-grid">
                <?php if (!empty($portfolio_items)): ?>
                    <?php foreach ($portfolio_items as $index => $item): ?>
                        <a href="<?php echo htmlspecialchars($item['link']); ?>" target="_blank" class="portfolio-item animate-on-scroll">
                            <img src="<?php echo htmlspecialchars($item['image']); ?>" alt="<?php echo htmlspecialchars($item['title']); ?>">
                            <div class="portfolio-overlay">
                                <h3><?php echo htmlspecialchars($item['title']); ?></h3>
                                <p><?php echo htmlspecialchars($item['slogan']); ?></p>
                            </div>
                        </a>
                    <?php endforeach; ?>
                <?php else: ?>
                    <div style="grid-column: 1/-1; text-align: center; padding: 40px 20px; color: #a8a8a8;">
                        <p>No portfolio items yet. <a href="admin/portfolio.php" style="color: #dc143c;">Add some now</a></p>
                    </div>
                <?php endif; ?>
            </div>
            
            <div class="section-footer">
                <a href="portfolio.html" class="btn btn-outline">View All Projects</a>
            </div>
        </div>
    </section>
    
    <!-- Testimonials Section -->
    <section class="testimonials-section">
        <div class="container">
            <div class="section-header animate-on-scroll">
                <h2>Client Testimonials</h2>
                <p>What our clients say about working with us</p>
            </div>
            
            <div class="testimonials-grid">
                <!-- Testimonial 1 -->
                <div class="testimonial-card animate-on-scroll">
                    <div class="testimonial-rating">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                    </div>
                    <p class="testimonial-text">"Lapetus delivered exceptional results for our brand. Their attention to detail and creative approach exceeded our expectations."</p>
                    <div class="testimonial-author">
                        <p class="author-name">John Smith</p>
                        <p class="author-company">ABC Corp</p>
                    </div>
                </div>
                
                <!-- Testimonial 2 -->
                <div class="testimonial-card animate-on-scroll animate-delay-200">
                    <div class="testimonial-rating">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                    </div>
                    <p class="testimonial-text">"Working with Lapetus was a game-changer for our social media presence. Their team is professional, responsive, and incredibly talented."</p>
                    <div class="testimonial-author">
                        <p class="author-name">Jane Doe</p>
                        <p class="author-company">XYZ Inc</p>
                    </div>
                </div>
                
                <!-- Testimonial 3 -->
                <div class="testimonial-card animate-on-scroll animate-delay-400">
                    <div class="testimonial-rating">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                    </div>
                    <p class="testimonial-text">"The quality of work provided by Lapetus is outstanding. They truly understand our brand and consistently deliver high-quality content."</p>
                    <div class="testimonial-author">
                        <p class="author-name">Michael Johnson</p>
                        <p class="author-company">123 Studios</p>
                    </div>
                </div>
            </div>
            
            <div class="section-footer">
                <a href="testimonials.html" class="btn btn-outline">Read More Testimonials</a>
            </div>
        </div>
    </section>
    
    <!-- CTA Section -->
    <section class="cta-section">
        <div class="container">
            <h2>Ready to elevate your brand?</h2>
            <p>Let's collaborate to create something extraordinary. Our team is ready to bring your vision to life.</p>
            <a href="contact.html" class="btn btn-primary">Get Started Today</a>
        </div>
    </section>
    
    <!-- Footer -->
    <footer class="site-footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-info">
                    <a href="index.php" class="footer-logo">
                        <img src="https://cdn.builder.io/api/v1/image/assets%2F2f5d317238cc4637b792f179a8d9746b%2F6c44769eecd449cabf66e73880935c8a?format=webp&width=800&height=1200" alt="Lapetus Logo">
                    </a>
                    <p>Premium media management, editing, and graphic design services. We make it happen.</p>
                </div>
                
                <div class="footer-links">
                    <h3>Quick Links</h3>
                    <div class="links-grid">
                        <a href="services.html">Services</a>
                        <a href="portfolio.html">Portfolio</a>
                        <a href="about.html">About</a>
                        <a href="updates.html">Updates</a>
                        <a href="testimonials.html">Testimonials</a>
                        <a href="contact.html">Contact</a>
                    </div>
                </div>
                
                <div class="footer-connect">
                    <h3>Connect With Us</h3>
                    <div class="social-icons">
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-linkedin"></i></a>
                    </div>
                    <div class="contact-info">
                        <p><i class="fas fa-envelope"></i> <a href="mailto:najd.benhmida@gmail.com">najd.benhmida@gmail.com</a></p>
                    </div>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; <span id="current-year"></span> Lapetus. All rights reserved.</p>
            </div>
        </div>
    </footer>
    
    <!-- Particles.js for background effects -->
    <script src="https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js"></script>
    <script src="js/main.js"></script>
</body>
</html>
