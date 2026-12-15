// Synthesised sound: soft chimes for finds, a low thud for wrong marks,
// a little arpeggio when a plate is complete. No audio files, no network.
let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (AudioCtor) context = new AudioCtor();
  }
  if (context && context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type = 'sine', gain = 0.16) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const at = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  amp.gain.setValueAtTime(0, at);
  amp.gain.linearRampToValueAtTime(gain, at + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

// A find chimes higher as the streak grows.
export function playFind(streak) {
  const base = 660 * Math.pow(2, Math.min(streak, 8) / 12);
  tone(base, 0, 0.35, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.4, 'sine', 0.13);
  tone(base * 2, 0.14, 0.45, 'triangle', 0.09);
}

export function playWrong() {
  tone(150, 0, 0.28, 'triangle', 0.2);
  tone(112, 0.05, 0.32, 'sine', 0.16);
}

export function playHint() {
  tone(880, 0, 0.22, 'sine', 0.1);
  tone(1174, 0.12, 0.3, 'sine', 0.1);
}

export function playComplete() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.13, 0.55, 'triangle', 0.15));
  tone(1318, 0.55, 0.8, 'sine', 0.12);
}

export function playTick() {
  tone(1046, 0, 0.09, 'square', 0.045);
}

export function setMuted(value) {
  muted = value;
  return muted;
}

export function isMuted() {
  return muted;
}
