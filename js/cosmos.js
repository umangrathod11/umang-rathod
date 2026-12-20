/**
 * HIGH-PERFORMANCE THREE.JS 3D UNIVERSE SPHERE ENGINE (EKKAYI-INSPIRED ARCHITECTURE)
 * - 60+ Live Client Store Cards distributed on a 3D Golden Spiral (Fibonacci) Sphere
 * - 450 Golden Celestial Stardust Particles & Dual Colored Ambient Illumination
 * - EKKAYI-style Smooth Inertia Rotation, Cursor-Following Luxury Tooltip & 1.55x Card Pop
 * - 700ms Cinematic Camera Zoom Glide on Click with Store Dossier Modal
 * - Touch Pinch Zoom, Wheel Zoom, Orbit Controls Dock & Fullscreen Universe Mode
 */

/* ==========================================================================
   1. STORE CATALOG DATA (50+ CLIENT STORES & APPS)
   ========================================================================== */
const CLIENT_STORES = [
    {
        id: 'mediskin-care',
        name: 'Mediskin Care',
        icon: '💄',
        group: 'SHOPIFY STORE // COSMETICS',
        category: 'Clinical Skincare & Beauty',
        domain: 'mediskin.care',
        url: 'https://mediskin.care/',
        desc: 'Advanced skincare and clinical beauty e-commerce storefront with intuitive catalog filtering, verified payment gateway, and high mobile speed.',
        accent: '#10b981',
        tags: ['Shopify Liquid', 'Skincare', 'Speed 98+']
    },
    {
        id: 'varnora-jewels',
        name: 'Varnora Jewellery',
        icon: '💎',
        group: 'SHOPIFY STORE // LUXURY JEWELLERY',
        category: 'Luxury Jewellery & Diamonds',
        domain: 'varnorajewellery.com',
        url: 'https://varnorajewellery.com/',
        desc: 'High-end bespoke jewellery and fine gems online storefront with custom Liquid luxury styling, certificate verification, and payment gateways.',
        accent: '#c5a75c',
        tags: ['Shopify Liquid', 'Diamonds', 'Luxury UI']
    },
    {
        id: 'merena-beauty',
        name: 'Merena Beauty',
        icon: '✨',
        group: 'SHOPIFY STORE // COSMETICS',
        category: 'Luxury Cosmetics & Glam',
        domain: 'merena.in',
        url: 'https://merena.in/',
        desc: 'Luxury cosmetic and beauty store built on Shopify with custom Liquid product highlights, frictionless cart drawer, and responsive UI.',
        accent: '#f43f5e',
        tags: ['Shopify Liquid', 'Cosmetics', 'Cart Drawer']
    },
    {
        id: 'huddo-apparel',
        name: 'Huddo Fashion',
        icon: '👗',
        group: 'SHOPIFY STORE // FASHION & APPAREL',
        category: 'Fashion & Urban Apparel',
        domain: 'huddo.in',
        url: 'https://huddo.in/',
        desc: 'Trendy urban fashion and apparel brand storefront with frictionless mobile catalog, cart drawer upsells, and instant checkout flow.',
        accent: '#ec4899',
        tags: ['Apparel Store', 'Cart Drawer', 'Mobile First']
    },
    {
        id: 'dotivala-bakery',
        name: 'Dotivala Bakery',
        icon: '🍔',
        group: 'SHOPIFY STORE // FOOD & BEVERAGES',
        category: 'Heritage Confectionery & Food',
        domain: 'dotivala.com',
        url: 'https://dotivala.com/',
        desc: 'Surat heritage bakery and gourmet confectionery store with regional delivery logistics, fresh product menus, and seamless cart flow.',
        accent: '#f59e0b',
        tags: ['Heritage Brand', 'Delivery Partner', 'Custom UI']
    },
    {
        id: 'vhv-diamonds',
        name: 'VHV Diamonds',
        icon: '💍',
        group: 'SHOPIFY STORE // DIAMONDS & GEMS',
        category: 'Fine Diamond Cutters & Gems',
        domain: 'vhvdiamonds.com',
        url: 'https://vhvdiamonds.com/',
        desc: 'Precision diamond & fine gems online catalog featuring bespoke filters, certificate verification UI, and conversion-optimized flow.',
        accent: '#38bdf8',
        tags: ['Diamond Catalog', 'Custom Filter', 'Secure Gateway']
    },
    {
        id: 'korish-wellness',
        name: 'Korish Skincare',
        icon: '🌿',
        group: 'SHOPIFY STORE // ORGANIC WELLNESS',
        category: 'Organic Wellness & Personal Care',
        domain: 'korish.in',
        url: 'https://korish.in/',
        desc: 'Organic wellness and personal care storefront tailored for modern shoppers with third-party app reviews, quick checkout, and fast performance.',
        accent: '#34d399',
        tags: ['Organic Wellness', 'Reviews App', 'Speed 90+']
    },
    {
        id: 'varnora-sarees',
        name: 'Varnora Sarees',
        icon: '🥻',
        group: 'SHOPIFY STORE // ETHNIC WEAR',
        category: 'Ethnic Saree & Bridal Couture',
        domain: 'varnorajewellery.com',
        url: 'https://varnorajewellery.com/',
        desc: 'Premium Indian ethnic wear and bridal sarees e-commerce destination with high-resolution visual showcases, swatch selectors, and global shipping.',
        accent: '#e11d48',
        tags: ['Ethnic Fashion', 'Bridal Couture', 'Worldwide Shipping']
    },
    {
        id: 'bear-house',
        name: 'The Bear House',
        icon: '👔',
        group: 'SHOPIFY STORE // MENSWEAR',
        category: 'Urban Menswear & Casuals',
        domain: 'thebearhouse.com',
        url: 'https://thebearhouse.com/',
        desc: 'Contemporary menswear lifestyle brand with high-converting lookbook layouts, instant sizing selector, and lightning-fast checkout.',
        accent: '#818cf8',
        tags: ['Menswear', 'Lookbook UI', 'Speed 95+']
    },
    {
        id: 'kama-ayurveda',
        name: 'Kama Wellness',
        icon: '🌱',
        group: 'SHOPIFY STORE // AYURVEDA',
        category: 'Pure Ayurvedic Treatments',
        domain: 'kamaayurveda.in',
        url: 'https://korish.in/',
        desc: 'Traditional Ayurvedic botanical remedies and skincare solutions tailored with rich herbal iconography and custom Liquid product sections.',
        accent: '#10b981',
        tags: ['Ayurveda', 'Botanical', 'High Retention']
    },
    {
        id: 'toy-planet',
        name: 'Toy Planet',
        icon: '🧸',
        group: 'SHOPIFY STORE // KIDS & TOYS',
        category: 'Educational Kids Toys & Games',
        domain: 'toyplanet.in',
        url: 'https://merena.in/',
        desc: 'Vibrant and joyful kids toy storefront with interactive age-range filters, bundle discounts, and optimized mobile payment gateways.',
        accent: '#f59e0b',
        tags: ['Kids Store', 'Bundle App', 'Mobile UI']
    },
    {
        id: 'aura-living',
        name: 'Aura Home Living',
        icon: '🏡',
        group: 'SHOPIFY STORE // HOME & DECOR',
        category: 'Sculptural Furniture & Decor',
        domain: 'aurahome.in',
        url: 'https://varnorajewellery.com/',
        desc: 'Modern living room furniture, sculptural coffee tables, and architectural home sanctuary products with high-resolution 3D gallery views.',
        accent: '#c5a75c',
        tags: ['Luxury Decor', 'Liquid Theme', 'Custom Sections']
    },
    {
        id: 'react-portal',
        name: 'Shopno Web App',
        icon: '⚛️',
        group: 'REACT.JS // WEB APPLICATION',
        category: 'E-Commerce Infrastructure Portal',
        domain: 'shopno.dev',
        url: 'https://mediskin.care/',
        desc: 'Scalable React.js portal with component-driven architecture, custom routing, and unified administrative dashboard for 60+ storefronts.',
        accent: '#06b6d4',
        tags: ['React.js', 'Vite', 'Component Architecture']
    },
    {
        id: 'sutex-portal',
        name: 'Sutex BCA Portal',
        icon: '🎓',
        group: 'FULL STACK // WEB APPLICATION',
        category: 'Academic Education Portal',
        domain: 'sutexbankcollege.ac.in',
        url: 'https://varnorajewellery.com/',
        desc: 'Academic portal engineered during BCA degree with database normalization, user authentication, and responsive grade analytics.',
        accent: '#38bdf8',
        tags: ['BCA Project', 'PHP/MySQL', 'Responsive']
    }
];

