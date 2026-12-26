// Level-by-level Mock Tests (50 tests × 10 questions per level) for the Tryout tab.
// Uses deterministic seeded sampling per (language, level, set) so Mock Test #1..#50
// are distinct, reproducible, and drawn strictly from that level's real lesson pool.
import type { Build, Lang, TL, Unit } from './content';
import { examTrackOf, hasExamMap } from './daily';

export const MOCK_TESTS_PER_LEVEL = 50;
export const MOCK_TEST_SIZE = 10;

export type MockEx = (
  | { k: 'word'; w: number; opts: number[] }
  | { k: 'listen'; a: number; opts: number[] }
  | { k: 'fill' }
  | { k: 'build'; b: number; B?: Build }
  | { k: 'exam'; e: number; opts: number[] }
) & { u?: number };

export type MockLevel = {
  index: number;
  label: string;
  from: number;
  to: number;
};

/** Seeded PRNG (mulberry32) so each Mock Test #1..#50 has a stable, distinct question set. */
function mulberry32(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle<T>(arr: T[], rand: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Levels shown in Tryout for the active language (JLPT N5–N1, HSK 1–7–9, UKBI 1–7, OPI 1–7, fallback Level 1–5). */
export function mockLevelsFor(tl: TL | null, fallbackUnits?: Unit[] | null, exam?: string | null): { units: Unit[]; levels: MockLevel[] } {
  if (hasExamMap(tl)) {
    const track = examTrackOf(tl, exam);
    const levels = track.levels().map((lv, index) => ({ index, label: lv.label, from: lv.from, to: lv.to }));
    return { units: track.units, levels };
  }
  const units = (fallbackUnits ?? []).filter((u) => !u.soon);
  if (!units.length) {
    return {
      units: [],
      levels: [1, 2, 3, 4, 5].map((n, index) => ({ index, label: `Level ${n}`, from: 0, to: -1 })),
    };
  }
  const count = Math.min(5, Math.max(1, Math.ceil(units.length / 4)));
  const span = Math.ceil(units.length / count);
  const levels: MockLevel[] = Array.from({ length: count }, (_, index) => {
    const from = index * span;
    const to = Math.min(units.length - 1, (index + 1) * span - 1);
    return { index, label: `Level ${index + 1}`, from, to };
  }).filter((lv) => lv.from <= lv.to);
  return { units, levels };
}

/** Stable persistence key for a mock test result, e.g. "ja:0:1", "id:UKBI:0:1", "tr:FLEX:0:1", or "en:TOEIC L&R:0:1". */
export const mockTestKey = (tl: TL | null, levelIdx: number, setNum: number, exam?: string | null) =>
  tl === 'id'
    ? `id:${exam === 'OPI' ? 'OPI' : 'UKBI'}:${levelIdx}:${setNum}`
    : tl === 'tr'
      ? `tr:${exam === 'TYS' ? 'TYS' : 'FLEX'}:${levelIdx}:${setNum}`
      : tl === 'en'
        ? `en:${exam === 'TOEIC S&W' ? 'TOEIC S&W' : 'TOEIC L&R'}:${levelIdx}:${setNum}`
        : `${tl ?? 'zh'}:${levelIdx}:${setNum}`;

/** Build MOCK_TEST_SIZE (10) deterministic questions for (tl, levelIdx, setNum 1..50). */
export function buildMockTest(
  tl: TL | null,
  levelIdx: number,
  setNum: number,
  fallbackUnits: Unit[] | null,
  fallbackLang: Lang,
  exam?: string | null,
): { units: Unit[] | null; items: MockEx[]; label: string; key: string } {
  const { units, levels } = mockLevelsFor(tl, fallbackUnits, exam);
  const lv = levels[Math.max(0, Math.min(levelIdx, levels.length - 1))];
  const key = mockTestKey(tl, lv?.index ?? 0, setNum, exam);
  const label = lv ? lv.label : 'Level 1';
  const rand = mulberry32(hashSeed(`${key}:v1`));

  const pickOpts = (correct: number, total: number) => {
    const others = seededShuffle(
      Array.from({ length: total }, (_, i) => i).filter((i) => i !== correct),
      rand,
    ).slice(0, 3);
    return seededShuffle([correct, ...others], rand);
  };

  if (!units.length || !lv || lv.to < lv.from) {
    // Fallback for languages with only a single starter unit (`L`)
    const wLen = fallbackLang.words.length;
    const lLen = fallbackLang.listen.length;
    const items: MockEx[] = [];
    for (let k = 0; k < MOCK_TEST_SIZE; k++) {
      if (k % 3 === 0 && lLen >= 4) items.push({ k: 'listen', a: k % lLen, opts: pickOpts(k % lLen, lLen) });
      else if (k === 6 && fallbackLang.fill?.ans?.length) items.push({ k: 'fill' });
      else if ((k === 3 || k === 9) && fallbackLang.builds?.length) items.push({ k: 'build', b: k % fallbackLang.builds.length });
      else items.push({ k: 'word', w: k % wLen, opts: pickOpts(k % wLen, wLen) });
    }
    return { units: null, items, label, key };
  }

  const wordPool: MockEx[] = [];
  const listenPool: MockEx[] = [];
  const fillPool: MockEx[] = [];
  const buildPool: MockEx[] = [];
  const examPool: MockEx[] = [];

  for (let u = lv.from; u <= lv.to; u++) {
    const unit = units[u];
    if (!unit || unit.soon) continue;
    if (unit.words?.length >= 4) {
      unit.words.forEach((_, w) => wordPool.push({ k: 'word', w, opts: pickOpts(w, unit.words.length), u }));
    }
    if (unit.listen?.length >= 4) {
      unit.listen.forEach((_, a) => listenPool.push({ k: 'listen', a, opts: pickOpts(a, unit.listen.length), u }));
    }
    if (unit.fill?.ans?.length) {
      fillPool.push({ k: 'fill', u });
    }
    if (unit.builds?.length) {
      unit.builds.forEach((_, b) => buildPool.push({ k: 'build', b, u }));
    }
    if (unit.exam?.length) {
      unit.exam.forEach((_, e) => examPool.push({ k: 'exam', e, opts: seededShuffle([0, 1, 2, 3], rand), u }));
    }
  }

  // Spread starting offset evenly across the level for sets 1..50 so consecutive sets test fresh material.
  const take = (pool: MockEx[], n: number): MockEx[] => {
    if (!pool.length || n <= 0) return [];
    const shuffled = seededShuffle(pool, rand);
    const out: MockEx[] = [];
    const usedUnits = new Set<number>();
    for (const item of shuffled) {
      if (out.length >= n) break;
      if (item.u !== undefined && usedUnits.has(item.u) && shuffled.length > n * 2) continue;
      if (item.u !== undefined) usedUnits.add(item.u);
      out.push(item);
    }
    for (const item of shuffled) {
      if (out.length >= n) break;
      if (!out.includes(item)) out.push(item);
    }
    return out;
  };

  // Target balanced 10-question mock exam:
  // - With exam questions (JLPT): 2 listen, 2 word, 2 exam (grammar/context/reading), 2 build, 2 fill (or 1 fill + 3 word)
  // - Without exam questions (HSK): 3 listen, 3 word, 2 build, 2 fill
  const hasExamQs = examPool.length > 0;
  const picked: MockEx[] = [
    ...take(listenPool, hasExamQs ? 2 : 3),
    ...take(wordPool, hasExamQs ? 3 : 3),
    ...take(examPool, hasExamQs ? 2 : 0),
    ...take(buildPool, 2),
    ...take(fillPool, hasExamQs ? 1 : 2),
  ];

  // Top up to exactly MOCK_TEST_SIZE (10) from remaining pools if a small level lacked e.g. 4-line listen items
  if (picked.length < MOCK_TEST_SIZE) {
    const rest = seededShuffle([...wordPool, ...listenPool, ...buildPool, ...fillPool, ...examPool], rand);
    for (const item of rest) {
      if (picked.length >= MOCK_TEST_SIZE) break;
      if (!picked.includes(item)) picked.push(item);
    }
  }

  return { units, items: seededShuffle(picked.slice(0, MOCK_TEST_SIZE), rand), label, key };
}
