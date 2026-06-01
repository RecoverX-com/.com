// crypto.js

// ===== THEME TOGGLE =====
(function() {
    // Default is light mode. Load saved preference if any.
    const saved = localStorage.getItem('recoverx-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
})();

function initThemeToggle() {
    const toggleBtn = document.getElementById('themeToggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('recoverx-theme', next);
    });
}

// ===== MOBILE MENU WITH BLUR OVERLAY =====

function createMenuOverlay() {
    const existingOverlay = document.getElementById('menuOverlay');
    if (existingOverlay) return existingOverlay;

    const overlay = document.createElement('div');
    overlay.id = 'menuOverlay';
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);
    return overlay;
}

function initMobileMenu() {
    createMenuOverlay();

    const menuIcon = document.getElementById('menuIconBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuOverlay = document.getElementById('menuOverlay');

    if (!menuIcon || !mobileMenu) return;

    function openMenu() {
        mobileMenu.classList.add('active');
        if (menuOverlay) menuOverlay.classList.add('active');
        document.body.classList.add('menu-open');
    }

    function closeMenu() {
        mobileMenu.classList.remove('active');
        if (menuOverlay) menuOverlay.classList.remove('active');
        document.body.classList.remove('menu-open');
    }

    menuIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        if (mobileMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close when a link inside mobile menu is clicked
    const mobileMenuLinks = mobileMenu.querySelectorAll('.mobile-menu-links a, .mobile-menu-btn');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close when clicking overlay
    if (menuOverlay) {
        menuOverlay.addEventListener('click', closeMenu);
    }

    // Close when clicking outside header/menu
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header') && !e.target.closest('.mobile-menu')) {
            if (mobileMenu.classList.contains('active')) {
                closeMenu();
            }
        }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const animateElements = document.querySelectorAll(
        '.stat-card, .warning-card, .process-card, .scams-operate-content, .variants-content, .scam-type-card, .cta-section, .faq-item'
    );

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => observer.observe(el));
}

// ===== FAQ =====
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach((item) => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');

        if (!question || !answer) return;

        // Initialize closed state
        answer.style.maxHeight = '0px';
        answer.style.paddingTop = '0px';
        answer.style.paddingBottom = '0px';
        answer.style.opacity = '0';

        question.addEventListener('click', function(e) {
            e.preventDefault();

            const isActive = item.classList.contains('active');

            // Close all others
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherIcon = otherItem.querySelector('.faq-icon');
                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = '0px';
                        otherAnswer.style.paddingTop = '0px';
                        otherAnswer.style.paddingBottom = '0px';
                        otherAnswer.style.opacity = '0';
                    }
                    if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                }
            });

            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = '0px';
                answer.style.paddingTop = '0px';
                answer.style.paddingBottom = '0px';
                answer.style.opacity = '0';
                if (icon) icon.style.transform = 'rotate(0deg)';
            } else {
                item.classList.add('active');
                const scrollHeight = answer.scrollHeight;
                answer.style.maxHeight = scrollHeight + 'px';
                answer.style.paddingTop = '20px';
                answer.style.paddingBottom = '20px';
                answer.style.opacity = '1';
                if (icon) icon.style.transform = 'rotate(180deg)';
                item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });

        question.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                question.click();
            }
        });

        question.setAttribute('tabindex', '0');
        question.setAttribute('role', 'button');
        question.setAttribute('aria-expanded', 'false');
    });
}

// ===== SCROLL TO TOP =====
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    if (!scrollBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 400) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== PARALLAX =====
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.section-header');
        if (parallax) {
            parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileMenu();
    initScrollAnimations();
    initFAQ();
    initScrollToTop();
    initParallax();

    console.log('Crypto page interactions initialized');
});