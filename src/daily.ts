// The 104-week course: content packs built from the curriculum JSON (content/build_packs.mjs),
// helpers for the learning path, and placement items generated from the same content.
import { ExamQ, G, TL, Unit } from './content';
import enPack from './packs/en.json';
import idPack from './packs/id.json';
import jaPack from './packs/ja.json';
import trPack from './packs/tr.json';
import zhPack from './packs/zh.json';
import { EN_TOEIC_LR, EN_TOEIC_SW, LR_LEVELS, SW_LEVELS, lrStartIndex, swStartIndex } from './courses/en';
import { ID_OPI, OPI_LEVELS, opiStartIndex } from './courses/id-opi';
import { ID_UKBI, UKBI_LEVELS, ukbiStartIndex } from './courses/id-ukbi';
import { FLEX_LEVELS, TR_FLEX, TR_TYS, TYS_LEVELS, flexStartIndex, tysStartIndex } from './courses/tr';
import { JA_JLPT, JLPT_LEVELS, jlptStartIndex } from './courses/ja';
import { ZH_EXAM, examStartIndex, zhBandRange, zhExamLevels } from './courses/zh';

export type Tok = { t: string; p: string };
export type PWord = { id: string; hanzi: string; pinyin: string; meaning: G; pos: string; image: string; week: number; day: number };
export type PSentence = { id: string; tokens: Tok[]; hanzi: string; pinyin: string; meaning: G; week: number; day: number };
export type PGrammar = { week: number; kind?: string; text: G; examples: string[] };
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
  lang: TL; hskVersion?: string; weeks: number[]; words: Record<string, PWord>; sentences: Record<string, PSentence>;
  grammar: Record<string, PGrammar>; missions: Record<string, PMission>; days: PDay[]; syl: Record<string, string>;
};

/** Japanese is read from its kana; Indonesian tokens join with spaces; Chinese is read as written. */
export const tokSpeech = (lang: TL, tokens: Tok[]) => {
  if (lang === 'ja') return tokens.map((t) => { const k = t.p.split(' ')[0]; return /^[\u3040-\u30ff]+$/.test(k) ? k : t.t; }).join('');
  if (lang === 'id' || lang === 'en' || lang === 'tr') return tokens.map((t) => t.t).join(' ').replace(/ ([.,?!])/g, '$1');
  return tokens.map((t) => t.t).join('');
};
export const wordSpeech = (lang: TL, hanzi = '', pinyin = '') => { if (lang !== 'ja') return hanzi; const k = pinyin.split(' ')[0]; return /^[\u3040-\u30ff]+$/.test(k) ? k : hanzi; };

export const PACKS: Partial<Record<TL, Pack>> = { zh: zhPack as unknown as Pack, ja: jaPack as unknown as Pack, id: idPack as unknown as Pack, tr: trPack as unknown as Pack, en: enPack as unknown as Pack };
export const TOTAL_WEEKS = 104;
/** Total chapters per language (Chinese: 104, Japanese, Indonesian, Turkish & English: 150). */
export const totalWeeksOf = (tl?: TL | null) => (tl === 'ja' || tl === 'id' || tl === 'tr' || tl === 'en' ? 150 : TOTAL_WEEKS);
/** Week each CEFR level (0=Pre-A1 .. 6=C2) starts at: 7 levels across 104 ZH chapters & 150 JA/ID/TR/EN chapters. */
export const BAND_WEEKS = [1, 11, 25, 41, 57, 73, 89];
export const bandWeeksOf = (tl?: TL | null) => (tl === 'ja' || tl === 'id' || tl === 'tr' || tl === 'en' ? [1, 16, 36, 56, 81, 106, 129] : BAND_WEEKS);

export const packOf = (tl: TL | null) => (tl ? PACKS[tl] : undefined);
export const daysOfWeek = (p: Pack, week: number) => p.days.filter((d) => d.week === week).sort((a, b) => a.day - b.day);
export const weekTheme = (p: Pack, week: number): G | null => daysOfWeek(p, week)[0]?.theme ?? null;
export const bandOfWeek = (week: number, tl?: TL | null) => { let b = 0; bandWeeksOf(tl).forEach((w, i) => { if (week >= w) b = i; }); return b; };

