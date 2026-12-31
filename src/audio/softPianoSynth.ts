/**
 * Composed, intimate felt upright piano & warm celestial library ambience.
 * Features multi-partial string modeling, subtle double-string unison detune,
 * soft felt-hammer transients, velocity shaping, rubato timing, and a warm
 * low-pass damped library hall reverb with gentle compression for phone speakers.
 */

type NoteEvent = {
  midi: number;
  beat: number;
  dur: number;
  vel: number;
  isSparkle?: boolean;
};

type BarScore = {
  notes: NoteEvent[];
  beats: number;
};

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Original 16-bar tender New Year lullaby in F Major / D Minor (62 BPM feel)
const SCORE: BarScore[] = [
  {
    beats: 4,
    notes: [
      { midi: 41, beat: 0.0, dur: 4.4, vel: 0.28 },
      { midi: 48, beat: 0.52, dur: 3.8, vel: 0.18 },
      { midi: 57, beat: 1.04, dur: 3.2, vel: 0.16 },
      { midi: 64, beat: 1.56, dur: 2.9, vel: 0.17 },
      { midi: 72, beat: 2.02, dur: 2.4, vel: 0.22 },
      { midi: 69, beat: 3.04, dur: 1.8, vel: 0.19 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 40, beat: 0.0, dur: 4.3, vel: 0.24 },
      { midi: 48, beat: 0.54, dur: 3.6, vel: 0.16 },
      { midi: 55, beat: 1.05, dur: 3.1, vel: 0.16 },
      { midi: 64, beat: 1.58, dur: 2.7, vel: 0.15 },
      { midi: 67, beat: 2.0, dur: 2.6, vel: 0.24 },
      { midi: 72, beat: 3.15, dur: 1.6, vel: 0.15, isSparkle: true },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 38, beat: 0.0, dur: 4.5, vel: 0.27 },
      { midi: 45, beat: 0.5, dur: 3.8, vel: 0.17 },
      { midi: 53, beat: 1.02, dur: 3.3, vel: 0.16 },
      { midi: 64, beat: 1.54, dur: 2.8, vel: 0.19 },
      { midi: 69, beat: 2.08, dur: 2.4, vel: 0.24 },
      { midi: 65, beat: 3.08, dur: 1.9, vel: 0.2 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 46, beat: 0.0, dur: 4.4, vel: 0.25 },
      { midi: 53, beat: 0.55, dur: 3.6, vel: 0.16 },
      { midi: 58, beat: 1.08, dur: 3.1, vel: 0.15 },
      { midi: 62, beat: 1.6, dur: 2.9, vel: 0.19 },
      { midi: 64, beat: 2.42, dur: 2.2, vel: 0.21 },
      { midi: 62, beat: 3.25, dur: 1.8, vel: 0.17 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 45, beat: 0.0, dur: 4.3, vel: 0.25 },
      { midi: 53, beat: 0.52, dur: 3.6, vel: 0.16 },
      { midi: 60, beat: 1.04, dur: 3.1, vel: 0.17 },
      { midi: 64, beat: 1.56, dur: 2.6, vel: 0.18 },
      { midi: 69, beat: 2.02, dur: 2.5, vel: 0.23 },
      { midi: 74, beat: 3.02, dur: 1.9, vel: 0.22 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 43, beat: 0.0, dur: 4.4, vel: 0.26 },
      { midi: 50, beat: 0.52, dur: 3.7, vel: 0.17 },
      { midi: 58, beat: 1.04, dur: 3.2, vel: 0.16 },
      { midi: 65, beat: 1.58, dur: 2.8, vel: 0.18 },
      { midi: 72, beat: 2.0, dur: 2.1, vel: 0.24 },
      { midi: 70, beat: 3.0, dur: 1.9, vel: 0.2 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 36, beat: 0.0, dur: 4.5, vel: 0.27 },
      { midi: 48, beat: 0.5, dur: 3.8, vel: 0.18 },
      { midi: 55, beat: 1.0, dur: 3.2, vel: 0.16 },
      { midi: 62, beat: 1.52, dur: 2.9, vel: 0.18 },
      { midi: 65, beat: 2.04, dur: 2.4, vel: 0.21 },
      { midi: 64, beat: 3.12, dur: 2.1, vel: 0.2 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 41, beat: 0.0, dur: 4.8, vel: 0.26 },
      { midi: 48, beat: 0.6, dur: 4.1, vel: 0.16 },
      { midi: 55, beat: 1.18, dur: 3.6, vel: 0.15 },
      { midi: 60, beat: 1.75, dur: 3.1, vel: 0.16 },
      { midi: 64, beat: 2.35, dur: 2.7, vel: 0.19 },
      { midi: 76, beat: 2.95, dur: 2.1, vel: 0.12, isSparkle: true },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 38, beat: 0.0, dur: 4.3, vel: 0.27 },
      { midi: 50, beat: 0.5, dur: 3.6, vel: 0.17 },
      { midi: 57, beat: 1.0, dur: 3.2, vel: 0.16 },
      { midi: 72, beat: 1.06, dur: 2.1, vel: 0.23 },
      { midi: 74, beat: 2.0, dur: 1.9, vel: 0.25 },
      { midi: 76, beat: 2.98, dur: 2.2, vel: 0.24 },
      { midi: 79, beat: 3.55, dur: 1.6, vel: 0.11, isSparkle: true },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 46, beat: 0.0, dur: 4.5, vel: 0.27 },
      { midi: 53, beat: 0.52, dur: 3.7, vel: 0.17 },
      { midi: 60, beat: 1.05, dur: 3.2, vel: 0.17 },
      { midi: 77, beat: 1.52, dur: 2.5, vel: 0.24 },
      { midi: 74, beat: 2.52, dur: 2.2, vel: 0.21 },
      { midi: 72, beat: 3.25, dur: 1.8, vel: 0.19 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 45, beat: 0.0, dur: 2.6, vel: 0.25 },
      { midi: 52, beat: 0.5, dur: 2.2, vel: 0.16 },
      { midi: 60, beat: 0.96, dur: 2.2, vel: 0.17 },
      { midi: 72, beat: 1.02, dur: 2.0, vel: 0.22 },
      { midi: 38, beat: 2.05, dur: 2.6, vel: 0.25 },
      { midi: 53, beat: 2.55, dur: 2.2, vel: 0.16 },
      { midi: 69, beat: 2.98, dur: 2.2, vel: 0.22 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 43, beat: 0.0, dur: 4.3, vel: 0.26 },
      { midi: 50, beat: 0.52, dur: 3.7, vel: 0.16 },
      { midi: 57, beat: 1.04, dur: 3.1, vel: 0.16 },
      { midi: 70, beat: 1.55, dur: 2.5, vel: 0.23 },
      { midi: 69, beat: 2.55, dur: 2.2, vel: 0.2 },
      { midi: 67, beat: 3.28, dur: 1.9, vel: 0.19 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 36, beat: 0.0, dur: 4.4, vel: 0.27 },
      { midi: 46, beat: 0.55, dur: 3.8, vel: 0.17 },
      { midi: 53, beat: 1.08, dur: 3.3, vel: 0.17 },
      { midi: 62, beat: 1.58, dur: 2.8, vel: 0.18 },
      { midi: 69, beat: 2.1, dur: 2.3, vel: 0.22 },
      { midi: 72, beat: 3.05, dur: 1.9, vel: 0.21 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 45, beat: 0.0, dur: 4.3, vel: 0.24 },
      { midi: 53, beat: 0.52, dur: 3.7, vel: 0.16 },
      { midi: 60, beat: 1.04, dur: 3.1, vel: 0.16 },
      { midi: 76, beat: 1.62, dur: 2.3, vel: 0.21 },
      { midi: 72, beat: 2.65, dur: 2.2, vel: 0.2 },
      { midi: 69, beat: 3.35, dur: 1.9, vel: 0.17 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 43, beat: 0.0, dur: 2.6, vel: 0.23 },
      { midi: 50, beat: 0.55, dur: 2.2, vel: 0.15 },
      { midi: 58, beat: 1.06, dur: 2.1, vel: 0.15 },
      { midi: 65, beat: 1.55, dur: 2.0, vel: 0.18 },
      { midi: 36, beat: 2.05, dur: 2.8, vel: 0.24 },
      { midi: 48, beat: 2.55, dur: 2.4, vel: 0.15 },
      { midi: 64, beat: 3.05, dur: 2.3, vel: 0.18 },
      { midi: 67, beat: 3.45, dur: 2.1, vel: 0.16 },
    ],
  },
  {
    beats: 4,
    notes: [
      { midi: 41, beat: 0.0, dur: 5.2, vel: 0.25 },
      { midi: 48, beat: 0.62, dur: 4.5, vel: 0.15 },
      { midi: 57, beat: 1.24, dur: 3.9, vel: 0.14 },
      { midi: 60, beat: 1.85, dur: 3.4, vel: 0.15 },
      { midi: 67, beat: 2.45, dur: 3.0, vel: 0.17 },
      { midi: 77, beat: 3.1, dur: 2.2, vel: 0.11, isSparkle: true },
    ],
  },
];

