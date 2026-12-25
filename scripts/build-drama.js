// Builds src/packs/drama.json from content/drama: scenes (01–05.txt), words.txt and grammar.txt.
// Run: node scripts/build-drama.js   Stops with a list of problems when a scene is not usable.
//
// Scene format, one item per line, fields separated by "|":
//   @|title|sub ko|sub en|name:look|name:look      then six lines, A and B in turn:
//   A|words separated by spaces|ko|en|explanation ko|explanation en|grammar keys     ("还/huán" gives a pinyin by hand)
//   W|word or word@token of the dialogue|ko|en|note ko|note en
//   S|question ko|question en|right ko;right en|wrong ko;wrong en ×3     (about the story)
//   U|situation ko|situation en|answer (one of the scene's words)
//   O|dialogue lines (from 0) used for "put in order"     R|words|ko|en   an extra sentence for it
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, 'content/drama', f), 'utf8').replace(/\r\n/g, '\n').split('\n').filter((l) => l.trim() && !l.startsWith('#'));
const problems = [];
const LOOKS = { longHair: 'f1', bob: 'f2', ponytail: 'f3', mom: 'f4', shortHair: 'm1', glasses: 'm2', boss: 'm3', dad: 'm3' };
/** Too basic to list again under every line. */
const BASIC = new Set('我 你 他 她 您 我们 你们 他们 她们 的 了 吗 呢 吧 啊 嘛 哦 不 是 不是 也 很 有 没有 在 这 那 个 一个 好 都 就 又 还 人 去 来 说 看 想 要 会 能 可以 什么 谁 哪 哪儿 句 着 得 起 和 给 跟 对 没 大 小 多 少 太 一 两 过 从 生 唉 哈哈 哎呀'.split(' '));

const dict = new Map();
const pack = JSON.parse(fs.readFileSync(path.join(root, 'src/packs/zh.json'), 'utf8'));
for (const s of Object.values(pack.sentences)) for (const t of s.tokens) if (t.p && !dict.has(t.t)) dict.set(t.t, { r: t.p });
for (const w of Object.values(pack.words)) if (!dict.get(w.hanzi)?.m) dict.set(w.hanzi, { r: w.pinyin, m: w.meaning });
for (const l of read('words.txt')) { const [t, r, ko, en] = l.split('|'); dict.set(t, { r, m: ko ? { ko, en } : undefined }); }
const grammar = new Map(read('grammar.txt').map((l) => { const c = l.split('|'); if (c.length !== 5) problems.push(`grammar ${c[0]}: ${c.length} fields`); return [c[0], { title: { ko: c[1], en: c[2] }, text: { ko: c[3], en: c[4] } }]; }));

const isWord = (t) => /[\p{Script=Han}a-z]/iu.test(t);
const tokens = (s, at) => s.trim().split(/\s+/).map((x) => {
  const [t, hand] = x.split('/');
  if (!isWord(t)) return { t, p: '' };
  if (!hand && !dict.has(t)) problems.push(`${at}: no pinyin for ${t}`);
  return { t, p: hand ?? dict.get(t)?.r ?? '' };
});

