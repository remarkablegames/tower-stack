export type SfxName = 'drop' | 'land' | 'perfect' | 'gameover' | 'start';

interface ToneOptions {
  type?: OscillatorType;
  volume?: number;
  endFrequency?: number;
  delay?: number;
}

export class Sfx {
  private context: AudioContext | null = null;

  play(name: SfxName): void {
    switch (name) {
      case 'drop':
        this.tone(210, 0.07, {
          type: 'triangle',
          volume: 0.56,
          endFrequency: 150,
        });
        break;

      case 'land':
        this.tone(120, 0.09, {
          type: 'sine',
          volume: 0.44,
          endFrequency: 80,
        });
        break;

      case 'perfect':
        this.tone(660, 0.12, { type: 'sine', volume: 0.36 });
        this.tone(880, 0.16, { type: 'sine', volume: 0.32, delay: 0.07 });
        this.tone(1320, 0.2, {
          type: 'triangle',
          volume: 0.2,
          delay: 0.14,
        });
        break;

      case 'gameover':
        this.tone(330, 0.16, {
          type: 'triangle',
          volume: 0.36,
          endFrequency: 260,
        });
        this.tone(246, 0.2, {
          type: 'triangle',
          volume: 0.32,
          endFrequency: 190,
          delay: 0.12,
        });
        this.tone(164, 0.34, {
          type: 'sine',
          volume: 0.4,
          endFrequency: 100,
          delay: 0.25,
        });
        break;

      case 'start':
        this.tone(392, 0.1, { type: 'sine', volume: 0.28 });
        this.tone(523, 0.14, {
          type: 'sine',
          volume: 0.28,
          delay: 0.08,
        });
        break;
    }
  }

  private tone(
    frequency: number,
    duration: number,
    { type = 'sine', volume = 0.32, endFrequency, delay = 0 }: ToneOptions = {},
  ): void {
    const context = this.getContext();
    if (!context) {
      return;
    }

    const start = context.currentTime + delay;
    const end = start + duration;

    const oscillator = context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (endFrequency !== undefined) {
      oscillator.frequency.exponentialRampToValueAtTime(endFrequency, end);
    }

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(end + 0.02);
  }

  private getContext(): AudioContext | null {
    if (!this.context) {
      try {
        this.context = new AudioContext();
      } catch {
        return null;
      }
    }

    if (this.context.state === 'suspended') {
      void this.context.resume();
    }

    return this.context;
  }
}
