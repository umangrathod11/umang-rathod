/* ==========================================================================
   UMANG RATHOD — 3D INTERACTIVE ENGINE & UI ORCHESTRATOR
   - Ambient 3D Three.js Hero Particle Field & Rotating Lime Wireframe Lattice
   - Interactive 3D Golden Spiral Store Universe Sphere (59 Live Client Stores)
   - Mouse-Tracked 3D Specular Tilt & Magnetic Cursor Spotlight
   - Scroll Progress, Reveal Choreography, Stat Count-Up & Active Nav Spy
   - Searchable & Filterable 59+ Live Store Directory + Interactive Modals
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const storesData = Array.isArray(window.CLIENT_STORES_DATA) ? window.CLIENT_STORES_DATA : [];

  /* ------------------------------------------------------------------------
     0. HELPERS: TOAST & MODAL MANAGER
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast-notify');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function playUiSound(type = 'click') {
    if (!window.cosmicAudio || !window.cosmicAudio.isEnabled) return;
    try {
      if (type === 'click') window.cosmicAudio.playClick();
      else if (type === 'chime') window.cosmicAudio.playChime(660, 'sine', 0.12);
    } catch (_) { /* ignore audio errors */ }
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
    playUiSound('click');
  }

  function closeModal(el) {
    if (!el) return;
    el.classList.remove('open');
    if (!document.querySelector('.modal-overlay.open')) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay);
    });
    const closeBtn = overlay.querySelector('.modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal(overlay));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openSelect = document.querySelector('.custom-select.open');
      if (openSelect) {
        openSelect.classList.remove('open');
        const trig = openSelect.querySelector('.custom-select-trigger');
        if (trig) trig.setAttribute('aria-expanded', 'false');
        return;
      }
      document.querySelectorAll('.modal-overlay.open').forEach(closeModal);
      const drawer = document.getElementById('mobile-drawer');
      if (drawer && drawer.classList.contains('open')) drawer.classList.remove('open');
    }
  });

  // Expose store modal opener for cards & 3D sphere
  function openStoreModal(store) {
    const imgEl = document.getElementById('sm-img');
    const tagEl = document.getElementById('sm-tag');
    const titleEl = document.getElementById('sm-title');
    const descEl = document.getElementById('sm-desc');
    const pillsEl = document.getElementById('sm-pills');
    const visitEl = document.getElementById('sm-visit');

    if (imgEl) {
      if (store.image) {
        imgEl.src = store.image;
        imgEl.style.display = 'block';
        imgEl.alt = store.name;
      } else {
        imgEl.style.display = 'none';
      }
    }
    if (tagEl) tagEl.textContent = store.group || store.catLabel || 'SHOPIFY LIVE STORE';
    if (titleEl) titleEl.textContent = `${store.emoji ? store.emoji + ' ' : ''}${store.name}`;
    if (descEl) descEl.textContent = store.desc;
    if (pillsEl) {
      const tags = store.tags || ['Shopify Liquid', 'Mobile First', 'Speed 90+'];
      pillsEl.innerHTML = tags.map((t) => `<span class="modal-pill">${t}</span>`).join('') +
        (store.domain ? `<span class="modal-pill"><i class="fa-solid fa-globe"></i> ${store.domain}</span>` : '');
    }
    if (visitEl) {
      visitEl.href = store.url || `https://${store.domain}`;
    }
    openModal('store-modal');
  }

  /* ------------------------------------------------------------------------
     1. NAVIGATION, MOBILE DRAWER, SCROLL PROGRESS & ACTIVE SPY
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const heroBg = document.querySelector('.hero-bg-photo');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const spySections = navLinks
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  function handleScroll() {
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (scrollY / docH) * 100)) : 0;

    if (progressBar) progressBar.style.width = `${pct}%`;
    if (header) header.classList.toggle('scrolled', scrollY > 40);

    // Subtle parallax on hero mountain backdrop
    if (heroBg && !prefersReducedMotion && scrollY < window.innerHeight * 1.2) {
      heroBg.style.transform = `scale(1.05) translate3d(0, ${scrollY * 0.14}px, 0)`;
    }

    // Active section highlight
    let currentId = spySections[0]?.id || 'home';
    for (const sec of spySections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 220) currentId = sec.id;
    }
    navLinks.forEach((l) => {
      l.classList.toggle('active', l.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile Drawer
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileClose = document.getElementById('mobile-drawer-close');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => mobileDrawer.classList.add('open'));
    if (mobileClose) mobileClose.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  // Back to Top
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      playUiSound('click');
    });
  }

  // Background Music Player (Navbar Toggle + Floating Bottom-Left Pill + Auto-start)
  const audioBtn = document.getElementById('audio-toggle-btn');
  const musicDock = document.getElementById('music-dock');
  const musicPlayBtn = document.getElementById('music-play-btn');
  const musicPlayIcon = document.getElementById('music-play-icon');
  const musicTitle = document.getElementById('music-title');
  const musicSub = document.getElementById('music-sub');
  const musicNextBtn = document.getElementById('music-next-btn');
  const musicVolSlider = document.getElementById('music-vol-slider');

  function getAudioEngine() {
    if (typeof CosmicAudio !== 'undefined' && !window.cosmicAudio) {
      window.cosmicAudio = new CosmicAudio();
    }
    return window.cosmicAudio || null;
  }

  function syncMusicUI(state) {
    if (!state) return;
    if (audioBtn) {
      audioBtn.classList.toggle('active', state.isPlaying);
      audioBtn.innerHTML = state.isPlaying
        ? '<i class="fa-solid fa-volume-high"></i>'
        : '<i class="fa-solid fa-volume-xmark"></i>';
      audioBtn.setAttribute('title', state.isPlaying ? 'Pause Background Music' : 'Play Background Music');
    }
    if (musicDock) musicDock.classList.toggle('is-playing', state.isPlaying);
    if (musicPlayIcon) {
      musicPlayIcon.className = state.isPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play';
    }
    if (musicTitle) musicTitle.textContent = state.trackName;
    if (musicSub) musicSub.textContent = state.isPlaying ? `Playing • ${state.trackSubtitle}` : 'Paused • Tap to Play';
    if (musicVolSlider && Math.abs(parseFloat(musicVolSlider.value) - state.volume) > 0.01) {
      musicVolSlider.value = String(state.volume);
    }
  }

  const audioEngine = getAudioEngine();
  if (audioEngine) {
    audioEngine.onChange(syncMusicUI);
    syncMusicUI(audioEngine.getState());

    async function handleToggleMusic() {
      const playing = await audioEngine.toggle();
      showToast(playing ? `Playing: ${audioEngine.getState().trackName}` : 'Background Music Paused');
    }

    if (audioBtn) audioBtn.addEventListener('click', handleToggleMusic);
    if (musicPlayBtn) musicPlayBtn.addEventListener('click', handleToggleMusic);

    if (musicNextBtn) {
      musicNextBtn.addEventListener('click', () => {
        const st = audioEngine.nextTrack();
        showToast(`Track: ${st.trackName} (${st.trackSubtitle})`);
      });
    }

    if (musicVolSlider) {
      musicVolSlider.addEventListener('input', (e) => {
        audioEngine.setVolume(e.target.value);
      });
    }

    // Attempt continuous background playback gently (respecting browser autoplay policies)
    let savedPref = null;
    try { savedPref = localStorage.getItem('ur_music_pref'); } catch (_) {}

    if (savedPref !== 'off') {
      // Try immediate start first (works if browser allows autoplay)
      audioEngine.start().then((started) => {
        if (started) return;
        // Otherwise seamlessly begin on the user's first interaction anywhere on the page
        const unlock = async (evt) => {
          // Avoid double-toggling if the user clicked the music toggle button directly
          if (evt.target.closest('#music-play-btn, #audio-toggle-btn')) {
            cleanupUnlock();
            return;
          }
          const ok = await audioEngine.start();
          if (ok) cleanupUnlock();
        };
        const cleanupUnlock = () => {
          document.removeEventListener('pointerdown', unlock, true);
          document.removeEventListener('keydown', unlock, true);
        };
        document.addEventListener('pointerdown', unlock, true);
        document.addEventListener('keydown', unlock, true);
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. MAGNETIC CURSOR SPOTLIGHT & 3D SPECULAR TILT CARDS
     ------------------------------------------------------------------------ */
  const spotlight = document.getElementById('cursor-spotlight');
  const heroPortraitStage = document.getElementById('hero-portrait-stage');

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion) {
    let mouseX = window.innerWidth * 0.5;
    let mouseY = window.innerHeight * 0.4;
    let spotX = mouseX;
    let spotY = mouseY;

    window.addEventListener('pointermove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (spotlight) spotlight.style.opacity = '1';

      // Subtle 3D parallax tilt on hero portrait
      if (heroPortraitStage && window.scrollY < window.innerHeight) {
        const nx = (mouseX / window.innerWidth - 0.5) * 2;
        const ny = (mouseY / window.innerHeight - 0.5) * 2;
        heroPortraitStage.style.transform = `rotateY(${nx * 6}deg) rotateX(${-ny * 5}deg) translateZ(12px)`;
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      if (spotlight) spotlight.style.opacity = '0';
      if (heroPortraitStage) heroPortraitStage.style.transform = '';
    });

    function animateSpotlight() {
      spotX += (mouseX - spotX) * 0.1;
      spotY += (mouseY - spotY) * 0.1;
      if (spotlight) {
        spotlight.style.left = `${spotX}px`;
        spotlight.style.top = `${spotY}px`;
      }
      requestAnimationFrame(animateSpotlight);
    }
    requestAnimationFrame(animateSpotlight);

    // 3D tilt & dynamic radial glow on all .tilt-card elements
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -9;
        const ry = ((x / rect.width) - 0.5) * 9;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. INTERSECTION OBSERVER: SCROLL REVEALS & ANIMATED STAT COUNTERS
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Count-up stat numbers
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        if (isNaN(target)) return;
        if (prefersReducedMotion) {
          el.textContent = `${target}${suffix}`;
          return;
        }
        const duration = 1400;
        const start = performance.now();
        function step(now) {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        statObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  document.querySelectorAll('[data-count]').forEach((el) => statObserver.observe(el));

  /* ------------------------------------------------------------------------
     4. FEATURED MOCKUP CARDS & MODAL TRIGGERS
     ------------------------------------------------------------------------ */
  const featuredProjects = {
    jewellery: {
      name: 'Varnora Jewellery',
      group: 'SHOPIFY // FINE JEWELLERY & GEMS',
      domain: 'varnorajewellery.com',
      url: 'https://varnorajewellery.com/',
      image: 'images/generated/project-jewellery.png',
      emoji: '💎',
      desc: 'Bespoke diamond and gold jewellery storefront featuring macro photography galleries, trust badges, custom collection filters, and secure multi-gateway payments.',
      tags: ['Shopify Liquid', 'Luxury Gems', 'Payment Gateways', 'Conversion UI']
    },
    ayurveda: {
      name: 'Ayu Nutra Care',
      group: 'SHOPIFY // AYURVEDA & WELLNESS',
      domain: 'ayunutracare.com',
      url: 'https://ayunutracare.com/',
      image: 'images/generated/project-herbal.png',
      emoji: '🌿',
      desc: 'Ayurvedic dietary nutrition and health supplements store engineered for high conversions with botanical aesthetics, customer ratings, and multi-tiered discounts.',
      tags: ['Shopify Liquid', 'Ayurveda', 'Reviews & Offers', 'Mobile First']
    },
    skincare: {
      name: 'Mediskin Care',
      group: 'SHOPIFY // CLINICAL SKINCARE',
      domain: 'mediskin.care',
      url: 'https://mediskin.care/',
      image: 'images/generated/project-skincare.png',
      emoji: '💄',
      desc: 'Clinical beauty and skincare e-commerce experience built for trust and conversion with ingredient storytelling, dynamic cart drawer upsells, and 95+ mobile speed.',
      tags: ['Shopify Liquid', 'Skincare D2C', 'Upsell Drawer', 'Mobile 98+']
    }
  };

  document.querySelectorAll('[data-featured]').forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.dataset.featured;
      const proj = featuredProjects[key];
      if (proj) openStoreModal(proj);
    });
  });

  // Trigger buttons for modals
  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.dataset.openModal);
    });
  });

  // Copy email button
  document.querySelectorAll('[data-copy]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const val = el.dataset.copy;
      if (navigator.clipboard && val) {
        navigator.clipboard.writeText(val).then(() => {
          showToast(`Copied: ${val}`);
        }).catch(() => showToast(val));
      } else {
        showToast(val);
      }
    });
  });

  // Custom Dark-Glass Service Dropdown
  const customSelect = document.getElementById('custom-service-select');
  const serviceHiddenInput = document.getElementById('cf-service');
  if (customSelect && serviceHiddenInput) {
    const trigger = customSelect.querySelector('.custom-select-trigger');
    const valSpan = customSelect.querySelector('.cs-value');
    const options = Array.from(customSelect.querySelectorAll('.cs-option'));

    function setSelectOpen(isOpen) {
      customSelect.classList.toggle('open', isOpen);
      if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
    }

    function selectOption(opt) {
      const value = opt.dataset.value || opt.textContent.trim();
      serviceHiddenInput.value = value;
      if (valSpan) valSpan.textContent = value;
      options.forEach((o) => {
        const active = o === opt;
        o.classList.toggle('selected', active);
        o.setAttribute('aria-selected', String(active));
      });
      setSelectOpen(false);
      playUiSound('click');
    }

    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelectOpen(!customSelect.classList.contains('open'));
      });
    }

    options.forEach((opt) => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        selectOption(opt);
      });
    });

    document.addEventListener('click', (e) => {
      if (!customSelect.contains(e.target)) setSelectOpen(false);
    });
  }

  // Contact Form -> sends nicely formatted WhatsApp message + confirmation toast
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cf-name')?.value.trim() || 'Client';
      const email = document.getElementById('cf-email')?.value.trim() || '';
      const service = document.getElementById('cf-service')?.value || 'Custom Shopify Store';
      const message = document.getElementById('cf-message')?.value.trim() || '';

      const waText = encodeURIComponent(
        `Hi Umang! I'm ${name} (${email}).\nService: ${service}\n\nProject Details:\n${message}`
      );
      window.open(`https://wa.me/916353626531?text=${waText}`, '_blank', 'noopener,noreferrer');
      closeModal(document.getElementById('contact-modal'));
      contactForm.reset();
      if (customSelect && serviceHiddenInput) {
        const opts = customSelect.querySelectorAll('.cs-option');
        const firstVal = opts[0]?.dataset.value || 'Custom Shopify Store';
        serviceHiddenInput.value = firstVal;
        const valSpan = customSelect.querySelector('.cs-value');
        if (valSpan) valSpan.textContent = firstVal;
        opts.forEach((o, i) => {
          o.classList.toggle('selected', i === 0);
          o.setAttribute('aria-selected', String(i === 0));
        });
      }
      showToast('Opening WhatsApp with your message!');
    });
  }

  /* ------------------------------------------------------------------------
     5. VIEW SWITCHER (3D GALAXY SPHERE vs FULL 59+ LIVE DIRECTORY)
     ------------------------------------------------------------------------ */
  const viewTabs = document.querySelectorAll('.view-tab-btn');
  const viewPanes = document.querySelectorAll('.view-pane');
  let sphereController = null;

  function switchView(target) {
    viewTabs.forEach((b) => b.classList.toggle('active', b.dataset.view === target));
    viewPanes.forEach((p) => p.classList.toggle('active', p.id === `pane-${target}`));
    if (target === 'galaxy' && sphereController) {
      setTimeout(() => sphereController.resize(), 60);
    }
    playUiSound('click');
  }

  viewTabs.forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.querySelectorAll('[data-jump-directory]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchView('directory');
      const panel = document.getElementById('universe-panel');
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------------------
     6. FULL 59+ SEARCHABLE & FILTERABLE STORE DIRECTORY
     ------------------------------------------------------------------------ */
  const dirGrid = document.getElementById('dir-grid');
  const dirFilterRow = document.getElementById('dir-filter-row');
  const dirSearch = document.getElementById('dir-search-input');
  const dirShowMoreWrap = document.getElementById('dir-show-more-wrap');
  const dirShowMoreBtn = document.getElementById('dir-show-more-btn');

  let activeCat = 'all';
  let searchQuery = '';
  let showAll = false;
  const INITIAL_VISIBLE = 12;

  const categoryDefs = [
    { key: 'all', label: 'All Stores' },
    { key: 'fashion', label: 'Fashion' },
    { key: 'home', label: 'Lifestyle & Home' },
    { key: 'kids', label: 'Kids & Toys' },
    { key: 'food', label: 'Food & Bev' },
    { key: 'ayurveda', label: 'Ayurveda' },
    { key: 'cosmetic', label: 'Cosmetics' },
    { key: 'jewellery', label: 'Jewellery' },
    { key: 'react', label: 'React.js' },
    { key: 'wordpress', label: 'WordPress' }
  ];

  function renderFilterPills() {
    if (!dirFilterRow) return;
    dirFilterRow.innerHTML = categoryDefs.map((c) => {
      const count = c.key === 'all'
        ? storesData.length
        : storesData.filter((s) => s.cat === c.key).length;
      return `<button type="button" class="filter-pill ${activeCat === c.key ? 'active' : ''}" data-cat="${c.key}">
        ${c.label} <span class="filter-count">${count}</span>
      </button>`;
    }).join('');

    dirFilterRow.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeCat = pill.dataset.cat;
        showAll = activeCat !== 'all';
        renderFilterPills();
        renderDirectory();
        playUiSound('click');
      });
    });
  }

  function renderDirectory() {
    if (!dirGrid) return;
    const q = searchQuery.toLowerCase().trim();
    const filtered = storesData.filter((s) => {
      const catMatch = activeCat === 'all' || s.cat === activeCat;
      const text = `${s.name} ${s.domain} ${s.catLabel} ${s.desc} ${s.kw || ''}`.toLowerCase();
      return catMatch && (!q || text.includes(q));
    });

    const visible = (showAll || q || activeCat !== 'all')
      ? filtered
      : filtered.slice(0, INITIAL_VISIBLE);

    if (visible.length === 0) {
      dirGrid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; color: var(--text-secondary);">
        No live stores match "<strong>${searchQuery}</strong>". Try searching "Varnora", "Mediskin", or "React".
      </div>`;
    } else {
      dirGrid.innerHTML = visible.map((s) => `
        <article class="dir-card">
          <div>
            <div class="dir-card-head">
              <div>
                <h4 class="dir-card-title">${s.name}</h4>
                <span class="dir-card-domain"><i class="fa-solid fa-globe"></i> ${s.domain}</span>
              </div>
              <span class="dir-cat-tag">${s.emoji} ${s.catLabel.split(' ')[0]}</span>
            </div>
            <p class="dir-card-desc" style="margin-top: 10px;">${s.desc}</p>
          </div>
          <div class="dir-card-foot">
            <span class="dir-live"><span class="live-dot" style="width:6px;height:6px;"></span> Live Site</span>
            <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="dir-visit">
              Visit <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.65rem;"></i>
            </a>
          </div>
        </article>
      `).join('');
    }

    if (dirShowMoreWrap && dirShowMoreBtn) {
      const hasMore = !q && activeCat === 'all' && filtered.length > INITIAL_VISIBLE;
      dirShowMoreWrap.style.display = hasMore ? 'block' : 'none';
      dirShowMoreBtn.innerHTML = showAll
        ? `Show Fewer <i class="fa-solid fa-chevron-up"></i>`
        : `Load All ${filtered.length} Live Stores <i class="fa-solid fa-chevron-down"></i>`;
    }
  }

  if (dirSearch) {
    dirSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderDirectory();
    });
  }

  if (dirShowMoreBtn) {
    dirShowMoreBtn.addEventListener('click', () => {
      showAll = !showAll;
      renderDirectory();
      playUiSound('click');
    });
  }

  renderFilterPills();
  renderDirectory();

  /* ------------------------------------------------------------------------
     7. THREE.JS SCENE #1: AMBIENT 3D HERO PARTICLES & LIME HORIZON LATTICE
     ------------------------------------------------------------------------ */
  function initHero3D() {
    const canvas = document.getElementById('hero-3d-canvas');
    if (!canvas || typeof THREE === 'undefined' || prefersReducedMotion) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (_) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 100);
    camera.position.set(0, 0.5, 11);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

    // Floating luminous lime & white dust particles
    const count = 240;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cLime = new THREE.Color('#94ff2e');
    const cSoft = new THREE.Color('#d8f8ba');

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
      const mixed = Math.random() > 0.35 ? cLime : cSoft;
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Subtle floating lime wireframe icosahedron orbital accent on right side
    const icoGeo = new THREE.IcosahedronGeometry(2.8, 1);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x94ff2e,
      transparent: true,
      opacity: 0.10
    });
    const wireSphere = new THREE.LineSegments(wireGeo, wireMat);
    wireSphere.position.set(4.5, 0.2, -3.5);
    scene.add(wireSphere);

    // Subtle undulating wireframe horizon wave at bottom
    const waveGeo = new THREE.PlaneGeometry(34, 10, 44, 14);
    waveGeo.rotateX(-Math.PI / 2.25);
    const waveMat = new THREE.MeshBasicMaterial({
      color: 0x94ff2e,
      wireframe: true,
      transparent: true,
      opacity: 0.055
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.position.set(0, -4.3, -4.5);
    scene.add(waveMesh);
    const wavePos = waveGeo.attributes.position;
    const baseY = Float32Array.from({ length: wavePos.count }, (_, idx) => wavePos.getY(idx));

    let mx = 0, my = 0;
    window.addEventListener('pointermove', (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 1.2;
      my = (e.clientY / window.innerHeight - 0.5) * 0.8;
    }, { passive: true });

    function resize() {
      const w = canvas.parentElement.clientWidth;
      const h = canvas.parentElement.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener('resize', resize);

    let heroVisible = true;
    const obs = new IntersectionObserver((entries) => {
      heroVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.01 });
    obs.observe(canvas.parentElement);

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      if (!heroVisible) return;
      const t = clock.getElapsedTime();

      particles.rotation.y = t * 0.025 + mx * 0.14;
      particles.rotation.x = Math.sin(t * 0.12) * 0.05 + my * 0.08;

      wireSphere.rotation.y = t * 0.09;
      wireSphere.rotation.x = t * 0.05;
      wireSphere.position.y = 0.2 + Math.sin(t * 0.7) * 0.25;

      // Animate horizon wave gently
      for (let i = 0; i < wavePos.count; i++) {
        const x = wavePos.getX(i);
        const z = wavePos.getZ(i);
        wavePos.setY(i, baseY[i] + Math.sin(x * 0.35 + t * 0.9) * 0.18 + Math.cos(z * 0.45 + t * 0.65) * 0.12);
      }
      wavePos.needsUpdate = true;

      camera.position.x += (mx * 0.6 - camera.position.x) * 0.035;
      camera.position.y += (0.5 - my * 0.35 - camera.position.y) * 0.035;
      camera.lookAt(0, 0, -2);

      renderer.render(scene, camera);
    }
    animate();
  }

  /* ------------------------------------------------------------------------
     8. THREE.JS SCENE #2: INTERACTIVE 3D GOLDEN SPIRAL STORE UNIVERSE SPHERE
     ------------------------------------------------------------------------ */
  function createLimeStoreTexture(store) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    // Rounded rectangle clip
    const r = 36;
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(512 - r, 0);
    ctx.quadraticCurveTo(512, 0, 512, r);
    ctx.lineTo(512, 512 - r);
    ctx.quadraticCurveTo(512, 512, 512 - r, 512);
    ctx.lineTo(r, 512);
    ctx.quadraticCurveTo(0, 512, 0, 512 - r);
    ctx.lineTo(0, r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.closePath();
    ctx.clip();

    // Obsidian deep card gradient
    const bg = ctx.createLinearGradient(0, 0, 512, 512);
    bg.addColorStop(0, '#141e11');
    bg.addColorStop(0.55, '#0b100a');
    bg.addColorStop(1, '#060806');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle lime ambient glow behind icon
    const glow = ctx.createRadialGradient(256, 200, 10, 256, 200, 210);
    glow.addColorStop(0, 'rgba(148, 255, 46, 0.24)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 512, 512);

    // Outer border
    ctx.strokeStyle = 'rgba(148, 255, 46, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 504);

    // Top badge
    ctx.fillStyle = 'rgba(148, 255, 46, 0.14)';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(42, 40, 428, 44, 22);
    else ctx.rect(42, 40, 428, 44);
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 255, 46, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#a8ff4f';
    ctx.font = 'bold 17px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(store.group || 'SHOPIFY LIVE STORE', 256, 62);

    // Center emblem circle
    ctx.beginPath();
    ctx.arc(256, 208, 76, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(148, 255, 46, 0.10)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 255, 46, 0.45)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.font = '72px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    ctx.fillText(store.emoji || '🛍️', 256, 214);

    // Store Name
    ctx.fillStyle = '#f6f8f4';
    ctx.font = 'bold 34px "Plus Jakarta Sans", Arial, sans-serif';
    const label = store.name.length > 20 ? store.name.slice(0, 19) + '…' : store.name;
    ctx.fillText(label, 256, 354);

    // Domain
    ctx.fillStyle = '#94ff2e';
    ctx.font = '600 21px monospace';
    ctx.fillText(store.domain, 256, 404);

    // Live indicator pill
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(146, 438, 220, 36, 18);
    else ctx.rect(146, 438, 220, 36);
    ctx.fill();
    ctx.fillStyle = '#d4e2c9';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('● LIVE STORE  ↗', 256, 456);

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function initStoreUniverseSphere() {
    const container = document.getElementById('sphere-stage');
    const canvas = document.getElementById('product-universe-canvas');
    const tooltip = document.getElementById('sphere-tooltip');
    if (!container || !canvas || typeof THREE === 'undefined' || storesData.length === 0) return null;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (_) {
      return null;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight), 0.1, 120);
    let targetZ = 20.5;
    camera.position.z = targetZ;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(container.clientWidth, container.clientHeight, false);

    // Ambient lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const limeLight = new THREE.PointLight(0x94ff2e, 1.6, 55);
    limeLight.position.set(12, 10, 14);
    scene.add(limeLight);

    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    // Delicate inner lime wireframe globe
    const innerGlobe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(7.2, 2),
      new THREE.MeshBasicMaterial({ color: 0x94ff2e, wireframe: true, transparent: true, opacity: 0.055 })
    );
    sphereGroup.add(innerGlobe);

    // Stardust halo
    const dustCount = 320;
    const dPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 9.5 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      dPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
    sphereGroup.add(new THREE.Points(dGeo, new THREE.PointsMaterial({
      color: 0xa6ff4d,
      size: 0.11,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })));

    // Fibonacci Golden Spiral Distribution of real client store cards
    const cardCount = Math.min(storesData.length, 48);
    const radius = 8.4;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const cardMeshes = [];
    const planeGeo = new THREE.PlaneGeometry(2.08, 2.08);

    for (let i = 0; i < cardCount; i++) {
      const store = storesData[i];
      const y = 1 - (i / Math.max(1, cardCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      const mat = new THREE.MeshBasicMaterial({
        map: createLimeStoreTexture(store),
        transparent: true,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(planeGeo, mat);
      mesh.position.set(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius);
      mesh.lookAt(mesh.position.clone().multiplyScalar(2));
      mesh.userData = { store, baseScale: 1 };
      sphereGroup.add(mesh);
      cardMeshes.push(mesh);
    }

    // Orbit state & smooth inertia
    let isDragging = false;
    let prevX = 0, prevY = 0;
    let velX = 0, velY = 0;
    let autoRotate = !prefersReducedMotion;
    let dragDist = 0;
    let hoveredMesh = null;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-10, -10);

    function setPointer(clientX, clientY) {
      const rect = container.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      if (tooltip) {
        tooltip.style.left = `${clientX - rect.left}px`;
        tooltip.style.top = `${clientY - rect.top}px`;
      }
    }

    container.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.sphere-controls')) return;
      isDragging = true;
      dragDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      const rect = container.getBoundingClientRect();
      const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
      if (inside) setPointer(e.clientX, e.clientY);
      else if (!isDragging && tooltip) tooltip.classList.remove('visible');

      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      dragDist += Math.hypot(dx, dy);
      velY = dx * 0.0045;
      velX = dy * 0.0045;
      sphereGroup.rotation.y += velY;
      sphereGroup.rotation.x = Math.max(-1.1, Math.min(1.1, sphereGroup.rotation.x + velX));
      prevX = e.clientX;
      prevY = e.clientY;
    }, { passive: true });

    window.addEventListener('pointerup', () => {
      if (isDragging && dragDist < 7 && hoveredMesh) {
        openStoreModal(hoveredMesh.userData.store);
      }
      isDragging = false;
    });

    container.addEventListener('wheel', (e) => {
      e.preventDefault();
      targetZ = Math.max(12.5, Math.min(30, targetZ + e.deltaY * 0.015));
    }, { passive: false });

    // Dock Controls
    const btnIn = document.getElementById('ctrl-zoom-in');
    const btnOut = document.getElementById('ctrl-zoom-out');
    const btnRot = document.getElementById('ctrl-auto-rotate');
    const btnReset = document.getElementById('ctrl-reset');

    if (btnIn) btnIn.addEventListener('click', () => { targetZ = Math.max(12.5, targetZ - 2.6); playUiSound('click'); });
    if (btnOut) btnOut.addEventListener('click', () => { targetZ = Math.min(30, targetZ + 2.6); playUiSound('click'); });
    if (btnRot) btnRot.addEventListener('click', () => {
      autoRotate = !autoRotate;
      btnRot.classList.toggle('active', autoRotate);
      btnRot.innerHTML = autoRotate ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
      playUiSound('click');
    });
    if (btnReset) btnReset.addEventListener('click', () => {
      targetZ = 20.5;
      sphereGroup.rotation.set(0.15, 0, 0);
      velX = 0; velY = 0;
      playUiSound('click');
    });

    function resize() {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener('resize', resize);

    let inView = false;
    const visObs = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? false;
    }, { threshold: 0.01 });
    visObs.observe(container);

    const ttGroup = document.getElementById('tt-group');
    const ttName = document.getElementById('tt-name');
    const ttBadge = document.getElementById('tt-badge');

    function animate() {
      requestAnimationFrame(animate);
      if (!inView || container.offsetParent === null) return;

      if (!isDragging) {
        if (autoRotate && !hoveredMesh) sphereGroup.rotation.y += 0.0028;
        sphereGroup.rotation.y += velY;
        sphereGroup.rotation.x = Math.max(-1.1, Math.min(1.1, sphereGroup.rotation.x + velX));
        velX *= 0.94;
        velY *= 0.94;
      }

      camera.position.z += (targetZ - camera.position.z) * 0.08;

      // Hover raycast
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(cardMeshes);
      const newHover = hits.length > 0 ? hits[0].object : null;

      if (newHover !== hoveredMesh) {
        hoveredMesh = newHover;
        if (hoveredMesh && tooltip) {
          const st = hoveredMesh.userData.store;
          if (ttGroup) ttGroup.textContent = st.group;
          if (ttName) ttName.textContent = `${st.emoji} ${st.name}`;
          if (ttBadge) ttBadge.textContent = st.domain;
          tooltip.classList.add('visible');
          container.style.cursor = 'pointer';
        } else if (tooltip) {
          tooltip.classList.remove('visible');
          container.style.cursor = isDragging ? 'grabbing' : 'grab';
        }
      }

      // Smooth scale pop on hovered card
      for (const m of cardMeshes) {
        const s = m === hoveredMesh ? 1.32 : 1.0;
        m.scale.lerp(new THREE.Vector3(s, s, s), 0.14);
      }

      renderer.render(scene, camera);
    }
    animate();

    return { resize };
  }

  // Initialize Three.js engines safely after DOM settles
  initHero3D();
  sphereController = initStoreUniverseSphere();
})();
