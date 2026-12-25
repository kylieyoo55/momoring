// Chapter 1 sample curriculum ("Ordering at a Café") for every target language,
// with meanings for both native languages (English / Korean).
import { EN_GENERAL, EN_TOEIC_LR, EN_TOEIC_SW } from './courses/en';
import { ID_GENERAL } from './courses/id';
import { ID_OPI } from './courses/id-opi';
import { ID_UKBI } from './courses/id-ukbi';
import { JA_GENERAL, JA_JLPT } from './courses/ja';
import { TR_FLEX, TR_GENERAL, TR_TYS } from './courses/tr';
import { ZH_EXAM, ZH_SPEAK } from './courses/zh';
import { ImgKey } from './images';

export type NL = 'en' | 'ko'; // language the learner speaks
export type TL = 'zh' | 'ja' | 'tr' | 'id' | 'en'; // language being learned
export type G = Record<NL, string>;

export type Word = { t: string; r: string; m: G; pos: G };
export type Phrase = { t: string; r: string; m: G };
export type Build = { prompt: G; answer: string[]; extras: string[]; auto?: boolean }; // auto: made from another sentence, see builds.ts
export type Fill = { tpl: (string | null)[]; ans: string[]; distract: string[] };
export type Speak = { tokens: string[]; r: string; m: G; sep: string };

export type Lang = {
  code: TL;
  country: string;
  flag: string;
  sub: string; // "Chinese · 中文"
  mascot: G;
  tts: string;
  exams: { label: string; color: string }[];
  hello: string;
  chapterTitle: string;
  done: string; // "学习完成!"
  stepSub: string[] | null;
  exam?: ExamQ[]; // JLPT lessons
  words: Word[];
  listen: Phrase[];
  builds: Build[];
  fill: Fill;
  bubble: Phrase;
  dialogue: (Phrase & { who: 'staff' | 'you' })[];
  speaks: Speak[];
  img: { card: ImgKey; chapter: ImgKey; listen: ImgKey; peek: ImgKey; speak: ImgKey; home: ImgKey; done: ImgKey; wave: ImgKey; flag: ImgKey; cafe?: ImgKey };
  tint: string; // soft background behind the mascot
  /* set when a course unit (lesson) is merged in, see unitsFor() */
  q?: G; // dialogue question; its answer is words[0]
  notes?: Note[];
  buildQ?: G; // heading over the sentence builder (default "Translate:")
  fillQ?: G; // heading over the fill-in (default: the café order line)
  kana?: boolean; // a letters lesson (Japanese kana): quizzes hide the reading until answered
};

export type Note = { h: G; items: { t: string; m: G }[] };
/** One lesson of a course. It replaces the café content of its language while it is open. */
/** An exam-style question. The first option is the right one; the app shuffles. */
export type ExamQ = { kind: 'grammar' | 'context' | 'para' | 'reading'; t: string; r: string; opts: { t: string; r: string }[]; m: G };
export type Unit = Pick<Lang, 'words' | 'listen' | 'builds' | 'fill' | 'bubble' | 'dialogue' | 'speaks' | 'chapterTitle' | 'buildQ' | 'fillQ' | 'kana'> & {
  id: string; // stable key for progress ("basics1", "ge_w1_l1")
  label: string; // "Basics 1", "Lesson 3"
  title: G; week?: number; q: G; notes: Note[];
  exam?: ExamQ[]; // questions in the style of the real exam (JLPT)
  soon?: boolean; // listed in the course, content not written yet
};
export type Track = "speak" | "exam";

const noun: G = { en: 'noun', ko: '명사' };
const phrase: G = { en: 'phrase', ko: '표현' };
const W = (t: string, r: string, en: string, ko: string, pos: G = noun): Word => ({ t, r, m: { en, ko }, pos });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: { en, ko } });

