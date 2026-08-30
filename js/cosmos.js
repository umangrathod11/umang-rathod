/**
 * HIGH-PERFORMANCE THREE.JS 3D UNIVERSE & COSMIC NEBULA ENGINE
 * Deep space 3D starfield, rotating stellar nebulae, and interactive mouse parallax.
 */

class UniverseCosmosEngine {
    constructor() {
        this.container = document.getElementById('cosmos-canvas-container');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.stars = null;
        this.nebulaParticles = null;
        this.galaxyRings = null;
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetMouseX = 0;
        this.targetMouseY = 0;
        this.clock = null;
        this.isInitialized = false;
    }

    init() {
        if (!this.container || typeof THREE === 'undefined') {
            console.warn('Three.js or cosmos-canvas-container not found. Initializing canvas fallback.');
            this.init2DFallback();
            return;
        }

        this.clock = new THREE.Clock();

        // 1. Scene Setup
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x060910, 0.0008);

        // 2. Camera Setup
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(60, width / height, 1, 3000);
        this.camera.position.z = 1000;

        // 3. WebGL Renderer
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.domElement.style.position = 'absolute';
        this.renderer.domElement.style.top = '0';
        this.renderer.domElement.style.left = '0';
        this.renderer.domElement.style.width = '100%';
        this.renderer.domElement.style.height = '100%';
        this.renderer.domElement.style.pointerEvents = 'none';

        this.container.innerHTML = '';
        this.container.appendChild(this.renderer.domElement);

        // 4. Create 3D Cosmos Layers
        this.createDeepStarfield();
        this.createNebulaCloud();
        this.createCosmicRing();

        // 5. Event Listeners
        window.addEventListener('resize', () => this.onWindowResize());
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));

        this.isInitialized = true;
        this.animate();
    }

    createDeepStarfield() {
        const starCount = 2500;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);

        const colorPalette = [
            new THREE.Color(0xffffff), // White
            new THREE.Color(0x34d399), // Emerald Shopify Glow
            new THREE.Color(0x38bdf8), // Cyan Tech Glow
            new THREE.Color(0x818cf8), // Indigo Coder Glow
            new THREE.Color(0xfbbf24)  // Amber Warmth
        ];

        for (let i = 0; i < starCount; i++) {
            const i3 = i * 3;
            // Distribute stars in 3D sphere
            positions[i3] = (Math.random() - 0.5) * 2800;
            positions[i3 + 1] = (Math.random() - 0.5) * 2800;
            positions[i3 + 2] = (Math.random() - 0.5) * 2800;

            const chosenColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            colors[i3] = chosenColor.r;
            colors[i3 + 1] = chosenColor.g;
            colors[i3 + 2] = chosenColor.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        // Create soft circular star texture
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.7)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 32, 32);

        const texture = new THREE.CanvasTexture(canvas);

        const material = new THREE.PointsMaterial({
            size: 3.5,
            vertexColors: true,
            map: texture,
            transparent: true,
            opacity: 0.85,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.stars = new THREE.Points(geometry, material);
        this.scene.add(this.stars);
    }

    createNebulaCloud() {
        const nebulaCount = 600;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(nebulaCount * 3);
        const colors = new Float32Array(nebulaCount * 3);

        const nebulaColors = [
            new THREE.Color(0x10b981), // Emerald
            new THREE.Color(0x06b6d4), // Cyan
            new THREE.Color(0x6366f1)  // Indigo
        ];

        for (let i = 0; i < nebulaCount; i++) {
            const i3 = i * 3;
            const radius = Math.random() * 900 + 100;
            const theta = Math.random() * Math.PI * 2;
            const phi = (Math.random() - 0.5) * Math.PI;

            positions[i3] = radius * Math.cos(theta) * Math.cos(phi);
            positions[i3 + 1] = radius * Math.sin(phi) * 0.4;
            positions[i3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

            const col = nebulaColors[Math.floor(Math.random() * nebulaColors.length)];
            colors[i3] = col.r;
            colors[i3 + 1] = col.g;
            colors[i3 + 2] = col.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        // Soft cloud sprite
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.25)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);

        const texture = new THREE.CanvasTexture(canvas);

        const material = new THREE.PointsMaterial({
            size: 45,
            vertexColors: true,
            map: texture,
            transparent: true,
            opacity: 0.22,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.nebulaParticles = new THREE.Points(geometry, material);
        this.scene.add(this.nebulaParticles);
    }

    createCosmicRing() {
        const ringCount = 800;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(ringCount * 3);
        const colors = new Float32Array(ringCount * 3);

        const color1 = new THREE.Color(0x34d399);
        const color2 = new THREE.Color(0x38bdf8);

        for (let i = 0; i < ringCount; i++) {
            const i3 = i * 3;
            const angle = (i / ringCount) * Math.PI * 2;
            const distance = 650 + (Math.random() - 0.5) * 120;

            positions[i3] = Math.cos(angle) * distance;
            positions[i3 + 1] = (Math.random() - 0.5) * 40;
            positions[i3 + 2] = Math.sin(angle) * distance;

            const mixed = color1.clone().lerp(color2, Math.random());
            colors[i3] = mixed.r;
            colors[i3 + 1] = mixed.g;
            colors[i3 + 2] = mixed.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 2.2,
            vertexColors: true,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.galaxyRings = new THREE.Points(geometry, material);
        this.galaxyRings.rotation.x = Math.PI / 4;
        this.scene.add(this.galaxyRings);
    }

    onMouseMove(e) {
        this.targetMouseX = (e.clientX - window.innerWidth / 2) * 0.4;
        this.targetMouseY = (e.clientY - window.innerHeight / 2) * 0.4;
    }

    onWindowResize() {
        if (!this.camera || !this.renderer) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const delta = this.clock ? this.clock.getDelta() : 0.016;

        // Smooth mouse parallax damping
        this.mouseX += (this.targetMouseX - this.mouseX) * 0.04;
        this.mouseY += (this.targetMouseY - this.mouseY) * 0.04;

        this.camera.position.x = this.mouseX * 0.5;
        this.camera.position.y = -this.mouseY * 0.5;
        this.camera.lookAt(this.scene.position);

        // Slow rotations
        if (this.stars) {
            this.stars.rotation.y += 0.0003;
            this.stars.rotation.x += 0.0001;
        }

        if (this.nebulaParticles) {
            this.nebulaParticles.rotation.y += 0.0006;
            this.nebulaParticles.rotation.z += 0.0002;
        }

        if (this.galaxyRings) {
            this.galaxyRings.rotation.z += 0.001;
        }

        this.renderer.render(this.scene, this.camera);
    }

    init2DFallback() {
        // Fallback 2D canvas if WebGL fails
        const canvas = document.createElement('canvas');
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        this.container.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const stars = [];
        for (let i = 0; i < 200; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                alpha: Math.random()
            });
        }

        function drawFallback() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#ffffff';
            stars.forEach(s => {
                ctx.globalAlpha = s.alpha;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
                ctx.fill();
            });
            requestAnimationFrame(drawFallback);
        }
        drawFallback();
    }
}

// Global initialization
window.cosmosEngine = new UniverseCosmosEngine();
document.addEventListener('DOMContentLoaded', () => {
    window.cosmosEngine.init();
});
