/**
 * Hybrid Audio Engine for RexRunner (Chrome Dino Runner & Variants).
 *
 * - Classic / Night / Color : Pure Web Audio API tuned to offline Chromium cues
 *                             (rising jump sweep, 880Hz -> 1175Hz milestone chime,
 *                             low double-buzz game over). Zero network requests.
 * - Joker / Batman / Godzilla / Halloween / Santa :
 *                             Lazy-loads only the active theme's local .mp3/.wav
 *                             assets from /assets/audio/<theme>/ via fetch() +
 *                             AudioContext.decodeAudioData(), with voice debouncing
 *                             and graceful Web Audio fallbacks.
 * - Dina / Naruto / Squid Game / Wednesday / Mario :
 *                             Built-in Web Audio API cues (ready for drop-in files
 *                             in /assets/audio/<theme>/ later if desired).
 */

const MUTE_KEY = 'dino_muted';

// Lazy-loaded static audio assets per theme (only the active theme is fetched).
const THEME_AUDIO = {
  joker: {
    jump: '/assets/audio/joker/jump.mp3',
    score: '/assets/audio/joker/milestone.mp3',
    gameover: '/assets/audio/joker/gameover.mp3',
  },
  batman: {
    jump: '/assets/audio/batman/jump.mp3',
    gameover: '/assets/audio/batman/gameover.wav',
  },
  godzilla: {
    jump: '/assets/audio/godzilla/jump.wav',
    score: '/assets/audio/godzilla/milestone.wav',
    gameover: '/assets/audio/godzilla/gameover.wav',
  },
  halloween: {
    jump: '/assets/audio/halloween/jump.wav',
    score: '/assets/audio/halloween/milestone.wav',
    gameover: '/assets/audio/halloween/gameover.wav',
  },
  santa: {
    jump: '/assets/audio/santa/jump.wav',
    score: '/assets/audio/santa/milestone.mp3',
    gameover: '/assets/audio/santa/gameover.wav',
  },
};

// Playback tuning & debouncing so rapid jumps never stack awkward overlapping voices.
const CLIP_SETTINGS = {
  'joker:jump': { gain: 0.92, cooldownMs: 520, isVoice: true },
  'joker:score': { gain: 0.94, cooldownMs: 1100, isVoice: true },
  'joker:gameover': { gain: 0.95, cooldownMs: 0, isVoice: true, interrupts: true },
  'batman:jump': { gain: 0.98, cooldownMs: 1050, isVoice: true },
  'batman:gameover': { gain: 0.92, cooldownMs: 0, interrupts: true },
  'godzilla:jump': { gain: 0.72, cooldownMs: 85 },
  'godzilla:score': { gain: 0.88, cooldownMs: 280 },
  'godzilla:gameover': { gain: 0.92, cooldownMs: 0, interrupts: true },
  'halloween:jump': { gain: 0.95, cooldownMs: 85 },
  'halloween:score': { gain: 0.96, cooldownMs: 280 },
  'halloween:gameover': { gain: 0.88, cooldownMs: 0, interrupts: true },
  'santa:jump': { gain: 0.95, cooldownMs: 85 },
  'santa:score': { gain: 0.95, cooldownMs: 1200, isVoice: true },
  'santa:gameover': { gain: 0.92, cooldownMs: 0, interrupts: true },
};

// Cute pentatonic jump pairs for Dina (rotates subtly for a joyful feel)
const DINA_JUMP_NOTES = [
  { f0: 659.25, f1: 1046.5, f2: 987.77, bell: 1567.98 }, // E5 -> C6 -> B5 + G6
  { f0: 698.46, f1: 1174.66, f2: 1046.5, bell: 1760.0 }, // F5 -> D6 -> C6 + A6
  { f0: 783.99, f1: 1318.51, f2: 1174.66, bell: 2093.0 }, // G5 -> E6 -> D6 + C7
];

// Slight pitch/timing variations for Joker's Web Audio fallback chuckle
const JOKER_JUMP_VARIATIONS = [
  [
    { fStart: 320, fPeak: 430, fEnd: 295, formants: [780, 1280, 2480], start: 0.0, dur: 0.095, peak: 0.25, breath: 0.2 },
    { fStart: 380, fPeak: 515, fEnd: 340, formants: [820, 1380, 2600], start: 0.125, dur: 0.105, peak: 0.28, breath: 0.22 },
    { fStart: 420, fPeak: 560, fEnd: 310, formants: [860, 1460, 2680], start: 0.265, dur: 0.135, peak: 0.26, breath: 0.24 },
  ],
  [
    { fStart: 350, fPeak: 465, fEnd: 320, formants: [800, 1320, 2520], start: 0.0, dur: 0.09, peak: 0.24, breath: 0.2 },
    { fStart: 410, fPeak: 545, fEnd: 365, formants: [850, 1440, 2650], start: 0.12, dur: 0.1, peak: 0.27, breath: 0.23 },
    { fStart: 365, fPeak: 490, fEnd: 280, formants: [760, 1220, 2420], start: 0.25, dur: 0.145, peak: 0.26, breath: 0.25 },
  ],
  [
    { fStart: 300, fPeak: 410, fEnd: 280, formants: [740, 1210, 2400], start: 0.0, dur: 0.09, peak: 0.24, breath: 0.2 },
    { fStart: 365, fPeak: 485, fEnd: 335, formants: [810, 1360, 2560], start: 0.115, dur: 0.095, peak: 0.27, breath: 0.22 },
    { fStart: 445, fPeak: 585, fEnd: 355, formants: [880, 1490, 2720], start: 0.24, dur: 0.13, peak: 0.28, breath: 0.24 },
  ],
];

