// Chinese basics shared by both tracks (General & HSK 1): pinyin, tones, tone sandhi, tone drills, strokes and 20 basic characters.
// Sources: "중국어 공통 기초: 병음·성조 발음 집중 & 기본 한자", "중국어 비기너 성조 집중 트레이닝 풀세트".
// A lesson may set its own progress id: the tone drills were added later, before the characters lesson.
// The sentence builder here builds pinyin from syllables, so each unit sets buildQ / fillQ.
import type { Build, Fill, G, Phrase, Speak, Unit, Word } from '../content';

export type Lesson = Omit<Unit, 'id' | 'label'>;

const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), pron: g('pronoun', '대명사'), adj: g('adjective', '형용사'),
  num: g('number', '수사'), phrase: g('phrase', '표현'), char: g('character', '한자'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

const buildPinyin = g('Build the pinyin:', '병음을 완성하세요:');
const buildSound = g('Build how it is really pronounced:', '실제 발음을 만들어 보세요:');

export const ZH_BASICS: (Lesson & { id?: string })[] = [
  /* ---------- 1. initials ---------- */
  {
    title: g('Initials: breath & tongue position', '성모: 바람 세기와 혀 위치'),
    chapterTitle: '声母 · 성모',
    words: [
      W('八', 'bā', 'eight', '여덟, 8', pos.num), W('大', 'dà', 'big', '크다', pos.adj),
      W('他', 'tā', 'he', '그', pos.pron), W('吃', 'chī', 'to eat', '먹다', pos.verb),
      W('书', 'shū', 'book', '책'), W('人', 'rén', 'person', '사람'),
    ],
    listen: [
      P('八', 'bā', 'eight (b: soft, no puff)', '여덟 (b: 약하게)'), P('趴', 'pā', 'to lie on your front (p: puff of air)', '엎드리다 (p: 강하게)'),
      P('早', 'zǎo', 'early (z: soft)', '이르다 (z: 약하게)'), P('草', 'cǎo', 'grass (c: puff of air)', '풀 (c: 강하게)'),
    ],
    buildQ: buildPinyin,
    builds: [
      build('中国 (China)', '中国 (중국)', ['Zhōng', 'guó'], ['Zōng', 'kuó']),
      build('老师 (teacher)', '老师 (선생님)', ['lǎo', 'shī'], ['sī', 'nǎo']),
    ],
    fillQ: g('Pick the first sound you hear (curled tongue: zh · ch / flat tongue: z · c):', '들리는 첫소리를 고르세요 (혀를 말면 zh · ch / 혀를 펴면 z · c):'),
    fill: fill([null, 'ī 知 · ', null, 'ī 吃'], ['zh', 'ch'], ['z', 'c']),
    bubble: P('跟我读！', 'Gēn wǒ dú!', 'Read after me!', '따라 읽으세요!'),
    dialogue: [
      A('跟我读：八。', 'Gēn wǒ dú: bā.', 'Read after me: bā (eight).', '따라 읽으세요: bā (여덟).'),
      B('八！', 'Bā!', 'Bā!', 'Bā!'),
      A('很好！再说一遍：大、他。', 'Hěn hǎo! Zài shuō yí biàn: dà, tā.', 'Very good! Once more: dà, tā.', '아주 좋아요! 한 번 더: dà, tā.'),
      B('大、他！', 'Dà, tā!', 'Dà, tā!', 'Dà, tā!'),
    ],
    q: g('Which word did the teacher read first?', '선생님이 처음 읽은 단어는?'),
    speaks: [
      speak(['八、', '趴、', '大、', '他'], 'bā · pā · dà · tā', 'Soft vs. strong breath', '약하게 vs 강하게'),
      speak(['中、', '吃、', '书、', '人'], 'zhōng · chī · shū · rén', 'Curl your tongue: zh ch sh r', '혀를 말아서: zh ch sh r'),
    ],
    notes: [
      {
        h: g('Soft vs. strong breath (say each pair 5 times)', '무기음 vs 유기음 (5번씩 소리 내기)'),
        items: [
          N('b ↔ p · bā 八 / pā 趴', 'b soft (close to ㅃ) · p with a puff of air (ㅍ)', 'b는 ㅃ에 가깝게 · p는 휴지가 흔들릴 만큼 ㅍ'),
          N('d ↔ t · dà 大 / tā 他', 'd soft (ㄸ) · t strong (ㅌ)', 'd는 ㄸ에 가깝게 · t는 ㅌ'),
          N('g ↔ k · gāo 高 / kāi 开', 'g soft (ㄲ) · k strong (ㅋ)', 'g는 ㄲ에 가깝게 · k는 ㅋ'),
          N('z ↔ c · zǎo 早 / cǎo 草', 'z soft (ㅉ) · c strong (ㅊ)', 'z는 ㅉ에 가깝게 · c는 ㅊ'),
          N('zh ↔ ch · zhī 知 / chī 吃', 'tongue curled: soft ㅉ · strong ㅊ', '혀를 말아 ㅉ · ㅊ'),
          N('j ↔ q · jiào 叫 / qián 钱', 'tongue flat on the palate: soft ㅉ · strong ㅊ', '혀를 입천장에 붙여 ㅉ · ㅊ'),
        ],
      },
      {
        h: g('Where the tongue goes', '혀의 위치'),
        items: [
          N('zh ch sh r · zhōng 中 · chī 吃 · shū 书 · rén 人', 'Curl the tongue back', '혀를 말아서'),
          N('z c s · zài 在 · cài 菜 · suì 岁', 'Flat tongue behind the top teeth', '혀를 펴서 윗니 뒤에'),
          N('j q x · jiā 家 · qù 去 · xiè 谢', 'Pull the corners of your mouth back', '입꼬리를 당겨서'),
        ],
      },
    ],
  },
  /* ---------- 2. finals & spelling ---------- */
  {
    title: g('Finals & spelling rules', '운모와 표기 규칙'),
    chapterTitle: '韵母 · 운모',
    words: [
      W('去', 'qù', 'to go', '가다', pos.verb), W('学', 'xué', 'to study', '배우다', pos.verb),
      W('六', 'liù', 'six', '여섯, 6', pos.num), W('贵', 'guì', 'expensive', '비싸다', pos.adj),
      W('牛', 'niú', 'cow', '소'), W('春', 'chūn', 'spring', '봄'),
    ],
    listen: [
      P('山', 'shān', 'mountain (-n)', '산 (-n)'), P('上', 'shàng', 'up, on (-ng)', '위 (-ng)'),
      P('新', 'xīn', 'new (-n)', '새롭다 (-n)'), P('星', 'xīng', 'star (-ng)', '별 (-ng)'),
    ],
    buildQ: buildPinyin,
    builds: [
      build('学校 (school)', '学校 (학교)', ['xué', 'xiào'], ['xüé', 'shué']),
      build('牛奶 (milk)', '牛奶 (우유)', ['niú', 'nǎi'], ['nióu', 'nái']),
    ],
    fillQ: g('Fill in the finals (remember the spelling rules):', '운모를 채우세요 (표기 규칙 주의):'),
    fill: fill(['q', null, ' 去 · l', null, ' 六'], ['ù', 'iù'], ['ü', 'iòu']),
    bubble: P('我去学汉语！', 'Wǒ qù xué Hànyǔ!', "I'm going to study Chinese!", '중국어 배우러 가요!'),
    dialogue: [
      A('你去学校吗？', 'Nǐ qù xuéxiào ma?', 'Are you going to school?', '학교에 가요?'),
      B('去！我去学汉语。', 'Qù! Wǒ qù xué Hànyǔ.', "Yes! I'm going to study Chinese.", '네! 중국어 배우러 가요.'),
    ],
    q: g('What does 去 (qù) mean?', '去(qù)는 무슨 뜻이에요?'),
    speaks: [
      speak(['山、', '上、', '新、', '星'], 'shān · shàng · xīn · xīng', '-n (tongue tip up) vs -ng (back of the throat)', '-n(혀끝) vs -ng(목 안쪽)'),
      speak(['去、', '学、', '六、', '贵'], 'qù · xué · liù · guì', 'qù / xué: the u sounds like ü', 'qù / xué의 u는 ü(위) 소리'),
    ],
    notes: [
      {
        h: g('Simple & nasal finals', '단운모와 비음 운모'),
        items: [
          N('a · o · e · i · u · ü', 'Simple finals. e sounds like 으어; ü: round your lips and say 이', '단운모. e는 "으어", ü는 입술을 오므리고 "이"'),
          N('-n · an 安 · en 恩 · in 因', 'Front nasal: tongue tip touches the gum ridge', '앞비음: 혀끝이 윗잇몸에 닿음'),
          N('-ng · ang 昂 · eng 亨 · ing 英 · ong 翁', 'Back nasal: resonates in the back of the throat', '뒷비음: 목구멍 안쪽에서 울림'),
        ],
      },
      {
        h: g('Spelling rules', '표기 규칙'),
        items: [
          N('i + o + u → iu · niú, liù', 'Written iu after an initial', '성모 뒤에서 iu로 줄여 써요'),
          N('u + e + i → ui · duì, guì, huì', 'Written ui after an initial', '성모 뒤에서 ui로 줄여 써요'),
          N('u + e + n → un · lún, chūn', 'Written un after an initial', '성모 뒤에서 un으로 줄여 써요'),
          N('j q x + ü → u · qù 去 · jū 居 · xué 学', 'The dots are dropped, but it is still pronounced ü', '점은 빼지만 발음은 무조건 ü(위)'),
        ],
      },
    ],
  },
  /* ---------- 3. tones ---------- */
  {
    title: g('Four tones & the neutral tone', '4성과 경성'),
    chapterTitle: '声调 · 성조',
    words: [
      W('妈', 'mā', 'mom (1st tone)', '엄마 (1성)'), W('麻', 'má', 'hemp (2nd tone)', '삼 (2성)'),
      W('马', 'mǎ', 'horse (3rd tone)', '말 (3성)'), W('骂', 'mà', 'to scold (4th tone)', '꾸짖다 (4성)', pos.verb),
      W('今天', 'jīntiān', 'today', '오늘'), W('明天', 'míngtiān', 'tomorrow', '내일'),
    ],
    listen: [
      P('妈', 'mā', 'mom — high and flat', '엄마 — 높고 평평하게'), P('麻', 'má', 'hemp — rising', '삼 — 올라가게'),
      P('马', 'mǎ', 'horse — low, then up a little', '말 — 낮게 깔았다 살짝 올리기'), P('骂', 'mà', 'to scold — falling', '꾸짖다 — 위에서 아래로'),
    ],
    buildQ: buildPinyin,
    builds: [
      build('明天 (tomorrow) · 2nd + 1st tone', '明天 (내일) · 2성 + 1성', ['míng', 'tiān'], ['mǐng', 'tiàn']),
      build('汉字 (Chinese characters) · 4th + 4th tone', '汉字 (한자) · 4성 + 4성', ['Hàn', 'zì'], ['Hán', 'zí']),
    ],
    fillQ: g('Fill in the tone marks:', '성조 부호를 채우세요:'),
    fill: fill(['m', null, ' 妈 · m', null, ' 马'], ['ā', 'ǎ'], ['á', 'à']),
    bubble: P('妈妈！', 'Māma!', 'Mom!', '엄마!'),
    dialogue: [
      A('妈妈，今天你去商店吗？', 'Māma, jīntiān nǐ qù shāngdiàn ma?', 'Mom, are you going to the shop today?', '엄마, 오늘 가게에 가요?'),
      B('不去，我明天去。', 'Bú qù, wǒ míngtiān qù.', "No, I'll go tomorrow.", '아니, 내일 갈 거야.'),
    ],
    q: g('Who is A talking to?', 'A는 누구에게 말하고 있어요?'),
    speaks: [
      speak(['妈、', '麻、', '马、', '骂'], 'mā · má · mǎ · mà', 'Tones 1 · 2 · 3 · 4', '1성 · 2성 · 3성 · 4성'),
      speak(['妈妈、', '爸爸、', '谢谢、', '朋友'], 'māma · bàba · xièxie · péngyou', 'Neutral tone: short and light', '경성: 짧고 가볍게'),
    ],
    notes: [
      {
        h: g('The four tones', '4성'),
        items: [
          N('1st · ā (55) · mā 妈', 'High and flat — hold it like "sol~"', '높고 평평하게 (솔~ 높이 유지)'),
          N('2nd · á (35) · má 麻', 'Rises quickly, like asking "huh?"', '확 올라가게 (질문하듯 "어?")'),
          N('3rd · ǎ (214) · mǎ 马', 'Go as low as you can, then up a little', '가장 낮게 깔았다가 살짝 올리기'),
          N('4th · à (51) · mà 骂', 'Drop sharply from high to low', '위에서 아래로 강하게 떨어뜨리기'),
          N('neutral · māma · bàba · xièxie · péngyou', 'No mark: short and light after the syllable before it', '표시 없음: 앞 글자 뒤에 짧고 가볍게'),
        ],
      },
      {
        h: g('Tone pairs — shadow 5 minutes a day', '성조 조합 — 매일 5분 쉐도잉'),
        items: [
          N('1+1 今天 jīntiān · 1+2 中国 Zhōngguó', 'today · China', '오늘 · 중국'),
          N('1+3 书本 shūběn · 1+4 商店 shāngdiàn', 'book · shop', '책 · 상점'),
          N('2+1 明天 míngtiān · 2+2 同学 tóngxué', 'tomorrow · classmate', '내일 · 동창'),
          N('2+3 牛奶 niúnǎi · 2+4 学校 xuéxiào', 'milk · school', '우유 · 학교'),
          N('3+1 老师 lǎoshī · 3+2 美国 Měiguó', 'teacher · the USA', '선생님 · 미국'),
          N('4+1 汽车 qìchē · 4+4 再见 zàijiàn · 4+4 汉字 Hànzì', 'car · goodbye · Chinese characters', '자동차 · 안녕 · 한자'),
        ],
      },
    ],
  },
  /* ---------- 4. tone sandhi ---------- */
  {
    title: g('Tone changes (tone sandhi)', '성조 변화 3대 규칙'),
    chapterTitle: '变调 · 성조 변화',
    words: [
      W('你好', 'nǐ hǎo', 'hello', '안녕하세요', pos.phrase), W('很好', 'hěn hǎo', 'very good', '아주 좋다', pos.phrase),
      W('水果', 'shuǐguǒ', 'fruit', '과일'), W('不是', 'bú shì', 'is not', '아니다', pos.phrase),
      W('一块', 'yí kuài', 'one kuai (yuan)', '1위안', pos.phrase), W('一天', 'yì tiān', 'one day', '하루', pos.phrase),
    ],
    listen: [
      P('不是', 'bú shì', 'is not', '아니다'), P('不客气', 'bú kèqi', "you're welcome", '천만에요'),
      P('一天', 'yì tiān', 'one day', '하루'), P('一块', 'yí kuài', 'one kuai', '1위안'),
    ],
    buildQ: buildSound,
    builds: [
      build('你好 (hello) · 3 + 3', '你好 (안녕하세요) · 3성 + 3성', ['ní', 'hǎo'], ['nǐ', 'hāo']),
      build('不是 (is not) · 不 + 4th tone', '不是 (아니다) · 不 + 4성', ['bú', 'shì'], ['bù', 'sì']),
    ],
    fillQ: g('How is 一 pronounced here?', '여기서 一는 어떻게 읽어요?'),
    fill: fill(['一块 → ', null, ' kuài · 一天 → ', null, ' tiān'], ['yí', 'yì'], ['yī', 'yǐ']),
    bubble: P('你好！', 'Nǐ hǎo! (ní hǎo)', 'Hello!', '안녕하세요!'),
    dialogue: [
      A('你好！你好吗？', 'Nǐ hǎo! Nǐ hǎo ma?', 'Hello! How are you?', '안녕하세요! 잘 지내요?'),
      B('我很好！谢谢！', 'Wǒ hěn hǎo! Xièxie!', "I'm very well! Thanks!", '아주 잘 지내요! 고마워요!'),
      A('这个水果一块。', 'Zhège shuǐguǒ yí kuài.', 'This fruit is one kuai.', '이 과일은 1위안이에요.'),
      B('不贵！', 'Bú guì!', 'Not expensive!', '안 비싸네요!'),
    ],
    q: g('How does A greet B?', 'A는 B에게 어떻게 인사해요?'),
    speaks: [
      speak(['你好、', '很好、', '水果'], 'ní hǎo · hén hǎo · shuíguǒ', '3 + 3 → 2 + 3', '3성 + 3성 → 2성 + 3성'),
      speak(['不是、', '不会、', '一块、', '一起'], 'bú shì · bú huì · yí kuài · yìqǐ', '不 and 一 change their tone', '不와 一의 성조 변화'),
    ],
    notes: [
      {
        h: g('Rule 1 · 3 + 3 → 2 + 3', '규칙 1 · 3성 + 3성 → 2성 + 3성'),
        items: [
          N('你好 nǐ hǎo → [ní hǎo]', 'Written 3+3, said 2+3', '표기는 3+3 그대로, 발음은 2+3'),
          N('很好 hěn hǎo → [hén hǎo] · 水果 shuǐguǒ → [shuíguǒ]', 'Same rule', '같은 규칙'),
        ],
      },
      {
        h: g('Rule 2 · 不 bù', '규칙 2 · 不 bù'),
        items: [N('不是 [bú shì] · 不客气 [bú kèqi] · 不会 [bú huì]', 'Before a 4th tone, 不 is said bú (2nd tone)', '뒤에 4성이 오면 bú(2성)로 발음')],
      },
      {
        h: g('Rule 3 · 一 yī', '규칙 3 · 一 yī'),
        items: [
          N('一天 yì tiān · 一年 yì nián · 一点儿 yìdiǎnr · 一起 yìqǐ', 'Before 1st, 2nd or 3rd tones: yì (4th)', '뒤에 1·2·3성이 오면 yì(4성)'),
          N('一块 yí kuài', 'Before a 4th tone: yí (2nd)', '뒤에 4성이 오면 yí(2성)'),
        ],
      },
    ],
  },
  /* ---------- 5. tone minimal pairs ---------- */
  {
    id: 'basics6',
    title: g('Same pinyin, different tone: minimal pairs', '같은 병음, 다른 성조: 최소 대립쌍'),
    chapterTitle: '四声对比 · 성조 대립쌍',
    words: [
      W('糖', 'táng', 'sugar, candy (2nd tone)', '설탕, 사탕 (2성)'), W('汤', 'tāng', 'soup (1st tone)', '국, 수프 (1성)'),
      W('躺', 'tǎng', 'to lie down (3rd tone)', '눕다 (3성)', pos.verb), W('烫', 'tàng', 'scalding hot (4th tone)', '뜨겁다 (4성)', pos.adj),
      W('买', 'mǎi', 'to buy (3rd tone)', '사다 (3성)', pos.verb), W('卖', 'mài', 'to sell (4th tone)', '팔다 (4성)', pos.verb),
    ],
    listen: [
      P('书', 'shū', 'book — high and flat', '책 — 높고 평평하게'), P('熟', 'shú', 'familiar, ripe — rising', '익숙하다 — 빠르게 상승'),
      P('数', 'shǔ', 'to count — low and deep', '세다 — 낮고 깊게'), P('树', 'shù', 'tree — strong fall', '나무 — 강하게 하강'),
    ],
    buildQ: buildPinyin,
    builds: [
      build('眼镜 (glasses) · 3rd + 4th tone', '眼镜 (안경) · 3성 + 4성', ['yǎn', 'jìng'], ['yán', 'jīng']),
      build('水饺 (boiled dumplings) · written 3rd + 3rd', '水饺 (물만두) · 표기는 3성 + 3성', ['shuǐ', 'jiǎo'], ['shuì', 'jiào']),
    ],
    fillQ: g('Fill in the tone marks (buy vs. sell):', '성조 부호를 채우세요 (사다 vs 팔다):'),
    fill: fill(['m', null, ' 买 (buy) · m', null, ' 卖 (sell)'], ['ǎi', 'ài'], ['āi', 'ái']),
    bubble: P('我想买糖！', 'Wǒ xiǎng mǎi táng!', 'I want to buy candy!', '사탕 사고 싶어요!'),
    dialogue: [
      A('你想买什么？汤吗？', 'Nǐ xiǎng mǎi shénme? Tāng ma?', 'What do you want to buy? Soup?', '뭐 사고 싶어요? 국이요?'),
      B('不买汤，我想买糖！', 'Bù mǎi tāng, wǒ xiǎng mǎi táng!', 'Not soup — I want to buy candy!', '국 말고요, 사탕 사고 싶어요!'),
      A('好！小心，这个汤很烫。', 'Hǎo! Xiǎoxīn, zhège tāng hěn tàng.', 'OK! Careful, this soup is very hot.', '좋아요! 조심해요, 이 국 아주 뜨거워요.'),
      B('谢谢！', 'Xièxie!', 'Thanks!', '고마워요!'),
    ],
    q: g('What does B want to buy?', 'B는 무엇을 사고 싶어요?'),
    speaks: [
      speak(['汤、', '糖、', '躺、', '烫'], 'tāng · táng · tǎng · tàng', 'soup · candy · lie down · hot', '국 · 사탕 · 눕다 · 뜨겁다'),
      speak(['八、', '拔、', '把、', '爸'], 'bā · bá · bǎ · bà', 'eight · pull · hold · dad', '여덟 · 뽑다 · 잡다 · 아빠'),
    ],
    notes: [
      {
        h: g('8 sets: keep your mouth the same, change only the pitch', '8세트: 입 모양은 그대로, 높낮이만 바꾸기'),
        items: [
          N('bā 八 · bá 拔 · bǎ 把 · bà 爸', 'eight · to pull · to hold · dad', '여덟 · 뽑다 · ~를/잡다 · 아빠'),
          N('tāng 汤 · táng 糖 · tǎng 躺 · tàng 烫', 'soup · candy · to lie down · scalding hot', '국 · 설탕/사탕 · 눕다 · 뜨겁다'),
          N('shī 诗 · shí 十 · shǐ 使 · shì 是', 'poem · ten · to make (sb do) · to be', '시 · 열 · 시키다 · ~이다'),
          N('fū 夫 · fú 福 · fǔ 斧 · fù 付', 'husband · luck · axe · to pay', '남편 · 복 · 도끼 · 지불하다'),
          N('wū 屋 · wú 无 · wǔ 五 · wù 物', 'house · without · five · thing', '집 · 없다 · 다섯 · 물건'),
          N('yū 淤 · yú 鱼 · yǔ 雨 · yù 玉', 'silted up · fish · rain · jade', '막히다 · 물고기 · 비 · 옥'),
          N('shū 书 · shú 熟 · shǔ 数 · shù 树', 'book · familiar · to count · tree', '책 · 익숙하다 · 세다 · 나무'),
          N('yī 一 · yí 姨 · yǐ 椅 · yì 易', 'one · aunt · chair · easy', '하나 · 이모 · 의자 · 쉽다'),
        ],
      },
      {
        h: g('The pairs beginners mix up most', '가장 헷갈리는 성조 쌍'),
        items: [
          N('2nd vs 3rd · fáng 房 / fǎng 访 · má 麻 / mǎ 马', '2nd just rises; 3rd dips low first · room / visit · hemp / horse', '2성은 바로 올리고, 3성은 눌렀다 올리기 · 방/방문하다 · 삼/말'),
          N('2nd vs 3rd · yí 移 / yǐ 椅 · niú 牛 / niǔ 扭', 'to move / chair · cow / to twist', '옮기다/의자 · 소/비틀다'),
          N('1st vs 4th · gāo 高 / gào 告 · dōng 东 / dòng 动', '1st stays high; 4th drops hard · tall / to tell · east / to move', '1성은 높게 유지, 4성은 뚝 떨어뜨리기 · 높다/알리다 · 동쪽/움직이다'),
          N('1st vs 4th · chē 车 / chè 撤 · sān 三 / sàn 散', 'car / to withdraw · three / to scatter', '차/철수하다 · 셋/흩어지다'),
          N('3rd vs 4th · mǎi 买 / mài 卖', 'to buy / to sell', '사다/팔다'),
          N('睡觉 shuìjiào (4+4) / 水饺 shuǐjiǎo → [shuíjiǎo]', 'to sleep / boiled dumplings', '잠자다 / 물만두'),
          N('眼睛 yǎnjing (3+neutral) / 眼镜 yǎnjìng (3+4)', 'eyes / glasses', '눈 / 안경'),
        ],
      },
      {
        h: g('Quick check', '실전 체크 퀴즈'),
        items: [
          N('我吃了十个糖。', '"ten" and "candy"? → shí (2nd) + táng (2nd)', '"열"과 "사탕"의 성조는? → shí(2성) + táng(2성)'),
          N('五 · 雨', '"five" and "rain"? → wǔ (3rd) + yǔ (3rd)', '"다섯"과 "비"의 성조는? → wǔ(3성) + yǔ(3성)'),
        ],
      },
    ],
  },
  /* ---------- 6. 16 two-syllable tone patterns ---------- */
  {
    id: 'basics7',
    title: g('Two-syllable rhythm: all 16 tone patterns', '2음절 성조 조합 16가지 리듬'),
    chapterTitle: '双音节声调 · 2음절 리듬',
    words: [
      W('米饭', 'mǐfàn', 'cooked rice (3+4)', '밥 (3+4)'), W('咖啡', 'kāfēi', 'coffee (1+1)', '커피 (1+1)'),
      W('牛奶', 'niúnǎi', 'milk (2+3)', '우유 (2+3)'), W('手机', 'shǒujī', 'mobile phone (3+1)', '휴대폰 (3+1)'),
      W('电脑', 'diànnǎo', 'computer (4+3)', '컴퓨터 (4+3)'), W('苹果', 'píngguǒ', 'apple (2+3)', '사과 (2+3)'),
    ],
    listen: [
      P('飞机', 'fēijī', 'airplane · 1 + 1', '비행기 · 1+1'), P('学习', 'xuéxí', 'to study · 2 + 2', '공부하다 · 2+2'),
      P('可以', 'kěyǐ → [kéyǐ]', 'can, may · 3 + 3 → 2 + 3', '가능하다 · 3+3 → 2+3'), P('现在', 'xiànzài', 'now · 4 + 4', '지금 · 4+4'),
    ],
    buildQ: buildPinyin,
    builds: [
      build('银行 (bank) · 2nd + 2nd tone', '银行 (은행) · 2성 + 2성', ['yín', 'háng'], ['yǐn', 'hàng']),
      build('面包 (bread) · 4th + 1st tone', '面包 (빵) · 4성 + 1성', ['miàn', 'bāo'], ['mián', 'bào']),
    ],
    fillQ: g('Fill in the tone marks · 老师 (3 + 1):', '성조 부호를 채우세요 · 老师 (3+1):'),
    fill: fill(['l', null, 'osh', null, ' 老师'], ['ǎ', 'ī'], ['á', 'ì']),
    bubble: P('你想吃什么？', 'Nǐ xiǎng chī shénme?', 'What would you like to eat?', '뭐 먹고 싶어요?'),
    dialogue: [
      A('你想吃什么？', 'Nǐ xiǎng chī shénme?', 'What would you like to eat?', '뭐 먹고 싶어요?'),
      B('我想吃米饭。', 'Wǒ xiǎng chī mǐfàn.', "I'd like some rice.", '밥 먹고 싶어요.'),
      A('喝什么？咖啡还是牛奶？', 'Hē shénme? Kāfēi háishi niúnǎi?', 'And to drink? Coffee or milk?', '마실 건요? 커피 아니면 우유?'),
      B('牛奶，谢谢！', 'Niúnǎi, xièxie!', 'Milk, thanks!', '우유요, 고마워요!'),
    ],
    q: g('What does B want to eat?', 'B는 무엇을 먹고 싶어요?'),
    speaks: [
      speak(['飞机、', '中国、', '喝水、', '工作'], 'fēijī · Zhōngguó · hē shuǐ · gōngzuò', '1st tone + 1 · 2 · 3 · 4', '1성 + 1·2·3·4성'),
      speak(['面包、', '问题、', '电脑、', '再见'], 'miànbāo · wèntí · diànnǎo · zàijiàn', '4th tone + 1 · 2 · 3 · 4', '4성 + 1·2·3·4성'),
    ],
    notes: [
      {
        h: g('1st + □', '1성 + □'),
        items: [
          N('1+1 飞机 fēijī · 今天 jīntiān · 咖啡 kāfēi', 'airplane · today · coffee', '비행기 · 오늘 · 커피'),
          N('1+2 中国 Zhōngguó · 当然 dāngrán', 'China · of course', '중국 · 물론'),
          N('1+3 喝水 hē shuǐ · 开始 kāishǐ', 'drink water · to start', '물을 마시다 · 시작하다'),
          N('1+4 工作 gōngzuò · 医院 yīyuàn', 'to work · hospital', '일하다 · 병원'),
        ],
      },
      {
        h: g('2nd + □', '2성 + □'),
        items: [
          N('2+1 明天 míngtiān · 时间 shíjiān', 'tomorrow · time', '내일 · 시간'),
          N('2+2 学习 xuéxí · 银行 yínháng', 'to study · bank', '공부하다 · 은행'),
          N('2+3 牛奶 niúnǎi · 苹果 píngguǒ', 'milk · apple', '우유 · 사과'),
          N('2+4 原谅 yuánliàng · 实践 shíjiàn', 'to forgive · practice', '용서하다 · 실천'),
        ],
      },
      {
        h: g('3rd + □ (the first 3rd tone stays low: a "half 3rd")', '3성 + □ (앞의 3성은 반3성으로 낮게만 깔기)'),
        items: [
          N('3+1 老师 lǎoshī · 手机 shǒujī', 'teacher · mobile phone', '선생님 · 휴대폰'),
          N('3+2 美国 Měiguó · 旅行 lǚxíng', 'the USA · to travel', '미국 · 여행하다'),
          N('3+3 可以 kěyǐ → [kéyǐ] · 手表 shǒubiǎo → [shóubiǎo]', 'can · wristwatch (said 2 + 3)', '가능하다 · 손목시계 (2+3으로 발음)'),
          N('3+4 米饭 mǐfàn · 以后 yǐhòu', 'cooked rice · after', '밥 · 이후'),
        ],
      },
      {
        h: g('4th + □', '4성 + □'),
        items: [
          N('4+1 面包 miànbāo · 电车 diànchē', 'bread · tram', '빵 · 전차'),
          N('4+2 问题 wèntí · 大学 dàxué', 'question · university', '문제 · 대학교'),
          N('4+3 电脑 diànnǎo · 代码 dàimǎ', 'computer · code', '컴퓨터 · 코드'),
          N('4+4 现在 xiànzài · 电话 diànhuà · 再见 zàijiàn', 'now · telephone · goodbye', '지금 · 전화 · 안녕히 가세요'),
        ],
      },
    ],
  },
  /* ---------- 7. tone drills, neutral tone & shadowing ---------- */
  {
    id: 'basics8',
    title: g('Tone drills: sandhi, neutral tone & shadowing', '성조 실전 드릴: 변조·경성·쉐도잉'),
    chapterTitle: '声调实战 · 성조 실전',
    words: [
      W('水饺', 'shuǐjiǎo', 'boiled dumplings', '물만두'), W('东西', 'dōngxi', 'thing, stuff (neutral tone)', '물건 (경성)'),
      W('厉害', 'lìhai', 'amazing, awesome (neutral tone)', '대단하다 (경성)', pos.adj), W('一样', 'yíyàng', 'the same', '같다', pos.adj),
      W('有意思', 'yǒu yìsi', 'interesting', '재미있다', pos.phrase), W('一起', 'yìqǐ', 'together', '같이'),
    ],
    listen: [
      P('我很好', 'wǒ hěn hǎo → [wó hén hǎo]', "I'm fine · 3 + 3 + 3", '나 잘 지내 · 3성 연속'),
      P('我想买', 'wǒ xiǎng mǎi → [wó xiáng mǎi]', 'I want to buy · 3 + 3 + 3', '나 사고 싶어 · 3성 연속'),
      P('不要', 'bú yào', "don't want · 不 + 4th tone", '원하지 않다 · 不 + 4성'),
      P('一个', 'yí gè', 'one (of something) · 一 + 4th tone', '한 개 · 一 + 4성'),
    ],
    buildQ: buildSound,
    builds: [
      build('我很好 (I\'m fine) · 3 + 3 + 3', '我很好 (나 잘 지내) · 3성 + 3성 + 3성', ['wó', 'hén', 'hǎo'], ['wǒ', 'hěn']),
      build('一年 (one year) · 一 + 2nd tone', '一年 (1년) · 一 + 2성', ['yì', 'nián'], ['yí', 'yī']),
    ],
    fillQ: g('How is 不 pronounced here?', '여기서 不는 어떻게 읽어요?'),
    fill: fill(['不忙 → ', null, ' máng · 不去 → ', null, ' qù'], ['bù', 'bú'], ['bū', 'bǔ']),
    bubble: P('明天一起去吃水饺吧！', 'Míngtiān yìqǐ qù chī shuǐjiǎo ba!', "Let's go eat dumplings together tomorrow!", '내일 같이 물만두 먹으러 가자!'),
    dialogue: [
      A('明天我们一起去吃水饺吧！', 'Míngtiān wǒmen yìqǐ qù chī shuǐjiǎo ba!', "Let's go eat dumplings together tomorrow!", '내일 우리 같이 물만두 먹으러 가자!'),
      B('好啊！那家的水饺很厉害。', 'Hǎo a! Nà jiā de shuǐjiǎo hěn lìhai.', "Sure! That place's dumplings are amazing.", '좋아! 그 집 물만두 정말 대단해.'),
      A('我们吃一样的？', 'Wǒmen chī yíyàng de?', 'Shall we have the same thing?', '우리 같은 거 먹을까?'),
      B('一样！明天见！', 'Yíyàng! Míngtiān jiàn!', 'The same! See you tomorrow!', '같은 걸로! 내일 봐!'),
    ],
    q: g('What will they eat tomorrow?', '두 사람은 내일 무엇을 먹을까요?'),
    speaks: [
      speak(['你好，', '我想买', '一杯', '咖啡。'], 'Nǐ hǎo, wǒ xiǎng mǎi yì bēi kāfēi. [Ní hǎo, wó xiáng mǎi…]', "Hello, I'd like to buy a cup of coffee.", '안녕하세요, 커피 한 잔 사고 싶어요.'),
      speak(['老师，', '今天的课', '很有意思！'], 'Lǎoshī, jīntiān de kè hěn yǒu yìsi! [hén yǒu yìsi]', "Teacher, today's class was really interesting!", '선생님, 오늘 수업 정말 재미있어요!'),
    ],
    notes: [
      {
        h: g('Rule 1 · three or more 3rd tones in a row', '규칙 1 · 3성이 3개 이상 이어질 때'),
        items: [
          N('我很好 wǒ hěn hǎo → [wó hén hǎo] or [wǒ hén hǎo]', 'Said 2+2+3, or half-3rd + 2 + 3', '2+2+3 또는 반3성+2+3으로 발음'),
          N('我想买 wǒ xiǎng mǎi → [wó xiáng mǎi]', 'Only the last 3rd tone stays a full 3rd', '마지막 3성만 온전한 3성'),
        ],
      },
      {
        h: g('Rule 2 · 不 bù', '규칙 2 · 不 bù'),
        items: [
          N('不吃 bù chī · 不忙 bù máng · 不好 bù hǎo', 'Before 1st, 2nd or 3rd tones it stays bù (4th)', '뒤에 1·2·3성이 오면 그대로 bù(4성)'),
          N('不是 bú shì · 不要 bú yào · 不去 bú qù', 'Before a 4th tone it becomes bú (2nd)', '뒤에 4성이 오면 bú(2성)'),
        ],
      },
      {
        h: g('Rule 3 · 一 yī', '규칙 3 · 一 yī'),
        items: [
          N('一、二、三 yī, èr, sān · 第一 dì-yī', 'On its own, counting or in order: yī (1st)', '단독·숫자·순서일 때는 yī(1성)'),
          N('一天 yì tiān · 一年 yì nián · 一本 yì běn', 'Before 1st, 2nd or 3rd tones: yì (4th)', '뒤에 1·2·3성이 오면 yì(4성)'),
          N('一个 yí gè · 一样 yíyàng · 一次 yí cì', 'Before a 4th tone: yí (2nd)', '뒤에 4성이 오면 yí(2성)'),
        ],
      },
      {
        h: g('The neutral tone: drop the weight and length', '경성: 힘과 길이를 빼고 가볍게'),
        items: [
          N('妈妈 māma · 爸爸 bàba · 哥哥 gēge · 弟弟 dìdi', 'Family words', '가족 호칭'),
          N('东西 dōngxi (thing) / dōngxī (east and west)', 'The neutral tone changes the meaning', '경성이면 "물건", 1+1성이면 "동서"'),
          N('厉害 lìhai (amazing) / 利害 lìhài (interests)', 'Neutral vs 4+4', '경성이면 "대단하다", 4+4성이면 "이해관계"'),
          N('吗 ma · 呢 ne · 吧 ba · 了 le', 'Sentence particles are always light', '어기조사는 늘 가볍게: ~니? · ~는? · ~하자 · ~했다'),
        ],
      },
      {
        h: g('Shadowing: exaggerate the tones, 5 times each', '쉐도잉: 성조를 과장해서 5번씩'),
        items: [
          N('你好，我想买一杯咖啡。', '[Ní hǎo], [wó xiáng mǎi], yì bēi (yì before 1st), kāfēi (1+1)', '[Ní hǎo], [wó xiáng mǎi], yì bēi (변조), kāfēi (1+1)'),
          N('这个不是我的，是他的。', 'bú shì (2+4), wǒ de (half-3rd + neutral), tā de (1 + neutral)', 'bú shì (2+4), wǒ de (반3+경성), tā de (1+경성)'),
          N('明天我们一起去吃水饺吧！', 'Míngtiān (2+1), yìqǐ (4+3), [shuíjiǎo] (2+3)', 'Míngtiān (2+1), yìqǐ (4+3), [shuíjiǎo] (2+3)'),
          N('请问，这个苹果怎么卖？', 'Qǐngwèn (half-3rd + 4), píngguǒ (2+3), a clear 4th on mài', 'Qǐngwèn (반3+4), píngguǒ (2+3), mài는 확실한 4성'),
          N('老师，今天的课很有意思！', 'Lǎoshī (half-3rd + 1), jīntiān (1+1), [hén yǒu yìsi]', 'Lǎoshī (반3+1), jīntiān (1+1), [hén yǒu yìsi]'),
        ],
      },
    ],
  },
  /* ---------- 8. strokes & 20 characters ---------- */
  {
    id: 'basics5', // kept from when this was the 5th lesson, so saved progress still matches
    title: g('Strokes & 20 basic characters', '기본 획순과 기초 한자 20자'),
    chapterTitle: '汉字 · 한자',
    words: [
      W('山', 'shān', 'mountain', '산', pos.char), W('水', 'shuǐ', 'water', '물', pos.char),
      W('日', 'rì', 'sun, day', '해, 날', pos.char), W('月', 'yuè', 'moon, month', '달, 월', pos.char),
      W('口', 'kǒu', 'mouth', '입', pos.char), W('人', 'rén', 'person', '사람', pos.char),
    ],
    listen: [
      P('学校', 'xuéxiào', 'school', '학교'), P('老师', 'lǎoshī', 'teacher', '선생님'),
      P('谢谢', 'xièxie', 'thank you', '고마워요'), P('再见', 'zàijiàn', 'goodbye', '안녕히 가세요'),
    ],
    builds: [
      build("I'm Chinese.", '저는 중국 사람이에요.', ['我', '是', '中国', '人', '。'], ['大', '小']),
      build('This is water.', '이것은 물이에요.', ['这', '是', '水', '。'], ['山', '月']),
    ],
    fillQ: g('Which character do these strokes make?', '이 획들로 어떤 한자가 될까요?'),
    fill: fill(['一 + 丨 = ', null, ' · 丿 + ㇏ = ', null], ['十', '人'], ['八', '大']),
    bubble: P('这是什么字？', 'Zhè shì shénme zì?', 'What character is this?', '이건 무슨 글자예요?'),
    dialogue: [
      A('这是什么字？', 'Zhè shì shénme zì?', 'What character is this?', '이건 무슨 글자예요?'),
      B('这是“山”。', 'Zhè shì "shān".', 'This is 山 (mountain).', '이건 "山"(산)이에요.'),
      A('对！这个字怎么写？', 'Duì! Zhège zì zěnme xiě?', 'Right! How do you write it?', '맞아요! 이 글자 어떻게 써요?'),
      B('先写中间，再写两边。', 'Xiān xiě zhōngjiān, zài xiě liǎngbiān.', 'First the middle, then the two sides.', '가운데 먼저, 그다음 양쪽이요.'),
    ],
    q: g('Which character are they looking at?', '두 사람이 보고 있는 한자는?'),
    speaks: [
      speak(['一、', '二、', '三、', '六、', '八、', '十'], 'yī · èr · sān · liù · bā · shí', 'Numbers', '숫자'),
      speak(['人、', '大、', '小、', '中、', '心、', '我'], 'rén · dà · xiǎo · zhōng · xīn · wǒ', 'People & basics', '사람·기본'),
    ],
    notes: [
      {
        h: g('5 basic strokes', '5대 기본 획'),
        items: [N('一 · 丨 · 丿 · 丶 · ㇏', 'horizontal · vertical · left-falling · dot · right-falling', '가로 · 세로 · 왼쪽 삐침 · 점 · 오른쪽 파임')],
      },
      {
        h: g('Stroke order rules', '획순 원칙'),
        items: [
          N('三', 'Top to bottom', '위에서 아래로'), N('你', 'Left to right', '왼쪽에서 오른쪽으로'),
          N('十', 'Horizontal before vertical', '가로 먼저, 세로 나중'), N('人', 'Left-falling before right-falling', '왼쪽 삐침 먼저, 오른쪽 파임 나중'),
        ],
      },
      {
        h: g('20 basic characters to write', '쓰기 연습 기초 한자 20자'),
        items: [
          N('一 二 三 六 八 十', 'Numbers', '숫자'),
          N('口 山 水 月 日 东 西', 'Nature & things', '자연/사물'),
          N('人 大 小 中 心 不 见 我', 'People & basics', '사람/기본'),
        ],
      },
      {
        h: g('Mini check', '미니 체크'),
        items: [
          N('1. 你好 · 不是 · 老师 · 谢谢 · 一块', 'Which really change tone? → 你好 (ní hǎo), 不是 (bú shì), 一块 (yí kuài)', '실제로 성조가 변하는 것은? → 你好(ní hǎo), 不是(bú shì), 一块(yí kuài)'),
          N('2. xièxie · zàijiàn · lǎoshī · xuéxiào', '→ 谢谢 · 再见 · 老师 · 学校', '→ 谢谢 · 再见 · 老师 · 学校'),
          N('3. qù 去 · xué 学', 'The u is pronounced ü', 'u는 ü(위)로 발음'),
        ],
      },
    ],
  },
];