/** Where the learner is: weeks before `openThrough` are free to open; after it, days unlock in order. */
/**
 * Unit Checkpoint (Boss Battle):
 * Removed the old forced test every 3 chapters that broke learning flow.
 * Now places a light Unit Checkpoint Boss every 5–6 chapters (optional boss battle),
 * while full real exams live strictly in the dedicated Mock Test (Tryout) tab.
 */
export type Checkpoint = { id: string; kind: 'mini' | 'band'; band: number; lo: number; hi: number; size: number; maxWrong: number; title?: G };
const checkpointCache: Partial<Record<TL, Checkpoint[]>> = {};
export function checkpointsFor(tl?: TL | null): Checkpoint[] {
  const key: TL = tl === 'ja' ? 'ja' : tl === 'id' ? 'id' : tl === 'tr' ? 'tr' : tl === 'en' ? 'en' : 'zh';
  return (checkpointCache[key] ??= bandWeeksOf(key).flatMap((lo, band) => {
    const bw = bandWeeksOf(key);
    const hi = (bw[band + 1] ?? totalWeeksOf(key) + 1) - 1;
    const out: Checkpoint[] = [];
    // Light Unit Checkpoint Boss every 5–6 chapters (never every 3 chapters)
    for (let s = lo; s + 5 < hi; s += 6) {
      out.push({
        id: `boss-${s + 5}`,
        kind: 'mini',
        band,
        lo: s,
        hi: s + 5,
        size: 12,
        maxWrong: 3,
        title: { ko: `유닛 체크포인트 보스전 · 챕터 ${s}–${s + 5}`, en: `Unit Checkpoint Boss · Ch ${s}–${s + 5}` },
      });
    }
    out.push({ id: `band-${band}`, kind: 'band', band, lo, hi, size: 25, maxWrong: 6 });
    return out;
  }));
}
export const CHECKPOINTS: Checkpoint[] = checkpointsFor('zh');
export const checkpointById = (id: string, tl?: TL | null) =>
  (tl ? checkpointsFor(tl) : [...checkpointsFor('zh'), ...checkpointsFor('ja'), ...checkpointsFor('id'), ...checkpointsFor('tr'), ...checkpointsFor('en')]).find((c) => c.id === id) ??
  [...examMap('zh'), ...examMap('ja'), ...examMap('id', 'UKBI'), ...examMap('id', 'OPI'), ...examMap('tr', 'FLEX'), ...examMap('tr', 'TYS'), ...examMap('en', 'TOEIC L&R'), ...examMap('en', 'TOEIC S&W')].flatMap((l) => l.tests).find((c) => c.id === id);

/** Languages whose exam goal follows its own lesson track (HSK, JLPT, UKBI, OPI, FLEX, TYS, TOEIC L&R, TOEIC S&W). */
export type ExamTL = 'zh' | 'ja' | 'id' | 'tr' | 'en';
export type ExamKey = 'zh' | 'ja' | 'id_ukbi' | 'id_opi' | 'tr_flex' | 'tr_tys' | 'en_lr' | 'en_sw';
export const hasExamMap = (tl: TL | null | undefined): tl is ExamTL => tl === 'zh' || tl === 'ja' || tl === 'id' || tl === 'tr' || tl === 'en';
export const examKeyOf = (tl: ExamTL, exam?: string | null): ExamKey => {
  if (tl === 'id') return exam === 'OPI' ? 'id_opi' : 'id_ukbi';
  if (tl === 'tr') return exam === 'TYS' ? 'tr_tys' : 'tr_flex';
  if (tl === 'en') return exam === 'TOEIC S&W' ? 'en_sw' : 'en_lr';
  return tl;
};
export type ExamTrackSpec = { ck: string; name: string; prefix: string; units: Unit[]; levels: () => { label: string; from: number; to: number }[]; start: (band: number) => number };
/** ck: progress key of the course; prefix: start of its test ids; start: first lesson for a placement band. */
export const EXAM_TRACK: Record<ExamKey, ExamTrackSpec> = {
  zh: { ck: 'zh.exam', name: 'HSK', prefix: 'hsk', units: ZH_EXAM, levels: zhExamLevels, start: examStartIndex },
  ja: { ck: 'ja.jlpt', name: 'JLPT', prefix: 'jlpt', units: JA_JLPT, levels: () => JLPT_LEVELS, start: jlptStartIndex },
  id_ukbi: { ck: 'id.ukbi', name: 'UKBI', prefix: 'ukbi', units: ID_UKBI, levels: () => UKBI_LEVELS, start: ukbiStartIndex },
  id_opi: { ck: 'id.opi', name: 'OPI', prefix: 'opi', units: ID_OPI, levels: () => OPI_LEVELS, start: opiStartIndex },
  tr_flex: { ck: 'tr.flex', name: 'FLEX', prefix: 'flex', units: TR_FLEX, levels: () => FLEX_LEVELS, start: flexStartIndex },
  tr_tys: { ck: 'tr.tys', name: 'TYS', prefix: 'tys', units: TR_TYS, levels: () => TYS_LEVELS, start: tysStartIndex },
  en_lr: { ck: 'en.toeic_lr', name: 'TOEIC L&R', prefix: 'lr', units: EN_TOEIC_LR, levels: () => LR_LEVELS, start: lrStartIndex },
  en_sw: { ck: 'en.toeic_sw', name: 'TOEIC S&W', prefix: 'sw', units: EN_TOEIC_SW, levels: () => SW_LEVELS, start: swStartIndex },
};
export const examTrackOf = (tl: ExamTL, exam?: string | null): ExamTrackSpec => EXAM_TRACK[examKeyOf(tl, exam)];

