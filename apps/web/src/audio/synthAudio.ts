// apps/web/src/audio/synthAudio.ts
import type { DishGrade } from '@repo/game-core';

class SynthAudioEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  setMuted(muted: boolean): void {
    this.muted = muted;
  }

  private ensureCtx(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  unlock(): void {
    this.ensureCtx();
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.18,
    delay = 0,
  ): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + duration);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.01);
  }

  private playNoise(duration: number, bandpassHz: number, gainPeak = 0.12): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    for (let i = 0; i < sampleCount; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.85 * b0 + white * 0.15;
      data[i] = b0;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = bandpassHz;
    filter.Q.value = 1.2;
    const gain = ctx.createGain();
    const t0 = ctx.currentTime;
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(t0);
  }

  playChop(): void {
    this.playTone(250, 88, 0.055, 'triangle', 0.22);
    this.playNoise(0.04, 1600, 0.08);
  }

  playPokeCrisp(): void {
    this.playNoise(0.065, 2800, 0.16);
    this.playTone(620, 210, 0.05, 'sine', 0.14);
  }

  playSizzle(durationSec = 0.24): void {
    this.playNoise(durationSec, 2200, 0.13);
  }

  playWokToss(): void {
    this.playTone(180, 95, 0.09, 'sawtooth', 0.1);
    this.playNoise(0.11, 1400, 0.12);
  }

  playWokHeiBurst(): void {
    // 宫商角徵羽 C5-D5-E5-G5-A5-C6 五声音阶上行祥云音效
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    pentatonic.forEach((hz, i) => {
      this.playTone(hz, hz * 1.01, 0.18, 'sine', 0.14, i * 0.045);
    });
    this.playNoise(0.28, 1900, 0.12);
  }

  playBubbleTick(): void {
    this.playTone(420, 660, 0.05, 'sine', 0.09);
  }

  playSugarCrack(): void {
    this.playTone(1320, 880, 0.045, 'triangle', 0.16, 0);
    this.playTone(1760, 1180, 0.05, 'triangle', 0.16, 0.055);
  }

  playCondimentPop(pitchStep = 0): void {
    const base = 392 * Math.pow(1.08, pitchStep % 6);
    this.playTone(base, base * 1.35, 0.075, 'sine', 0.15);
  }

  playStampSeal(grade: DishGrade): void {
    this.playTone(96, 38, 0.18, 'sine', 0.28, 0);
    if (grade === 'F') {
      this.playTone(310, 155, 0.32, 'sawtooth', 0.12, 0.08);
      return;
    }
    const chord =
      grade === 'S'
        ? [523.25, 659.25, 783.99, 1046.5]
        : grade === 'A'
          ? [523.25, 659.25, 783.99]
          : [440, 587.33];
    chord.forEach((hz, idx) => {
      this.playTone(hz, hz, 0.28, 'triangle', 0.12, 0.06 + idx * 0.035);
    });
  }
}

export const soundEngine = new SynthAudioEngine();
