// C-Drama and J-Drama conversations: original A/B dialogues (3 lines each) with the slang, idioms and grammar heard in dramas.
// The scenes are written in content/drama (node scripts/build-drama.js) and content/ja/drama.txt (node scripts/build-ja.js).
// Each scene ends with a 15-question quiz; 4 or more wrong keeps the next scene closed.
import type { G, TL } from './content';
import type { Pack, Quiz, Tok } from './daily';
import type { Voice } from './googleTts';
import zhDrama from './packs/drama.json';
import jaDrama from './packs/drama_ja.json';

export const DRAMA_SIZE = 15;
export const DRAMA_MAX_WRONG = 3;

/** Drawn faces (src/components/Person.tsx). Each has its own voice, so a woman always sounds like a woman and a man like a man. */
export type Look = 'longHair' | 'bob' | 'ponytail' | 'mom' | 'shortHair' | 'glasses' | 'boss' | 'dad';
/** Readings of the names in the scenes. */
export const NAME_READING: Record<string, string> = {
  小雨: 'Xiǎoyǔ', 佳佳: 'Jiājia', 思思: 'Sīsi', 阿明: 'Ā Míng', 子轩: 'Zǐxuān', 王总: 'Wáng zǒng', 妈妈: 'māma', 爸爸: 'bàba',
  ゆい: 'Yui', みさき: 'Misaki', さくら: 'Sakura', けんと: 'Kento', はると: 'Haruto', お母さん: 'おかあさん okāsan', お父さん: 'おとうさん otōsan', 部長: 'ぶちょう buchō',
};
export const LOOK_VOICE: Record<Look, Voice> = { longHair: 'f1', bob: 'f2', ponytail: 'f3', mom: 'f4', shortHair: 'm1', glasses: 'm2', boss: 'm3', dad: 'm3' };

/** `note`, `words` and `grammar` are what the 뜻풀이 button in a bubble opens; `key` marks the scene's own expressions. */
export type DramaLine = { who: 'A' | 'B'; tokens: Tok[]; meaning: G; note: G; words: { t: string; r: string; m: G; key?: boolean }[]; grammar: string[] };
/** `token` is the word as it stands in the dialogue (放鸽子 → 鸽子). */
export type DramaWord = { t: string; r: string; m: G; note: G; token: string };
export type DramaScene = {
  id: string; title: string; reading?: string; sub: G; cast: Record<'A' | 'B', { name: string; look: Look }>;
  lines: DramaLine[]; words: DramaWord[]; grammar: { key: string; line: number }[];
  orders: { tokens: Tok[]; meaning: G }[];
  /** The first option is the right one; the app shuffles. */
  story: { q: G; opts: G[] }[];
  situations: { q: G; answer: string }[];
};

export type DramaTL = 'zh' | 'ja';
type DramaSet = { name: string; tts: string; scenes: DramaScene[]; grammar: Record<string, { title: G; text: G }> };
export const DRAMA: Record<DramaTL, DramaSet> = {
  zh: { name: 'C-Drama', tts: 'zh-CN', ...(zhDrama as unknown as Pick<DramaSet, 'scenes' | 'grammar'>) },
  ja: { name: 'J-Drama', tts: 'ja-JP', ...(jaDrama as unknown as Pick<DramaSet, 'scenes' | 'grammar'>) },
};
export const hasDrama = (tl: TL | null | undefined): tl is DramaTL => tl === 'zh' || tl === 'ja';
/** Scene ids differ between the languages (d1 …, j1 …), so an id is enough to know which drama it belongs to. */
export const dramaTlOf = (id: string): DramaTL => (DRAMA.ja.scenes.some((x) => x.id === id) ? 'ja' : 'zh');
export const hanziOf = (tokens: Tok[]) => tokens.map((t) => t.t).join('');

const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const py = (tokens: Tok[]) => tokens.map((t) => t.p).filter(Boolean).join(' ');

