// apps/web/src/__tests__/synthAudio.test.ts
import { afterEach, describe, expect, it, vi } from 'vitest';
import { soundEngine } from '../audio/synthAudio';

interface MockAudioNode {
  connect: ReturnType<typeof vi.fn>;
}

function createMockAudioContextClass() {
  const createdOscillators: Array<{
    type: OscillatorType;
    frequency: {
      setValueAtTime: ReturnType<typeof vi.fn>;
      exponentialRampToValueAtTime: ReturnType<typeof vi.fn>;
    };
    start: ReturnType<typeof vi.fn>;
    stop: ReturnType<typeof vi.fn>;
    connect: ReturnType<typeof vi.fn>;
  }> = [];
  const createdBufferSources: Array<{
    buffer: unknown;
    start: ReturnType<typeof vi.fn>;
    connect: ReturnType<typeof vi.fn>;
  }> = [];
  const resumeMock = vi.fn().mockResolvedValue(undefined);
  const constructorSpy = vi.fn();

  class MockAudioContext {
    currentTime = 1.0;
    sampleRate = 44100;
    state: AudioContextState = 'running';
    destination = {};

    constructor() {
      constructorSpy();
    }

    resume = resumeMock;

    createOscillator() {
      const osc = {
        type: 'sine' as OscillatorType,
        frequency: {
          setValueAtTime: vi.fn(),
          exponentialRampToValueAtTime: vi.fn(),
        },
        start: vi.fn(),
        stop: vi.fn(),
        connect: vi.fn((dest: MockAudioNode) => dest),
      };
      createdOscillators.push(osc);
      return osc;
    }

    createGain() {
      return {
        gain: {
          setValueAtTime: vi.fn(),
          linearRampToValueAtTime: vi.fn(),
          exponentialRampToValueAtTime: vi.fn(),
        },
        connect: vi.fn((dest: MockAudioNode) => dest),
      };
    }

    createBuffer(_channels: number, length: number) {
      const channelData = new Float32Array(length);
      return {
        getChannelData: () => channelData,
      };
    }

    createBufferSource() {
      const src = {
        buffer: null as unknown,
        start: vi.fn(),
        connect: vi.fn((dest: MockAudioNode) => dest),
      };
      createdBufferSources.push(src);
      return src;
    }

    createBiquadFilter() {
      return {
        type: 'lowpass' as BiquadFilterType,
        frequency: { value: 0 },
        Q: { value: 0 },
        connect: vi.fn((dest: MockAudioNode) => dest),
      };
    }
  }

  return {
    MockAudioContext,
    constructorSpy,
    createdOscillators,
    createdBufferSources,
    resumeMock,
  };
}

describe('soundEngine SSR & mute safety', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    soundEngine.setMuted(false);
  });

  it('never throws in Node/SSR environment where AudioContext is absent', () => {
    expect(() => {
      soundEngine.unlock();
      soundEngine.setMuted(false);
      soundEngine.playChop();
      soundEngine.playPokeCrisp();
      soundEngine.playSizzle(0.15);
      soundEngine.playWokToss();
      soundEngine.playWokHeiBurst();
      soundEngine.playBubbleTick();
      soundEngine.playSugarCrack();
      soundEngine.playCondimentPop(2);
      soundEngine.playStampSeal('S');
      soundEngine.playStampSeal('F');
      soundEngine.setMuted(true);
      soundEngine.playChop();
    }).not.toThrow();
  });

  it('suppresses AudioContext instantiation and sound creation when muted', () => {
    const {
      MockAudioContext,
      constructorSpy,
      createdOscillators,
      createdBufferSources,
    } = createMockAudioContextClass();
    vi.stubGlobal('window', { AudioContext: MockAudioContext });

    soundEngine.setMuted(true);
    soundEngine.unlock();
    soundEngine.playWokHeiBurst();
    soundEngine.playStampSeal('S');

    expect(constructorSpy).not.toHaveBeenCalled();
    expect(createdOscillators).toHaveLength(0);
    expect(createdBufferSources).toHaveLength(0);
  });

  it('synthesizes pentatonic burst and S-grade stamp seal with Web Audio API and respects mute afterwards', () => {
    const {
      MockAudioContext,
      constructorSpy,
      createdOscillators,
      createdBufferSources,
    } = createMockAudioContextClass();
    vi.stubGlobal('window', { AudioContext: MockAudioContext });

    soundEngine.setMuted(false);
    soundEngine.playWokHeiBurst();

    expect(constructorSpy).toHaveBeenCalledTimes(1);
    // 6 pentatonic notes + 1 bandpass noise burst
    expect(createdOscillators).toHaveLength(6);
    expect(createdBufferSources).toHaveLength(1);
    expect(createdOscillators.every((osc) => osc.start.mock.calls.length === 1)).toBe(true);
    expect(createdBufferSources[0]?.start).toHaveBeenCalledTimes(1);

    const oscCountBeforeSeal = createdOscillators.length;
    soundEngine.playStampSeal('S');
    // 1 low thump + 4 chord notes for grade S
    expect(createdOscillators).toHaveLength(oscCountBeforeSeal + 5);

    const oscCountBeforeMute = createdOscillators.length;
    const noiseCountBeforeMute = createdBufferSources.length;
    soundEngine.setMuted(true);
    soundEngine.playWokHeiBurst();
    soundEngine.playStampSeal('S');

    expect(createdOscillators).toHaveLength(oscCountBeforeMute);
    expect(createdBufferSources).toHaveLength(noiseCountBeforeMute);
  });
});
