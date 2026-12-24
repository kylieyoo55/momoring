// Chinese courses: Basics 1–8 (shared, see zh-basics.ts), then weeks 1–3 (6 lessons each).
//  - ZH_SPEAK: "General Chinese Beginning" (Speak with Locals goal)
//  - ZH_EXAM:  "HSK 1 Beginning" (Exam Prep · HSK goal)
// Each unit feeds the same 6-step lesson loop as the café chapter:
// words[0..5] (the dialogue question's answer is always words[0]), 4 listening lines,
// 2 sentence builds, 1 fill-in, 1 dialogue and 2 speaking lines.
import type { Build, Fill, G, Phrase, Speak, Unit, Word } from '../content';
import { type Lesson, ZH_BASICS } from './zh-basics';
import { HSK2 } from './zh-hsk2';
import { HSK3A } from './zh-hsk3a';
import { HSK3B } from './zh-hsk3b';
import { HSK3C } from './zh-hsk3c';
import { HSK3D } from './zh-hsk3d';
import { HSK4A } from './zh-hsk4a';
import { HSK4B } from './zh-hsk4b';
import { HSK4C } from './zh-hsk4c';
import { HSK4D } from './zh-hsk4d';
import { HSK5A } from './zh-hsk5a';
import { HSK5B } from './zh-hsk5b';
import { HSK5C } from './zh-hsk5c';
import { HSK5D } from './zh-hsk5d';
import { HSK5E } from './zh-hsk5e';
import { HSK5F } from './zh-hsk5f';
import { HSK5G } from './zh-hsk5g';
import { HSK5H } from './zh-hsk5h';
import { HSK5I } from './zh-hsk5i';
import { HSK5J } from './zh-hsk5j';
import { HSK5K } from './zh-hsk5k';
import { HSK5L } from './zh-hsk5l';
import { HSK5M } from './zh-hsk5m';
import { HSK5N } from './zh-hsk5n';
import { HSK5O } from './zh-hsk5o';
import { HSK5P } from './zh-hsk5p';
import { HSK5Q } from './zh-hsk5q';
import { HSK5R } from './zh-hsk5r';
import { HSK5S } from './zh-hsk5s';
import { HSK5T } from './zh-hsk5t';
import { HSK5U } from './zh-hsk5u';
import { HSK5V } from './zh-hsk5v';
import { HSK5W } from './zh-hsk5w';
import { HSK5X } from './zh-hsk5x';
import { HSK5Y } from './zh-hsk5y';
import { HSK5Z } from './zh-hsk5z';
import { HSK5AA } from './zh-hsk5aa';
import { HSK6A } from './zh-hsk6a';
import { HSK6B } from './zh-hsk6b';
import { HSK6C } from './zh-hsk6c';
import { HSK6D } from './zh-hsk6d';
import { HSK6E } from './zh-hsk6e';
import { HSK6F } from './zh-hsk6f';
import { HSK6G } from './zh-hsk6g';
import { HSK6H } from './zh-hsk6h';
import { HSK6I } from './zh-hsk6i';
import { HSK6J } from './zh-hsk6j';
import { HSK6K } from './zh-hsk6k';
import { HSK6L } from './zh-hsk6l';
import { HSK6M } from './zh-hsk6m';
import { HSK6N } from './zh-hsk6n';
import { HSK6O } from './zh-hsk6o';
import { HSK6P } from './zh-hsk6p';
import { HSK6Q } from './zh-hsk6q';
import { HSK6R } from './zh-hsk6r';
import { HSK6S } from './zh-hsk6s';
import { HSK6T } from './zh-hsk6t';
import { HSK6U } from './zh-hsk6u';
import { HSK6V } from './zh-hsk6v';
import { HSK6W } from './zh-hsk6w';
import { HSK6X } from './zh-hsk6x';
import { HSK6Y } from './zh-hsk6y';
import { HSK6Z } from './zh-hsk6z';
import { HSK6AA } from './zh-hsk6aa';
import { HSK6AB } from './zh-hsk6ab';
import { HSK6AD } from './zh-hsk6ad';
import { HSK79V } from './zh-hsk79v';
import { HSK79U } from './zh-hsk79u';
import { HSK79T } from './zh-hsk79t';
import { HSK79S } from './zh-hsk79s';
import { HSK79R } from './zh-hsk79r';
import { HSK79Q } from './zh-hsk79q';
import { HSK79P } from './zh-hsk79p';
import { HSK79O } from './zh-hsk79o';
import { HSK79N } from './zh-hsk79n';
import { HSK79M } from './zh-hsk79m';
import { HSK79L } from './zh-hsk79l';
import { HSK79K } from './zh-hsk79k';
import { HSK79J } from './zh-hsk79j';
import { HSK79I } from './zh-hsk79i';
import { HSK79H } from './zh-hsk79h';
import { HSK79G } from './zh-hsk79g';
import { HSK79F } from './zh-hsk79f';
import { HSK79E } from './zh-hsk79e';
import { HSK79D } from './zh-hsk79d';
import { HSK79C } from './zh-hsk79c';
import { HSK79B } from './zh-hsk79b';
import { HSK79A } from './zh-hsk79a';
import { HSK6AC } from './zh-hsk6ac';
import { HSK1X } from './zh-hsk1x';

