// ===== MOBILE MENU WITH BLUR OVERLAY =====

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM Content Loaded - Initializing Scripts");

    // --- THEME TOGGLE ---
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const html = document.documentElement;

    // Default is always light mode; only use saved theme if it exists
    const savedTheme = localStorage.getItem("theme") || "light";
    html.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);

    function updateThemeIcon(theme) {
        if (theme === "dark") {
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
        } else {
            themeIcon.classList.remove("fa-sun");
            themeIcon.classList.add("fa-moon");
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const current = html.getAttribute("data-theme");
            const next = current === "dark" ? "light" : "dark";
            html.setAttribute("data-theme", next);
            localStorage.setItem("theme", next);
            updateThemeIcon(next);
        });
    }

    // --- CREATE MENU OVERLAY ---
    function createMenuOverlay() {
        const existingOverlay = document.getElementById('menuOverlay');
        if (existingOverlay) return existingOverlay;
        const overlay = document.createElement('div');
        overlay.id = 'menuOverlay';
        overlay.className = 'menu-overlay';
        document.body.appendChild(overlay);
        return overlay;
    }

    const menuOverlay = createMenuOverlay();

    // --- MOBILE MENU LOGIC ---
    // Support both old .menu-icon selector and new #menuIconBtn
    const menuIcon = document.getElementById("menuIconBtn") || document.querySelector(".menu-icon");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuIcon && mobileMenu) {
        menuIcon.addEventListener("click", (e) => {
            e.stopPropagation();
            mobileMenu.classList.toggle("active");
            menuOverlay.classList.toggle("active");
            document.body.classList.toggle("menu-open");
        });

        const mobileLinks = mobileMenu.querySelectorAll("a, .mobile-menu-btn");
        mobileLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
                menuOverlay.classList.remove("active");
                document.body.classList.remove("menu-open");
            });
        });

        if (menuOverlay) {
            menuOverlay.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
                menuOverlay.classList.remove("active");
                document.body.classList.remove("menu-open");
            });
        }

        document.addEventListener("click", (e) => {
            if (mobileMenu.classList.contains("active") &&
                !mobileMenu.contains(e.target) &&
                !menuIcon.contains(e.target)) {
                mobileMenu.classList.remove("active");
                menuOverlay.classList.remove("active");
                document.body.classList.remove("menu-open");
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && mobileMenu.classList.contains("active")) {
                mobileMenu.classList.remove("active");
                menuOverlay.classList.remove("active");
                document.body.classList.remove("menu-open");
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                mobileMenu.classList.remove("active");
                menuOverlay.classList.remove("active");
                document.body.classList.remove("menu-open");
            }
        });
    }

    // --- SCROLL REVEAL ANIMATIONS ---
    const revealElements = document.querySelectorAll(
        ".stat-card, .warning-card, .process-card, .scams-operate-content, .variants-content, .scroll-reveal"
    );

    if (revealElements.length > 0) {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    if (entry.target.classList.contains("stat-card") ||
                        entry.target.classList.contains("warning-card") ||
                        entry.target.classList.contains("process-card")) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";
                    } else {
                        entry.target.classList.add("active");
                    }
                    revealObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => {
            if (el.classList.contains("stat-card") ||
                el.classList.contains("warning-card") ||
                el.classList.contains("process-card")) {
                el.style.opacity = "0";
                el.style.transform = "translateY(30px)";
                el.style.transition = "all 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)";
            }
            revealObserver.observe(el);
        });
    }

    // --- FAQ ACCORDION LOGIC ---
    const faqItems = document.querySelectorAll(".faq-item");
    if (faqItems.length > 0) {
        faqItems.forEach((item, index) => {
            const question = item.querySelector(".faq-question");
            const answer = item.querySelector(".faq-answer");

            if (!question || !answer) return;

            answer.style.maxHeight = "0px";
            answer.style.overflow = "hidden";
            answer.style.transition = "max-height 0.4s cubic-bezier(0.4,0,0.2,1), padding 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease";
            answer.style.opacity = "0";
            answer.style.padding = "0px 24px 0px 24px";

            question.style.cursor = "pointer";
            question.style.userSelect = "none";
            question.setAttribute("tabindex", "0");
            question.setAttribute("role", "button");
            question.setAttribute("aria-expanded", "false");

            const toggleFAQ = () => {
                const isCurrentlyActive = item.classList.contains("active");

                faqItems.forEach((otherItem) => {
                    if (otherItem !== item && otherItem.classList.contains("active")) {
                        otherItem.classList.remove("active");
                        const otherAnswer = otherItem.querySelector(".faq-answer");
                        const otherIcon = otherItem.querySelector(".faq-icon");
                        if (otherAnswer) {
                            otherAnswer.style.maxHeight = "0px";
                            otherAnswer.style.opacity = "0";
                            otherAnswer.style.padding = "0px 24px 0px 24px";
                        }
                        if (otherIcon) otherIcon.style.transform = "rotate(0deg)";
                        otherItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
                    }
                });

                if (isCurrentlyActive) {
                    item.classList.remove("active");
                    answer.style.maxHeight = "0px";
                    answer.style.opacity = "0";
                    answer.style.padding = "0px 24px 0px 24px";
                    question.setAttribute("aria-expanded", "false");
                    const icon = item.querySelector(".faq-icon");
                    if (icon) icon.style.transform = "rotate(0deg)";
                } else {
                    item.classList.add("active");
                    answer.style.maxHeight = "none";
                    const scrollHeight = answer.scrollHeight;
                    answer.style.maxHeight = (scrollHeight + 20) + "px";
                    answer.style.opacity = "1";
                    answer.style.padding = "20px 24px 24px 24px";
                    question.setAttribute("aria-expanded", "true");
                    const icon = item.querySelector(".faq-icon");
                    if (icon) icon.style.transform = "rotate(180deg)";
                }
            };

            question.addEventListener("click", toggleFAQ);
            question.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleFAQ();
                }
            });
        });
    }

    // --- SCROLL TO TOP LOGIC ---
    const scrollBtn = document.getElementById("scrollToTop");
    if (scrollBtn) {
        window.addEventListener("scroll", () => {
            if (window.pageYOffset > 300) {
                scrollBtn.classList.add("visible");
            } else {
                scrollBtn.classList.remove("visible");
            }
        });

        scrollBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});
