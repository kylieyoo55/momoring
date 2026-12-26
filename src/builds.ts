// Sentence-builder (word block) questions for step 4 of a lesson.
// Each lesson only writes a couple of builds by hand, so the rest are made from the lesson's
// other sentences (speaking drills, listening lines, dialogue, the speech bubble), split into blocks.
// When a lesson is still short, sentences from earlier lessons of the course top it up.
import { Build, G, Lang, Phrase, TL, Unit } from './content';

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

export const BUILD_COUNT = 10;

type Src = Pick<Lang, 'builds' | 'speaks' | 'listen' | 'dialogue' | 'bubble'>;
const tight = (c: TL) => c === 'zh' || c === 'ja'; // written without spaces between words
const joinFor = (c: TL, ts: string[]) => ts.join(tight(c) ? '' : ' ');

const PUNCT = /^[。．.！!？?，,、；;：:…~～"“”'’「」()（）\s]+$/;
const hasWord = (t: string) => /[\p{L}\p{N}]/u.test(t) && !PUNCT.test(t);
const HAN = /[\u3400-\u9fff]/;
const NATIVE = /[\u3040-\u30ff\u3400-\u9fff]/; // kana or Chinese characters
const script = (t: string) => (NATIVE.test(t) ? 'cjk' : 'latin');

/** Number of syllables in one pinyin word ("xièxie" → 2, "hǎoyìsi" → 3). */
function syllables(py: string): number {
  const s = py.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-zü']/g, '');
  if (!s) return 0;
  return s.split("'").reduce((n, part) => n + (part.match(/[aeiouüv]+/g)?.length ?? 0), 0);
}

/** Chinese: group the characters by the word spacing of the pinyin. Null when they don't line up. */
export function splitZh(t: string, r: string): string[] | null {
  const words = r.split(/[\s,，.。!！?？;；:：…"“”]+/).filter(Boolean);
  const chars = [...t];
  const out: string[] = [];
  let i = 0;
  for (const w of words) {
    const n = syllables(w);
    if (!n) continue;
    let tok = '';
    let got = 0;
    while (i < chars.length && got < n) {
      const ch = chars[i++];
      if (PUNCT.test(ch)) { if (tok) tok += ch; else if (out.length) out[out.length - 1] += ch; continue; }
      if (!HAN.test(ch)) return null;
      tok += ch; got++;
    }
    if (got !== n) return null;
    out.push(tok);
  }
  // trailing punctuation sticks to the last block
  while (i < chars.length) { const ch = chars[i++]; if (!PUNCT.test(ch) || !out.length) return null; out[out.length - 1] += ch; }
  return out;
}

const JA_PARTICLES = ['は', 'が', 'を', 'に', 'で', 'も', 'と', 'へ', 'の', 'から', 'まで'];
// Only the copula is split off: cutting ます off a verb (あり + ます) would leave a broken stem.
const JA_ENDINGS = ['ですか', 'でした', 'でしょう', 'です'];

/** Japanese: split on spaces, then peel particles and polite endings off into their own blocks. */
function splitJa(t: string): string[] | null {
  const parts = t.trim().split(/[\s\u3000]+/).filter(Boolean);
  if (parts.length < 2) return null; // unspaced text: no reliable word boundaries
  const out: string[] = [];
  for (const p0 of parts) {
    const m = p0.match(/^(.*?)([。．！？!?、]*)$/)!;
    let p = m[1];
    const punct = m[2];
    const tail: string[] = [];
    const end = JA_ENDINGS.find((e) => p.length > e.length && p.endsWith(e));
    if (end) { tail.unshift(end); p = p.slice(0, -end.length); }
    const part = JA_PARTICLES.find((x) => p.length > x.length && p.endsWith(x) && !p.slice(0, -x.length).endsWith('っ'));
    if (part) { tail.unshift(part); p = p.slice(0, -part.length); }
    const toks = [p, ...tail].filter(Boolean);
    if (punct) toks[toks.length - 1] += punct;
    out.push(...toks);
  }
  return out;
}

/** Splits a sentence into word blocks, or null when it can't be split sensibly. */
function blocks(code: TL, p: Phrase): string[] | null {
  // Quotes, lists (大、他) and colons belong to sound drills, which make confusing blocks.
  if (tight(code) && /[“”"「」『』：:、]/.test(p.t)) return null;
  const rawToks = code === 'zh' ? splitZh(p.t, p.r) : code === 'ja' ? splitJa(p.t) : p.t.trim().split(/\s+/);
  const toks = rawToks ? rawToks.filter(hasWord) : null;
  if (!toks || toks.length < 3 || toks.length > 9) return null;
  // A block may only end in punctuation, never hold it in the middle (ふたりです。おすすめ).
  if (tight(code) && toks.some((t) => /[。．！？!?，,]./.test(t))) return null;
  if (tight(code) && !toks.every((t) => NATIVE.test(t))) return null; // no romanised (pinyin/romaji) blocks
  return toks;
}

/** Every sentence of one lesson as a build, hand-written ones first. */
function fromSource(code: TL, x: Src): { prompt: G; answer: string[] }[] {
  const out: { prompt: G; answer: string[] }[] = x.builds
    .filter((b) => !tight(code) || b.answer.every((t) => NATIVE.test(t) || PUNCT.test(t))) // not pinyin drills
    .map((b) => ({ prompt: b.prompt, answer: b.answer }));
  for (const sp of x.speaks) {
    // Speaking drills whose blocks join the way the builder joins them; skip sound drills ("去、学、…").
    if (sp.sep !== (tight(code) ? '' : ' ') || sp.tokens.length < 2 || sp.tokens.some((t) => /[、·“”「」]/.test(t))) continue;
    if (tight(code) && !sp.tokens.every((t) => NATIVE.test(t))) continue; // pinyin/romaji sound drills
    out.push({ prompt: sp.m, answer: sp.tokens });
  }
  for (const p of [...x.dialogue, x.bubble, ...x.listen]) {
    const a = blocks(code, p);
    if (a) out.push({ prompt: p.m, answer: a });
  }
  return out;
}

/**
 * Up to BUILD_COUNT word-block questions for the lesson L: its own sentences first,
 * then sentences from the earlier lessons (most recent first). The first builds are the hand-written ones.
 */
export function lessonBuilds(L: Lang, earlier: Unit[]): Build[] {
  const code = L.code;
  const seen = new Set<string>();
  const picked: { prompt: G; answer: string[]; orig?: Build }[] = [];
  const add = (list: { prompt: G; answer: string[]; orig?: Build }[]) => {
    for (const b of list) {
      if (picked.length >= BUILD_COUNT) return;
      const k = joinFor(code, b.answer);
      if (seen.has(k)) continue;
      seen.add(k);
      picked.push(b);
    }
  };
  add(L.builds.map((b) => ({ prompt: b.prompt, answer: b.answer, orig: b })));
  add(shuffle(fromSource(code, { ...L, builds: [] })));
  for (const u of [...earlier].reverse()) {
    if (picked.length >= BUILD_COUNT) break;
    if (!u.soon) add(shuffle(fromSource(code, u)));
  }
  // Two decoy blocks from the other sentences, never one that is already in the answer.
  const all = [...new Set(picked.flatMap((b) => b.answer))];
  return picked.map((b) => {
    const cleanAns = b.answer.filter(hasWord);
    if (b.orig) return { ...b.orig, answer: cleanAns, extras: b.orig.extras.filter(hasWord) };
    // same writing system as the answer, and never a bare punctuation mark
    const sc = script(cleanAns.join(''));
    const decoys = shuffle(all.filter((t) => !cleanAns.includes(t) && hasWord(t) && script(t) === sc)).slice(0, 2);
    return { prompt: b.prompt, answer: cleanAns, extras: decoys, auto: true };
  });
}