/** One quiz of 15 mixed questions, different on every try, plus the small content pack the quiz screens read words and sentences from. */
export function dramaQuiz(sc: DramaScene): { pack: Pack; quizzes: Quiz[] } {
  const words: Pack['words'] = {}, sentences: Pack['sentences'] = {};
  sc.words.forEach((w, i) => { words[`w${i}`] = { id: `w${i}`, hanzi: w.t, pinyin: w.r, meaning: w.m, pos: '', image: '', week: 0, day: 0 }; });
  const sent = (id: string, tokens: Tok[], meaning: G) => { sentences[id] = { id, tokens, hanzi: hanziOf(tokens), pinyin: py(tokens), meaning, week: 0, day: 0 }; };
  sc.lines.forEach((l, i) => sent(`l${i}`, l.tokens, l.meaning));
  sc.orders.forEach((o, i) => sent(`o${i}`, o.tokens, o.meaning));
  /** Right option + three others, shuffled. */
  const mixed = <T,>(right: T, wrong: T[]) => { const options = shuffle([right, ...wrong]); return { options, answer: options.indexOf(right) }; };
  const ws = shuffle(sc.words.map((w, i) => ({ id: `w${i}`, w })));
  const others = (id: string) => shuffle(ws.filter((x) => x.id !== id)).slice(0, 3);
  const opt = (x: (typeof ws)[number]) => ({ word: x.id, hanzi: x.w.t, pinyin: x.w.r, meaning: x.w.m });
  /** Where a scene word stands in the dialogue. */
  const place = (w: DramaWord) => { const line = sc.lines.findIndex((l) => l.tokens.some((t) => t.t === w.token)); return { line, at: sc.lines[line].tokens.findIndex((t) => t.t === w.token) }; };
  const inLine = (w: DramaWord) => { const p = place(w), t = sc.lines[p.line].tokens[p.at]; return { hanzi: t.t, pinyin: t.p }; };
  const hanzi = (t: string): G => ({ ko: t, en: t });
  const list: Quiz[] = [
    ...ws.slice(0, 3).map((x): Quiz => ({ id: `m${x.id}`, type: 'choose_meaning', xp: 0, prompt: { word: x.id }, audio: x.w.t, ...mixed(opt(x), others(x.id).map(opt)) })),
    ...ws.slice(3, 5).map((x): Quiz => ({ id: `h${x.id}`, type: 'choose_word', xp: 0, prompt: { meaning: x.w.m }, ...mixed(opt(x), others(x.id).map(opt)) })),
    ...shuffle(ws).slice(0, 3).map((x): Quiz => {
      const { line, at } = place(x.w), l = sc.lines[line];
      return { id: `f${x.id}`, type: 'fill_blank', xp: 0, sentence: `l${line}`, meaning: l.meaning, tokens: l.tokens.map((t, i) => (i === at ? { t: '＿＿', p: '' } : t)), ...mixed(inLine(x.w), others(x.id).map((o) => inLine(o.w))) };
    }),
    ...shuffle(sc.orders.map((o, i) => ({ o, i }))).slice(0, 2).map(({ o, i }): Quiz => ({ id: `o${i}`, type: 'order_sentence', xp: 0, sentence: `o${i}`, prompt: { meaning: o.meaning }, blocks: o.tokens, answer: o.tokens.map((t) => t.t) })),
    ...shuffle(sc.lines.map((l, i) => ({ l, i }))).slice(0, 2).map(({ l, i }): Quiz => {
      const right = Math.random() < 0.5; // a false statement is what another line of the dialogue says
      const said = right ? l : shuffle(sc.lines.filter((x) => x !== l))[0];
      return { id: `t${i}`, type: 'listen_true_false', xp: 0, sentence: `l${i}`, audio: hanziOf(l.tokens), voice: LOOK_VOICE[sc.cast[l.who].look], statement: said.meaning, answer: right };
    }),
    { id: 'pairs', type: 'match_pairs', xp: 0, pairs: shuffle(ws).slice(0, 4).map((x) => ({ word: x.id, hanzi: x.w.t, pinyin: x.w.r, meaning: x.w.m })) },
    ...shuffle(sc.story).slice(0, 1).map((x): Quiz => ({ id: 'story', type: 'pick', xp: 0, q: x.q, ...mixed(x.opts[0], x.opts.slice(1)) })),
    ...shuffle(sc.situations).slice(0, 1).map((x): Quiz => ({ id: 'situation', type: 'pick', xp: 0, q: x.q, ...mixed(hanzi(x.answer), shuffle(sc.words.filter((w) => w.t !== x.answer)).slice(0, 3).map((w) => hanzi(w.t))) })),
  ];
  return { pack: { lang: dramaTlOf(sc.id), weeks: [], words, sentences, grammar: {}, missions: {}, days: [], syl: {} }, quizzes: shuffle(list) };
}

/** Scenes open in order: the first one, then each scene whose previous one is passed. `all` (admins) opens every scene. */
export const dramaOpen = (tl: DramaTL, i: number, passed: string[], all = false) => all || i === 0 || passed.includes(DRAMA[tl].scenes[i - 1].id);
