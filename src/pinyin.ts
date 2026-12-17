// Pinyin for any Chinese text in the app, so Chinese characters never appear without it.
// The dictionary is built once from the course itself: every word (t → r) and every sentence,
// whose pinyin is split into words and lined up with the characters (see splitZh).
import { splitZh } from './builds';
import { LANGS, Phrase } from './content';
import { ZH_EXAM, ZH_SPEAK } from './courses/zh';

const HAN = /[\u3400-\u9fff]/;
const PUNCT = /[。．.！!？?，,、；;：:…~～"“”'’「」()（）\s]/g;

let dict: Map<string, string> | null = null;
let longest = 1;

function put(t: string, r: string) {
  const k = t.replace(PUNCT, '');
  const v = r.replace(/[。．.！!？?，,、；;：:…"“”]/g, '').trim();
  if (!k || !v || !HAN.test(k) || /[^\u3400-\u9fff]/.test(k)) return;
  const d = dict!;
  if (!d.has(k)) { d.set(k, v); longest = Math.max(longest, k.length); }
}

function build() {
  dict = new Map();
  const sources = [LANGS.zh, ...ZH_SPEAK, ...ZH_EXAM];
  // Words first: they are the most exact entries.
  for (const x of sources) for (const w of x.words) put(w.t, w.r);
  const phrase = (p: Phrase) => {
    if (!p.r || !HAN.test(p.t)) return;
    const toks = splitZh(p.t, p.r);
    if (!toks) return;
    const words = p.r.split(/[\s,，.。!！?？;；:：…"“”]+/).filter(Boolean);
    toks.forEach((tk, i) => words[i] && put(tk, words[i].toLowerCase() === words[i] ? words[i] : words[i][0].toLowerCase() + words[i].slice(1)));
  };
  for (const x of sources) {
    [...x.listen, ...x.dialogue, x.bubble].forEach(phrase);
    x.speaks.forEach((sp) => phrase({ t: sp.tokens.join(''), r: sp.r, m: sp.m }));
  }
}

/**
 * Pinyin for a piece of Chinese text, by longest match against the course dictionary.
 * Returns '' when the text has no Chinese characters or contains one the course never spells out.
 */
export function pinyin(text: string): string {
  if (!HAN.test(text)) return '';
  if (!dict) build();
  const d = dict!;
  const s = text.replace(PUNCT, '');
  const out: string[] = [];
  let i = 0;
  while (i < s.length) {
    let hit = '';
    for (let n = Math.min(longest, s.length - i); n > 0; n--) {
      const k = s.slice(i, i + n);
      if (d.has(k)) { hit = k; break; }
    }
    if (!hit) {
      if (!HAN.test(s[i])) { i++; continue; } // latin letters mixed in: skip them
      return '';
    }
    out.push(d.get(hit)!);
    i += hit.length;
  }
  return out.join(' ');
}
