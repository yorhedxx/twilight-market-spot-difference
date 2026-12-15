// Procedural WebAudio sounds for Twilight Market: no audio files, every
// tone is synthesised after the player's first gesture (autoplay policy).

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type, volume, slideTo) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + length);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

// A find chimes higher as the combo grows, so streaks sound like a scale.
export function playFind(combo) {
  const step = Math.min(combo, 8);
  const base = 523.25 * Math.pow(2, step / 12);
  tone(base, 0, 0.22, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.26, 'sine', 0.12);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.08);
}

export function playMiss() {
  tone(196, 0, 0.18, 'sawtooth', 0.05, 147);
  tone(147, 0.02, 0.2, 'triangle', 0.09, 110);
}

export function playHint() {
  tone(880, 0, 0.16, 'sine', 0.1);
  tone(1174.66, 0.1, 0.2, 'sine', 0.1);
  tone(1567.98, 0.2, 0.28, 'sine', 0.08);
}

export function playClick() {
  tone(659.25, 0, 0.07, 'triangle', 0.07);
}

export function playWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.34, 'triangle', 0.13));
  tone(1318.51, 0.82, 0.6, 'sine', 0.12);
}

export function playLose() {
  const notes = [392, 349.23, 311.13, 261.63];
  notes.forEach((freq, i) => tone(freq, i * 0.18, 0.36, 'triangle', 0.11));
}
