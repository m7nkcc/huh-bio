// Built-in Web Audio API Lo-Fi / Chiptune Synth Engine for HUH profiles
// Zero external audio dependencies — works offline & instantly on Click-to-Enter!

export const BUILTIN_TRACKS = [
  {
    id: 'midnight-rooftop',
    title: '01. Midnight Rooftop',
    artist: 'HUH // LO-FI 8-BIT',
    bpm: 76,
    wave: 'triangle',
    bassWave: 'sine',
    notes: [261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 293.66, 349.23, 440.00, 523.25, 440.00, 349.23, 246.94, 293.66, 392.00, 440.00],
    bass: [130.81, 130.81, 146.83, 146.83, 110.00, 110.00, 123.47, 123.47],
  },
  {
    id: 'rain-on-crt',
    title: '02. Rain on CRT',
    artist: 'HUH // AMBIENT MONO',
    bpm: 64,
    wave: 'sine',
    bassWave: 'triangle',
    notes: [220.00, 261.63, 329.63, 392.00, 329.63, 261.63, 196.00, 246.94, 293.66, 392.00, 329.63, 246.94, 174.61, 220.00, 261.63, 329.63],
    bass: [110.00, 110.00, 98.00, 98.00, 87.31, 87.31, 98.00, 98.00],
  },
  {
    id: 'one-bit-dream',
    title: '03. 1-Bit Dream',
    artist: 'HUH // CHIPTUNE',
    bpm: 92,
    wave: 'square',
    bassWave: 'triangle',
    notes: [329.63, 392.00, 493.88, 523.25, 493.88, 392.00, 329.63, 293.66, 261.63, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66, 261.63],
    bass: [164.81, 164.81, 130.81, 130.81, 146.83, 146.83, 123.47, 123.47],
  },
  {
    id: 'quiet-subway',
    title: '04. Quiet Subway',
    artist: 'HUH // NIGHT MINIMAL',
    bpm: 70,
    wave: 'triangle',
    bassWave: 'sine',
    notes: [293.66, 349.23, 440.00, 349.23, 293.66, 220.00, 261.63, 329.63, 392.00, 329.63, 261.63, 196.00, 220.00, 261.63, 329.63, 293.66],
    bass: [146.83, 146.83, 130.81, 130.81, 110.00, 110.00, 98.00, 98.00],
  },
];

class PixelSynthEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.timer = null;
    this.step = 0;
    this.isPlaying = false;
    this.currentTrack = BUILTIN_TRACKS[0];
    this.volume = 0.35;
    this.audioEl = null;
    this.customUrl = '';
    this.listeners = new Set();
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
  }

  setTrack(trackId, customUrl = '') {
    const found = BUILTIN_TRACKS.find((t) => t.id === trackId) || BUILTIN_TRACKS[0];
    const wasPlaying = this.isPlaying;
    this.stop();
    this.currentTrack = found;
    this.customUrl = customUrl || '';
    if (wasPlaying) this.play();
  }

  playNote(freq, duration, wave, gainAmt) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(wave === 'square' ? 1100 : 1800, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainAmt, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  play() {
    if (this.isPlaying) return;
    if (this.customUrl) {
      if (!this.audioEl) {
        this.audioEl = new Audio();
        this.audioEl.loop = true;
      }
      if (this.audioEl.src !== this.customUrl) {
        this.audioEl.src = this.customUrl;
      }
      this.audioEl.volume = this.volume;
      this.audioEl.play().then(() => {
        this.isPlaying = true;
        this.notify();
      }).catch(() => {});
      return;
    }

    this.ensureCtx();
    this.isPlaying = true;
    const intervalMs = (60 / this.currentTrack.bpm / 2) * 1000;
    const tick = () => {
      if (!this.isPlaying) return;
      const t = this.currentTrack;
      const note = t.notes[this.step % t.notes.length];
      this.playNote(note, (intervalMs / 1000) * 1.4, t.wave, t.wave === 'square' ? 0.08 : 0.16);
      if (this.step % 2 === 0) {
        const b = t.bass[Math.floor(this.step / 2) % t.bass.length];
        this.playNote(b, (intervalMs / 1000) * 2.4, t.bassWave, 0.14);
      }
      this.step++;
    };
    tick();
    this.timer = setInterval(tick, intervalMs);
    this.notify();
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.isPlaying = false;
    this.notify();
  }

  toggle() {
    if (this.isPlaying) this.stop();
    else this.play();
  }
}

export const synth = new PixelSynthEngine();
