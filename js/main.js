// Main Website JavaScript
document.addEventListener("DOMContentLoaded", function() {
    // Set current year in footer
    const currentYearElements = document.querySelectorAll("#current-year");
    currentYearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });

    // Header scroll effect
    const header = document.querySelector(".site-header");
    if (header) {
        window.addEventListener("scroll", function() {
            if (window.scrollY > 10) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        });
    }

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
    const mobileMenu = document.querySelector(".mobile-menu");
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", function() {
            mobileMenu.classList.toggle("open");
            
            // Toggle icon between menu and close
            const icon = this.querySelector("i");
            if (icon.classList.contains("fa-bars")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-times");
            } else {
                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");
            }
        });
    }

    // Scroll animations
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
            rect.bottom >= 0
        );
    }

    function handleScrollAnimation() {
        const animatedElements = document.querySelectorAll(".animate-on-scroll");
        
        animatedElements.forEach(element => {
            if (isInViewport(element)) {
                element.classList.add("animate-in");
            }
        });
    }

    // Add scroll event listener
    window.addEventListener("scroll", handleScrollAnimation);
    
    // Initial check
    handleScrollAnimation();

    // Initialize particles.js if the container exists
    const particlesContainer = document.getElementById("particles-js");
    if (particlesContainer) {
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
                    type: "circle",
                    stroke: {
                        width: 0,
                        color: "#000000"
                    },
                    polygon: {
                        nb_sides: 5
                    }
                },
                opacity: {
                    value: 0.5,
                    random: false,
                    anim: {
                        enable: false,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false,
                        speed: 40,
                        size_min: 0.1,
                        sync: false
                    }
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
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }

    // Portfolio items for homepage
    const portfolioGrid = document.querySelector('.portfolio-grid');
    if (portfolioGrid) {
        // Sample portfolio items
        const portfolioItems = [
            { title: "Brand Identity", category: "Design" },
            { title: "Social Media Campaign", category: "Media" },
            { title: "Product Photography", category: "Editing" },
            { title: "Logo Design", category: "Design" },
            { title: "Content Calendar", category: "Media" },
            { title: "Video Editing", category: "Editing" }
        ];

        // Generate portfolio items
        let portfolioHTML = '';
        portfolioItems.forEach((item, index) => {
            portfolioHTML += `
                <div class="portfolio-item animate-on-scroll animate-delay-${(index % 5) * 100}">
                    <img src="https://via.placeholder.com/400x400" alt="${item.title}">
                    <div class="portfolio-overlay">
                        <h3>${item.title}</h3>
                        <p>${item.category}</p>
                    </div>
                </div>
            `;
        });

        portfolioGrid.innerHTML = portfolioHTML;
    }
});