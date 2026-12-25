// Builds the Japanese packs from the texts in content/ja:
//   weeks.txt    -> src/packs/ja.json        the conversation course (five lessons and a review test a week)
//   jlpt_*.txt   -> src/packs/jlpt.json      the JLPT lessons and their exam questions
//   drama.txt    -> src/packs/drama_ja.json  the J-Drama scenes
//   words.txt    -> meanings of the other words in the J-Drama lines
//   readings.txt -> readings for words the other files do not spell out
// Run: node scripts/build-ja.js   Stops with a list of problems when something is not usable.
//
// Sentences are words separated by spaces. A word with kanji needs its reading once: 学生/がくせい. Later uses, and other
// endings of the same stem (食べます → 食べました), are filled in; when a stem has two readings, write it every time.
// The JLPT levels of words were checked against Jonathan Waller's lists (tanos.co.uk, CC BY). There is no official list.
//
// weeks.txt:  W|theme ko|en   G|grammar ko|en|examples (lesson-sentence)   D|lesson title ko|en
//   w|word|ko|en|part of speech (×4)   s|sentence|ko|en (×3)   T|dialogue title   M|the weekly story's title
//   A|speaker|line|ko|en   C|line|ko|en (three choices, the first is right)
// jlpt_*.txt: @|level|title ko|en|Japanese title   w ×6 (the first answers the dialogue question)   L|listening line ×4
//   A, B|dialogue   Q|question ko|en   F|sentence with two [blanks]|two wrong pieces   N|form|ko|en
//   E|kind|sentence|right|wrong ×3|ko|en
// drama.txt:  see scripts/build-drama.js; plus G|key|title ko|en|text ko|en
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const { toRomaji, isKana, moras, toHiragana } = require('../src/romaji.ts');
const problems = [];
const read = (f) => fs.readFileSync(path.join(root, 'content/ja', f), 'utf8').replace(/\r\n/g, '\n').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.split('|'));
const write = (f, d) => { const p = path.join(root, 'src/packs', f); fs.writeFileSync(p, JSON.stringify(d)); return `${f} ${Math.round(fs.statSync(p).size / 1024)} KB`; };

let seed = 7;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const sample = (a, n) => shuffle(a).slice(0, n);

/* ---------- readings ---------- */
const KANJI = /[\u4e00-\u9fff々]/;
const isWord = (t) => /[\p{L}\p{N}]/u.test(t);
const dict = new Map(); // word → kana
const stems = new Map(); // 食 → Set(た)
const stemOf = (t) => { const i = [...t].reduce((a, c, k) => (KANJI.test(c) ? k : a), -1); return [t.slice(0, i + 1), t.slice(i + 1)]; };
const learn = (t, kana) => {
  if (!dict.has(t)) dict.set(t, kana);
  const [stem, tail] = stemOf(t), k = toHiragana(kana);
  if (tail && !k.replace(/\./g, '').endsWith(toHiragana(tail))) { problems.push(`reading ${t}/${kana} does not end in ${tail}`); return; }
  const r = tail ? k.replace(/\./g, '').slice(0, -tail.length) : k;
  if (!stems.has(stem)) stems.set(stem, new Set());
  stems.get(stem).add(r);
};
const kanaOf = (t, hand, at) => {
  if (hand) { if (KANJI.test(t)) learn(t, hand); return hand; }
  if (!KANJI.test(t)) return t;
  if (dict.has(t)) return dict.get(t);
  const [stem, tail] = stemOf(t), r = stems.get(stem);
  if (r?.size === 1 && tail) return [...r][0] + tail;
  problems.push(`${at}: no reading for ${t}${r ? ` (${[...r].join(' or ')}?)` : ''}`);
  return t;
};
/** What stands under a word: romaji, after the kana when the word has kanji. */
const under = (t, kana) => (KANJI.test(t) ? `${kana.replace(/\./g, '')} ${toRomaji(kana)}` : toRomaji(kana));
const tok = (x, at) => { const [t, hand] = x.split('/'); if (!isWord(t)) return { t, p: '' }; const kana = kanaOf(t, hand, at); if (KANJI.test(t)) seen[t] = under(t, kana); return { t, p: under(t, kana), k: kana }; };
const seen = {}; // every word met with kanji → what stands under it
const tokens = (s, at) => s.trim().split(/\s+/).map((x) => tok(x, at));
const textOf = (ts) => ts.map((x) => x.t).join('');
const PUNCT = { '。': '.', '、': ',', '？': '?', '！': '!' };
/** Names keep their capital letter. */
const NAMES = /^(ゆい|みさき|さくら|けんと|はると|田中|日本|韓国|東京|京都|大阪|富士)/;
const rom = (x) => { const r = toRomaji(x.k); return NAMES.test(x.t) ? r[0].toUpperCase() + r.slice(1) : r; };
const romajiOf = (ts) => {
  let out = '';
  for (const x of ts) out += x.k ? (out ? ' ' : '') + rom(x) : x.t.includes('＿') ? ` ${x.t}` : PUNCT[x.t] ?? x.t;
  return out.charAt(0).toUpperCase() + out.slice(1);
};
const lower = (ts) => ts.filter((x) => x.k).map((x) => rom(x)).join(' ');
const clean = (ts) => ts.map(({ t, p }) => ({ t, p }));
const known = {}; // every word with kanji → what stands under it, for the lesson screens
const need = (c, n, at) => { if (c.length !== n || c.some((x) => !x.trim())) problems.push(`${at}: ${c.length} fields, ${n} expected: ${c.join('|').slice(0, 60)}`); };
const g = (ko, en) => ({ ko, en });

