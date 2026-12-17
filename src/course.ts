import { LANGS, Lang, Track, Unit, unitsFor } from './content';
import { useStore } from './store';

/**
 * The lesson the learner is on: the language's content with the picked unit merged in.
 * `key` names this lesson in progress/missed ("zh.exam.2"; "ja.main.0" for café-only languages).
 */
export function useCourse() {
  const { s } = useStore();
  const base = LANGS[s.tl ?? 'zh'];
  const track: Track = s.goal === 'exam' ? 'exam' : 'speak';
  const units: Unit[] | null = unitsFor(base.code, track);
  const ck = `${base.code}.${units ? track : 'main'}`;
  const u = units ? Math.min(s.unit?.[ck] ?? 0, units.length - 1) : 0;
  const unit = units ? units[u] : null;
  const L: Lang = unit ? { ...base, ...unit } : base;
  const key = `${ck}.${u}`;
  return { L, base, units, unit, u, ck, key, done: s.progress[key] ?? 0, missed: s.missed[key] ?? [] };
}
