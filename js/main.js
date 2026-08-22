/**
 * COSMOS MAIN APPLICATION CONTROLLER
 * Author: Umang Rathod
 */

document.addEventListener('DOMContentLoaded', () => {
    initClock();
    initTypingEffect();
    initNavigation();
    initThemeSwitcher();
    initSoundAndWarp();
    initTimelineTabs();
    initSkillFilters();
    initProjectFilters();
    initPlanetExplorer();
    initModals();
    initContactForm();
    initCounters();
});

/* ==========================================================================
   1. LIVE SURAT IST CLOCK
   ========================================================================== */
function initClock() {
    const clockEl = document.getElementById('live-ist-clock');
    if (!clockEl) return;

    const updateClock = () => {
        const now = new Date();
        const options = {
            timeZone: 'Asia/Kolkata',
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        const timeStr = new Intl.DateTimeFormat('en-GB', options).format(now);
        clockEl.innerText = `IST ${timeStr} • Surat, IN`;
    };

    updateClock();
    setInterval(updateClock, 1000);
}

/* ==========================================================================
   2. DYNAMIC TERMINAL TYPING EFFECT
   ========================================================================== */
function initTypingEffect() {
    const target = document.getElementById('typing-text');
    if (!target) return;

    const phrases = [
        'Web Designer & Developer',
        'React.js Web Developer',
        'Shopify E-Commerce Specialist',
        'WordPress & WooCommerce Expert',
        'BCA Graduate (VNSGU University)'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 90;

    const type = () => {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            target.innerText = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            target.innerText = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 90;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 1800; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400; // Pause before typing new word
        }

        setTimeout(type, typingSpeed);
    };

    setTimeout(type, 500);
}

/* ==========================================================================
   3. SIDEBAR NAVIGATION & SCROLL SPY
   ========================================================================== */
function initNavigation() {
    const sidebar = document.getElementById('cosmic-sidebar');
    const navLinks = document.querySelectorAll('.sidebar-link');
    const sections = document.querySelectorAll('section[id]');
    const mobileToggle = document.getElementById('mobile-sidebar-toggle');
    const backdrop = document.getElementById('sidebar-backdrop');
    const rocketBtn = document.getElementById('rocket-top-btn');

    // Scroll Section Spy
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 200;
            const height = sec.offsetHeight;
            if (window.scrollY >= top && window.scrollY < top + height) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Sidebar Toggle & Close Controls
    const closeBtn = document.getElementById('sidebar-close-btn');

    if (sidebar) {
        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                sidebar.classList.toggle('mobile-open');
                if (backdrop) backdrop.classList.toggle('active');
                if (window.cosmicAudio) window.cosmicAudio.playClick();
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                sidebar.classList.remove('mobile-open');
                if (backdrop) backdrop.classList.remove('active');
                if (window.cosmicAudio) window.cosmicAudio.playClick();
            });
        }

        if (backdrop) {
            backdrop.addEventListener('click', () => {
                sidebar.classList.remove('mobile-open');
                backdrop.classList.remove('active');
            });
        }

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('mobile-open');
                if (backdrop) backdrop.classList.remove('active');
                if (window.cosmicAudio) window.cosmicAudio.playHover();
            });
        });
    }

    // Rocket Back to Top
    if (rocketBtn) {
        rocketBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (window.cosmicAudio) window.cosmicAudio.playWarp();
        });
    }
}

/* ==========================================================================
   4. THEME COLOR SWITCHER
   ========================================================================== */
function initThemeSwitcher() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeMenu = document.getElementById('theme-palette-menu');
    const themeOptions = document.querySelectorAll('.theme-option');

    if (!themeBtn || !themeMenu) return;

    themeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        themeMenu.classList.toggle('show');
        if (window.cosmicAudio) window.cosmicAudio.playClick();
    });

    document.addEventListener('click', () => {
        themeMenu.classList.remove('show');
    });

    const themeColorsHex = {
        violet: 0x8b5cf6,
        cyan: 0x06b6d4,
        gold: 0xf59e0b,
        emerald: 0x10b981,
        crimson: 0xf43f5e
    };

    themeOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            const theme = opt.getAttribute('data-set-theme');
            if (theme === 'violet') {
                document.documentElement.removeAttribute('data-theme');
            } else {
                document.documentElement.setAttribute('data-theme', theme);
            }

            if (window.cosmosEngine && themeColorsHex[theme]) {
                window.cosmosEngine.setThemeColor(themeColorsHex[theme]);
            }

            showToast(`Theme shifted to: ${opt.innerText.trim()}`);
            if (window.cosmicAudio) window.cosmicAudio.playClick();
        });
    });
}

