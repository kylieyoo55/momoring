// Builds the Indonesian packs from content/id:
//   weeks_*.txt   -> src/packs/id.json        General Indonesian (150 chapters × 6 days = 900 lessons)
//   ukbi_*.txt    -> src/packs/ukbi.json      UKBI exam track (150 chapters × 6 lessons = 900 lessons)
//   opi_*.txt     -> src/packs/opi.json       OPI speaking exam track (150 chapters × 6 lessons = 900 lessons)
//   drama_*.txt   -> src/packs/drama_id.json  I-Drama 100 scenarios
// Run: node scripts/build-id.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const idDir = path.join(root, 'content/id');
if (!fs.existsSync(idDir)) fs.mkdirSync(idDir, { recursive: true });

const problems = [];
const read = (f) =>
  fs
    .readFileSync(path.join(idDir, f), 'utf8')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter((l) => l.trim() && !l.startsWith('#'))
    .map((l) => l.split('|').map((x) => x.trim()));

const write = (f, d) => {
  const p = path.join(root, 'src/packs', f);
  fs.writeFileSync(p, JSON.stringify(d));
  return `${f} ${Math.round(fs.statSync(p).size / 1024)} KB`;
};

let seed = 17;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const shuffle = (a) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
const sample = (a, n) => shuffle(a).slice(0, n);
const g = (ko, en) => ({ ko, en });
const need = (c, n, at) => {
  if (c.length !== n || c.some((x) => !x)) problems.push(`${at}: ${c.length} fields, ${n} expected: ${c.join('|').slice(0, 80)}`);
};

