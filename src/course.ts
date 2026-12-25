import { LANGS, Lang, Track, Unit, courseFor } from './content';
import { State, useStore } from './store';
import { examStartIndex } from './courses/zh';

/**
 * The lesson the learner is on: the language's content with the picked unit merged in.
 * `key` names this lesson in progress/missed ("zh.exam.basics1"; "ja.main.0" for café-only languages).
 */
export function useCourse() {
  const { s } = useStore();
  const base = LANGS[s.tl ?? 'zh'];
  const track: Track = s.goal === 'exam' ? 'exam' : 'speak';
  const course = courseFor(base.code, track, s.exam);
  const units = course?.units ?? null;
  const ck = course?.id ?? `${base.code}.main`;
  const u = units ? Math.min(s.unit?.[ck] ?? (ck === 'zh.exam' ? examStartIndex(0) : 0), units.length - 1) : 0;
  const unit = units ? units[u] : null;
  // A "coming soon" lesson keeps the base content so the screens never see empty lists.
  const L: Lang = unit && !unit.soon ? { ...base, ...unit } : base;
  const key = `${ck}.${unit ? unit.id : 0}`;
  return { L, base, units, unit, u, ck, key, done: s.progress[key] ?? 0, missed: s.missed[key] ?? [] };
}

/**
 * Lessons open in order: the first one, the one after a finished lesson, any lesson already started or picked,
 * and everything up to a lesson opened by passing a skip test. `all` (admins) opens every lesson.
 */
export function isOpen(units: Unit[], i: number, ck: string, s: State, all = false) {
  if (all || i === 0 || i <= (s.unlocked?.[ck] ?? 0) || i <= (s.unit[ck] ?? 0)) return true;
  if ((s.progress[`${ck}.${units[i].id}`] ?? 0) > 0) return true;
  return (s.progress[`${ck}.${units[i - 1].id}`] ?? 0) >= 6;
}
