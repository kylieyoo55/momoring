// The 104-week course: content packs built from the curriculum JSON (content/build_packs.mjs),
// helpers for the learning path, and placement items generated from the same content.
import { G, TL } from './content';
import zhPack from './packs/zh.json';

export type Tok = { t: string; p: string };
export type PWord = { id: string; hanzi: string; pinyin: string; meaning: G; pos: string; image: string; week: number; day: number };
export type PSentence = { id: string; tokens: Tok[]; hanzi: string; pinyin: string; meaning: G; week: number; day: number };
export type PGrammar = { week: number; text: G; examples: string[] };
export type MissionLine = { speaker: string; tokens: Tok[]; hanzi: string; pinyin: string; meaning: G };
export type MissionChoice = { choose: (Omit<MissionLine, 'speaker'> & { correct: boolean })[] };
export type PMission = { id: string; title: G; steps: (MissionLine | MissionChoice)[] };
export type Quiz = { id: string; type: string; xp: number; answer?: unknown; [k: string]: unknown };
export type Block = { block: string; minutes: number; quizzes?: string[]; words?: string[]; sentences?: string[]; cards?: number[]; mission?: string | null; maxSentences?: number; srsWords?: string[] };
export type PDay = {
  id: string; week: number; day: number; theme: G; title?: G | null; newWords: string[]; sentences: string[]; quizzes: Quiz[];
  shadowing: { fixed: string[]; redoSlots: number; maxPerDay: number };
  tracks: { exam: { blocks: Block[] }; conversation: { blocks: Block[] } };
};
export type Pack = {
  lang: TL; weeks: number[]; words: Record<string, PWord>; sentences: Record<string, PSentence>;
  grammar: Record<string, PGrammar>; missions: Record<string, PMission>; days: PDay[]; syl: Record<string, string>;
};

export const PACKS: Partial<Record<TL, Pack>> = { zh: zhPack as unknown as Pack };
export const TOTAL_WEEKS = 104;
/** Week each band starts at (index = band, 0 = from scratch). Same as placement START_WEEK. */
export const BAND_WEEKS = [1, 14, 27, 44, 66, 92];

export const packOf = (tl: TL | null) => (tl ? PACKS[tl] : undefined);
export const daysOfWeek = (p: Pack, week: number) => p.days.filter((d) => d.week === week).sort((a, b) => a.day - b.day);
export const weekTheme = (p: Pack, week: number): G | null => daysOfWeek(p, week)[0]?.theme ?? null;
export const bandOfWeek = (week: number) => { let b = 0; BAND_WEEKS.forEach((w, i) => { if (week >= w) b = i; }); return b; };

/** Where the learner is: weeks before `openThrough` are free to open; after it, days unlock in order. */
export function courseState(p: Pack, done: string[], startWeek: number, skipTo: number) {
  const openThrough = Math.max(startWeek, skipTo);
  const doneSet = new Set(done);
  const ordered = [...p.days].sort((a, b) => a.week - b.week || a.day - b.day);
  const next = ordered.find((d) => d.week >= openThrough && !doneSet.has(d.id)) ?? null;
  const isOpen = (d: PDay) => d.week < openThrough || doneSet.has(d.id) || d.id === next?.id;
  return { openThrough, next, isOpen, doneSet };
}

/* ---------- placement items made from the course content ---------- */
export type AutoItem = { t: string; r: string; opts: G[]; listen?: boolean };
/** The two learning tracks. Each has its own placement, progress and skip tests. */
export type CourseTrack = 'exam' | 'speak';

const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const same = (a: G, b: G) => a.ko === b.ko || a.en === b.en;

/** Items for placement band `band` (1-5): content from weeks [BAND_WEEKS[band-1], BAND_WEEKS[band]). */
export function autoItems(tl: TL, band: number, track: CourseTrack = 'exam'): AutoItem[] {
  if (band < 1 || band > 5) return [];
  return itemsForWeeks(tl, BAND_WEEKS[band - 1], BAND_WEEKS[band] ?? TOTAL_WEEKS + 1, track);
}

/** "What does it mean?" items of weeks [lo, hi). Exam: words and sentences. Conversation: sentences only. */
export function itemsForWeeks(tl: TL, lo: number, hi: number, track: CourseTrack = 'exam'): AutoItem[] {
  const p = PACKS[tl];
  if (!p) return [];
  const inBand = (w: number) => w >= lo && w < hi;
  const sents = Object.values(p.sentences).filter((s) => inBand(s.week) && s.tokens.filter((t) => t.p).length >= 3);
  const words = track === 'exam' ? Object.values(p.words).filter((w) => inBand(w.week)) : [];
  const out: AutoItem[] = [];
  const pick = (pool: G[], ans: G) => {
    const others = shuffle(pool.filter((g) => !same(g, ans)));
    const uniq: G[] = [];
    for (const g of others) if (!uniq.some((u) => same(u, g))) uniq.push(g);
    return uniq.length >= 3 ? [ans, ...uniq.slice(0, 3)] : null;
  };
  sents.forEach((s, i) => {
    const opts = pick(sents.map((x) => x.meaning), s.meaning);
    if (opts) out.push({ t: s.hanzi, r: s.pinyin, opts, listen: i % 2 === 0 });
  });
  words.forEach((w) => {
    const samePos = words.filter((x) => x.pos === w.pos).map((x) => x.meaning);
    const opts = pick(samePos.length >= 4 ? samePos : words.map((x) => x.meaning), w.meaning);
    if (opts) out.push({ t: w.hanzi, r: w.pinyin, opts });
  });
  return out;
}

/** Chapter number of a study day: its place in the course (1, 2, 3 …), and its title in the learner's language. */
export function chapterOf(p: Pack, id: string): number {
  const ordered = [...p.days].sort((a, b) => a.week - b.week || a.day - b.day);
  return ordered.findIndex((x) => x.id === id) + 1;
}
export function dayTitle(d: PDay, nl: 'ko' | 'en'): string {
  return d.title?.[nl] ?? d.theme[nl];
}
