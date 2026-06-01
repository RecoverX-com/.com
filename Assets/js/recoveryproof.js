// ============================================
// THEME TOGGLE (Dark / Light Mode)
// ============================================

const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const htmlEl = document.documentElement;

// Load saved theme or default to light
const savedTheme = localStorage.getItem('recoverx-theme') || 'light';
applyTheme(savedTheme);

function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
    localStorage.setItem('recoverx-theme', theme);
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    });
}

// ============================================
// MOBILE MENU TOGGLE
// ============================================

const menuIcon = document.getElementById('menuIcon');
const mobileMenu = document.getElementById('mobileMenu');

if (menuIcon) {
    menuIcon.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
const mobileMenuLinks = document.querySelectorAll('.mobile-menu-links a, .mobile-menu-btn');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header')) {
        mobileMenu.classList.remove('active');
    }
});

// ============================================
// SCROLL TO TOP FUNCTIONALITY
// ============================================

const scrollBtn = document.getElementById('scrollToTop');
if (scrollBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// SCROLL REVEAL ANIMATION LOGIC
// ============================================

const revealElements = document.querySelectorAll('.scroll-reveal');

if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
}

// ============================================
// UNIVERSAL LINK LOADER LOGIC
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const allLinks = document.querySelectorAll('a');

    allLinks.forEach(link => {
        const href = link.getAttribute('href');

        if (href &&
            !href.startsWith('#') &&
            !href.startsWith('mailto:') &&
            !href.startsWith('tel:') &&
            !href.startsWith('javascript:')) {

            link.addEventListener('click', (e) => {
                e.preventDefault();
                showImageLoader(href, 2000);
            });
        }
    });
});

// ============================================
// IMAGE LOADER FUNCTIONALITY
// ============================================

function showImageLoader(destinationUrl, duration = 2000) {
    const loader = document.getElementById('imageLoader');

    if (!loader) {
        window.location.href = destinationUrl;
        return;
    }

    loader.classList.add('active');
    loader.classList.remove('closing');

    setTimeout(() => {
        loader.classList.add('closing');
        setTimeout(() => {
            window.location.href = destinationUrl;
        }, 500);
    }, duration);
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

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

if ('scrollBehavior' in document.documentElement.style) {
    document.documentElement.style.scrollBehavior = 'smooth';
}

// ============================================
// LAZY LOADING FOR IMAGES
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('.proof-image').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('RecoveryX page loaded successfully!');