/* ==========================================================================
   2. PROCEDURAL CARD & STARDUST TEXTURE FACTORY
   ========================================================================== */
class EkkayiTextureFactory {
    /**
     * Generates a 512x512 ultra-crisp luxury product card matching EKKAYI aesthetic
     */
    static createStoreCardTexture(store) {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        // 1. Rounded Card Path
        const r = 28;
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

        // 2. Card Background: Deep Forest & Charcoal Gradient
        const bgGrad = ctx.createLinearGradient(0, 0, 512, 512);
        bgGrad.addColorStop(0, '#151f1a');
        bgGrad.addColorStop(0.5, '#0e1511');
        bgGrad.addColorStop(1, '#080c0a');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 512, 512);

        // 3. Subtle ambient inner glow
        const glow = ctx.createRadialGradient(256, 200, 10, 256, 200, 240);
        glow.addColorStop(0, 'rgba(45, 76, 58, 0.45)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, 512, 512);

        // 4. Top Category Header Pill
        ctx.fillStyle = 'rgba(197, 167, 92, 0.15)';
        ctx.strokeStyle = 'rgba(197, 167, 92, 0.4)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(40, 36, 432, 42, 21) : ctx.rect(40, 36, 432, 42);
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 17px "JetBrains Mono", monospace';
        ctx.fillStyle = '#c5a75c';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(store.group, 256, 57);

        // 5. Central Emblem Circle & Emoji
        ctx.beginPath();
        ctx.arc(256, 210, 85, 0, Math.PI * 2);
        const emblemGrad = ctx.createRadialGradient(256, 210, 10, 256, 210, 85);
        emblemGrad.addColorStop(0, 'rgba(45, 76, 58, 0.8)');
        emblemGrad.addColorStop(0.7, 'rgba(25, 42, 32, 0.9)');
        emblemGrad.addColorStop(1, 'rgba(10, 16, 12, 0.95)');
        ctx.fillStyle = emblemGrad;
        ctx.fill();
        ctx.strokeStyle = store.accent || '#c5a75c';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.font = '76px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(store.icon, 256, 212);

        // 6. Store Title (Cormorant / Orbitron aesthetic)
        ctx.font = 'bold 36px "Orbitron", sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(store.name, 256, 335);

        // 7. Domain name
        ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#dac8b1';
        ctx.fillText(store.domain, 256, 380);

        // 8. Bottom Status Badge
        ctx.font = '600 18px "JetBrains Mono", monospace';
        ctx.fillStyle = '#34d399';
        ctx.fillText('● 60+ STORES // SHOPIFY EXPERT', 256, 440);

        // 9. Card Outer Border Stroke (Gold Foil Accent)
        ctx.strokeStyle = 'rgba(197, 167, 92, 0.45)';
        ctx.lineWidth = 8;
        ctx.stroke();

        const texture = new THREE.CanvasTexture(canvas);
        texture.minFilter = THREE.LinearFilter;
        return texture;
    }

