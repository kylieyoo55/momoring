// Registry of Chinese (Mandarin) Rich Pilot Chapters 1–6.
import type { RichChapterSpec } from './richChapters';
import { ZH_RICH_CH1, ZH_RICH_CH2 } from './richChaptersZh1_2';
import { ZH_RICH_CH3, ZH_RICH_CH4, ZH_RICH_CH5 } from './richChaptersZh3_5';
import { ZH_RICH_CH6 } from './richChaptersZh6';

const ZH_RICH_MAP: Record<number, RichChapterSpec> = {
  1: ZH_RICH_CH1,
  2: ZH_RICH_CH2,
  3: ZH_RICH_CH3,
  4: ZH_RICH_CH4,
  5: ZH_RICH_CH5,
  6: ZH_RICH_CH6,
};

export function getRichChapterZh(week: number): RichChapterSpec | null {
  return ZH_RICH_MAP[week] ?? null;
}
