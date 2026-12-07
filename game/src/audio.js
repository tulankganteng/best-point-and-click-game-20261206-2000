// WebAudio bleeps generated in code: no audio files, nothing fetched.
// Every sound is a short oscillator phrase, built on the first user gesture
// (browsers block audio before one) and silenced by the mute toggle.

let audioCtx = null;
let muted = false;

function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') void audioCtx.resume();
  return audioCtx;
}

/** Call from the first pointer or key gesture so later sounds may play. */
export function unlockAudio() {
  ensureAudio();
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function tone(freq, startAt, dur, type, vol) {
  if (muted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = ctx.currentTime + startAt;
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** Soft UI click. */
export function playClick() {
  tone(660, 0, 0.07, 'triangle', 0.12);
}

/** Two-note pickup chime. */
export function playPickup() {
  tone(523, 0, 0.12, 'sine', 0.16);
  tone(784, 0.09, 0.18, 'sine', 0.16);
}

/** Low clunk for the chest lock opening. */
export function playUnlock() {
  tone(196, 0, 0.1, 'square', 0.1);
  tone(294, 0.1, 0.14, 'square', 0.1);
  tone(392, 0.2, 0.2, 'triangle', 0.12);
}

/** A falling pour: a quick descending run. */
export function playPour() {
  tone(440, 0, 0.08, 'sine', 0.1);
  tone(392, 0.08, 0.08, 'sine', 0.1);
  tone(330, 0.16, 0.12, 'sine', 0.1);
}

/** A match strike: a bright crackle of three short ticks. */
export function playStrike() {
  tone(1200, 0, 0.05, 'square', 0.07);
  tone(1500, 0.06, 0.05, 'square', 0.07);
  tone(880, 0.12, 0.25, 'triangle', 0.12);
}

/** The beacon catches: a rising arpeggio as the light comes on. */
export function playBeacon() {
  const notes = [262, 330, 392, 523, 659, 784];
  notes.forEach((freq, i) => tone(freq, i * 0.09, 0.3, 'triangle', 0.14));
}

/** A dull thud for a locked door or a wrong use. */
export function playThud() {
  tone(110, 0, 0.12, 'sine', 0.14);
}