const giveCoffee: G = { en: 'Please give me a cup of coffee.', ko: '커피 한 잔 주세요.' };
const wantWater: G = { en: 'I want to drink water.', ko: '물 마시고 싶어요.' };
const helloCoffee: G = { en: 'Hello! Please give me a cup of coffee.', ko: '안녕하세요! 커피 한 잔 주세요.' };
const drink = (en: string, ko: string) => ({ en: `I want to drink ${en}`, ko: `${ko} 마시고 싶어요` });
const L4 = { coffee: drink('coffee', '커피'), tea: drink('tea', '차'), water: drink('water', '물'), bread: { en: 'I want to eat bread', ko: '빵 먹고 싶어요' } };
const LP = (t: string, r: string, g: G): Phrase => ({ t, r, m: g });
const staffQ = (t: string, r: string) => ({ who: 'staff' as const, ...P(t, r, 'Hello! What would you like?', '안녕하세요! 뭐 드시겠어요?') });
const youA = (t: string, r: string) => ({ who: 'you' as const, ...P(t, r, 'Please give me a cup of coffee.', '커피 한 잔 주세요.') });
const staffB = (t: string, r: string) => ({ who: 'staff' as const, ...P(t, r, 'Sure, one moment please.', '네, 잠시만 기다려 주세요.') });

