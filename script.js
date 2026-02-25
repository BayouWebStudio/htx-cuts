// HTX Cuts - Modern Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('mobile-active');
            document.body.classList.toggle('menu-open');
        });
    }

    // Smooth Scrolling for Navigation Links
    const navLinkElements = document.querySelectorAll('.nav-links a, .contact-btn[href^="#"]');
    navLinkElements.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href;
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('mobile-active');
                    document.body.classList.remove('menu-open');
                }
            }
        });
    });

    // Advanced Header Effects on Scroll
    const header = document.querySelector('header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide/show header on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });

    // Advanced Scroll Animations with Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special animations for different elements
                if (entry.target.classList.contains('service-card')) {
                    animateServiceCards(entry.target);
                } else if (entry.target.classList.contains('review-card')) {
                    animateReviewCards(entry.target);
                } else if (entry.target.classList.contains('stat')) {
                    animateCounters(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.service-card, .review-card, .about-text, .experience-text, .stat, .detail-item, .contact-card');
    animatedElements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });

    // Service Cards Advanced Hover Effects
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) rotateY(5deg)';
            this.style.boxShadow = '0 20px 40px rgba(106, 27, 154, 0.2)';
            
            // Animate service features
            const features = this.querySelectorAll('.service-features span');
            features.forEach((feature, i) => {
                setTimeout(() => {
                    feature.style.transform = 'translateX(10px)';
                    feature.style.color = '#6a1b9a';
                }, i * 100);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateY(0deg)';
            this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
            
            const features = this.querySelectorAll('.service-features span');
            features.forEach(feature => {
                feature.style.transform = 'translateX(0)';
                feature.style.color = '#00838f';
            });
        });
    });

    // Review Cards Staggered Animation
    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        
        // Star animation on hover
        card.addEventListener('mouseenter', function() {
            const stars = this.querySelector('.stars');
            if (stars) {
                stars.style.animation = 'starPulse 0.5s ease-in-out';
            }
        });
    });

    // Counter Animation for Stats
    function animateCounters(statElement) {
        const numberElement = statElement.querySelector('h4');
        if (numberElement) {
            const finalNumber = numberElement.textContent.replace(/[^\d]/g, '');
            const isPercentage = numberElement.textContent.includes('%');
            const isStar = numberElement.textContent.includes('★');
            
            if (finalNumber && !isStar) {
                let currentNumber = 0;
                const increment = Math.ceil(finalNumber / 50);
                const timer = setInterval(() => {
                    currentNumber += increment;
                    if (currentNumber >= finalNumber) {
                        currentNumber = finalNumber;
                        clearInterval(timer);
                    }
                    numberElement.textContent = currentNumber + (isPercentage ? '%' : '+');
                }, 30);
            }
        }
    }

    // Geometric Pattern Animation
    const geometricPattern = document.querySelector('.geometric-pattern');
    if (geometricPattern) {
        let mouseX = 0;
        let mouseY = 0;
        
        document.addEventListener('mousemove', function(e) {
            mouseX = (e.clientX / window.innerWidth) * 100;
            mouseY = (e.clientY / window.innerHeight) * 100;
            
            geometricPattern.style.background = `
                radial-gradient(circle at ${mouseX * 0.3 + 20}% ${mouseY * 0.3 + 20}%, rgba(225, 190, 231, 0.15) 0%, transparent 50%),
                radial-gradient(circle at ${80 - mouseX * 0.3}% ${80 - mouseY * 0.3}%, rgba(0, 131, 143, 0.15) 0%, transparent 50%),
                radial-gradient(circle at ${mouseX * 0.5 + 40}% ${mouseY * 0.5 + 60}%, rgba(106, 27, 154, 0.1) 0%, transparent 50%)
            `;
        });
    }

    // Advanced Button Effects
    const buttons = document.querySelectorAll('.btn, .contact-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Modern ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.height, rect.width) * 2;
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('modern-ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 800);
        });
        
        // Magnetic hover effect
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0)';
        });
    });

    // Image Placeholder Advanced Effects
    const imagePlaceholders = document.querySelectorAll('.image-placeholder');
    imagePlaceholders.forEach(placeholder => {
        placeholder.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.08) rotateY(10deg)';
            this.style.boxShadow = '0 25px 50px rgba(106, 27, 154, 0.3)';
        });
        
        placeholder.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotateY(0deg)';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.2)';
        });
    });

    // Loading Animation for Map
    const mapContainer = document.querySelector('.map-container iframe');
    if (mapContainer) {
        mapContainer.style.opacity = '0';
        mapContainer.style.transform = 'scale(0.9)';
        
        mapContainer.addEventListener('load', function() {
            this.style.transition = 'all 0.8s ease';
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
        });
    }

    // Parallax Effects
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        const visualElement = document.querySelector('.visual-element');
        
        // Hero parallax
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
        
        // Visual element parallax
        if (visualElement) {
            const rect = visualElement.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const progress = 1 - (rect.top / window.innerHeight);
                visualElement.style.transform = `translateY(${progress * -30}px)`;
            }
        }
    });

    // Detail Items Slide Animation
    const detailItems = document.querySelectorAll('.detail-item');
    detailItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
        
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(15px) scale(1.02)';
            this.style.backgroundColor = '#f0f0f0';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.backgroundColor = '#fafafa';
        });
    });

    // Contact Cards Interactive Effects
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.3}s`;
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.03)';
            this.style.boxShadow = '0 25px 50px rgba(106, 27, 154, 0.2)';
            
            const icon = this.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
            
            const icon = this.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // Navigation Link Active State
    const sections = document.querySelectorAll('section[id]');
    const navLinksArray = Array.from(document.querySelectorAll('.nav-links a'));
    
    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPos = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinksArray.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Performance optimization for animations
    let ticking = false;
    
    function updateAnimations() {
        // Update any continuous animations here
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    }

    // Typing animation for hero tagline
    const heroTagline = document.querySelector('.hero-tagline');
    if (heroTagline) {
        const originalText = heroTagline.textContent;
        heroTagline.textContent = '';
        
        setTimeout(() => {
            let i = 0;
            const typeWriter = setInterval(() => {
                heroTagline.textContent += originalText.charAt(i);
                i++;
                if (i > originalText.length) {
                    clearInterval(typeWriter);
                }
            }, 100);
        }, 1500);
    }

});

// Helper function for service card animation
function animateServiceCards(card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px) scale(0.9)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.8s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
    }, 100);
}

// Helper function for review card animation
function animateReviewCards(card) {
    card.style.opacity = '0';
    card.style.transform = 'translateX(-30px) rotateY(-10deg)';
    
    setTimeout(() => {
        card.style.transition = 'all 1s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateX(0) rotateY(0deg)';
    }, 200);
}

// CSS Animations and Styles added via JavaScript
const style = document.createElement('style');
style.textContent = `
    .scroll-animate {
        opacity: 0;
        transform: translateY(60px);
        transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }

    .scroll-animate.animate-in {
        opacity: 1;
        transform: translateY(0);
    }

    .modern-ripple {
        position: absolute;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 70%, transparent 100%);
        pointer-events: none;
        transform: scale(0);
        animation: modern-ripple-animation 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }

    @keyframes modern-ripple-animation {
        to {
            transform: scale(1);
            opacity: 0;
        }
    }

    @keyframes starPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }

    .nav-links a.active {
        color: var(--accent-color) !important;
    }

    .nav-links a.active::after {
        width: 100%;
    }

    .nav-links.mobile-active {
        display: flex !important;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100vh;
        background: rgba(26, 26, 26, 0.98);
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 3rem;
        backdrop-filter: blur(20px);
        z-index: 999;
    }

    .nav-links.mobile-active a {
        font-size: 1.5rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 2px;
        padding: 1rem 2rem;
        border: 2px solid transparent;
        border-radius: 10px;
        transition: all 0.3s ease;
    }

    .nav-links.mobile-active a:hover {
        border-color: var(--primary-color);
        background: rgba(106, 27, 154, 0.1);
    }

    .hamburger.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-8px, 6px);
        background: var(--accent-color);
    }

    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }

    .hamburger.active span:nth-child(3) {
        transform: rotate(45deg) translate(-8px, -6px);
        background: var(--accent-color);
    }

    .menu-open {
        overflow: hidden;
    }

    .service-features span {
        transition: all 0.3s ease;
    }

    .contact-icon {
        transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }

    /* Enhanced mobile responsiveness */
    @media (max-width: 768px) {
        .nav-links {
            display: none;
        }
        
        .hamburger {
            z-index: 1001;
        }
    }

    /* Smooth loading states */
    .image-placeholder,
    .visual-element {
        transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }

    /* Enhanced button effects */
    .btn, .contact-btn {
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
`;

document.head.appendChild(style);

// Performance optimization and loading states
window.addEventListener('load', function() {
    // Remove loading states
    document.body.classList.add('loaded');
    
    // Initialize intersection observer for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Welcome message
    console.log('✨ Welcome to HTX Cuts - Modern Barbershop Experience! ✨');
});