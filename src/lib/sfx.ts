// Lightweight Web Audio sound utility.
// All synthesis is local (no assets), respects a persisted mute flag, and
// fails silently if the browser blocks audio until a user gesture happens.

export type SfxName =
  | 'click'
  | 'windowOpen'
  | 'windowClose'
  | 'chime'
  | 'unlock';

const MUTED_KEY = 'janaos-muted';

function readMuted(): boolean {
  try {
    return localStorage.getItem(MUTED_KEY) === '1';
  } catch {
    return false;
  }
}

let ctx: AudioContext | null = null;
let muted = readMuted();

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    return ctx;
  } catch {
    return null;
  }
}

function note(
  c: AudioContext,
  freq: number,
  at: number,
  dur: number,
  type: OscillatorType = 'sine',
  vol = 0.06
) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  const t = c.currentTime + at;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function sweep(c: AudioContext, from: number, to: number, dur: number, vol = 0.05) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = 'sine';
  const t = c.currentTime;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const sfx = {
  /** Call on first user gesture so the AudioContext is allowed to start. */
  unlockAudio() {
    getCtx();
  },
  isMuted() {
    return muted;
  },
  setMuted(value: boolean) {
    muted = value;
    try {
      localStorage.setItem(MUTED_KEY, value ? '1' : '0');
    } catch {
      /* storage unavailable — mute still applies for this session */
    }
  },
  toggleMuted() {
    this.setMuted(!muted);
    return muted;
  },
  play(name: SfxName) {
    if (muted) return;
    try {
      const c = getCtx();
      if (!c || c.state !== 'running') return;
      switch (name) {
        case 'click':
          note(c, 950, 0, 0.06, 'triangle', 0.045);
          break;
        case 'windowOpen':
          note(c, 440, 0, 0.1, 'sine', 0.05);
          note(c, 660, 0.07, 0.12, 'sine', 0.05);
          break;
        case 'windowClose':
          note(c, 660, 0, 0.09, 'sine', 0.045);
          note(c, 440, 0.06, 0.11, 'sine', 0.045);
          break;
        case 'chime':
          note(c, 659, 0, 0.22, 'triangle', 0.05);
          note(c, 880, 0.1, 0.22, 'triangle', 0.05);
          note(c, 988, 0.2, 0.3, 'triangle', 0.045);
          break;
        case 'unlock':
          sweep(c, 300, 900, 0.5, 0.05);
          note(c, 1318, 0.35, 0.3, 'sine', 0.04);
          note(c, 1760, 0.5, 0.4, 'sine', 0.035);
          break;
      }
    } catch {
      /* audio is best-effort only */
    }
  },
};