/** Wrong readings a learner could believe: long or short vowel, voiced or not, small っ, look-alike kana. */
const SWAP = [['か', 'が'], ['き', 'ぎ'], ['く', 'ぐ'], ['け', 'げ'], ['こ', 'ご'], ['さ', 'ざ'], ['し', 'じ'], ['す', 'ず'], ['せ', 'ぜ'], ['そ', 'ぞ'], ['た', 'だ'], ['ち', 'じ'], ['つ', 'ず'], ['て', 'で'], ['と', 'ど'], ['は', 'ば'], ['ひ', 'び'], ['ふ', 'ぶ'], ['へ', 'べ'], ['ほ', 'ぼ'], ['ぬ', 'め'], ['ね', 'れ'], ['る', 'ろ'], ['い', 'り'], ['ま', 'も'], ['な', 'た'], ['ら', 'る'], ['ゃ', 'ょ'], ['ゅ', 'ょ'], ['み', 'め'], ['よ', 'ゆ'], ['わ', 'れ'], ['お', 'あ'], ['え', 'い'], ['う', 'お']];
const ROWS = ['あいうえお', 'かきくけこ', 'がぎぐげご', 'さしすせそ', 'ざじずぜぞ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'ばびぶべぼ', 'まみむめも', 'らりるれろ', 'やゆよ'];
const wrongReadings = (kana0) => {
  const kana = kana0.replace(/\./g, ''), kata = /[\u30a1-\u30f6]/.test(kana), h = toHiragana(kana), out = new Set();
  const back = (s) => (kata ? s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60)) : s);
  [...h].forEach((c, i) => {
    const cut = h.slice(0, i) + h.slice(i + 1), put = (x) => h.slice(0, i) + x + h.slice(i + 1);
    if ('うっー'.includes(c) && i) out.add(cut);
    if (/[おこそとのもろょゅ]/.test(c) && h[i + 1] !== 'う' && !kata) out.add(put(`${c}う`));
    for (const [a, b] of SWAP) { if (c === a) out.add(put(b)); if (c === b) out.add(put(a)); }
  });
  out.delete(h);
  const spare = [...h].flatMap((c, i) => (/[ゃゅょ]/.test(h[i + 1] ?? '') ? [] : [...(ROWS.find((r) => r.includes(c)) ?? '')].filter((x) => x !== c).map((x) => h.slice(0, i) + x + h.slice(i + 1))));
  const ok = (x) => moras(x).length > 0 && toRomaji(x) !== toRomaji(kana);
  const fallback = ['あ', 'い', 'う', 'え', 'お', 'か', 'き', 'く', 'け', 'こ', 'さ', 'し', 'す', 'せ', 'そ'];
  return [...shuffle([...out].map(back).filter(ok)), ...shuffle(spare.map(back).filter(ok)), ...shuffle(fallback.map(back).filter(ok))];
};
const readingOptions = (kana, at) => {
  const w = [], sounds = new Set();
  for (const x of wrongReadings(kana)) if (!sounds.has(toRomaji(x)) && w.length < 3) { sounds.add(toRomaji(x)); w.push(x); }
  if (w.length < 3) problems.push(`${at}: only ${w.length} wrong readings for ${kana}`);
  const options = shuffle([kana.replace(/\./g, ''), ...w]);
  return { options, answer: options.indexOf(kana.replace(/\./g, '')) };
};

