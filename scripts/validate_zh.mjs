// Build-blocking validator for the 104-week Chinese course (HSK 3.0).
// Run directly: node scripts/validate_zh.mjs
// Also imported by content/build_packs.mjs so invalid content fails the build.
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT_DEFAULT = join(dirname(fileURLToPath(import.meta.url)), '..');

const TONE_MAP = {
  ā: 'a', á: 'a', ǎ: 'a', à: 'a',
  ē: 'e', é: 'e', ě: 'e', è: 'e',
  ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
  ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
  ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
  ǖ: 'ü', ǘ: 'ü', ǚ: 'ü', ǜ: 'ü',
  Ā: 'a', Á: 'a', Ǎ: 'a', À: 'a',
  Ē: 'e', É: 'e', Ě: 'e', È: 'e',
  Ī: 'i', Í: 'i', Ǐ: 'i', Ì: 'i',
  Ō: 'o', Ó: 'o', Ǒ: 'o', Ò: 'o',
  Ū: 'u', Ú: 'u', Ǔ: 'u', Ù: 'u',
  Ǖ: 'ü', Ǘ: 'ü', Ǚ: 'ü', Ǜ: 'ü',
};
// Preserve ü diaeresis (do NOT use NFD normalization which strips ¨ from ü).
const stripKeepU = (s) => [...s.toLowerCase()].map((c) => TONE_MAP[c] ?? c).join('');