export class RetroAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuffer = null;
    this.vocalCurve = null;
    this.muted = this._loadMutePreference();
    this.variant = 'classic';
    this._jokerJumpIdx = 0;
    this._dinaJumpIdx = 0;

    // Lazy fetch + decode caches for file-backed themes
    this._rawBuffers = new Map();
    this._fetchPromises = new Map();
    this._audioBuffers = new Map();
    this._decodePromises = new Map();
    this._failedKeys = new Set();

    // Active playback & voice debounce tracking
    this._activeSources = new Set();
    this._activeVoiceSource = null;
    this._activeVoiceKey = null;
    this._lastPlayedAt = new Map();
  }

  _loadMutePreference() {
    try {
      return localStorage.getItem(MUTE_KEY) === '1';
    } catch {
      return false;
    }
  }

  _saveMutePreference() {
    try {
      localStorage.setItem(MUTE_KEY, this.muted ? '1' : '0');
    } catch {
      // Ignore storage errors (private browsing / restricted mode)
    }
  }

  setVariant(variant) {
    if (typeof variant !== 'string' || !variant.trim()) return;
    const next = variant.trim().toLowerCase();
    if (next !== this.variant) {
      this._stopAllBuffers();
    }
    this.variant = next;
    if (!this.muted) {
      this._preloadVariant(this.variant);
    }
  }

  _ensureContext() {
    if (this.ctx) return this.ctx;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.95;
      this.master.connect(this.ctx.destination);
      this.noiseBuffer = this._createNoiseBuffer(this.ctx);
      this.vocalCurve = this._createVocalSaturationCurve();
      return this.ctx;
    } catch {
      return null;
    }
  }

  /**
   * Reusable pink-ish noise buffer for tactile wind/cape swooshes and fallbacks.
   */
  _createNoiseBuffer(ctx) {
    const sampleRate = ctx.sampleRate || 44100;
    const length = Math.floor(sampleRate * 1.2);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.35) * 1.2));
    }
    return buffer;
  }

  /**
   * Gentle asymmetric waveshaper curve for Joker's fallback synth rasp.
   */
  _createVocalSaturationCurve() {
    const n = 256;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1;
      curve[i] = Math.tanh(x * 2.15 + 0.18 * x * x);
    }
    return curve;
  }

  /**
   * Fetch raw audio bytes for only the active theme (lazy per-variant loading).
   * Decoding runs via AudioContext.decodeAudioData() once a context is unlocked.
   */
  _preloadVariant(variant) {
    const map = THEME_AUDIO[variant];
    if (!map) return;
    for (const [event, url] of Object.entries(map)) {
      if (!url) continue;
      const key = `${variant}:${event}`;
      this._fetchClip(key, url);
    }
  }

  _fetchClip(key, url) {
    if (this._failedKeys.has(key)) return Promise.resolve(null);
    if (this._audioBuffers.has(key)) return Promise.resolve(this._audioBuffers.get(key));
    if (this._rawBuffers.has(key)) {
      if (this.ctx) this._decodeClip(key);
      return Promise.resolve(this._rawBuffers.get(key));
    }
    if (this._fetchPromises.has(key)) return this._fetchPromises.get(key);

    const p = fetch(url, { credentials: 'same-origin' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((raw) => {
        this._rawBuffers.set(key, raw);
        this._fetchPromises.delete(key);
        if (this.ctx) this._decodeClip(key);
        return raw;
      })
      .catch(() => {
        this._fetchPromises.delete(key);
        this._failedKeys.add(key);
        return null;
      });

    this._fetchPromises.set(key, p);
    return p;
  }

  _decodeWithCompat(ctx, arrayBuffer) {
    return new Promise((resolve, reject) => {
      try {
        const res = ctx.decodeAudioData(
          arrayBuffer,
          (decoded) => resolve(decoded),
          (err) => reject(err)
        );
        if (res && typeof res.then === 'function') {
          res.then(resolve, reject);
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  _decodeClip(key) {
    if (this._audioBuffers.has(key)) return Promise.resolve(this._audioBuffers.get(key));
    if (this._decodePromises.has(key)) return this._decodePromises.get(key);
    if (!this.ctx || !this._rawBuffers.has(key)) return Promise.resolve(null);

    const raw = this._rawBuffers.get(key);
    let copy;
    try {
      // Slice before decoding because decodeAudioData() detaches the passed buffer
      copy = raw.slice(0);
    } catch {
      return Promise.resolve(null);
    }

    const p = this._decodeWithCompat(this.ctx, copy)
      .then((buffer) => {
        this._audioBuffers.set(key, buffer);
        this._decodePromises.delete(key);
        // Free raw bytes after successful decode
        this._rawBuffers.delete(key);
        return buffer;
      })
      .catch(() => {
        this._decodePromises.delete(key);
        this._rawBuffers.delete(key);
        this._failedKeys.add(key);
        return null;
      });

    this._decodePromises.set(key, p);
    return p;
  }

  _decodePendingForVariant(variant) {
    const map = THEME_AUDIO[variant];
    if (!map || !this.ctx) return;
    for (const [event, url] of Object.entries(map)) {
      if (!url) continue;
      const key = `${variant}:${event}`;
      if (this._rawBuffers.has(key)) {
        this._decodeClip(key);
      } else if (!this._audioBuffers.has(key) && !this._failedKeys.has(key)) {
        this._fetchClip(key, url);
      }
    }
  }

  _stopSource(src) {
    if (!src) return;
    try {
      src.stop(0);
    } catch {
      // Already stopped or never started
    }
    try {
      src.disconnect();
    } catch {
      // Ignore disconnect errors
    }
    this._activeSources.delete(src);
    if (this._activeVoiceSource === src) {
      this._activeVoiceSource = null;
      this._activeVoiceKey = null;
    }
  }

  _stopAllBuffers() {
    for (const src of Array.from(this._activeSources)) {
      this._stopSource(src);
    }
    this._activeVoiceSource = null;
    this._activeVoiceKey = null;
  }

  /**
   * Attempt to play a decoded sample buffer for (variant, event).
   * Returns:
   *  - 'played'    : Buffer started playing cleanly (or game-over cut in)
   *  - 'debounced' : Voice clip is already playing / inside cooldown (don't stack)
   *  - 'missing'   : No asset configured or fetch/decode failed -> use synth fallback
   *  - 'loading'   : Still fetching/decoding -> play lightweight fallback if desired
   */
  _playSample(variant, event) {
    const url = THEME_AUDIO[variant]?.[event];
    if (!url) return 'missing';
    if (this.muted) return 'debounced';

    const key = `${variant}:${event}`;
    if (this._failedKeys.has(key)) return 'missing';

    const cfg = CLIP_SETTINGS[key] || { gain: 0.92, cooldownMs: 0 };
    const nowMs = performance.now();

    // Debounce rapid voice clips / overlapping repeats
    if (!cfg.interrupts) {
      if (cfg.isVoice && this._activeVoiceSource && this._activeVoiceKey === key) {
        return 'debounced';
      }
      const prev = this._lastPlayedAt.get(key);
      if (prev !== undefined && cfg.cooldownMs > 0 && nowMs - prev < cfg.cooldownMs) {
        return 'debounced';
      }
    }

    const buffer = this._audioBuffers.get(key);
    if (!buffer) {
      // Kick off lazy fetch/decode so subsequent cues play immediately
      this._fetchClip(key, url);
      if (this.ctx && this._rawBuffers.has(key)) {
        this._decodeClip(key);
      }
      return 'loading';
    }

    if (cfg.interrupts) {
      this._stopAllBuffers();
    }

    this._lastPlayedAt.set(key, nowMs);

    this._withRunningContext((ctx, master, now) => {
      if (cfg.interrupts) {
        this._stopAllBuffers();
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(cfg.gain, now);

      src.connect(gain);
      gain.connect(master);

      this._activeSources.add(src);
      if (cfg.isVoice) {
        if (this._activeVoiceSource && this._activeVoiceSource !== src) {
          this._stopSource(this._activeVoiceSource);
        }
        this._activeVoiceSource = src;
        this._activeVoiceKey = key;
      }

      src.onended = () => {
        this._activeSources.delete(src);
        if (this._activeVoiceSource === src) {
          this._activeVoiceSource = null;
          this._activeVoiceKey = null;
        }
        try {
          src.disconnect();
          gain.disconnect();
        } catch {
          // Ignore disconnect errors
        }
      };

      src.start(now);
    });

    return 'played';
  }

  /**
   * Lazily create/resume the AudioContext strictly on a user gesture
   * (tap/key) so mobile Safari and Chrome unlock cleanly without warnings.
   */
  unlock() {
    if (this.muted) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      ctx.resume().catch(() => {});
    }
    this._decodePendingForVariant(this.variant);
  }

  isMuted() {
    return this.muted;
  }

  toggleMute() {
    this.muted = !this.muted;
    this._saveMutePreference();
    if (this.muted) {
      this._stopAllBuffers();
    } else {
      this.unlock();
      this._preloadVariant(this.variant);
    }
    return this.muted;
  }

  /**
   * Run a Web Audio callback immediately if running, or right after
   * resume() resolves (within 350ms) so the first jump/tap always plays.
   */
  _withRunningContext(fn) {
    if (this.muted) return;
    const ctx = this._ensureContext();
    if (!ctx || !this.master) return;

    if (ctx.state === 'running') {
      try {
        fn(ctx, this.master, ctx.currentTime);
      } catch {
        // Ignore transient audio scheduling errors
      }
      return;
    }

    const requestedAt = performance.now();
    try {
      const p = ctx.resume();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (this.muted || ctx.state !== 'running') return;
          if (performance.now() - requestedAt > 350) return;
          try {
            fn(ctx, this.master, ctx.currentTime);
          } catch {
            // Ignore transient audio scheduling errors
          }
        }).catch(() => {});
      }
    } catch {
      // Ignore resume errors in restricted contexts
    }
  }

  /**
   * Jump cue dispatched by active edition.
   */
  playJump(variantOverride) {
    const v = variantOverride || this.variant;
    if (this.muted) return;

    const status = this._playSample(v, 'jump');
    if (status === 'played') return;
    if (status === 'debounced') {
      // Keep rapid Batman jumps feeling tactile with a subtle cape whoosh while voice finishes
      if (v === 'batman') this._playBatmanTactile();
      return;
    }

    if (v === 'joker') {
      const variation = JOKER_JUMP_VARIATIONS[this._jokerJumpIdx % JOKER_JUMP_VARIATIONS.length];
      this._jokerJumpIdx++;
      this._playJokerLaugh(variation, false);
      return;
    }
    if (v === 'batman') {
      this._playBatmanTactile();
      return;
    }
    if (v === 'dina') {
      this._playDinaJump();
      return;
    }
    if (v === 'naruto') return this._playNarutoJump();
    if (v === 'squidgame') return this._playSquidJump();
    if (v === 'wednesday') return this._playWednesdayJump();
    if (v === 'godzilla') return this._playGodzillaJump();
    if (v === 'halloween') return this._playHalloweenJump();
    if (v === 'santa') return this._playSantaJump();
    if (v === 'mario') return this._playMarioJump();
    this._playClassicJump();
  }

  /**
   * 100-point milestone cue dispatched by active edition.
   */
  playScore(variantOverride) {
    const v = variantOverride || this.variant;
    if (this.muted) return;

    const status = this._playSample(v, 'score');
    if (status === 'played' || status === 'debounced') return;

    if (v === 'joker') {
      this._playJokerLaugh([
        { fStart: 350, fPeak: 470, fEnd: 340, formants: [780, 1300, 2480], start: 0.0, dur: 0.095, peak: 0.24, breath: 0.2 },
        { fStart: 410, fPeak: 550, fEnd: 380, formants: [840, 1420, 2600], start: 0.12, dur: 0.1, peak: 0.26, breath: 0.22 },
        { fStart: 470, fPeak: 630, fEnd: 410, formants: [890, 1520, 2720], start: 0.25, dur: 0.11, peak: 0.28, breath: 0.24 },
        { fStart: 530, fPeak: 690, fEnd: 370, formants: [920, 1560, 2780], start: 0.39, dur: 0.19, peak: 0.28, breath: 0.27 },
      ], true);
      return;
    }
    if (v === 'batman') {
      this._playBatmanScore();
      return;
    }
    if (v === 'dina') {
      this._playDinaScore();
      return;
    }
    if (v === 'naruto') return this._playArpScore([587.33, 659.25, 880, 1174.66], 'triangle');
    if (v === 'squidgame') return this._playArpScore([523.25, 622.25, 783.99, 622.25], 'sine');
    if (v === 'wednesday') return this._playArpScore([329.63, 392.0, 493.88, 622.25], 'triangle');
    if (v === 'godzilla') return this._playArpScore([110.0, 146.83, 196.0, 220.0], 'sawtooth');
    if (v === 'halloween') return this._playArpScore([440.0, 466.16, 659.25, 587.33], 'triangle');
    if (v === 'santa') return this._playArpScore([659.25, 783.99, 1046.5, 1318.51], 'sine');
    if (v === 'mario') return this._playArpScore([987.77, 1318.51], 'square');
    this._playClassicScore();
  }

  /**
   * Game Over / Hit cue dispatched by active edition.
   */
  playGameOver(variantOverride) {
    const v = variantOverride || this.variant;
    if (this.muted) return;

    const status = this._playSample(v, 'gameover');
    if (status === 'played' || status === 'debounced') return;

    // Ensure any previous theme voice stops cleanly before the fallback crash plays
    this._stopAllBuffers();

    if (v === 'joker') {
      this._playJokerLaugh([
        { fStart: 480, fPeak: 640, fEnd: 430, formants: [880, 1500, 2680], start: 0.0, dur: 0.12, peak: 0.3, breath: 0.26 },
        { fStart: 455, fPeak: 590, fEnd: 390, formants: [850, 1430, 2600], start: 0.14, dur: 0.12, peak: 0.29, breath: 0.24 },
        { fStart: 420, fPeak: 535, fEnd: 345, formants: [810, 1360, 2520], start: 0.285, dur: 0.125, peak: 0.28, breath: 0.25 },
        { fStart: 380, fPeak: 470, fEnd: 300, formants: [770, 1290, 2450], start: 0.435, dur: 0.13, peak: 0.26, breath: 0.24 },
        { fStart: 335, fPeak: 405, fEnd: 245, formants: [720, 1200, 2360], start: 0.59, dur: 0.16, peak: 0.24, breath: 0.26 },
        { fStart: 290, fPeak: 330, fEnd: 175, formants: [670, 1120, 2240], start: 0.77, dur: 0.29, peak: 0.22, breath: 0.3 },
      ], true);
      return;
    }
    if (v === 'batman') {
      this._playBatmanGameOver();
      return;
    }
    if (v === 'dina') {
      this._playDinaGameOver();
      return;
    }
    if (v === 'godzilla') return this._playLowCrash(95, 34, 0.55);
    if (v === 'squidgame') return this._playLowCrash(280, 110, 0.32);
    if (v === 'wednesday') return this._playDescendFail([392.0, 349.23, 293.66], 'triangle');
    if (v === 'halloween') return this._playDescendFail([493.88, 369.99, 246.94], 'sine');
    if (v === 'mario') return this._playDescendFail([523.25, 392.0, 329.63, 220.0], 'square');
    if (v === 'naruto') return this._playLowCrash(220, 72, 0.28);
    if (v === 'santa') return this._playDescendFail([587.33, 493.88, 392.0], 'sine');
    this._playClassicGameOver();
  }

  // --- Classic / Night / Color: Pure Web Audio API (no external files) ---

  _playClassicJump() {
    this._withRunningContext((ctx, master, now) => {
      // Rising retro jump sweep
      const body = ctx.createOscillator();
      const bodyGain = ctx.createGain();
      body.type = 'triangle';
      body.frequency.setValueAtTime(380, now);
      body.frequency.exponentialRampToValueAtTime(720, now + 0.095);

      bodyGain.gain.setValueAtTime(0.001, now);
      bodyGain.gain.linearRampToValueAtTime(0.22, now + 0.005);
      bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.105);

      body.connect(bodyGain);
      bodyGain.connect(master);
      body.start(now);
      body.stop(now + 0.11);

      const edge = ctx.createOscillator();
      const edgeGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(3600, now);

      edge.type = 'square';
      edge.frequency.setValueAtTime(380, now);
      edge.frequency.exponentialRampToValueAtTime(720, now + 0.09);

      edgeGain.gain.setValueAtTime(0.001, now);
      edgeGain.gain.linearRampToValueAtTime(0.085, now + 0.004);
      edgeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

      edge.connect(filter);
      filter.connect(edgeGain);
      edgeGain.connect(master);
      edge.start(now);
      edge.stop(now + 0.1);
    });
  }

  _playClassicScore() {
    this._withRunningContext((ctx, master, now) => {
      // Official offline Chrome Dino milestone chime: 880Hz (A5) -> 1175Hz (D6)
      const notes = [
        { freq: 880.0, start: 0.0, dur: 0.075, peak: 0.16 },
        { freq: 1175.0, start: 0.078, dur: 0.25, peak: 0.18 },
      ];

      for (const note of notes) {
        const t0 = now + note.start;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(3600, t0);

        const sq = ctx.createOscillator();
        const sqGain = ctx.createGain();
        sq.type = 'square';
        sq.frequency.setValueAtTime(note.freq, t0);

        sqGain.gain.setValueAtTime(0.001, t0);
        sqGain.gain.linearRampToValueAtTime(note.peak * 0.52, t0 + 0.005);
        sqGain.gain.exponentialRampToValueAtTime(0.001, t0 + note.dur);

        const tri = ctx.createOscillator();
        const triGain = ctx.createGain();
        tri.type = 'triangle';
        tri.frequency.setValueAtTime(note.freq, t0);

        triGain.gain.setValueAtTime(0.001, t0);
        triGain.gain.linearRampToValueAtTime(note.peak, t0 + 0.005);
        triGain.gain.exponentialRampToValueAtTime(0.001, t0 + note.dur);

        sq.connect(filter);
        filter.connect(sqGain);
        sqGain.connect(master);

        tri.connect(triGain);
        triGain.connect(master);

        sq.start(t0);
        sq.stop(t0 + note.dur + 0.01);
        tri.start(t0);
        tri.stop(t0 + note.dur + 0.01);
      }
    });
  }

  _playClassicGameOver() {
    this._withRunningContext((ctx, master, now) => {
      // Low double-buzz game over
      const pulses = [
        { f0: 210, f1: 108, start: 0.0, dur: 0.09, peak: 0.19, type: 'sawtooth' },
        { f0: 155, f1: 64, start: 0.062, dur: 0.19, peak: 0.17, type: 'square' },
      ];

      for (const p of pulses) {
        const t0 = now + p.start;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = p.type;
        osc.frequency.setValueAtTime(p.f0, t0);
        osc.frequency.exponentialRampToValueAtTime(p.f1, t0 + p.dur);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1150, t0);
        filter.frequency.exponentialRampToValueAtTime(280, t0 + p.dur);

        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.linearRampToValueAtTime(p.peak, t0 + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + p.dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);

        osc.start(t0);
        osc.stop(t0 + p.dur + 0.01);
      }
    });
  }

  // --- Joker Fallback (used only for milestone or if audio asset fails to load) ---

  _playJokerLaugh(bursts, withEcho = false) {
    this._withRunningContext((ctx, master, now) => {
      const bus = ctx.createGain();
      bus.gain.value = 0.9;
      bus.connect(master);

      if (withEcho) {
        const delay = ctx.createDelay(0.5);
        delay.delayTime.value = 0.135;
        const fb = ctx.createGain();
        fb.gain.value = 0.24;
        const echoFilter = ctx.createBiquadFilter();
        echoFilter.type = 'lowpass';
        echoFilter.frequency.value = 1850;
        const wet = ctx.createGain();
        wet.gain.value = 0.28;

        bus.connect(delay);
        delay.connect(echoFilter);
        echoFilter.connect(fb);
        fb.connect(delay);
        echoFilter.connect(wet);
        wet.connect(master);
      }

      for (const b of bursts) {
        const t0 = now + b.start;
        const jitter = 0.96 + Math.random() * 0.08;
        const fStart = b.fStart * jitter;
        const fPeak = b.fPeak * jitter;
        const fEnd = b.fEnd * jitter;

        if (this.noiseBuffer) {
          const breathSrc = ctx.createBufferSource();
          breathSrc.buffer = this.noiseBuffer;
          const breathFilter = ctx.createBiquadFilter();
          breathFilter.type = 'bandpass';
          breathFilter.frequency.setValueAtTime(b.formants[1] * 1.15, t0);
          breathFilter.frequency.exponentialRampToValueAtTime(b.formants[0] * 1.1, t0 + b.dur);
          breathFilter.Q.value = 1.6;

          const breathGain = ctx.createGain();
          breathGain.gain.setValueAtTime(0.001, t0);
          breathGain.gain.linearRampToValueAtTime(b.breath, t0 + 0.014);
          breathGain.gain.exponentialRampToValueAtTime(0.001, t0 + b.dur * 0.92);

          breathSrc.connect(breathFilter);
          breathFilter.connect(breathGain);
          breathGain.connect(bus);
          breathSrc.start(t0, Math.random() * 0.4, b.dur + 0.02);
        }

        const source = ctx.createOscillator();
        source.type = 'sawtooth';
        source.frequency.setValueAtTime(fStart, t0 + 0.008);
        source.frequency.exponentialRampToValueAtTime(fPeak, t0 + b.dur * 0.28);
        source.frequency.exponentialRampToValueAtTime(fEnd, t0 + b.dur);

        const vibrato = ctx.createOscillator();
        const vibGain = ctx.createGain();
        vibrato.frequency.value = 11 + Math.random() * 5;
        vibGain.gain.value = 18;
        vibrato.connect(vibGain);
        vibGain.connect(source.frequency);

        const shaper = ctx.createWaveShaper();
        if (this.vocalCurve) shaper.curve = this.vocalCurve;

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.001, t0 + 0.008);
        env.gain.linearRampToValueAtTime(b.peak, t0 + 0.024);
        env.gain.setValueAtTime(b.peak * 0.86, t0 + b.dur * 0.55);
        env.gain.exponentialRampToValueAtTime(0.001, t0 + b.dur + 0.015);

        source.connect(shaper);

        const formantWeights = [0.55, 0.42, 0.2];
        const formantQs = [4.0, 5.2, 6.0];
        for (let i = 0; i < 3; i++) {
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(b.formants[i] * jitter, t0);
          bp.frequency.exponentialRampToValueAtTime(b.formants[i] * jitter * 0.86, t0 + b.dur);
          bp.Q.value = formantQs[i];

          const fg = ctx.createGain();
          fg.gain.value = formantWeights[i];

          shaper.connect(bp);
          bp.connect(fg);
          fg.connect(env);
        }

        const chest = ctx.createOscillator();
        chest.type = 'triangle';
        chest.frequency.setValueAtTime(fStart * 0.5, t0 + 0.008);
        chest.frequency.exponentialRampToValueAtTime(fEnd * 0.5, t0 + b.dur);
        const chestGain = ctx.createGain();
        chestGain.gain.setValueAtTime(0.001, t0 + 0.008);
        chestGain.gain.linearRampToValueAtTime(b.peak * 0.16, t0 + 0.02);
        chestGain.gain.exponentialRampToValueAtTime(0.001, t0 + b.dur);

        env.connect(bus);
        chest.connect(chestGain);
        chestGain.connect(bus);

        source.start(t0 + 0.006);
        source.stop(t0 + b.dur + 0.03);
        vibrato.start(t0 + 0.006);
        vibrato.stop(t0 + b.dur + 0.03);
        chest.start(t0 + 0.006);
        chest.stop(t0 + b.dur + 0.03);
      }
    });
  }

  // --- Batman: Tactile cape swoosh (played while voice is debounced / loading) + milestone ---

  _playBatmanTactile() {
    this._withRunningContext((ctx, master, now) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.12);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.14);

      if (this.noiseBuffer) {
        const whoosh = ctx.createBufferSource();
        whoosh.buffer = this.noiseBuffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1400, now);
        filter.frequency.exponentialRampToValueAtTime(280, now + 0.15);
        filter.Q.value = 1.1;

        const wGain = ctx.createGain();
        wGain.gain.setValueAtTime(0.001, now);
        wGain.gain.linearRampToValueAtTime(0.11, now + 0.025);
        wGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

        whoosh.connect(filter);
        filter.connect(wGain);
        wGain.connect(master);
        whoosh.start(now, Math.random() * 0.3, 0.18);
      }
    });
  }

  _playBatmanScore() {
    this._withRunningContext((ctx, master, now) => {
      const notes = [
        { freq: 146.83, start: 0.0, dur: 0.18, peak: 0.15 }, // D3
        { freq: 220.0, start: 0.09, dur: 0.24, peak: 0.14 }, // A3
        { freq: 293.66, start: 0.18, dur: 0.34, peak: 0.16 }, // D4
      ];
      for (const n of notes) {
        const t0 = now + n.start;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(n.freq, t0);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(640, t0);
        filter.frequency.exponentialRampToValueAtTime(290, t0 + n.dur);
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.linearRampToValueAtTime(n.peak, t0 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + n.dur);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        osc.start(t0);
        osc.stop(t0 + n.dur + 0.02);
      }
    });
  }

  _playBatmanGameOver() {
    this._withRunningContext((ctx, master, now) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.44);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, now);
      filter.frequency.exponentialRampToValueAtTime(100, now + 0.44);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.5);
    });
  }

  // --- Dina: Cute pastel-pink bubble-pop & music-box sparkle tones ---

  _playDinaJump() {
    const n = DINA_JUMP_NOTES[this._dinaJumpIdx % DINA_JUMP_NOTES.length];
    this._dinaJumpIdx++;

    this._withRunningContext((ctx, master, now) => {
      const pop = ctx.createOscillator();
      const popGain = ctx.createGain();
      pop.type = 'sine';
      pop.frequency.setValueAtTime(n.f0, now);
      pop.frequency.exponentialRampToValueAtTime(n.f1, now + 0.055);
      pop.frequency.exponentialRampToValueAtTime(n.f2, now + 0.13);

      popGain.gain.setValueAtTime(0.001, now);
      popGain.gain.linearRampToValueAtTime(0.22, now + 0.007);
      popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.155);

      pop.connect(popGain);
      popGain.connect(master);
      pop.start(now);
      pop.stop(now + 0.165);

      const bell = ctx.createOscillator();
      const bellOver = ctx.createOscillator();
      const bellFilter = ctx.createBiquadFilter();
      const bellGain = ctx.createGain();

      bell.type = 'sine';
      bell.frequency.setValueAtTime(n.bell, now + 0.035);
      bellOver.type = 'sine';
      bellOver.frequency.setValueAtTime(n.bell * 2, now + 0.035);

      bellFilter.type = 'lowpass';
      bellFilter.frequency.setValueAtTime(4200, now + 0.035);

      bellGain.gain.setValueAtTime(0.001, now + 0.035);
      bellGain.gain.linearRampToValueAtTime(0.095, now + 0.044);
      bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

      const overGain = ctx.createGain();
      overGain.gain.value = 0.25;

      bell.connect(bellFilter);
      bellOver.connect(overGain);
      overGain.connect(bellFilter);
      bellFilter.connect(bellGain);
      bellGain.connect(master);

      bell.start(now + 0.035);
      bell.stop(now + 0.25);
      bellOver.start(now + 0.035);
      bellOver.stop(now + 0.25);
    });
  }

  _playDinaScore() {
    this._withRunningContext((ctx, master, now) => {
      const notes = [
        { freq: 1046.5, start: 0.0, dur: 0.22, peak: 0.12 },   // C6
        { freq: 1318.51, start: 0.055, dur: 0.24, peak: 0.13 }, // E6
        { freq: 1567.98, start: 0.11, dur: 0.26, peak: 0.13 },  // G6
        { freq: 1975.53, start: 0.165, dur: 0.28, peak: 0.12 }, // B6
        { freq: 2093.0, start: 0.22, dur: 0.42, peak: 0.14 },   // C7
      ];

      const bus = ctx.createGain();
      bus.gain.value = 1;
      bus.connect(master);

      const delay = ctx.createDelay(0.4);
      delay.delayTime.value = 0.11;
      const wet = ctx.createGain();
      wet.gain.value = 0.22;
      bus.connect(delay);
      delay.connect(wet);
      wet.connect(master);

      for (const n of notes) {
        const t0 = now + n.start;
        const osc = ctx.createOscillator();
        const over = ctx.createOscillator();
        const overGain = ctx.createGain();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.freq, t0);
        over.type = 'sine';
        over.frequency.setValueAtTime(n.freq * 2, t0);
        overGain.gain.value = 0.18;

        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.linearRampToValueAtTime(n.peak, t0 + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + n.dur);

        osc.connect(gain);
        over.connect(overGain);
        overGain.connect(gain);
        gain.connect(bus);

        osc.start(t0);
        osc.stop(t0 + n.dur + 0.02);
        over.start(t0);
        over.stop(t0 + n.dur + 0.02);
      }
    });
  }

  _playDinaGameOver() {
    this._withRunningContext((ctx, master, now) => {
      const notes = [
        { freq: 783.99, endFreq: 740.0, start: 0.0, dur: 0.16, peak: 0.15 },
        { freq: 659.25, endFreq: 622.25, start: 0.13, dur: 0.18, peak: 0.14 },
        { freq: 523.25, endFreq: 480.0, start: 0.27, dur: 0.34, peak: 0.15 },
      ];
      for (const n of notes) {
        const t0 = now + n.start;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.freq, t0);
        osc.frequency.exponentialRampToValueAtTime(n.endFreq, t0 + n.dur);

        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.linearRampToValueAtTime(n.peak, t0 + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + n.dur);

        osc.connect(gain);
        gain.connect(master);
        osc.start(t0);
        osc.stop(t0 + n.dur + 0.02);
      }
    });
  }

  // --- Built-in Web Audio packs & fallbacks for themed editions ---

  _playNarutoJump() {
    this._withRunningContext((ctx, master, now) => {
      if (this.noiseBuffer) {
        const whoosh = ctx.createBufferSource();
        whoosh.buffer = this.noiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(900, now);
        bp.frequency.exponentialRampToValueAtTime(2400, now + 0.1);
        bp.Q.value = 1.4;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.18, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        whoosh.connect(bp);
        bp.connect(g);
        g.connect(master);
        whoosh.start(now, Math.random() * 0.3, 0.15);
      }
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.15, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + 0.12);
    });
  }

  _playSquidJump() {
    this._withRunningContext((ctx, master, now) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.07);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + 0.12);
    });
  }

  _playWednesdayJump() {
    this._withRunningContext((ctx, master, now) => {
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(246.94, now);
      osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.06);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(1400, now);
      flt.frequency.exponentialRampToValueAtTime(420, now + 0.14);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.16, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(flt);
      flt.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + 0.16);
    });
  }

  _playGodzillaJump() {
    this._withRunningContext((ctx, master, now) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(520, now);
      osc.frequency.setValueAtTime(130, now);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.18);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.22, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(flt);
      flt.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + 0.23);
    });
  }

  _playHalloweenJump() {
    this._withRunningContext((ctx, master, now) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.09);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.15);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + 0.18);
    });
  }

  _playSantaJump() {
    this._withRunningContext((ctx, master, now) => {
      [1318.51, 1760.0].forEach((freq, i) => {
        const t0 = now + i * 0.032;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0);
        g.gain.setValueAtTime(0.001, t0);
        g.gain.linearRampToValueAtTime(0.13, t0 + 0.005);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
        osc.connect(g);
        g.connect(master);
        osc.start(t0);
        osc.stop(t0 + 0.17);
      });
    });
  }

  _playMarioJump() {
    this._withRunningContext((ctx, master, now) => {
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.11);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(2800, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(flt);
      flt.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + 0.14);
    });
  }

  _playArpScore(freqs, wave = 'triangle') {
    this._withRunningContext((ctx, master, now) => {
      freqs.forEach((f, idx) => {
        const t0 = now + idx * 0.065;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(f, t0);
        const peak = wave === 'square' ? 0.1 : 0.15;
        g.gain.setValueAtTime(0.001, t0);
        g.gain.linearRampToValueAtTime(peak, t0 + 0.006);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
        osc.connect(g);
        g.connect(master);
        osc.start(t0);
        osc.stop(t0 + 0.24);
      });
    });
  }

  _playLowCrash(f0, f1, dur) {
    this._withRunningContext((ctx, master, now) => {
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(f1, now + dur);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(620, now);
      flt.frequency.exponentialRampToValueAtTime(120, now + dur);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.24, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(flt);
      flt.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    });
  }

  _playDescendFail(freqs, wave = 'triangle') {
    this._withRunningContext((ctx, master, now) => {
      freqs.forEach((f, idx) => {
        const t0 = now + idx * 0.1;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(f, t0);
        osc.frequency.exponentialRampToValueAtTime(f * 0.9, t0 + 0.18);
        const peak = wave === 'square' ? 0.1 : 0.15;
        g.gain.setValueAtTime(0.001, t0);
        g.gain.linearRampToValueAtTime(peak, t0 + 0.008);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
        osc.connect(g);
        g.connect(master);
        osc.start(t0);
        osc.stop(t0 + 0.24);
      });
    });
  }
}
