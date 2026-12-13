// Tiny Web Audio sound kit — no audio files. Off unless the visitor opts in
// at the intro gate (Funtech-style "sound ON / OFF").
import { useSyncExternalStore } from 'react';

let enabled = false;
const listeners = new Set<() => void>();
let ctx: AudioContext | null = null;

export const setSound = (on: boolean) => {
  enabled = on;
  try {
    sessionStorage.setItem('sound', on ? '1' : '0');
  } catch {
    /* storage blocked — fine */
  }
  listeners.forEach((l) => l());
};

export const useSound = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => enabled
  );

type Kind = 'pop' | 'good' | 'bad' | 'tick' | 'win';

const notes: Record<Kind, [number, number, OscillatorType, number][]> = {
  pop: [[660, 0, 'triangle', 0.08]],
  tick: [[1200, 0, 'square', 0.03]],
  good: [[880, 0, 'square', 0.06], [1320, 0.06, 'square', 0.08]],
  bad: [[200, 0, 'sawtooth', 0.15]],
  win: [[523, 0, 'square', 0.1], [659, 0.1, 'square', 0.1], [784, 0.2, 'square', 0.1], [1046, 0.3, 'square', 0.2]],
};

export const play = (kind: Kind) => {
  if (!enabled) return;
  try {
    ctx ??= new AudioContext();
    const t0 = ctx.currentTime;
    for (const [freq, at, type, dur] of notes[kind]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, t0 + at);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + at + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0 + at);
      osc.stop(t0 + at + dur + 0.02);
    }
  } catch {
    /* audio unavailable */
  }
};
