// Builds one week of the Chinese course (the zh_weekN.json shape) from a short hand-written spec.
//
//   node content/gen_zh_week.mjs 6        reads content/spec/zh_week6.mjs, writes content/zh_week6.json
//
// Words, sentences, the grammar card, the mission and the day titles come from the spec. The quizzes, the two
// tracks' blocks, shadowing and review lists are made here, the same way for every week, with a seeded shuffle
// so a rebuild gives the same file. Then add the file to SOURCES in build_packs.mjs and the day titles to
// day_titles_zh.json.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const week = Number(process.argv[2]);
if (!week) throw new Error('usage: node content/gen_zh_week.mjs <week>');
const spec = (await import(pathToFileURL(join(ROOT, 'content', 'spec', `zh_week${week}.mjs`)).href)).default;

/* ---------- small helpers ---------- */
let seed = 1;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const sample = (a, n) => shuffle(a).slice(0, n);
const toneOf = (s) => (/[āēīōūǖ]/.test(s) ? 1 : /[áéíóúǘ]/.test(s) ? 2 : /[ǎěǐǒǔǚ]/.test(s) ? 3 : /[àèìòùǜ]/.test(s) ? 4 : 5);
const PUNCT = { '。': '.', '，': ',', '？': '?', '！': '!' };
const pad = (n) => String(n).padStart(4, '0');

