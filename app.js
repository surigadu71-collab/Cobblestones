// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
const navbar = document.querySelector('.navbar');
const fadeElements = document.querySelectorAll('.fade-in');
const productFilters = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const contactForm = document.getElementById('contactForm');
const statNumbers = document.querySelectorAll('.stat-number');

// Mobile Navigation Toggle
function toggleMobileNav() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Close mobile nav when clicking on a link
function closeMobileNav() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Smooth Scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80; // Account for navbar height
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        closeMobileNav();
    }
}

// Update active navigation link
function updateActiveNavLink() {
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`a[href="#${sectionId}"]`);
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

// Sticky Navbar
function handleStickyNavbar() {
    if (window.scrollY > 50) {
        navbar.style.background = `rgba(${getComputedStyle(document.documentElement).getPropertyValue('--color-slate-900-rgb')}, 0.98)`;
        navbar.style.backdropFilter = 'blur(15px)';
    } else {
        navbar.style.background = `rgba(${getComputedStyle(document.documentElement).getPropertyValue('--color-slate-900-rgb')}, 0.95)`;
        navbar.style.backdropFilter = 'blur(10px)';
    }
}

// Fade-in Animation on Scroll
function handleFadeInAnimations() {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

// Animated Counters
function animateCounters() {
    statNumbers.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const current = parseInt(counter.textContent);
        const increment = target / 100;
        
        if (current < target) {
            counter.textContent = Math.ceil(current + increment);
            setTimeout(() => animateCounters(), 20);
        } else {
            counter.textContent = target + (target === 1928 ? '+' : target === 50 ? '+' : target === 200 ? '+' : '');
        }
    });
}

// Start counter animation when stats section is visible
function checkStatsVisibility() {
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0 && !statsSection.classList.contains('animated')) {
            statsSection.classList.add('animated');
            // Reset counters before animating
            statNumbers.forEach(counter => {
                counter.textContent = '0';
            });
            animateCounters();
        }
    }
}

// Product Filtering
function initProductFiltering() {
    productFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            // Remove active class from all filters
            productFilters.forEach(f => f.classList.remove('active'));
            // Add active class to clicked filter
            filter.classList.add('active');
            
            const filterValue = filter.getAttribute('data-filter');
            
            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Gallery Lightbox
function initGalleryLightbox() {
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imageSrc = item.getAttribute('data-image');
            const imageAlt = item.querySelector('img').getAttribute('alt');
            
            lightboxImage.src = imageSrc;
            lightboxImage.alt = imageAlt;
            lightbox.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    });
}

// Close Lightbox
function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Contact Form Validation and Handling
function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const productInterest = document.getElementById('productInterest').value;
        const message = document.getElementById('message').value.trim();
        
        // Validation
        let isValid = true;
        let errorMessages = [];
        
        if (!name) {
            errorMessages.push('Name is required');
            isValid = false;
        }
        
        if (!email) {
            errorMessages.push('Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            errorMessages.push('Please enter a valid email address');
            isValid = false;
        }
        
        if (!message) {
            errorMessages.push('Message is required');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            showFormMessage('Thank you for your inquiry! We will contact you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // In a real application, you would send the data to a server
            console.log('Form submitted:', {
                name, email, phone, productInterest, message
            });
        } else {
            // Show error messages
            showFormMessage(errorMessages.join('<br>'), 'error');
        }
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show form messages
function showFormMessage(message, type) {
    // Remove any existing message
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('form-message');
    messageDiv.classList.add(type === 'success' ? 'status--success' : 'status--error');
    messageDiv.innerHTML = message;
    
    // Style the message
    messageDiv.style.padding = 'var(--space-12) var(--space-16)';
    messageDiv.style.borderRadius = 'var(--radius-base)';
    messageDiv.style.marginBottom = 'var(--space-16)';
    messageDiv.style.border = '1px solid';
    
    if (type === 'success') {
        messageDiv.style.backgroundColor = `rgba(var(--color-success-rgb), 0.1)`;
        messageDiv.style.borderColor = `rgba(var(--color-success-rgb), 0.3)`;
        messageDiv.style.color = 'var(--color-success)';
    } else {
        messageDiv.style.backgroundColor = `rgba(var(--color-error-rgb), 0.1)`;
        messageDiv.style.borderColor = `rgba(var(--color-error-rgb), 0.3)`;
        messageDiv.style.color = 'var(--color-error)';
    }
    
    // Insert message at top of form
    contactForm.insertBefore(messageDiv, contactForm.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        if (messageDiv && messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Parallax Effect for Hero Section
function initParallaxEffect() {
    const heroImage = document.querySelector('.hero-image');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        if (heroImage) {
            heroImage.style.transform = `scale(1.1) translateY(${scrolled * parallaxSpeed}px)`;
        }
    });
}

// Smooth hover effects for cards
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.product-card, .service-card, .contact-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// Initialize Intersection Observer for better performance
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functions
    initProductFiltering();
    initGalleryLightbox();
    initContactForm();
    initParallaxEffect();
    initCardHoverEffects();
    initIntersectionObserver();
    
    // Mobile navigation
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileNav);
    }
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Scroll events with debouncing
    window.addEventListener('scroll', debounce(() => {
        updateActiveNavLink();
        handleStickyNavbar();
        handleFadeInAnimations();
        checkStatsVisibility();
    }, 10));
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
            closeLightbox();
        }
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            closeMobileNav();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMobileNav();
        }
    });
    
    // Initial calls
    updateActiveNavLink();
    handleStickyNavbar();
    handleFadeInAnimations();
});

// Global functions accessible from HTML
window.scrollToSection = scrollToSection;
window.closeLightbox = closeLightbox;

// Smooth page load animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero .fade-in');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('visible');
            }, index * 200);
        });
    }, 100);
});

// Add loading state styles
const loadingStyles = `
    body:not(.loaded) {
        overflow: hidden;
    }
    
    body:not(.loaded)::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--color-background);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;

// Inject loading styles
const styleSheet = document.createElement('style');
styleSheet.textContent = loadingStyles;
document.head.appendChild(styleSheet);

// Performance optimizations
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        // Preload hero image
        const heroImage = document.querySelector('.hero-image');
        if (heroImage && heroImage.src) {
            const img = new Image();
            img.src = heroImage.src;
        }
        
        // Preload gallery images
        galleryItems.forEach(item => {
            const imageSrc = item.getAttribute('data-image');
            if (imageSrc) {
                const img = new Image();
                img.src = imageSrc;
            }
        });
    });
}

// Add smooth transitions for dynamic content
const addTransitionStyles = () => {
    const transitionStyles = `
        .product-card {
            transition: opacity 0.3s ease, transform 0.3s ease, display 0.3s ease;
        }
        
        .form-message {
            animation: slideDown 0.3s ease;
        }
        
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .gallery-item {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .nav-link {
            position: relative;
            overflow: hidden;
        }
        
        .nav-link::after {
            transition: width 0.3s ease;
        }
    `;
    
    const styleElement = document.createElement('style');
    styleElement.textContent = transitionStyles;
    document.head.appendChild(styleElement);
};

// Initialize transition styles
addTransitionStyles();