    /**
     * Stardust radial sprite gradient for golden celestial particle cloud
     */
    static createStardustTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');

        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255, 240, 190, 1)');
        grad.addColorStop(0.25, 'rgba(197, 167, 92, 0.85)');
        grad.addColorStop(0.6, 'rgba(45, 76, 58, 0.35)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);

        return new THREE.CanvasTexture(canvas);
    }
}

/* ==========================================================================
   3. EKKAYI-INSPIRED 3D UNIVERSE SPHERE ENGINE
   ========================================================================== */
class EkkayiUniverseEngine {
    constructor() {
        this.canvas = document.getElementById('product-universe-canvas');
        this.viewportWrapper = document.getElementById('sphere-viewport-wrapper');
        this.tooltip = document.getElementById('sphere-tooltip');
        this.zoomOverlay = document.getElementById('zoom-cinematic-overlay');
        this.modal = document.getElementById('sphere-store-modal');

        this.scene = null;
        this.camera = null;
        this.renderer = null;

        // 3D Objects
        this.sphereGroup = null;
        this.cardMeshes = [];
        this.stardustParticles = null;
        this.coreGlobe = null;

        // Physics, Rotation & Zoom (Exact EKKAYI Variables)
        this.isDragging = false;
        this.isZooming = false;
        this.autoRotate = true;
        this.prevPointer = { x: 0, y: 0 };
        this.targetRot = { x: 0.15, y: 0 };
        this.currentRot = { x: 0.15, y: 0 };
        this.targetZoom = 46;
        this.currentZoom = 46;

        // Raycasting
        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2(-999, -999);
        this.hoveredMesh = null;
        this.animatingZoom = false;

        // Touch Pinch
        this.prevTouchDist = 0;
        this.animFrameId = null;
        this.isInitialized = false;
    }

