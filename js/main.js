/**
 * UMANG RATHOD — MAIN APPLICATION CONTROLLER
 * Sidebar navigation, mobile drawer, typing effect, real-time store search, and interactive features.
 */

document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initPortfolioFiltersAndSearch();
    initTimelineTabs();
    initWorkbenchTabs();
    initMobileSidebar();
    initContactForm();
    initScrollAndRocket();
    initMetricsCounter();
});

/* ==========================================================================
   1. TYPING EFFECT
   ========================================================================== */
function initTypingEffect() {
    const typingElem = document.getElementById('typing-text');
    if (!typingElem) return;

    const phrases = [
        'Shopify Developer @ Shopno E-commerce',
        'Built 60+ High-Converting Shopify Stores',
        'React.js Web Developer',
        'WordPress & WooCommerce Specialist',
        'Liquid Theme & App Integration Expert',
        'BCA Graduate (VNSGU University)'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 60;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingElem.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 30;
        } else {
            typingElem.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 65;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 1800;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

/* ==========================================================================
   2. PORTFOLIO FILTERING & REALTIME SEARCH
   ========================================================================== */
function initPortfolioFiltersAndSearch() {
    const filterButtons = document.querySelectorAll('.portfolio-filter-btn');
    const searchInput = document.getElementById('project-search');
    const projectCards = document.querySelectorAll('.store-card');

    let currentFilter = 'all';
    let searchQuery = '';

    function applyFilterAndSearch() {
        projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category') || '';
            const cardKeywords = (card.getAttribute('data-keywords') || '').toLowerCase();
            const cardText = card.textContent.toLowerCase();

            const matchesCategory = (currentFilter === 'all') || (cardCategory === currentFilter);
            const matchesSearch = !searchQuery || cardKeywords.includes(searchQuery) || cardText.includes(searchQuery);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-project-filter') || 'all';
            applyFilterAndSearch();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.trim().toLowerCase();
            applyFilterAndSearch();
        });
    }
}

/* ==========================================================================
   3. TIMELINE TABS (WORK / EDU / CERTS)
   ========================================================================== */
function initTimelineTabs() {
    const tabButtons = document.querySelectorAll('.timeline-tab-btn');
    const tabContents = document.querySelectorAll('.timeline-tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-timeline-tab');
            if (!targetId) return;

            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   4. WORKBENCH CODE TABS
   ========================================================================== */
function initWorkbenchTabs() {
    const tabButtons = document.querySelectorAll('.workbench-tab-btn');
    const tabContents = document.querySelectorAll('.workbench-tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            if (!targetId) return;

            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetContent = document.getElementById(`tab-${targetId}`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   5. MOBILE SIDEBAR DRAWER & BACKDROP
   ========================================================================== */
function initMobileSidebar() {
    const toggleBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const navLinks = document.querySelectorAll('.sidebar-nav-link');

    function openSidebar() {
        if (sidebar) sidebar.classList.add('open');
        if (backdrop) backdrop.classList.add('show');
    }

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove('open');
        if (backdrop) backdrop.classList.remove('show');
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            if (sidebar && sidebar.classList.contains('open')) {
                closeSidebar();
            } else {
                openSidebar();
            }
        });
    }

    if (backdrop) {
        backdrop.addEventListener('click', closeSidebar);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 1024) {
                closeSidebar();
            }
        });
    });
}

/* ==========================================================================
   6. CONTACT FORM SUBMISSION
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('form-name')?.value || '';
        const email = document.getElementById('form-email')?.value || '';
        const subject = document.getElementById('form-subject')?.value || 'New Project Inquiry';
        const message = document.getElementById('form-message')?.value || '';

        const submitBtn = form.querySelector('.btn-submit-dev');
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Transmitting...';
            submitBtn.disabled = true;
        }

        setTimeout(() => {
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fa fa-check-circle"></i> Message Sent!';
                submitBtn.style.background = '#10b981';
            }
            showToast('Redirecting to direct WhatsApp chat with Umang...');

            const waText = encodeURIComponent(`Hi Umang, I am ${name} (${email}). Project Type: ${subject} - Message: ${message}`);
            window.open(`https://wa.me/916353626531?text=${waText}`, '_blank');

            setTimeout(() => {
                form.reset();
                if (submitBtn) {
                    submitBtn.innerHTML = '<i class="fa fa-paper-plane"></i> Send Direct Message';
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }
            }, 3000);
        }, 600);
    });
}

/* ==========================================================================
   7. SCROLL SPY & ROCKET BUTTON
   ========================================================================== */
function initScrollAndRocket() {
    const rocketBtn = document.getElementById('rocket-top-btn');
    if (rocketBtn) {
        rocketBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.sidebar-nav-link');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(sec => {
            const secHeight = sec.offsetHeight;
            const secTop = sec.offsetTop - 140;
            const secId = sec.getAttribute('id');

            if (scrollY > secTop && scrollY <= secTop + secHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${secId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/* ==========================================================================
   8. METRIC COUNTER ANIMATIONS
   ========================================================================== */
function initMetricsCounter() {
    const metricElems = document.querySelectorAll('.stat-num, .shopno-metrics-num');
    if (!('IntersectionObserver' in window)) return;

    let hasAnimated = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                metricElems.forEach(el => {
                    const text = el.textContent.trim();
                    const numMatch = text.match(/\d+/);
                    if (numMatch) {
                        const target = parseInt(numMatch[0]);
                        const suffix = text.replace(numMatch[0], '');
                        let count = 0;
                        const step = Math.ceil(target / 30);
                        const timer = setInterval(() => {
                            count += step;
                            if (count >= target) {
                                count = target;
                                el.textContent = `${count}${suffix}`;
                                clearInterval(timer);
                            } else {
                                el.textContent = `${count}${suffix}`;
                            }
                        }, 30);
                    }
                });
            }
        });
    }, { threshold: 0.2 });

    const heroSection = document.querySelector('.hero-section');
    if (heroSection) observer.observe(heroSection);
}

/* Toast Helper */
function showToast(msg) {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'dev-toast';
    toast.innerHTML = `<i class="fa fa-info-circle" style="color: var(--accent-shopify-light);"></i> ${msg}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}