const isWord = (t) => /[\p{L}\p{N}]/u.test(t);
/** Tokenize an Indonesian sentence into word tokens and punctuation tokens cleanly. */
const tokenize = (s) => {
  const raw = s
    .replace(/([.,?!])/g, ' $1 ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return raw.map((t) => ({ t, p: isWord(t) ? t.toLowerCase() : '' }));
};
const joinTokens = (ts) =>
  ts
    .map((x) => x.t)
    .join(' ')
    .replace(/ ([.,?!])/g, '$1');

/** Split an Indonesian word into simple syllable chunks for dictation tiles. */
function splitSyllables(word) {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (clean.length <= 3) return [clean];
  // Split after vowel groups (keep ng/ny/kh/sy together)
  const parts = clean.match(/(?:ng|ny|kh|sy|[bcdfghjklmnpqrstvwxyz])*[aeiou]+(?:(?:ng|ny|kh|sy|[bcdfghjklmnpqrstvwxyz])(?![aeiou]))?/g);
  if (!parts || parts.length < 2) return [clean.slice(0, Math.ceil(clean.length / 2)), clean.slice(Math.ceil(clean.length / 2))];
  const matched = parts.join('');
  if (matched !== clean) {
    if (clean.startsWith(matched)) parts[parts.length - 1] += clean.slice(matched.length);
    else return [clean.slice(0, Math.ceil(clean.length / 2)), clean.slice(Math.ceil(clean.length / 2))];
  }
  return parts;
}

const numSort = (a, b) => parseInt(a.match(/\d+/)?.[0] ?? '0', 10) - parseInt(b.match(/\d+/)?.[0] ?? '0', 10);
const files = fs.readdirSync(idDir);
const WEEK_FILES = files.filter((f) => /^weeks_.*\.txt$/.test(f)).sort(numSort);
const UKBI_FILES = files.filter((f) => /^ukbi_.*\.txt$/.test(f)).sort(numSort);
const OPI_FILES = files.filter((f) => /^opi_.*\.txt$/.test(f)).sort(numSort);
const DRAMA_FILES = files.filter((f) => /^drama_.*\.txt$/.test(f)).sort(numSort);

/* ---------- 1. General Indonesian (150 chapters × 6 days) ---------- */
function buildWeeks() {
  const weeks = [];
  let w, d, talk;
  for (const [k, ...c] of WEEK_FILES.flatMap(read)) {
    const at = `id week ${weeks.length} ${k}`;
    if (k === 'W') {
      need(c, 2, at);
      w = { theme: g(c[0], c[1]), days: [] };
      weeks.push(w);
    } else if (k === 'G') {
      need(c, 3, at);
      w.grammar = { text: g(c[0] || '', c[1] || ''), examples: (c[2] || '1-1,2-1').split(',').map((x) => x.trim()) };
    } else if (k === 'D') {
      need(c, 2, at);
      d = { title: g(c[0], c[1]), words: [], sentences: [] };
      w.days.push(d);
    } else if (k === 'w') {
      // w|word|phonetic_ko|ko|en|pos  OR  w|word|ko|en|pos
      if (c.length === 5) {
        need(c, 5, at);
        d.words.push({ t: c[0], p: c[1], m: g(c[2], c[3]), pos: c[4] });
      } else {
        need(c, 4, at);
        d.words.push({ t: c[0], p: '', m: g(c[1], c[2]), pos: c[3] });
      }
    } else if (k === 's') {
      need(c, 3, at);
      d.sentences.push({ ts: tokenize(c[0]), text: c[0], m: g(c[1], c[2]) });
    } else if (k === 'T' || k === 'M') {
      need(c, 2, at);
      talk = { title: g(c[0], c[1]), steps: [] };
      if (k === 'T') d.talk = talk;
      else w.story = talk;
    } else if (k === 'A') {
      need(c, 4, at);
      const ts = tokenize(c[1]);
      talk.steps.push({ speaker: c[0], tokens: ts.map((x) => ({ t: x.t, p: '' })), hanzi: c[1], pinyin: '', meaning: g(c[2], c[3]) });
    } else if (k === 'C') {
      need(c, 3, at);
      const ts = tokenize(c[0]);
      const last = talk.steps[talk.steps.length - 1];
      const line = { tokens: ts.map((x) => ({ t: x.t, p: '' })), hanzi: c[0], pinyin: '', meaning: g(c[1], c[2]) };
      if (last?.choose && last.choose.length < 3) last.choose.push({ ...line, correct: false });
      else talk.steps.push({ choose: [{ ...line, correct: true }] });
    } else problems.push(`${at}: unknown line`);
  }

  const pack = { lang: 'id', weeks: weeks.map((_, i) => i + 1), words: {}, sentences: {}, grammar: {}, missions: {}, days: [], syl: {} };
  const SHADOW = { redoSlots: 3, maxPerDay: 10 };
  let n = 0;
  const Q = (type, x) => ({ id: `id-q${String(++n).padStart(5, '0')}`, type, xp: 10, ...x });
  const themeSeen = new Set();

  weeks.forEach((wk, wi) => {
    if (themeSeen.has(wk.theme.ko)) problems.push(`id week ${wi + 1}: duplicate theme "${wk.theme.ko}"`);
    themeSeen.add(wk.theme.ko);
    const week = wi + 1;
    const mix = (right, wrong) => {
      const o = shuffle([right, ...wrong]);
      return { o, answer: o.indexOf(right) };
    };
    if (wk.days.length !== 5 || !wk.story || !wk.grammar) problems.push(`id week ${week}: needs 5 days, grammar card, and story`);
    const W = wk.days.map((day, di) =>
      day.words.map(
        (x, k) =>
          (pack.words[`id-w${week}d${di + 1}-${k + 1}`] = {
            id: `id-w${week}d${di + 1}-${k + 1}`,
            hanzi: x.t,
            pinyin: x.p,
            meaning: x.m,
            pos: x.pos,
            image: '',
            week,
            day: di + 1,
          }),
      ),
    );
    const S = wk.days.map((day, di) =>
      day.sentences.map(
        (x, k) =>
          (pack.sentences[`id-s${week}d${di + 1}-${k + 1}`] = {
            id: `id-s${week}d${di + 1}-${k + 1}`,
            tokens: x.ts.map((t) => ({ t: t.t, p: '' })),
            hanzi: x.text,
            pinyin: '',
            meaning: x.m,
            week,
            day: di + 1,
          }),
      ),
    );
    const all = W.flat();
    const sents = S.flat();

    const meaning = (x) => {
      const pool = all.filter((y) => y.meaning.ko !== x.meaning.ko);
      const { o, answer } = mix(x, sample(pool, 3));
      return Q('choose_meaning', { prompt: { word: x.id }, audio: x.hanzi, options: o.map((y) => ({ meaning: y.meaning })), answer });
    };
    const opt = (y) => ({ word: y.id, hanzi: y.hanzi, pinyin: y.pinyin });
    const word = (x) => {
      const pool = all.filter((y) => y.hanzi.toLowerCase() !== x.hanzi.toLowerCase());
      const { o, answer } = mix(x, sample(pool, 3));
      return Q('choose_word', { prompt: { meaning: x.meaning }, options: o.map(opt), answer });
    };
    const spell = (x) => {
      const syls = splitSyllables(x.hanzi);
      const clean = x.hanzi.toLowerCase().replace(/[^a-z]/g, '');
      if (clean && syls.join('') !== clean) problems.push(`id spell mismatch: ${x.hanzi} -> ${syls.join('-')}`);
      const extraPool = [...new Set(all.flatMap((y) => splitSyllables(y.hanzi)))].filter((s) => !syls.includes(s));
      const extra = sample(extraPool, 2);
      return Q('pinyin_dictation', { audio: x.hanzi, blocks: shuffle([...syls, ...extra]), answer: syls, reveal: { hanzi: x.hanzi, pinyin: x.pinyin } });
    };
    const order = (s) => {
      const ts = s.tokens.filter((x) => isWord(x.t));
      return Q('order_sentence', { xp: 15, prompt: { meaning: s.meaning }, blocks: shuffle(ts), answer: ts.map((x) => x.t), sentence: s.id });
    };
    const blank = (list, words, skip = 0) => {
      const hits = list.flatMap((s) => {
        const at = s.tokens.findIndex((x) => words.some((y) => y.hanzi.toLowerCase() === x.t.toLowerCase()));
        return at < 0 ? [] : [{ s, at }];
      });
      const hit = hits[skip] ?? hits[0];
      if (!hit) {
        // Fallback: blank the first content word of list[0]
        const s0 = list[0];
        const at = Math.max(0, s0.tokens.findIndex((x) => isWord(x.t)));
        const targetText = s0.tokens[at].t;
        const fakeTarget = { id: words[0].id, hanzi: targetText, pinyin: '' };
        const wrong = sample(words.filter((y) => y.hanzi.toLowerCase() !== targetText.toLowerCase()), 3);
        const { o, answer } = mix(fakeTarget, wrong);
        return Q('fill_blank', { xp: 15, tokens: s0.tokens.map((x, i) => (i === at ? { t: '＿＿', p: '' } : x)), meaning: s0.meaning, options: o.map(opt), answer, sentence: s0.id });
      }
      const { s, at } = hit;
      const target = words.find((y) => y.hanzi.toLowerCase() === s.tokens[at].t.toLowerCase());
      const { o, answer } = mix(target, sample(words.filter((y) => y !== target), 3));
      return Q('fill_blank', { xp: 15, tokens: s.tokens.map((x, i) => (i === at ? { t: '＿＿', p: '' } : x)), meaning: s.meaning, options: o.map(opt), answer, sentence: s.id });
    };
    const truth = (s, list, ok) => {
      const alt = list.filter((x) => x !== s);
      return Q('listen_true_false', { audio: s.hanzi, sentence: s.id, statement: ok || !alt.length ? s.meaning : sample(alt, 1)[0].meaning, answer: ok });
    };
    const pairs = (ws) => Q('match_pairs', { xp: 15, pairs: ws.slice(0, 4).map((w0) => ({ word: w0.id, hanzi: w0.hanzi, pinyin: w0.pinyin, meaning: w0.meaning })) });
    const ids = (a) => a.map((x) => x.id);

    pack.grammar[`id-g${week}-0`] = { week, text: wk.grammar?.text ?? g('', ''), examples: (wk.grammar?.examples ?? []).map((e) => `id-s${week}d${e}`).filter((id) => pack.sentences[id]) };
    const mission = (id, t) => {
      if (!t) { problems.push(`${id}: missing mission`); return; }
      pack.missions[id] = { id, title: t.title, steps: t.steps.map((s) => (s.choose ? { choose: shuffle(s.choose) } : s)) };
      for (const s of t.steps) if (s.choose && s.choose.length !== 3) problems.push(`${id}: ${s.choose.length} choices`);
    };

    let shadowCarry = [];
    wk.days.forEach((day, di) => {
      const dw = W[di];
      const ds = S[di];
      const id = `id-w${week}d${di + 1}`;
      if (dw.length !== 4 || ds.length !== 3 || !day.talk) {
        problems.push(`${id}: ${dw.length} words, ${ds.length} sentences`);
        return;
      }
      const long = [...ds].sort((a, b) => b.tokens.length - a.tokens.length);
      const multi = dw.filter((x) => splitSyllables(x.hanzi).length >= 2);
      const spellPool = multi.length ? multi : dw;
      const quizzes = [
        ...dw.map(meaning),
        word(dw[0]),
        word(dw[2]),
        pairs(dw),
        spell(spellPool[0]),
        spell(spellPool[spellPool.length - 1]),
        order(long[0]),
        order(long[1]),
        blank(ds, dw),
        truth(ds[di % 3], ds, di % 2 === 0),
      ];
      const q = ids(quizzes);
      const missionId = `id-d${week}d${di + 1}`;
      mission(missionId, day.talk);
      const prev = di ? ids(W[di - 1]) : week > 1 ? [1, 2, 3, 4].map((k) => `id-w${week - 1}d5-${k}`) : [];
      const grammar = di === 0 ? [{ block: 'grammar', minutes: 5, cards: [0] }] : [];
      const blocks = (names) => [
        { block: 'review', minutes: 5, srsWords: prev },
        { block: names[0], minutes: 10, words: ids(dw), quizzes: q.slice(0, 6) },
        ...grammar,
        { block: 'listening', minutes: 10, quizzes: [q[6], q[7], q[8], q[12]] },
        { block: 'reading', minutes: 5, quizzes: [q[9], q[10]] },
        { block: names[1], minutes: 5, quizzes: [q[11]] },
        { block: 'dialogue', minutes: 10, mission: missionId, quizzes: [] },
        { block: 'shadowing', minutes: 5 },
      ];
      const examBlocks = blocks(['new_words', 'writing']);
      const convBlocks = blocks(['new_expressions', 'build']);
      if (examBlocks.reduce((a, b) => a + b.minutes, 0) > 120) problems.push(`${id}: exam minutes > 120`);
      if (convBlocks.reduce((a, b) => a + b.minutes, 0) > 120) problems.push(`${id}: conversation minutes > 120`);
      const shadowPool = [...new Set([...ids(ds), ...shadowCarry, ...ids(S.slice(Math.max(0, di - 1), di + 1).flat())])];
      const fixed = shadowPool.slice(0, SHADOW.maxPerDay);
      shadowCarry = shadowPool.slice(SHADOW.maxPerDay);
      pack.days.push({
        id,
        week,
        day: di + 1,
        theme: di === 0 ? wk.theme : day.title,
        title: day.title,
        newWords: ids(dw),
        sentences: ids(ds),
        quizzes,
        shadowing: { fixed, ...SHADOW },
        tracks: { exam: { blocks: examBlocks }, conversation: { blocks: convBlocks } },
      });
    });

    const p6 = sample(all, 6);
    if (p6.length < 4 || !sents.length) return;
    const longs = shuffle(sents.filter((s) => s.tokens.filter((x) => isWord(x.t)).length >= 4));
    const quizzes = [
      meaning(p6[0]),
      meaning(p6[1]),
      word(p6[2]),
      word(p6[3]),
      pairs(p6.slice(0, 4)),
      truth(sents[1] ?? sents[0], sents, true),
      truth(sents[4] ?? sents[0], sents, false),
      blank(sents, all, 2),
      order(longs[0] ?? sents[0]),
    ];
    mission(`id-m${week}`, wk.story);
    const weak = ids(sample(all, 5));
    const day6Title = g(`${wk.theme.ko} 정리 시험`, `${wk.theme.en} review test`);
    const day6Fixed = [...new Set([...shadowCarry, ...ids(S[4] ?? [])])].slice(0, SHADOW.maxPerDay);
    pack.days.push({
      id: `id-w${week}d6`,
      week,
      day: 6,
      theme: day6Title,
      title: day6Title,
      newWords: [],
      sentences: [],
      quizzes,
      shadowing: { fixed: day6Fixed, ...SHADOW },
      tracks: {
        exam: { blocks: [{ block: 'mini_mock', minutes: 20, quizzes: ids(quizzes) }, { block: 'weak_words', minutes: 5, srsWords: weak }] },
        conversation: {
          blocks: [
            { block: 'mini_mock', minutes: 15, quizzes: ids(quizzes) },
            { block: 'story_mission', minutes: 10, mission: `id-m${week}`, quizzes: [] },
            { block: 'review', minutes: 5, srsWords: weak },
          ],
        },
      },
    });
  });

  return pack;
}

/* ---------- 2. UKBI & OPI Exam Tracks (150 chapters × 6 lessons = 900 lessons each) ---------- */
const POS = {
  noun: '명사',
  verb: '동사',
  adjective: '형용사',
  adverb: '부사',
  pronoun: '대명사',
  number: '수사',
  preposition: '전치사',
  conjunction: '접속사',
  expression: '표현',
};
const ID_EXTRAS = ['di', 'ke', 'dari', 'dan', 'atau', 'yang', 'tidak', 'sudah', 'akan', 'juga'];

function buildExamTrack(fileList, prefix) {
  const lessons = [];
  const count = {};
  let u;

  for (const [k, ...c] of fileList.flatMap(read)) {
    const at = `${u?.id ?? prefix} ${k}`;
    if (k === '@') {
      need(c, 4, at);
      const lv = c[0];
      count[lv] = (count[lv] ?? 0) + 1;
      const slug = lv.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      u = {
        id: `${prefix}_${slug}_l${count[lv]}`,
        level: lv,
        label: `${lv} · ${count[lv]}`,
        title: g(c[1], c[2]),
        chapterTitle: c[3],
        words: [],
        listen: [],
        dialogue: [],
        lines: [],
        forms: [],
        exam: [],
      };
      lessons.push(u);
      continue;
    }
    if (!u) {
      problems.push(`${at}: line before @ header`);
      continue;
    }
    if (k === 'w') {
      if (c.length === 5) {
        need(c, 5, at);
        const pos = POS[c[4]] ? c[4] : 'expression';
        u.words.push({ t: c[0], r: c[1], m: g(c[2], c[3]), pos: g(POS[pos], pos) });
      } else {
        need(c, 4, at);
        const pos = POS[c[3]] ? c[3] : 'expression';
        u.words.push({ t: c[0], r: '', m: g(c[1], c[2]), pos: g(POS[pos], pos) });
      }
    } else if (k === 'L') {
      need(c, 3, at);
      const ts = tokenize(c[0]);
      u.lines.push({ text: c[0], ts, m: g(c[1], c[2]) });
      u.listen.push({ t: c[0], r: '', m: g(c[1], c[2]) });
    } else if (k === 'A' || k === 'B') {
      need(c, 3, at);
      u.dialogue.push({ who: k === 'A' ? 'staff' : 'you', t: c[0], r: '', m: g(c[1], c[2]), ts: tokenize(c[0]) });
    } else if (k === 'Q') {
      need(c, 2, at);
      u.q = g(c[0], c[1]);
    } else if (k === 'F') {
      need(c, 3, at);
      const tpl = [];
      const ans = [];
      for (const part of c[0].split(/(\[[^\]]+\])/)) {
        if (!part.trim()) continue;
        if (part[0] === '[') {
          ans.push(part.slice(1, -1).trim());
          tpl.push(null);
        } else tpl.push(part.trim());
      }
      if (ans.length !== 2) problems.push(`${at}: ${ans.length} blanks`);
      u.fill = { tpl, ans, distract: [c[1], c[2]] };
    } else if (k === 'N') {
      need(c, 3, at);
      u.forms.push({ t: c[0], m: g(c[1], c[2]) });
    } else if (k === 'E') {
      need(c, 8, at);
      const opts = c.slice(2, 6).map((t) => ({ t, r: '' }));
      if (new Set(opts.map((o) => o.t.toLowerCase())).size !== 4) problems.push(`${at}: duplicate exam options`);
      if (c[0] !== 'para' && !c[1].includes('＿＿') && !c[1].includes('___')) problems.push(`${at}: no blank`);
      u.exam.push({ kind: c[0], t: c[1].replace(/___+/g, '＿＿'), r: '', opts, m: g(c[6], c[7]) });
    } else problems.push(`${at}: unknown line`);
  }

  const seenTitle = new Set();
  for (const x of lessons) {
    const tk = `${x.level}:${x.title.ko}`;
    if (seenTitle.has(tk)) problems.push(`${x.id}: duplicate title "${x.title.ko}" in ${x.level}`);
    seenTitle.add(tk);
    if (x.words.length !== 6 || x.listen.length !== 4 || x.dialogue.length !== 4 || !x.q || !x.fill || x.exam.length < 2 || !x.forms.length) {
      problems.push(`${x.id}: incomplete (w:${x.words.length} L:${x.listen.length} D:${x.dialogue.length} E:${x.exam.length})`);
    }
    const buildable = x.lines
      .filter((l) => {
        const wc = l.ts.filter((t) => isWord(t.t)).length;
        return wc >= 3 && wc <= 10;
      })
      .sort((a, b) => a.ts.length - b.ts.length);
    const chosenBuilds = (buildable.length >= 2 ? buildable : x.lines).slice(0, 2);
    x.builds = chosenBuilds.map((l) => {
      const answer = l.text.trim().split(/\s+/);
      const extras = sample(
        ID_EXTRAS.filter((e) => !answer.some((a) => a.toLowerCase().replace(/[.,?!]/g, '') === e)),
        2,
      );
      return { prompt: l.m, answer, extras };
    });
    x.speaks = x.dialogue
      .filter((l) => l.who === 'you')
      .map((l) => ({ tokens: l.t.trim().split(/\s+/), r: '', m: l.m, sep: ' ' }));
    x.bubble = { t: x.dialogue[0]?.t ?? '', r: '', m: x.dialogue[0]?.m ?? g('', '') };
    x.notes = [{ h: g('핵심 문법 · 표현', 'Key grammar & patterns'), items: x.forms }];
    x.dialogue.forEach((l) => delete l.ts);
    delete x.lines;
    delete x.forms;
  }

  return { lessons };
}

