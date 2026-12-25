// Romaji (with macrons) for kana, and the mora split used by the spelling quizzes.
// A "." in a reading keeps two vowels apart: おも.う → omou, not omō.
const BASE = 'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ゔvu ぁa ぃi ぅu ぇe ぉo';
const MAP: Record<string, string> = Object.fromEntries(BASE.split(' ').map((x) => [x[0], x.slice(1)]));
const DIGRAPH: Record<string, string> = { ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', てぃ: 'ti', でぃ: 'di', うぃ: 'wi', うぇ: 'we', うぉ: 'wo', しぇ: 'she', じぇ: 'je', ちぇ: 'che', でゅ: 'dyu', とぅ: 'tu' };
const Y: Record<string, string> = { ゃ: 'a', ゅ: 'u', ょ: 'o' };
/** Words whose は / へ is read as the particle. */
const FIXED: Record<string, string> = { は: 'wa', へ: 'e', を: 'o', こんにちは: 'konnichiwa', こんばんは: 'konbanwa', では: 'dewa', には: 'niwa', とは: 'towa', それでは: 'soredewa' };
const MACRON: Record<string, string> = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' };

export const isKana = (s: string) => /^[\u3040-\u309f\u30a0-\u30ff.]+$/.test(s);
export const toHiragana = (s: string) => s.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
/** Splits kana into beats, small kana joined to the one before: きょう → きょ, う. */
export const moras = (s: string): string[] => s.replace(/\./g, '').match(/.[ゃゅょぁぃぅぇぉャュョァィゥェォ]?/g) ?? [];

export function toRomaji(kana: string): string {
  if (FIXED[kana]) return FIXED[kana];
  const s = toHiragana(kana);
  let out = '', double = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i], two = s.slice(i, i + 2);
    if (c === '.') { out += '.'; continue; }
    if (c === 'っ') { double = true; continue; }
    if (c === 'ー') { const v = out[out.length - 1]; if (MACRON[v]) out = out.slice(0, -1) + MACRON[v]; continue; }
    let r = DIGRAPH[two];
    if (r) i++;
    else if (Y[s[i + 1]]) { const k = MAP[c] ?? ''; const base = k.slice(0, -1); r = base + (/(sh|ch|j)$/.test(base) ? '' : 'y') + Y[s[i + 1]]; i++; }
    else r = MAP[c] ?? c;
    if (double) { r = r.startsWith('ch') ? `t${r}` : r[0] + r; double = false; }
    if (c === 'ん' && /^[あいうえおやゆよ]/.test(s[i + 1] ?? '')) r = "n'";
    const last = out[out.length - 1];
    if (r === 'u' && last === 'o') out = `${out.slice(0, -1)}ō`;
    else if (r === last && (r === 'a' || r === 'u' || r === 'o')) out = out.slice(0, -1) + MACRON[r];
    else out += r;
  }
  return out.replace(/\./g, '');
}
