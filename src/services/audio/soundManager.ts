/**
 * Synthesizes subtle UI and learning feedback sounds via Web Audio API without external audio files.
 */
class SoundManager {
  private ctx: AudioContext | null = null;
  private unlocked = false;

  unlock(): void {
    this.unlocked = true;
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private playTone(freq: number, durationSec: number, type: OscillatorType, gainVal: number, delay = 0): void {
    if (!this.unlocked || !this.ctx) return;
    try {
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + durationSec + 0.02);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  playCorrect(soundOn: boolean): void {
    if (!soundOn) return;
    this.unlock();
    this.playTone(523.25, 0.12, 'sine', 0.08, 0);
    this.playTone(659.25, 0.18, 'sine', 0.08, 0.08);
  }

  playIncorrect(soundOn: boolean): void {
    if (!soundOn) return;
    this.unlock();
    this.playTone(240, 0.16, 'triangle', 0.06, 0);
  }

  playCoin(soundOn: boolean): void {
    if (!soundOn) return;
    this.unlock();
    this.playTone(880, 0.09, 'sine', 0.06, 0);
    this.playTone(1174.66, 0.15, 'sine', 0.06, 0.07);
  }

  playLevelUp(soundOn: boolean): void {
    if (!soundOn) return;
    this.unlock();
    this.playTone(523.25, 0.12, 'sine', 0.08, 0);
    this.playTone(659.25, 0.12, 'sine', 0.08, 0.1);
    this.playTone(783.99, 0.24, 'sine', 0.09, 0.2);
  }
}

export const soundManager = new SoundManager();