/* ---------- 3. I-Drama (100 scenarios) ---------- */
function buildDrama() {
  const scenes = [];
  const grammar = {};
  let sc;
  let idN = 0;

  for (const [k, ...c] of DRAMA_FILES.flatMap(read)) {
    const at = `id drama ${sc?.id ?? ''} ${k}`;
    if (k === 'G') {
      need(c, 5, at);
      grammar[c[0]] = { title: g(c[1], c[2]), text: g(c[3], c[4]) };
    } else if (k === 'S') {
      need(c, 5, at);
      sc = {
        id: `id_d${++idN}`,
        title: c[0],
        sub: g(c[1], c[2]),
        cast: {
          A: { name: c[3].split('/')[0].trim(), look: c[3].split('/')[1]?.trim() || 'longHair' },
          B: { name: c[4].split('/')[0].trim(), look: c[4].split('/')[1]?.trim() || 'shortHair' },
        },
        lines: [],
        words: [],
        grammar: [],
        orders: [],
        story: [],
        situations: [],
      };
      scenes.push(sc);
    } else if (k === 'A' || k === 'B') {
      // A|sentence|ko|en|note_ko|note_en|gramKey(optional)
      if (c.length < 5) {
        problems.push(`${at}: expected >=5 fields`);
        continue;
      }
      const ts = tokenize(c[0]).map((t) => ({ t: t.t, p: '' }));
      const gKeys = c[5] ? c[5].split(',').map((x) => x.trim()).filter(Boolean) : [];
      const lineIdx = sc.lines.length;
      for (const gk of gKeys) sc.grammar.push({ key: gk, line: lineIdx });
      sc.lines.push({ who: k, tokens: ts, meaning: g(c[1], c[2]), note: g(c[3], c[4]), words: [], grammar: gKeys });
    } else if (k === 'W') {
      // W|expr|phonetic|ko|en|note_ko|note_en|token_in_dialogue
      need(c, 7, at);
      sc.words.push({ t: c[0], r: c[1], m: g(c[2], c[3]), note: g(c[4], c[5]), token: c[6] });
    } else if (k === 'O') {
      need(c, 3, at);
      sc.orders.push({ tokens: tokenize(c[0]).filter((t) => isWord(t.t)).map((t) => ({ t: t.t, p: '' })), meaning: g(c[1], c[2]) });
    } else if (k === 'Q') {
      need(c, 6, at);
      sc.story.push({
        q: g(c[0], c[1]),
        opts: [g(c[2], c[3]), ...c[4].split(';').map((x, idx) => g(x.trim(), (c[5].split(';')[idx] ?? x).trim()))],
      });
    } else if (k === 'SIT') {
      need(c, 3, at);
      sc.situations.push({ q: g(c[0], c[1]), answer: c[2] });
    } else problems.push(`${at}: unknown line`);
  }

  for (const s of scenes) {
    // Attach key words to matching lines
    for (const l of s.lines) {
      for (const w of s.words) {
        if (l.tokens.some((t) => t.t.toLowerCase() === w.token.toLowerCase())) {
          l.words.push({ t: w.t, r: w.r, m: w.m, key: true });
        }
      }
    }
    if (s.lines.length < 4 || s.words.length < 4 || s.orders.length < 2 || s.story.length < 1 || s.situations.length < 1) {
      problems.push(`${s.id}: incomplete drama scene`);
    }
  }

  return { scenes, grammar };
}

const idPack = buildWeeks();
const ukbiPack = buildExamTrack(UKBI_FILES, 'ukbi');
const opiPack = buildExamTrack(OPI_FILES, 'opi');
const dramaPack = buildDrama();

if (problems.length) {
  console.error(problems.slice(0, 60).join('\n'));
  console.error(`${problems.length} problems`);
  process.exit(1);
}

console.log(
  `${write('id.json', idPack)} · ${idPack.weeks.length} weeks, ${Object.keys(idPack.words).length} words, ${Object.keys(idPack.sentences).length} sentences, ${idPack.days.reduce((a, d) => a + d.quizzes.length, 0)} quizzes`,
);
console.log(
  `${write('ukbi.json', ukbiPack)} · ${ukbiPack.lessons.length} lessons, ${ukbiPack.lessons.reduce((a, l) => a + l.exam.length, 0)} exam questions`,
);
console.log(
  `${write('opi.json', opiPack)} · ${opiPack.lessons.length} lessons, ${opiPack.lessons.reduce((a, l) => a + l.exam.length, 0)} exam questions`,
);
console.log(`${write('drama_id.json', dramaPack)} · ${dramaPack.scenes.length} scenes`);
