import Log from "../../common/Log";

interface Note {
  frequency: number;
  duration: number;
}

// Short rising "time's up" motif: C5, E5, G5, C6
const EXPIRY_MELODY: Note[] = [
  { frequency: 523.25, duration: 0.16 },
  { frequency: 659.25, duration: 0.16 },
  { frequency: 783.99, duration: 0.16 },
  { frequency: 1046.5, duration: 0.45 }
];

const NOTE_GAP = 0.04;

export const playExpiryMelody = (): void => {
  try {
    const AudioContextClass =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) {
      Log.trace("Web Audio API not supported, skipping melody", "melody");
      return;
    }
    const ctx = new AudioContextClass();
    void ctx.resume();
    let t = ctx.currentTime + 0.05;
    for (const note of EXPIRY_MELODY) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = note.frequency;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.3, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + note.duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + note.duration + 0.05);
      t += note.duration + NOTE_GAP;
    }
    const totalMs = (t - ctx.currentTime + 0.2) * 1000;
    window.setTimeout(() => void ctx.close(), totalMs);
  } catch (err) {
    Log.error(`playing the expiry melody failed: ${(err as Error).message}`, "melody");
  }
};
