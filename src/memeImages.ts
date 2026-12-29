// Language-specific cute animal meme illustrations (15/30 generated; missing slots fall back to zh panda).
import type { LangCode, MemeTemplateId } from './lib/upgradeTypes';

const ZH_MEMES: Record<MemeTemplateId, number> = {
  meme_same: require('../assets/img/memes/zh_meme_same.jpg'),
  meme_diff: require('../assets/img/memes/zh_meme_diff.jpg'),
  meme_bigger: require('../assets/img/memes/zh_meme_bigger.jpg'),
  meme_spicy: require('../assets/img/memes/zh_meme_spicy.jpg'),
  meme_refuse: require('../assets/img/memes/zh_meme_refuse.jpg'),
  meme_sleepy: require('../assets/img/memes/zh_meme_sleepy.jpg'),
};

const MEME_IMAGES: Record<LangCode, Partial<Record<MemeTemplateId, number>>> = {
  zh: ZH_MEMES,
  tr: {
    meme_same: require('../assets/img/memes/tr_meme_same.jpg'),
    meme_diff: require('../assets/img/memes/tr_meme_diff.jpg'),
    meme_bigger: require('../assets/img/memes/tr_meme_bigger.jpg'),
  },
  ja: {
    meme_same: require('../assets/img/memes/ja_meme_same.jpg'),
    meme_diff: require('../assets/img/memes/ja_meme_diff.jpg'),
  },
  en: {
    meme_same: require('../assets/img/memes/en_meme_same.jpg'),
    meme_diff: require('../assets/img/memes/en_meme_diff.jpg'),
  },
  id: {
    meme_same: require('../assets/img/memes/id_meme_same.jpg'),
    meme_diff: require('../assets/img/memes/id_meme_diff.jpg'),
  },
};

export function memeImageFor(lang: LangCode, id: MemeTemplateId): { src: number; animalLang: LangCode } {
  const own = MEME_IMAGES[lang]?.[id];
  if (own !== undefined) {
    return { src: own, animalLang: lang };
  }
  return { src: ZH_MEMES[id], animalLang: 'zh' };
}
