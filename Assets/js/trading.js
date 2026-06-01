// ===== THEME TOGGLE =====

(function() {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('recoverx-theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
})();

function initThemeToggle() {
    const toggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;

    if (!toggleBtn || !themeIcon) return;

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('recoverx-theme', theme);
        if (theme === 'dark') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    }

    const currentTheme = html.getAttribute('data-theme') || 'light';
    applyTheme(currentTheme);

    toggleBtn.addEventListener('click', function() {
        const current = html.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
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

document.addEventListener('DOMContentLoaded', () => {
    createMenuOverlay();
    initThemeToggle();
});

const menuIcon = document.querySelector('.menu-icon');
const mobileMenu = document.getElementById('mobileMenu');
const menuOverlay = document.getElementById('menuOverlay') || createMenuOverlay();

if (menuIcon && mobileMenu) {
    menuIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileMenu.classList.toggle('active');
        menuOverlay.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
}

const mobileMenuLinks = document.querySelectorAll('.mobile-menu-links a, .mobile-menu-btn');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.classList.remove('menu-open');
    });
});

if (menuOverlay) {
    menuOverlay.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.classList.remove('menu-open');
    });
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.header') && !e.target.closest('.mobile-menu')) {
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            menuOverlay.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
});

// ===== CARD ANIMATIONS & FAQ FUNCTIONALITY =====

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing FAQ and Animations');

    const cards = document.querySelectorAll('.stat-card, .warning-card, .process-card, .scams-operate-content, .variants-content');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)';
        observer.observe(card);
    });

    // ===== FAQ ACCORDION =====
    const faqItems = document.querySelectorAll('.faq-item');
    console.log('Found ' + faqItems.length + ' FAQ items');

    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (!question || !answer) {
            console.error('FAQ item ' + index + ' missing question or answer');
            return;
        }

        answer.style.maxHeight = '0px';
        answer.style.overflow = 'hidden';
        answer.style.transition = 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), padding 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease';
        answer.style.opacity = '0';
        answer.style.padding = '0px 24px 0px 24px';

        question.style.cursor = 'pointer';
        question.style.userSelect = 'none';

        question.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            console.log('Clicked FAQ item ' + index);

            const isCurrentlyActive = item.classList.contains('active');

            faqItems.forEach((otherItem) => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = '0px';
                        otherAnswer.style.opacity = '0';
                        otherAnswer.style.padding = '0px 24px 0px 24px';
                    }
                    const otherIcon = otherItem.querySelector('.faq-icon');
                    if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                }
            });

            if (isCurrentlyActive) {
                item.classList.remove('active');
                answer.style.maxHeight = '0px';
                answer.style.opacity = '0';
                answer.style.padding = '0px 24px 0px 24px';
                const icon = item.querySelector('.faq-icon');
                if (icon) icon.style.transform = 'rotate(0deg)';
            } else {
                item.classList.add('active');
                answer.style.maxHeight = 'none';
                const scrollHeight = answer.scrollHeight;
                answer.style.maxHeight = (scrollHeight + 20) + 'px';
                answer.style.opacity = '1';
                answer.style.padding = '20px 24px 24px 24px';
                const icon = item.querySelector('.faq-icon');
                if (icon) icon.style.transform = 'rotate(180deg)';

                setTimeout(() => {
                    const newScrollHeight = answer.scrollHeight;
                    if (newScrollHeight > scrollHeight) {
                        answer.style.maxHeight = (newScrollHeight + 20) + 'px';
                    }
                }, 50);
            }
        });

        question.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                question.click();
            }
        });

        question.setAttribute('tabindex', '0');
        question.setAttribute('role', 'button');
        question.setAttribute('aria-expanded', 'false');
    });

    console.log('FAQ initialization complete');
});

// ===== SCROLL TO TOP =====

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
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== SCROLL REVEAL =====

document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});