/**
 * The exam map (HSK, JLPT, UKBI, OPI), laid out like the daily course: each level is cut into chapters of six lessons,
 * a 20-question review test follows every three chapters, and a 40-question level test closes the level.
 * Test lo/hi are lesson indexes of the exam track (inclusive), not weeks.
 */
export const HSK_CH = 6;
export type HskChapter = { n: number; from: number; to: number }; // to is exclusive
export type HskLevel = { label: string; from: number; to: number; chapters: HskChapter[]; tests: Checkpoint[] };
const examCache: Partial<Record<ExamKey, HskLevel[]>> = {};
export function examMap(tl: ExamTL, exam?: string | null): HskLevel[] {
  const ek = examKeyOf(tl, exam);
  const { prefix, levels, units } = EXAM_TRACK[ek];
  return (examCache[ek] ??= levels().map((lv, li) => {
    const chapters: HskChapter[] = [];
    for (let a = lv.from, n = 1; a <= lv.to; a += HSK_CH, n++) chapters.push({ n, from: a, to: Math.min(a + HSK_CH, lv.to + 1) });
    const en = lv.label.replace('급', '');
    const tests: Checkpoint[] = [];
    // Light Unit Checkpoint Boss every 5-6 chapters instead of forced 3-chapter exams
    for (let k = 0; k + 5 < chapters.length - 1; k += 6) {
      const lo = chapters[k].from, hi = chapters[k + 5].to - 1;
      const firstKo = units[lo]?.title.ko ?? lv.label;
      const firstEn = units[lo]?.title.en ?? en;
      tests.push({ id: `${prefix}-boss-${lo}`, kind: 'mini', band: li, lo, hi, size: 12, maxWrong: 3, title: { ko: `유닛 체크포인트 보스전 · ${firstKo}`, en: `Unit Boss Checkpoint · ${firstEn}` } });
    }
    tests.push({ id: `${prefix}-band-${li}`, kind: 'band', band: li, lo: lv.from, hi: lv.to, size: 25, maxWrong: 6, title: { ko: `${lv.label} 유닛 보스 완료전`, en: `${en} Unit Boss Finale` } });
    return { label: lv.label, from: lv.from, to: lv.to, chapters, tests };
  }));
}

