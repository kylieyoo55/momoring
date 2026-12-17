// Shared helpers for the English courses (en.ts and the en-*.ts lesson files).
// English is only learned by Korean speakers here, so the English meaning of a line is the line itself.
import type { Build, Fill, G, Phrase, Speak, Unit, Word } from '../content';

export type Lesson = Omit<Unit, 'id' | 'label'>;
export const g = (en: string, ko: string): G => ({ en, ko });
export const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), adj: g('adjective', '형용사'), adv: g('adverb', '부사'),
  phrase: g('phrase', '표현'), conj: g('conjunction', '접속사'), prep: g('preposition', '전치사'),
};
export const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
export const P = (t: string, en: string, ko: string): Phrase => ({ t, r: '', m: g(en, ko) });
export const A = (t: string, ko: string) => ({ who: 'staff' as const, ...P(t, t, ko) });
export const B = (t: string, ko: string) => ({ who: 'you' as const, ...P(t, t, ko) });
export const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
export const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
export const speak = (tokens: string[], ko: string): Speak => ({ tokens, r: '', m: g(tokens.join(' '), ko), sep: ' ' });
export const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });
