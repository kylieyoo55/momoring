// Pinyin for Chinese text that has no reading of its own (quiz choices, titles). Chinese only: Japanese kanji are read differently.
import { pinyin } from 'pinyin-pro';
import { DRAMA } from './drama';

// The readings written for the drama scenes win over the dictionary (they get words with two readings right).
const KNOWN = new Map(DRAMA.flatMap((sc) => sc.words.map((w) => [w.t, w.r] as const)));

/** The reading of the Chinese in `text` ("太___了" → "tài · le"), or undefined when it has none. */
export function pinyinOf(text: string): string | undefined {
  const runs = text.match(/[\u4e00-\u9fff]+/g);
  return runs?.map((r) => KNOWN.get(r) ?? pinyin(r)).join(' · ');
}
