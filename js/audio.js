/**
 * UMANG RATHOD — AMBIENT BACKGROUND MUSIC & UI SFX ENGINE
 * Pure Web Audio API (no external MP3s required, works offline, infinite loop).
 * Includes 3 musical ambient tracks with warm chords, arpeggiated chimes,
 * stereo delay echo, soft sub-bass, volume control, and subtle UI clicks.
 */

class CosmicAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.delayNode = null;
    this.delayFeedback = null;
    this.isEnabled = false;
    this.volume = 0.45;
    this.trackIndex = 0;
    this.loopTimer = null;
    this.stepIndex = 0;
    this.listeners = new Set();

    // Load saved preferences safely
    try {
      const savedVol = parseFloat(localStorage.getItem('ur_music_vol'));
      if (!isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) {
        this.volume = savedVol;
      }
      const savedTrack = parseInt(localStorage.getItem('ur_music_track'), 10);
      if (!isNaN(savedTrack) && savedTrack >= 0 && savedTrack < 3) {
        this.trackIndex = savedTrack;
      }
    } catch (_) { /* ignore storage restrictions */ }

    this.tracks = [
      {
        name: 'Lime Horizon',
        subtitle: 'Ambient Chill',
        tempoMs: 520,
        chords: [
          [220.00, 261.63, 329.63, 392.00], // Am7
          [174.61, 220.00, 261.63, 329.63], // Fmaj7
          [130.81, 196.00, 246.94, 293.66], // Cmaj9
          [196.00, 246.94, 293.66, 349.23]  // G7
        ],
        bass: [110.00, 87.31, 65.41, 98.00],
        melody: [523.25, 659.25, 587.33, 493.88, 523.25, 440.00, 392.00, 440.00],
        padCutoff: 950,
        arpWave: 'sine'
      },
      {
        name: 'Midnight Code',
        subtitle: 'Deep Focus Pad',
        tempoMs: 680,
        chords: [
          [164.81, 196.00, 246.94, 293.66], // Em7
          [130.81, 164.81, 196.00, 246.94], // Cmaj7
          [146.83, 220.00, 261.63, 329.63], // Dm9
          [123.47, 185.00, 220.00, 293.66]  // Bm7
        ],
        bass: [82.41, 65.41, 73.42, 61.74],
        melody: [493.88, 587.33, 659.25, 587.33, 493.88, 392.00, 440.00, 493.88],
        padCutoff: 760,
        arpWave: 'triangle'
      },
      {
        name: 'Dream Drift',
        subtitle: 'Soft Lo-Fi Synth',
        tempoMs: 460,
        chords: [
          [174.61, 220.00, 261.63, 329.63], // Fmaj7
          [196.00, 246.94, 293.66, 392.00], // G6
          [164.81, 196.00, 246.94, 329.63], // Em7
          [220.00, 261.63, 293.66, 392.00]  // Am7
        ],
        bass: [87.31, 98.00, 82.41, 110.00],
        melody: [659.25, 587.33, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25],
        padCutoff: 1120,
        arpWave: 'sine'
      }
    ];
  }

  onChange(fn) {
    if (typeof fn === 'function') this.listeners.add(fn);
  }

  emit() {
    const state = this.getState();
    this.listeners.forEach((fn) => {
      try { fn(state); } catch (_) { /* ignore */ }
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

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(3.5, this.ctx.currentTime);

      // Warm echo/delay bus
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.setValueAtTime(0.38, this.ctx.currentTime);

      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.setValueAtTime(0.34, this.ctx.currentTime);

      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.setValueAtTime(1400, this.ctx.currentTime);

      this.delayNode.connect(delayFilter);
      delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      delayFilter.connect(this.masterGain);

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
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
    } catch (_) {
      return false;
    }

    if (this.ctx.state !== 'running') return false;

    this.isEnabled = true;
    const targetGain = Math.max(0.0001, this.volume * 0.55);
    this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.28);

    this.startSequencer();
    try { localStorage.setItem('ur_music_pref', 'on'); } catch (_) {}
    this.emit();
    return true;
  }

  stop() {
    this.isEnabled = false;
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.18);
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
      this.masterGain.gain.setTargetAtTime(Math.max(0.0001, clamped * 0.55), this.ctx.currentTime, 0.06);
    }
    this.emit();
  }

  nextTrack() {
    this.trackIndex = (this.trackIndex + 1) % this.tracks.length;
    this.stepIndex = 0;
    try { localStorage.setItem('ur_music_track', String(this.trackIndex)); } catch (_) {}
    if (this.isEnabled) {
      this.startSequencer();
      this.playClick();
    }
    this.emit();
    return this.getState();
  }

  startSequencer() {
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    const track = this.tracks[this.trackIndex];
    this.playStep(track);
    this.loopTimer = setInterval(() => {
      if (!this.isEnabled || !this.ctx || this.ctx.state !== 'running') return;
      this.playStep(this.tracks[this.trackIndex]);
    }, track.tempoMs);
  }

  playStep(track) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const stepInBar = this.stepIndex % 8;
    const chordIdx = Math.floor(this.stepIndex / 8) % track.chords.length;

    if (stepInBar === 0) {
      const chord = track.chords[chordIdx];
      const barDur = (track.tempoMs * 8) / 1000;
      this.playPadChord(chord, barDur + 0.6, track.padCutoff, now);
      this.playBassNote(track.bass[chordIdx], barDur + 0.25, now);
    }

    if (stepInBar % 2 === 0 || stepInBar === 5) {
      const mIdx = (chordIdx * 2 + stepInBar) % track.melody.length;
      const freq = track.melody[mIdx];
      const dur = stepInBar === 0 ? 1.8 : 1.15;
      const vel = stepInBar === 0 ? 0.14 : 0.085;
      this.playPluck(freq, dur, vel, track.arpWave, now);
    }

    if (stepInBar === 0 || stepInBar === 4) {
      this.playSoftPulse(now, stepInBar === 0 ? 0.12 : 0.075);
    }

    this.stepIndex += 1;
  }

  playPadChord(freqs, duration, cutoff, now) {
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff * 0.55, now);
    filter.frequency.linearRampToValueAtTime(cutoff, now + duration * 0.35);
    filter.frequency.linearRampToValueAtTime(cutoff * 0.45, now + duration);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.085, now + 0.85);
    g.gain.setValueAtTime(0.075, now + duration * 0.68);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    filter.connect(g);
    g.connect(this.masterGain);
    if (this.delayNode) g.connect(this.delayNode);

    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx - 1.5) * 6, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + duration + 0.1);
    });
  }

  playBassNote(freq, duration, now) {
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.1);
  }

  playPluck(freq, duration, peak, wave, now) {
    const osc = this.ctx.createOscillator();
    osc.type = wave || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + 0.035);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    if (this.delayNode) g.connect(this.delayNode);

    osc.start(now);
    osc.stop(now + duration + 0.08);
  }

  playSoftPulse(now, peak) {
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(peak, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playClick() {
    if (!this.isEnabled || !this.ctx || this.ctx.state !== 'running') return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(1120, now + 0.045);
      g.gain.setValueAtTime(0.06, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch (_) {}
  }

  playChime(freq = 520, type = 'sine', vol = 0.08) {
    if (!this.isEnabled || !this.ctx || this.ctx.state !== 'running') return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.48);
    } catch (_) {}
  }
}

window.cosmicAudio = new CosmicAudio();
