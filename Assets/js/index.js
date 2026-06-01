// ============================================
// THEME TOGGLE (DARK / LIGHT MODE)
// Default: light mode
// ============================================

const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

// Load saved preference, default to 'light'
const savedTheme = localStorage.getItem('recoverx-theme') || 'light';
htmlEl.setAttribute('data-theme', savedTheme);

function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('recoverx-theme', theme);
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const current = htmlEl.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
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
        document.body.classList.toggle('menu-open');
    });
}

// Close mobile menu when a link is clicked
const mobileMenuLinks = document.querySelectorAll('.mobile-menu-links a, .mobile-menu-btn');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header')) {
        mobileMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
});


// ============================================
// ACCORDION
// ============================================

function toggleAccordion(element) {
    const item = element.closest('.accordion-item');
    const isActive = item.classList.contains('active');

    const allItems = item.parentElement.querySelectorAll('.accordion-item');
    allItems.forEach(i => i.classList.remove('active'));

    if (!isActive) {
        item.classList.add('active');
    }
}


// ============================================
// TESTIMONIALS DATA
// ============================================

const testimonials = [
    {
        name: "Emir Demir",
        title: "Outstanding Service from RecoverX",
        content: "I found RecoverX while searching online for help after falling victim to a crypto scam. From my very first conversation with their team, they were professional, responsive, and incredibly reassuring throughout the entire process. They took the time to explain every step clearly and handled my case with genuine care and attention.",
        rating: 4,
        role: "Turkish Verified Client"
    },
    {
        name: "Isabella Moreno",
        title: "Professional, Transparent, and Truly Supportive",
        content: "After losing a substantial amount to a forex scam, I was extremely cautious about trusting any recovery service. Thankfully, RecoverX completely changed my perspective. From the very beginning, their team was professional, transparent, and highly responsive. They explained every step of the recovery process clearly and provided consistent weekly updates, which gave me real peace of mind throughout the process.",
        rating: 4,
        role: "Spanish Business Owner"
    },
    {
        name: "Ethan Walker",
        title: "Highly Recommended",
        content: "RecoverX exceeded every expectation I had. Their team handled my case with a level of professionalism and transparency that immediately gave me confidence. What stood out the most was their deep understanding of blockchain tracing and digital asset recovery — they explained every step clearly and kept me informed throughout the entire process.",
        rating: 5,
        role: "Australian Tech Consultant"
    },
    {
        name: "Lukas Schneider",
        title: "Peace of Mind Restored",
        content: "After falling victim to a phishing attack, I felt completely overwhelmed and unsure if I would ever recover my lost funds. RecoverX handled everything with professionalism, transparency, and urgency from day one. Their team kept me updated throughout the process, offered practical security guidance, and made me feel supported the entire time. What impressed me most was their dedication not only to recovery, but also to helping clients regain confidence and peace of mind. I'm genuinely grateful for the experience and highly recommend RecoverX to anyone facing a similar situation.",
        rating: 5,
        role: "German Retired Teacher"
    },
    {
        name: "Andreea Ionescu",
        title: "Great Job to Date",
        content: "RecoverX handled my case with professionalism and clear communication from start to finish. After losing funds through a cryptocurrency investment scam, their team guided me through the recovery process step by step and kept me updated throughout. Within a few weeks of submitting the necessary information, I was able to recover part of my lost funds. Their responsiveness and dedication gave me confidence during a very stressful situation. I truly appreciate the support and would recommend RecoverX to anyone seeking assistance with digital asset recovery.",
        rating: 4,
        role: "Romanian Investor"
    },
    {
        name: "Aiko Tanaka",
        title: "Fast and Effective",
        content: "RecoverX exceeded my expectations from start to finish. I honestly thought recovering funds from an offshore broker would be impossible, but their team handled everything professionally and efficiently. The entire process was much faster than I expected, and they kept me informed every step of the way with clear and consistent communication. Their expertise, transparency, and dedication gave me confidence throughout the case. I'm truly grateful for the outcome and would highly recommend RecoverX to anyone seeking reliable recovery assistance.",
        rating: 5,
        role: "Japanese Marketing Director"
    },
    {
        name: "Ethan Mitchell",
        title: "Trustworthy Service",
        content: "After months of frustration and dead ends, I finally found a team that genuinely cares about helping people recover their lost funds. RecoverX was professional, transparent, and supportive throughout the entire process. They explained every step clearly, never pressured me with unrealistic promises, and kept me updated from start to finish. What impressed me most was their honesty and dedication — something that's rare in this industry. Thanks to RecoverX, I was able to recover a significant portion of my funds, and I finally have peace of mind again. I highly recommend them to anyone looking for a trustworthy recovery service.",
        rating: 5,
        role: "Canada Software Engineer"
    },
    {
        name: "Oliver Bennett",
        title: "Exceptional Support",
        content: "RecoverX exceeded every expectation I had. From the very first consultation, their team handled my case with professionalism, transparency, and genuine care. They kept me informed at every stage, answered all my questions promptly, and made a complicated recovery process feel straightforward and manageable. What impressed me most was their dedication and attention to detail — they truly fought to achieve the best possible outcome for me. I highly recommend RecoverX to anyone seeking a trustworthy and results-driven recovery service.",
        rating: 5,
        role: "United Kingdom Freelancer"
    },
    {
        name: "Emily Carter",
        title: "Reliable and Honest",
        content: "RecoverX handled my case with professionalism from day one. They were transparent about the entire recovery process, kept me updated regularly, and never made unrealistic promises. What stood out most was their honesty, dedication, and attention to detail. The team worked tirelessly to help recover my funds, and I truly appreciated the clear communication and zero hidden charges throughout the process. If you're looking for a trustworthy and reliable recovery service, I highly recommend RecoverX.",
        rating: 4,
        role: "United States Accountant"
    }
];

function createTestimonialCard(testimonial, index) {
    const initials = testimonial.name.split(' ').map(n => n[0]).join('');
    return `
        <div class="testimonial-card" style="animation-delay: ${index * 0.1}s">
            <div class="stars">
                ${Array(5).fill(0).map((_, i) => `
                    <span class="star">${i < testimonial.rating ? '★' : '☆'}</span>
                `).join('')}
            </div>
            <h3 class="testimonial-title">${testimonial.title}</h3>
            <p class="testimonial-content">${testimonial.content}</p>
            <div class="user-info">
                <div class="avatar">${initials}</div>
                <div class="user-details">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.role}</p>
                </div>
            </div>
        </div>
    `;
}


// ============================================
// DOM CONTENT LOADED
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // Inject Testimonials
    const grid = document.getElementById('testimonialsGrid');
    if (grid) {
        grid.innerHTML = testimonials.map((t, i) => createTestimonialCard(t, i)).join('');
        setTimeout(() => {
            grid.classList.add('visible');
        }, 100);
    }

    // Scroll to Top Functionality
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

    // Scroll Reveal Animation Logic
    const revealElements = document.querySelectorAll('.scroll-reveal');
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

    revealElements.forEach(el => revealObserver.observe(el));

    // Universal Link Loader Logic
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