/* ==========================================================================
   5. AUDIO SYNTH & HYPERDRIVE WARP SPEED CONTROLLERS
   ========================================================================== */
function initSoundAndWarp() {
    const audioBtn = document.getElementById('audio-toggle-btn');
    const warpBtn = document.getElementById('warp-toggle-btn');
    const dockWarpBtn = document.getElementById('dock-warp-btn');

    // Audio Toggle
    if (audioBtn) {
        audioBtn.addEventListener('click', () => {
            if (window.cosmicAudio) {
                const isEnabled = window.cosmicAudio.toggle();
                audioBtn.classList.toggle('active', isEnabled);
                audioBtn.innerHTML = isEnabled 
                    ? '<i class="fa fa-volume-up"></i> Sound: ON'
                    : '<i class="fa fa-volume-mute"></i> Sound: OFF';
                
                showToast(isEnabled ? 'Cosmic Audio Synthesizer: Activated' : 'Audio Muted');
            }
        });
    }

    // Warp Speed Trigger
    const triggerWarp = () => {
        if (window.cosmosEngine) {
            const isActive = window.cosmosEngine.toggleWarp();
            if (warpBtn) {
                warpBtn.classList.toggle('active', isActive);
                warpBtn.innerHTML = isActive 
                    ? '<i class="fa fa-bolt"></i> WARP: ACTIVE'
                    : '<i class="fa fa-rocket"></i> Hyperdrive';
            }
            if (dockWarpBtn) {
                dockWarpBtn.classList.toggle('active', isActive);
            }
            showToast(isActive ? '🌌 Hyperdrive Engaged! Approaching Light Speed...' : 'Hyperdrive Disengaged');
        }
    };

    if (warpBtn) warpBtn.addEventListener('click', triggerWarp);
    if (dockWarpBtn) dockWarpBtn.addEventListener('click', triggerWarp);
}

/* ==========================================================================
   6. TIMELINE TABS (EXPERIENCE & EDUCATION)
   ========================================================================== */
function initTimelineTabs() {
    const tabBtns = document.querySelectorAll('.timeline-tab-btn');
    const tabContents = document.querySelectorAll('.timeline-tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const activeContent = document.getElementById(`timeline-${targetTab}`);
            if (activeContent) activeContent.classList.add('active');

            if (window.cosmicAudio) window.cosmicAudio.playHover();
        });
    });
}

/* ==========================================================================
   7. SKILLS FILTERING
   ========================================================================== */
function initSkillFilters() {
    const filterBtns = document.querySelectorAll('.skill-filter-btn');
    const skillCards = document.querySelectorAll('.skill-node-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-skill-filter');

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            skillCards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                if (category === 'all' || cardCat === category) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });

            if (window.cosmicAudio) window.cosmicAudio.playClick();
        });
    });
}

/* ==========================================================================
   8. PROJECTS FILTERING & LIVE SEARCH
   ========================================================================== */
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.portfolio-filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const searchInput = document.getElementById('project-search');

    let currentFilter = 'all';
    let currentQuery = '';

    const applyFilters = () => {
        projectCards.forEach(card => {
            const cardCat = card.getAttribute('data-category') || '';
            const cardKeywords = (card.getAttribute('data-keywords') || '') + ' ' + card.innerText.toLowerCase();

            const matchesCategory = (currentFilter === 'all' || cardCat.includes(currentFilter));
            const matchesSearch = (!currentQuery || cardKeywords.toLowerCase().includes(currentQuery.toLowerCase()));

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                card.style.animation = 'fadeIn 0.35s ease';
            } else {
                card.style.display = 'none';
            }
        });
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.getAttribute('data-project-filter');

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            applyFilters();
            if (window.cosmicAudio) window.cosmicAudio.playClick();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentQuery = e.target.value.trim();
            applyFilters();
        });
    }
}

/* ==========================================================================
   9. COSMIC PLANET EXPLORER
   ========================================================================== */
function initPlanetExplorer() {
    const planetCards = document.querySelectorAll('.planet-select-card');
    if (!planetCards.length) return;

    planetCards.forEach(card => {
        card.addEventListener('click', () => {
            const index = parseInt(card.getAttribute('data-planet-index'), 10);
            if (window.cosmosEngine && window.cosmosEngine.planetData[index]) {
                window.cosmosEngine.openPlanetModal(window.cosmosEngine.planetData[index]);
            }
            if (window.cosmicAudio) window.cosmicAudio.playClick();
        });
    });
}

/* ==========================================================================
   10. MODALS CONTROLLER (PROJECTS, RESUME, PLANETS)
   ========================================================================== */
