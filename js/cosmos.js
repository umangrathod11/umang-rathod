/**
 * 3D COSMOS UNIVERSE ENGINE
 * Powered by Three.js WebGL with Particle Starfields,
 * Orbiting Planetary Systems, Hyperdrive Warp Speed, and Interactive Parallax.
 */

class CosmosEngine {
    constructor() {
        this.container = document.getElementById('cosmos-canvas-container');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.stars = null;
        this.starGeometry = null;
        this.starMaterials = [];
        this.planets = [];
        this.meteors = [];
        this.constellationLines = null;
        this.warpActive = false;
        this.warpSpeed = 0;
        this.targetWarpSpeed = 0;
        this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
        this.raycaster = null;
        this.mouseVec = null;
        this.clock = null;
        this.themeColor = 0x8b5cf6; // Cosmic Violet
        this.planetData = [
            {
                name: 'Planet React',
                category: 'Frontend Core',
                description: 'Component architecture, Virtual DOM mastery, Hooks, Next.js, and state management systems.',
                color: 0x00d8ff,
                size: 3.2,
                orbitRadius: 42,
                orbitSpeed: 0.35,
                angle: 0.5,
                rings: true,
                ringColor: 0x00d8ff,
                tech: ['React 18+', 'Next.js', 'Redux', 'Zustand', 'Context API', 'Vite']
            },
            {
                name: 'Planet Shopify',
                category: 'E-Commerce Nexus',
                description: 'Custom liquid themes, storefront API, app integrations, performance optimization, and conversion UX.',
                color: 0x10b981,
                size: 2.8,
                orbitRadius: 65,
                orbitSpeed: 0.22,
                angle: 2.2,
                rings: false,
                hasMoon: true,
                tech: ['Shopify Liquid', 'Storefront API', 'Theme Customization', 'Checkout Extensibility', 'SEO']
            },
            {
                name: 'Planet JavaScript',
                category: 'Engine & Logic',
                description: 'Modern ES6+, Asynchronous programming, DOM manipulation, Web APIs, and Node/Express architectures.',
                color: 0xf59e0b,
                size: 2.6,
                orbitRadius: 90,
                orbitSpeed: 0.16,
                angle: 4.1,
                rings: true,
                ringColor: 0xfbbf24,
                tech: ['ES6+ / Modern JS', 'Async / Await', 'Web Audio API', 'Canvas / WebGL', 'RESTful APIs']
            },
            {
                name: 'Planet UI / UX',
                category: 'Design & Visuals',
                description: 'Glassmorphic motion systems, responsive micro-interactions, accessibility, Figma to pixel-perfect code.',
                color: 0xec4899,
                size: 3.0,
                orbitRadius: 115,
                orbitSpeed: 0.11,
                angle: 5.4,
                rings: true,
                ringColor: 0xf472b6,
                tech: ['Modern CSS3', 'Tailwind CSS', 'Figma', 'Micro-Animations', 'Responsive Layouts']
            }
        ];
    }

    init() {
        if (!this.container) return;

        // Check if Three.js is loaded
        if (typeof THREE === 'undefined') {
            console.warn('Three.js not loaded, loading fallback space canvas...');
            this.initFallbackCanvas();
            return;
        }

        try {
            // Scene & Camera
            this.scene = new THREE.Scene();
            this.scene.fog = new THREE.FogExp2(0x060714, 0.0035);

            this.camera = new THREE.PerspectiveCamera(
                60,
                window.innerWidth / window.innerHeight,
                0.1,
                2000
            );
            this.camera.position.z = 85;
            this.camera.position.y = 12;

            // WebGL Renderer
            this.renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance'
            });
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
            this.renderer.toneMappingExposure = 1.2;
            this.container.appendChild(this.renderer.domElement);

            this.clock = new THREE.Clock();
            this.raycaster = new THREE.Raycaster();
            this.mouseVec = new THREE.Vector2();

            // Build Space Objects
            this.createLighting();
            this.createStarfield();
            this.createCentralStar();
            this.createPlanetarySystem();
            this.createNebulaParticles();
            this.createMeteorPool();

            // Event Listeners
            this.setupEventListeners();

