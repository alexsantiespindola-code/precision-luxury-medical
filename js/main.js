// ARTSTHETIK - Main JavaScript
// Navigation, Language Toggle, Scroll Animations

// Mobile Menu Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Language Toggle
const langToggle = document.getElementById('langToggle');
let currentLang = 'es';

const translations = {
    es: {
        'nav-inicio': 'Inicio',
        'nav-tratamientos': 'Tratamientos',
        'nav-galeria': 'Galería',
        'nav-medicos': 'Médicos',
        'nav-contacto': 'Contacto',
    },
    en: {
        'nav-inicio': 'Home',
        'nav-tratamientos': 'Treatments',
        'nav-galeria': 'Gallery',
        'nav-medicos': 'Doctors',
        'nav-contacto': 'Contact',
    }
};

if (langToggle) {
    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'es' ? 'en' : 'es';
        langToggle.textContent = currentLang === 'es' ? 'EN' : 'ES';
        updateLanguage();
    });
}

function updateLanguage() {
    // This is a placeholder for language switching
    // In a full implementation, you would update all text content
    console.log('Language switched to:', currentLang);
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with animate-on-scroll class
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Gallery Image Zoom Effect
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Form validation (if needed in the future)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Trigger counter animation when section is visible
const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const statValues = entry.target.querySelectorAll('.stat-value');
                statValues.forEach(stat => {
                    const text = stat.textContent.replace(/[^0-9]/g, '');
                    const number = parseInt(text);
                    if (!isNaN(number)) {
                        animateCounter(stat, number);
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

// Handle WhatsApp links with proper encoding
function encodeWhatsAppMessage(message) {
    return encodeURIComponent(message);
}

// Update all WhatsApp links with proper phone number
function updateWhatsAppLinks(phoneNumber) {
    const message = 'Hola, me gustaría agendar una consulta en Artsthetik.';
    const encodedMessage = encodeWhatsAppMessage(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.href = whatsappUrl;
    });
}

// Initialize WhatsApp links (update with your actual phone number)
updateWhatsAppLinks('523221234567');

// Detect if user prefers dark mode
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.style.colorScheme = 'dark';
}

// Handle dark mode preference changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    document.documentElement.style.colorScheme = e.matches ? 'dark' : 'light';
});

// Log page load
console.log('ARTSTHETIK - Clínica de Medicina Estética');
console.log('Puerto Vallarta, México');