const scenes = [];
let sc;
for (const l of ['01.txt', '02.txt', '03.txt', '04.txt', '05.txt'].flatMap(read)) {
  const [k, ...c] = l.split('|');
  const at = `scene ${scenes.length} ${sc?.title ?? ''} ${k}`;
  const want = { '@': 5, A: 6, B: 6, W: 5, S: 6, U: 3, O: 1, R: 3 }[k];
  if (c.length !== want || c.some((x) => !x.trim())) problems.push(`${at}: ${c.length} fields, ${want} expected: ${l.slice(0, 50)}`);
  if (k === '@') {
    const cast = c.slice(3).map((x) => { const [name, look] = x.split(':'); if (!LOOKS[look]) problems.push(`${c[0]}: look ${look}`); return { name, look }; });
    if (LOOKS[cast[0].look] === LOOKS[cast[1].look]) problems.push(`${c[0]}: both speakers have the same voice`);
    sc = { id: `d${scenes.length + 1}`, title: c[0], sub: { ko: c[1], en: c[2] }, cast: { A: cast[0], B: cast[1] }, lines: [], words: [], grammar: [], orders: [], story: [], situations: [] };
    scenes.push(sc);
  } else if (k === 'A' || k === 'B') {
    if (k !== 'AB'[sc.lines.length % 2]) problems.push(`${at}: speakers must take turns`);
    const keys = c[5].split(',');
    for (const g of keys) if (!grammar.has(g)) problems.push(`${at}: no grammar ${g}`);
    sc.lines.push({ who: k, tokens: tokens(c[0], at), meaning: { ko: c[1], en: c[2] }, note: { ko: c[3], en: c[4] }, grammar: keys });
  } else if (k === 'W') {
    const [t, token = t] = c[0].split('@');
    if (!dict.has(t) && t !== token) dict.set(t, { r: { 放鸽子: 'fàng gēzi', 生气: 'shēngqì', 乱点鸳鸯谱: 'luàn diǎn yuānyāngpǔ', 拍马屁: 'pāi mǎpì', 惹麻烦: 'rě máfan' }[t] });
    const r = dict.get(t)?.r;
    if (!r) problems.push(`${at}: no pinyin for ${t}`);
    if (!sc.lines.some((x) => x.tokens.some((y) => y.t === token))) problems.push(`${at}: ${token} is not a word of the dialogue`);
    sc.words.push({ t, r, m: { ko: c[1], en: c[2] }, note: { ko: c[3], en: c[4] }, token });
  } else if (k === 'S') sc.story.push({ q: { ko: c[0], en: c[1] }, opts: c.slice(2).map((x) => { const [ko, en] = x.split(';'); if (!en) problems.push(`${at}: option ${x}`); return { ko, en }; }) });
  else if (k === 'U') { if (!sc.words.some((w) => w.t === c[2])) problems.push(`${at}: ${c[2]} is not one of the words`); sc.situations.push({ q: { ko: c[0], en: c[1] }, answer: c[2] }); }
  else if (k === 'O' || k === 'R') {
    const add = (toks, meaning, where) => {
      const end = toks.filter((t, i) => isWord(t.t) || i < toks.length - 1);
      if (end.some((t) => !isWord(t.t))) problems.push(`${where}: has punctuation inside`);
      if (end.length < 3 || end.length > 10) problems.push(`${where}: ${end.length} words`);
      sc.orders.push({ tokens: end, meaning });
    };
    if (k === 'R') add(tokens(c[0], at), { ko: c[1], en: c[2] }, at);
    else for (const i of c[0].split(',')) { const x = sc.lines[+i]; if (x) add(x.tokens, x.meaning, `${at} line ${i}`); else problems.push(`${at}: line ${i}`); }
  } else problems.push(`${at}: unknown ${k}`);
}

for (const s of scenes) {
  const at = `${s.id} ${s.title}`;
  if (s.lines.length !== 6) problems.push(`${at}: ${s.lines.length} lines`);
  if (s.words.length < 5) problems.push(`${at}: ${s.words.length} words`);
  if (new Set(s.words.map((w) => w.m.ko)).size !== s.words.length) problems.push(`${at}: two words with one meaning`);
  if (s.orders.length < 2) problems.push(`${at}: only ${s.orders.length} sentences to put in order`);
  if (!s.story.length || !s.situations.length) problems.push(`${at}: story or situation missing`);
  const own = new Map(s.words.map((w) => [w.token, w]));
  for (const l of s.lines) {
    const seen = new Set();
    l.words = l.tokens.flatMap((t) => {
      if (!t.p || seen.has(t.t)) return [];
      seen.add(t.t);
      const w = own.get(t.t);
      if (w) return [{ t: w.t, r: w.r, m: w.m, key: true }];
      const m = dict.get(t.t)?.m;
      return m && !BASIC.has(t.t) ? [{ t: t.t, r: t.p, m }] : [];
    });
  }
  // the two grammar points shown with the key expressions: the first ones that are real patterns
  const picked = new Map();
  for (const l of s.lines) for (const g of l.grammar) if (!['proverb', 'xx', 'guwen', 'ba', 'ma', 'hen', 'de'].includes(g) && !picked.has(g)) picked.set(g, l);
  s.grammar = [...picked].slice(0, 2).map(([key, l]) => ({ key, line: s.lines.indexOf(l) }));
}
if (new Set(scenes.map((s) => s.title)).size !== scenes.length) problems.push('two scenes share a title');
if (problems.length) { console.error(problems.join('\n')); console.error(`${problems.length} problems in ${scenes.length} scenes`); process.exit(1); }
const used = new Set(scenes.flatMap((s) => s.lines.flatMap((l) => l.grammar)));
const out = path.join(root, 'src/packs/drama.json');
fs.writeFileSync(out, JSON.stringify({ grammar: Object.fromEntries([...grammar].filter(([k]) => used.has(k))), scenes }));
console.log(`${scenes.length} scenes, ${scenes.reduce((n, s) => n + s.words.length, 0)} key words, ${used.size} grammar points, ${Math.round(fs.statSync(out).size / 1024)} KB`);
