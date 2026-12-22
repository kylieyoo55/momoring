// Turn the curriculum JSON files into compact packs the app bundles. Node replacement for build_packs.py.
//
//   node content/build_packs.mjs
//   in : content/zh_month1.json (more months/languages are added to SOURCES)
//   out: src/packs/zh.json  (words, sentences, grammar, missions, days, syllable table)
//
// The toned-syllable table (src/packs/syllables_zh.json: every Mandarin syllable -> a common character) is
// generated once by the old Python step and kept in the repo; this script only reads it.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = { zh: ['content/zh_month1.json', 'content/zh_week5.json'] };
const OUT = join(ROOT, 'src', 'packs');

/** Characters that read a pinyin string, split greedily into syllables (kāfēi -> 咖啡-like 咖+非). */
function voice(p, syl) {
  let out = '';
  let i = 0;
  while (i < p.length) {
    let matched = false;
    for (let j = p.length; j > i; j--) {
      const piece = p.slice(i, j);
      if (Object.prototype.hasOwnProperty.call(syl, piece)) {
        out += syl[piece];
        i = j;
        matched = true;
        break;
      }
    }
    if (!matched) return '';
  }
  return out;
}

function main() {
  mkdirSync(OUT, { recursive: true });
  const syl = JSON.parse(readFileSync(join(OUT, 'syllables_zh.json'), 'utf8'));
  for (const [tl, files] of Object.entries(SOURCES)) {
    const pack = { lang: tl, weeks: [], words: {}, sentences: {}, grammar: {}, missions: {}, days: [] };
    for (const rel of files) {
      const d = JSON.parse(readFileSync(join(ROOT, rel), 'utf8'));
      for (const k of ['words', 'sentences', 'grammar', 'missions']) Object.assign(pack[k], d[k]);
      // Each study day gets its own title ("오늘은 비가 와요"), from day_titles_<lang>.json.
      const titles = JSON.parse(readFileSync(join(ROOT, 'content', `day_titles_${tl}.json`), 'utf8'));
      for (const day of d.days) {
        for (const q of day.quizzes) delete q.note;
        pack.days.push({ ...day, title: titles[day.id] ?? null });
      }
    }
    pack.weeks = [...new Set(pack.days.map((d) => d.week))].sort((a, b) => a - b);

    // every syllable a quiz plays on its own must be voiceable
    const need = new Set();
    for (const day of pack.days) {
      for (const q of day.quizzes) if (q.type === 'minimal_pair') q.options.forEach((o) => need.add(o));
    }
    const byp = {};
    for (const w of Object.values(pack.words)) byp[w.pinyin] = w.hanzi;
    const voiced = {};
    for (const s of [...need].sort()) voiced[s] = byp[s] || voice(s, syl);
    const missing = Object.keys(voiced).filter((s) => !voiced[s]);
    if (missing.length) throw new Error(`cannot voice: ${missing.join(', ')}`);
    pack.syl = voiced;

    writeFileSync(join(OUT, `${tl}.json`), JSON.stringify(pack), 'utf8');
    console.log(tl, 'weeks', pack.weeks.join(','), 'days', pack.days.length, 'words', Object.keys(pack.words).length,
      'sentences', Object.keys(pack.sentences).length, 'syllables needed', need.size);
  }
  console.log('syllable table', Object.keys(syl).length);
}

main();
