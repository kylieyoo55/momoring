// Chapters for the exam track: each HSK level is cut into chapters of 10 lessons.
// Units keep their order; a chapter never spans two levels.
import type { Unit } from './content';

export const CHAPTER_SIZE = 10;

export type Chapter = {
  key: string;       // e.g. "HSK 4 · 1"
  title: string;     // e.g. "HSK 4 · Ch 1"
  start: number;     // index of the first unit in the track
  end: number;       // index after the last unit (exclusive)
};

// Unit id prefix → level name. Basics and anything else fall back to "Basics".
const LEVELS: [RegExp, string][] = [
  [/^hsk_l|^hsk1x_l/, 'HSK 1'],
  [/^hsk2_l/, 'HSK 2'],
  [/^hsk3_l/, 'HSK 3'],
  [/^hsk4_l/, 'HSK 4'],
  [/^hsk5_l/, 'HSK 5'],
  [/^hsk6_l/, 'HSK 6'],
];

export function levelOf(unitId: string): string {
  for (const [re, name] of LEVELS) if (re.test(unitId)) return name;
  return 'Basics';
}

export function buildChapters(units: Unit[]): Chapter[] {
  const chapters: Chapter[] = [];
  let level = '';
  let n = 0;       // chapter number within the current level
  let count = 0;   // lessons in the current chapter
  units.forEach((unit, i) => {
    const lv = levelOf(unit.id);
    if (lv !== level) { level = lv; n = 0; count = CHAPTER_SIZE; } // a new level always starts a chapter
    if (count === CHAPTER_SIZE) {
      if (chapters.length) chapters[chapters.length - 1].end = i;
      n += 1;
      count = 0;
      chapters.push({ key: `${lv} · ${n}`, title: `${lv} · Ch ${n}`, start: i, end: units.length });
    }
    count += 1;
  });
  return chapters;
}

/** Index of the chapter that contains unit index `i`, or -1. */
export function chapterIndexOf(chapters: Chapter[], i: number): number {
  return chapters.findIndex((c) => i >= c.start && i < c.end);
}