const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), pron: g('pronoun', '대명사'), adj: g('adjective', '형용사'),
  num: g('number', '수사'), part: g('particle', '조사'), mw: g('measure word', '양사'), q: g('question word', '의문사'),
  phrase: g('phrase', '표현'), adv: g('adverb', '부사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

/* ---------- General Chinese (Speak with Locals) ---------- */
const SPEAK: Lesson[] = [
  {
    week: 1,
    title: g('First Hello & Everyday Courtesy', '첫인사와 기본 예절'),
    chapterTitle: '你好！',
    words: [
      W('没关系', 'méi guānxi', 'no worries', '괜찮아요', pos.phrase), W('你好', 'nǐ hǎo', 'hello', '안녕하세요', pos.phrase),
      W('您好', 'nín hǎo', 'hello (polite)', '안녕하세요 (존댓말)', pos.phrase), W('不好意思', 'bù hǎoyìsi', 'excuse me / sorry', '실례해요 / 죄송해요', pos.phrase),
      W('对不起', 'duìbuqǐ', "I'm sorry", '미안해요', pos.phrase), W('再说一遍', 'zài shuō yí biàn', 'say that again, please', '다시 한 번 말해 주세요', pos.phrase),
    ],
    listen: [
      P('你好！', 'Nǐ hǎo!', 'Hello!', '안녕하세요!'), P('上课！', 'Shàng kè!', 'Class begins!', '수업 시작!'),
      P('下课！', 'Xià kè!', 'Class is over!', '수업 끝!'), P('跟我读。', 'Gēn wǒ dú.', 'Read after me.', '따라 읽으세요.'),
    ],
    builds: [
      build('Hello, please come in!', '안녕하세요, 들어오세요!', ['您好，', '请', '进', '！'], ['不', '好']),
      build('Say that again, please.', '다시 한 번 말해 주세요.', ['请', '再', '说', '一遍', '。'], ['读', '进']),
    ],
    fill: fill(['请', null, '说', null, '。'], ['再', '一遍'], ['跟', '下课']),
    bubble: P('您好，请进！', 'Nín hǎo, qǐng jìn!', 'Hello, please come in!', '안녕하세요, 들어오세요!'),
    dialogue: [
      A('你好！', 'Nǐ hǎo!', 'Hi / Hello!', '안녕하세요!'),
      B('您好，请进！', 'Nín hǎo, qǐng jìn!', 'Hello, please come in!', '안녕하세요, 들어오세요!'),
      A('不好意思！', 'Bù hǎoyìsi!', 'Excuse me / Sorry!', '실례해요 / 죄송해요!'),
      B('没关系！', 'Méi guānxi!', 'No worries!', '괜찮아요!'),
    ],
    q: g('What does B say after "不好意思"?', '"不好意思" 다음에 B는 뭐라고 해요?'),
    speaks: [
      speak(['您好，', '请', '进！'], 'Nín hǎo, qǐng jìn!', 'Hello, please come in!', '안녕하세요, 들어오세요!'),
      speak(['不好意思！', '没关系！'], 'Bù hǎoyìsi! Méi guānxi!', 'Excuse me! — No worries!', '죄송해요! — 괜찮아요!'),
    ],
    notes: [{
      h: g('Classroom survival phrases', '교실 필수 표현'),
      items: [
        N('上课 · shàng kè', 'Class begins', '수업 시작'), N('下课 · xià kè', 'Class is over', '수업 끝'),
        N('跟我读 · gēn wǒ dú', 'Read after me', '따라 읽으세요'), N('再说一遍 · zài shuō yí biàn', 'Say that again, please', '다시 한 번 말해 주세요'),
      ],
    }],
  },
  {
    week: 1,
    title: g('Thank You, Goodbyes & Quick Check-Ins', '감사·작별 인사'),
    chapterTitle: '谢谢你！',
    words: [
      W('不客气', 'bú kèqi', "you're welcome", '천만에요', pos.phrase), W('谢谢', 'xièxie', 'thank you', '고마워요', pos.verb),
      W('再见', 'zàijiàn', 'goodbye', '안녕히 가세요', pos.phrase), W('明天见', 'míngtiān jiàn', 'see you tomorrow', '내일 봐요', pos.phrase),
      W('慢走', 'màn zǒu', 'take care (to someone leaving)', '조심히 가세요', pos.phrase), W('拜拜', 'báibai', 'bye-bye', '바이바이', pos.phrase),
    ],
    listen: [
      P('谢谢你！', 'Xièxie nǐ!', 'Thank you!', '고마워요!'), P('不客气！', 'Bú kèqi!', "You're welcome!", '천만에요!'),
      P('明天见！', 'Míngtiān jiàn!', 'See you tomorrow!', '내일 봐요!'), P('慢走！', 'Màn zǒu!', 'Take care!', '조심히 가세요!'),
    ],
    builds: [
      build('See you tomorrow!', '내일 봐요!', ['明天', '见', '！'], ['再', '谢谢']),
      build('Thank you, goodbye!', '고마워요, 안녕히 가세요!', ['谢谢', '你，', '再见', '！'], ['不', '明天']),
    ],
    fill: fill([null, '你！— ', null, '！'], ['谢谢', '不客气'], ['再见', '明天']),
    bubble: P('谢谢你！', 'Xièxie nǐ!', 'Thank you!', '고마워요!'),
    dialogue: [
      A('谢谢你！', 'Xièxie nǐ!', 'Thank you!', '고마워요!'),
      B('不客气！', 'Bú kèqi!', "You're welcome!", '천만에요!'),
      A('明天见！', 'Míngtiān jiàn!', 'See you tomorrow!', '내일 봐요!'),
      B('拜拜！再见！', 'Báibai! Zàijiàn!', 'Bye-bye! Goodbye!', '바이바이! 안녕히 가세요!'),
    ],
    q: g('What does B say after "谢谢你"?', '"谢谢你" 다음에 B는 뭐라고 해요?'),
    speaks: [
      speak(['谢谢', '你！'], 'Xièxie nǐ!', 'Thank you!', '고마워요!'),
      speak(['明天', '见！', '拜拜！'], 'Míngtiān jiàn! Báibai!', 'See you tomorrow! Bye-bye!', '내일 봐요! 바이바이!'),
    ],
    notes: [{
      h: g('Ways to say goodbye', '작별 인사 표현'),
      items: [
        N('再见 · zàijiàn', 'Goodbye (works everywhere)', '안녕히 가세요 (어디서나)'), N('拜拜 · báibai', 'Bye-bye (casual)', '바이바이 (친한 사이)'),
        N('明天见 · míngtiān jiàn', 'See you tomorrow', '내일 봐요'), N('慢走 · màn zǒu', 'Take care — said by the host to a guest who is leaving', '조심히 가세요 — 손님을 배웅할 때'),
      ],
    }],
  },
  {
    week: 2,
    title: g('Self-Introductions Made Easy', '쉬운 자기소개'),
    chapterTitle: '我叫小李',
    words: [
      W('认识你很高兴', 'rènshi nǐ hěn gāoxìng', 'nice to meet you', '만나서 반가워요', pos.phrase), W('我叫', 'wǒ jiào', "I'm called…", '제 이름은…', pos.phrase),
      W('名字', 'míngzi', 'name', '이름'), W('什么', 'shénme', 'what', '무엇', pos.q),
      W('哪国人', 'nǎ guó rén', 'from which country', '어느 나라 사람', pos.phrase), W('韩国人', 'Hánguó rén', 'Korean (person)', '한국 사람'),
    ],
    listen: [
      P('我叫小李。', 'Wǒ jiào Xiǎo Lǐ.', "I'm Xiao Li.", '저는 샤오리예요.'), P('你叫什么名字？', 'Nǐ jiào shénme míngzi?', "What's your name?", '이름이 뭐예요?'),
      P('你是哪国人？', 'Nǐ shì nǎ guó rén?', 'Where are you from?', '어느 나라 사람이에요?'), P('认识你很高兴！', 'Rènshi nǐ hěn gāoxìng!', 'Nice to meet you!', '만나서 반가워요!'),
    ],
    builds: [
      build("What's your name?", '이름이 뭐예요?', ['你', '叫', '什么', '名字', '？'], ['我', '哪']),
      build("I'm from Korea.", '저는 한국 사람이에요.', ['我', '是', '韩国', '人', '。'], ['叫', '你']),
    ],
    fill: fill(['我', null, '小李。你是', null, '人？'], ['叫', '哪国'], ['是', '什么']),
    bubble: P('你叫什么名字？', 'Nǐ jiào shénme míngzi?', "What's your name?", '이름이 뭐예요?'),
    dialogue: [
      A('你好，我叫小李。你叫什么名字？', 'Nǐ hǎo, wǒ jiào Xiǎo Lǐ. Nǐ jiào shénme míngzi?', "Hi, I'm Xiao Li. What's your name?", '안녕하세요, 저는 샤오리예요. 이름이 뭐예요?'),
      B('我叫Alex。认识你很高兴！', 'Wǒ jiào Alex. Rènshi nǐ hěn gāoxìng!', "I'm Alex. Nice to meet you!", '저는 알렉스예요. 만나서 반가워요!'),
      A('你是哪国人？', 'Nǐ shì nǎ guó rén?', 'Where are you from?', '어느 나라 사람이에요?'),
      B('我是美国人。', 'Wǒ shì Měiguó rén.', "I'm American.", '저는 미국 사람이에요.'),
    ],
    q: g('What does Alex say after giving their name?', '알렉스는 이름을 말한 뒤 뭐라고 해요?'),
    speaks: [
      speak(['你好，', '我叫', '小李。'], 'Nǐ hǎo, wǒ jiào Xiǎo Lǐ.', "Hi, I'm Xiao Li.", '안녕하세요, 저는 샤오리예요.'),
      speak(['认识你', '很高兴！'], 'Rènshi nǐ hěn gāoxìng!', 'Nice to meet you!', '만나서 반가워요!'),
    ],
    notes: [{
      h: g('Useful phrases', '유용한 표현'),
      items: [
        N('我叫…… · wǒ jiào…', "I'm called…", '제 이름은 …예요'), N('你是哪国人？', 'Where are you from?', '어느 나라 사람이에요?'),
        N('我是……人 · wǒ shì … rén', "I'm from… (我是韩国人 = I'm Korean)", '저는 … 사람이에요 (我是韩国人 = 한국 사람)'), N('认识你很高兴', 'Nice to meet you', '만나서 반가워요'),
      ],
    }],
  },
  {
    week: 2,
    title: g('Friends, Family & "What About You?"', '친구, 가족 그리고 "너는?"'),
    chapterTitle: '这是我的朋友',
    words: [
      W('朋友', 'péngyou', 'friend', '친구'), W('学生', 'xuésheng', 'student', '학생'),
      W('爸爸', 'bàba', 'dad', '아빠'), W('妈妈', 'māma', 'mom', '엄마'),
      W('哥哥', 'gēge', 'older brother', '형 / 오빠'), W('姐姐', 'jiějie', 'older sister', '누나 / 언니'),
    ],
    listen: [
      P('这是我的朋友。', 'Zhè shì wǒ de péngyou.', 'This is my friend.', '이 사람은 제 친구예요.'), P('你是学生吗？', 'Nǐ shì xuésheng ma?', 'Are you a student?', '학생이에요?'),
      P('我工作了。', 'Wǒ gōngzuò le.', 'I work now.', '저는 일해요.'), P('你呢？', 'Nǐ ne?', 'What about you?', '당신은요?'),
    ],
    builds: [
      build('This is my friend.', '이 사람은 제 친구예요.', ['这', '是', '我的', '朋友', '。'], ['你', '学生']),
      build('Are you a student?', '학생이에요?', ['你', '是', '学生', '吗', '？'], ['呢', '朋友']),
    ],
    fill: fill(['不是，我', null, '了。你', null, '？'], ['工作', '呢'], ['吗', '学生']),
    bubble: P('这是我的朋友。', 'Zhè shì wǒ de péngyou.', 'This is my friend.', '이 사람은 제 친구예요.'),
    dialogue: [
      A('这是我的朋友，他叫大卫。', 'Zhè shì wǒ de péngyou, tā jiào Dàwèi.', 'This is my friend, his name is David.', '이 사람은 제 친구예요, 이름은 데이비드예요.'),
      B('你好！你是学生吗？', 'Nǐ hǎo! Nǐ shì xuésheng ma?', 'Hi! Are you a student?', '안녕하세요! 학생이에요?'),
      A('不是，我工作了。你呢？', 'Bú shì, wǒ gōngzuò le. Nǐ ne?', 'No, I work. What about you?', '아니요, 일해요. 당신은요?'),
    ],
    q: g('Who is 大卫 (David)?', '大卫(데이비드)는 누구예요?'),
    speaks: [
      speak(['这是', '我的', '朋友。'], 'Zhè shì wǒ de péngyou.', 'This is my friend.', '이 사람은 제 친구예요.'),
      speak(['我', '工作了。', '你呢？'], 'Wǒ gōngzuò le. Nǐ ne?', 'I work. What about you?', '저는 일해요. 당신은요?'),
    ],
    notes: [{
      h: g('Everyday family words', '가족 호칭'),
      items: [
        N('爸爸 · bàba / 妈妈 · māma', 'dad / mom', '아빠 / 엄마'), N('哥哥 · gēge / 姐姐 · jiějie', 'older brother / older sister', '형·오빠 / 누나·언니'),
        N('弟弟 · dìdi / 妹妹 · mèimei', 'younger brother / younger sister', '남동생 / 여동생'), N('你呢？ · nǐ ne?', '"And you?" — bounces the question back', '"당신은요?" — 같은 질문을 되물을 때'),
      ],
    }],
  },
  {
    week: 3,
    title: g('Numbers, Age & Everyday Courtesy', '숫자, 나이 그리고 예절'),
    chapterTitle: '你多大了？',
    words: [
      W('二十五', 'èrshíwǔ', 'twenty-five', '스물다섯', pos.num), W('四', 'sì', 'four', '넷', pos.num),
      W('今年', 'jīnnián', 'this year', '올해'), W('岁', 'suì', 'years old', '살 (나이)', pos.mw),
      W('多大', 'duō dà', 'how old (peers / adults)', '몇 살 (또래·성인)', pos.q), W('几', 'jǐ', 'how many (under 10)', '몇 (10 미만)', pos.q),
    ],
    listen: [
      P('你几岁了？', 'Nǐ jǐ suì le?', 'How old are you? (to a child)', '몇 살이니? (아이에게)'),
      P('你多大了？', 'Nǐ duō dà le?', 'How old are you? (to a peer)', '몇 살이에요? (또래에게)'),
      P('您多大年纪了？', 'Nín duō dà niánjì le?', 'How old are you? (to an elder)', '연세가 어떻게 되세요? (어른께)'),
      P('我家有四口人。', 'Wǒ jiā yǒu sì kǒu rén.', 'There are four people in my family.', '우리 가족은 네 명이에요.'),
    ],
    builds: [
      build('There are four people in my family.', '우리 가족은 네 명이에요.', ['我家', '有', '四', '口', '人', '。'], ['岁', '几']),
      build("I'm 25 this year.", '저는 올해 스물다섯 살이에요.', ['我', '今年', '二十五', '岁', '。'], ['口', '多大']),
    ],
    fill: fill(['我今年二十五', null, '。你', null, '了？'], ['岁', '多大'], ['口', '几']),
    bubble: P('你多大了？', 'Nǐ duō dà le?', 'How old are you?', '몇 살이에요?'),
    dialogue: [
      A('你多大了？', 'Nǐ duō dà le?', 'How old are you?', '몇 살이에요?'),
      B('我今年二十五岁。', 'Wǒ jīnnián èrshíwǔ suì.', "I'm 25 this year.", '저는 올해 스물다섯 살이에요.'),
      A('你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', 'How many people are in your family?', '가족이 몇 명이에요?'),
      B('我家有四口人。', 'Wǒ jiā yǒu sì kǒu rén.', 'There are four people in my family.', '우리 가족은 네 명이에요.'),
      A('太好了！', 'Tài hǎo le!', "That's great!", '정말 좋네요!'),
    ],
    q: g('How old is B this year?', 'B는 올해 몇 살이에요?'),
    speaks: [
      speak(['您', '多大', '年纪了？'], 'Nín duō dà niánjì le?', 'How old are you? (to an elder)', '연세가 어떻게 되세요?'),
      speak(['我家', '有', '四口人。'], 'Wǒ jiā yǒu sì kǒu rén.', 'There are four people in my family.', '우리 가족은 네 명이에요.'),
    ],
    notes: [{
      h: g('Cultural tip: asking someone’s age', '문화 팁: 나이 묻기'),
      items: [
        N('你几岁了？', 'Kids (under 10)', '어린이 (10살 미만)'), N('你多大了？', 'Peers / adults', '또래 / 성인'),
        N('您多大年纪了？', 'Elders (polite)', '어르신 (공손하게)'), N('太好了！ · tài hǎo le', "That's great!", '정말 좋네요!'),
      ],
    }],
  },
  {
    week: 3,
    title: g('Food, Skills & "How Do You Say That?"', '음식, 실력 그리고 "어떻게 말해요?"'),
    chapterTitle: '你会说汉语吗？',
    words: [
      W('一点儿', 'yìdiǎnr', 'a little', '조금'), W('汉语', 'Hànyǔ', 'Chinese (language)', '중국어'),
      W('好吃', 'hǎochī', 'delicious', '맛있다', pos.adj), W('喜欢', 'xǐhuan', 'to like', '좋아하다', pos.verb),
      W('中国菜', 'Zhōngguó cài', 'Chinese food', '중국 음식'), W('怎么说', 'zěnme shuō', 'how to say', '어떻게 말해요', pos.phrase),
    ],
    listen: [
      P('这个怎么说？', 'Zhège zěnme shuō?', 'How do you say this?', '이거 어떻게 말해요?'),
      P('这个字怎么写？', 'Zhège zì zěnme xiě?', 'How do you write this character?', '이 글자 어떻게 써요?'),
      P('很好吃！', 'Hěn hǎochī!', 'So good!', '정말 맛있어요!'),
      P('我会说一点儿。', 'Wǒ huì shuō yìdiǎnr.', 'I can speak a little.', '조금 할 수 있어요.'),
    ],
    builds: [
      build('Can you speak Chinese?', '중국어 할 줄 알아요?', ['你', '会', '说', '汉语', '吗', '？'], ['写', '好吃']),
      build('How do you say this?', '이거 어떻게 말해요?', ['这个', '怎么', '说', '？'], ['写', '会']),
    ],
    fill: fill(['我', null, '说', null, '汉语。'], ['会', '一点儿'], ['很', '怎么']),
    bubble: P('你会说汉语吗？', 'Nǐ huì shuō Hànyǔ ma?', 'Can you speak Chinese?', '중국어 할 줄 알아요?'),
    dialogue: [
      A('你会说汉语吗？', 'Nǐ huì shuō Hànyǔ ma?', 'Can you speak Chinese?', '중국어 할 줄 알아요?'),
      B('我会说一点儿！', 'Wǒ huì shuō yìdiǎnr!', 'I can speak a little bit!', '조금 할 수 있어요!'),
      A('中国菜好吃吗？', 'Zhōngguó cài hǎochī ma?', 'Is Chinese food good?', '중국 음식 맛있어요?'),
      B('很好吃！我最喜欢吃饺子。', 'Hěn hǎochī! Wǒ zuì xǐhuan chī jiǎozi.', 'So good! My favorite is dumplings.', '정말 맛있어요! 저는 만두를 제일 좋아해요.'),
    ],
    q: g('How much Chinese can B speak?', 'B는 중국어를 얼마나 할 수 있어요?'),
    speaks: [
      speak(['我', '会说', '一点儿！'], 'Wǒ huì shuō yìdiǎnr!', 'I can speak a little bit!', '조금 할 수 있어요!'),
      speak(['请问，', '这个', '怎么说？'], 'Qǐngwèn, zhège zěnme shuō?', 'Excuse me, how do you say this?', '실례지만, 이거 어떻게 말해요?'),
    ],
    notes: [{
      h: g('Survival questions', '필수 질문'),
      items: [
        N('这个怎么说？', 'How do you say this?', '이거 어떻게 말해요?'), N('这个字怎么写？', 'How do you write this character?', '이 글자 어떻게 써요?'),
        N('请问…… · qǐngwèn', 'Excuse me… (before a question)', '실례지만… (질문하기 전에)'), N('我最喜欢吃…… ', 'My favorite food is…', '제가 제일 좋아하는 음식은…'),
      ],
    }],
  },
];

/* ---------- HSK 1 (Exam Prep) ---------- */
const EXAM: Lesson[] = [
  {
    week: 1,
    title: g('你好 · Pinyin & Greetings', '你好 · 병음과 인사'),
    chapterTitle: '你好',
    words: [
      W('没关系', 'méi guānxi', "that's OK", '괜찮아요', pos.phrase), W('你', 'nǐ', 'you', '너, 당신', pos.pron),
      W('好', 'hǎo', 'good', '좋다', pos.adj), W('您', 'nín', 'you (polite)', '당신 (존칭)', pos.pron),
      W('你们', 'nǐmen', 'you (plural)', '너희, 여러분', pos.pron), W('对不起', 'duìbuqǐ', "I'm sorry", '미안해요', pos.phrase),
    ],
    listen: [
      P('你好！', 'Nǐ hǎo!', 'Hello!', '안녕하세요!'), P('您好！', 'Nín hǎo!', 'Hello! (polite)', '안녕하세요! (존댓말)'),
      P('你们好！', 'Nǐmen hǎo!', 'Hello, everyone!', '여러분 안녕하세요!'), P('对不起！', 'Duìbuqǐ!', "I'm sorry!", '미안해요!'),
    ],
    builds: [
      build('Hello, everyone!', '여러분 안녕하세요!', ['你们', '好', '！'], ['您', '对不起']),
      build("I'm sorry! — That's OK!", '미안해요! — 괜찮아요!', ['对不起', '！', '没关系', '！'], ['你', '好']),
    ],
    fill: fill([null, '！— ', null, '！'], ['对不起', '没关系'], ['你们', '您好']),
    bubble: P('您好！', 'Nín hǎo!', 'Hello! (polite)', '안녕하세요!'),
    dialogue: [
      A('你好！', 'Nǐ hǎo!', 'Hello!', '안녕하세요!'),
      B('您好！', 'Nín hǎo!', 'Hello! (polite)', '안녕하세요! (존댓말)'),
      A('对不起！', 'Duìbuqǐ!', "I'm sorry!", '미안해요!'),
      B('没关系！', 'Méi guānxi!', "That's OK!", '괜찮아요!'),
    ],
    q: g('How does B answer "对不起"?', '"对不起"에 B는 어떻게 대답해요?'),
    speaks: [
      speak(['你好！'], 'Nǐ hǎo! (say: ní hǎo)', 'Hello!', '안녕하세요!'),
      speak(['对不起！', '没关系！'], 'Duìbuqǐ! Méi guānxi!', "I'm sorry! — That's OK!", '미안해요! — 괜찮아요!'),
    ],
    notes: [
      {
        h: g('Pinyin: initials & finals (1)', '병음: 성모와 운모 (1)'),
        items: [N('b p m f d t n l g k h j q x', 'Initials', '성모'), N('a o e i u ü er', 'Finals', '운모')],
      },
      {
        h: g('Four tones & tone sandhi', '4성과 성조 변화'),
        items: [
          N('ā · á · ǎ · à', '1st high · 2nd rising · 3rd dipping · 4th falling', '1성 높게 · 2성 올리고 · 3성 내렸다 올리고 · 4성 내리기'),
          N('3 + 3 → 2 + 3', 'nǐ hǎo is pronounced ní hǎo', 'nǐ hǎo는 ní hǎo로 읽어요'),
        ],
      },
      {
        h: g('Characters & strokes', '한자와 필획'),
        items: [N('一 丨 丿 丶 ㇏', 'Basic strokes', '기본 필획'), N('一 二 三 十 八 六', 'Practice characters', '연습 한자')],
      },
    ],
  },
  {
    week: 1,
    title: g('谢谢你 · Neutral Tone & Politeness', '谢谢你 · 경성과 예절'),
    chapterTitle: '谢谢你',
    words: [
      W('不客气', 'bú kèqi', "you're welcome", '천만에요', pos.phrase), W('谢谢', 'xièxie', 'thank you', '고마워요', pos.verb),
      W('再见', 'zàijiàn', 'goodbye', '안녕히 가세요', pos.phrase), W('不', 'bù', 'not, no', '아니다, 안', pos.adv),
      W('小', 'xiǎo', 'small', '작다', pos.adj), W('口', 'kǒu', 'mouth', '입'),
    ],
    listen: [
      P('妈妈', 'māma', 'mom', '엄마'), P('爸爸', 'bàba', 'dad', '아빠'),
      P('谢谢', 'xièxie', 'thank you', '고마워요'), P('朋友', 'péngyou', 'friend', '친구'),
    ],
    builds: [
      build("Thank you! — You're welcome!", '고마워요! — 천만에요!', ['谢谢', '你', '！', '不客气', '！'], ['再见', '不']),
      build('Goodbye, mom!', '엄마, 안녕히 계세요!', ['妈妈', '，', '再见', '！'], ['爸爸', '谢谢']),
    ],
    fill: fill([null, '你！— ', null, '！'], ['谢谢', '不客气'], ['再见', '小']),
    bubble: P('谢谢你！', 'Xièxie nǐ!', 'Thank you!', '고마워요!'),
    dialogue: [
      A('谢谢你！', 'Xièxie nǐ!', 'Thank you!', '고마워요!'),
      B('不客气！', 'Bú kèqi!', "You're welcome!", '천만에요!'),
      A('再见！', 'Zàijiàn!', 'Goodbye!', '안녕히 가세요!'),
      B('再见！', 'Zàijiàn!', 'Goodbye!', '안녕히 가세요!'),
    ],
    q: g('How does B answer "谢谢你"?', '"谢谢你"에 B는 어떻게 대답해요?'),
    speaks: [
      speak(['谢谢', '你！'], 'Xièxie nǐ!', 'Thank you!', '고마워요!'),
      speak(['不客气！', '再见！'], 'Bú kèqi! Zàijiàn!', "You're welcome! Goodbye!", '천만에요! 안녕히 가세요!'),
    ],
    notes: [
      {
        h: g('Pinyin: initials & finals (2)', '병음: 성모와 운모 (2)'),
        items: [N('zh ch sh r z c s', 'Initials', '성모'), N('an en ang eng ong', 'Nasal finals', '비음 운모')],
      },
      {
        h: g('Neutral tone & spelling rule', '경성과 표기 규칙'),
        items: [
          N('māma · bàba · xièxie · péngyou', 'Neutral tone: the last syllable is short and light', '경성: 마지막 음절은 짧고 가볍게'),
          N('iou → iu · uei → ui · uen → un', 'Shortened after an initial: niú, guì, lún', '성모 뒤에서 줄여 써요: niú, guì, lún'),
        ],
      },
      {
        h: g('Characters & strokes', '한자와 필획'),
        items: [N('乛 ∟ 亅', 'Turning and hook strokes', '꺾음·갈고리 필획'), N('口 见 山 小 不', 'Practice characters', '연습 한자')],
      },
    ],
  },
  {
    week: 2,
    title: g("你叫什么名字 · What's Your Name?", '你叫什么名字 · 이름이 뭐예요?'),
    chapterTitle: '你叫什么名字',
    words: [
      W('学生', 'xuésheng', 'student', '학생'), W('老师', 'lǎoshī', 'teacher', '선생님'),
      W('名字', 'míngzi', 'name', '이름'), W('什么', 'shénme', 'what', '무엇', pos.q),
      W('中国', 'Zhōngguó', 'China', '중국'), W('美国', 'Měiguó', 'the USA', '미국'),
    ],
    listen: [
      P('你是老师吗？', 'Nǐ shì lǎoshī ma?', 'Are you a teacher?', '선생님이에요?'), P('我是学生。', 'Wǒ shì xuésheng.', "I'm a student.", '저는 학생이에요.'),
      P('我叫李月。', 'Wǒ jiào Lǐ Yuè.', 'My name is Li Yue.', '제 이름은 리위에예요.'), P('我不是中国人。', 'Wǒ bú shì Zhōngguó rén.', "I'm not Chinese.", '저는 중국 사람이 아니에요.'),
    ],
    builds: [
      build("What's your name?", '이름이 뭐예요?', ['你', '叫', '什么', '名字', '？'], ['吗', '是']),
      build("I'm not a teacher.", '저는 선생님이 아니에요.', ['我', '不', '是', '老师', '。'], ['学生', '吗']),
    ],
    fill: fill(['你是', null, '人', null, '？'], ['美国', '吗'], ['什么', '叫']),
    bubble: P('你叫什么名字？', 'Nǐ jiào shénme míngzi?', "What's your name?", '이름이 뭐예요?'),
    dialogue: [
      A('你叫什么名字？', 'Nǐ jiào shénme míngzi?', "What's your name?", '이름이 뭐예요?'),
      B('我叫李月。你是老师吗？', 'Wǒ jiào Lǐ Yuè. Nǐ shì lǎoshī ma?', 'My name is Li Yue. Are you a teacher?', '제 이름은 리위에예요. 선생님이에요?'),
      A('我不是老师，我是学生。', 'Wǒ bú shì lǎoshī, wǒ shì xuésheng.', "I'm not a teacher, I'm a student.", '저는 선생님이 아니라 학생이에요.'),
    ],
    q: g('What is A?', 'A는 무엇이에요?'),
    speaks: [
      speak(['我', '不是', '老师，', '我是', '学生。'], 'Wǒ bú shì lǎoshī, wǒ shì xuésheng.', "I'm not a teacher, I'm a student.", '저는 선생님이 아니라 학생이에요.'),
      speak(['你', '叫', '什么', '名字？'], 'Nǐ jiào shénme míngzi?', "What's your name?", '이름이 뭐예요?'),
    ],
    notes: [
      {
        h: g('Grammar', '문법'),
        items: [
          N('什么 · 你叫什么名字？', '"what" goes in the object position', '"무엇"은 목적어 자리에 와요'),
          N('Subject + (不)是 + Noun', '是 = to be: 我是学生 / 我不是老师', '是 = ~이다: 我是学生 / 我不是老师'),
          N('…… + 吗？', 'Add 吗 to a statement to make a yes/no question', '문장 끝에 吗를 붙이면 예/아니오 질문'),
        ],
      },
      {
        h: g('Tone change & characters', '성조 변화와 한자'),
        items: [
          N('bù → bú + 4th tone', '不 before a 4th tone: bú shì, bú huì', '4성 앞의 不: bú shì, bú huì'),
          N('月 心 中 人', 'Horizontal before vertical; left-falling before right-falling', '가로획 먼저, 세로획 나중 · 삐침 먼저, 파임 나중'),
        ],
      },
    ],
  },
  {
    week: 2,
    title: g('她是我的汉语老师 · My Chinese Teacher', '她是我的汉语老师 · 내 중국어 선생님'),
    chapterTitle: '她是我的汉语老师',
    words: [
      W('汉语', 'Hànyǔ', 'Chinese (language)', '중국어'), W('朋友', 'péngyou', 'friend', '친구'),
      W('同学', 'tóngxué', 'classmate', '반 친구'), W('谁', 'shéi', 'who', '누구', pos.q),
      W('哪', 'nǎ', 'which', '어느', pos.q), W('呢', 'ne', '(follow-up question)', '(되묻기)', pos.part),
    ],
    listen: [
      P('她是谁？', 'Tā shì shéi?', 'Who is she?', '그녀는 누구예요?'), P('他是我的朋友。', 'Tā shì wǒ de péngyou.', 'He is my friend.', '그는 제 친구예요.'),
      P('你是哪国人？', 'Nǐ shì nǎ guó rén?', 'Which country are you from?', '어느 나라 사람이에요?'), P('你呢？', 'Nǐ ne?', 'And you?', '당신은요?'),
    ],
    builds: [
      build('She is my Chinese teacher.', '그녀는 제 중국어 선생님이에요.', ['她', '是', '我的', '汉语', '老师', '。'], ['他', '谁']),
      build('Which country are you from?', '어느 나라 사람이에요?', ['你', '是', '哪', '国', '人', '？'], ['谁', '呢']),
    ],
    fill: fill(['他是', null, '同学。你', null, '？'], ['我的', '呢'], ['谁', '哪']),
    bubble: P('她是谁？', 'Tā shì shéi?', 'Who is she?', '그녀는 누구예요?'),
    dialogue: [
      A('她是谁？', 'Tā shì shéi?', 'Who is she?', '그녀는 누구예요?'),
      B('她是我的汉语老师。', 'Tā shì wǒ de Hànyǔ lǎoshī.', 'She is my Chinese teacher.', '그녀는 제 중국어 선생님이에요.'),
      A('他呢？', 'Tā ne?', 'And him?', '그는요?'),
      B('他是我的同学。', 'Tā shì wǒ de tóngxué.', 'He is my classmate.', '그는 제 반 친구예요.'),
    ],
    q: g('What does she teach?', '그녀는 무엇을 가르쳐요?'),
    speaks: [
      speak(['她是', '我的', '汉语老师。'], 'Tā shì wǒ de Hànyǔ lǎoshī.', 'She is my Chinese teacher.', '그녀는 제 중국어 선생님이에요.'),
      speak(['你是', '哪国人？'], 'Nǐ shì nǎ guó rén?', 'Which country are you from?', '어느 나라 사람이에요?'),
    ],
    notes: [{
      h: g('Grammar', '문법'),
      items: [
        N('谁 · 她是谁？', 'who', '누구'), N('哪 · 你是哪国人？', 'which', '어느'),
        N('的 · 我的老师', 'possession: my teacher', '소유: 나의 선생님'), N('呢 · 我是学生，你呢？', 'follow-up: "and you?"', '되묻기: "당신은요?"'),
        N('她 / 他 · tā', 'she / he (same sound)', '그녀 / 그 (발음 같음)'),
      ],
    }],
  },
  {
    week: 3,
    title: g('她女儿今年二十岁 · Numbers, Family & Age', '她女儿今年二十岁 · 숫자, 가족, 나이'),
    chapterTitle: '她女儿今年二十岁',
    words: [
      W('二十', 'èrshí', 'twenty', '스물', pos.num), W('女儿', "nǚ'ér", 'daughter', '딸'),
      W('家', 'jiā', 'home, family', '집, 가족'), W('岁', 'suì', 'years old', '살 (나이)', pos.mw),
      W('今年', 'jīnnián', 'this year', '올해'), W('几', 'jǐ', 'how many (under 10)', '몇 (10 미만)', pos.q),
    ],
    listen: [
      P('我家有三口人。', 'Wǒ jiā yǒu sān kǒu rén.', 'There are three people in my family.', '우리 가족은 세 명이에요.'),
      P('她今年二十岁了。', 'Tā jīnnián èrshí suì le.', 'She is 20 this year.', '그녀는 올해 스무 살이에요.'),
      P('他今年十八岁。', 'Tā jīnnián shíbā suì.', 'He is 18 this year.', '그는 올해 열여덟 살이에요.'),
      P('你女儿多大了？', 'Nǐ nǚ\'ér duō dà le?', 'How old is your daughter?', '따님은 몇 살이에요?'),
    ],
    builds: [
      build('There are three people in my family.', '우리 가족은 세 명이에요.', ['我家', '有', '三', '口', '人', '。'], ['几', '岁']),
      build('Her daughter is 20 this year.', '그녀의 딸은 올해 스무 살이에요.', ['她女儿', '今年', '二十', '岁', '了', '。'], ['几', '口']),
    ],
    fill: fill(['你家有', null, '口人？我家有', null, '口人。'], ['几', '三'], ['多', '岁']),
    bubble: P('你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', 'How many people are in your family?', '가족이 몇 명이에요?'),
    dialogue: [
      A('你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', 'How many people are in your family?', '가족이 몇 명이에요?'),
      B('我家有三口人。', 'Wǒ jiā yǒu sān kǒu rén.', 'Three people.', '세 명이에요.'),
      A('你女儿多大了？', "Nǐ nǚ'ér duō dà le?", 'How old is your daughter?', '따님은 몇 살이에요?'),
      B('她今年二十岁了。', 'Tā jīnnián èrshí suì le.', 'She is 20 this year.', '올해 스무 살이에요.'),
    ],
    q: g("How old is B's daughter?", 'B의 딸은 몇 살이에요?'),
    speaks: [
      speak(['她女儿', '今年', '二十岁了。'], "Tā nǚ'ér jīnnián èrshí suì le.", 'Her daughter is 20 this year.', '그녀의 딸은 올해 스무 살이에요.'),
      speak(['你家', '有', '几口人？'], 'Nǐ jiā yǒu jǐ kǒu rén?', 'How many people are in your family?', '가족이 몇 명이에요?'),
    ],
    notes: [
      {
        h: g('Grammar', '문법'),
        items: [
          N('几 · 你几岁了？', 'how many — for numbers under 10 (a child’s age)', '몇 — 10 미만 (아이 나이)'),
          N('多大 · 你多大了？', 'how old — for peers and adults', '몇 살 — 또래·성인'),
          N('了 · 今年20岁了', 'change of state: "has turned 20"', '상태 변화: "스무 살이 됐어요"'),
          N('十一 11 · 二十 20 · 九十九 99', 'Numbers 1–99', '숫자 1–99'),
        ],
      },
      {
        h: g('Tone change', '성조 변화'),
        items: [N('yī → yì / yí', '一 is yì before 1st, 2nd, 3rd tones and yí before a 4th tone (yí kuài)', '一는 1·2·3성 앞에서 yì, 4성 앞에서 yí (yí kuài)')],
      },
    ],
  },
  {
    week: 3,
    title: g('我会说汉语 · I Can Speak Chinese', '我会说汉语 · 중국어를 할 수 있어요'),
    chapterTitle: '我会说汉语',
    words: [
      W('写', 'xiě', 'to write', '쓰다', pos.verb), W('说', 'shuō', 'to speak', '말하다', pos.verb),
      W('做', 'zuò', 'to make, to cook', '만들다', pos.verb), W('读', 'dú', 'to read', '읽다', pos.verb),
      W('好吃', 'hǎochī', 'delicious', '맛있다', pos.adj), W('汉字', 'Hànzì', 'Chinese characters', '한자'),
    ],
    listen: [
      P('我会说汉语。', 'Wǒ huì shuō Hànyǔ.', 'I can speak Chinese.', '저는 중국어를 할 수 있어요.'),
      P('我不会写汉字。', 'Wǒ bú huì xiě Hànzì.', "I can't write Chinese characters.", '저는 한자를 못 써요.'),
      P('中国菜很好吃。', 'Zhōngguó cài hěn hǎochī.', 'Chinese food is delicious.', '중국 음식은 아주 맛있어요.'),
      P('这个字怎么读？', 'Zhège zì zěnme dú?', 'How do you read this character?', '이 글자 어떻게 읽어요?'),
    ],
    builds: [
      build('Can you speak Chinese?', '중국어 할 줄 알아요?', ['你', '会', '说', '汉语', '吗', '？'], ['写', '很']),
      build('How do you write this character?', '이 글자 어떻게 써요?', ['这个', '字', '怎么', '写', '？'], ['读', '会']),
    ],
    fill: fill(['我', null, '说汉语，不会', null, '汉字。'], ['会', '写'], ['很', '读']),
    bubble: P('你会说汉语吗？', 'Nǐ huì shuō Hànyǔ ma?', 'Can you speak Chinese?', '중국어 할 줄 알아요?'),
    dialogue: [
      A('你会说汉语吗？', 'Nǐ huì shuō Hànyǔ ma?', 'Can you speak Chinese?', '중국어 할 줄 알아요?'),
      B('我会说汉语，不会写汉字。', 'Wǒ huì shuō Hànyǔ, bú huì xiě Hànzì.', "I can speak Chinese, but can't write characters.", '중국어는 할 수 있지만 한자는 못 써요.'),
      A('中国菜好吃吗？', 'Zhōngguó cài hǎochī ma?', 'Is Chinese food delicious?', '중국 음식 맛있어요?'),
      B('很好吃！', 'Hěn hǎochī!', 'Very delicious!', '아주 맛있어요!'),
    ],
    q: g('What can’t B do with Chinese characters?', 'B는 한자를 어떻게 못 해요?'),
    speaks: [
      speak(['我会说汉语，', '不会', '写汉字。'], 'Wǒ huì shuō Hànyǔ, bú huì xiě Hànzì.', "I can speak Chinese, but can't write characters.", '중국어는 할 수 있지만 한자는 못 써요.'),
      speak(['中国菜', '很', '好吃！'], 'Zhōngguó cài hěn hǎochī!', 'Chinese food is very delicious!', '중국 음식은 아주 맛있어요!'),
    ],
    notes: [{
      h: g('Grammar & characters', '문법과 한자'),
      items: [
        N('Subject + (不)会 + Verb', '会 = can (a learned skill): 我会做中国菜', '会 = 배워서 할 수 있다: 我会做中国菜'),
        N('Subject + 很 + Adj', 'Adjective as the predicate: 中国菜很好吃', '형용사 술어: 中国菜很好吃'),
        N('怎么 + Verb', 'how: 这个字怎么写？', '어떻게: 这个字怎么写？'),
        N('东 我 西', 'Practice characters', '연습 한자'),
      ],
    }],
  },
];

const basics = ZH_BASICS.map(({ id, ...l }, i): Unit => ({ ...l, id: id ?? `basics${i + 1}`, label: `Basics ${i + 1}` }));
const lessons = (prefix: string, ls: Lesson[]) => ls.map((l, i): Unit => ({ ...l, id: `${prefix}${i + 1}`, label: `Lesson ${i + 1}` }));

export const ZH_SPEAK: Unit[] = [...basics, ...lessons('ge_l', SPEAK)];
const hsk2: Unit[] = HSK2.map((l, i): Unit => ({ ...l, id: `hsk2_l${i + 1}`, label: `HSK 2 · Lesson ${i + 1}` }));
const hsk3: Unit[] = [...HSK3A, ...HSK3B, ...HSK3C, ...HSK3D].map((l, i): Unit => ({ ...l, id: `hsk3_l${i + 1}`, label: `HSK 3 · Lesson ${i + 1}` }));
const hsk4: Unit[] = [...HSK4A, ...HSK4B, ...HSK4C, ...HSK4D].map((l, i): Unit => ({ ...l, id: `hsk4_l${i + 1}`, label: `HSK 4 · Lesson ${i + 1}` }));
const hsk5: Unit[] = [...HSK5A, ...HSK5B, ...HSK5C, ...HSK5D, ...HSK5E, ...HSK5F, ...HSK5G, ...HSK5H, ...HSK5I, ...HSK5J, ...HSK5K, ...HSK5L, ...HSK5M, ...HSK5N, ...HSK5O, ...HSK5P, ...HSK5Q, ...HSK5R, ...HSK5S, ...HSK5T, ...HSK5U, ...HSK5V, ...HSK5W, ...HSK5X, ...HSK5Y, ...HSK5Z, ...HSK5AA].map((l, i): Unit => ({ ...l, id: `hsk5_l${i + 1}`, label: `HSK 5 · Lesson ${i + 1}` }));
const hsk6: Unit[] = [...HSK6A, ...HSK6B, ...HSK6C, ...HSK6D, ...HSK6E, ...HSK6F, ...HSK6G, ...HSK6H, ...HSK6I, ...HSK6J, ...HSK6K, ...HSK6L, ...HSK6M, ...HSK6N, ...HSK6O, ...HSK6P, ...HSK6Q, ...HSK6R, ...HSK6S, ...HSK6T, ...HSK6U, ...HSK6V, ...HSK6W, ...HSK6X, ...HSK6Y, ...HSK6Z, ...HSK6AA, ...HSK6AB, ...HSK6AC, ...HSK6AD].map((l, i): Unit => ({ ...l, id: `hsk6_l${i + 1}`, label: `HSK 6 · Lesson ${i + 1}` }));
const hsk79: Unit[] = [...HSK79A, ...HSK79B, ...HSK79C, ...HSK79D, ...HSK79E, ...HSK79F, ...HSK79G, ...HSK79H, ...HSK79I, ...HSK79J, ...HSK79K, ...HSK79L, ...HSK79M, ...HSK79N, ...HSK79O, ...HSK79P, ...HSK79Q, ...HSK79R, ...HSK79S, ...HSK79T, ...HSK79U, ...HSK79V].map((l, i): Unit => ({ ...l, id: `hsk79_l${i + 1}`, label: `HSK 7–9 · Lesson ${i + 1}` }));
const hsk1x: Unit[] = HSK1X.map((l, i): Unit => ({ ...l, id: `hsk1x_l${i + 1}`, label: `HSK 1 · Lesson ${i + 7}` }));
export const ZH_EXAM: Unit[] = [...lessons('hsk_l', EXAM), ...hsk1x, ...hsk2, ...hsk3, ...hsk4, ...hsk5, ...hsk6, ...hsk79];

/** Where a learner starts on the exam node map. Band 0 = no placement (HSK 1, Lesson 1); band 1 = Basics; band N = HSK N, Lesson 1. */
export function examStartIndex(band: number): number {
  if (band >= 6) return zhBandRange(band)[0];
  const id = band <= 0 ? 'hsk_l1' : band === 1 ? 'basics1' : `hsk${band}_l1`;
  return Math.max(0, ZH_EXAM.findIndex((u) => u.id === id));
}

/** ZH_EXAM index range [from, to) of placement bands 6–9 (HSK 6, then HSK 7–9 in three parts). The list has no per-level tags for 7–9, so the 212 lessons are split evenly in list order. */
export function zhBandRange(band: number): [number, number] {
  const at = (id: string) => ZH_EXAM.findIndex((u) => u.id === id);
  if (band === 6) return [at('hsk6_l1'), at('hsk79_l1')];
  const start = at('hsk79_l1');
  const n = ZH_EXAM.filter((u) => u.id.startsWith('hsk79_')).length;
  const part = Math.ceil(n / 3);
  const k = band - 7;
  return [start + k * part, Math.min(start + (k + 1) * part, ZH_EXAM.length)];
}

export type ExamLevel = { label: string; from: number; to: number };
/** HSK levels as contiguous ranges of ZH_EXAM indexes (HSK 7–9 is one band in the course). */
export function zhExamLevels(): ExamLevel[] {
  const out: ExamLevel[] = [];
  ZH_EXAM.forEach((u, i) => {
    const m = /^hsk(\d)/.exec(u.id) ?? (u.id.startsWith("hsk_l") ? ["", "1"] : null);
    if (!m) return;
    const n = Number(m[1]);
    const key = n >= 7 ? 7 : n;
    const label = key === 7 ? "HSK 7–9급" : `HSK ${key}급`;
    const last = out[out.length - 1];
    if (last && last.label === label) last.to = i; else out.push({ label, from: i, to: i });
  });
  return out;
}