const parseTokens = (tok) => tok.split(' ').map((x) => {
  const [t, p = ''] = x.split('/');
  if (!p && /[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(t)) {
    throw new Error(`malformed token (missing / or space inside pinyin): "${x}" in "${tok}"`);
  }
  return { t, p: p.replace(/_/g, ' ') };
});
const hanziOf = (tokens) => tokens.map((x) => x.t).join('');
const pinyinOf = (tokens) => {
  let out = '';
  for (const x of tokens) { if (x.p) out += (out ? ' ' : '') + x.p; else out += PUNCT[x.t] ?? x.t; }
  return out.charAt(0).toUpperCase() + out.slice(1);
};

/* ---------- words and sentences ---------- */
const words = {}, sentences = {};
const dayWords = [], daySents = [];
spec.days.forEach((d, di) => {
  const day = di + 1;
  dayWords.push(d.words.map((w, k) => {
    if ([...w.h].length !== w.syl.length) throw new Error(`${w.h}: ${w.syl.length} syllables for ${[...w.h].length} characters`);
    const id = `zh-w${week}d${day}-${k + 1}`;
    words[id] = { id, hanzi: w.h, pinyin: w.syl.join(''), meaning: { ko: w.ko, en: w.en }, pos: w.pos, image: '', hsk: 1, week, day, syl: w.syl };
    return words[id];
  }));
  daySents.push(d.sentences.map((s, k) => {
    const id = `zh-s${week}d${day}-${k + 1}`;
    const tokens = parseTokens(s.tok);
    sentences[id] = { id, tokens, hanzi: hanziOf(tokens), pinyin: pinyinOf(tokens), meaning: { ko: s.ko, en: s.en }, week, day };
    return sentences[id];
  }));
});
const allWords = dayWords.flat();
const allSents = daySents.flat();
const meaningOf = (w) => ({ ko: w.meaning.ko, en: w.meaning.en });

/* ---------- quiz makers ---------- */
const chooseMeaning = (id, w, pool) => {
  const others = sample(pool.filter((x) => x.meaning.ko !== w.meaning.ko), 3);
  const opts = shuffle([w, ...others]);
  return { id, type: 'choose_meaning', prompt: { word: w.id }, audio: w.hanzi, options: opts.map((x) => ({ meaning: meaningOf(x) })), answer: opts.indexOf(w), xp: 10 };
};
const chooseWord = (id, w, pool) => {
  const others = sample(pool.filter((x) => x.hanzi !== w.hanzi), 3);
  const opts = shuffle([w, ...others]);
  return { id, type: 'choose_word', prompt: { meaning: meaningOf(w) }, options: opts.map((x) => ({ word: x.id, hanzi: x.hanzi, pinyin: x.pinyin })), answer: opts.indexOf(w), xp: 10 };
};
const pickTone = (id, w) => {
  const chars = [...w.hanzi];
  let at = w.syl.findIndex((s) => toneOf(s) !== 5);
  if (at < 0) at = 0;
  return { id, type: 'pick_tone', audio: chars[at], show: { hanzi: chars[at] }, syllable: w.syl[at], options: [1, 2, 3, 4, 5], answer: toneOf(w.syl[at]), xp: 10 };
};
const dictation = (id, w) => {
  const extra = sample(allWords.flatMap((x) => x.syl).filter((s) => !w.syl.includes(s)), w.syl.length === 1 ? 2 : 1);
  return { id, type: 'pinyin_dictation', audio: w.hanzi, blocks: shuffle([...w.syl, ...extra]), answer: [...w.syl], reveal: { hanzi: w.hanzi, pinyin: w.pinyin }, xp: 10 };
};
const orderSentence = (id, s) => {
  const toks = s.tokens.filter((x) => x.p);
  return { id, type: 'order_sentence', prompt: { meaning: s.meaning }, blocks: shuffle(toks), answer: toks.map((x) => x.t), sentence: s.id, xp: 15 };
};
const fillBlank = (id, sents, dayW) => {
  for (const s of sents) {
    const at = s.tokens.findIndex((x) => dayW.some((w) => w.hanzi === x.t));
    if (at < 0) continue;
    const target = dayW.find((w) => w.hanzi === s.tokens[at].t);
    const opts = shuffle(dayW);
    const tokens = s.tokens.map((x, i) => (i === at ? { t: '＿＿', p: '＿＿' } : x));
    return { id, type: 'fill_blank', tokens, meaning: s.meaning, options: opts.map((x) => ({ word: x.id, hanzi: x.hanzi, pinyin: x.pinyin })), answer: opts.indexOf(target), sentence: s.id, xp: 15 };
  }
  throw new Error(`no sentence has a new word as a whole token: ${dayW.map((w) => w.hanzi).join(' ')}`);
};
const trueFalse = (id, s, otherSents, truth) => {
  const statement = truth ? s.meaning : sample(otherSents.filter((x) => x.id !== s.id), 1)[0].meaning;
  return { id, type: 'listen_true_false', audio: s.hanzi, sentence: s.id, statement, answer: truth, xp: 10 };
};

/* ---------- days ---------- */
const SHADOW = { redoSlots: 3, maxPerDay: 10, steps: ['listen', 'repeat_x2', 'record_and_compare', 'self_rate'], selfRate: [{ ko: '똑같다', en: 'Same' }, { ko: '조금 다르다', en: 'A bit off' }, { ko: '다시 할래', en: 'Again tomorrow' }] };
const ids = (arr) => arr.map((x) => x.id);
const days = [];
const prevWords = week > 1 ? [1, 2, 3, 4].map((k) => `zh-w${week - 1}d5-${k}`) : [];
let shadowCarry = [];

const makeSoundQuiz = (id, sq) => {
  if (sq.type === 'minimal_pair') {
    return { id, type: 'minimal_pair', audio_pinyin: sq.audio_pinyin, options: sq.options, answer: sq.answer, xp: 10 };
  }
  if (sq.type === 'pick_tone') {
    return { id, type: 'pick_tone', audio: sq.audio, show: { hanzi: sq.hanzi }, syllable: sq.syllable, options: sq.options ?? [1, 2, 3, 4, 5], answer: sq.answer, xp: 10 };
  }
  throw new Error(`unknown sound quiz type: ${sq.type}`);
};

spec.days.forEach((d, di) => {
  const day = di + 1;
  const dw = dayWords[di], ds = daySents[di];
  const q = (k) => `zh-q${pad(spec.qBase + di * 20 + k)}`;
  // two different words for the two dictations: a two-syllable one first, and never the same word twice
  const dictA = dw.find((w) => w.syl.length > 1) ?? dw[0];
  const dictB = dw[3] !== dictA ? dw[3] : dw.find((w) => w !== dictA);
  const review = day === 1 ? prevWords : day === 2 ? ids(dayWords[0]) : [...ids(dayWords[di - 2]).slice(0, 2), ...ids(dayWords[di - 1]).slice(0, 2)];
  const windowIds = ids(daySents.slice(Math.max(0, di - 2), di + 1).flat());
  const shadowPool = [...new Set([...ids(ds), ...shadowCarry, ...windowIds])];
  const fixed = shadowPool.slice(0, SHADOW.maxPerDay);
  shadowCarry = shadowPool.slice(SHADOW.maxPerDay);
  const newWords = ids(dw);

  if (d.pronunciationDay) {
    const soundQs = (d.soundQuizzes ?? []).map((sq, k) => makeSoundQuiz(q(k), sq));
    const offset = soundQs.length;
    const dictQs = [dictation(q(offset), dictA), dictation(q(offset + 1), dictB)];
    const wordQs = [...dw.map((w, k) => chooseMeaning(q(offset + 2 + k), w, allWords)), chooseWord(q(offset + 6), dw[0], allWords), chooseWord(q(offset + 7), dw[2], allWords)];
    const orderQs = [orderSentence(q(offset + 8), ds[0]), orderSentence(q(offset + 9), ds[1])];
    const fbQ = fillBlank(q(offset + 10), ds, dw);
    const tfQ = trueFalse(q(offset + 11), ds[di % ds.length], ds, di % 2 === 0);
    const quizzes = [...soundQs, ...dictQs, ...wordQs, ...orderQs, fbQ, tfQ];
    const soundQIds = ids(soundQs);
    const wordQIds = ids(wordQs);
    const listenQIds = [...ids(dictQs), tfQ.id];
    const readQIds = ids(orderQs);
    const writeQIds = [fbQ.id];
    const soundBlockName = d.soundBlock ?? 'tones';
    const cards = d.grammarCard !== undefined ? [d.grammarCard] : [];
    const exam = [
      ...(review.length ? [{ block: 'review', minutes: 10, srsWords: review }] : []),
      { block: soundBlockName, minutes: 25, cards, quizzes: soundQIds },
      { block: 'new_words', minutes: 20, words: newWords, quizzes: wordQIds },
      { block: 'listening', minutes: 15, quizzes: listenQIds },
      { block: 'reading', minutes: 15, quizzes: readQIds },
      { block: 'writing', minutes: 10, quizzes: writeQIds },
      { block: 'shadowing', minutes: 10 },
      { block: 'wrap_up', minutes: 5 },
    ];
    const conversation = [
      ...(review.length ? [{ block: 'review', minutes: 10, srsWords: review }] : []),
      { block: soundBlockName, minutes: 25, cards, quizzes: soundQIds },
      { block: 'new_expressions', minutes: 20, words: newWords, sentences: ids(ds) },
      { block: 'listening', minutes: 20, quizzes: listenQIds },
      { block: 'reading', minutes: 10, quizzes: readQIds },
      { block: 'build', minutes: 10, quizzes: writeQIds },
      { block: 'shadowing', minutes: 10 },
      { block: 'mission', minutes: 5, quizzes: [] },
    ];
    days.push({ week, day, id: `zh-w${week}d${day}`, theme: day === 1 ? spec.weekTheme : d.title, newWords, sentences: ids(ds), quizzes, shadowing: { fixed, ...SHADOW }, tracks: { exam: { blocks: exam }, conversation: { blocks: conversation } } });
    return;
  }

  const quizzes = [
    ...dw.map((w, k) => chooseMeaning(q(k), w, allWords)),
    chooseWord(q(4), dw[0], allWords), chooseWord(q(5), dw[2], allWords),
    pickTone(q(6), dw[1]), pickTone(q(7), dw[3]),
    dictation(q(8), dictA), dictation(q(9), dictB),
    orderSentence(q(10), ds[0]), orderSentence(q(11), ds[1]),
    fillBlank(q(12), ds, dw),
    trueFalse(q(13), ds[di % 3], ds, di % 2 === 0),
  ];
  const Q = quizzes.map((x) => x.id);
  const exam = [
    ...(review.length ? [{ block: 'review', minutes: 15, srsWords: review }] : []),
    { block: 'new_words', minutes: 20, words: newWords, quizzes: Q.slice(0, 6) },
    { block: 'listening', minutes: 25, quizzes: [...Q.slice(6, 10), Q[13]] },
    { block: 'reading', minutes: 20, quizzes: Q.slice(10, 12) },
    { block: 'writing', minutes: 10, quizzes: [Q[12]] },
    { block: 'shadowing', minutes: 10 },
    { block: 'wrap_up', minutes: 5 },
  ];
  const conversation = [
    ...(review.length ? [{ block: 'review', minutes: 15, srsWords: review }] : []),
    { block: 'new_expressions', minutes: 20, words: newWords, sentences: ids(ds) },
    { block: 'pattern', minutes: 10 },
    { block: 'listening', minutes: 20, quizzes: [...Q.slice(6, 10), Q[13]] },
    { block: 'reading', minutes: 15, quizzes: Q.slice(10, 12) },
    { block: 'build', minutes: 10, quizzes: [Q[12]] },
    { block: 'shadowing', minutes: 10 },
    { block: 'mission', minutes: 10, quizzes: [] },
  ];
  days.push({ week, day, id: `zh-w${week}d${day}`, theme: day === 1 ? spec.weekTheme : d.title, newWords, sentences: ids(ds), quizzes, shadowing: { fixed, ...SHADOW }, tracks: { exam: { blocks: exam }, conversation: { blocks: conversation } } });
});

/* day 7: mini mock over the whole week + the story mission */
{
  const q = (k) => `zh-q${pad(spec.qBase + spec.days.length * 20 + k)}`;
  const pickW = (n) => sample(allWords, n);
  const [m1, m2, m3, c1, c2, c3] = pickW(6);
  const sents = shuffle(allSents);
  const fb = (k, s) => {
    const at = s.tokens.findIndex((x) => allWords.some((w) => w.hanzi === x.t));
    const target = allWords.find((w) => w.hanzi === s.tokens[at].t);
    const opts = shuffle([target, ...sample(allWords.filter((w) => w !== target), 3)]);
    return { id: q(k), type: 'fill_blank', tokens: s.tokens.map((x, i) => (i === at ? { t: '＿＿', p: '＿＿' } : x)), meaning: s.meaning, options: opts.map((x) => ({ word: x.id, hanzi: x.hanzi, pinyin: x.pinyin })), answer: opts.indexOf(target), sentence: s.id, xp: 15 };
  };
  const shortSents = sents.filter((s) => s.tokens.filter((x) => x.p).length <= 6 && s.tokens.some((x) => allWords.some((w) => w.hanzi === x.t)));
  const quizzes = [
    chooseMeaning(q(0), m1, allWords), chooseMeaning(q(1), m2, allWords),
    chooseWord(q(2), c1, allWords), chooseWord(q(3), c2, allWords),
    trueFalse(q(4), sents[0], allSents, true), trueFalse(q(5), sents[1], allSents, false),
    fb(6, shortSents[0]), fb(7, shortSents[1]),
    orderSentence(q(8), shortSents.find((s) => s.tokens.filter((x) => x.p).length >= 4) ?? shortSents[2]),
    chooseMeaning(q(9), m3 ?? c3, allWords),
  ];
  const pick = (d, k) => `zh-w${week}d${d}-${k}`;
  const reviewPool = [...new Set([...shadowCarry, ...ids(daySents.slice(-3).flat())])];
  const day7Fixed = reviewPool.slice(0, SHADOW.maxPerDay);
  days.push({
    week, day: spec.days.length + 1, id: `zh-w${week}d${spec.days.length + 1}`, theme: spec.day7.theme, newWords: [], sentences: [], quizzes,
    shadowing: { fixed: day7Fixed, ...SHADOW },
    tracks: {
      exam: { blocks: [
        { block: 'mini_mock', minutes: 60, quizzes: ids(quizzes) },
        { block: 'mistake_review', minutes: 30, srsWords: [pick(1, 1), pick(2, 2), pick(3, 3), pick(4, 1), pick(5, 4), pick(5, 2)] },
        { block: 'weak_words', minutes: 20, srsWords: [pick(2, 4), pick(3, 4), pick(5, 2), pick(5, 3)] },
        { block: 'shadowing', minutes: 10 },
      ] },
      conversation: { blocks: [
        { block: 'story_mission', minutes: 60, mission: `zh-m${week}`, quizzes: [] },
        { block: 'review', minutes: 50, srsWords: [pick(1, 1), pick(2, 2), pick(3, 3), pick(4, 1), pick(5, 4), pick(5, 2)] },
        { block: 'shadowing', minutes: 10 },
      ] },
    },
  });
}

/* ---------- grammar / pronunciation cards and mission ---------- */
const grammarList = Array.isArray(spec.grammar) ? spec.grammar : [spec.grammar];
const grammar = {};
grammarList.forEach((g, idx) => {
  for (const e of g.examples) if (!sentences[e]) throw new Error(`grammar example ${e} does not exist`);
  grammar[`zh-g${week}-${idx}`] = { week, ...(g.kind ? { kind: g.kind } : {}), text: g.text, examples: g.examples };
});
const line = (x) => { const tokens = parseTokens(x.tok); return { tokens, hanzi: hanziOf(tokens), pinyin: pinyinOf(tokens), meaning: { ko: x.ko, en: x.en } }; };
const missionId = `zh-m${week}`;
const missions = { [missionId]: { id: missionId, title: spec.mission.title, steps: spec.mission.steps.map((s) => (s.choose ? { choose: s.choose.map((c) => ({ ...line(c), correct: !!c.ok })) } : { speaker: s.sp, ...line(s) })) } };

/* ---------- daily dialogues (content/dialogues/zh_dlg_weekN.json: one entry per study day) ---------- */
const dlgPath = join(ROOT, 'content', 'dialogues', `zh_dlg_week${week}.json`);
if (existsSync(dlgPath)) {
  const dlgs = JSON.parse(readFileSync(dlgPath, 'utf8'));
  if (dlgs.length !== spec.days.length) throw new Error(`dialogues: expected ${spec.days.length} entries, got ${dlgs.length}`);
  dlgs.forEach((dl, i) => {
    const day = days.find((x) => x.week === week && x.day === i + 1);
    const id = `zh-d${week}d${i + 1}`;
    missions[id] = { id, title: dl.title, steps: dl.steps.map((s) => (s.choose ? { choose: s.choose.map((c) => ({ ...line(c), correct: !!c.ok })) } : { speaker: s.sp, ...line(s) })) };
    for (const track of ['exam', 'conversation']) {
      const blocks = day.tracks[track].blocks;
      blocks.splice(blocks.findIndex((b) => b.block === 'shadowing'), 0, { block: 'dialogue', minutes: 10, mission: id, quizzes: [] });
    }
  });
}

/* ---------- write ---------- */
for (const w of Object.values(words)) delete w.syl; // only needed while building the quizzes
const out = {
  meta: { app: 'Momoring', language: 'zh', hskVersion: '3.0', scope: `week ${week}`, version: new Date().toISOString().slice(0, 10), nativeLanguages: ['ko', 'en'], tracks: ['exam', 'conversation'], rules: { romanizationUnderEveryChineseItem: true, maxShadowingSentencesPerDay: 10, speechRecognition: false, minutesPerDay: 120, answerChecking: 'on-device (option index, block order)' } },
  words, sentences, grammar, missions, days,
};
writeFileSync(join(ROOT, 'content', `zh_week${week}.json`), JSON.stringify(out, null, 1) + '\n');
const day7Title = {
  ko: /^\d+주차 정리 시험$/.test(spec.day7.title.ko) ? `${spec.weekTheme.ko} 정리 시험` : spec.day7.title.ko,
  en: /^Week \d+ review test$/.test(spec.day7.title.en) ? `${spec.weekTheme.en} review test` : spec.day7.title.en,
};
const titles = Object.fromEntries([...spec.days.map((d, i) => [`zh-w${week}d${i + 1}`, d.title]), [`zh-w${week}d${spec.days.length + 1}`, day7Title]]);
console.log(`wrote content/zh_week${week}.json: ${Object.keys(words).length} words, ${Object.keys(sentences).length} sentences, ${days.reduce((n, d) => n + d.quizzes.length, 0)} quizzes`);

/* register the week: day titles (one line per day, CRLF like the file) and the build list */
const crlf = (s) => s.replace(/\r\n/g, '\n').replace(/\n/g, '\r\n');
const tf = join(ROOT, 'content', 'day_titles_zh.json');
const all = { ...JSON.parse(readFileSync(tf, 'utf8')), ...titles };
if (spec.days.length === 5 && all[`zh-w${week}d7`]) delete all[`zh-w${week}d7`];
writeFileSync(tf, crlf('{\n' + Object.entries(all).map(([k, v]) => `  ${JSON.stringify(k)}: { "ko": ${JSON.stringify(v.ko)}, "en": ${JSON.stringify(v.en)} }`).join(',\n') + '\n}\n'));
const bf = join(ROOT, 'content', 'build_packs.mjs');
let b = readFileSync(bf, 'utf8').replace(/\r\n/g, '\n');
const file = `content/zh_week${week}.json`;
if (!b.includes(`'${file}'`)) {
  const m = b.match(/zh: \[([^\]]*)\]/);
  if (!m) throw new Error('SOURCES line for zh not found in build_packs.mjs');
  b = b.replace(m[0], `zh: [${m[1]}, '${file}']`);
  writeFileSync(bf, crlf(b));
}
console.log('registered day titles and build list; now run: node content/build_packs.mjs');