function initModals() {
    const modalOverlays = document.querySelectorAll('.cosmic-modal-overlay');
    const closeBtns = document.querySelectorAll('.modal-close-btn');

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modalOverlays.forEach(m => m.classList.remove('active'));
            if (window.cosmicAudio) window.cosmicAudio.playClick();
        });
    });

    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });

    // Escape Key Listener
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modalOverlays.forEach(m => m.classList.remove('active'));
        }
    });

    // Project Case Study Triggers
    const inspectBtns = document.querySelectorAll('.inspect-project-btn');
    inspectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = document.getElementById('project-detail-modal');
            if (!modal) return;

            const title = btn.getAttribute('data-title') || 'Project Mission';
            const desc = btn.getAttribute('data-desc') || 'High-performance web architecture.';
            const tech = btn.getAttribute('data-tech') || 'React, Modern CSS, Web APIs';
            const liveUrl = btn.getAttribute('data-live') || '#';

            const modalTitle = document.getElementById('project-modal-title');
            const modalDesc = document.getElementById('project-modal-desc');
            const modalTech = document.getElementById('project-modal-tech');
            const modalLiveBtn = document.getElementById('project-modal-live-btn');

            if (modalTitle) modalTitle.innerText = title;
            if (modalDesc) modalDesc.innerText = desc;
            if (modalTech) {
                modalTech.innerHTML = tech.split(',').map(t => `<span class="tech-pill">${t.trim()}</span>`).join('');
            }
            if (modalLiveBtn) {
                modalLiveBtn.href = liveUrl;
            }

            modal.classList.add('active');
            if (window.cosmicAudio) window.cosmicAudio.playClick();
        });
    });
}

/* ==========================================================================
   11. CONTACT FORM & EMAILJS INTEGRATION
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('form-name').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const subject = document.getElementById('form-subject').value.trim();
        const message = document.getElementById('form-message').value.trim();
        const submitBtn = form.querySelector('.btn-submit-cosmic');

        if (!name || !email || !message) {
            showToast('⚠️ Please fill in all required fields!');
            return;
        }

        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Transmitting Signal...';
        submitBtn.disabled = true;

        if (window.cosmicAudio) window.cosmicAudio.playHover();

        // Check if emailjs is loaded
        if (typeof emailjs !== 'undefined') {
            emailjs.send('service_c70aprc', 'template_z25adep', {
                name: name,
                email: email,
                subject: subject || 'Portfolio Cosmic Transmission',
                message: message
            }).then(() => {
                showToast('🚀 Transmission Received! Umang will respond shortly.');
                form.reset();
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                if (window.cosmicAudio) window.cosmicAudio.playChime(650, 'sine', 0.4);
            }).catch((err) => {
                console.warn('EmailJS error:', err);
                // Fallback friendly confirmation
                showToast('✅ Transmission Logged! Opening direct link fallback...');
                window.open(`mailto:umangrathod1979@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(message)}`);
                form.reset();
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                if (window.cosmicAudio) window.cosmicAudio.playChime(580, 'sine', 0.3);
            });
        } else {
            // Direct mailto fallback
            showToast('✅ Signal Received! Redirecting to email client...');
            window.location.href = `mailto:umangrathod1979@gmail.com?subject=${encodeURIComponent(subject || 'Inquiry')}&body=${encodeURIComponent(message)}`;
            form.reset();
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

/* ==========================================================================
   12. ANIMATED NUMERICAL COUNTERS
   ========================================================================== */
function initCounters() {
    const counters = document.querySelectorAll('.metric-num');
    let animated = false;

    const animateCounters = () => {
        if (animated) return;
        const triggerPos = window.innerHeight * 0.85;

        counters.forEach(counter => {
            const targetVal = parseFloat(counter.getAttribute('data-target') || '0');
            const suffix = counter.getAttribute('data-suffix') || '+';
            let current = 0;
            const increment = targetVal / 40;

            const update = () => {
                current += increment;
                if (current >= targetVal) {
                    counter.innerHTML = `${targetVal}<span>${suffix}</span>`;
                } else {
                    counter.innerHTML = `${Math.floor(current)}<span>${suffix}</span>`;
                    requestAnimationFrame(update);
                }
            };
            update();
        });
        animated = true;
    };

    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero-section');
        if (hero && window.scrollY < hero.offsetHeight) {
            animateCounters();
        }
    });
    animateCounters();
}

/* ==========================================================================
   13. TOAST NOTIFICATION UTILITY
   ========================================================================== */
function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'cosmic-toast';
    toast.innerHTML = `<i class="fa fa-satellite-dish" style="color: var(--secondary-light);"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}
window.showCosmicToast = showToast;