export const LANGS: Record<TL, Lang> = {
  zh: {
    tint: '#EEF1F4', code: 'zh', country: 'China', flag: '🇨🇳', sub: 'Chinese · 中文', mascot: { en: 'Panda', ko: '판다' }, tts: 'zh-CN',
    exams: [{ label: 'HSK', color: 'red' }],
    hello: '你好', chapterTitle: '咖啡厅点餐', done: '学习完成!',
    stepSub: ['词汇', '复习', '情景对话', '句型', '发音', '测验'],
    words: [W('咖啡', 'kāfēi', 'coffee', '커피'), W('茶', 'chá', 'tea', '차'), W('水', 'shuǐ', 'water', '물'), W('面包', 'miànbāo', 'bread', '빵'), W('苹果', 'píngguǒ', 'apple', '사과'), W('请给我', 'qǐng gěi wǒ', 'please give me', '주세요', phrase)],
    listen: [LP('我想喝咖啡', 'wǒ xiǎng hē kāfēi', L4.coffee), LP('我想喝茶', 'wǒ xiǎng hē chá', L4.tea), LP('我想喝水', 'wǒ xiǎng hē shuǐ', L4.water), LP('我想吃面包', 'wǒ xiǎng chī miànbāo', L4.bread)],
    builds: [{ prompt: giveCoffee, answer: ['请', '给我', '一杯', '咖啡', '。'], extras: ['茶', '水'] }, { prompt: wantWater, answer: ['我', '想', '喝', '水', '。'], extras: ['吃', '茶'] }],
    fill: { tpl: ['请给我', null, null, '。'], ans: ['一杯', '咖啡'], distract: ['你好', '谢谢'] },
    bubble: P('你好！', 'Nǐ hǎo!', 'Hello!', '안녕하세요!'),
    dialogue: [staffQ('你好！你要喝什么？', 'Nǐ hǎo! Nǐ yào hē shénme?'), youA('请给我一杯咖啡。', 'Qǐng gěi wǒ yì bēi kāfēi.'), staffB('好的，请稍等。', 'Hǎo de, qǐng shāo děng.')],
    speaks: [{ tokens: ['你好！', '请', '给我', '一杯', '咖啡。'], r: 'Nǐ hǎo! Qǐng gěi wǒ yì bēi kāfēi.', m: helloCoffee, sep: '' }, { tokens: ['我', '想', '喝', '水。'], r: 'Wǒ xiǎng hē shuǐ.', m: wantWater, sep: '' }],
    img: { card: 'card_zh', chapter: 'zh_chapter', listen: 'listen_zh', peek: 'study_zh', speak: 'mic_zh', wave: 'wave_zh', flag: 'flag_cn', home: 'zh_home_3d', done: 'zh_done_3d' },
  },
  ja: {
    tint: '#FFF0DC', code: 'ja', country: 'Japan', flag: '🇯🇵', sub: 'Japanese · 日本語', mascot: { en: 'White Shiba Inu', ko: '시바견' }, tts: 'ja-JP',
    exams: [{ label: 'JLPT', color: 'coral' }],
    hello: 'こんにちは', chapterTitle: 'カフェで注文', done: '学習完了！',
    stepSub: ['単語', '復習', '会話', '文型', '発音', 'テスト'],
    words: [W('コーヒー', 'kōhī', 'coffee', '커피'), W('お茶', 'ocha', 'tea', '차'), W('水', 'mizu', 'water', '물'), W('パン', 'pan', 'bread', '빵'), W('りんご', 'ringo', 'apple', '사과'), W('ください', 'kudasai', 'please give me', '주세요', phrase)],
    listen: [LP('コーヒーが飲みたいです', 'kōhī ga nomitai desu', L4.coffee), LP('お茶が飲みたいです', 'ocha ga nomitai desu', L4.tea), LP('水が飲みたいです', 'mizu ga nomitai desu', L4.water), LP('パンが食べたいです', 'pan ga tabetai desu', L4.bread)],
    builds: [{ prompt: giveCoffee, answer: ['コーヒー', 'を', '一杯', 'ください', '。'], extras: ['お茶', '水'] }, { prompt: wantWater, answer: ['水', 'が', '飲みたい', 'です', '。'], extras: ['食べたい', 'パン'] }],
    fill: { tpl: [null, 'を一杯', null, '。'], ans: ['コーヒー', 'ください'], distract: ['こんにちは', 'ありがとう'] },
    bubble: P('いらっしゃいませ！', 'Irasshaimase!', 'Welcome!', '어서 오세요!'),
    dialogue: [staffQ('いらっしゃいませ！何にしますか？', 'Irasshaimase! Nani ni shimasu ka?'), youA('コーヒーを一杯ください。', 'Kōhī o ippai kudasai.'), staffB('はい、少々お待ちください。', 'Hai, shōshō omachi kudasai.')],
    speaks: [{ tokens: ['こんにちは！', 'コーヒーを', '一杯', 'ください。'], r: 'Konnichiwa! Kōhī o ippai kudasai.', m: helloCoffee, sep: '' }, { tokens: ['水が', '飲みたい', 'です。'], r: 'Mizu ga nomitai desu.', m: wantWater, sep: '' }],
    img: { card: 'card_ja', chapter: 'ja_chapter', listen: 'listen_ja', peek: 'study_ja', speak: 'mic_ja', wave: 'wave_ja', flag: 'flag_jp', home: 'ja_home', done: 'ja_done', cafe: 'ja_cafe' },
  },
  tr: {
    tint: '#FFE2E6', code: 'tr', country: 'Türkiye', flag: '🇹🇷', sub: 'Turkish · Türkçe', mascot: { en: 'Flamingo', ko: '플라밍고' }, tts: 'tr-TR',
    exams: [{ label: 'FLEX', color: 'coral' }, { label: 'TYS', color: 'yellow' }], // FLEX: Korean jobs & credentials · TYS: international certificate (Yunus Emre)
    hello: 'Merhaba', chapterTitle: 'Kafede Sipariş', done: 'Tamamlandı!',
    stepSub: ['Kelimeler', 'Tekrar', 'Diyalog', 'Cümle', 'Telaffuz', 'Sınav'],
    words: [W('kahve', 'kah-veh', 'coffee', '커피'), W('çay', 'chai', 'tea', '차'), W('su', 'soo', 'water', '물'), W('ekmek', 'ek-mek', 'bread', '빵'), W('elma', 'el-mah', 'apple', '사과'), W('lütfen', 'lüt-fen', 'please', '주세요 / 부탁해요', phrase)],
    listen: [LP('Kahve içmek istiyorum', '', L4.coffee), LP('Çay içmek istiyorum', '', L4.tea), LP('Su içmek istiyorum', '', L4.water), LP('Ekmek yemek istiyorum', '', L4.bread)],
    builds: [{ prompt: giveCoffee, answer: ['Bir', 'fincan', 'kahve', 'lütfen.'], extras: ['çay', 'su'] }, { prompt: wantWater, answer: ['Su', 'içmek', 'istiyorum.'], extras: ['yemek', 'çay'] }],
    fill: { tpl: [null, null, 'lütfen.'], ans: ['Bir', 'kahve'], distract: ['Merhaba', 'teşekkürler'] },
    bubble: P('Merhaba!', '', 'Hello!', '안녕하세요!'),
    dialogue: [staffQ('Merhaba! Ne alırsınız?', ''), youA('Bir kahve lütfen.', ''), staffB('Tabii, bir dakika lütfen.', '')],
    speaks: [{ tokens: ['Merhaba!', 'Bir', 'kahve', 'lütfen.'], r: '', m: helloCoffee, sep: ' ' }, { tokens: ['Su', 'içmek', 'istiyorum.'], r: '', m: wantWater, sep: ' ' }],
    img: { card: 'card_tr', chapter: 'tr_chapter', listen: 'listen_tr', peek: 'study_tr', speak: 'mic_tr', wave: 'wave_tr', flag: 'flag_tr', home: 'tr_home', done: 'tr_done', cafe: 'tr_cafe' },
  },
  id: {
    tint: '#E4F1DE', code: 'id', country: 'Indonesia', flag: '🇮🇩', sub: 'Indonesian · Bahasa', mascot: { en: 'Baby Komodo Dragon', ko: '코모도 드래곤' }, tts: 'id-ID',
    exams: [{ label: 'UKBI', color: 'purple' }, { label: 'OPI', color: 'blue' }],
    hello: 'Halo', chapterTitle: 'Memesan di Kafe', done: 'Selesai!',
    stepSub: ['Kosakata', 'Ulasan & Latihan', 'Dialog Situasi', 'Susun Kalimat', 'Berbicara', 'Tes Akhir'],
    words: [W('kopi', 'ko-pi', 'coffee', '커피'), W('teh', 'teh', 'tea', '차'), W('air', 'a-ir', 'water', '물'), W('roti', 'ro-ti', 'bread', '빵'), W('apel', 'a-pel', 'apple', '사과'), W('tolong', 'to-long', 'please', '주세요 / 부탁해요', phrase)],
    listen: [LP('Saya mau minum kopi', '', L4.coffee), LP('Saya mau minum teh', '', L4.tea), LP('Saya mau minum air', '', L4.water), LP('Saya mau makan roti', '', L4.bread)],
    builds: [{ prompt: giveCoffee, answer: ['Tolong,', 'satu', 'cangkir', 'kopi.'], extras: ['teh', 'air'] }, { prompt: wantWater, answer: ['Saya', 'mau', 'minum', 'air.'], extras: ['makan', 'teh'] }],
    fill: { tpl: ['Tolong,', null, 'cangkir', null, '.'], ans: ['satu', 'kopi'], distract: ['halo', 'roti'] },
    bubble: P('Halo!', '', 'Hello!', '안녕하세요!'),
    dialogue: [staffQ('Halo! Mau pesan apa?', ''), youA('Tolong, satu cangkir kopi.', ''), staffB('Baik, tunggu sebentar ya.', '')],
    speaks: [{ tokens: ['Halo!', 'Tolong,', 'satu', 'cangkir', 'kopi.'], r: '', m: helloCoffee, sep: ' ' }, { tokens: ['Saya', 'mau', 'minum', 'air.'], r: '', m: wantWater, sep: ' ' }],
    img: { card: 'card_id', chapter: 'id_chapter', listen: 'listen_id', peek: 'study_id', speak: 'mic_id', wave: 'wave_id', flag: 'flag_id', home: 'id_home', done: 'id_done' },
  },
  en: {
    tint: '#F3E6DA', code: 'en', country: 'English', flag: '🇬🇧', sub: 'English · English', mascot: { en: 'Wombat', ko: '웜뱃' }, tts: 'en-US',
    exams: [{ label: 'TOEIC L&R', color: 'blue' }, { label: 'TOEIC S&W', color: 'purple' }],
    hello: 'Hello', chapterTitle: 'Ordering at a Café!', done: '',
    stepSub: null,
    words: [W('coffee', 'ˈkɔːfi', 'coffee', '커피'), W('tea', 'tiː', 'tea', '차'), W('water', 'ˈwɔːtər', 'water', '물'), W('bread', 'bred', 'bread', '빵'), W('apple', 'ˈæpəl', 'apple', '사과'), W('please', 'pliːz', 'please', '주세요 / 부탁해요', phrase)],
    listen: [LP('I want to drink coffee', '', L4.coffee), LP('I want to drink tea', '', L4.tea), LP('I want to drink water', '', L4.water), LP('I want to eat bread', '', L4.bread)],
    builds: [{ prompt: { en: giveCoffee.en, ko: '커피 한 잔 부탁합니다.' }, answer: ['I', 'would like', 'a cup of', 'coffee,', 'please.'], extras: ['tea', 'want'] }, { prompt: wantWater, answer: ['I', 'want', 'to drink', 'water.'], extras: ['eat', 'tea'] }],
    fill: { tpl: ['I would like', null, null, ', please.'], ans: ['a cup of', 'coffee'], distract: ['hello', 'thanks'] },
    bubble: P('Hello!', '', 'Hello!', '안녕하세요!'),
    dialogue: [staffQ('Hi! What can I get you?', ''), youA('I would like a cup of coffee, please.', ''), staffB('Sure, one moment please.', '')],
    speaks: [{ tokens: ['Hello!', 'A cup of', 'coffee,', 'please.'], r: '', m: helloCoffee, sep: ' ' }, { tokens: ['I', 'want', 'to drink', 'water.'], r: '', m: wantWater, sep: ' ' }],
    img: { card: 'card_en', chapter: 'en_chapter', listen: 'listen_en', peek: 'study_en', speak: 'mic_en', wave: 'wave_en', flag: 'flag_gb', home: 'en_home', done: 'en_done', cafe: 'en_cafe' },
  },
};

