import { SoftPianoSynth } from './softPianoSynth';

// Auto-detect any optional custom audio file dropped into src/assets/audio/
const audioModules = import.meta.glob<string>(
  '../assets/audio/*.{mp3,wav,ogg,m4a}',
  { eager: true, import: 'default' }
);

type Listener = (playing: boolean) => void;

class MusicManager {
  private customTrackUrl: string | null;
  private audio: HTMLAudioElement | null = null;
  private synth: SoftPianoSynth | null = null;
  private fadeTimer: number | null = null;
  private playing = false;
  private listeners = new Set<Listener>();

  constructor() {
    const entries = Object.values(audioModules);
    this.customTrackUrl = entries.length > 0 ? entries[0] : null;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.playing);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn(this.playing));
  }

  isPlaying(): boolean {
    return this.playing;
  }

  private fadeAudioTo(audio: HTMLAudioElement, target: number, onDone?: () => void) {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
    }
    this.fadeTimer = window.setInterval(() => {
      const diff = target - audio.volume;
      if (Math.abs(diff) <= 0.03) {
        audio.volume = target;
        if (this.fadeTimer !== null) {
          window.clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
        onDone?.();
      } else {
        audio.volume = Math.max(0, Math.min(1, audio.volume + Math.sign(diff) * 0.035));
      }
    }, 55);
  }

  private async startSynth() {
    if (!this.synth) {
      this.synth = new SoftPianoSynth();
    }
    await this.synth.start();
    this.playing = true;
    this.emit();
  }

  async start(): Promise<void> {
    if (this.playing) return;

    if (this.customTrackUrl) {
      try {
        if (!this.audio) {
          const audio = new Audio(this.customTrackUrl);
          audio.loop = true;
          audio.preload = 'auto';
          audio.volume = 0;
          this.audio = audio;
        }
        await this.audio.play();
        this.fadeAudioTo(this.audio, 0.42);
        this.playing = true;
        this.emit();
        return;
      } catch {
        await this.startSynth();
        return;
      }
    }

    await this.startSynth();
  }

  stop(): void {
    if (!this.playing) return;
    if (this.audio && !this.audio.paused) {
      const a = this.audio;
      this.fadeAudioTo(a, 0, () => a.pause());
    }
    this.synth?.stop();
    this.playing = false;
    this.emit();
  }

  async toggle(): Promise<void> {
    if (this.playing) {
      this.stop();
    } else {
      await this.start();
    }
  }
}

export const musicManager = new MusicManager();
