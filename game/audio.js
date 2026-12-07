// The Midnight Noodle Cart — synthesized sounds (WebAudio, no files, no
// network). Every effect is a short oscillator/noise envelope made live.

let ctx = null;

function ac() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      return null;
    }
  }
  return ctx;
}

function tone(freq, dur, type, vol, when = 0) {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + when;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(c.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

export const sfx = {
  click() { tone(660, 0.07, 'triangle', 0.12); },
  pour() {
    tone(300, 0.4, 'sine', 0.1);
    tone(210, 0.5, 'sine', 0.08, 0.08);
  },
  sizzle() {
    tone(1800, 0.25, 'sawtooth', 0.03);
    tone(2400, 0.2, 'sawtooth', 0.02, 0.05);
  },
  bell() {
    tone(880, 0.9, 'sine', 0.16);
    tone(1320, 0.7, 'sine', 0.08, 0.02);
  },
  win() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, 'triangle', 0.14, i * 0.14));
  },
};

export function playFor(state) {
  if (state.flags.won) sfx.win();
  else if (state.flags.brothSpiced) sfx.sizzle();
  else sfx.click();
}