export const LANG_ORDER: TL[] = ['zh', 'ja', 'tr', 'id', 'en'];

/** Target languages offered to a speaker of `nl` (you can't learn the language you already speak). */
export const targetsFor = (nl: NL): TL[] => LANG_ORDER.filter((c) => !(nl === 'en' && c === 'en'));

export const STEP_NAMES = ['New Words', 'Review & Practice', 'Situation Dialogue', 'Sentence Builder', 'AI Speaking', 'Final Test'];
export const STEP_KEYS = ['NEW WORDS', 'LISTENING QUIZ', 'SITUATION DIALOGUE', 'SENTENCE BUILDER', 'LISTEN & SPEAK', 'FINAL TEST'];
export const PATH_IMG: ImgKey[] = ['node_1', 'node_2', 'node_3', 'node_4', 'node_5', 'node_6'];

/** The course for a language and goal: its id (used in progress keys) and lessons, or null for café-only languages. */
export function courseFor(tl: TL, track: Track, exam: string | null): { id: string; units: Unit[] } | null {
  if (tl === 'zh') return track === 'exam' ? { id: 'zh.exam', units: ZH_EXAM } : { id: 'zh.speak', units: ZH_SPEAK };
  if (tl === 'en') {
    if (track === 'speak') return { id: 'en.speak', units: EN_GENERAL };
    return exam === 'TOEIC S&W' ? { id: 'en.toeic_sw', units: EN_TOEIC_SW } : { id: 'en.toeic_lr', units: EN_TOEIC_LR };
  }
  if (tl === 'ja') return track === 'exam' ? { id: 'ja.jlpt', units: JA_JLPT } : { id: 'ja.speak', units: JA_GENERAL };
  if (tl === 'tr') {
    if (track === 'speak') return { id: 'tr.speak', units: TR_GENERAL };
    return exam === 'TYS' ? { id: 'tr.tys', units: TR_TYS } : { id: 'tr.flex', units: TR_FLEX };
  }
  if (tl === 'id') {
    if (track === 'speak') return { id: 'id.general', units: ID_GENERAL };
    return exam === 'OPI' ? { id: 'id.opi', units: ID_OPI } : { id: 'id.ukbi', units: ID_UKBI };
  }
  return null;
}
