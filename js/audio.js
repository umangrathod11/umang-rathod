/**
 * UMANG RATHOD — DEEP-SPACE UNIVERSE AMBIENT SOUNDSCAPE ENGINE
 * Pure Web Audio API (offline, gapless, infinite evolving cosmos).
 * Features:
 *  - Procedural 4.5s Space Cathedral Convolution Reverb
 *  - Warm Stereo Ping-Pong Delay Tail
 *  - Layered Breathing Detuned Nebula Pads & Sub-Harmonic Drones
 *  - Slowly Panning Filtered Solar Wind (Pink Noise)
 *  - Distant Crystalline Starlight Shimmer Chimes
 *  - 3 Cosmic Tracks: Deep Cosmos, Nebula Drift, Event Horizon
 */

class CosmicAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.delayNode = null;
    this.windGain = null;
    this.windPanner = null;
    this.windFilter = null;
    this.droneNodes = [];
    this.isEnabled = false;
    this.volume = 0.55;
    this.trackIndex = 0;
    this.shimmerTimer = null;
    this.chordTimer = null;
    this.chordStep = 0;
    this.listeners = new Set();

    try {
      const savedVol = parseFloat(localStorage.getItem('ur_music_vol'));
      if (!isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) {
        this.volume = savedVol;
      }
      const savedTrack = parseInt(localStorage.getItem('ur_universe_track'), 10);
      if (!isNaN(savedTrack) && savedTrack >= 0 && savedTrack < 3) {
        this.trackIndex = savedTrack;
      }
    } catch (_) { /* ignore storage errors */ }

    this.tracks = [
      {
        name: 'Deep Cosmos',
        subtitle: 'Universe Soundscape',
        droneFreqs: [55.0, 82.41, 110.0, 164.81], // A1, E2, A2, E3 open fifth space drone
        chords: [
          [110.0, 164.81, 220.0, 246.94, 329.63], // Asus2 cosmic openness
          [87.31, 130.81, 174.61, 220.0, 261.63], // Fmaj7 nebula lift
          [98.0, 146.83, 196.0, 246.94, 293.66],  // G6 stellar glow
          [82.41, 123.47, 164.81, 196.0, 246.94]  // Em7 drift
        ],
        starNotes: [440.0, 493.88, 523.25, 659.25, 783.99, 880.0, 987.77, 1174.66],
        chordMs: 9000,
        shimmerMs: 3200,
        padCutoff: 620,
        windCutoff: 340,
        windLevel: 0.045,
        pulse: false
      },
      {
        name: 'Nebula Drift',
        subtitle: 'Ethereal Aurora',
        droneFreqs: [65.41, 98.0, 130.81, 196.0], // C2, G2, C3, G3
        chords: [
          [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
          [110.0, 164.81, 196.0, 261.63, 329.63],  // Am7
          [87.31, 130.81, 196.0, 220.0, 261.63],   // Fadd9
          [98.0, 146.83, 220.0, 246.94, 293.66]    // G6sus
        ],
        starNotes: [523.25, 587.33, 659.25, 783.99, 987.77, 1046.5, 1318.5],
        chordMs: 10500,
        shimmerMs: 2600,
        padCutoff: 820,
        windCutoff: 480,
        windLevel: 0.055,
        pulse: false
      },
      {
        name: 'Event Horizon',
        subtitle: 'Deep Gravity Pulse',
        droneFreqs: [41.2, 61.74, 82.41, 123.47], // E1, B1, E2, B2 cavernous gravity
        chords: [
          [82.41, 123.47, 164.81, 246.94],  // E5 void
          [73.42, 110.0, 146.83, 220.0],    // D5 descent
          [65.41, 98.0, 130.81, 196.0],     // C5 weightless
          [61.74, 92.5, 123.47, 185.0]      // B5 horizon
        ],
        starNotes: [329.63, 392.0, 493.88, 659.25, 739.99, 987.77],
        chordMs: 8000,
        shimmerMs: 2400,
        padCutoff: 480,
        windCutoff: 240,
        windLevel: 0.06,
        pulse: true
      }
    ];
  }

  onChange(fn) {
    if (typeof fn === 'function') this.listeners.add(fn);
  }

  emit() {
    const st = this.getState();
    this.listeners.forEach((fn) => {
      try { fn(st); } catch (_) {}
    });
  }

  getState() {
    const track = this.tracks[this.trackIndex];
    return {
      isPlaying: this.isEnabled,
      volume: this.volume,
      trackIndex: this.trackIndex,
      trackName: track.name,
      trackSubtitle: track.subtitle
    };
  }

  // Generate lush 4.5-second stereo cosmic reverb impulse response
  createSpaceImpulse(seconds = 4.6, decay = 2.6) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        // Smooth velvet noise tail
        data[i] = (Math.random() * 2 - 1) * env;
      }
    }
    return impulse;
  }

  // Create pink-ish noise buffer for warm solar wind texture
  createSolarWindBuffer(seconds = 6) {
    const rate = this.ctx.sampleRate;
    const length = rate * seconds;
    const buffer = this.ctx.createBuffer(1, length, rate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-18, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(3.2, this.ctx.currentTime);

      // Massive Space Cathedral Reverb
      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.createSpaceImpulse(4.8, 2.7);
      const reverbGain = this.ctx.createGain();
      reverbGain.gain.setValueAtTime(0.72, this.ctx.currentTime);

      const reverbFilter = this.ctx.createBiquadFilter();
      reverbFilter.type = 'lowpass';
      reverbFilter.frequency.setValueAtTime(2400, this.ctx.currentTime);

      this.reverbNode.connect(reverbFilter);
      reverbFilter.connect(reverbGain);
      reverbGain.connect(this.masterGain);

      // Atmospheric Deep Echo
      this.delayNode = this.ctx.createDelay(1.5);
      this.delayNode.delayTime.setValueAtTime(0.55, this.ctx.currentTime);
      const delayFb = this.ctx.createGain();
      delayFb.gain.setValueAtTime(0.42, this.ctx.currentTime);
      const delayLp = this.ctx.createBiquadFilter();
      delayLp.type = 'lowpass';
      delayLp.frequency.setValueAtTime(1600, this.ctx.currentTime);

      this.delayNode.connect(delayLp);
      delayLp.connect(delayFb);
      delayFb.connect(this.delayNode);
      delayLp.connect(this.reverbNode);

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  async start() {
    if (!this.init()) return false;
    try {
      if (this.ctx.state === 'suspended') await this.ctx.resume();
    } catch (_) {
      return false;
    }
    if (this.ctx.state !== 'running') return false;

    this.isEnabled = true;
    const target = Math.max(0.0001, this.volume * 0.72);
    this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.9);

    this.launchTrack();
    try { localStorage.setItem('ur_music_pref', 'on'); } catch (_) {}
    this.emit();
    return true;
  }

  stop() {
    this.isEnabled = false;
    this.clearTimersAndDrones();
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.45);
    }
    try { localStorage.setItem('ur_music_pref', 'off'); } catch (_) {}
    this.emit();
    return false;
  }

  async toggle() {
    if (this.isEnabled) {
      this.stop();
      return false;
    }
    return await this.start();
  }

  setVolume(val) {
    const clamped = Math.max(0, Math.min(1, parseFloat(val)));
    if (isNaN(clamped)) return;
    this.volume = clamped;
    try { localStorage.setItem('ur_music_vol', String(clamped)); } catch (_) {}
    if (this.isEnabled && this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(Math.max(0.0001, clamped * 0.72), this.ctx.currentTime, 0.08);
    }
    this.emit();
  }

  nextTrack() {
    this.trackIndex = (this.trackIndex + 1) % this.tracks.length;
    this.chordStep = 0;
    try { localStorage.setItem('ur_universe_track', String(this.trackIndex)); } catch (_) {}
    if (this.isEnabled) {
      this.launchTrack();
      this.playClick();
    }
    this.emit();
    return this.getState();
  }

  clearTimersAndDrones() {
    if (this.chordTimer) { clearInterval(this.chordTimer); this.chordTimer = null; }
    if (this.shimmerTimer) { clearInterval(this.shimmerTimer); this.shimmerTimer = null; }

    const now = this.ctx ? this.ctx.currentTime : 0;
    this.droneNodes.forEach(({ osc, gain }) => {
      try {
        if (gain) gain.gain.setTargetAtTime(0.0001, now, 0.45);
        if (osc) osc.stop(now + 1.4);
      } catch (_) {}
    });
    this.droneNodes = [];
  }

  launchTrack() {
    if (!this.ctx || !this.masterGain) return;
    this.clearTimersAndDrones();

    const track = this.tracks[this.trackIndex];
    const now = this.ctx.currentTime;

    // 1. Continuous Sub-Harmonic Universe Drone Bed (slowly breathing)
    const droneFilter = this.ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.setValueAtTime(track.padCutoff * 0.48, now);
    droneFilter.Q.setValueAtTime(1.6, now);

    const droneLfo = this.ctx.createOscillator();
    droneLfo.type = 'sine';
    droneLfo.frequency.setValueAtTime(0.055, now); // 18s breathing cycle
    const droneLfoAmt = this.ctx.createGain();
    droneLfoAmt.gain.setValueAtTime(track.padCutoff * 0.3, now);
    droneLfo.connect(droneLfoAmt);
    droneLfoAmt.connect(droneFilter.frequency);
    droneLfo.start(now);

    const droneBus = this.ctx.createGain();
    droneBus.gain.setValueAtTime(0.0001, now);
    droneBus.gain.linearRampToValueAtTime(0.24, now + 2.8);
    droneFilter.connect(droneBus);
    droneBus.connect(this.masterGain);
    droneBus.connect(this.reverbNode);

    this.droneNodes.push({ osc: droneLfo, gain: null });

    track.droneFreqs.forEach((f, idx) => {
      // Pair of slightly detuned oscillators per note = huge cinematic width
      [-5.5, 5.5].forEach((detune) => {
        const osc = this.ctx.createOscillator();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);
        osc.detune.setValueAtTime(detune, now);
        const og = this.ctx.createGain();
        og.gain.setValueAtTime(idx === 0 ? 0.36 : 0.14 / (idx + 0.5), now);
        osc.connect(og);
        og.connect(droneFilter);
        osc.start(now);
        this.droneNodes.push({ osc, gain: og });
      });
    });

    // 2. Solar Wind / Nebula Noise Bed (slow stereo sweep)
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = this.createSolarWindBuffer(7);
    windSrc.loop = true;

    const windLp = this.ctx.createBiquadFilter();
    windLp.type = 'bandpass';
    windLp.frequency.setValueAtTime(track.windCutoff, now);
    windLp.Q.setValueAtTime(0.9, now);

    const windSweep = this.ctx.createOscillator();
    windSweep.frequency.setValueAtTime(0.04, now);
    const windSweepAmt = this.ctx.createGain();
    windSweepAmt.gain.setValueAtTime(track.windCutoff * 0.45, now);
    windSweep.connect(windSweepAmt);
    windSweepAmt.connect(windLp.frequency);
    windSweep.start(now);

    const windBus = this.ctx.createGain();
    windBus.gain.setValueAtTime(0.0001, now);
    windBus.gain.linearRampToValueAtTime(track.windLevel, now + 3.2);

    windSrc.connect(windLp);
    if (this.ctx.createStereoPanner) {
      const panner = this.ctx.createStereoPanner();
      const panLfo = this.ctx.createOscillator();
      panLfo.frequency.setValueAtTime(0.07, now);
      const panAmt = this.ctx.createGain();
      panAmt.gain.setValueAtTime(0.7, now);
      panLfo.connect(panAmt);
      panAmt.connect(panner.pan);
      panLfo.start(now);
      windLp.connect(panner);
      panner.connect(windBus);
      this.droneNodes.push({ osc: panLfo, gain: null });
    } else {
      windLp.connect(windBus);
    }

    windBus.connect(this.masterGain);
    windBus.connect(this.reverbNode);
    windSrc.start(now);
    this.droneNodes.push({ osc: windSrc, gain: windBus }, { osc: windSweep, gain: null });

    // 3. Evolving Slow Cosmic Chord Swells
    this.triggerCosmicChord(track);
    this.chordTimer = setInterval(() => {
      if (!this.isEnabled || !this.ctx || this.ctx.state !== 'running') return;
      this.triggerCosmicChord(this.tracks[this.trackIndex]);
    }, track.chordMs);

    // 4. Distant Starlight Shimmer Chimes (random orbital space twinkles)
    this.triggerStarlight(track);
    this.shimmerTimer = setInterval(() => {
      if (!this.isEnabled || !this.ctx || this.ctx.state !== 'running') return;
      this.triggerStarlight(this.tracks[this.trackIndex]);
      if (track.pulse) this.triggerGravityPulse();
    }, track.shimmerMs);
  }

  triggerCosmicChord(track) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const chord = track.chords[this.chordStep % track.chords.length];
    this.chordStep += 1;

    const dur = track.chordMs / 1000 + 3.2; // long overlap for seamless clouds
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(track.padCutoff * 0.45, now);
    filter.frequency.exponentialRampToValueAtTime(track.padCutoff * 1.15, now + dur * 0.42);
    filter.frequency.exponentialRampToValueAtTime(track.padCutoff * 0.4, now + dur);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.075, now + dur * 0.36);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    filter.connect(g);
    g.connect(this.masterGain);
    g.connect(this.reverbNode);

    chord.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx - 2) * 5.2, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + dur + 0.15);
    });
  }

  triggerStarlight(track) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const freq = track.starNotes[Math.floor(Math.random() * track.starNotes.length)];
    const dur = 3.2 + Math.random() * 2.2;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle shimmer octave overtone
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2.0, now);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.055, now + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.linearRampToValueAtTime(0.018, now + 0.08);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.65);

    osc.connect(g);
    osc2.connect(g2);

    const dest = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    if (dest) {
      dest.pan.setValueAtTime((Math.random() * 1.4) - 0.7, now);
      g.connect(dest);
      g2.connect(dest);
      dest.connect(this.reverbNode);
      dest.connect(this.delayNode);
    } else {
      g.connect(this.reverbNode);
      g2.connect(this.reverbNode);
    }

    osc.start(now);
    osc2.start(now);
    osc.stop(now + dur + 0.1);
    osc2.stop(now + dur + 0.1);
  }

  triggerGravityPulse() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(68, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.9);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(g);
    g.connect(this.masterGain);
    g.connect(this.reverbNode);
    osc.start(now);
    osc.stop(now + 1.2);
  }

  playClick() {
    if (!this.isEnabled || !this.ctx || this.ctx.state !== 'running') return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.055);
      g.gain.setValueAtTime(0.045, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(g);
      g.connect(this.reverbNode || this.masterGain);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch (_) {}
  }

  playChime(freq = 528, type = 'sine', vol = 0.06) {
    if (!this.isEnabled || !this.ctx || this.ctx.state !== 'running') return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      osc.connect(g);
      g.connect(this.reverbNode || this.masterGain);
      osc.start(now);
      osc.stop(now + 1.25);
    } catch (_) {}
  }
}

window.cosmicAudio = new CosmicAudio();
