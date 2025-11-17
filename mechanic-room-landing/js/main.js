// ========================================
// MECHANIC ROOM - MAIN JAVASCRIPT
// ========================================

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    easing: 'ease-out',
    once: true,
    offset: 100
});

// ========================================
// NAVIGATION
// ========================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function setActiveNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// ========================================
// SMOOTH SCROLL
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// HERO STATS COUNTER ANIMATION
// ========================================
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const isSuffix = target > 1000;
    const suffix = isSuffix ? '+' : '%';
    const actualTarget = isSuffix ? Math.floor(target) : target;

    const timer = setInterval(() => {
        current += increment;
        if (current >= actualTarget) {
            element.textContent = actualTarget + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (isSuffix ? '+' : '%');
        }
    }, 16);
}

// Trigger counter animation when hero is in view
const heroStats = document.querySelector('.hero-stats');
let counterAnimated = false;

const observerOptions = {
    threshold: 0.5
};

const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counterAnimated) {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach((stat, index) => {
                const targets = [10, 5000, 98];
                setTimeout(() => {
                    animateCounter(stat, targets[index], 2000);
                }, index * 200);
            });
            counterAnimated = true;
        }
    });
}, observerOptions);

if (heroStats) {
    heroObserver.observe(heroStats);
}

// ========================================
// SERVICE CARDS VIDEO INTERACTION
// ========================================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    const video = card.querySelector('.service-video');

    if (video) {
        // Pause video on hover out
        card.addEventListener('mouseenter', () => {
            video.play().catch(e => console.log('Video play failed:', e));
        });

        card.addEventListener('mouseleave', () => {
            video.pause();
        });

        // Handle video loading errors gracefully
        video.addEventListener('error', () => {
            const wrapper = card.querySelector('.service-video-wrapper');
            if (wrapper) {
                wrapper.style.background = 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)';
            }
        });
    }
});

// ========================================
// CONTACT FORM
// ========================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual API call)
    try {
        // Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) });

        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Success message
        showNotification('Thank you! Your message has been sent successfully.', 'success');
        contactForm.reset();
    } catch (error) {
        // Error message
        showNotification('Oops! Something went wrong. Please try again.', 'error');
    } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
});

// ========================================
// NOTIFICATION SYSTEM
// ========================================
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${type === 'success' ? '#FFD700' : '#FF4444'};
        color: ${type === 'success' ? '#0a0a0a' : '#ffffff'};
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        font-family: 'Rajdhani', sans-serif;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: 400px;
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add notification animations to the page
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .notification-content i {
        font-size: 20px;
    }
`;
document.head.appendChild(style);

// ========================================
// SCROLL TO TOP BUTTON
// ========================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// VIDEO FALLBACK FOR HERO
// ========================================
const heroVideo = document.querySelector('.hero-video');

if (heroVideo) {
    heroVideo.addEventListener('error', () => {
        const heroVideoContainer = document.querySelector('.hero-video-container');
        if (heroVideoContainer) {
            // Create fallback gradient background
            heroVideoContainer.style.background = `
                linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%),
                repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 10px,
                    rgba(255, 215, 0, 0.03) 10px,
                    rgba(255, 215, 0, 0.03) 20px
                )
            `;
            heroVideo.style.display = 'none';
        }
    });
}

// ========================================
// LAZY LOADING FOR SERVICE VIDEOS
// ========================================
const serviceVideos = document.querySelectorAll('.service-video');

const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const video = entry.target;
            const source = video.querySelector('source');

            if (source && source.dataset.src) {
                source.src = source.dataset.src;
                video.load();
            }

            videoObserver.unobserve(video);
        }
    });
}, {
    rootMargin: '50px'
});

serviceVideos.forEach(video => {
    videoObserver.observe(video);
});

// ========================================
// PARALLAX EFFECT FOR HERO
// ========================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');

    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ========================================
// FORM VALIDATION
// ========================================
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value.trim() === '' && input.hasAttribute('required')) {
            input.style.borderColor = '#FF4444';
        } else {
            input.style.borderColor = 'rgba(255, 215, 0, 0.2)';
        }
    });

    input.addEventListener('focus', () => {
        input.style.borderColor = '#FFD700';
    });
});

// Email validation
const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value && !emailRegex.test(emailInput.value)) {
            emailInput.style.borderColor = '#FF4444';
        }
    });
}

// Phone validation
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        // Allow only numbers, spaces, +, -, and parentheses
        e.target.value = e.target.value.replace(/[^0-9+\-() ]/g, '');
    });
}

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================
// Defer non-critical animations
window.addEventListener('load', () => {
    // Add any post-load animations or functionality here
    console.log('Mechanic Room Landing Page Loaded Successfully!');
});

// Preload critical images
const criticalImages = [
    'assets/images/workshop.jpg',
    'assets/images/team-1.jpg',
    'assets/images/team-2.jpg',
    'assets/images/team-3.jpg',
    'assets/images/team-4.jpg'
];

criticalImages.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
});

// ========================================
// ACCESSIBILITY ENHANCEMENTS
// ========================================
// Add keyboard navigation for service cards
serviceCards.forEach(card => {
    card.setAttribute('tabindex', '0');

    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            const link = card.querySelector('.service-link');
            if (link) {
                link.click();
            }
        }
    });
});

// Focus management for mobile menu
hamburger.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
        // Focus first menu item when menu opens
        setTimeout(() => {
            const firstLink = navMenu.querySelector('.nav-link');
            if (firstLink) {
                firstLink.focus();
            }
        }, 100);
    }
});

// Trap focus in mobile menu when open
navMenu.addEventListener('keydown', (e) => {
    if (!navMenu.classList.contains('active')) return;

    const focusableElements = navMenu.querySelectorAll('a, button');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }

    if (e.key === 'Escape') {
        hamburger.click();
        hamburger.focus();
    }
});

// ========================================
// UTILITIES
// ========================================
// Throttle function for scroll events
function throttle(func, delay) {
    let lastCall = 0;
    return function (...args) {
        const now = new Date().getTime();
        if (now - lastCall < delay) {
            return;
        }
        lastCall = now;
        return func(...args);
    };
}

// Apply throttle to scroll events
const throttledScroll = throttle(() => {
    setActiveNavLink();
}, 100);

window.addEventListener('scroll', throttledScroll);

// ========================================
// EASTER EGG - Console Message
// ========================================
console.log('%c🔧 MECHANIC ROOM 🔧', 'color: #FFD700; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%cLooking under the hood? We like your style!', 'color: #ffffff; font-size: 14px;');
console.log('%cInterested in working with us? Contact: careers@mechanicroom.com', 'color: #FFD700; font-size: 12px;');
