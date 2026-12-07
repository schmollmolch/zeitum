// @vitest-environment jsdom
import { it, expect, vi, afterEach } from "vitest";
import { playExpiryMelody } from "./melody";

afterEach(() => {
  vi.unstubAllGlobals();
});

interface FakeOscillator {
  type: string;
  frequency: { value: number };
  connect: ReturnType<typeof vi.fn>;
  start: ReturnType<typeof vi.fn>;
  stop: ReturnType<typeof vi.fn>;
}

const stubAudioContext = () => {
  const oscillators: FakeOscillator[] = [];
  const resume = vi.fn().mockResolvedValue(undefined);
  class FakeAudioContext {
    currentTime = 0;
    destination = {};
    resume = resume;
    createOscillator(): FakeOscillator {
      const osc: FakeOscillator = {
        type: "",
        frequency: { value: 0 },
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn()
      };
      oscillators.push(osc);
      return osc;
    }
    createGain() {
      return {
        gain: {
          setValueAtTime: vi.fn(),
          exponentialRampToValueAtTime: vi.fn()
        },
        connect: vi.fn()
      };
    }
  }
  vi.stubGlobal("AudioContext", FakeAudioContext);
  return { oscillators, resume };
};

it("schedules the four melody notes and resumes the audio context", () => {
  const { oscillators, resume } = stubAudioContext();
  playExpiryMelody();
  expect(resume).toHaveBeenCalled();
  expect(oscillators.map(o => o.frequency.value)).toEqual([
    523.25, 659.25, 783.99, 1046.5
  ]);
  oscillators.forEach(o => {
    expect(o.start).toHaveBeenCalledTimes(1);
    expect(o.stop).toHaveBeenCalledTimes(1);
  });
});

it("does nothing when the Web Audio API is unavailable", () => {
  vi.stubGlobal("AudioContext", undefined);
  vi.stubGlobal("webkitAudioContext", undefined);
  expect(() => playExpiryMelody()).not.toThrow();
});
