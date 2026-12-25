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
import { validateZh } from '../scripts/validate_zh.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = { zh: ['content/zh_week1.json', 'content/zh_week2.json', 'content/zh_week3.json', 'content/zh_week4.json', 'content/zh_week5.json', 'content/zh_week6.json', 'content/zh_week7.json', 'content/zh_week8.json', 'content/zh_week9.json', 'content/zh_week10.json', 'content/zh_week11.json', 'content/zh_week12.json', 'content/zh_week13.json', 'content/zh_week14.json', 'content/zh_week15.json', 'content/zh_week16.json', 'content/zh_week17.json', 'content/zh_week18.json', 'content/zh_week19.json', 'content/zh_week20.json', 'content/zh_week21.json', 'content/zh_week22.json', 'content/zh_week23.json', 'content/zh_week24.json', 'content/zh_week25.json', 'content/zh_week26.json', 'content/zh_week27.json', 'content/zh_week28.json', 'content/zh_week29.json', 'content/zh_week30.json', 'content/zh_week31.json', 'content/zh_week32.json', 'content/zh_week33.json', 'content/zh_week34.json', 'content/zh_week35.json', 'content/zh_week36.json', 'content/zh_week37.json', 'content/zh_week38.json', 'content/zh_week39.json', 'content/zh_week40.json', 'content/zh_week41.json', 'content/zh_week42.json', 'content/zh_week43.json', 'content/zh_week44.json', 'content/zh_week45.json', 'content/zh_week46.json', 'content/zh_week47.json', 'content/zh_week48.json', 'content/zh_week49.json', 'content/zh_week50.json', 'content/zh_week51.json', 'content/zh_week52.json', 'content/zh_week53.json', 'content/zh_week54.json', 'content/zh_week55.json', 'content/zh_week56.json', 'content/zh_week57.json', 'content/zh_week58.json', 'content/zh_week59.json', 'content/zh_week60.json', 'content/zh_week61.json', 'content/zh_week62.json', 'content/zh_week63.json', 'content/zh_week64.json', 'content/zh_week65.json', 'content/zh_week66.json', 'content/zh_week67.json', 'content/zh_week68.json', 'content/zh_week69.json', 'content/zh_week70.json', 'content/zh_week71.json', 'content/zh_week72.json', 'content/zh_week73.json', 'content/zh_week74.json', 'content/zh_week75.json', 'content/zh_week76.json', 'content/zh_week77.json', 'content/zh_week78.json', 'content/zh_week79.json', 'content/zh_week80.json', 'content/zh_week81.json', 'content/zh_week82.json', 'content/zh_week83.json', 'content/zh_week84.json', 'content/zh_week85.json', 'content/zh_week86.json', 'content/zh_week87.json', 'content/zh_week88.json', 'content/zh_week89.json', 'content/zh_week90.json', 'content/zh_week91.json', 'content/zh_week92.json', 'content/zh_week93.json', 'content/zh_week94.json', 'content/zh_week95.json', 'content/zh_week96.json', 'content/zh_week97.json', 'content/zh_week98.json', 'content/zh_week99.json', 'content/zh_week100.json', 'content/zh_week101.json', 'content/zh_week102.json', 'content/zh_week103.json', 'content/zh_week104.json'] };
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

async function main() {
  mkdirSync(OUT, { recursive: true });
  const syl = JSON.parse(readFileSync(join(OUT, 'syllables_zh.json'), 'utf8'));
  for (const [tl, files] of Object.entries(SOURCES)) {
    const pack = { lang: tl, weeks: [], words: {}, sentences: {}, grammar: {}, missions: {}, days: [] };
    for (const rel of files) {
      const d = JSON.parse(readFileSync(join(ROOT, rel), 'utf8'));
      if (tl === 'zh' && d.meta?.hskVersion && !pack.hskVersion) pack.hskVersion = d.meta.hskVersion;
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
    if (tl === 'zh') {
      const errs = await validateZh(ROOT, { checkPack: true });
      if (errs.length) {
        console.error(`zh validation failed (${errs.length} errors):`);
        for (const e of errs.slice(0, 30)) console.error(' -', e);
        if (errs.length > 30) console.error(` ... and ${errs.length - 30} more`);
        process.exit(1);
      }
      console.log('zh validator: PASS (0 errors)');
    }
    console.log(tl, 'weeks', pack.weeks.join(','), 'days', pack.days.length, 'words', Object.keys(pack.words).length,
      'sentences', Object.keys(pack.sentences).length, 'syllables needed', need.size);
  }
  console.log('syllable table', Object.keys(syl).length);
}

main();