/** `all` (admins) opens every day and test; what comes next still follows the learner's own progress. */
export function courseState(p: Pack, done: string[], startWeek: number, skipTo: number, passed: string[] = [], all = false) {
  // placement can point past the content that exists (e.g. level 4 starts at week 66); start at the last chapter that has lessons
  const lastWeek = p.weeks.length ? Math.max(...p.weeks) : 1;
  const openThrough = Math.min(Math.max(startWeek, skipTo), lastWeek);
  const doneSet = new Set(done);
  const ordered = [...p.days].sort((a, b) => a.week - b.week || a.day - b.day);
  // content ends at the last pack week; if the start week is past it (e.g. band 4 starts at week 66), continue from the earliest unfinished day
  let lastDone = -1;
  ordered.forEach((d, i) => { if (doneSet.has(d.id)) lastDone = i; });
  // When the placement points past the content, openThrough is only the newest chapter, and it moves every time a
  // chapter is added. A learner who has already started keeps going from their last lesson instead of jumping ahead.
  const pastContent = Math.max(startWeek, skipTo) > lastWeek;
  const afterLast = ordered.slice(lastDone + 1).find((d) => !doneSet.has(d.id));
  const next =
    (pastContent && lastDone >= 0 ? afterLast : undefined) ??
    ordered.find((d) => d.week >= openThrough && !doneSet.has(d.id)) ??
    afterLast ??
    ordered.find((d) => !doneSet.has(d.id)) ??
    null;
  // A checkpoint counts once its last chapter is finished. Tests of chapters before the placement are not required.
  const placeStart = Math.max(startWeek, skipTo);
  const weekDone = (w: number) => { const ds = daysOfWeek(p, w); return ds.length > 0 && ds.every((d) => doneSet.has(d.id)); };
  const required = (c: Checkpoint) => c.hi >= placeStart && c.lo <= lastWeek;
  // Removed forced 3-chapter blocking gate so learners keep smooth flow; Boss checkpoints remain playable anytime when ready.
  const gate = null as Checkpoint | null;
  const baseOpen = (d: PDay) => d.week < openThrough || doneSet.has(d.id) || d.id === next?.id;
  const isOpen = (d: PDay) => all || baseOpen(d);
  /** passed, ready (take it now), locked (chapters not finished) or optional (before your placement, practice only). */
  const testStatus = (c: Checkpoint): 'passed' | 'ready' | 'locked' | 'optional' =>
    passed.includes(c.id) ? 'passed' : !required(c) ? 'optional' : weekDone(c.hi) ? 'ready' : all ? 'optional' : 'locked';
  return { openThrough, next, isOpen, doneSet, gate, testStatus };
}

/* ---------- placement items made from the course content ---------- */
export type AutoItem = { t: string; r: string; opts: G[]; listen?: boolean; wid?: string;
  /** Exam-style items: the question, the reading kept back until answered, readings of the options, the meaning shown afterwards. */
  ask?: G; hide?: boolean; subs?: string[]; m?: G };
/** The two learning tracks. Each has its own placement, progress and skip tests. */
export type CourseTrack = 'exam' | 'speak';

const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const same = (a: G, b: G) => a.ko === b.ko || a.en === b.en;

/** Items for placement band `band` (1-5): content from weeks [BAND_WEEKS[band-1], BAND_WEEKS[band]). */
export function autoItems(tl: TL, band: number, track: CourseTrack = 'exam'): AutoItem[] {
  if (tl === 'zh' && track === 'exam' && band >= 6 && band <= 9) return hskBandItems(band);
  if (tl === 'ja' && track === 'exam') { const lv = JLPT_LEVELS[band - 1]; return band >= 1 && lv ? wordItems(JA_JLPT.slice(lv.from, lv.to + 1)) : []; }
  if (band < 1 || band > 6) return [];
  const bw = bandWeeksOf(tl);
  return itemsForWeeks(tl, bw[band - 1], bw[band] ?? totalWeeksOf(tl) + 1, track);
}

/** Exam placement bands 6–9: "what does it mean?" items from the HSK lesson words of that band. */
function hskBandItems(band: number): AutoItem[] {
  const [from, to] = zhBandRange(band);
  return wordItems(ZH_EXAM.slice(from, to));
}

export const EXAM_ASK: Record<ExamQ['kind'], G> = {
  grammar: { ko: '빈칸에 들어갈 문법을 고르세요', en: 'Choose the grammar for the blank' },
  context: { ko: '빈칸에 들어갈 낱말을 고르세요', en: 'Choose the word for the blank' },
  para: { ko: '뜻이 가장 가까운 말을 고르세요', en: 'Choose the closest meaning' },
  reading: { ko: '어떻게 읽을까요?', en: 'How is it read?' },
};
const plain = (t: string): G => ({ ko: t, en: t });

