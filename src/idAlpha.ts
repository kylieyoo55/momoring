// Interactive Indonesian Alphabet & Pronunciation Foundation (Pre-A1 Starter).
// Teaches Indonesian reading step-by-step from zero: vowels, consonants, tricky letters (C, R, P, T),
// digraphs (NG, NY, KH, SY), diphthongs (AI, AU, OI), and syllable stress — with voice, tips,
// match games, and real everyday Indonesian words.
import type { G } from './content';
import { shuffle, shuffleOptions } from './lib/shuffle';

const g = (ko: string, en: string): G => ({ ko, en });

export type AlphaCard = {
  letter: string; // e.g. 'A', 'C', 'NG'
  soundKo: string; // e.g. '아 (a)'
  soundEn: string; // e.g. 'ah (as in father)'
  speak: string; // spoken by id-ID TTS
  tip: G;
  ex: { t: string; r: string; m: G };
};

export type AlphaWord = { t: string; r: string; m: G };
export type AlphaRule = { title: G; text: G; ex: AlphaWord[] };
export type AlphaPick = { q: G; opts: G[] }; // opts[0] is correct

export type AlphaNode = {
  id: string;
  kind: 'lesson' | 'test';
  title: G;
  cards: AlphaCard[];
  words: AlphaWord[];
  rules: AlphaRule[];
  picks: AlphaPick[];
  size: number;
  maxWrong: number;
};

export type AlphaProgress = { done: string[] };
export const emptyIdAlpha: AlphaProgress = { done: [] };
export const ID_ALPHA_TEST = 'ida_test';

const card = (
  letter: string,
  soundKo: string,
  soundEn: string,
  speak: string,
  tipKo: string,
  tipEn: string,
  exT: string,
  exR: string,
  exKo: string,
  exEn: string,
): AlphaCard => ({
  letter,
  soundKo,
  soundEn,
  speak,
  tip: g(tipKo, tipEn),
  ex: { t: exT, r: exR, m: g(exKo, exEn) },
});

const w = (t: string, r: string, ko: string, en: string): AlphaWord => ({ t, r, m: g(ko, en) });