/* ---------- readings are collected first, so a word may be used before the line that gives its reading ---------- */
const jaDir = fs.readdirSync(path.join(root, 'content/ja'));
const WEEK_FILES = [
  ...(jaDir.includes('weeks_00_kana.txt') ? ['weeks_00_kana.txt'] : []),
  'weeks.txt',
  ...jaDir.filter((f) => /^weeks_(?!00_kana\.txt).*\.txt$/.test(f)).sort(),
];
const JLPT_FILES = ['n5', 'n4', 'n3', 'n2', 'n1'].flatMap((lv) =>
  jaDir.filter((f) => new RegExp(`^jlpt_${lv}(_\\d+)?\\.txt$`).test(f)).sort()
);
const DRAMAS = ['drama.txt', 'drama_02.txt', 'drama_03.txt', 'drama_04.txt'];
const FILES = ['readings.txt', ...WEEK_FILES, ...JLPT_FILES, ...DRAMAS];
for (const l of FILES.flatMap(read)) for (const c of l) for (const m of c.matchAll(/([^\s|/\[\]@;]*[\u4e00-\u9fff々][^\s|/\[\]@;]*)\/([\u3040-\u30ff.]+)/g)) learn(m[1], m[2]);

/* ---------- the conversation course ---------- */
function buildWeeks() {
  const weeks = [];
  let w, d, talk;
  for (const [k, ...c] of WEEK_FILES.flatMap(read)) {
    const at = `week ${weeks.length} ${k}`;
    if (k === 'W') { need(c, 2, at); w = { theme: g(...c), days: [] }; weeks.push(w); }
    else if (k === 'G') { need(c, 3, at); w.grammar = { text: g(c[0], c[1]), examples: c[2].split(',') }; }
    else if (k === 'D') { need(c, 2, at); d = { title: g(...c), words: [], sentences: [] }; w.days.push(d); }
    else if (k === 'w') { need(c, 4, at); const x = tok(c[0], at); d.words.push({ ...x, m: g(c[1], c[2]), pos: c[3] }); }
    else if (k === 's') { need(c, 3, at); d.sentences.push({ ts: tokens(c[0], at), m: g(c[1], c[2]) }); }
    else if (k === 'T' || k === 'M') { need(c, 2, at); talk = { title: g(...c), steps: [] }; if (k === 'T') d.talk = talk; else w.story = talk; }
    else if (k === 'A') { need(c, 4, at); const ts = tokens(c[1], at); talk.steps.push({ speaker: tok(c[0], at).t, tokens: clean(ts), hanzi: textOf(ts), pinyin: romajiOf(ts), meaning: g(c[2], c[3]) }); }
    else if (k === 'C') {
      need(c, 3, at);
      const ts = tokens(c[0], at), last = talk.steps[talk.steps.length - 1];
      const line = { tokens: clean(ts), hanzi: textOf(ts), pinyin: romajiOf(ts), meaning: g(c[1], c[2]) };
      if (last?.choose && last.choose.length < 3) last.choose.push({ ...line, correct: false }); else talk.steps.push({ choose: [{ ...line, correct: true }] });
    } else problems.push(`${at}: unknown line`);
  }
  const pack = { lang: 'ja', weeks: weeks.map((_, i) => i + 1), words: {}, sentences: {}, grammar: {}, missions: {}, days: [], syl: {} };
  const SHADOW = { redoSlots: 3, maxPerDay: 10 };
  let n = 0;
  const Q = (type, x) => ({ id: `ja-q${String(++n).padStart(4, '0')}`, type, xp: 10, ...x });
  const themeSeen = new Set();
  weeks.forEach((wk, wi) => {
    if (themeSeen.has(wk.theme.ko)) problems.push(`week ${wi + 1}: duplicate theme "${wk.theme.ko}"`);
    themeSeen.add(wk.theme.ko);
    const week = wi + 1, mix = (right, wrong) => { const o = shuffle([right, ...wrong]); return { o, answer: o.indexOf(right) }; };
    if (wk.days.length !== 5 || !wk.story || !wk.grammar) problems.push(`week ${week}: needs five lessons, a grammar card and a story`);
    const W = wk.days.map((day, di) => day.words.map((x, k) => (pack.words[`ja-w${week}d${di + 1}-${k + 1}`] = { id: `ja-w${week}d${di + 1}-${k + 1}`, hanzi: x.t, pinyin: x.p, meaning: x.m, pos: x.pos, image: '', week, day: di + 1, kana: x.k })));
    const S = wk.days.map((day, di) => day.sentences.map((x, k) => (pack.sentences[`ja-s${week}d${di + 1}-${k + 1}`] = { id: `ja-s${week}d${di + 1}-${k + 1}`, tokens: clean(x.ts), hanzi: textOf(x.ts), pinyin: romajiOf(x.ts), meaning: x.m, week, day: di + 1 })));
    const all = W.flat(), sents = S.flat();
    const meaning = (x) => { const { o, answer } = mix(x, sample(all.filter((y) => y.meaning.ko !== x.meaning.ko), 3)); return Q('choose_meaning', { prompt: { word: x.id }, audio: x.hanzi, options: o.map((y) => ({ meaning: y.meaning })), answer }); };
    const opt = (y) => ({ word: y.id, hanzi: y.hanzi, pinyin: y.pinyin });
    const word = (x) => { const { o, answer } = mix(x, sample(all.filter((y) => y.hanzi !== x.hanzi), 3)); return Q('choose_word', { prompt: { meaning: x.meaning }, options: o.map(opt), answer }); };
    const reading = (x) => Q('kana_reading', { word: x.id, listen: !KANJI.test(x.hanzi), audio: x.hanzi, ...readingOptions(x.kana, x.id) });
    const spell = (x) => { const m = moras(x.kana); const extra = sample([...new Set(all.flatMap((y) => moras(y.kana)))].filter((y) => !m.includes(y)), 2); return Q('pinyin_dictation', { audio: x.hanzi, blocks: shuffle([...m, ...extra]), answer: m, reveal: { hanzi: x.hanzi, pinyin: x.pinyin } }); };
    const order = (s) => { const ts = s.tokens.filter((x) => x.p); return Q('order_sentence', { xp: 15, prompt: { meaning: s.meaning }, blocks: shuffle(ts), answer: ts.map((x) => x.t), sentence: s.id }); };
    /** The first sentence that has one of the words as it stands. */
    const blank = (list, words, skip = 0) => {
      const hits = list.flatMap((s) => { const at = s.tokens.findIndex((x) => words.some((y) => y.hanzi === x.t)); return at < 0 ? [] : [{ s, at }]; });
      const hit = hits[skip] ?? hits[0];
      if (!hit) { problems.push(`week ${week}: no sentence uses ${words.map((y) => y.hanzi).join(' ')}`); return Q('fill_blank', {}); }
      const { s, at } = hit, target = words.find((y) => y.hanzi === s.tokens[at].t);
      const { o, answer } = mix(target, sample(words.filter((y) => y !== target), 3));
      return Q('fill_blank', { xp: 15, tokens: s.tokens.map((x, i) => (i === at ? { t: '＿＿', p: '' } : x)), meaning: s.meaning, options: o.map(opt), answer, sentence: s.id });
    };
    const truth = (s, list, ok) => Q('listen_true_false', { audio: s.hanzi, sentence: s.id, statement: ok ? s.meaning : sample(list.filter((x) => x !== s), 1)[0].meaning, answer: ok });
    const ids = (a) => a.map((x) => x.id);
    pack.grammar[`ja-g${week}-0`] = { week, text: wk.grammar.text, examples: wk.grammar.examples.map((e) => `ja-s${week}d${e}`) };
    for (const e of pack.grammar[`ja-g${week}-0`].examples) if (!pack.sentences[e]) problems.push(`week ${week}: grammar example ${e}`);
    const mission = (id, t) => {
      pack.missions[id] = { id, title: t.title, steps: t.steps.map((s) => (s.choose ? { choose: shuffle(s.choose) } : s)) };
      for (const s of t.steps) if (s.choose && s.choose.length !== 3) problems.push(`${id}: ${s.choose.length} choices`);
    };
    let shadowCarry = [];
    wk.days.forEach((day, di) => {
      const dw = W[di], ds = S[di], id = `ja-w${week}d${di + 1}`;
      if (dw.length !== 4 || ds.length !== 3 || !day.talk) { problems.push(`${id}: ${dw.length} words, ${ds.length} sentences`); return; }
      const long = ds.map((s) => s).sort((a, b) => b.tokens.length - a.tokens.length);
      const short = [...dw].filter((x) => moras(x.kana).length <= 6 && moras(x.kana).length > 1);
      const shortPool = short.length ? short : dw;
      const quizzes = [...dw.map(meaning), word(dw[0]), word(dw[2]), reading(dw[1]), reading(dw[3]), spell(shortPool[0]), spell(shortPool[shortPool.length - 1]), order(long[0]), order(long[1]), blank(ds, dw), truth(ds[di % 3], ds, di % 2 === 0)];
      const q = ids(quizzes), missionId = `ja-d${week}d${di + 1}`;
      mission(missionId, day.talk);
      const prev = di ? ids(W[di - 1]) : week > 1 ? [1, 2, 3, 4].map((k) => `ja-w${week - 1}d5-${k}`) : [];
      const talk1 = { block: 'dialogue', minutes: 10, mission: missionId, quizzes: [] };
      const grammar = di === 0 ? [{ block: 'grammar', minutes: 5, cards: [0] }] : [];
      const blocks = (names) => [
        { block: 'review', minutes: 5, srsWords: prev }, { block: names[0], minutes: 10, words: ids(dw), quizzes: q.slice(0, 6) }, ...grammar,
        { block: 'listening', minutes: 10, quizzes: [...q.slice(6, 10), q[13]] }, { block: 'reading', minutes: 5, quizzes: q.slice(10, 12) }, { block: names[1], minutes: 5, quizzes: [q[12]] },
        talk1, { block: 'shadowing', minutes: 5 },
      ];
      const examBlocks = blocks(['new_words', 'writing']);
      const convBlocks = blocks(['new_expressions', 'build']);
      if (examBlocks.reduce((a, b) => a + b.minutes, 0) > 120) problems.push(`${id}: exam minutes > 120`);
      if (convBlocks.reduce((a, b) => a + b.minutes, 0) > 120) problems.push(`${id}: conversation minutes > 120`);
      const shadowPool = [...new Set([...ids(ds), ...shadowCarry, ...ids(S.slice(Math.max(0, di - 1), di + 1).flat())])];
      const fixed = shadowPool.slice(0, SHADOW.maxPerDay);
      shadowCarry = shadowPool.slice(SHADOW.maxPerDay);
      pack.days.push({ id, week, day: di + 1, theme: di === 0 ? wk.theme : day.title, title: day.title, newWords: ids(dw), sentences: ids(ds), quizzes, shadowing: { fixed, ...SHADOW }, tracks: { exam: { blocks: examBlocks }, conversation: { blocks: convBlocks } } });
    });
    const p6 = sample(all, 8), kanji = shuffle(all.filter((x) => KANJI.test(x.hanzi)));
    const readPool = kanji.length >= 2 ? kanji : shuffle(all);
    const longs = shuffle(sents.filter((s) => s.tokens.filter((x) => x.p).length >= 4));
    const quizzes = [meaning(p6[0]), meaning(p6[1]), word(p6[2]), word(p6[3]), reading(readPool[0]), reading(readPool[1]), truth(sents[1], sents, true), truth(sents[4], sents, false), blank(sents, all, 2), order(longs[0] ?? sents[0])];
    mission(`ja-m${week}`, wk.story);
    const weak = ids(sample(all, 5));
    const day6Title = g(`${wk.theme.ko} 정리 시험`, `${wk.theme.en} review test`);
    const day6Fixed = [...new Set([...shadowCarry, ...ids(S[4])])].slice(0, SHADOW.maxPerDay);
    pack.days.push({ id: `ja-w${week}d6`, week, day: 6, theme: day6Title, title: day6Title, newWords: [], sentences: [], quizzes, shadowing: { fixed: day6Fixed, ...SHADOW }, tracks: {
      exam: { blocks: [{ block: 'mini_mock', minutes: 20, quizzes: ids(quizzes) }, { block: 'weak_words', minutes: 5, srsWords: weak }] },
      conversation: { blocks: [{ block: 'mini_mock', minutes: 15, quizzes: ids(quizzes) }, { block: 'story_mission', minutes: 10, mission: `ja-m${week}`, quizzes: [] }, { block: 'review', minutes: 5, srsWords: weak }] },
    } });
  });
  for (const x of Object.values(pack.words)) if (KANJI.test(x.hanzi)) known[x.hanzi] = x.pinyin;
  return pack;
}