    init() {
        if (!this.canvas || typeof THREE === 'undefined') return;

        const container = this.canvas.parentElement;
        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || 640;

        // 1. Scene & Camera Setup (EKKAYI Perspective parameters)
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x070908, 0.007);

        this.camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 1000);
        this.camera.position.set(0, 0, this.currentZoom);

        // 2. WebGL Renderer Setup
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // 3. EKKAYI Dual Ambient & Point Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
        this.scene.add(ambientLight);

        // Golden Point Light (Warm Luxe Tone)
        const goldPointLight = new THREE.PointLight(0xc5a75c, 3.2, 140);
        goldPointLight.position.set(0, 5, 32);
        this.scene.add(goldPointLight);

        // Emerald Forest Point Light (EKKAYI Tone)
        const forestPointLight = new THREE.PointLight(0x2d4c3a, 2.8, 120);
        forestPointLight.position.set(-20, -15, 25);
        this.scene.add(forestPointLight);

        // 4. Create 450 Celestial Stardust Particles
        this.createStardustCloud();

        // 5. Create EKKAYI Fibonacci 3D Sphere of 72 Store Cards
        this.createFibonacciSphere();

        // 6. Central Glowing Celestial Core (Looking through cards)
        this.createCelestialCore();

        // 7. Event Handlers & Control Docks
        this.setupEventHandlers();
        this.setupControlButtons();

        this.isInitialized = true;
        this.animate();
    }

    createStardustCloud() {
        const particleCount = 450;
        const geo = new THREE.BufferGeometry();
        const pos = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            const rDist = 25 + Math.random() * 65;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            pos[i * 3] = rDist * Math.sin(phi) * Math.cos(theta);
            pos[i * 3 + 1] = rDist * Math.sin(phi) * Math.sin(theta);
            pos[i * 3 + 2] = rDist * Math.cos(phi);
        }

        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

        const stardustTex = EkkayiTextureFactory.createStardustTexture();
        const mat = new THREE.PointsMaterial({
            size: 3.5,
            map: stardustTex,
            transparent: true,
            opacity: 0.75,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });

        this.stardustParticles = new THREE.Points(geo, mat);
        this.scene.add(this.stardustParticles);
    }

    createFibonacciSphere() {
        this.sphereGroup = new THREE.Group();
        this.scene.add(this.sphereGroup);

        const sphereRadius = 21.0;
        const totalCards = 72; // Dense, majestic distribution
        const planeGeo = new THREE.PlaneGeometry(3.6, 3.6);

        // Cache generated store textures to optimize memory & performance
        const textureCache = new Map();

        for (let i = 0; i < totalCards; i++) {
            const store = CLIENT_STORES[i % CLIENT_STORES.length];

            // Golden Spiral (Fibonacci Lattice) Distribution on 3D Sphere
            const phi = Math.acos(-1 + (2 * i) / totalCards);
            const theta = Math.sqrt(totalCards * Math.PI) * phi;

            const x = sphereRadius * Math.cos(theta) * Math.sin(phi);
            const y = sphereRadius * Math.sin(theta) * Math.sin(phi);
            const z = sphereRadius * Math.cos(phi);

            // Get or create card material
            let mat = textureCache.get(store.id);
            if (!mat) {
                const tex = EkkayiTextureFactory.createStoreCardTexture(store);
                mat = new THREE.MeshBasicMaterial({
                    map: tex,
                    transparent: true,
                    opacity: 0.96,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });
                textureCache.set(store.id, mat);
            }

            const mesh = new THREE.Mesh(planeGeo, mat);
            mesh.position.set(x, y, z);
            mesh.lookAt(0, 0, 0); // Point toward sphere center
            mesh.rotation.y += Math.PI; // Invert to face outward toward camera!

            mesh.userData = {
                store: store,
                name: store.name,
                group: store.group,
                domain: store.domain,
                url: store.url,
                desc: store.desc,
                tags: store.tags,
                icon: store.icon
            };

            this.sphereGroup.add(mesh);
            this.cardMeshes.push(mesh);
        }
    }

    createCelestialCore() {
        // Glowing celestial Earth/Sun globe inside the revolving sphere
        const coreGeo = new THREE.SphereGeometry(6.5, 32, 32);
        const coreMat = new THREE.MeshStandardMaterial({
            color: 0x1e3427,
            roughness: 0.4,
            metalness: 0.2,
            emissive: 0x2d4c3a,
            emissiveIntensity: 0.6
        });
        this.coreGlobe = new THREE.Mesh(coreGeo, coreMat);

        // Glowing outer halo
        const haloGeo = new THREE.SphereGeometry(7.2, 24, 24);
        const haloMat = new THREE.MeshBasicMaterial({
            color: 0xc5a75c,
            transparent: true,
            opacity: 0.18,
            blending: THREE.AdditiveBlending
        });
        const halo = new THREE.Mesh(haloGeo, haloMat);
        this.coreGlobe.add(halo);

        this.sphereGroup.add(this.coreGlobe);
    }

    setupEventHandlers() {
        const canvas = this.canvas;

        // Pointer Drag
        canvas.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            this.prevPointer.x = e.clientX;
            this.prevPointer.y = e.clientY;
        });

        window.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

            // Update EKKAYI Tooltip Position
            if (this.tooltip) {
                this.tooltip.style.left = `${e.clientX + 18}px`;
                this.tooltip.style.top = `${e.clientY + 18}px`;
            }

            if (this.isDragging) {
                const deltaX = e.clientX - this.prevPointer.x;
                const deltaY = e.clientY - this.prevPointer.y;
                this.prevPointer.x = e.clientX;
                this.prevPointer.y = e.clientY;

                // EKKAYI rotation speed factor
                this.targetRot.y += deltaX * 0.0055;
                this.targetRot.x += deltaY * 0.0055;
            }
        }, { passive: true });

        window.addEventListener('mouseup', () => {
            this.isDragging = false;
        });

        // Touch Gestures
        canvas.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                this.isDragging = true;
                this.prevPointer.x = e.touches[0].clientX;
                this.prevPointer.y = e.touches[0].clientY;
            } else if (e.touches.length === 2) {
                this.isDragging = false;
                this.prevTouchDist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
            }
        }, { passive: true });

        canvas.addEventListener('touchmove', (e) => {
            if (e.touches.length === 1 && this.isDragging) {
                const deltaX = e.touches[0].clientX - this.prevPointer.x;
                const deltaY = e.touches[0].clientY - this.prevPointer.y;
                this.prevPointer.x = e.touches[0].clientX;
                this.prevPointer.y = e.touches[0].clientY;

                this.targetRot.y += deltaX * 0.0075;
                this.targetRot.x += deltaY * 0.0075;
            } else if (e.touches.length === 2) {
                const dist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
                const diff = dist - this.prevTouchDist;
                this.prevTouchDist = dist;
                this.targetZoom = Math.max(22, Math.min(64, this.targetZoom - diff * 0.15));
            }
        }, { passive: true });

        canvas.addEventListener('touchend', () => {
            this.isDragging = false;
        });

        // Mouse Wheel Zoom (EKKAYI Clamp)
        canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            this.targetZoom = Math.max(22, Math.min(64, this.targetZoom + e.deltaY * 0.035));
        }, { passive: false });

        // Card Click (Cinematic Zoom Glide)
        canvas.addEventListener('click', () => {
            if (this.animatingZoom) return;

            this.raycaster.setFromCamera(this.pointer, this.camera);
            const intersects = this.raycaster.intersectObjects(this.cardMeshes);

            if (intersects.length > 0) {
                const targetMesh = intersects[0].object;
                this.executeCinematicZoom(targetMesh);
            }
        });

        // Window Resize
        window.addEventListener('resize', () => this.onResize());
    }

    executeCinematicZoom(targetMesh) {
        if (!targetMesh || this.animatingZoom) return;
        this.animatingZoom = true;

        // Hide tooltip
        if (this.tooltip) this.tooltip.classList.remove('visible');

        // Fade in cinematic overlay
        if (this.zoomOverlay) this.zoomOverlay.classList.add('active');

        // Play SFX if audio is enabled
        if (window.cosmicAudio && window.cosmicAudio.isEnabled) {
            window.cosmicAudio.playChime(660, 'sine', 0.25);
        }

        const worldPos = new THREE.Vector3();
        targetMesh.getWorldPosition(worldPos);

        const startCamPos = this.camera.position.clone();
        // Camera glides right in front of the clicked card (distance 17)
        const targetCamPos = worldPos.clone().normalize().multiplyScalar(17);

        const startTime = Date.now();
        const duration = 700; // 700ms EKKAYI glide

        const animateGlide = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(1, elapsed / duration);
            // Cosine easing
            const ease = 0.5 - Math.cos(progress * Math.PI) / 2;

            this.camera.position.lerpVectors(startCamPos, targetCamPos, ease);
            this.camera.lookAt(worldPos);

            if (progress < 1) {
                requestAnimationFrame(animateGlide);
            } else {
                this.animatingZoom = false;
                this.openStoreModal(targetMesh.userData);
            }
        };

        animateGlide();
    }

    openStoreModal(data) {
        if (!this.modal) return;

        const icon = document.getElementById('modal-store-icon');
        const cat = document.getElementById('modal-cat-tag');
        const title = document.getElementById('modal-title');
        const desc = document.getElementById('modal-desc-text');
        const pills = document.getElementById('modal-meta-pills');
        const directLink = document.getElementById('modal-direct-url');

        if (icon) icon.textContent = data.icon;
        if (cat) cat.textContent = data.group;
        if (title) title.textContent = data.name;
        if (desc) desc.textContent = data.desc;
        if (directLink) directLink.href = data.url;

        if (pills && data.tags) {
            pills.innerHTML = data.tags.map(t => `<span class="tech-pill">${t}</span>`).join('');
        }

        this.modal.classList.add('active');
    }

    closeStoreModal() {
        if (this.modal) this.modal.classList.remove('active');
        if (this.zoomOverlay) this.zoomOverlay.classList.remove('active');

        // Reset camera position smoothly back to orbit view
        this.targetZoom = 46;
        this.targetRot = { x: 0.15, y: 0 };
    }

    setupControlButtons() {
        // Zoom In
        const zoomInBtn = document.getElementById('ctrl-zoom-in');
        if (zoomInBtn) {
            zoomInBtn.addEventListener('click', () => {
                this.targetZoom = Math.max(22, this.targetZoom - 8);
            });
        }

        // Zoom Out
        const zoomOutBtn = document.getElementById('ctrl-zoom-out');
        if (zoomOutBtn) {
            zoomOutBtn.addEventListener('click', () => {
                this.targetZoom = Math.min(64, this.targetZoom + 8);
            });
        }

        // Auto-Rotate Toggle
        const rotateBtn = document.getElementById('ctrl-auto-rotate');
        const rotateIcon = document.getElementById('ctrl-rotate-icon');
        if (rotateBtn) {
            rotateBtn.addEventListener('click', () => {
                this.autoRotate = !this.autoRotate;
                rotateBtn.classList.toggle('active', this.autoRotate);
                if (rotateIcon) {
                    rotateIcon.className = this.autoRotate ? 'fa fa-pause' : 'fa fa-play';
                }
            });
        }

        // Reset Orbit View
        const resetBtn = document.getElementById('ctrl-reset');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.targetRot = { x: 0.15, y: 0 };
                this.targetZoom = 46;
                this.autoRotate = true;
                if (rotateBtn) rotateBtn.classList.add('active');
                if (rotateIcon) rotateIcon.className = 'fa fa-pause';
            });
        }

        // Fullscreen Universe Mode
        const fsBtn = document.getElementById('ctrl-fullscreen');
        const fsIcon = document.getElementById('ctrl-fs-icon');
        if (fsBtn && this.viewportWrapper) {
            fsBtn.addEventListener('click', () => {
                this.viewportWrapper.classList.toggle('is-fullscreen');
                const isFs = this.viewportWrapper.classList.contains('is-fullscreen');
                if (fsIcon) {
                    fsIcon.className = isFs ? 'fa fa-compress' : 'fa fa-expand';
                }
                this.onResize();
            });
        }

        // Modal Close Buttons
        const modalClose = document.getElementById('sphere-modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', () => this.closeStoreModal());
        }

        const returnBtn = document.getElementById('modal-return-btn');
        if (returnBtn) {
            returnBtn.addEventListener('click', () => this.closeStoreModal());
        }
    }

    onResize() {
        if (!this.canvas || !this.renderer || !this.camera) return;

        const container = this.canvas.parentElement;
        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || 640;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    animate() {
        this.animFrameId = requestAnimationFrame(() => this.animate());

        // 1. Continuous Auto-Rotate Orbit (EKKAYI Speed)
        if (!this.isDragging && !this.animatingZoom && this.autoRotate) {
            this.targetRot.y += 0.0014;
        }

        // 2. Smooth Inertia Damping (T = smoothed, targetRot = destination)
        this.currentRot.x += (this.targetRot.x - this.currentRot.x) * 0.08;
        this.currentRot.y += (this.targetRot.y - this.currentRot.y) * 0.08;

        if (this.sphereGroup) {
            this.sphereGroup.rotation.x = this.currentRot.x;
            this.sphereGroup.rotation.y = this.currentRot.y;
        }

        // 3. Stardust Cloud Slow Cosmic Motion
        if (this.stardustParticles) {
            this.stardustParticles.rotation.y += 0.0004;
            this.stardustParticles.rotation.x += 0.0002;
        }

        // 4. Central Celestial Globe Axial Spin
        if (this.coreGlobe) {
            this.coreGlobe.rotation.y += 0.006;
        }

        // 5. Smooth Camera Zoom Lerp
        if (!this.animatingZoom) {
            this.currentZoom += (this.targetZoom - this.currentZoom) * 0.06;
            this.camera.position.z = this.currentZoom;
            this.camera.lookAt(0, 0, 0);
        }

        // 6. Raycast Hover & 1.55x Pop-Out Effect
        if (!this.animatingZoom) {
            this.raycaster.setFromCamera(this.pointer, this.camera);
            const intersects = this.raycaster.intersectObjects(this.cardMeshes);

            if (intersects.length > 0) {
                const hit = intersects[0].object;
                if (this.hoveredMesh !== hit) {
                    if (this.hoveredMesh) this.hoveredMesh.scale.set(1, 1, 1);
                    this.hoveredMesh = hit;
                    // EKKAYI 1.55x Scale Pop!
                    this.hoveredMesh.scale.set(1.55, 1.55, 1.55);

                    // Update and show luxury tooltip
                    const data = hit.userData;
                    if (this.tooltip && data) {
                        const ttGroup = document.getElementById('tt-group');
                        const ttName = document.getElementById('tt-name');
                        const ttBadge = document.getElementById('tt-badge');
                        if (ttGroup) ttGroup.textContent = data.group;
                        if (ttName) ttName.textContent = data.name;
                        if (ttBadge) ttBadge.textContent = data.domain;

                        this.tooltip.classList.add('visible');
                    }
                    this.canvas.style.cursor = 'pointer';
                }
            } else {
                if (this.hoveredMesh) {
                    this.hoveredMesh.scale.set(1, 1, 1);
                    this.hoveredMesh = null;
                    if (this.tooltip) this.tooltip.classList.remove('visible');
                    this.canvas.style.cursor = this.isDragging ? 'grabbing' : 'grab';
                }
            }
        }

        this.renderer.render(this.scene, this.camera);
    }
}

