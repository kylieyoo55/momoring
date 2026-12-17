// Generates the lesson sound effects in assets/sfx/ (16-bit mono WAV, 22.05 kHz).
// Run: node scripts/make-sfx.js
const fs = require('fs');
const path = require('path');
const RATE = 22050;

// A note: freq in Hz, start and length in seconds, wave shape, volume 0..1.
function render(notes, total) {
  const buf = new Float32Array(Math.ceil(total * RATE));
  for (const n of notes) {
    const s0 = Math.floor(n.at * RATE), len = Math.floor(n.len * RATE);
    for (let i = 0; i < len && s0 + i < buf.length; i++) {
      const t = i / RATE;
      const f = n.slide ? n.f + (n.slide - n.f) * (i / len) : n.f;
      const ph = 2 * Math.PI * f * t;
      let v = n.wave === 'square' ? Math.sign(Math.sin(ph)) * 0.5 : n.wave === 'tri' ? (2 / Math.PI) * Math.asin(Math.sin(ph)) : Math.sin(ph) + 0.25 * Math.sin(2 * ph);
      const attack = Math.min(1, i / (0.005 * RATE));
      const decay = Math.exp((-3.5 * i) / len);
      buf[s0 + i] += v * attack * decay * (n.vol ?? 0.5);
    }
  }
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

const C5 = 523.25, E5 = 659.25, G5 = 783.99, C6 = 1046.5, E6 = 1318.5, G4 = 392, A4 = 440;

// Correct: two quick rising chimes.
wav('correct.wav', render([{ f: E5, at: 0, len: 0.12 }, { f: C6, at: 0.09, len: 0.3 }], 0.42));
// Wrong: low falling buzz.
wav('wrong.wav', render([{ f: 220, slide: 150, at: 0, len: 0.32, wave: 'square', vol: 0.28 }], 0.36));
// Lesson complete: rising arpeggio ending on a chord.
wav('complete.wav', render([
  { f: C5, at: 0, len: 0.16 }, { f: E5, at: 0.12, len: 0.16 }, { f: G5, at: 0.24, len: 0.16 },
  { f: C6, at: 0.36, len: 0.7, vol: 0.4 }, { f: E5, at: 0.36, len: 0.7, vol: 0.25 }, { f: G5, at: 0.36, len: 0.7, vol: 0.25 },
], 1.1));
// Perfect score: sparkly fanfare.
wav('perfect.wav', render([
  { f: G5, at: 0, len: 0.12, wave: 'tri' }, { f: C6, at: 0.1, len: 0.12, wave: 'tri' }, { f: E6, at: 0.2, len: 0.12, wave: 'tri' },
  { f: G5, at: 0.34, len: 0.14 }, { f: C6, at: 0.46, len: 0.8, vol: 0.4 }, { f: E6, at: 0.46, len: 0.8, vol: 0.2 },
  { f: 2093, at: 0.6, len: 0.25, wave: 'tri', vol: 0.15 }, { f: 2637, at: 0.75, len: 0.3, wave: 'tri', vol: 0.12 },
], 1.35));
// Failed / out of lives: slow descending "aww".
wav('fail.wav', render([{ f: A4, at: 0, len: 0.3, wave: 'tri' }, { f: G4, at: 0.26, len: 0.3, wave: 'tri' }, { f: 330, slide: 290, at: 0.52, len: 0.6, wave: 'tri' }], 1.2));
console.log('wrote assets/sfx/*.wav');
