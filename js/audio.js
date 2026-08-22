/**
 * COSMIC AUDIO ENGINE (Procedural Web Audio API)
 * Generates ambient space drones, sci-fi UI clicks, warp whooshes, and chimes
 * without requiring any external MP3/audio files.
 */

class CosmicAudio {
    constructor() {
        this.ctx = null;
        this.isEnabled = false;
        this.ambientGain = null;
        this.ambientOsc1 = null;
        this.ambientOsc2 = null;
        this.ambientLfo = null;
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                this.ctx = new AudioContext();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggle() {
        this.init();
        if (!this.ctx) return false;

        this.isEnabled = !this.isEnabled;
        if (this.isEnabled) {
            this.startAmbient();
            this.playChime(520, 'sine', 0.15);
        } else {
            this.stopAmbient();
        }
        return this.isEnabled;
    }

    startAmbient() {
        if (!this.ctx || !this.isEnabled) return;
        try {
            // Low drone synthesizer (Space Ambient Hum)
            this.ambientGain = this.ctx.createGain();
            this.ambientGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
            this.ambientGain.gain.exponentialRampToValueAtTime(0.04, this.ctx.currentTime + 3);

            // Sub bass oscillator
            this.ambientOsc1 = this.ctx.createOscillator();
            this.ambientOsc1.type = 'sine';
            this.ambientOsc1.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note

            // Ethereal chord oscillator
            this.ambientOsc2 = this.ctx.createOscillator();
            this.ambientOsc2.type = 'triangle';
            this.ambientOsc2.frequency.setValueAtTime(110, this.ctx.currentTime); // A2 note

            // LFO for slow cosmic modulation
            this.ambientLfo = this.ctx.createOscillator();
            this.ambientLfo.frequency.setValueAtTime(0.2, this.ctx.currentTime);
            const lfoGain = this.ctx.createGain();
            lfoGain.gain.setValueAtTime(8, this.ctx.currentTime);
            this.ambientLfo.connect(lfoGain);
            lfoGain.connect(this.ambientOsc2.frequency);

            // Filter for warm cosmic sound
            const filter = this.ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(320, this.ctx.currentTime);

            this.ambientOsc1.connect(this.ambientGain);
            this.ambientOsc2.connect(filter);
            filter.connect(this.ambientGain);
            this.ambientGain.connect(this.ctx.destination);

            this.ambientOsc1.start();
            this.ambientOsc2.start();
            this.ambientLfo.start();
        } catch (e) {
            console.warn('Audio ambient start failed', e);
        }
    }

    stopAmbient() {
        if (this.ambientGain && this.ctx) {
            try {
                this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
                setTimeout(() => {
                    if (this.ambientOsc1) this.ambientOsc1.stop();
                    if (this.ambientOsc2) this.ambientOsc2.stop();
                    if (this.ambientLfo) this.ambientLfo.stop();
                    this.ambientOsc1 = null;
                    this.ambientOsc2 = null;
                    this.ambientLfo = null;
                }, 500);
            } catch (e) {
                // Ignore cleanup errors
            }
        }
    }

    // Sci-Fi UI Click / Blip
    playClick() {
        if (!this.isEnabled || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(880, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1760, this.ctx.currentTime + 0.05);

            gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.06);
        } catch (e) {}
    }

    // Sci-Fi Hover / Pulse
    playHover() {
        if (!this.isEnabled || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(320, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(480, this.ctx.currentTime + 0.04);

            gain.gain.setValueAtTime(0.02, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.05);
        } catch (e) {}
    }

    // Hyperdrive Warp Speed Whoosh
    playWarp() {
        if (!this.isEnabled || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(100, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(2400, this.ctx.currentTime + 0.8);
            osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 1.8);

            const filter = this.ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(600, this.ctx.currentTime);
            filter.Q.setValueAtTime(3, this.ctx.currentTime);

            gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + 0.6);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.8);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 1.85);
        } catch (e) {}
    }

    // Notification / Success Chime
    playChime(freq = 587.33, type = 'sine', duration = 0.3) {
        if (!this.isEnabled || !this.ctx) return;
        try {
            const notes = [freq, freq * 1.25, freq * 1.5];
            notes.forEach((f, index) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                const startTime = this.ctx.currentTime + index * 0.08;

                osc.type = type;
                osc.frequency.setValueAtTime(f, startTime);

                gain.gain.setValueAtTime(0.06, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(startTime);
                osc.stop(startTime + duration + 0.05);
            });
        } catch (e) {}
    }
}

// Global instance
window.cosmicAudio = new CosmicAudio();
