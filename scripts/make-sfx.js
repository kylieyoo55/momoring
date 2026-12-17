// Generates the lesson sound effects in assets/sfx/ (16-bit mono WAV, 22.05 kHz).
// Soft, rounded tones that are easy on the ear: sine waves only (no buzzy square waves),
// mid pitches, a gentle attack and fade-out (no clicks), and a quiet overall level.
// Run: node scripts/make-sfx.js
const fs = require('fs');
const path = require('path');
const RATE = 22050;
const PEAK = 0.5; // loudest sample after normalising (0..1)

// A note: freq in Hz, start and length in seconds, volume 0..1, optional pitch slide.
function render(notes, total) {
  const buf = new Float32Array(Math.ceil(total * RATE));
  for (const n of notes) {
    const s0 = Math.floor(n.at * RATE), len = Math.floor(n.len * RATE);
    const attack = 0.015 * RATE, release = 0.04 * RATE;
    for (let i = 0; i < len && s0 + i < buf.length; i++) {
      const t = i / RATE;
      const f = n.slide ? n.f + (n.slide - n.f) * (i / len) : n.f;
      const ph = 2 * Math.PI * f * t;
      // Soft "marimba" tone: a pure sine plus a quiet octave that fades out quickly.
      const v = Math.sin(ph) + 0.12 * Math.sin(2 * ph) * Math.exp(-12 * t);
      const env = Math.min(1, i / attack) * Math.exp((-3 * i) / len) * Math.min(1, (len - i) / release);
      buf[s0 + i] += v * env * (n.vol ?? 0.5);
    }
  }
  let max = 0;
  for (const v of buf) max = Math.max(max, Math.abs(v));
  if (max > 0) for (let i = 0; i < buf.length; i++) buf[i] *= PEAK / max;
  return buf;
}

function wav(file, samples) {
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((v, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32000), i * 2));
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8);
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(RATE, 24); h.writeUInt32LE(RATE * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write('data', 36); h.writeUInt32LE(data.length, 40);
  fs.writeFileSync(path.join(__dirname, '..', 'assets', 'sfx', file), Buffer.concat([h, data]));
}

const C4 = 261.63, E4 = 329.63, G4 = 392, A4 = 440, C5 = 523.25, D5 = 587.33, E5 = 659.25, G5 = 783.99, C6 = 1046.5;

// Correct: a light, rising two-note "ding-ding".
wav('correct.wav', render([{ f: E5, at: 0, len: 0.18, vol: 0.4 }, { f: G5, at: 0.1, len: 0.35, vol: 0.45 }], 0.48));
// Wrong: a soft, low "boop-boop" going down (no buzz).
wav('wrong.wav', render([{ f: E4, at: 0, len: 0.2, vol: 0.5 }, { f: C4, at: 0.14, len: 0.3, vol: 0.5 }], 0.46));
// Lesson complete: gentle rising arpeggio that settles on a warm chord.
wav('complete.wav', render([
  { f: C5, at: 0, len: 0.22, vol: 0.4 }, { f: E5, at: 0.13, len: 0.22, vol: 0.4 }, { f: G5, at: 0.26, len: 0.22, vol: 0.4 },
  { f: C5, at: 0.4, len: 0.8, vol: 0.3 }, { f: E5, at: 0.4, len: 0.8, vol: 0.25 }, { f: G5, at: 0.4, len: 0.8, vol: 0.25 },
], 1.25));
// Perfect score: a slightly longer, happy run up to a high chord.
wav('perfect.wav', render([
  { f: C5, at: 0, len: 0.2, vol: 0.38 }, { f: D5, at: 0.1, len: 0.2, vol: 0.38 }, { f: E5, at: 0.2, len: 0.2, vol: 0.38 },
  { f: G5, at: 0.3, len: 0.22, vol: 0.38 }, { f: C6, at: 0.42, len: 0.9, vol: 0.28 },
  { f: E5, at: 0.42, len: 0.9, vol: 0.25 }, { f: G5, at: 0.42, len: 0.9, vol: 0.22 },
], 1.4));
// Failed / out of lives: a calm, slow fall — encouraging, not harsh.
wav('fail.wav', render([{ f: A4, at: 0, len: 0.32, vol: 0.45 }, { f: G4, at: 0.24, len: 0.32, vol: 0.45 }, { f: E4, at: 0.48, len: 0.6, vol: 0.45 }], 1.15));
console.log('wrote assets/sfx/*.wav');
