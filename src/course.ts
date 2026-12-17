import { LANGS, Lang, Track, courseFor } from './content';
import { useStore } from './store';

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
  const u = units ? Math.min(s.unit?.[ck] ?? 0, units.length - 1) : 0;
  const unit = units ? units[u] : null;
  // A "coming soon" lesson keeps the base content so the screens never see empty lists.
  const L: Lang = unit && !unit.soon ? { ...base, ...unit } : base;
  const key = `${ck}.${unit ? unit.id : 0}`;
  return { L, base, units, unit, u, ck, key, done: s.progress[key] ?? 0, missed: s.missed[key] ?? [] };
}