const VALID_LOANWORDS = new Set(['App', 'Wi-Fi', 'T恤', 'KTV', '5G', '4G', 'G', 'PPT', 'PDF', 'USB', 'GPS', 'CEO', 'OK', 'VIP', 'CPU', 'AI', 'IT', 'VR', 'AR', 'CD', 'DVD', 'TV', 'ID', 'IP', 'QR', 'ATM', 'NBA', 'BBQ', 'DJ', 'K', 'A', 'B', 'C', 'D', 'X', 'T']);
const PUNCT_RE = /[\s。，？！、：；（）「」『』“”‘’,.?!:;()—…·《》]/g;
const LEAKED_LATIN_RE = /[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;

function checkHanziClean(hanzi, ctx, errors) {
  if (!hanzi) return;
  let cleaned = hanzi;
  for (const lw of VALID_LOANWORDS) cleaned = cleaned.split(lw).join('');
  // Strip pure uppercase acronyms/digits like 5G, KTV, AA
  cleaned = cleaned.replace(/[A-Z0-9-]+/g, '');
  if (LEAKED_LATIN_RE.test(cleaned)) {
    errors.push(`leaked latin/pinyin in hanzi [${ctx}]: "${hanzi}"`);
  }
}

function canSegment(word, known) {
  if (!word) return true;
  if (known.has(word)) return true;
  const chars = [...word];
  const n = chars.length;
  const dp = new Array(n + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && known.has(chars.slice(j, i).join(''))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[n];
}

export async function validateZh(root = ROOT_DEFAULT, { checkPack = false } = {}) {
  const require = createRequire(join(root, 'package.json'));
  const { pinyin } = require('pinyin-pro');

  const errors = [];
  const sylTable = JSON.parse(readFileSync(join(root, 'src', 'packs', 'syllables_zh.json'), 'utf8'));
  const validBase = new Set(Object.keys(sylTable).map(stripKeepU));
  ['r', 'shei', 'qie', 'zhao', 'n', 'ng', 'm'].forEach((x) => validBase.add(x));

  // Track taught words & characters for Weeks 1-3 untaught-word check
  const knownW13 = new Set(['小明']); // textbook proper name used in Week 2

  for (let w = 1; w <= 104; w++) {
    const specPath = join(root, 'content', 'spec', `zh_week${w}.mjs`);
    const genPath = join(root, 'content', `zh_week${w}.json`);
    const dlgPath = join(root, 'content', 'dialogues', `zh_dlg_week${w}.json`);

    if (!existsSync(specPath)) {
      errors.push(`missing spec: content/spec/zh_week${w}.mjs`);
      continue;
    }
    if (!existsSync(genPath)) {
      errors.push(`missing generated file: content/zh_week${w}.json`);
      continue;
    }

    const spec = (await import(pathToFileURL(specPath).href)).default;
    const data = JSON.parse(readFileSync(genPath, 'utf8'));

    // 9. HSK 3.0 meta check
    if (data.meta?.hskVersion !== '3.0') {
      errors.push(`week ${w}: meta.hskVersion is "${data.meta?.hskVersion}" (expected "3.0")`);
    }

    // 2. Spec word syllables check (count + dictionary)
    spec.days.forEach((d, di) => {
      const day = di + 1;
      d.words.forEach((wd) => {
        const chars = [...wd.h];
        if (chars.length !== wd.syl.length) {
          errors.push(`spec w${w}d${day} "${wd.h}": ${wd.syl.length} syllables for ${chars.length} chars`);
        }
        const expMulti = chars.map((ch) => pinyin(ch, { multiple: true, type: 'array', toneType: 'none' }));
        wd.syl.forEach((s, si) => {
          const b = stripKeepU(s);
          if (!validBase.has(b)) {
            errors.push(`spec w${w}d${day} "${wd.h}": invalid syllable "${s}"`);
          } else if (expMulti[si] && !expMulti[si].includes(b) && !(chars[si] === '儿' && b === 'r')) {
            errors.push(`spec w${w}d${day} "${wd.h}": syllable "${s}" mismatch (expected ${expMulti[si].join('|')})`);
          }
        });
      });

      // 3. Broken tok strings in spec sentences
      d.sentences.forEach((s, si) => {
        for (const part of s.tok.split(' ')) {
          const [t, p] = part.split('/');
          if (!p && LEAKED_LATIN_RE.test(t)) {
            errors.push(`spec w${w}d${day} s${si + 1}: broken tok part "${part}" in "${s.tok}"`);
          }
        }
      });
    });

    // Check mission & dialogue tok strings
    const checkTokSteps = (steps, label) => {
      for (const st of steps) {
        for (const it of st.choose ? st.choose : [st]) {
          for (const part of it.tok.split(' ')) {
            const [t, p] = part.split('/');
            if (!p && LEAKED_LATIN_RE.test(t)) {
              errors.push(`${label}: broken tok part "${part}" in "${it.tok}"`);
            }
          }
        }
      }
    };
    if (spec.mission) checkTokSteps(spec.mission.steps, `mission w${w}`);
    if (existsSync(dlgPath)) {
      const dlgs = JSON.parse(readFileSync(dlgPath, 'utf8'));
      dlgs.forEach((dl, di) => checkTokSteps(dl.steps, `dlg w${w}d${di + 1}`));
    }

    // 1. No leaked Latin/pinyin in generated hanzi fields
    for (const [id, wd] of Object.entries(data.words ?? {})) {
      checkHanziClean(wd.hanzi, `word ${id}`, errors);
    }
    for (const [id, s] of Object.entries(data.sentences ?? {})) {
      checkHanziClean(s.hanzi, `sent ${id}`, errors);
    }
    for (const [id, m] of Object.entries(data.missions ?? {})) {
      for (const st of m.steps ?? []) {
        for (const it of st.choose ? st.choose : [st]) {
          checkHanziClean(it.hanzi, `mission ${id}`, errors);
        }
      }
    }

    // 4 & 5. Time <= 120m and shadowing <= 10 across all days
    for (const day of data.days ?? []) {
      for (const track of ['exam', 'conversation']) {
        const blocks = day.tracks?.[track]?.blocks ?? [];
        const mins = blocks.reduce((sum, b) => sum + (b.minutes ?? 0), 0);
        if (mins > 120) {
          errors.push(`${day.id} (${track}): total minutes ${mins} > 120`);
        }
      }
      const fixedLen = day.shadowing?.fixed?.length ?? 0;
      if (fixedLen > 10) {
        errors.push(`${day.id}: shadowing.fixed length ${fixedLen} > 10`);
      }
    }

    // 6. Pronunciation-first rule on Unit 1 Days 1-3
    if (w === 1) {
      for (const dNum of [1, 2, 3]) {
        const day = data.days.find((x) => x.day === dNum);
        if (!day) {
          errors.push(`zh-w1d${dNum}: missing day`);
          continue;
        }
        for (const track of ['exam', 'conversation']) {
          const blocks = day.tracks[track].blocks;
          const soundIdx = blocks.findIndex((b) => b.block === 'tones' || b.block === 'pinyin');
          const wordIdx = blocks.findIndex((b) => b.block === 'new_words' || b.block === 'new_expressions');
          if (soundIdx < 0 || wordIdx < 0 || soundIdx > wordIdx) {
            errors.push(`zh-w1d${dNum} (${track}): tones/pinyin block must appear before new_words/new_expressions`);
          }
          const soundBlock = blocks[soundIdx];
          if (!soundBlock?.quizzes?.length) {
            errors.push(`zh-w1d${dNum} (${track}): tones/pinyin block has no quizzes`);
          }
        }
        const hasSoundQuiz = day.quizzes.some((q) => q.type === 'minimal_pair' || q.type === 'pick_tone');
        if (!hasSoundQuiz) errors.push(`zh-w1d${dNum}: missing minimal_pair/pick_tone quizzes`);
      }
    }

    // 7. Untaught-word check for Weeks 1-3
    if (w <= 3) {
      for (let di = 0; di < spec.days.length; di++) {
        const dayNum = di + 1;
        const dSpec = spec.days[di];
        // Teach today's words + their constituent characters
        for (const wd of dSpec.words) {
          knownW13.add(wd.h);
          for (const ch of [...wd.h]) knownW13.add(ch);
        }
        const dayObj = data.days.find((x) => x.day === dayNum);
        // Check today's sentences
        for (const sId of dayObj?.sentences ?? []) {
          const s = data.sentences[sId];
          for (const tok of s?.tokens ?? []) {
            const clean = tok.t.replace(PUNCT_RE, '');
            if (clean && !canSegment(clean, knownW13)) {
              errors.push(`untaught word in ${sId}: "${clean}" in "${s.hanzi}"`);
            }
          }
        }
        // Check today's dialogue
        const dlgId = `zh-d${w}d${dayNum}`;
        const dlg = data.missions?.[dlgId];
        if (dlg) {
          for (const st of dlg.steps ?? []) {
            for (const it of st.choose ? st.choose : [st]) {
              for (const tok of it.tokens ?? []) {
                const clean = tok.t.replace(PUNCT_RE, '');
                if (clean && !canSegment(clean, knownW13)) {
                  errors.push(`untaught word in ${dlgId}: "${clean}" in "${it.hanzi}"`);
                }
              }
            }
          }
        }
      }
      // Check week mission (after all 5 days taught)
      const m = data.missions?.[`zh-m${w}`];
      if (m) {
        for (const st of m.steps ?? []) {
          for (const it of st.choose ? st.choose : [st]) {
            for (const tok of it.tokens ?? []) {
              const clean = tok.t.replace(PUNCT_RE, '');
              if (clean && !canSegment(clean, knownW13)) {
                errors.push(`untaught word in zh-m${w}: "${clean}" in "${it.hanzi}"`);
              }
            }
          }
        }
      }
    }
  }

  // 8. No "N주차" / "Week N" in day_titles_zh.json
  const titles = JSON.parse(readFileSync(join(root, 'content', 'day_titles_zh.json'), 'utf8'));
  for (const [k, v] of Object.entries(titles)) {
    if (/\d+주차/.test(v?.ko ?? '') || /\bWeek\s+\d+\b/i.test(v?.en ?? '')) {
      errors.push(`day_titles_zh.json "${k}" still contains week number: ${JSON.stringify(v)}`);
    }
  }

  if (checkPack) {
    const packPath = join(root, 'src', 'packs', 'zh.json');
    if (!existsSync(packPath)) {
      errors.push('missing src/packs/zh.json');
    } else {
      const pack = JSON.parse(readFileSync(packPath, 'utf8'));
      if (pack.hskVersion !== '3.0') {
        errors.push(`src/packs/zh.json hskVersion is "${pack.hskVersion}" (expected "3.0")`);
      }
      for (const day of pack.days ?? []) {
        const t = day.title;
        if (/\d+주차/.test(t?.ko ?? '') || /\bWeek\s+\d+\b/i.test(t?.en ?? '')) {
          errors.push(`zh.json day ${day.id} title contains week number: ${JSON.stringify(t)}`);
        }
      }
    }
  }

  return errors;
}

// Run directly from CLI
const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const errs = await validateZh(ROOT_DEFAULT, { checkPack: true });
  if (errs.length) {
    console.error(`FAIL: ${errs.length} validation error(s):`);
    for (const e of errs.slice(0, 50)) console.error(' -', e);
    if (errs.length > 50) console.error(` ... and ${errs.length - 50} more`);
    process.exit(1);
  }
  console.log('PASS: all 104 weeks validated with 0 errors (HSK 3.0, <=120m, <=10 shadowing, W1-3 sequence, zero leaked pinyin/typos, topic titles).');
}