/** Test items of the exam lessons [from, to): word meanings, plus the exam-style questions of the lessons that have them. */
export function examItems(tl: ExamTL, from: number, to: number, exam?: string | null): AutoItem[] {
  const units = examTrackOf(tl, exam).units.slice(from, to);
  const asked = units.flatMap((u) => u.exam ?? []).map((q): AutoItem => ({ t: q.t, r: q.r, opts: q.opts.map((o) => plain(o.t)), subs: q.opts.map((o) => o.r), ask: EXAM_ASK[q.kind], hide: q.kind === 'reading', m: q.m }));
  return [...wordItems(units).map((x) => (x.opts[0].ko.endsWith(' 소리') ? { ...x, ask: EXAM_ASK.reading, hide: true } : x)), ...asked];
}

/** "What does it mean?" items from the words of lessons. */
function wordItems(units: Unit[]): AutoItem[] {
  const words = units.flatMap((u) => u.words);
  const out: AutoItem[] = [];
  words.forEach((w) => {
    const others = shuffle(words.map((x) => x.m).filter((g) => !same(g, w.m)));
    const uniq: G[] = [];
    for (const g of others) if (!uniq.some((u) => same(u, g))) uniq.push(g);
    if (uniq.length >= 3) out.push({ t: w.t, r: w.r, opts: [w.m, ...uniq.slice(0, 3)] });
  });
  return out;
}

/** "What does it mean?" items of weeks [lo, hi). Exam: words and sentences. Conversation: sentences (falls back to words if too few). */
export function itemsForWeeks(tl: TL, lo: number, hi: number, track: CourseTrack = 'exam'): AutoItem[] {
  const p = PACKS[tl];
  if (!p) return [];
  const inBand = (w: number) => w >= lo && w < hi;
  const isPunctOnly = (t: string) => /^[.,?!。，？！;:'"“”‘’()（）—–-]+$/.test(t.trim());
  const isValidSent = (s: PSentence) => {
    if (tl === 'zh' || tl === 'ja') {
      return (s.tokens || []).filter((t) => t.p).length >= 2;
    }
    const wordTokens = (s.tokens || []).filter((t) => t.t && !isPunctOnly(t.t));
    return wordTokens.length >= 2 || s.hanzi.trim().split(/\s+/).filter(Boolean).length >= 2;
  };
  const allSents = Object.values(p.sentences).filter(isValidSent);
  const allWords = Object.values(p.words);
  const sents = allSents.filter((s) => inBand(s.week));
  const includeWords = track === 'exam' || sents.length < 4;
  const words = includeWords ? allWords.filter((w) => inBand(w.week)) : [];
  const out: AutoItem[] = [];
  const pick = (pool: G[], ans: G, fallbackPool?: G[]) => {
    const uniq: G[] = [];
    const addFrom = (src: G[]) => {
      for (const g of shuffle(src.filter((x) => !same(x, ans)))) {
        if (uniq.length >= 3) break;
        if (!uniq.some((u) => same(u, g))) uniq.push(g);
      }
    };
    addFrom(pool);
    if (uniq.length < 3 && fallbackPool) addFrom(fallbackPool);
    return uniq.length >= 3 ? [ans, ...uniq.slice(0, 3)] : null;
  };
  const allSentMeanings = allSents.map((x) => x.meaning);
  const allWordMeanings = allWords.map((x) => x.meaning);
  sents.forEach((s, i) => {
    const opts = pick(sents.map((x) => x.meaning), s.meaning, allSentMeanings);
    if (opts) out.push({ t: s.hanzi, r: s.pinyin, opts, listen: i % 2 === 0 });
  });
  words.forEach((w) => {
    const samePos = words.filter((x) => x.pos === w.pos).map((x) => x.meaning);
    const opts = pick(samePos.length >= 4 ? samePos : words.map((x) => x.meaning), w.meaning, allWordMeanings);
    if (opts) out.push({ t: w.hanzi, r: w.pinyin, opts, wid: w.id });
  });
  return out;
}

/** Topic title of a study day's unit in the learner's language (no week/chapter numbers). */
export function chapterOf(p: Pack, id: string, nl: 'ko' | 'en' = 'ko'): string {
  const d = p.days.find((x) => x.id === id);
  if (!d) return '';
  return weekTheme(p, d.week)?.[nl] ?? '';
}
export function dayTitle(d: PDay, nl: 'ko' | 'en'): string {
  const t = d.title?.[nl] ?? d.theme[nl];
  return t.replace(/^\d+주차 정리 시험$/, '정리 시험').replace(/^Week \d+ review test$/, 'Review test');
}