/* ---------- the JLPT lessons ---------- */
const POS = { noun: '명사', verb: '동사', adjective: '형용사', adverb: '부사', counter: '조수사', expression: '표현' };
const PARTICLES = ['は', 'が', 'を', 'に', 'で', 'と', 'も'];
function buildJlpt() {
  const lessons = [], count = {};
  let u;
  /** A piece of a sentence with blanks; its reading is kept for the lesson screen. */
  const piece = (ts) => { const t = textOf(ts); if (ts.length > 1) seen[t.replace(/[。、？！]/g, '')] = lower(ts); return t; };
  for (const [k, ...c] of JLPT_FILES.flatMap(read)) {
    const at = `${u?.id ?? ''} ${k}`;
    if (k === '@') {
      need(c, 4, at); const lv = c[0]; count[lv] = (count[lv] ?? 0) + 1;
      u = { id: `${lv.toLowerCase()}_l${count[lv]}`, level: lv, label: `${lv} · ${count[lv]}`, title: g(c[1], c[2]), chapterTitle: c[3], words: [], listen: [], dialogue: [], lines: [], forms: [], exam: [] };
      lessons.push(u); continue;
    }
    const phrase = (x) => ({ t: textOf(x), r: romajiOf(x) });
    if (k === 'w') { need(c, 4, at); const x = tok(c[0], at); if (!POS[c[3]]) problems.push(`${at}: part of speech ${c[3]}`); u.words.push({ t: x.t, r: x.p, k: x.k, m: g(c[1], c[2]), pos: g(POS[c[3]], c[3]) }); }
    else if (k === 'L') { need(c, 3, at); const x = tokens(c[0], at); u.lines.push({ x, m: g(c[1], c[2]) }); u.listen.push({ ...phrase(x), m: g(c[1], c[2]) }); }
    else if (k === 'A' || k === 'B') { need(c, 3, at); const x = tokens(c[0], at); u.dialogue.push({ who: k === 'A' ? 'staff' : 'you', ...phrase(x), m: g(c[1], c[2]), x }); }
    else if (k === 'Q') { need(c, 2, at); u.q = g(...c); }
    else if (k === 'F') {
      need(c, 3, at); const tpl = [], ans = [];
      for (const part of c[0].split(/(\[[^\]]+\])/)) { if (!part.trim()) continue; if (part[0] === '[') { ans.push(piece(tokens(part.slice(1, -1), at))); tpl.push(null); } else tpl.push(piece(tokens(part, at))); }
      if (ans.length !== 2) problems.push(`${at}: ${ans.length} blanks`);
      u.fill = { tpl, ans, distract: c.slice(1).map((x) => piece(tokens(x, at))) };
    } else if (k === 'N') { need(c, 3, at); u.forms.push({ t: c[0], m: g(c[1], c[2]) }); }
    else if (k === 'E') {
      need(c, 8, at); const x = (s) => tokens(s, at), q = x(c[1]);
      const opts = c.slice(2, 6).map((s) => { const y = x(s); return { t: textOf(y), r: lower(y) }; });
      if (new Set(opts.map((o) => o.t)).size !== 4) problems.push(`${at}: two options are the same`);
      if (c[0] !== 'para' && !c[1].includes('＿＿')) problems.push(`${at}: no blank`);
      u.exam.push({ kind: c[0], t: textOf(q), r: romajiOf(q), opts, m: g(c[6], c[7]) });
    } else problems.push(`${at}: unknown line`);
  }
  const jlptSeen = new Set();
  for (const x of lessons) {
    const tk = `${x.level}:${x.title.ko}`;
    if (jlptSeen.has(tk)) problems.push(`${x.id}: duplicate title "${x.title.ko}" in ${x.level}`);
    jlptSeen.add(tk);
    if (x.words.length !== 6 || x.listen.length !== 4 || x.dialogue.length !== 4 || !x.q || !x.fill || x.exam.length < 2 || !x.forms.length) problems.push(`${x.id}: incomplete`);
    const buildable = x.lines.filter((l) => { const n = l.x.filter((y) => y.k).length; return n >= 3 && n <= 9; }).sort((a, b) => a.x.length - b.x.length).slice(0, 2);
    if (buildable.length < 2) problems.push(`${x.id}: sentences are too long to build`);
    x.builds = buildable.map((l) => { const answer = l.x.map((y) => y.t).filter((t) => !'、。？！'.includes(t)); return { prompt: l.m, answer, extras: sample(PARTICLES.filter((p) => !answer.includes(p)), 2) }; });
    const joined = (ts) => ts.reduce((a, y) => (y.k || !a.length ? [...a, y.t] : [...a.slice(0, -1), a[a.length - 1] + y.t]), []);
    x.speaks = x.dialogue.filter((l) => l.who === 'you').map((l) => ({ tokens: joined(l.x), r: l.r, m: l.m, sep: '' }));
    x.bubble = { t: x.dialogue[0].t, r: x.dialogue[0].r, m: x.dialogue[0].m };
    x.notes = [{ h: g('핵심 문법', 'Key grammar'), items: x.forms }];
    // 漢字読み and 表記 questions, made from the lesson's own words
    x.exam.push(...x.words.filter((w) => KANJI.test(w.t)).map((w) => { const o = readingOptions(w.k, `${x.id} ${w.t}`); const right = o.options[o.answer]; return { kind: 'reading', t: w.t, r: w.r, opts: [right, ...o.options.filter((y) => y !== right)].map((t) => ({ t, r: toRomaji(t) })), m: w.m }; }));
    for (const w of x.words) if (KANJI.test(w.t)) known[w.t] = w.r;
    x.dialogue.forEach((l) => delete l.x); x.words.forEach((w) => delete w.k); delete x.lines; delete x.forms;
  }
  return lessons;
}

