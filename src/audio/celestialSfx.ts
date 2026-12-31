/**
 * Subtle tactile Web Audio SFX for the enchanted celestial library.
 * All sounds are whisper-quiet, warm, acoustic-inspired (parchment rustles,
 * soft chimes, ascending pentatonic starlight notes, wax crack, quill shimmer)
 * and only fire after user interaction. Respects the user's SFX mute toggle.
 */

const CONSTELLATION_NOTES_HZ = [
  698.46, // F5  - The Dreamer
  783.99, // G5  - The Light
  880.0,  // A5  - The Journey
  1046.5, // C6  - The Mirror
  1174.66 // D6  - The Destiny
];

class CelestialSfxEngine {
  private ctx: AudioContext | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private enabled = true;
  private lastHoverAt = 0;

  setEnabled(value: boolean) {
    this.enabled = value;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private getCtx(): AudioContext | null {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuf) return this.noiseBuf;
    const len = Math.floor(ctx.sampleRate * 0.45);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuf = buf;
    return buf;
  }

  private playChime(
    ctx: AudioContext,
    freq: number,
    delay: number,
    duration: number,
    gainPeak: number
  ) {
    const start = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    const overtone = ctx.createOscillator();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, start);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(gainPeak * 0.18, start);
    overGain.gain.exponentialRampToValueAtTime(0.0001, start + duration * 0.45);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gainPeak, start + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = Math.min(4000, freq * 3.5);

    osc.connect(lp);
    overtone.connect(overGain);
    overGain.connect(lp);
    lp.connect(g);
    g.connect(ctx.destination);

    osc.start(start);
    overtone.start(start);
    osc.stop(start + duration + 0.05);
    overtone.stop(start + duration + 0.05);
  }

  private playPaperNoise(
    ctx: AudioContext,
    delay: number,
    duration: number,
    centerHz: number,
    gainPeak: number
  ) {
    const start = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(centerHz, start);
    bp.frequency.exponentialRampToValueAtTime(centerHz * 0.65, start + duration);
    bp.Q.value = 1.4;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gainPeak, start + duration * 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    src.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);

    src.start(start);
    src.stop(start + duration + 0.04);
  }

  /** Extremely faint crystalline hover shimmer */
  playHover() {
    const now = performance.now();
    if (now - this.lastHoverAt < 140) return;
    this.lastHoverAt = now;
    const ctx = this.getCtx();
    if (!ctx || ctx.state !== 'running') return;
    this.playChime(ctx, 1318.5, 0, 0.28, 0.014);
  }

  /** Soft wooden chime + faint page whisper on entering the library */
  playEnterLibrary() {
    const ctx = this.getCtx();
    if (!ctx) return;
    this.playPaperNoise(ctx, 0.0, 0.16, 1350, 0.032);
    this.playChime(ctx, 349.23, 0.0, 1.4, 0.042); // F4
    this.playChime(ctx, 523.25, 0.09, 1.5, 0.036); // C5
    this.playChime(ctx, 659.25, 0.19, 1.7, 0.03);  // E5
    this.playChime(ctx, 783.99, 0.31, 1.9, 0.022); // G5
  }

  /** Gentle paper turn + quiet harp pluck for navigation / storybook beats */
  playPageTurn() {
    const ctx = this.getCtx();
    if (!ctx) return;
    this.playPaperNoise(ctx, 0.0, 0.13, 1850, 0.034);
    this.playChime(ctx, 587.33, 0.02, 0.65, 0.026);
  }

  /** Crisp tiny wax snap + parchment unfold + shimmering celesta rise */
  playWaxSealBreak() {
    const ctx = this.getCtx();
    if (!ctx) return;
    // Wax crack transient
    this.playPaperNoise(ctx, 0.0, 0.055, 2900, 0.055);
    this.playPaperNoise(ctx, 0.04, 0.06, 1600, 0.04);
    // Paper unfolding rustle
    this.playPaperNoise(ctx, 0.48, 0.36, 1150, 0.045);
    // Gentle magic stardust shimmer
    const notes = [523.25, 659.25, 783.99, 880.0, 1046.5, 1318.5];
    notes.forEach((hz, i) => {
      this.playChime(ctx, hz, 0.24 + i * 0.095, 1.75, 0.028 - i * 0.002);
    });
  }

  /** Unique pentatonic star chime for each constellation (0..4) */
  playConstellationChime(index: number) {
    const ctx = this.getCtx();
    if (!ctx) return;
    const hz = CONSTELLATION_NOTES_HZ[index % CONSTELLATION_NOTES_HZ.length];
    this.playChime(ctx, hz, 0, 1.35, 0.038);
    this.playChime(ctx, hz * 1.5, 0.06, 1.0, 0.014);
  }

  /** Soft resolving chord when all five wishes have been uncovered */
  playAllWishesComplete() {
    const ctx = this.getCtx();
    if (!ctx) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((hz, i) => {
      this.playChime(ctx, hz, 0.2 + i * 0.09, 2.2, 0.028);
    });
  }

  /** Gentle parchment whisper + quill stroke + blooming harp arpeggio for signature */
  playSignatureReveal() {
    const ctx = this.getCtx();
    if (!ctx) return;
    this.playPaperNoise(ctx, 0.0, 0.22, 1250, 0.035);
    // Soft quill nib whispers during writing
    this.playPaperNoise(ctx, 0.55, 0.28, 3100, 0.016);
    this.playPaperNoise(ctx, 1.05, 0.26, 2850, 0.015);
    this.playPaperNoise(ctx, 1.58, 0.22, 2600, 0.012);

    const chord = [440.0, 523.25, 659.25, 783.99, 880.0, 1046.5];
    chord.forEach((hz, i) => {
      this.playChime(ctx, hz, 0.35 + i * 0.17, 2.5, 0.026);
    });
  }

  /** Subtle click tick when toggling audio controls */
  playToggleTick() {
    const ctx = this.getCtx();
    if (!ctx) return;
    this.playChime(ctx, 880, 0, 0.26, 0.02);
  }
}

export const celestialSfx = new CelestialSfxEngine();