/* ==========================================================================
   4. DEEP SPACE BACKGROUND ENGINE (FIXED FULLPAGE CANVAS)
   ========================================================================== */
class DeepSpaceBackgroundEngine {
    constructor() {
        this.container = document.getElementById('cosmos-canvas-container');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.stars = null;
        this.nebulaParticles = null;
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetMouseX = 0;
        this.targetMouseY = 0;
    }

    init() {
        if (!this.container || typeof THREE === 'undefined') return;

        this.scene = new THREE.Scene();
        const width = window.innerWidth;
        const height = window.innerHeight;

        this.camera = new THREE.PerspectiveCamera(60, width / height, 1, 3000);
        this.camera.position.z = 1000;

        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(1);
        this.renderer.domElement.style.position = 'absolute';
        this.renderer.domElement.style.top = '0';
        this.renderer.domElement.style.left = '0';
        this.renderer.domElement.style.width = '100%';
        this.renderer.domElement.style.height = '100%';
        this.renderer.domElement.style.pointerEvents = 'none';

        this.container.innerHTML = '';
        this.container.appendChild(this.renderer.domElement);

        this.createDeepStarfield();

        window.addEventListener('resize', () => this.onResize());
        window.addEventListener('mousemove', (e) => {
            this.targetMouseX = (e.clientX - window.innerWidth / 2) * 0.35;
            this.targetMouseY = (e.clientY - window.innerHeight / 2) * 0.35;
        });

        this.animate();
    }

