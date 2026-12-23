// HSK 1 supplement: the official HSK 1 words (150) that the exam track did not yet cover (123 words), in 21 lessons.
// Same lesson shape as zh-hsk3*.ts. Glosses, sentences and translations are course-written and need native review.
import type { Build, Fill, G, Phrase, Speak, Word } from '../content';
import type { Lesson } from './zh-basics';

const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), adj: g('adjective', '형용사'), adv: g('adverb', '부사'),
  num: g('number', '수사'), pron: g('pronoun', '대명사'), mw: g('measure word', '양사'), part: g('particle', '조사'),
  q: g('question word', '의문사'), phrase: g('phrase', '표현'), prep: g('preposition', '전치사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

export const HSK1X: Lesson[] = [
  /* 1 · 一 一点儿 七 三 上 上午 */
  {
    week: 1, title: g('Numbers and morning', '숫자와 오전'), chapterTitle: '一',
    words: [
      W('一', 'yī', 'one', '일', pos.num), W('一点儿', 'yìdiǎnr', 'a little', '조금', pos.adv),
      W('七', 'qī', 'seven', '칠', pos.num), W('三', 'sān', 'three', '삼', pos.num),
      W('上', 'shàng', 'up; on', '위, 위에', pos.prep), W('上午', 'shàngwǔ', 'morning', '오전'),
    ],
    listen: [P('我有一个朋友。', 'Wǒ yǒu yí ge péngyou.', 'I have one friend.', '친구가 한 명 있어요.'), P('上午我很忙。', 'Shàngwǔ wǒ hěn máng.', 'I am busy in the morning.', '오전에는 바빠요.')],
    builds: [build('I want a little water.', '물 조금 주세요.', ['我', '要', '一点儿', '水', '。'], ['七', '三'])],
    fill: fill(['我', null, '个人，早上', null, '去。'], ['有三', '上午'], ['七', '上']),
    bubble: P('我有一个朋友。', 'Wǒ yǒu yí ge péngyou.', 'I have one friend.', '친구가 한 명 있어요.'),
    dialogue: [A('你有几个孩子？', 'Nǐ yǒu jǐ ge háizi?', 'How many children do you have?', '자녀가 몇 명이에요?'), B('我有三个。', 'Wǒ yǒu sān ge.', 'I have three.', '세 명이에요.')],
    q: g('How many children?', '자녀는 몇 명인가요?'),
    speaks: [speak(['上午我很忙。'], 'Shàngwǔ wǒ hěn máng.', 'I am busy in the morning.', '오전에는 바빠요.')],
    notes: [{ h: g('Numbers', '숫자'), items: [N('一 / 七 / 三', 'one / seven / three', '일 / 칠 / 삼'), N('上午', 'morning', '오전')] }],
  },

  /* 2 · 下 下午 下雨 东西 个 中午 */
  {
    week: 2, title: g('Afternoon, rain and things', '오후, 비, 물건'), chapterTitle: '下午',
    words: [
      W('下', 'xià', 'down; below', '아래', pos.prep), W('下午', 'xiàwǔ', 'afternoon', '오후'),
      W('下雨', 'xiàyǔ', 'rain', '비가 오다', pos.verb), W('东西', 'dōngxi', 'thing', '물건'),
      W('个', 'gè', 'measure word (general)', '개, 명', pos.mw), W('中午', 'zhōngwǔ', 'noon', '점심때'),
    ],
    listen: [P('下午下雨了。', 'Xiàwǔ xiàyǔ le.', 'It rained in the afternoon.', '오후에 비가 왔어요.'), P('这是什么东西？', 'Zhè shì shénme dōngxi?', 'What is this thing?', '이게 뭐예요?')],
    builds: [build('It is raining at noon.', '점심때 비가 와요.', ['中午', '下雨', '。'], ['下午', '东西'])],
    fill: fill(['我', null, '去吃饭，', null, '个人。'], ['中午', '一'], ['下午', '东西']),
    bubble: P('下午下雨了。', 'Xiàwǔ xiàyǔ le.', 'It rained in the afternoon.', '오후에 비가 왔어요.'),
    dialogue: [A('中午你去哪儿？', 'Zhōngwǔ nǐ qù nǎr?', 'Where are you going at noon?', '점심에 어디 가요?'), B('下午要下雨，我不去了。', 'Xiàwǔ yào xiàyǔ, wǒ bú qù le.', 'It will rain in the afternoon, so I am not going.', '오후에 비가 온대서 안 가요.')],
    q: g('Why is B not going?', 'B는 왜 안 가나요?'),
    speaks: [speak(['下午下雨了。'], 'Xiàwǔ xiàyǔ le.', 'It rained in the afternoon.', '오후에 비가 왔어요.')],
    notes: [{ h: g('Time and things', '시간과 물건'), items: [N('下午 / 中午 / 上午', 'afternoon / noon / morning', '오후 / 점심 / 오전'), N('个 (general counter)', 'one (thing or person)', '개, 명')] }],
  },

  /* 3 · 九 书 买 了 二 五 */
  {
    week: 3, title: g('Nine, books and buying', '아홉, 책, 사다'), chapterTitle: '九',
    words: [
      W('九', 'jiǔ', 'nine', '구', pos.num), W('书', 'shū', 'book', '책'),
      W('买', 'mǎi', 'buy', '사다', pos.verb), W('了', 'le', 'particle for completed action', '~했다(완료)', pos.part),
      W('二', 'èr', 'two', '이', pos.num), W('五', 'wǔ', 'five', '오', pos.num),
    ],
    listen: [P('我买了一本书。', 'Wǒ mǎi le yì běn shū.', 'I bought a book.', '책을 한 권 샀어요.'), P('我有五块钱。', 'Wǒ yǒu wǔ kuài qián.', 'I have five yuan.', '저는 5위안 있어요.')],
    builds: [build('I bought two books.', '책 두 권을 샀어요.', ['我', '买', '了', '两本', '书', '。'], ['九', '五'])],
    fill: fill(['我', null, '了', null, '本书。'], ['买', '二'], ['九', '五']),
    bubble: P('我买了一本书。', 'Wǒ mǎi le yì běn shū.', 'I bought a book.', '책을 한 권 샀어요.'),
    dialogue: [A('你买了什么？', 'Nǐ mǎi le shénme?', 'What did you buy?', '뭘 샀어요?'), B('我买了一本书，九十块。', 'Wǒ mǎi le yì běn shū, jiǔshí kuài.', 'I bought a book for ninety yuan.', '책 한 권을 90위안에 샀어요.')],
    q: g('How much was the book?', '책은 얼마였나요?'),
    speaks: [speak(['我买了一本书。'], 'Wǒ mǎi le yì běn shū.', 'I bought a book.', '책을 한 권 샀어요.')],
    notes: [{ h: g('Buying', '사기'), items: [N('买 + 了', 'bought (completed)', '샀다'), N('二 vs 两', 'two (number / before a counter)', '둘')] }],
  },

  /* 4 · 些 人 今天 他 会 住 */
  {
    week: 4, title: g('Some people and today', '몇몇 사람과 오늘'), chapterTitle: '些',
    words: [
      W('些', 'xiē', 'some', '몇, 약간', pos.mw), W('人', 'rén', 'person', '사람'),
      W('今天', 'jīntiān', 'today', '오늘'), W('他', 'tā', 'he; him', '그, 그를', pos.pron),
      W('会', 'huì', 'can; will', '~할 줄 안다', pos.verb), W('住', 'zhù', 'live', '살다', pos.verb),
    ],
    listen: [P('这些人是我的朋友。', 'Zhèxiē rén shì wǒ de péngyou.', 'These people are my friends.', '이 사람들은 제 친구예요.'), P('他会说汉语。', 'Tā huì shuō Hànyǔ.', 'He can speak Chinese.', '그는 중국어를 할 줄 알아요.')],
    builds: [build('He lives here today.', '그는 오늘 여기에 살아요.', ['他', '今天', '住', '在这里', '。'], ['人', '些'])],
    fill: fill(['我', null, '看见一', null, '。'], ['今天', '些人'], ['他', '会']),
    bubble: P('这些人是我的朋友。', 'Zhèxiē rén shì wǒ de péngyou.', 'These people are my friends.', '이 사람들은 제 친구예요.'),
    dialogue: [A('他住在哪儿？', 'Tā zhù zài nǎr?', 'Where does he live?', '그는 어디 살아요?'), B('他今天不住这里，他会去学校。', 'Tā jīntiān bú zhù zhèlǐ, tā huì qù xuéxiào.', "He doesn't live here today. He will go to school.", '오늘은 여기 안 살고 학교에 갈 거예요.')],
    q: g('Where will he go?', '그는 어디에 갈 건가요?'),
    speaks: [speak(['他会说汉语。'], 'Tā huì shuō Hànyǔ.', 'He can speak Chinese.', '그는 중국어를 할 줄 알아요.')],
    notes: [{ h: g('People and places', '사람과 장소'), items: [N('这些 / 那些', 'these / those', '이것들 / 저것들'), N('会 (ability)', 'can (learned skill)', '~할 줄 안다')] }],
  },

  /* 5 · 儿子 先生 八 六 冷 出租车 */
  {
    week: 5, title: g('Son, Mr. and taxi', '아들, 선생님, 택시'), chapterTitle: '儿子',
    words: [
      W('儿子', 'érzi', 'son', '아들'), W('先生', 'xiānsheng', 'Mr.; husband', '~씨, 남편'),
      W('八', 'bā', 'eight', '팔', pos.num), W('六', 'liù', 'six', '육', pos.num),
      W('冷', 'lěng', 'cold', '춥다', pos.adj), W('出租车', 'chūzūchē', 'taxi', '택시'),
    ],
    listen: [P('我的儿子八岁。', 'Wǒ de érzi bā suì.', 'My son is eight years old.', '제 아들은 여덟 살이에요.'), P('外面很冷，我们坐出租车吧。', 'Wàimiàn hěn lěng, wǒmen zuò chūzūchē ba.', "It's cold outside, let's take a taxi.", '밖이 추우니 택시 타요.')],
    builds: [build('Mr. Wang is a teacher.', '왕 선생님은 선생님이에요.', ['王先生', '是', '老师', '。'], ['八', '冷'])],
    fill: fill(['外面很', null, '，我们打', null, '吧。'], ['冷', '出租车'], ['八', '儿子']),
    bubble: P('我的儿子八岁。', 'Wǒ de érzi bā suì.', 'My son is eight years old.', '제 아들은 여덟 살이에요.'),
    dialogue: [A('你的儿子几岁？', 'Nǐ de érzi jǐ suì?', 'How old is your son?', '아드님은 몇 살이에요?'), B('他六岁，今天很冷，我们坐出租车。', 'Tā liù suì, jīntiān hěn lěng, wǒmen zuò chūzūchē.', "He's six. It's cold today, so we take a taxi.", '여섯 살이에요. 오늘 추워서 택시 타요.')],
    q: g('How do they travel?', '그들은 어떻게 이동하나요?'),
    speaks: [speak(['我的儿子八岁。'], 'Wǒ de érzi bā suì.', 'My son is eight years old.', '제 아들은 여덟 살이에요.')],
    notes: [{ h: g('Family and weather', '가족과 날씨'), items: [N('儿子 / 女儿', 'son / daughter', '아들 / 딸'), N('先生', 'Mr. / husband', '~씨 / 남편')] }],
  },

  /* 6 · 分钟 前面 北京 医生 医院 十 */
  {
    week: 6, title: g('Minutes, front and hospital', '분, 앞, 병원'), chapterTitle: '分钟',
    words: [
      W('分钟', 'fēnzhōng', 'minute', '분'), W('前面', 'qiánmian', 'front', '앞쪽'),
      W('北京', 'Běijīng', 'Beijing', '베이징'), W('医生', 'yīshēng', 'doctor', '의사'),
      W('医院', 'yīyuàn', 'hospital', '병원'), W('十', 'shí', 'ten', '십', pos.num),
    ],
    listen: [P('等十分钟。', 'Děng shí fēnzhōng.', 'Wait ten minutes.', '10분만 기다리세요.'), P('医院在前面。', 'Yīyuàn zài qiánmian.', 'The hospital is in front.', '병원은 앞에 있어요.')],
    builds: [build('The doctor is in Beijing.', '의사 선생님은 베이징에 있어요.', ['医生', '在', '北京', '。'], ['医院', '十'])],
    fill: fill(['我的', null, '在', null, '。'], ['医生', '医院'], ['北京', '前面']),
    bubble: P('等十分钟。', 'Děng shí fēnzhōng.', 'Wait ten minutes.', '10분만 기다리세요.'),
    dialogue: [A('医院在哪儿？', 'Yīyuàn zài nǎr?', 'Where is the hospital?', '병원은 어디예요?'), B('在前面，走十分钟。', 'Zài qiánmian, zǒu shí fēnzhōng.', 'In front, ten minutes on foot.', '앞쪽에 있어요. 걸어서 10분이에요.')],
    q: g('How long is the walk?', '걸어서 얼마나 걸리나요?'),
    speaks: [speak(['医院在前面。'], 'Yīyuàn zài qiánmian.', 'The hospital is in front.', '병원은 앞에 있어요.')],
    notes: [{ h: g('Places', '장소'), items: [N('在前面 / 在后面', 'in front / behind', '앞에 있다 / 뒤에 있다'), N('分钟 (minutes)', 'minute', '분')] }],
  },

  /* 7 · 去 叫 号 吃 后面 吗 */
  {
    week: 7, title: g('Go, call and eat', '가다, 부르다, 먹다'), chapterTitle: '去',
    words: [
      W('去', 'qù', 'go', '가다', pos.verb), W('叫', 'jiào', 'be called; call', '부르다, ~라고 부르다', pos.verb),
      W('号', 'hào', 'number', '번호'), W('吃', 'chī', 'eat', '먹다', pos.verb),
      W('后面', 'hòumian', 'behind', '뒤쪽'), W('吗', 'ma', 'question particle', '~요? (의문)', pos.part),
    ],
    listen: [P('我去学校。', 'Wǒ qù xuéxiào.', 'I go to school.', '저는 학교에 가요.'), P('你叫什么名字？', 'Nǐ jiào shénme míngzi?', "What's your name?", '이름이 뭐예요?')],
    builds: [build('Are you going to eat?', '드시러 갈 거예요?', ['你', '去', '吃', '吗', '？'], ['号', '后面'])],
    fill: fill(['你', null, '吗？我在', null, '。'], ['去', '后面'], ['叫', '吃']),
    bubble: P('我去学校。', 'Wǒ qù xuéxiào.', 'I go to school.', '저는 학교에 가요.'),
    dialogue: [A('你去吃饭吗？', 'Nǐ qù chī fàn ma?', 'Are you going to eat?', '밥 먹으러 갈 거예요?'), B('去，我叫你一起去。', 'Qù, wǒ jiào nǐ yìqǐ qù.', "Yes, I'll call you to come together.", '네, 같이 가자고 부를게요.')],
    q: g('What will B do?', 'B는 무엇을 할 건가요?'),
    speaks: [speak(['你叫什么名字？'], 'Nǐ jiào shénme míngzi?', "What's your name?", '이름이 뭐예요?')],
    notes: [{ h: g('Go and call', '가기와 부르기'), items: [N('吗 (yes/no question)', 'question particle', '~요? (의문)'), N('叫 + name', 'be called', '~라고 불리다')] }],
  },

  /* 8 · 听 和 哪儿 商店 喂 喜欢 */
  {
    week: 8, title: g('Listen, and and where', '듣다, 그리고, 어디'), chapterTitle: '听',
    words: [
      W('听', 'tīng', 'listen', '듣다', pos.verb), W('和', 'hé', 'and', '과, 와', pos.prep),
      W('哪儿', 'nǎr', 'where', '어디', pos.q), W('商店', 'shāngdiàn', 'shop', '상점'),
      W('喂', 'wèi', 'hello (on phone)', '여보세요'), W('喜欢', 'xǐhuan', 'like', '좋아하다', pos.verb),
    ],
    listen: [P('我喜欢听音乐。', 'Wǒ xǐhuan tīng yīnyuè.', 'I like listening to music.', '저는 음악 듣는 걸 좋아해요.'), P('商店在哪儿？', 'Shāngdiàn zài nǎr?', 'Where is the shop?', '상점은 어디예요?')],
    builds: [build('I like tea and coffee.', '저는 차와 커피를 좋아해요.', ['我', '喜欢', '茶', '和', '咖啡', '。'], ['哪儿', '商店'])],
    fill: fill(['喂，你在', null, '？我', null, '商店。'], ['哪儿', '在'], ['听', '喜欢']),
    bubble: P('我喜欢听音乐。', 'Wǒ xǐhuan tīng yīnyuè.', 'I like listening to music.', '저는 음악 듣는 걸 좋아해요.'),
    dialogue: [A('喂，你在哪儿？', 'Wèi, nǐ zài nǎr?', 'Hello, where are you?', '여보세요, 어디예요?'), B('我在商店，你喜欢喝什么？', 'Wǒ zài shāngdiàn, nǐ xǐhuan hē shénme?', 'I am at the shop. What do you like to drink?', '상점에 있어요. 뭐 마시는 걸 좋아해요?')],
    q: g('Where is B?', 'B는 어디에 있나요?'),
    speaks: [speak(['我喜欢听音乐。'], 'Wǒ xǐhuan tīng yīnyuè.', 'I like listening to music.', '저는 음악 듣는 걸 좋아해요.')],
    notes: [{ h: g('Like and where', '좋아함과 장소'), items: [N('和', 'and (between nouns)', '~와/과'), N('喜欢 + verb', 'like to do', '~하는 걸 좋아하다')] }],
  },

  /* 9 · 喝 四 回 在 坐 块 */
  {
    week: 9, title: g('Drink, four and sit', '마시다, 넷, 앉다'), chapterTitle: '喝',
    words: [
      W('喝', 'hē', 'drink', '마시다', pos.verb), W('四', 'sì', 'four', '사', pos.num),
      W('回', 'huí', 'return', '돌아가다', pos.verb), W('在', 'zài', 'be at; at', '~에 있다', pos.verb),
      W('坐', 'zuò', 'sit', '앉다', pos.verb), W('块', 'kuài', 'piece; yuan', '위안, 조각', pos.mw),
    ],
    listen: [P('你喝水吗？', 'Nǐ hē shuǐ ma?', 'Do you drink water?', '물 마실래요?'), P('这个多少块？', 'Zhège duōshao kuài?', 'How many yuan is this?', '이건 얼마예요?')],
    builds: [build('Please sit here.', '여기 앉으세요.', ['请', '在这儿', '坐', '。'], ['四', '回'])],
    fill: fill(['我', null, '一杯水，你也', null, '吧。'], ['喝', '坐'], ['回', '四']),
    bubble: P('你喝水吗？', 'Nǐ hē shuǐ ma?', 'Do you drink water?', '물 마실래요?'),
    dialogue: [A('这杯茶多少块？', 'Zhè bēi chá duōshao kuài?', 'How many yuan is this cup of tea?', '이 차 한 잔 얼마예요?'), B('四块，你坐在这里喝吧。', 'Sì kuài, nǐ zuò zài zhèlǐ hē ba.', 'Four yuan. Sit here and drink it.', '4위안이에요. 여기 앉아서 드세요.')],
    q: g('How much is the tea?', '차는 얼마인가요?'),
    speaks: [speak(['你喝水吗？'], 'Nǐ hē shuǐ ma?', 'Do you drink water?', '물 마실래요?')],
    notes: [{ h: g('Drinks and seats', '음료와 자리'), items: [N('在 + place', 'be at a place', '~에 있다'), N('块 (yuan, spoken)', 'yuan', '위안')] }],
  },

  /* 10 · 多 多少 大 天气 太 女儿 */
  {
    week: 10, title: g('Many, big and weather', '많다, 크다, 날씨'), chapterTitle: '多',
    words: [
      W('多', 'duō', 'many; much', '많다', pos.adj), W('多少', 'duōshao', 'how many; how much', '얼마나', pos.q),
      W('大', 'dà', 'big', '크다', pos.adj), W('天气', 'tiānqì', 'weather', '날씨'),
      W('太', 'tài', 'too', '너무', pos.adv), W('女儿', 'nǚér', 'daughter', '딸'),
    ],
    listen: [P('你有多少朋友？', 'Nǐ yǒu duōshao péngyou?', 'How many friends do you have?', '친구가 몇 명이에요?'), P('今天天气太热了。', 'Jīntiān tiānqì tài rè le.', 'The weather is too hot today.', '오늘 날씨가 너무 더워요.')],
    builds: [build('My daughter is very big.', '제 딸은 많이 컸어요.', ['我的', '女儿', '很', '大', '。'], ['多少', '太'])],
    fill: fill(['今天天气', null, '好，我们去', null, '吧。'], ['很', '多'], ['太', '大']),
    bubble: P('你有多少朋友？', 'Nǐ yǒu duōshao péngyou?', 'How many friends do you have?', '친구가 몇 명이에요?'),
    dialogue: [A('你的女儿几岁？', 'Nǐ de nǚ\'ér jǐ suì?', 'How old is your daughter?', '따님은 몇 살이에요?'), B('她很大了，天气太冷，她不太喜欢出去。', 'Tā hěn dà le, tiānqì tài lěng, tā bú tài xǐhuan chūqù.', "She's grown up. The weather is too cold, so she doesn't really like going out.", '많이 컸어요. 날씨가 너무 추워서 잘 나가지 않으려고 해요.')],
    q: g('Why doesn\'t the daughter like going out?', '딸은 왜 나가기 싫어하나요?'),
    speaks: [speak(['今天天气太热了。'], 'Jīntiān tiānqì tài rè le.', 'The weather is too hot today.', '오늘 날씨가 너무 더워요.')],
    notes: [{ h: g('Questions and degree', '질문과 정도'), items: [N('多少 (quantity)', 'how many / how much', '얼마나'), N('太 + adj了', 'too …', '너무 ~하다')] }],
  },

  /* 11 · 她 妈妈 字 学习 学校 小姐 */
  {
    week: 11, title: g('She, mum and study', '그녀, 엄마, 공부'), chapterTitle: '她',
    words: [
      W('她', 'tā', 'she; her', '그녀', pos.pron), W('妈妈', 'māma', 'mum', '엄마'),
      W('字', 'zì', 'character', '글자'), W('学习', 'xuéxí', 'study', '공부하다', pos.verb),
      W('学校', 'xuéxiào', 'school', '학교'), W('小姐', 'xiǎojiě', 'Miss; young lady', '~양, 아가씨'),
    ],
    listen: [P('她是我的妈妈。', 'Tā shì wǒ de māma.', 'She is my mum.', '그분은 제 엄마예요.'), P('我在学校学习汉字。', 'Wǒ zài xuéxiào xuéxí Hànzì.', 'I study Chinese characters at school.', '학교에서 한자를 공부해요.')],
    builds: [build('She studies at school.', '그녀는 학교에서 공부해요.', ['她', '在学校', '学习', '。'], ['字', '小姐'])],
    fill: fill(['我的', null, '在', null, '工作。'], ['妈妈', '学校'], ['字', '小姐']),
    bubble: P('她是我的妈妈。', 'Tā shì wǒ de māma.', 'She is my mum.', '그분은 제 엄마예요.'),
    dialogue: [A('她在哪儿学习？', 'Tā zài nǎr xuéxí?', 'Where does she study?', '그녀는 어디서 공부해요?'), B('她在学校学习，她写很多字。', 'Tā zài xuéxiào xuéxí, tā xiě hěn duō zì.', 'She studies at school and writes many characters.', '학교에서 공부하고 글자를 많이 써요.')],
    q: g('Where does she study?', '그녀는 어디서 공부하나요?'),
    speaks: [speak(['我在学校学习汉字。'], 'Wǒ zài xuéxiào xuéxí Hànzì.', 'I study Chinese characters at school.', '학교에서 한자를 공부해요.')],
    notes: [{ h: g('People and study', '사람과 공부'), items: [N('她 / 他', 'she / he', '그녀 / 그'), N('学习 vs 学校', 'study (verb) vs school', '공부하다 / 학교')] }],
  },

  /* 12 · 少 工作 年 开 很 怎么 */
  {
    week: 12, title: g('Few, work and year', '적다, 일, 해'), chapterTitle: '少',
    words: [
      W('少', 'shǎo', 'few; less', '적다', pos.adj), W('工作', 'gōngzuò', 'work', '일하다, 일'),
      W('年', 'nián', 'year', '년'), W('开', 'kāi', 'open; drive', '열다, 운전하다', pos.verb),
      W('很', 'hěn', 'very', '아주', pos.adv), W('怎么', 'zěnme', 'how', '어떻게', pos.q),
    ],
    listen: [P('我的工作很忙。', 'Wǒ de gōngzuò hěn máng.', 'My work is very busy.', '제 일은 아주 바빠요.'), P('你怎么来？', 'Nǐ zěnme lái?', 'How did you come?', '어떻게 오셨어요?')],
    builds: [build('I drive a car every year.', '저는 매년 차를 운전해요.', ['我', '每年', '开车', '。'], ['少', '很'])],
    fill: fill(['他的', null, '很', null, '。'], ['工作', '少'], ['年', '开']),
    bubble: P('我的工作很忙。', 'Wǒ de gōngzuò hěn máng.', 'My work is very busy.', '제 일은 아주 바빠요.'),
    dialogue: [A('你的工作怎么样？', 'Nǐ de gōngzuò zěnmeyàng?', 'How is your work?', '일은 어때요?'), B('很好，我每年都很忙，但是休息的时间很少。', 'Hěn hǎo, wǒ měi nián dōu hěn máng, dànshì xiūxi de shíjiān hěn shǎo.', "It's good. I'm busy every year, but I have very little free time.", '좋아요. 매년 바쁘지만 쉬는 시간은 아주 적어요.')],
    q: g('Why is B busy?', 'B는 왜 바쁜가요?'),
    speaks: [speak(['我的工作很忙。'], 'Wǒ de gōngzuò hěn máng.', 'My work is very busy.', '제 일은 아주 바빠요.')],
    notes: [{ h: g('Work and time', '일과 시간'), items: [N('怎么 + verb', 'how', '어떻게'), N('很 + adj', 'very (no special meaning)', '아주')] }],
  },

  /* 13 · 怎么样 想 我 我们 打电话 时候 */
  {
    week: 13, title: g('How about, want and phone', '어때, 생각하다, 전화'), chapterTitle: '怎么样',
    words: [
      W('怎么样', 'zěnmeyàng', 'how is it', '어떻습니까', pos.q), W('想', 'xiǎng', 'want; think', '~하고 싶다, 생각하다', pos.verb),
      W('我', 'wǒ', 'I; me', '나', pos.pron), W('我们', 'wǒmen', 'we; us', '우리', pos.pron),
      W('打电话', 'dǎ diànhuà', 'make a phone call', '전화하다', pos.verb), W('时候', 'shíhou', 'time; moment', '때'),
    ],
    listen: [P('你觉得怎么样？', 'Nǐ juéde zěnmeyàng?', 'What do you think?', '어떻게 생각해요?'), P('我想打电话给你。', 'Wǒ xiǎng dǎ diànhuà gěi nǐ.', 'I want to call you.', '전화 드리고 싶어요.')],
    builds: [build('We want to call you when you are free.', '시간 되실 때 전화 드리고 싶어요.', ['你', '有空', '的时候', '我们', '想', '打电话', '。'], ['怎么样', '我'])],
    fill: fill(['这个菜', null, '？我', null, '吃。'], ['怎么样', '想'], ['我们', '打电话']),
    bubble: P('你觉得怎么样？', 'Nǐ juéde zěnmeyàng?', 'What do you think?', '어떻게 생각해요?'),
    dialogue: [A('明天我们去吃饭，怎么样？', 'Míngtiān wǒmen qù chīfàn, zěnmeyàng?', 'Shall we go out to eat tomorrow?', '내일 우리 밥 먹으러 갈까요?'), B('好，我想去。你什么时候打电话给我？', 'Hǎo, wǒ xiǎng qù. Nǐ shénme shíhou dǎ diànhuà gěi wǒ?', 'OK, I want to go. When will you call me?', '좋아요, 가고 싶어요. 언제 전화 주실래요?')],
    q: g('What did B ask?', 'B는 무엇을 물었나요?'),
    speaks: [speak(['你觉得怎么样？'], 'Nǐ juéde zěnmeyàng?', 'What do you think?', '어떻게 생각해요?')],
    notes: [{ h: g('Suggestions and phone', '제안과 전화'), items: [N('怎么样？', 'how about …?', '어때요?'), N('什么时候', 'when', '언제')] }],
  },

  /* 14 · 明天 星期 昨天 是 月 有 */
  {
    week: 14, title: g('Tomorrow, week and yesterday', '내일, 요일, 어제'), chapterTitle: '明天',
    words: [
      W('明天', 'míngtiān', 'tomorrow', '내일'), W('星期', 'xīngqī', 'week; weekday', '요일, 주'),
      W('昨天', 'zuótiān', 'yesterday', '어제'), W('是', 'shì', 'to be', '~이다', pos.verb),
      W('月', 'yuè', 'month; moon', '달, 월'), W('有', 'yǒu', 'have', '있다', pos.verb),
    ],
    listen: [P('明天星期几？', 'Míngtiān xīngqī jǐ?', 'What day is it tomorrow?', '내일은 무슨 요일이에요?'), P('我昨天有一个会。', 'Wǒ zuótiān yǒu yí ge huì.', 'I had a meeting yesterday.', '어제 회의가 하나 있었어요.')],
    builds: [build('Tomorrow is Monday.', '내일은 월요일이에요.', ['明天', '是', '星期一', '。'], ['昨天', '月'])],
    fill: fill(['昨天', null, '星期三，我', null, '一本书。'], ['是', '有'], ['明天', '月']),
    bubble: P('明天星期几？', 'Míngtiān xīngqī jǐ?', 'What day is it tomorrow?', '내일은 무슨 요일이에요?'),
    dialogue: [A('今天是几月几号？', 'Jīntiān shì jǐ yuè jǐ hào?', 'What is the date today?', '오늘 몇 월 며칠이에요?'), B('今天是十二月，明天是星期六。', 'Jīntiān shì shí\'èr yuè, míngtiān shì xīngqīliù.', 'Today is December, and tomorrow is Saturday.', '오늘은 12월이고 내일은 토요일이에요.')],
    q: g('What day is tomorrow?', '내일은 무슨 요일인가요?'),
    speaks: [speak(['明天星期几？'], 'Míngtiān xīngqī jǐ?', 'What day is it tomorrow?', '내일은 무슨 요일이에요?')],
    notes: [{ h: g('Days and dates', '날짜와 요일'), items: [N('是', 'to be (A is B)', '~이다'), N('有', 'have / there is', '있다')] }],
  },

  /* 15 · 本 来 杯子 桌子 椅子 水 */
  {
    week: 15, title: g('Books, cups and furniture', '책, 컵, 가구'), chapterTitle: '本',
    words: [
      W('本', 'běn', 'measure word for books', '권', pos.mw), W('来', 'lái', 'come', '오다', pos.verb),
      W('杯子', 'bēizi', 'cup', '컵'), W('桌子', 'zhuōzi', 'table', '책상, 탁자'),
      W('椅子', 'yǐzi', 'chair', '의자'), W('水', 'shuǐ', 'water', '물'),
    ],
    listen: [P('这本书很好。', 'Zhè běn shū hěn hǎo.', 'This book is very good.', '이 책 아주 좋아요.'), P('请来我家吃饭。', 'Qǐng lái wǒ jiā chīfàn.', 'Please come to my house for dinner.', '우리 집에 밥 먹으러 오세요.')],
    builds: [build('Please sit on the chair.', '의자에 앉으세요.', ['请', '坐', '在椅子上', '。'], ['杯子', '本'])],
    fill: fill(['桌子上有一个', null, '和一', null, '水。'], ['杯子', '本'], ['椅子', '来']),
    bubble: P('这本书很好。', 'Zhè běn shū hěn hǎo.', 'This book is very good.', '이 책 아주 좋아요.'),
    dialogue: [A('桌子上是什么？', 'Zhuōzi shàng shì shénme?', 'What is on the table?', '책상 위에 뭐가 있어요?'), B('一本书，一个杯子，还有一杯水。', 'Yì běn shū, yí ge bēizi, hái yǒu yì bēi shuǐ.', 'A book, a cup, and a glass of water.', '책 한 권, 컵 하나, 그리고 물 한 잔이요.')],
    q: g('What is on the table?', '탁자 위에 무엇이 있나요?'),
    speaks: [speak(['这本书很好。'], 'Zhè běn shū hěn hǎo.', 'This book is very good.', '이 책 아주 좋아요.')],
    notes: [{ h: g('Things at home', '집 안 물건'), items: [N('本 (books)', 'measure word', '권'), N('来 (come)', 'come here', '오다')] }],
  },

  /* 16 · 水果 没有 漂亮 点 热 爱 */
  {
    week: 16, title: g('Fruit, not have and hot', '과일, 없다, 덥다'), chapterTitle: '水果',
    words: [
      W('水果', 'shuǐguǒ', 'fruit', '과일'), W('没有', 'méiyǒu', 'do not have', '없다'),
      W('漂亮', 'piàoliang', 'beautiful', '예쁘다', pos.adj), W('点', 'diǎn', 'o\'clock; a little', '시, 조금', pos.mw),
      W('热', 'rè', 'hot', '덥다', pos.adj), W('爱', 'ài', 'love', '사랑하다', pos.verb),
    ],
    listen: [P('我喜欢吃水果。', 'Wǒ xǐhuan chī shuǐguǒ.', 'I like eating fruit.', '저는 과일 먹는 걸 좋아해요.'), P('我没有时间。', 'Wǒ méiyǒu shíjiān.', "I don't have time.", '시간이 없어요.')],
    builds: [build('This flower is very beautiful.', '이 꽃은 아주 예뻐요.', ['这朵花', '很', '漂亮', '。'], ['热', '爱'])],
    fill: fill(['今天', null, '很热，我', null, '吃水果。'], ['很', '想'], ['没有', '漂亮']),
    bubble: P('我喜欢吃水果。', 'Wǒ xǐhuan chī shuǐguǒ.', 'I like eating fruit.', '저는 과일 먹는 걸 좋아해요.'),
    dialogue: [A('你有苹果吗？', 'Nǐ yǒu píngguǒ ma?', 'Do you have apples?', '사과 있어요?'), B('没有，我只有一点水果，很漂亮。', 'Méiyǒu, wǒ zhǐ yǒu yìdiǎn shuǐguǒ, hěn piàoliang.', "No, I only have a little fruit. It's very pretty.", '없어요. 과일이 조금 있는데 아주 예뻐요.')],
    q: g('What does B have?', 'B는 무엇이 있나요?'),
    speaks: [speak(['我喜欢吃水果。'], 'Wǒ xǐhuan chī shuǐguǒ.', 'I like eating fruit.', '저는 과일 먹는 걸 좋아해요.')],
    notes: [{ h: g('Have and not have', '있음과 없음'), items: [N('没有', 'do not have', '없다'), N('点 (o\'clock)', 'hour (on the clock)', '시')] }],
  },

  /* 17 · 爸爸 狗 猫 现在 电影 电脑 */
  {
    week: 17, title: g('Dad, pets and films', '아빠, 반려동물, 영화'), chapterTitle: '爸爸',
    words: [
      W('爸爸', 'bàba', 'dad', '아빠'), W('狗', 'gǒu', 'dog', '개'),
      W('猫', 'māo', 'cat', '고양이'), W('现在', 'xiànzài', 'now', '지금'),
      W('电影', 'diànyǐng', 'film', '영화'), W('电脑', 'diànnǎo', 'computer', '컴퓨터'),
    ],
    listen: [P('我爸爸很高。', 'Wǒ bàba hěn gāo.', 'My dad is very tall.', '저희 아빠는 키가 커요.'), P('现在我们看电影吧。', 'Xiànzài wǒmen kàn diànyǐng ba.', "Let's watch a film now.", '지금 영화 봐요.')],
    builds: [build('My dad is using the computer now.', '아빠는 지금 컴퓨터를 쓰고 계세요.', ['我爸爸', '现在', '用', '电脑', '。'], ['狗', '猫'])],
    fill: fill(['我家有一只', null, '和一只', null, '。'], ['狗', '猫'], ['电影', '电脑']),
    bubble: P('我爸爸很高。', 'Wǒ bàba hěn gāo.', 'My dad is very tall.', '저희 아빠는 키가 커요.'),
    dialogue: [A('你现在在做什么？', 'Nǐ xiànzài zài zuò shénme?', 'What are you doing now?', '지금 뭐 해요?'), B('我在看电影，我的猫和狗也在看。', 'Wǒ zài kàn diànyǐng, wǒ de māo hé gǒu yě zài kàn.', 'I am watching a film. My cat and dog are watching too.', '영화 보고 있어요. 고양이랑 개도 같이 보고 있어요.')],
    q: g('What is B doing?', 'B는 무엇을 하고 있나요?'),
    speaks: [speak(['我爸爸很高。'], 'Wǒ bàba hěn gāo.', 'My dad is very tall.', '저희 아빠는 키가 커요.')],
    notes: [{ h: g('Family, pets, media', '가족, 반려동물, 미디어'), items: [N('现在 (now)', 'now', '지금'), N('电影 / 电脑', 'film / computer', '영화 / 컴퓨터')] }],
  },

  /* 18 · 电视 的 看 看见 睡觉 米饭 */
  {
    week: 18, title: g('TV, of and sleep', 'TV, ~의, 자다'), chapterTitle: '电视',
    words: [
      W('电视', 'diànshì', 'television', 'TV'), W('的', 'de', 'possessive particle', '~의', pos.part),
      W('看', 'kàn', 'look at; watch', '보다', pos.verb), W('看见', 'kànjiàn', 'see', '보이다', pos.verb),
      W('睡觉', 'shuìjiào', 'sleep', '자다', pos.verb), W('米饭', 'mǐfàn', 'cooked rice', '밥'),
    ],
    listen: [P('这是我的电视。', 'Zhè shì wǒ de diànshì.', 'This is my TV.', '이건 제 TV예요.'), P('我看见了一只猫。', 'Wǒ kànjiàn le yì zhī māo.', 'I saw a cat.', '고양이 한 마리가 보였어요.')],
    builds: [build('I want to sleep after eating rice.', '밥 먹고 자고 싶어요.', ['我', '吃', '米饭', '以后', '想', '睡觉', '。'], ['看见', '的'])],
    fill: fill(['我', null, '电视', null, '吃米饭。'], ['看', '的'], ['看见', '睡觉']),
    bubble: P('这是我的电视。', 'Zhè shì wǒ de diànshì.', 'This is my TV.', '이건 제 TV예요.'),
    dialogue: [A('你在看什么？', 'Nǐ zài kàn shénme?', 'What are you watching?', '뭘 보고 있어요?'), B('我在看电视。我已经看见你的米饭了，我要睡觉了。', 'Wǒ zài kàn diànshì. Wǒ yǐjīng kànjiàn nǐ de mǐfàn le, wǒ yào shuìjiào le.', "I'm watching TV. I've already seen your rice. I'm going to sleep now.", '텔레비전 보고 있어요. 밥은 이미 봤고요, 이제 자려고 해요.')],
    q: g('What will B do next?', 'B는 다음에 무엇을 할 건가요?'),
    speaks: [speak(['这是我的电视。'], 'Zhè shì wǒ de diànshì.', 'This is my TV.', '이건 제 TV예요.')],
    notes: [{ h: g('Watching and sleeping', '보기와 자기'), items: [N('的 (possessive)', 'my / your', '~의'), N('看 vs 看见', 'watch (action) vs see (result)', '보다 / 보이다')] }],
  },

  /* 19 · 能 苹果 茶 菜 衣服 认识 */
  {
    week: 19, title: g('Can, apple and clothes', '할 수 있다, 사과, 옷'), chapterTitle: '能',
    words: [
      W('能', 'néng', 'can; be able to', '~할 수 있다', pos.verb), W('苹果', 'píngguǒ', 'apple', '사과'),
      W('茶', 'chá', 'tea', '차'), W('菜', 'cài', 'dish; vegetable', '요리, 채소'),
      W('衣服', 'yīfu', 'clothes', '옷'), W('认识', 'rènshi', 'know (a person)', '알다'),
    ],
    listen: [P('你能吃苹果吗？', 'Nǐ néng chī píngguǒ ma?', 'Can you eat an apple?', '사과 먹을 수 있어요?'), P('我认识他。', 'Wǒ rènshi tā.', 'I know him.', '저는 그 사람을 알아요.')],
    builds: [build('This dish is very nice.', '이 요리 아주 맛있어요.', ['这个菜', '很', '好吃', '。'], ['苹果', '茶'])],
    fill: fill(['我', null, '做菜，你', null, '吃。'], ['能', '能'], ['认识', '衣服']),
    bubble: P('你能吃苹果吗？', 'Nǐ néng chī píngguǒ ma?', 'Can you eat an apple?', '사과 먹을 수 있어요?'),
    dialogue: [A('你认识那个人吗？', 'Nǐ rènshi nàge rén ma?', 'Do you know that person?', '저 사람 알아요?'), B('认识，她穿的衣服很漂亮，她能做很好的茶菜。', 'Rènshi, tā chuān de yīfu hěn piàoliang, tā néng zuò hěn hǎo de chá cài.', 'Yes. The clothes she wears are very pretty, and she can make very good tea dishes.', '알아요. 입은 옷이 아주 예쁘고, 차 요리도 아주 잘 만들어요.')],
    q: g('What can she make?', '그녀는 무엇을 만들 수 있나요?'),
    speaks: [speak(['你能吃苹果吗？'], 'Nǐ néng chī píngguǒ ma?', 'Can you eat an apple?', '사과 먹을 수 있어요?')],
    notes: [{ h: g('Ability and knowing', '능력과 앎'), items: [N('能 (can)', 'be able to', '~할 수 있다'), N('认识 (know a person)', 'know', '알다')] }],
  },

  /* 20 · 请 这 那 都 里 钱 */
  {
    week: 20, title: g('Please, this and money', '부탁, 이것, 돈'), chapterTitle: '请',
    words: [
      W('请', 'qǐng', 'please', '부디, 청하다', pos.verb), W('这', 'zhè', 'this', '이', pos.pron),
      W('那', 'nà', 'that', '저, 그', pos.pron), W('都', 'dōu', 'all', '모두', pos.adv),
      W('里', 'lǐ', 'inside', '안', pos.prep), W('钱', 'qián', 'money', '돈'),
    ],
    listen: [P('请坐。', 'Qǐng zuò.', 'Please sit.', '앉으세요.'), P('那个钱是我的。', 'Nàge qián shì wǒ de.', 'That money is mine.', '그 돈은 제 거예요.')],
    builds: [build('All the money is in the box.', '돈이 전부 상자 안에 있어요.', ['钱', '都', '在盒子里', '。'], ['这', '那'])],
    fill: fill(['请', null, '个', null, '给我。'], ['这', '钱'], ['那', '里']),
    bubble: P('请坐。', 'Qǐng zuò.', 'Please sit.', '앉으세요.'),
    dialogue: [A('这些东西多少钱？', 'Zhèxiē dōngxi duōshao qián?', 'How much are these things?', '이 물건들 얼마예요?'), B('那些都是十块，请你看一下。', 'Nàxiē dōu shì shí kuài, qǐng nǐ kàn yíxià.', 'Those are all ten yuan. Please take a look.', '저것들은 모두 10위안이에요. 한번 보세요.')],
    q: g('How much are the things?', '물건들은 얼마인가요?'),
    speaks: [speak(['请坐。'], 'Qǐng zuò.', 'Please sit.', '앉으세요.')],
    notes: [{ h: g('Pointing and money', '가리키기와 돈'), items: [N('这 / 那', 'this / that', '이 / 저'), N('都 (all)', 'all of them', '모두')] }],
  },

  /* 21 · 飞机 饭店 高兴 */
  {
    week: 21, title: g('Plane, hotel and happy', '비행기, 호텔, 기쁘다'), chapterTitle: '飞机',
    words: [
      W('飞机', 'fēijī', 'airplane', '비행기'), W('饭店', 'fàndiàn', 'hotel; restaurant', '호텔, 식당'),
      W('高兴', 'gāoxìng', 'happy', '기쁘다', pos.adj),
    ],
    listen: [P('飞机很快。', 'Fēijī hěn kuài.', 'The plane is very fast.', '비행기는 아주 빨라요.'), P('我很高兴认识你。', 'Wǒ hěn gāoxìng rènshi nǐ.', 'I am happy to meet you.', '만나서 반갑습니다.')],
    builds: [build('I am happy to stay at this hotel.', '이 호텔에 묵게 되어 기뻐요.', ['我', '很高兴', '住在这个饭店', '。'], ['飞机'])],
    fill: fill(['我们坐', null, '去饭店，我很', null, '。'], ['飞机', '高兴'], ['饭店', '请']),
    bubble: P('飞机很快。', 'Fēijī hěn kuài.', 'The plane is very fast.', '비행기는 아주 빨라요.'),
    dialogue: [A('你要去哪儿？', 'Nǐ yào qù nǎr?', 'Where are you going?', '어디 가세요?'), B('我坐飞机去北京，住在饭店，我很高兴。', 'Wǒ zuò fēijī qù Běijīng, zhù zài fàndiàn, wǒ hěn gāoxìng.', "I'm flying to Beijing, staying at a hotel, and I'm very happy.", '비행기 타고 베이징 가서 호텔에 묵을 거예요. 아주 기대돼요.')],
    q: g('How is B travelling?', 'B는 어떻게 이동하나요?'),
    speaks: [speak(['我很高兴认识你。'], 'Wǒ hěn gāoxìng rènshi nǐ.', 'I am happy to meet you.', '만나서 반갑습니다.')],
    notes: [{ h: g('Travel', '여행'), items: [N('飞机', 'plane', '비행기'), N('高兴', 'happy', '기쁘다')] }],
  },
];