export const ID_ALPHA_NODES: AlphaNode[] = [
  {
    id: 'ida_1',
    kind: 'lesson',
    title: g('모음 5개 · A I U E O', '5 Vowels · A I U E O'),
    rules: [
      {
        title: g('인도네시아어는 적힌 대로 읽어요!', 'Indonesian is read just as it is spelled!'),
        text: g(
          '영어처럼 철자와 발음이 달라 헷갈리지 않아요. 모음 5개(a, i, u, e, o) 소리만 알면 절반은 읽을 수 있어요!',
          'Unlike English, Indonesian has almost no silent letters. Learn the 5 pure vowels and you can already read half of Indonesian!',
        ),
        ex: [w('ibu', '이부', '어머니', 'mother'), w('kopi', '코피', '커피', 'coffee'), w('nasi', '나시', '밥', 'rice')],
      },
    ],
    cards: [
      card('A', '아 (a)', 'ah (father)', 'aku', '항상 입을 크게 벌려 맑게 "아"라고 읽어요.', 'Always a clear open "ah", like father.', 'aku', '아쿠', '나', 'I'),
      card('I', '이 (i)', 'ee (see)', 'ini', '항상 또렷하게 "이"라고 읽어요.', 'Always a crisp "ee", like see.', 'ini', '이니', '이것', 'this'),
      card('U', '우 (u)', 'oo (food)', 'ular', '입술을 동그랗게 모아 "우"라고 읽어요.', 'Always a round "oo", like food.', 'ular', '울라르', '뱀', 'snake'),
      card('E', '어 / 에 (e)', 'uh / eh', 'enak', '두 가지 소리가 있어요: 가벼운 "어"(selamat)와 또렷한 "에"(enak, teh).', 'Two sounds: light schwa "uh" (selamat) and clear "eh" (enak, teh).', 'enak', '에낙', '맛있다', 'delicious'),
      card('O', '오 (o)', 'oh (go)', 'oke', '항상 둥글게 "오"라고 읽어요.', 'Always a clean "oh", like go.', 'oke', '오케', '좋아요', 'okay'),
    ],
    words: [w('aku', '아쿠', '나', 'I'), w('ibu', '이부', '엄마', 'mother'), w('ini', '이니', '이것', 'this'), w('enak', '에낙', '맛있다', 'delicious'), w('kopi', '코피', '커피', 'coffee')],
    picks: [],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ida_2',
    kind: 'lesson',
    title: g('쉬운 자음 · B D G H K L M N', 'Easy Consonants · B D G H K L M N'),
    rules: [
      {
        title: g('G는 항상 "ㄱ", H는 끝까지 소리 내기', 'G is always hard "g", H is never silent'),
        text: g(
          'G는 영어처럼 "ㅈ"으로 바뀌지 않고 항상 단단한 "ㄱ" 소리예요. H는 단어 끝(rumah)에서도 숨결처럼 살짝 소리 내요.',
          'G is always hard like "go" (never "j"). H is always softly breathed, even at the end of a word like rumah.',
        ),
        ex: [w('gula', '굴라', '설탕', 'sugar'), w('rumah', '루마흐', '집', 'house'), w('enak', '에낙', '맛있다', 'delicious')],
      },
    ],
    cards: [
      card('B', 'ㅂ (b)', 'b (book)', 'buku', '한국어 "ㅂ"과 거의 같아요.', 'Clean "b" as in book.', 'buku', '부쿠', '책', 'book'),
      card('D', 'ㄷ (d)', 'd (day)', 'dua', '혀끝을 윗잇몸에 대고 "ㄷ" 소리 내요.', 'Crisp "d" with tongue on upper teeth ridge.', 'dua', '두아', '둘 (2)', 'two'),
      card('G', 'ㄱ (g)', 'g (go)', 'gula', '언제나 단단한 "ㄱ" 소리! 절대 "ㅈ"이 아니에요.', 'Always hard "g" as in go, never soft "j".', 'gula', '굴라', '설탕', 'sugar'),
      card('H', 'ㅎ (h)', 'h (hello)', 'hari', '단어 앞(hari)뿐 아니라 끝(rumah)에서도 살짝 숨을 내쉬어요.', 'Always pronounced, even at the end of a word.', 'hari', '하리', '날, 하루', 'day'),
      card('K', 'ㅋ / 받침 ㄱ', 'k (soft stop)', 'kamar', '단어 끝의 k(enak, bapak)는 숨을 터뜨리지 않고 부드럽게 끊어줘요.', 'At word-end (enak), k is a soft glottal stop.', 'kamar', '카마르', '방', 'room'),
    ],
    words: [w('buku', '부쿠', '책', 'book'), w('dua', '두아', '둘', 'two'), w('gula', '굴라', '설탕', 'sugar'), w('hari', '하리', '하루', 'day'), w('kamar', '카마르', '방', 'room')],
    picks: [],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ida_3',
    kind: 'lesson',
    title: g('영어와 다른 자음 · C J P R S T', 'Tricky Letters · C J P R S T'),
    rules: [
      {
        title: g('가장 중요! C는 무조건 "ㅊ" 소리예요', 'Most important: C always sounds like "ch"!'),
        text: g(
          '영어처럼 "ㅋ"나 "ㅅ"로 읽지 마세요! cinta는 "친타", cantik은 "찬틱"이에요. P와 T는 거센바람 없이 부드럽게(ㅃ/ㄸ에 가깝게) 읽어요.',
          'Never read C as "k" or "s"! cinta = chin-ta, cantik = chan-tik. P and T are unaspirated (no puff of air).',
        ),
        ex: [w('cinta', '친타', '사랑', 'love'), w('cantik', '찬틱', '예쁜', 'pretty'), w('pagi', '빠기', '아침', 'morning')],
      },
    ],
    cards: [
      card('C', 'ㅊ (ch)', 'ch (church)', 'cinta', '항상 "ㅊ" 소리! cinta(친타), cantik(찬틱), cuci(추치).', 'Always "ch" as in church! cinta = chin-ta.', 'cinta', '친타', '사랑', 'love'),
      card('J', 'ㅈ (j)', 'j (jet)', 'jam', '또렷한 "ㅈ" 소리예요. jam(잠), jalan(잘란).', 'Clean "j" as in jet: jam, jalan.', 'jam', '잠', '시계, 시간', 'clock, hour'),
      card('P', 'ㅃ / ㅍ (p)', 'p (no puff)', 'pagi', '입술에서 강한 바람을 빼지 않고 "빠기"처럼 부드럽게 읽어요.', 'Unaspirated p, softer than English p.', 'pagi', '빠기', '아침', 'morning'),
      card('R', 'ㄹ (굴림)', 'rolled r', 'rumah', '혀끝을 윗잇몸에서 가볍게 한 번 튕겨 굴려요.', 'Lightly rolled or tapped r at the tip of the tongue.', 'rumah', '루마흐', '집', 'house'),
      card('T', 'ㄸ / ㅌ (t)', 't (no puff)', 'tidur', '거센바람 없이 "띠두르"처럼 부드럽게 발음해요.', 'Unaspirated t, tongue near upper teeth.', 'tidur', '띠두르', '자다', 'to sleep'),
    ],
    words: [w('cinta', '친타', '사랑', 'love'), w('cantik', '찬틱', '예쁜', 'pretty'), w('jam', '잠', '시간', 'hour'), w('pagi', '빠기', '아침', 'morning'), w('tidur', '띠두르', '자다', 'to sleep')],
    picks: [
      { q: g('인도네시아어 "cinta"는 어떻게 읽을까요?', 'How is "cinta" pronounced in Indonesian?'), opts: [g('친타 (chinta)', 'chin-ta'), g('신타 (sinta)', 'sin-ta'), g('킨타 (kinta)', 'kin-ta'), g('진타 (jinta)', 'jin-ta')] },
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ida_4',
    kind: 'lesson',
    title: g('이중 자음 · NG NY KH SY', 'Digraphs · NG NY KH SY'),
    rules: [
      {
        title: g('두 글자가 합쳐져 하나의 소리가 돼요', 'Two letters combine into one smooth sound'),
        text: g(
          'NG는 "ㅇ" 받침(bunga 붕아), NY는 "ㄴ+야/여/유"(nyanyi 냐니), KH는 목 안쪽 "ㅋ"(khusus), SY는 "샤/슈"(syukur)로 읽어요.',
          'NG is like "ng" in sing (never hard g), NY is like "ny" in canyon, KH is a soft throat "kh", SY is "sh".',
        ),
        ex: [w('bunga', '붕아', '꽃', 'flower'), w('banyak', '바냑', '많은', 'many'), w('khusus', '쿠수스', '특별한', 'special')],
      },
    ],
    cards: [
      card('NG', 'ㅇ 받침 (ng)', 'ng (sing)', 'bunga', 'sing의 ng 소리! 단어 맨 앞(ngopi 응오피)에도 와요.', 'Like "ng" in sing — no hard g! Can even start words (ngopi).', 'bunga', '붕아', '꽃', 'flower'),
      card('NY', '냐·녀·뉴 (ny)', 'ny (canyon)', 'nyanyi', '한국어 "냐/녀/뉴"처럼 부드럽게 이어 읽어요.', 'Like "ny" in canyon or Spanish ñ.', 'nyanyi', '냐니', '노래하다', 'to sing'),
      card('KH', '목 안쪽 ㅋ', 'kh (loch)', 'khusus', '목 뒤쪽에서 공기를 스치듯 내는 "ㅋ/ㅎ" 소리예요.', 'A breathy throat "kh", often in Arabic loanwords.', 'khusus', '쿠수스', '특별한', 'special'),
      card('SY', '샤·슈 (sh)', 'sh (shoe)', 'syukur', '영어 sh처럼 부드럽게 "샤/슈"로 읽어요.', 'Smooth "sh" sound as in shoe.', 'syukur', '슈쿠르', '감사, 다행', 'gratitude'),
    ],
    words: [w('bunga', '붕아', '꽃', 'flower'), w('sayang', '사양', '사랑하는', 'dear'), w('nyanyi', '냐니', '노래하다', 'to sing'), w('banyak', '바냑', '많은', 'many'), w('khusus', '쿠수스', '특별한', 'special')],
    picks: [
      { q: g('"bunga(꽃)"에서 ng는 어떻게 읽을까요?', 'How is "ng" pronounced in "bunga"?'), opts: [g('붕아 (ㅇ 받침처럼 부드럽게)', 'bung-a (soft ng)'), g('분가 (ㄴ+ㄱ)', 'bun-ga'), g('부나 (ㄴ)', 'bu-na'), g('부카 (ㅋ)', 'bu-ka')] },
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ida_5',
    kind: 'lesson',
    title: g('이중 모음 & 외래어 · AI AU OI F V W Z', 'Diphthongs & Loan Letters · AI AU OI F V W Z'),
    rules: [
      {
        title: g('두 모음을 부드럽게 이어서 한 박자로!', 'Glide smoothly through two vowels'),
        text: g(
          'ai는 "아이/에이"(sampai 삼파이), au는 "아우"(mau 마우, pulau 풀라우), oi는 "오이"(amboi)로 이어 읽어요. F, V, W, Z는 외래어에 자주 나와요.',
          'ai glides "ai" (sampai), au glides "au" (mau, pulau), oi glides "oi". F, V, W, Z appear in everyday modern words.',
        ),
        ex: [w('sampai', '삼파이', '~까지', 'until'), w('pulau', '풀라우', '섬', 'island'), w('foto', '포토', '사진', 'photo')],
      },
    ],
    cards: [
      card('AI', '아이 (ai)', 'eye / ai', 'sampai', '단어 끝에서 부드럽게 "아이"로 이어 읽어요.', 'Smooth glide "ai" as in sampai (until).', 'sampai', '삼파이', '~까지', 'until'),
      card('AU', '아우 (au)', 'ow / au', 'pulau', '"아우"를 한 번에 부드럽게 이어서 읽어요.', 'Smooth glide "au" as in mau (want) and pulau (island).', 'pulau', '풀라우', '섬', 'island'),
      card('F / V', 'ㅍ (f / v)', 'f / v', 'foto', '윗니로 아랫입술을 살짝 스치며 발음해요.', 'Used in loanwords like foto and video.', 'foto', '포토', '사진', 'photo'),
      card('W', '우 (w)', 'w (water)', 'warna', '입술을 둥글게 모았다가 펴며 "와/워"로 읽어요.', 'Smooth "w" as in warna (color) and waktu (time).', 'warna', '와르나', '색깔', 'color'),
      card('Z', '즈 (z)', 'z (zoo)', 'zebra', '영어 z처럼 울리는 "즈" 소리예요.', 'Voiced "z" as in zebra and zaman (era).', 'zebra', '제브라', '얼룩말', 'zebra'),
    ],
    words: [w('sampai', '삼파이', '~까지', 'until'), w('mau', '마우', '원하다', 'to want'), w('pulau', '풀라우', '섬', 'island'), w('foto', '포토', '사진', 'photo'), w('warna', '와르나', '색깔', 'color')],
    picks: [],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ida_6',
    kind: 'lesson',
    title: g('음절 끊어 읽기와 강세', 'Reading Syllables & Word Stress'),
    rules: [
      {
        title: g('긴 단어도 음절로 쪼개면 쉬워요!', 'Long words become easy when split into syllables'),
        text: g(
          '인도네시아어에는 묵음이 없어요. 긴 단어도 두 글자씩 또박또박 끊고, 끝에서 둘째 음절만 살짝 길게 읽어 보세요: te-ri-ma ka-sih, se-la-mat pa-gi!',
          'Indonesian has no silent letters. Break long words into clean syllables and slightly lengthen the second-to-last syllable: se-KO-lah, te-ri-MA ka-sih!',
        ),
        ex: [w('terima kasih', '떼리마 까시흐', '감사합니다', 'thank you'), w('selamat pagi', '슬라맛 빠기', '좋은 아침', 'good morning'), w('sekolah', '스콜라흐', '학교', 'school')],
      },
    ],
    cards: [
      card('te-ri-ma', '떼-리-마', 'te-RI-ma', 'terima kasih', '끝에서 둘째 음절 "리"를 살짝 길게 읽어요.', 'Lightly stress the second-to-last syllable: te-RI-ma.', 'terima kasih', '떼리마 까시흐', '감사합니다', 'thank you'),
      card('se-la-mat', '슬-라-맛', 'se-LA-mat', 'selamat pagi', '첫 e는 가벼운 "으/어" 소리, LA를 또렷하게!', 'First "e" is light schwa; stress LA.', 'selamat pagi', '슬라맛 빠기', '좋은 아침', 'good morning'),
      card('se-ko-lah', '스-콜-라흐', 'se-KO-lah', 'sekolah', '끝의 h까지 숨결처럼 살짝 붙여 읽어요.', 'Stress KO and softly breathe the final h.', 'sekolah', '스콜라흐', '학교', 'school'),
      card('in-do-ne-si-a', '인-도-네-시-아', 'in-do-NE-si-a', 'Indonesia', '모든 모음을 하나도 빼놓지 않고 또박또박!', 'Pronounce every single vowel clearly!', 'Indonesia', '인도네시아', '인도네시아', 'Indonesia'),
    ],
    words: [w('terima kasih', '떼리마 까시흐', '감사합니다', 'thank you'), w('selamat pagi', '슬라맛 빠기', '좋은 아침', 'good morning'), w('sekolah', '스콜라흐', '학교', 'school'), w('Indonesia', '인도네시아', '인도네시아', 'Indonesia')],
    picks: [
      { q: g('인도네시아어 강세는 보통 어느 음절에 올까요?', 'Where does stress usually fall in Indonesian words?'), opts: [g('끝에서 둘째 음절 (se-KO-lah)', 'Second-to-last syllable (se-KO-lah)'), g('항상 첫 번째 음절', 'Always the first syllable'), g('항상 마지막 음절', 'Always the last syllable'), g('무작위로 바뀜', 'Randomly changes')] },
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: ID_ALPHA_TEST,
    kind: 'test',
    title: g('알파벳·발음 마스터 시험', 'Alphabet & Reading Test'),
    cards: [],
    words: [],
    rules: [],
    picks: [],
    size: 12,
    maxWrong: 2,
  },
];

export const idAlphaNodeById = (id: string) => ID_ALPHA_NODES.find((n) => n.id === id);
export const nextIdAlphaNode = (p: AlphaProgress) => ID_ALPHA_NODES.find((n) => !p.done.includes(n.id)) ?? null;

export type AlphaQ =
  | { kind: 'match'; cards: AlphaCard[] }
  | { kind: 'listen'; card: AlphaCard; opts: AlphaCard[]; answer: number }
  | { kind: 'read'; card: AlphaCard; opts: AlphaCard[]; answer: number }
  | { kind: 'word'; word: AlphaWord; opts: AlphaWord[]; answer: number }
  | { kind: 'pick'; pick: AlphaPick; opts: G[]; answer: number };

const ALL_CARDS = ID_ALPHA_NODES.flatMap((n) => n.cards);
const allWords = () => ID_ALPHA_NODES.flatMap((n) => n.words);

export function buildIdAlphaQuiz(node: AlphaNode): AlphaQ[] {
  const cardPool = ALL_CARDS;
  const wordPool = allWords();
  const pickCards = (right: AlphaCard, pool: AlphaCard[]) => {
    const wrong = shuffle(pool.filter((x) => x.letter !== right.letter)).slice(0, 3);
    const { options: opts, answer } = shuffleOptions([right, ...wrong], 0);
    return { opts, answer };
  };
  const pickWords = (right: AlphaWord, pool: AlphaWord[]) => {
    const wrong = shuffle(pool.filter((x) => x.t !== right.t)).slice(0, 3);
    const { options: opts, answer } = shuffleOptions([right, ...wrong], 0);
    return { opts, answer };
  };

  if (node.kind === 'test') {
    const picks = ID_ALPHA_NODES.flatMap((n) => n.picks).map((p): AlphaQ => {
      const { options: opts, answer } = shuffleOptions(p.opts, 0);
      return { kind: 'pick', pick: p, opts, answer };
    });
    const cs = shuffle(cardPool);
    const ws = shuffle(wordPool);
    const qs: AlphaQ[] = [
      ...picks,
      ...cs.slice(0, 4).map((c): AlphaQ => ({ kind: 'read', card: c, ...pickCards(c, cardPool) })),
      ...cs.slice(4, 7).map((c): AlphaQ => ({ kind: 'listen', card: c, ...pickCards(c, cardPool) })),
      ...ws.slice(0, 4).map((x): AlphaQ => ({ kind: 'word', word: x, ...pickWords(x, wordPool) })),
    ];
    return shuffle(qs).slice(0, node.size);
  }

  const localCards = node.cards.length >= 4 ? node.cards : cardPool;
  const localWords = node.words.length >= 4 ? node.words : wordPool;
  const out: AlphaQ[] = [];
  if (node.cards.length >= 3) out.push({ kind: 'match', cards: shuffle(node.cards).slice(0, 5) });
  for (const c of shuffle(node.cards).slice(0, 4)) out.push({ kind: 'read', card: c, ...pickCards(c, localCards) });
  for (const c of shuffle(node.cards).slice(0, 3)) out.push({ kind: 'listen', card: c, ...pickCards(c, localCards) });
  for (const p of node.picks) {
    const { options: opts, answer } = shuffleOptions(p.opts, 0);
    out.push({ kind: 'pick', pick: p, opts, answer });
  }
  for (const x of shuffle(node.words).slice(0, 3)) out.push({ kind: 'word', word: x, ...pickWords(x, localWords) });
  return out;
}