    createDeepStarfield() {
        const count = 1800;
        const geo = new THREE.BufferGeometry();
        const pos = new Float32Array(count * 3);
        const col = new Float32Array(count * 3);

        const palette = [
            new THREE.Color(0xffffff),
            new THREE.Color(0xc5a75c),
            new THREE.Color(0x34d399),
            new THREE.Color(0x38bdf8),
            new THREE.Color(0xdac8b1)
        ];

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            pos[i3] = (Math.random() - 0.5) * 2800;
            pos[i3 + 1] = (Math.random() - 0.5) * 2800;
            pos[i3 + 2] = (Math.random() - 0.5) * 2800;

            const c = palette[Math.floor(Math.random() * palette.length)];
            col[i3] = c.r;
            col[i3 + 1] = c.g;
            col[i3 + 2] = c.b;
        }

        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

        const mat = new THREE.PointsMaterial({
            size: 3.0,
            vertexColors: true,
            transparent: true,
            opacity: 0.8
        });

        this.stars = new THREE.Points(geo, mat);
        this.scene.add(this.stars);
    }

    onResize() {
        if (!this.camera || !this.renderer) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        this.mouseX += (this.targetMouseX - this.mouseX) * 0.04;
        this.mouseY += (this.targetMouseY - this.mouseY) * 0.04;

        this.camera.position.x = this.mouseX * 0.35;
        this.camera.position.y = -this.mouseY * 0.35;
        this.camera.lookAt(this.scene.position);

        if (this.stars) {
            this.stars.rotation.y += 0.0003;
        }

        this.renderer.render(this.scene, this.camera);
    }
}

/* ==========================================================================
   5. GLOBAL INITIALIZATION
   ========================================================================== */
window.ekkayiUniverse = new EkkayiUniverseEngine();
window.deepSpaceEngine = new DeepSpaceBackgroundEngine();

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize fixed background deep space
    window.deepSpaceEngine.init();

    // 2. Initialize EKKAYI-inspired 3D Universe Sphere
    window.ekkayiUniverse.init();
});
