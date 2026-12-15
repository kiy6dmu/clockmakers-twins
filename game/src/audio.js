// Tiny synthesized sound: chimes for a find, a soft thud for a mistake, a
// little fanfare for a finished scene. No audio files, nothing to download.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }

function ensure() {
  if (ctx === null) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  env.gain.setValueAtTime(0, ac.currentTime + at);
  env.gain.linearRampToValueAtTime(gain, ac.currentTime + at + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.05);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5];

export function playFind(streak) {
  const base = SCALE[Math.min(SCALE.length - 1, Math.max(0, streak - 1))];
  tone(base, 0, 0.5, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.55, 'sine', 0.12);
  tone(base * 2, 0.14, 0.6, 'triangle', 0.08);
}

export function playMistake() {
  tone(146.83, 0, 0.28, 'triangle', 0.14);
  tone(110, 0.05, 0.32, 'sine', 0.12);
}

export function playHint() {
  tone(1567.98, 0, 0.4, 'sine', 0.08);
  tone(2093, 0.12, 0.5, 'sine', 0.06);
}

export function playClick() {
  tone(739.99, 0, 0.12, 'triangle', 0.07);
}

export function playFanfare() {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5].forEach((f, i) => {
    tone(f, i * 0.13, 0.7, 'triangle', 0.14);
  });
  tone(261.63, 0, 1.4, 'sine', 0.08);
  tone(392, 0.26, 1.2, 'sine', 0.07);
}

export function playTimeUp() {
  [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.22, 0.6, 'triangle', 0.13));
}
