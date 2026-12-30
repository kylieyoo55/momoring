// Language-specific cute animal meme illustrations (60 legacy mascot scenes + 15 shared cat & dog memes = 75 total).
import { CAT_DOG_MEMES } from './lib/catDogMemes';
import type { CatDogMemeId, LangCode, LegacyMemeTemplateId, MemeTemplateId } from './lib/upgradeTypes';

const MEME_IMAGES: Record<LangCode, Record<LegacyMemeTemplateId, number>> = {
  zh: {
    meme_same: require('../assets/img/memes/zh_meme_same.jpg'),
    meme_diff: require('../assets/img/memes/zh_meme_diff.jpg'),
    meme_bigger: require('../assets/img/memes/zh_meme_bigger.jpg'),
    meme_spicy: require('../assets/img/memes/zh_meme_spicy.jpg'),
    meme_refuse: require('../assets/img/memes/zh_meme_refuse.jpg'),
    meme_sleepy: require('../assets/img/memes/zh_meme_sleepy.jpg'),
    meme_hungry: require('../assets/img/memes/zh_meme_hungry.jpg'),
    meme_expensive: require('../assets/img/memes/zh_meme_expensive.jpg'),
    meme_lost: require('../assets/img/memes/zh_meme_lost.jpg'),
    meme_late: require('../assets/img/memes/zh_meme_late.jpg'),
    meme_rain: require('../assets/img/memes/zh_meme_rain.jpg'),
    meme_delicious: require('../assets/img/memes/zh_meme_delicious.jpg'),
  },
  ja: {
    meme_same: require('../assets/img/memes/ja_meme_same.jpg'),
    meme_diff: require('../assets/img/memes/ja_meme_diff.jpg'),
    meme_bigger: require('../assets/img/memes/ja_meme_bigger.jpg'),
    meme_spicy: require('../assets/img/memes/ja_meme_spicy.jpg'),
    meme_refuse: require('../assets/img/memes/ja_meme_refuse.jpg'),
    meme_sleepy: require('../assets/img/memes/ja_meme_sleepy.jpg'),
    meme_hungry: require('../assets/img/memes/ja_meme_hungry.jpg'),
    meme_expensive: require('../assets/img/memes/ja_meme_expensive.jpg'),
    meme_lost: require('../assets/img/memes/ja_meme_lost.jpg'),
    meme_late: require('../assets/img/memes/ja_meme_late.jpg'),
    meme_rain: require('../assets/img/memes/ja_meme_rain.jpg'),
    meme_delicious: require('../assets/img/memes/ja_meme_delicious.jpg'),
  },
  en: {
    meme_same: require('../assets/img/memes/en_meme_same.jpg'),
    meme_diff: require('../assets/img/memes/en_meme_diff.jpg'),
    meme_bigger: require('../assets/img/memes/en_meme_bigger.jpg'),
    meme_spicy: require('../assets/img/memes/en_meme_spicy.jpg'),
    meme_refuse: require('../assets/img/memes/en_meme_refuse.jpg'),
    meme_sleepy: require('../assets/img/memes/en_meme_sleepy.jpg'),
    meme_hungry: require('../assets/img/memes/en_meme_hungry.jpg'),
    meme_expensive: require('../assets/img/memes/en_meme_expensive.jpg'),
    meme_lost: require('../assets/img/memes/en_meme_lost.jpg'),
    meme_late: require('../assets/img/memes/en_meme_late.jpg'),
    meme_rain: require('../assets/img/memes/en_meme_rain.jpg'),
    meme_delicious: require('../assets/img/memes/en_meme_delicious.jpg'),
  },
  tr: {
    meme_same: require('../assets/img/memes/tr_meme_same.jpg'),
    meme_diff: require('../assets/img/memes/tr_meme_diff.jpg'),
    meme_bigger: require('../assets/img/memes/tr_meme_bigger.jpg'),
    meme_spicy: require('../assets/img/memes/tr_meme_spicy.jpg'),
    meme_refuse: require('../assets/img/memes/tr_meme_refuse.jpg'),
    meme_sleepy: require('../assets/img/memes/tr_meme_sleepy.jpg'),
    meme_hungry: require('../assets/img/memes/tr_meme_hungry.jpg'),
    meme_expensive: require('../assets/img/memes/tr_meme_expensive.jpg'),
    meme_lost: require('../assets/img/memes/tr_meme_lost.jpg'),
    meme_late: require('../assets/img/memes/tr_meme_late.jpg'),
    meme_rain: require('../assets/img/memes/tr_meme_rain.jpg'),
    meme_delicious: require('../assets/img/memes/tr_meme_delicious.jpg'),
  },
  id: {
    meme_same: require('../assets/img/memes/id_meme_same.jpg'),
    meme_diff: require('../assets/img/memes/id_meme_diff.jpg'),
    meme_bigger: require('../assets/img/memes/id_meme_bigger.jpg'),
    meme_spicy: require('../assets/img/memes/id_meme_spicy.jpg'),
    meme_refuse: require('../assets/img/memes/id_meme_refuse.jpg'),
    meme_sleepy: require('../assets/img/memes/id_meme_sleepy.jpg'),
    meme_hungry: require('../assets/img/memes/id_meme_hungry.jpg'),
    meme_expensive: require('../assets/img/memes/id_meme_expensive.jpg'),
    meme_lost: require('../assets/img/memes/id_meme_lost.jpg'),
    meme_late: require('../assets/img/memes/id_meme_late.jpg'),
    meme_rain: require('../assets/img/memes/id_meme_rain.jpg'),
    meme_delicious: require('../assets/img/memes/id_meme_delicious.jpg'),
  },
};

export function memeImageFor(lang: LangCode, id: MemeTemplateId): { src: number; animalLang: LangCode } {
  if (id in CAT_DOG_MEMES) {
    return { src: CAT_DOG_MEMES[id as CatDogMemeId].src, animalLang: lang };
  }
  return { src: MEME_IMAGES[lang][id as LegacyMemeTemplateId], animalLang: lang };
}
