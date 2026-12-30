// Readings for text that has none of its own (quiz choices, blocks, titles): pinyin for Chinese, romaji for Japanese.
import { pinyin } from 'pinyin-pro';
import type { TL } from './content';
import { JA_GENERAL, JA_JLPT } from './courses/ja';
import { DRAMA } from './drama';
import jlptPack from './packs/jlpt.json';
import { isKana, toRomaji } from './romaji';

// The readings written for the drama scenes win over the dictionary (they get words with two readings right).
const KNOWN = new Map(DRAMA.zh.scenes.flatMap((sc) => sc.words.map((w) => [w.t, w.r] as const)));

/** The reading of the Chinese in `text` ("太___了" → "tài · le"), or undefined when it has none. */
export function pinyinOf(text: string): string | undefined {
  const runs = text.match(/[\u4e00-\u9fff]+/g);
  return runs?.map((r) => KNOWN.get(r) ?? pinyin(r)).join(' · ');
}

const HAN_RUN = /([\u3400-\u9fff]+)/g;
const ALREADY_PINYIN = /^\s*\([a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s·,'-]+\)/;

/** Splits mixed Korean/English/Chinese text and attaches pinyin to Hanzi runs that lack inline pinyin. */
export function annotateZhRuns(text: string): { text: string; pinyin?: string }[] {
  const parts = text.split(HAN_RUN).filter((s) => s.length > 0);
  return parts.map((seg, i) => {
    if (!/^[\u3400-\u9fff]+$/.test(seg)) return { text: seg };
    const next = parts[i + 1] ?? '';
    if (ALREADY_PINYIN.test(next)) return { text: seg };
    const py = KNOWN.get(seg) ?? pinyin(seg);
    return py ? { text: seg, pinyin: py } : { text: seg };
  });
}

/** Japanese lesson titles with kanji whose reading is not among the lesson words. */
const TITLES: Record<string, string> = {
  形容詞: 'けいようし', 数え方: 'かぞえかた', 意見: 'いけん', 医療: 'いりょう', 抽象: 'ちゅうしょう', 経済: 'けいざい', 文学: 'ぶんがく', 改まった表現: 'あらたまった ひょうげん', 慣用句: 'かんようく', 社説: 'しゃせつ',
  旅行のトラブル: 'りょこう の トラブル', 好きです: 'すき です', '～たいです': 'たい です', 発音: 'はつおん', タメ口: 'ためぐち', 文の: 'ぶん の', かんじ: 'かんじ', て形: 'てけい', て形の: 'てけい の', 文型: 'ぶんけい', ふつう形: 'ふつうけい', 'N4への': 'へ の', 文法: 'ぶんぽう',
};
const JA = new Map<string, string>([...JA_GENERAL, ...JA_JLPT].flatMap((u) => u.words.map((w) => [w.t, w.r] as const)));
const jaRead = jlptPack.read as Record<string, string>;
const romaji = (kana: string) => kana.split(' ').map(toRomaji).join(' ');

/** The reading of one Japanese word or title, or undefined when we don't know it. */
export function romajiOf(text: string): string | undefined {
  const t = text.replace(/^Month \d+ · /, '').split(' · ')[0].replace(/[。、？！?!]/g, '').trim();
  if (!t) return undefined;
  if (TITLES[t]) return romaji(TITLES[t]);
  if (jaRead[t]) return jaRead[t];
  const parts = t.replace(/[～・]/g, ' ').trim().split(/\s+/).map((x) => (isKana(x) ? toRomaji(x) : TITLES[x] ? romaji(TITLES[x]) : JA.get(x)));
  return parts.every(Boolean) ? parts.join(' ') : undefined;
}

export const readingOf = (tl: TL | null | undefined, text: string) => (tl === 'zh' ? pinyinOf(text) : tl === 'ja' ? romajiOf(text) : undefined);

/** Always returns Pinyin for Chinese text (prefers explicit curated hint, falls back to pinyin-pro `pinyinOf`). */
export function zhPinyinFor(
  lang: string | null | undefined,
  text: string | undefined | null,
  explicitHint?: string | null,
): string | undefined {
  if (lang !== 'zh') return explicitHint?.trim() || undefined;
  const h = explicitHint?.trim();
  if (h && !/[가-힣]/.test(h)) return h;
  if (!text || !/[\u3400-\u9fff]/.test(text)) return undefined;
  return pinyinOf(text);
}
