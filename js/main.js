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
    init3DTiltAndSpotlight();
    initScrollReveal();
    initMagneticButtons();
    initCodeCopyButtons();
    initCustomCursor();
    initAudioControls();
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

/* ==========================================================================
   9. 3D TILT & MOUSE SPOTLIGHT ENGINE
   ========================================================================== */
function init3DTiltAndSpotlight() {
    // Only run high-fidelity 3D tilt on devices with hover capability
    if (window.matchMedia('(hover: none)').matches) return;

    const cards = document.querySelectorAll('.store-card, .bento-card, .service-card, .stat-card, .workbench-card, .contact-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Set spotlight CSS variables
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            // Calculate subtle tilt angle (max 6 degrees)
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });
}

/* ==========================================================================
   10. SCROLL REVEAL & STAGGER OBSERVER
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.section-header, .bento-card, .store-card, .service-card, .timeline-item, .workbench-card, .contact-card, .skill-tag, .stat-card'
    );

    revealElements.forEach((el, index) => {
        el.classList.add('reveal-on-scroll');
        // Add subtle staggered delays for grids
        const delayClass = `reveal-delay-${(index % 4) + 1}`;
        el.classList.add(delayClass);
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   11. MAGNETIC BUTTONS PHYSICS
   ========================================================================== */
function initMagneticButtons() {
    if (window.matchMedia('(hover: none)').matches) return;

    const magneticTargets = document.querySelectorAll('.btn-hero-primary, .sidebar-wa-btn, .sidebar-resume-btn, .social-orb, .portfolio-filter-btn');

    magneticTargets.forEach(btn => {
        btn.classList.add('magnetic-item');

        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);

            btn.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });
}

/* ==========================================================================
   12. CODE WORKBENCH ONE-CLICK COPY
   ========================================================================== */
function initCodeCopyButtons() {
    const workbenchCards = document.querySelectorAll('.workbench-tab-content');

    workbenchCards.forEach(tab => {
        const pre = tab.querySelector('pre');
        const header = tab.querySelector('.code-header') || tab;

        if (pre && !tab.querySelector('.workbench-copy-btn')) {
            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.className = 'workbench-copy-btn';
            copyBtn.innerHTML = '<i class="fa fa-copy"></i> Copy Snippet';

            copyBtn.addEventListener('click', async () => {
                const code = pre.textContent || '';
                try {
                    await navigator.clipboard.writeText(code);
                    copyBtn.innerHTML = '<i class="fa fa-check"></i> Copied!';
                    copyBtn.classList.add('copied');
                    showToast('Snippet copied to clipboard!');
                    setTimeout(() => {
                        copyBtn.innerHTML = '<i class="fa fa-copy"></i> Copy Snippet';
                        copyBtn.classList.remove('copied');
                    }, 2200);
                } catch (err) {
                    showToast('Press Ctrl+C to copy snippet');
                }
            });

            if (header.querySelector('.code-title')) {
                header.appendChild(copyBtn);
            } else {
                tab.insertBefore(copyBtn, pre);
            }
        }
    });
}

/* ==========================================================================
   13. COSMIC CURSOR GLOW FOLLOWER (DESKTOP)
   ========================================================================== */
function initCustomCursor() {
    if (window.matchMedia('(hover: none)').matches) return;

    let cursorGlow = document.querySelector('.cosmic-cursor-glow');
    if (!cursorGlow) {
        cursorGlow = document.createElement('div');
        cursorGlow.className = 'cosmic-cursor-glow';
        document.body.appendChild(cursorGlow);
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function renderCursor() {
        // Smooth lerp follow
        currentX += (mouseX - currentX) * 0.18;
        currentY += (mouseY - currentY) * 0.18;

        cursorGlow.style.left = `${currentX}px`;
        cursorGlow.style.top = `${currentY}px`;

        requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    // Enlarge cursor over interactive targets
    const interactives = document.querySelectorAll('a, button, input, .store-card, .bento-card, .service-card');
    interactives.forEach(item => {
        item.addEventListener('mouseenter', () => cursorGlow.classList.add('hovered'));
        item.addEventListener('mouseleave', () => cursorGlow.classList.remove('hovered'));
    });
}

/* ==========================================================================
   14. AUDIO ENGINE INTEGRATION
   ========================================================================== */
function initAudioControls() {
    const audioBtn = document.getElementById('audio-toggle-btn');
    const audioIcon = document.getElementById('audio-icon');
    const audioText = document.getElementById('audio-text');

    if (audioBtn && window.cosmicAudio) {
        audioBtn.addEventListener('click', () => {
            const isPlaying = window.cosmicAudio.toggle();
            if (isPlaying) {
                audioBtn.classList.add('active');
                if (audioIcon) audioIcon.className = 'fa fa-volume-up';
                if (audioText) audioText.textContent = 'Cosmic Audio: On';
                showToast('Cosmic space ambience & SFX active');
            } else {
                audioBtn.classList.remove('active');
                if (audioIcon) audioIcon.className = 'fa fa-volume-mute';
                if (audioText) audioText.textContent = 'Cosmic Audio: Off';
                showToast('Cosmic audio muted');
            }
        });
    }

    // Attach gentle sound effects to key actions
    const clickables = document.querySelectorAll('.sidebar-nav-link, .portfolio-filter-btn, .timeline-tab-btn, .workbench-tab-btn');
    clickables.forEach(btn => {
        btn.addEventListener('click', () => {
            if (window.cosmicAudio && window.cosmicAudio.isEnabled) {
                window.cosmicAudio.playClick();
            }
        });
    });
}