            // Start Render Loop
            this.animate();
        } catch (err) {
            console.error('Error initializing 3D WebGL cosmos:', err);
            this.initFallbackCanvas();
        }
    }

    createLighting() {
        const ambientLight = new THREE.AmbientLight(0x221a36, 1.5);
        this.scene.add(ambientLight);

        const coreLight = new THREE.PointLight(0x8b5cf6, 4, 300, 1.2);
        coreLight.position.set(0, 0, 0);
        this.scene.add(coreLight);

        const cyanFill = new THREE.PointLight(0x06b6d4, 2, 250);
        cyanFill.position.set(60, 40, 50);
        this.scene.add(cyanFill);

        const amberFill = new THREE.PointLight(0xf59e0b, 1.5, 200);
        amberFill.position.set(-60, -30, 40);
        this.scene.add(amberFill);
    }

    createStarfield() {
        const starCount = 3200;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);
        const sizes = new Float32Array(starCount);

        const palette = [
            new THREE.Color(0xffffff),
            new THREE.Color(0xa78bfa), // Light violet
            new THREE.Color(0x67e8f9), // Cyan
            new THREE.Color(0xfde047), // Pale yellow
            new THREE.Color(0xf472b6)  // Pink
        ];

        for (let i = 0; i < starCount; i++) {
            const i3 = i * 3;
            // Distribute stars in spherical shell around universe
            const radius = 50 + Math.random() * 550;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(Math.random() * 2 - 1);

            positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i3 + 2] = radius * Math.cos(phi);

            const color = palette[Math.floor(Math.random() * palette.length)];
            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;

            sizes[i] = Math.random() * 2.5 + 0.8;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        // Star texture generation via canvas
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, 'rgba(255,255,255,1)');
        gradient.addColorStop(0.2, 'rgba(230,240,255,0.8)');
        gradient.addColorStop(0.6, 'rgba(160,180,255,0.2)');
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 32, 32);

        const starTexture = new THREE.CanvasTexture(canvas);

        const material = new THREE.PointsMaterial({
            size: 2.2,
            map: starTexture,
            vertexColors: true,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.starGeometry = geometry;
        this.stars = new THREE.Points(geometry, material);
        this.scene.add(this.stars);
    }

    createCentralStar() {
        // Core Sun / Singularity
        const coreGeo = new THREE.SphereGeometry(6.5, 32, 32);
        const coreMat = new THREE.MeshBasicMaterial({
            color: 0x8b5cf6,
            wireframe: false
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        coreMesh.position.set(0, 0, 0);

        // Core Glowing Aura Rings
        const ringGeo1 = new THREE.TorusGeometry(8.5, 0.25, 16, 64);
        const ringMat1 = new THREE.MeshBasicMaterial({
            color: 0x06b6d4,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });
        const auraRing1 = new THREE.Mesh(ringGeo1, ringMat1);
        auraRing1.rotation.x = Math.PI / 3;

        const ringGeo2 = new THREE.TorusGeometry(10.2, 0.2, 16, 64);
        const ringMat2 = new THREE.MeshBasicMaterial({
            color: 0xec4899,
            transparent: true,
            opacity: 0.5,
            blending: THREE.AdditiveBlending
        });
        const auraRing2 = new THREE.Mesh(ringGeo2, ringMat2);
        auraRing2.rotation.y = Math.PI / 4;

        const centralGroup = new THREE.Group();
        centralGroup.add(coreMesh);
        centralGroup.add(auraRing1);
        centralGroup.add(auraRing2);
        this.centralStar = centralGroup;
        this.scene.add(centralGroup);
    }

    createPlanetarySystem() {
        this.planetData.forEach((p, idx) => {
            const planetGroup = new THREE.Group();

            // Orbit trajectory ring guide
            const orbitCurve = new THREE.EllipseCurve(
                0, 0,
                p.orbitRadius, p.orbitRadius,
                0, 2 * Math.PI,
                false, 0
            );
            const orbitPoints = orbitCurve.getPoints(128);
            const orbitGeo = new THREE.BufferGeometry().setFromPoints(
                orbitPoints.map(pt => new THREE.Vector3(pt.x, 0, pt.y))
            );
            const orbitMat = new THREE.LineBasicMaterial({
                color: p.color,
                transparent: true,
                opacity: 0.18,
                blending: THREE.AdditiveBlending
            });
            const orbitLine = new THREE.Line(orbitGeo, orbitMat);
            this.scene.add(orbitLine);

            // Planet Body Mesh
            const sphereGeo = new THREE.SphereGeometry(p.size, 32, 32);
            const sphereMat = new THREE.MeshStandardMaterial({
                color: p.color,
                roughness: 0.35,
                metalness: 0.65,
                emissive: p.color,
                emissiveIntensity: 0.35
            });
            const planetMesh = new THREE.Mesh(sphereGeo, sphereMat);
            planetMesh.userData = { ...p, index: idx };

            // Atmosphere Glow Mesh
            const glowGeo = new THREE.SphereGeometry(p.size * 1.25, 24, 24);
            const glowMat = new THREE.MeshBasicMaterial({
                color: p.color,
                transparent: true,
                opacity: 0.25,
                blending: THREE.AdditiveBlending,
                side: THREE.BackSide
            });
            const glowMesh = new THREE.Mesh(glowGeo, glowMat);
            planetMesh.add(glowMesh);

            // Planetary Rings (if applicable)
            if (p.rings) {
                const ringGeometry = new THREE.RingGeometry(p.size * 1.45, p.size * 2.3, 48);
                const ringMaterial = new THREE.MeshBasicMaterial({
                    color: p.ringColor || p.color,
                    side: THREE.DoubleSide,
                    transparent: true,
                    opacity: 0.55,
                    blending: THREE.AdditiveBlending
                });
                const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
                ringMesh.rotation.x = Math.PI / 2.4;
                planetMesh.add(ringMesh);
            }

            // Orbiting Moon (for Shopify / E-Commerce)
            if (p.hasMoon) {
                const moonGeo = new THREE.SphereGeometry(0.8, 16, 16);
                const moonMat = new THREE.MeshStandardMaterial({
                    color: 0xffffff,
                    emissive: 0x10b981,
                    emissiveIntensity: 0.4
                });
                const moonMesh = new THREE.Mesh(moonGeo, moonMat);
                moonMesh.position.set(p.size * 2.1, 0.5, 0);
                planetMesh.add(moonMesh);
                planetGroup.userData.moon = moonMesh;
            }

            planetGroup.add(planetMesh);
            planetGroup.userData = { ...p, mesh: planetMesh, currentAngle: p.angle };
            this.scene.add(planetGroup);
            this.planets.push(planetGroup);
        });
    }

    createNebulaParticles() {
        const nebulaCount = 600;
        const geo = new THREE.BufferGeometry();
        const positions = new Float32Array(nebulaCount * 3);
        const colors = new Float32Array(nebulaCount * 3);

        for (let i = 0; i < nebulaCount; i++) {
            const i3 = i * 3;
            positions[i3] = (Math.random() - 0.5) * 350;
            positions[i3 + 1] = (Math.random() - 0.5) * 180;
            positions[i3 + 2] = (Math.random() - 0.5) * 350;

            const isCyan = Math.random() > 0.5;
            colors[i3] = isCyan ? 0.05 : 0.55;
            colors[i3 + 1] = isCyan ? 0.7 : 0.2;
            colors[i3 + 2] = 0.95;
        }

        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const mat = new THREE.PointsMaterial({
            size: 14,
            vertexColors: true,
            transparent: true,
            opacity: 0.12,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.nebula = new THREE.Points(geo, mat);
        this.scene.add(this.nebula);
    }

    createMeteorPool() {
        // Pool of shooting stars
        for (let i = 0; i < 4; i++) {
            const lineGeo = new THREE.BufferGeometry();
            const positions = new Float32Array(6);
            lineGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

            const lineMat = new THREE.LineBasicMaterial({
                color: 0xa5f3fc,
                transparent: true,
                opacity: 0,
                blending: THREE.AdditiveBlending
            });

            const meteor = new THREE.Line(lineGeo, lineMat);
            meteor.userData = {
                active: false,
                progress: 0,
                speed: 0.02,
                start: new THREE.Vector3(),
                dir: new THREE.Vector3()
            };
            this.scene.add(meteor);
            this.meteors.push(meteor);
        }
    }

    spawnMeteor() {
        const meteor = this.meteors.find(m => !m.userData.active);
        if (!meteor) return;

        const startX = (Math.random() - 0.5) * 200;
        const startY = 60 + Math.random() * 50;
        const startZ = (Math.random() - 0.5) * 150;

        meteor.userData.start.set(startX, startY, startZ);
        meteor.userData.dir.set(-1.2 - Math.random() * 0.8, -1.0 - Math.random() * 0.5, (Math.random() - 0.5) * 0.5).normalize();
        meteor.userData.progress = 0;
        meteor.userData.speed = 0.025 + Math.random() * 0.03;
        meteor.userData.active = true;
    }

    updateMeteors() {
        // Random chance to spawn meteor
        if (Math.random() < 0.015) {
            this.spawnMeteor();
        }

        this.meteors.forEach(m => {
            if (!m.userData.active) return;

            m.userData.progress += m.userData.speed;
            const currentHead = m.userData.start.clone().addScaledVector(m.userData.dir, m.userData.progress * 180);
            const currentTail = m.userData.start.clone().addScaledVector(m.userData.dir, Math.max(0, m.userData.progress - 0.15) * 180);

            const pos = m.geometry.attributes.position.array;
            pos[0] = currentTail.x;
            pos[1] = currentTail.y;
            pos[2] = currentTail.z;
            pos[3] = currentHead.x;
            pos[4] = currentHead.y;
            pos[5] = currentHead.z;
            m.geometry.attributes.position.needsUpdate = true;

            const alpha = Math.sin(m.userData.progress * Math.PI);
            m.material.opacity = alpha * 0.9;

            if (m.userData.progress >= 1.0) {
                m.userData.active = false;
                m.material.opacity = 0;
            }
        });
    }

    setupEventListeners() {
        window.addEventListener('resize', () => this.onResize());

        // Mouse Parallax & Gyroscope
        window.addEventListener('mousemove', (e) => {
            this.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
            this.mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
            this.mouseVec.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouseVec.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        // Touch parallax
        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                this.mouse.targetX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
                this.mouse.targetY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
            }
        }, { passive: true });

        // Planet Click Raycasting
        window.addEventListener('click', (e) => {
            // Ignore clicks on buttons/interactive DOM elements
            if (e.target.closest('button, a, input, textarea, .modal, .hud-nav, .theme-btn')) return;

            if (this.camera && this.raycaster) {
                this.raycaster.setFromCamera(this.mouseVec, this.camera);
                const meshes = this.planets.map(p => p.userData.mesh);
                const intersects = this.raycaster.intersectObjects(meshes);

                if (intersects.length > 0) {
                    const hit = intersects[0].object;
                    if (hit.userData && hit.userData.name) {
                        this.openPlanetModal(hit.userData);
                        if (window.cosmicAudio) window.cosmicAudio.playClick();
                    }
                }
            }
        });
    }

    onResize() {
        if (!this.camera || !this.renderer) return;
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    toggleWarp(state) {
        if (typeof state === 'boolean') {
            this.warpActive = state;
        } else {
            this.warpActive = !this.warpActive;
        }

        this.targetWarpSpeed = this.warpActive ? 1.0 : 0.0;

        if (this.warpActive && window.cosmicAudio) {
            window.cosmicAudio.playWarp();
        }

        // Return button state
        return this.warpActive;
    }

    setThemeColor(colorHex) {
        this.themeColor = colorHex;
        if (this.centralStar && this.centralStar.children[0]) {
            this.centralStar.children[0].material.color.setHex(colorHex);
        }
    }

    openPlanetModal(planetInfo) {
        const modal = document.getElementById('planet-modal');
        if (!modal) return;

        const title = document.getElementById('planet-modal-title');
        const category = document.getElementById('planet-modal-category');
        const desc = document.getElementById('planet-modal-desc');
        const techList = document.getElementById('planet-modal-tech');

        if (title) title.innerText = planetInfo.name;
        if (category) category.innerText = planetInfo.category;
        if (desc) desc.innerText = planetInfo.description;
        if (techList && planetInfo.tech) {
            techList.innerHTML = planetInfo.tech.map(t => `<span class="tech-pill">${t}</span>`).join('');
        }

        modal.classList.add('active');
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const delta = this.clock ? this.clock.getDelta() : 0.016;
        const time = this.clock ? this.clock.getElapsedTime() : Date.now() * 0.001;

        // Smooth mouse damping
        this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
        this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

        // Smooth warp speed lerp
        this.warpSpeed += (this.targetWarpSpeed - this.warpSpeed) * 0.08;

        // Starfield rotation & Warp stretch
        if (this.stars) {
            const rotSpeed = 0.03 + this.warpSpeed * 0.4;
            this.stars.rotation.y = time * rotSpeed;
            this.stars.rotation.x = this.mouse.y * 0.15;

            // Warp effect on star positions
            const positions = this.starGeometry.attributes.position.array;
            const starCount = positions.length / 3;

            for (let i = 0; i < starCount; i++) {
                const i3 = i * 3;
                if (this.warpSpeed > 0.01) {
                    positions[i3 + 2] += (this.warpSpeed * 22);
                    if (positions[i3 + 2] > 200) {
                        positions[i3 + 2] = -400;
                    }
                }
            }
            if (this.warpSpeed > 0.01) {
                this.starGeometry.attributes.position.needsUpdate = true;
            }
        }

        // Camera Dynamics (Parallax + Scroll Offset + Warp FOV)
        if (this.camera) {
            const targetCamX = this.mouse.x * 16;
            const targetCamY = 12 - this.mouse.y * 10;
            this.camera.position.x += (targetCamX - this.camera.position.x) * 0.04;
            this.camera.position.y += (targetCamY - this.camera.position.y) * 0.04;

            // Dynamic Camera FOV during warp
            const targetFOV = 60 + this.warpSpeed * 28;
            if (Math.abs(this.camera.fov - targetFOV) > 0.1) {
                this.camera.fov += (targetFOV - this.camera.fov) * 0.1;
                this.camera.updateProjectionMatrix();
            }

            this.camera.lookAt(0, 0, 0);
        }

        // Rotate Central Core
        if (this.centralStar) {
            this.centralStar.rotation.y = time * 0.2;
            this.centralStar.children[1].rotation.z = time * 0.4;
            this.centralStar.children[2].rotation.x = time * 0.3;
        }

        // Orbit Planetary System
        this.planets.forEach((pGroup) => {
            const data = pGroup.userData;
            data.currentAngle += delta * data.orbitSpeed * (1 + this.warpSpeed * 2);

            const x = Math.cos(data.currentAngle) * data.orbitRadius;
            const z = Math.sin(data.currentAngle) * data.orbitRadius;
            const y = Math.sin(data.currentAngle * 2) * (data.orbitRadius * 0.12);

            pGroup.position.set(x, y, z);

            // Self-rotation of planet
            if (data.mesh) {
                data.mesh.rotation.y += delta * 0.8;
            }
            // Rotate moon if present
            if (data.moon) {
                data.moon.position.x = Math.cos(time * 2.5) * (data.size * 2.2);
                data.moon.position.z = Math.sin(time * 2.5) * (data.size * 2.2);
            }
        });

        // Rotate Nebula Dust
        if (this.nebula) {
            this.nebula.rotation.y = -time * 0.015;
        }

        // Update Meteors / Shooting Stars
        this.updateMeteors();

        // Render Scene
        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }

    // High performance 2D Canvas Fallback if WebGL/Three is disabled
    initFallbackCanvas() {
        const canvas = document.createElement('canvas');
        canvas.id = 'fallback-canvas';
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.zIndex = '-1';
        canvas.style.pointerEvents = 'none';
        this.container.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const stars = Array.from({ length: 250 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.8 + 0.5,
            alpha: Math.random(),
            speed: Math.random() * 0.4 + 0.1
        }));

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const drawFallback = () => {
            ctx.fillStyle = '#060714';
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = '#ffffff';
            stars.forEach(s => {
                s.y -= s.speed;
                if (s.y < 0) s.y = height;
                ctx.globalAlpha = s.alpha;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
                ctx.fill();
            });

            requestAnimationFrame(drawFallback);
        };
        drawFallback();
    }
}

// Global cosmos engine instance
window.cosmosEngine = new CosmosEngine();
document.addEventListener('DOMContentLoaded', () => {
    window.cosmosEngine.init();
});