/* ---------- J-Drama ---------- */
const VOICE = { longHair: 'f1', bob: 'f2', ponytail: 'f3', mom: 'f4', shortHair: 'm1', glasses: 'm2', boss: 'm3', dad: 'm3' };
const TITLES = ['きどく スルー', 'こくはく しちゃえば', 'ていじ で かえりたい', 'おし が とうとい', 'おかあさん の でんわ', 'ドタキャン', 'かべドン', 'いざかや で かんぱい', 'えんきょり れんあい', 'なかなおり'];
function buildDrama(pack, lessons) {
  const meanings = new Map([...Object.values(pack.words).map((w) => [w.hanzi, w.meaning]), ...lessons.flatMap((l) => l.words.map((w) => [w.t, w.m])), ...read('words.txt').map((c) => { need(c, 3, `words.txt ${c[0]}`); return [c[0], g(c[1], c[2])]; })]);
  const grammar = {}, scenes = [];
  let sc;
  for (const [k, ...c] of DRAMAS.flatMap(read)) {
    const at = `scene ${scenes.length} ${k}`;
    if (k === 'G') { need(c, 5, at); grammar[c[0]] = { title: g(c[1], c[2]), text: g(c[3], c[4]) }; }
    else if (k === '@') {
      need(c, scenes.length < TITLES.length ? 5 : 6, at); const cast = c.slice(3, 5).map((x) => { const [name, look] = x.split(':'); if (!VOICE[look]) problems.push(`${at}: look ${look}`); return { name, look }; });
      if (VOICE[cast[0].look] === VOICE[cast[1].look]) problems.push(`${at}: same voice`);
      const kana = c[5] ?? TITLES[scenes.length]; if (!kana) problems.push(`${at}: add the reading of the title as the last field`);
      sc = { id: `j${scenes.length + 1}`, title: c[0], reading: (kana ?? '').split(' ').map(toRomaji).join(' '), sub: g(c[1], c[2]), cast: { A: cast[0], B: cast[1] }, lines: [], words: [], grammar: [], orders: [], story: [], situations: [] };
      scenes.push(sc);
    } else if (k === 'A' || k === 'B') {
      need(c, 6, at); if (k !== 'AB'[sc.lines.length % 2]) problems.push(`${at}: speakers must take turns`);
      const keys = c[5].split(','); for (const x of keys) if (!grammar[x]) problems.push(`${at}: no grammar ${x}`);
      sc.lines.push({ who: k, tokens: clean(tokens(c[0], at)), meaning: g(c[1], c[2]), note: g(c[3], c[4]), grammar: keys });
    } else if (k === 'W') {
      need(c, 5, at); const [w, token] = c[0].split('@'), x = tok(w, at);
      if (!sc.lines.some((l) => l.tokens.some((y) => y.t === (token ?? x.t)))) problems.push(`${at}: ${token ?? x.t} is not a word of the dialogue`);
      sc.words.push({ t: x.t, r: x.p, m: g(c[1], c[2]), note: g(c[3], c[4]), token: token ?? x.t });
    } else if (k === 'S') { need(c, 6, at); sc.story.push({ q: g(c[0], c[1]), opts: c.slice(2).map((x) => { const [ko, en] = x.split(';'); if (!en) problems.push(`${at}: option ${x}`); return g(ko, en); }) }); }
    else if (k === 'U') { need(c, 3, at); if (!sc.words.some((w) => w.t === c[2])) problems.push(`${at}: ${c[2]} is not one of the words`); sc.situations.push({ q: g(c[0], c[1]), answer: c[2] }); }
    else if (k === 'O' || k === 'R') {
      const add = (ts, m) => { const end = clean(ts).filter((t, i) => t.p || i < ts.length - 1); if (end.some((t) => !t.p)) problems.push(`${at}: punctuation inside "${textOf(end)}"`); if (end.length < 3 || end.length > 10) problems.push(`${at}: ${end.length} words`); sc.orders.push({ tokens: end, meaning: m }); };
      if (k === 'R') { need(c, 3, at); add(tokens(c[0], at), g(c[1], c[2])); } else for (const i of c[0].split(',')) { const l = sc.lines[+i]; const ts = l.tokens.filter((t) => t.p); if (ts.length >= 3 && ts.length <= 10 && l.tokens.slice(0, -1).every((t) => t.p)) add(l.tokens, l.meaning); }
    } else problems.push(`${at}: unknown line`);
  }
  for (const s of scenes) {
    if (s.lines.length !== 6 || s.words.length !== 6 || s.orders.length < 2 || !s.story.length || !s.situations.length) problems.push(`${s.id} ${s.title}: ${s.lines.length} lines, ${s.words.length} words, ${s.orders.length} sentences to order`);
    const own = new Map(s.words.map((w) => [w.token, w]));
    for (const l of s.lines) { const seen = new Set(); l.words = l.tokens.flatMap((t) => { if (!t.p || seen.has(t.t)) return []; seen.add(t.t); const w = own.get(t.t), m = meanings.get(t.t); return w ? [{ t: w.t, r: w.r, m: w.m, key: true }] : m ? [{ t: t.t, r: t.p, m }] : []; }); }
    const picked = new Map(); for (const l of s.lines) for (const x of l.grammar) if (!picked.has(x)) picked.set(x, s.lines.indexOf(l));
    s.grammar = [...picked].slice(0, 2).map(([key, line]) => ({ key, line }));
  }
  return { grammar, scenes };
}

const pack = buildWeeks(), lessons = buildJlpt(), drama = buildDrama(pack, lessons);
for (const t in seen) if (!known[t]) known[t] = seen[t];
if (problems.length) { console.error([...new Set(problems)].join('\n')); console.error(`${problems.length} problems`); process.exit(1); }
console.log(write('ja.json', pack), `· ${pack.weeks.length} weeks, ${Object.keys(pack.words).length} words, ${Object.keys(pack.sentences).length} sentences, ${pack.days.reduce((n, d) => n + d.quizzes.length, 0)} quizzes`);
console.log(write('jlpt.json', { read: known, lessons }), `· ${lessons.length} lessons, ${lessons.reduce((n, l) => n + l.exam.length, 0)} exam questions`);
console.log(write('drama_ja.json', drama), `· ${drama.scenes.length} scenes`);