const BEAT_SECONDS = 0.96;

export class SoftPianoSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private hammerBuffer: AudioBuffer | null = null;
  private barTimer: number | null = null;
  private barIndex = 0;
  private isPlaying = false;

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -20;
    compressor.knee.value = 18;
    compressor.ratio.value = 2.6;
    compressor.attack.value = 0.015;
    compressor.release.value = 0.25;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    const bodyWarmth = ctx.createBiquadFilter();
    bodyWarmth.type = 'lowshelf';
    bodyWarmth.frequency.value = 240;
    bodyWarmth.gain.value = 2.4;

    const feltRollOff = ctx.createBiquadFilter();
    feltRollOff.type = 'lowpass';
    feltRollOff.frequency.value = 2500;
    feltRollOff.Q.value = 0.55;

    const dryGain = ctx.createGain();
    dryGain.gain.value = 0.7;

    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.44;

    const reverb = ctx.createConvolver();
    reverb.buffer = this.createLibraryImpulse(ctx, 3.8);

    dryGain.connect(bodyWarmth);
    wetGain.connect(reverb);
    reverb.connect(bodyWarmth);
    bodyWarmth.connect(feltRollOff);
    feltRollOff.connect(compressor);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    this.hammerBuffer = this.createHammerNoise(ctx);
    this.ctx = ctx;
    this.masterGain = masterGain;
    this.compressor = compressor;
    this.dryGain = dryGain;
    this.wetGain = wetGain;
    this.reverbNode = reverb;

    return ctx;
  }

  private createLibraryImpulse(ctx: AudioContext, durationSec: number): AudioBuffer {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * durationSec);
    const buffer = ctx.createBuffer(2, len, rate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const fadeIn = Math.min(1, i / (rate * 0.035));
        const decay = Math.pow(1 - t, 2.75);
        const white = Math.random() * 2 - 1;
        const lpCoeff = 0.14 + 0.24 * (1 - t);
        prev = prev + lpCoeff * (white - prev);
        data[i] = prev * fadeIn * decay * 0.85;
      }
      [0.019, 0.034, 0.056].forEach((delaySec, idx) => {
        const pos = Math.floor((delaySec + ch * 0.004) * rate);
        if (pos < len) {
          data[pos] += (0.09 - idx * 0.02) * (ch === 0 ? 1 : -1);
        }
      });
    }

    return buffer;
  }

  private createHammerNoise(ctx: AudioContext): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * 0.032);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    return buf;
  }

  private playFeltPianoNote(
    midi: number,
    delaySec: number,
    durationSec: number,
    velocity: number
  ) {
    if (!this.ctx || !this.dryGain || !this.wetGain) return;
    const freq = midiToFreq(midi);
    const start = this.ctx.currentTime + delaySec;
    const isBass = midi < 52;

    const B = isBass ? 0.00018 : 0.00045;
    const partialFreq = (n: number) => freq * n * Math.sqrt(1 + B * n * n);

    const noteFilter = this.ctx.createBiquadFilter();
    noteFilter.type = 'lowpass';
    const brightness = isBass ? freq * 3.8 : Math.min(3400, freq * 4.4);
    noteFilter.frequency.setValueAtTime(brightness, start);
    noteFilter.frequency.exponentialRampToValueAtTime(
      Math.max(260, freq * 1.15),
      start + durationSec * 0.9
    );

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(velocity, start + 0.018);
    env.gain.exponentialRampToValueAtTime(velocity * 0.56, start + 0.14);
    env.gain.exponentialRampToValueAtTime(velocity * 0.24, start + durationSec * 0.45);
    env.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

    const pan = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    if (pan) {
      pan.pan.setValueAtTime(Math.max(-0.48, Math.min(0.48, (midi - 60) / 36)), start);
    }

    const osc1 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, start);
    osc1.detune.setValueAtTime(-1.5, start);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq, start);
    osc2.detune.setValueAtTime(1.6, start);

    const osc1Gain = this.ctx.createGain();
    osc1Gain.gain.value = 0.55;
    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.6;

    const h2 = this.ctx.createOscillator();
    h2.type = 'sine';
    h2.frequency.setValueAtTime(partialFreq(2), start);
    const h2Gain = this.ctx.createGain();
    h2Gain.gain.setValueAtTime(velocity * (isBass ? 0.5 : 0.34), start);
    h2Gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec * 0.62);

    const h3 = this.ctx.createOscillator();
    h3.type = 'sine';
    h3.frequency.setValueAtTime(partialFreq(3), start);
    const h3Gain = this.ctx.createGain();
    h3Gain.gain.setValueAtTime(velocity * 0.12, start);
    h3Gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec * 0.32);

    osc1.connect(osc1Gain);
    osc2.connect(osc2Gain);
    osc1Gain.connect(noteFilter);
    osc2Gain.connect(noteFilter);
    h2.connect(h2Gain);
    h2Gain.connect(noteFilter);
    h3.connect(h3Gain);
    h3Gain.connect(noteFilter);

    if (this.hammerBuffer) {
      const hammer = this.ctx.createBufferSource();
      hammer.buffer = this.hammerBuffer;
      const hFilter = this.ctx.createBiquadFilter();
      hFilter.type = 'bandpass';
      hFilter.frequency.value = isBass ? 240 : 480;
      hFilter.Q.value = 0.9;
      const hGain = this.ctx.createGain();
      hGain.gain.setValueAtTime(velocity * 0.24, start);
      hammer.connect(hFilter);
      hFilter.connect(hGain);
      hGain.connect(env);
      hammer.start(start);
    }

    noteFilter.connect(env);
    if (pan) {
      env.connect(pan);
      pan.connect(this.dryGain);
      pan.connect(this.wetGain);
    } else {
      env.connect(this.dryGain);
      env.connect(this.wetGain);
    }

    const stopAt = start + durationSec + 0.12;
    osc1.start(start);
    osc2.start(start);
    h2.start(start);
    h3.start(start);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    h2.stop(stopAt);
    h3.stop(stopAt);
  }

  private playCelestaEcho(midi: number, delaySec: number, velocity: number) {
    if (!this.ctx || !this.wetGain) return;
    const freq = midiToFreq(midi);
    const start = this.ctx.currentTime + delaySec;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(velocity, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 2.8);

    osc.connect(g);
    g.connect(this.wetGain);
    osc.start(start);
    osc.stop(start + 2.9);
  }

  private scheduleNextBar() {
    if (!this.isPlaying || !this.ctx) return;

    const bar = SCORE[this.barIndex % SCORE.length];
    const rubato = 1 + Math.sin(this.barIndex * 0.7) * 0.03;
    const barDurationSec = bar.beats * BEAT_SECONDS * rubato;

    for (const n of bar.notes) {
      const humanJitter = (Math.random() - 0.5) * 0.018;
      const delaySec = Math.max(0.01, n.beat * BEAT_SECONDS * rubato + humanJitter);
      const velJitter = 0.94 + Math.random() * 0.12;
      if (n.isSparkle) {
        this.playCelestaEcho(n.midi, delaySec, n.vel * velJitter);
      } else {
        this.playFeltPianoNote(
          n.midi,
          delaySec,
          n.dur * BEAT_SECONDS,
          n.vel * velJitter
        );
      }
    }

    this.barIndex += 1;
    this.barTimer = window.setTimeout(
      () => this.scheduleNextBar(),
      Math.floor(barDurationSec * 1000)
    );
  }

  async start(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.68, now + 1.8);

    if (this.barTimer === null) {
      this.scheduleNextBar();
    }
  }

  stop(): void {
    this.isPlaying = false;
    if (this.barTimer !== null) {
      window.clearTimeout(this.barTimer);
      this.barTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.95);
    }
  }

  destroy(): void {
    this.stop();
    if (this.reverbNode) {
      this.reverbNode.disconnect();
      this.reverbNode = null;
    }
    if (this.compressor) {
      this.compressor.disconnect();
      this.compressor = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
