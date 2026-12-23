// HSK 2 exam prep: the 150 new HSK 2 words (HSK 2.0 list; with HSK 1's 150 that makes 300),
// 25 lessons of 6 words. Same 6-step lesson shape as the HSK 1 track in zh.ts.
// Source list: Wikibooks "HSK Guide/HSK 2 Vocab" (pinyin spelling fixed: 旅游 lǚ yóu).
// Sentences and translations are written for this course and need native-speaker review.
import type { Build, Fill, G, Phrase, Speak, Word } from '../content';
import type { Lesson } from './zh-basics';

const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), pron: g('pronoun', '대명사'), adj: g('adjective', '형용사'),
  num: g('number', '수사'), part: g('particle', '조사'), mw: g('measure word', '양사'), q: g('question word', '의문사'),
  phrase: g('phrase', '표현'), adv: g('adverb', '부사'), prep: g('preposition', '전치사'), conj: g('conjunction', '접속사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

export const HSK2: Lesson[] = [
  /* 1 · family */
  {
    week: 1,
    title: g('Family members', '가족'),
    chapterTitle: '家人',
    words: [
      W('哥哥', 'gē ge', 'older brother', '형, 오빠', pos.noun), W('姐姐', 'jiě jie', 'older sister', '누나, 언니', pos.noun),
      W('弟弟', 'dì di', 'younger brother', '남동생', pos.noun), W('妹妹', 'mèi mei', 'younger sister', '여동생', pos.noun),
      W('丈夫', 'zhàng fu', 'husband', '남편', pos.noun), W('妻子', 'qī zi', 'wife', '아내', pos.noun),
    ],
    listen: [
      P('我有一个哥哥。', 'Wǒ yǒu yí ge gēge.', 'I have an older brother.', '저는 형/오빠가 있어요.'),
      P('她是我的姐姐。', 'Tā shì wǒ de jiějie.', 'She is my older sister.', '그녀는 제 누나/언니예요.'),
      P('他是我的丈夫。', 'Tā shì wǒ de zhàngfu.', 'He is my husband.', '그는 제 남편이에요.'),
      P('我的妹妹很好。', 'Wǒ de mèimei hěn hǎo.', 'My younger sister is very nice.', '제 여동생은 아주 좋아요.'),
    ],
    builds: [
      build('I have a younger sister.', '저는 여동생이 있어요.', ['我', '有', '一个', '妹妹', '。'], ['哥哥', '姐姐']),
      build('She is my wife.', '그녀는 제 아내예요.', ['她', '是', '我', '的', '妻子', '。'], ['丈夫', '弟弟']),
    ],
    fill: fill(['我有一个', null, '，一个', null, '。'], ['哥哥', '妹妹'], ['丈夫', '妻子']),
    bubble: P('我有一个哥哥。', 'Wǒ yǒu yí ge gēge.', 'I have an older brother.', '저는 형/오빠가 있어요.'),
    dialogue: [
      A('你有哥哥吗？', 'Nǐ yǒu gēge ma?', 'Do you have an older brother?', '형/오빠 있어요?'),
      B('没有，我有一个弟弟。', 'Méiyǒu, wǒ yǒu yí ge dìdi.', 'No, I have a younger brother.', '아니요, 남동생이 한 명 있어요.'),
      A('你有妹妹吗？', 'Nǐ yǒu mèimei ma?', 'Do you have a younger sister?', '여동생 있어요?'),
      B('有，我有一个妹妹。', 'Yǒu, wǒ yǒu yí ge mèimei.', 'Yes, I have a younger sister.', '네, 여동생이 한 명 있어요.'),
    ],
    q: g('Does B have an older brother?', 'B에게 형/오빠가 있나요?'),
    speaks: [
      speak(['我有一个', '哥哥'], 'Wǒ yǒu yí ge gēge.', 'I have an older brother.', '저는 형/오빠가 있어요.'),
      speak(['她是我的', '姐姐。'], 'Tā shì wǒ de jiějie.', 'She is my older sister.', '그녀는 제 누나/언니예요.'),
    ],
    notes: [{
      h: g('Family words', '가족 단어'),
      items: [
        N('哥哥 / 姐姐', 'older brother / older sister', '형·오빠 / 누나·언니'),
        N('弟弟 / 妹妹', 'younger brother / younger sister', '남동생 / 여동생'),
        N('一个 + noun', 'one + noun: 一个哥哥', '하나 + 명사: 一个哥哥'),
      ],
    }],
  },

  /* 2 · people */
  {
    week: 2,
    title: g('People around you', '주변 사람들'),
    chapterTitle: '人',
    words: [
      W('孩子', 'hái zi', 'child', '아이', pos.noun), W('男', 'nán', 'male', '남자', pos.adj),
      W('女', 'nǚ', 'female', '여자', pos.adj), W('姓', 'xìng', 'surname; to be surnamed', '성(姓)', pos.verb),
      W('大家', 'dà jiā', 'everyone', '여러분, 모두', pos.pron), W('介绍', 'jiè shào', 'introduce', '소개하다', pos.verb),
    ],
    listen: [
      P('我姓王。', 'Wǒ xìng Wáng.', 'My surname is Wang.', '제 성은 왕씨예요.'),
      P('大家好！', 'Dàjiā hǎo!', 'Hello, everyone!', '여러분 안녕하세요!'),
      P('这是我的孩子。', 'Zhè shì wǒ de háizi.', 'This is my child.', '이 아이는 제 아이예요.'),
      P('请你介绍一下。', 'Qǐng nǐ jièshào yíxià.', 'Please introduce yourself.', '소개 좀 해 주세요.'),
    ],
    builds: [
      build('Everyone, this is my child.', '여러분, 이 아이는 제 아이예요.', ['大家', '，', '这是', '我的', '孩子', '。'], ['男', '女']),
      build('She is a female teacher.', '그녀는 여자 선생님이에요.', ['她', '是', '一个', '女', '老师', '。'], ['男', '孩子']),
    ],
    fill: fill([null, '，我', null, '。'], ['姓', '介绍'], ['男', '女']),
    bubble: P('大家好！我姓王。', 'Dàjiā hǎo! Wǒ xìng Wáng.', 'Hello, everyone! My surname is Wang.', '여러분 안녕하세요! 제 성은 왕씨예요.'),
    dialogue: [
      A('你叫什么名字？', 'Nǐ jiào shénme míngzi?', "What's your name?", '이름이 뭐예요?'),
      B('我姓王，你呢？', 'Wǒ xìng Wáng, nǐ ne?', 'My surname is Wang. And you?', '저는 왕씨예요, 당신은요?'),
      A('让我介绍一下，这是我的孩子。', 'Ràng wǒ jièshào yíxià, zhè shì wǒ de háizi.', 'Let me introduce, this is my child.', '소개할게요, 이 아이는 제 아이예요.'),
      B('他是男孩子，很好！', 'Tā shì nánháizi, hěn hǎo!', 'He is a boy, very nice!', '남자아이네요, 아주 좋아요!'),
    ],
    q: g('What is the child in the dialogue?', '대화 속 아이는 누구인가요?'),
    speaks: [
      speak(['大家', '好！', '我姓王。'], 'Dàjiā hǎo! Wǒ xìng Wáng.', 'Hello, everyone! My surname is Wang.', '여러분 안녕하세요! 제 성은 왕씨예요.'),
      speak(['这是我的', '孩子。'], 'Zhè shì wǒ de háizi.', 'This is my child.', '이 아이는 제 아이예요.'),
    ],
    notes: [{
      h: g('Introducing people', '사람 소개하기'),
      items: [
        N('我姓 + surname', 'My surname is …: 我姓王', '제 성은 …예요: 我姓王'),
        N('男 / 女 + 孩子', 'boy / girl: 男孩子, 女孩子', '남자아이 / 여자아이'),
        N('请你介绍一下', 'Please introduce…', '…을 소개해 주세요'),
      ],
    }],
  },

  /* 3 · time of day */
  {
    week: 3,
    title: g('Time of day', '시간 표현'),
    chapterTitle: '时间',
    words: [
      W('时间', 'shí jiān', 'time', '시간', pos.noun), W('早上', 'zǎo shang', 'morning', '아침', pos.noun),
      W('晚上', 'wǎn shang', 'evening; night', '저녁, 밤', pos.noun), W('小时', 'xiǎo shí', 'hour', '시간(단위)', pos.mw),
      W('每', 'měi', 'every', '매, ~마다', pos.pron), W('去年', 'qù nián', 'last year', '작년', pos.noun),
    ],
    listen: [
      P('早上好！', 'Zǎoshang hǎo!', 'Good morning!', '좋은 아침이에요!'),
      P('晚上我很忙。', 'Wǎnshang wǒ hěn máng.', 'I am busy in the evening.', '저녁에는 저는 바빠요.'),
      P('我每天七点起床。', 'Wǒ měitiān qī diǎn qǐchuáng.', 'I get up at seven every day.', '저는 매일 일곱 시에 일어나요.'),
      P('去年我去了中国。', 'Qù nián wǒ qù le Zhōngguó.', 'Last year I went to China.', '작년에 저는 중국에 갔어요.'),
    ],
    builds: [
      build('What time is it?', '지금 몇 시예요?', ['现在', '几', '点', '？'], ['时间', '小时']),
      build('I study for two hours every evening.', '저는 매일 저녁 두 시간 공부해요.', ['我', '每', '天', '晚上', '学习', '两', '个', '小时', '。'], ['去年', '早上']),
    ],
    fill: fill(['我', null, '吃早饭，', null, '吃晚饭。'], ['早上', '晚上'], ['去年', '小时']),
    bubble: P('早上好！', 'Zǎoshang hǎo!', 'Good morning!', '좋은 아침이에요!'),
    dialogue: [
      A('现在几点？', 'Xiànzài jǐ diǎn?', 'What time is it now?', '지금 몇 시예요?'),
      B('早上八点。', 'Zǎoshang bā diǎn.', 'Eight in the morning.', '아침 여덟 시예요.'),
      A('你每天晚上做什么？', 'Nǐ měitiān wǎnshang zuò shénme?', 'What do you do every evening?', '매일 저녁에 뭐 해요?'),
      B('我看书，每天一个小时。', 'Wǒ kàn shū, měitiān yí ge xiǎoshí.', 'I read books, one hour every day.', '책을 읽어요, 매일 한 시간씩요.'),
    ],
    q: g('How long does B read every day?', 'B는 매일 얼마나 책을 읽나요?'),
    speaks: [
      speak(['早上好！'], 'Zǎoshang hǎo!', 'Good morning!', '좋은 아침이에요!'),
      speak(['我每天', '一个小时。'], 'Wǒ měitiān yí ge xiǎoshí.', 'I do it one hour every day.', '매일 한 시간씩 해요.'),
    ],
    notes: [{
      h: g('Time words', '시간 단어'),
      items: [
        N('每 + 天 / 年', 'every day / every year: 每天, 每年', '매일 / 매년'),
        N('数字 + 个小时', 'number + 个 + 小时: 两个小时', '숫자 + 个 + 小时: 두 시간'),
        N('去年 / 今年 / 明年', 'last year / this year / next year', '작년 / 올해 / 내년'),
      ],
    }],
  },

  /* 4 · dates */
  {
    week: 4,
    title: g('Birthdays and dates', '생일과 날짜'),
    chapterTitle: '日',
    words: [
      W('生日', 'shēng rì', 'birthday', '생일', pos.noun), W('日', 'rì', 'day; date', '날, 일(日)', pos.noun),
      W('次', 'cì', 'time (occurrence)', '번, 차례', pos.mw), W('再', 'zài', 'again', '다시', pos.adv),
      W('就', 'jiù', 'right away; then', '바로, 곧', pos.adv), W('吧', 'ba', 'modal particle (suggestion)', '~하자, ~해요 (제안)', pos.part),
    ],
    listen: [
      P('今天是我的生日。', 'Jīntiān shì wǒ de shēngrì.', 'Today is my birthday.', '오늘은 제 생일이에요.'),
      P('请再说一次。', 'Qǐng zài shuō yí cì.', 'Please say it once more.', '한 번 더 말해 주세요.'),
      P('我们走吧！', 'Wǒmen zǒu ba!', "Let's go!", '우리 갑시다!'),
      P('我马上就来。', 'Wǒ mǎshàng jiù lái.', "I'll be right there.", '바로 갈게요.'),
    ],
    builds: [
      build("Let's go and eat!", '가서 먹어요!', ['我们', '去', '吃饭', '吧', '！'], ['再', '日']),
      build('Please say it again.', '다시 말해 주세요.', ['请', '再', '说', '一', '次', '。'], ['生日', '就']),
    ],
    fill: fill(['今天是我的', null, '，我们', null, '吃蛋糕吧！'], ['生日', '就'], ['次', '再']),
    bubble: P('今天是我的生日。', 'Jīntiān shì wǒ de shēngrì.', 'Today is my birthday.', '오늘은 제 생일이에요.'),
    dialogue: [
      A('你的生日是哪天？', 'Nǐ de shēngrì shì nǎ tiān?', 'Which day is your birthday?', '생일이 언제예요?'),
      B('是下个月的十号。', 'Shì xià ge yuè de shí hào.', 'The tenth of next month.', '다음 달 10일이에요.'),
      A('好，我们一起吃饭吧！', 'Hǎo, wǒmen yìqǐ chīfàn ba!', "OK, let's eat together!", '좋아요, 같이 밥 먹어요!'),
      B('好的，我马上就来。', 'Hǎo de, wǒ mǎshàng jiù lái.', "OK, I'll come right away.", '좋아요, 바로 갈게요.'),
    ],
    q: g('When is B’s birthday?', 'B의 생일은 언제인가요?'),
    speaks: [
      speak(['今天是我的', '生日。'], 'Jīntiān shì wǒ de shēngrì.', 'Today is my birthday.', '오늘은 제 생일이에요.'),
      speak(['请再说', '一次。'], 'Qǐng zài shuō yí cì.', 'Please say it once more.', '한 번 더 말해 주세요.'),
    ],
    notes: [{
      h: g('Suggestions and repetition', '제안과 반복'),
      items: [
        N('动词 + 吧', 'let’s …: 我们走吧', '~하자: 我们走吧'),
        N('再 + verb', 'again (not yet happened): 再说一次', '다시: 再说一次'),
        N('就 + verb', 'right away: 我马上就来', '바로: 我马上就来'),
      ],
    }],
  },

  /* 5 · school */
  {
    week: 5,
    title: g('At school', '학교에서'),
    chapterTitle: '教室',
    words: [
      W('教室', 'jiào shì', 'classroom', '교실', pos.noun), W('课', 'kè', 'lesson; class', '수업', pos.noun),
      W('考试', 'kǎo shì', 'exam; to take an exam', '시험', pos.noun), W('题', 'tí', 'question (exam item)', '문제(시험)', pos.noun),
      W('问题', 'wèn tí', 'problem; question', '문제, 질문', pos.noun), W('懂', 'dǒng', 'understand', '이해하다', pos.verb),
    ],
    listen: [
      P('教室在二楼。', 'Jiàoshì zài èr lóu.', 'The classroom is on the second floor.', '교실은 2층에 있어요.'),
      P('明天有考试。', 'Míngtiān yǒu kǎoshì.', 'There is an exam tomorrow.', '내일 시험이 있어요.'),
      P('这个题我不懂。', 'Zhège tí wǒ bù dǒng.', 'I don’t understand this question.', '이 문제는 이해가 안 돼요.'),
      P('有问题吗？', 'Yǒu wèntí ma?', 'Any questions?', '질문 있어요?'),
    ],
    builds: [
      build('I have a question about the lesson.', '수업에 대해 질문이 있어요.', ['我', '对', '课', '有', '问题', '。'], ['懂', '教室']),
      build('I do not understand this exam question.', '이 시험 문제를 이해하지 못했어요.', ['这个', '考试', '题', '我', '不', '懂', '。'], ['教室', '课']),
    ],
    fill: fill(['明天有', null, '，我', null, '这个题。'], ['考试', '不懂'], ['课', '教室']),
    bubble: P('这个题我不懂。', 'Zhège tí wǒ bù dǒng.', 'I don’t understand this question.', '이 문제는 이해가 안 돼요.'),
    dialogue: [
      A('今天的课你懂了吗？', 'Jīntiān de kè nǐ dǒng le ma?', 'Did you understand today’s lesson?', '오늘 수업 이해했어요?'),
      B('有一点不懂，这个题我不懂。', 'Yǒu yìdiǎn bù dǒng, zhège tí wǒ bù dǒng.', "I don't fully understand, this question I don't get.", '조금 이해 못 했어요, 이 문제가 어려워요.'),
      A('没问题，我们去教室问老师。', 'Méi wèntí, wǒmen qù jiàoshì wèn lǎoshī.', "No problem, let's go to the classroom and ask the teacher.", '괜찮아요, 교실에 가서 선생님께 물어봐요.'),
      B('好，考试以前我要懂。', 'Hǎo, kǎoshì yǐqián wǒ yào dǒng.', 'OK, I need to understand before the exam.', '좋아요, 시험 전에 이해해야 해요.'),
    ],
    q: g('What does B not understand?', 'B는 무엇을 이해하지 못했나요?'),
    speaks: [
      speak(['这个题', '我不懂。'], 'Zhège tí wǒ bù dǒng.', 'I don’t understand this question.', '이 문제는 이해가 안 돼요.'),
      speak(['有问题吗？'], 'Yǒu wèntí ma?', 'Any questions?', '질문 있어요?'),
    ],
    notes: [{
      h: g('School words', '학교 단어'),
      items: [
        N('问题 vs 题', '问题 = problem/question in general; 题 = exam question', '问题 = 일반적인 문제·질문; 题 = 시험 문제'),
        N('懂 + 了 吗？', 'Did you understand?: 你懂了吗？', '이해했어요?: 你懂了吗？'),
        N('不 + verb', 'negation: 我不懂', '부정: 我不懂'),
      ],
    }],
  },

  /* 6 · asking */
  {
    week: 6,
    title: g('Asking and answering', '묻고 답하기'),
    chapterTitle: '问',
    words: [
      W('问', 'wèn', 'ask', '묻다', pos.verb), W('为什么', 'wèi shén me', 'why', '왜', pos.q),
      W('意思', 'yì si', 'meaning', '뜻', pos.noun), W('错', 'cuò', 'wrong; mistake', '틀리다, 잘못', pos.adj),
      W('对', 'duì', 'correct; right', '맞다, 옳다', pos.adj), W('知道', 'zhī dào', 'know', '알다', pos.verb),
    ],
    listen: [
      P('我可以问你一个问题吗？', 'Wǒ kěyǐ wèn nǐ yí ge wèntí ma?', 'May I ask you a question?', '질문 하나 해도 돼요?'),
      P('你知道这个字的意思吗？', 'Nǐ zhīdào zhège zì de yìsi ma?', 'Do you know the meaning of this character?', '이 글자 뜻을 알아요?'),
      P('为什么你不来？', 'Wèi shénme nǐ bù lái?', 'Why aren’t you coming?', '왜 안 와요?'),
      P('你说的对。', 'Nǐ shuō de duì.', 'What you said is right.', '당신 말이 맞아요.'),
    ],
    builds: [
      build('Why do you think I am wrong?', '제가 틀렸다고 생각하는 이유가 뭐예요?', ['你', '为什么', '觉得', '我', '错', '？'], ['知道', '意思']),
      build('I know the meaning of this word.', '저는 이 단어의 뜻을 알아요.', ['我', '知道', '这个', '词', '的', '意思', '。'], ['对', '问']),
    ],
    fill: fill(['你', null, '这个字的', null, '吗？'], ['知道', '意思'], ['错', '为什么']),
    bubble: P('你知道这个字的意思吗？', 'Nǐ zhīdào zhège zì de yìsi ma?', 'Do you know the meaning of this character?', '이 글자 뜻을 알아요?'),
    dialogue: [
      A('我想问你一个问题。', 'Wǒ xiǎng wèn nǐ yí ge wèntí.', 'I want to ask you a question.', '질문 하나 하고 싶어요.'),
      B('好，你问吧。', 'Hǎo, nǐ wèn ba.', 'OK, go ahead.', '좋아요, 물어보세요.'),
      A('这个字的意思对吗？我觉得错了。', 'Zhège zì de yìsi duì ma? Wǒ juéde cuò le.', 'Is the meaning of this character right? I think it is wrong.', '이 글자 뜻이 맞아요? 제가 보기엔 틀린 것 같아요.'),
      B('对，你说得很对。为什么你不知道？', 'Duì, nǐ shuō de hěn duì. Wèi shénme nǐ bù zhīdào?', 'Yes, you are quite right. Why don’t you know?', '맞아요, 말씀이 맞아요. 왜 모르세요?'),
    ],
    q: g('Is A’s answer correct?', 'A의 대답은 맞나요?'),
    speaks: [
      speak(['你知道', '这个字的意思吗？'], 'Nǐ zhīdào zhège zì de yìsi ma?', 'Do you know the meaning of this character?', '이 글자 뜻을 알아요?'),
      speak(['你说的', '对。'], 'Nǐ shuō de duì.', 'What you said is right.', '당신 말이 맞아요.'),
    ],
    notes: [{
      h: g('Questions and answers', '질문과 대답'),
      items: [
        N('为什么 + 不 / 没', 'why not: 为什么不来？', '왜 안 와요?: 为什么不来？'),
        N('对 / 错', 'right / wrong: 对了, 错了', '맞다 / 틀리다: 对了, 错了'),
        N('知道 vs 认识', 'know a fact vs know a person', '알다(사실) vs 알다(사람)'),
      ],
    }],
  },

  /* 7 · places */
  {
    week: 7,
    title: g('Places in town', '동네 장소'),
    chapterTitle: '地方',
    words: [
      W('房间', 'fáng jiān', 'room', '방', pos.noun), W('宾馆', 'bīn guǎn', 'hotel; guesthouse', '호텔', pos.noun),
      W('公司', 'gōng sī', 'company', '회사', pos.noun), W('机场', 'jī chǎng', 'airport', '공항', pos.noun),
      W('火车站', 'huǒ chē zhàn', 'train station', '기차역', pos.noun), W('旁边', 'páng biān', 'beside; next to', '옆', pos.noun),
    ],
    listen: [
      P('我的房间很大。', 'Wǒ de fángjiān hěn dà.', 'My room is very big.', '제 방은 아주 커요.'),
      P('宾馆在火车站旁边。', 'Bīnguǎn zài huǒchēzhàn pángbiān.', 'The hotel is next to the train station.', '호텔은 기차역 옆에 있어요.'),
      P('我在公司工作。', 'Wǒ zài gōngsī gōngzuò.', 'I work at a company.', '저는 회사에서 일해요.'),
      P('机场在哪儿？', 'Jīchǎng zài nǎr?', 'Where is the airport?', '공항은 어디에 있어요?'),
    ],
    builds: [
      build('Where is the hotel?', '호텔은 어디에 있어요?', ['宾馆', '在', '哪儿', '？'], ['房间', '公司']),
      build('My company is beside the airport.', '우리 회사는 공항 옆에 있어요.', ['我的', '公司', '在', '机场', '旁边', '。'], ['火车站', '房间']),
    ],
    fill: fill(['我的', null, '在', null, '旁边。'], ['公司', '机场'], ['宾馆', '房间']),
    bubble: P('宾馆在火车站旁边。', 'Bīnguǎn zài huǒchēzhàn pángbiān.', 'The hotel is next to the train station.', '호텔은 기차역 옆에 있어요.'),
    dialogue: [
      A('请问，宾馆在哪儿？', 'Qǐngwèn, bīnguǎn zài nǎr?', 'Excuse me, where is the hotel?', '실례합니다, 호텔은 어디예요?'),
      B('在火车站旁边。', 'Zài huǒchēzhàn pángbiān.', 'Next to the train station.', '기차역 옆에 있어요.'),
      A('那房间有人吗？', 'Nà fángjiān yǒu rén ma?', 'Is there anyone in that room?', '그 방에 사람 있어요?'),
      B('没有，我的房间很大，很干净。', 'Méiyǒu, wǒ de fángjiān hěn dà, hěn gānjìng.', 'No, my room is very big and clean.', '없어요, 제 방은 아주 크고 깨끗해요.'),
    ],
    q: g('Where is the hotel?', '호텔은 어디에 있나요?'),
    speaks: [
      speak(['宾馆在', '火车站旁边。'], 'Bīnguǎn zài huǒchēzhàn pángbiān.', 'The hotel is next to the train station.', '호텔은 기차역 옆에 있어요.'),
      speak(['机场在哪儿？'], 'Jīchǎng zài nǎr?', 'Where is the airport?', '공항은 어디에 있어요?'),
    ],
    notes: [{
      h: g('Where is it?', '위치 묻고 말하기'),
      items: [
        N('在 + place', 'be located at: 在公司', '~에 있다: 在公司'),
        N('place + 在哪儿？', 'Where is …?: 机场在哪儿？', '~는 어디예요?: 机场在哪儿？'),
        N('A + 在 + B + 旁边', 'A is beside B', 'A는 B 옆에 있어요'),
      ],
    }],
  },

  /* 8 · transport */
  {
    week: 8,
    title: g('Getting around', '교통'),
    chapterTitle: '票',
    words: [
      W('公共汽车', 'gōnggòng qìchē', 'bus', '버스', pos.noun), W('票', 'piào', 'ticket', '표', pos.noun),
      W('路', 'lù', 'road; way', '길', pos.noun), W('近', 'jìn', 'near; close', '가깝다', pos.adj),
      W('远', 'yuǎn', 'far', '멀다', pos.adj), W('离', 'lí', 'away from; from', '~에서 (거리)', pos.prep),
    ],
    listen: [
      P('我坐公共汽车。', 'Wǒ zuò gōnggòng qìchē.', 'I take the bus.', '저는 버스를 타요.'),
      P('请给我一张票。', 'Qǐng gěi wǒ yì zhāng piào.', 'Please give me one ticket.', '표 한 장 주세요.'),
      P('学校离这儿很远。', 'Xuéxiào lí zhèr hěn yuǎn.', 'The school is far from here.', '학교는 여기서 아주 멀어요.'),
      P('这条路很近。', 'Zhè tiáo lù hěn jìn.', 'This road is close.', '이 길은 가까워요.'),
    ],
    builds: [
      build('Is the station far from here?', '역은 여기서 멀어요?', ['火车站', '离', '这儿', '远', '吗', '？'], ['近', '票']),
      build('I take the bus to the airport.', '저는 공항까지 버스를 타요.', ['我', '坐', '公共汽车', '去', '机场', '。'], ['路', '票']),
    ],
    fill: fill(['这儿离机场很', null, '，坐', null, '去吧。'], ['远', '公共汽车'], ['近', '票']),
    bubble: P('学校离这儿很远。', 'Xuéxiào lí zhèr hěn yuǎn.', 'The school is far from here.', '학교는 여기서 아주 멀어요.'),
    dialogue: [
      A('请问，去机场的票在哪儿买？', 'Qǐngwèn, qù jīchǎng de piào zài nǎr mǎi?', 'Excuse me, where can I buy a ticket to the airport?', '실례합니다, 공항 가는 표는 어디서 사요?'),
      B('在前面的路口，很近。', 'Zài qiánmiàn de lùkǒu, hěn jìn.', 'At the crossing ahead, very close.', '앞 교차로에 있어요, 아주 가까워요.'),
      A('离这儿远吗？', 'Lí zhèr yuǎn ma?', 'Is it far from here?', '여기서 멀어요?'),
      B('不远，你可以坐公共汽车。', 'Bù yuǎn, nǐ kěyǐ zuò gōnggòng qìchē.', "Not far, you can take the bus.", '안 멀어요, 버스를 타면 돼요.'),
    ],
    q: g('How does B suggest going?', 'B는 어떻게 가라고 제안했나요?'),
    speaks: [
      speak(['请给我一张', '票。'], 'Qǐng gěi wǒ yì zhāng piào.', 'Please give me one ticket.', '표 한 장 주세요.'),
      speak(['学校离这儿', '很远。'], 'Xuéxiào lí zhèr hěn yuǎn.', 'The school is far from here.', '학교는 여기서 아주 멀어요.'),
    ],
    notes: [{
      h: g('Distance', '거리 표현'),
      items: [
        N('A + 离 + B + 远 / 近', 'A is far / near from B', 'A는 B에서 멀다 / 가깝다'),
        N('坐 + 交通工具', 'take a vehicle: 坐公共汽车', '(교통수단)을 타다: 坐公共汽车'),
        N('一 + 张 + 票', 'measure word for flat things: 一张票', '한 장: 一张票'),
      ],
    }],
  },

  /* 9 · directions */
  {
    week: 9,
    title: g('Directions', '방향'),
    chapterTitle: '左右',
    words: [
      W('左边', 'zuǒ bian', 'left side', '왼쪽', pos.noun), W('右边', 'yòu bian', 'right side', '오른쪽', pos.noun),
      W('外', 'wài', 'outside', '밖', pos.noun), W('进', 'jìn', 'enter', '들어가다', pos.verb),
      W('往', 'wǎng', 'toward', '~쪽으로', pos.prep), W('从', 'cóng', 'from', '~에서, ~부터', pos.prep),
    ],
    listen: [
      P('银行在左边。', 'Yínháng zài zuǒbian.', 'The bank is on the left.', '은행은 왼쪽에 있어요.'),
      P('请进！', 'Qǐng jìn!', 'Please come in!', '들어오세요!'),
      P('从这儿往前走。', 'Cóng zhèr wǎng qián zǒu.', 'Go straight from here.', '여기서 앞으로 가세요.'),
      P('外面下雨了。', 'Wàimiàn xià yǔ le.', 'It is raining outside.', '밖에 비가 와요.'),
    ],
    builds: [
      build('The school is on the right side.', '학교는 오른쪽에 있어요.', ['学校', '在', '右边', '。'], ['左边', '外']),
      build('Please go in from the left.', '왼쪽에서 들어가 주세요.', ['请', '从', '左边', '进', '。'], ['往', '外']),
    ],
    fill: fill(['请', null, '，外面', null, '很冷。'], ['进', '往'], ['从', '外']),
    bubble: P('请进！', 'Qǐng jìn!', 'Please come in!', '들어오세요!'),
    dialogue: [
      A('请问，去超市怎么走？', 'Qǐngwèn, qù chāoshì zěnme zǒu?', 'Excuse me, how do I get to the supermarket?', '실례합니다, 마트 가려면 어떻게 가요?'),
      B('从这儿往前走，超市在右边。', 'Cóng zhèr wǎng qián zǒu, chāoshì zài yòubian.', 'Go straight from here, the supermarket is on the right.', '여기서 앞으로 가시면 마트는 오른쪽에 있어요.'),
      A('我可以进去吗？外面很热。', 'Wǒ kěyǐ jìnqù ma? Wàimiàn hěn rè.', 'Can I go in? It is hot outside.', '들어가도 돼요? 밖이 더워요.'),
      B('请进！', 'Qǐng jìn!', 'Please come in!', '들어오세요!'),
    ],
    q: g('Which side is the supermarket on?', '마트는 어느 쪽에 있나요?'),
    speaks: [
      speak(['从这儿', '往前走。'], 'Cóng zhèr wǎng qián zǒu.', 'Go straight from here.', '여기서 앞으로 가세요.'),
      speak(['超市在', '右边。'], 'Chāoshì zài yòubian.', 'The supermarket is on the right.', '마트는 오른쪽에 있어요.'),
    ],
    notes: [{
      h: g('Direction words', '방향 단어'),
      items: [
        N('在 + 左边 / 右边', 'on the left / right: 在左边', '왼쪽 / 오른쪽에 있다'),
        N('从 + place + 往 + direction', 'from … toward …: 从这儿往前走', '~에서 ~쪽으로: 从这儿往前走'),
        N('进 vs 出', 'enter / exit', '들어가다 / 나가다'),
      ],
    }],
  },

  /* 10 · food */
  {
    week: 10,
    title: g('Food and drinks', '음식과 음료'),
    chapterTitle: '吃',
    words: [
      W('咖啡', 'kāfēi', 'coffee', '커피', pos.noun), W('牛奶', 'niúnǎi', 'milk', '우유', pos.noun),
      W('西瓜', 'xīguā', 'watermelon', '수박', pos.noun), W('鸡蛋', 'jīdàn', 'egg', '달걀', pos.noun),
      W('面条', 'miàntiáo', 'noodles', '국수', pos.noun), W('羊肉', 'yángròu', 'mutton; lamb', '양고기', pos.noun),
    ],
    listen: [
      P('我想喝咖啡。', 'Wǒ xiǎng hē kāfēi.', 'I want to drink coffee.', '저는 커피를 마시고 싶어요.'),
      P('我每天喝牛奶。', 'Wǒ měitiān hē niúnǎi.', 'I drink milk every day.', '저는 매일 우유를 마셔요.'),
      P('西瓜很甜。', 'Xīguā hěn tián.', 'The watermelon is very sweet.', '수박은 아주 달아요.'),
      P('我要一碗面条。', 'Wǒ yào yì wǎn miàntiáo.', 'I want one bowl of noodles.', '국수 한 그릇 주세요.'),
    ],
    builds: [
      build('Do you want some coffee?', '커피 드시겠어요?', ['你', '要', '咖啡', '吗', '？'], ['牛奶', '面条']),
      build('I eat two eggs every morning.', '저는 매일 아침 달걀 두 개를 먹어요.', ['我', '每天', '早上', '吃', '两个', '鸡蛋', '。'], ['西瓜', '羊肉']),
    ],
    fill: fill(['我要一杯', null, '，还要一碗', null, '。'], ['咖啡', '面条'], ['牛奶', '西瓜']),
    bubble: P('我要一碗面条。', 'Wǒ yào yì wǎn miàntiáo.', 'I want one bowl of noodles.', '국수 한 그릇 주세요.'),
    dialogue: [
      A('你吃什么？', 'Nǐ chī shénme?', 'What would you like to eat?', '뭐 드실래요?'),
      B('我要一碗面条，还要一杯牛奶。', 'Wǒ yào yì wǎn miàntiáo, hái yào yì bēi niúnǎi.', 'One bowl of noodles, and a glass of milk.', '국수 한 그릇이랑 우유 한 잔 주세요.'),
      A('要西瓜吗？很甜。', 'Yào xīguā ma? Hěn tián.', 'Would you like watermelon? It is very sweet.', '수박 드릴까요? 아주 달아요.'),
      B('好，谢谢！', 'Hǎo, xièxie!', 'Yes, thank you!', '좋아요, 감사합니다!'),
    ],
    q: g('What does B order?', 'B는 무엇을 주문했나요?'),
    speaks: [
      speak(['我要一碗', '面条。'], 'Wǒ yào yì wǎn miàntiáo.', 'I want one bowl of noodles.', '국수 한 그릇 주세요.'),
      speak(['我想喝', '咖啡。'], 'Wǒ xiǎng hē kāfēi.', 'I want to drink coffee.', '커피 마시고 싶어요.'),
    ],
    notes: [{
      h: g('Ordering food', '음식 주문하기'),
      items: [
        N('要 + 数量 + 食物', 'I want …: 我要一碗面条', '~주세요: 我要一碗面条'),
        N('想 + 喝 / 吃', 'want to drink / eat', '~하고 싶다: 想喝 / 想吃'),
        N('一碗 / 一杯 / 一个', 'bowl / cup / piece (measure words)', '한 그릇 / 한 잔 / 한 개'),
      ],
    }],
  },

  /* 11 · shopping */
  {
    week: 11,
    title: g('Shopping', '쇼핑'),
    chapterTitle: '买',
    words: [
      W('贵', 'guì', 'expensive', '비싸다', pos.adj), W('便宜', 'piányi', 'cheap', '싸다', pos.adj),
      W('卖', 'mài', 'sell', '팔다', pos.verb), W('给', 'gěi', 'give; for', '주다; ~에게', pos.verb),
      W('送', 'sòng', 'send; give as a gift', '보내다, 선물하다', pos.verb), W('件', 'jiàn', 'piece (for clothes, things)', '벌, 개 (옷 등)', pos.mw),
    ],
    listen: [
      P('这件衣服很贵。', 'Zhè jiàn yīfu hěn guì.', 'This piece of clothing is expensive.', '이 옷은 아주 비싸요.'),
      P('这个很便宜。', 'Zhège hěn piányi.', 'This one is cheap.', '이것은 싸요.'),
      P('他们卖水果。', 'Tāmen mài shuǐguǒ.', 'They sell fruit.', '그들은 과일을 팔아요.'),
      P('我送你一件礼物。', 'Wǒ sòng nǐ yí jiàn lǐwù.', 'I will give you a gift.', '선물 하나 드릴게요.'),
    ],
    builds: [
      build('Can you give me a cheaper one?', '더 싼 것으로 주실 수 있어요?', ['能', '给', '我', '便宜', '一点', '的', '吗', '？'], ['送', '卖']),
      build('This piece of clothing is cheap.', '이 옷은 싸요.', ['这', '件', '衣服', '很', '便宜', '。'], ['贵', '卖']),
    ],
    fill: fill(['这', null, '手机很', null, '。'], ['件', '贵'], ['个', '便宜']),
    bubble: P('这件衣服很贵。', 'Zhè jiàn yīfu hěn guì.', 'This piece of clothing is expensive.', '이 옷은 아주 비싸요.'),
    dialogue: [
      A('这件衣服多少钱？', 'Zhè jiàn yīfu duōshao qián?', 'How much is this piece of clothing?', '이 옷 얼마예요?'),
      B('有点贵，那件便宜。', 'Yǒudiǎn guì, nà jiàn piányi.', 'A bit expensive, that one is cheaper.', '조금 비싸요, 저것은 싸요.'),
      A('好，我买那件，你能给我一个袋子吗？', 'Hǎo, wǒ mǎi nà jiàn, nǐ néng gěi wǒ yí ge dàizi ma?', 'OK, I’ll buy that one. Can you give me a bag?', '좋아요, 저걸로 살게요. 봉투 하나 주실래요?'),
      B('可以，我送你。', 'Kěyǐ, wǒ sòng nǐ.', 'Sure, I will give you one.', '네, 드릴게요.'),
    ],
    q: g('Which clothing does A buy?', 'A는 어떤 옷을 샀나요?'),
    speaks: [
      speak(['这件衣服', '很贵。'], 'Zhè jiàn yīfu hěn guì.', 'This piece of clothing is expensive.', '이 옷은 아주 비싸요.'),
      speak(['这个', '很便宜。'], 'Zhège hěn piányi.', 'This one is cheap.', '이것은 싸요.'),
    ],
    notes: [{
      h: g('Prices and gifts', '가격과 선물'),
      items: [
        N('件 + clothing / things', 'measure word: 一件衣服', '벌: 一件衣服'),
        N('给 + person + thing', 'give someone something: 给我', '~에게 ~을 주다: 给我'),
        N('贵 / 便宜', 'expensive / cheap', '비싸다 / 싸다'),
      ],
    }],
  },

  /* 12 · things */
  {
    week: 12,
    title: g('Everyday things', '생활 물건'),
    chapterTitle: '物',
    words: [
      W('手机', 'shǒujī', 'mobile phone', '휴대전화', pos.noun), W('手表', 'shǒubiǎo', 'wristwatch', '손목시계', pos.noun),
      W('铅笔', 'qiānbǐ', 'pencil', '연필', pos.noun), W('报纸', 'bàozhǐ', 'newspaper', '신문', pos.noun),
      W('门', 'mén', 'door', '문', pos.noun), W('药', 'yào', 'medicine', '약', pos.noun),
    ],
    listen: [
      P('我的手机在桌子上。', 'Wǒ de shǒujī zài zhuōzi shang.', 'My phone is on the table.', '제 휴대전화는 탁자 위에 있어요.'),
      P('这是我的手表。', 'Zhè shì wǒ de shǒubiǎo.', 'This is my watch.', '이건 제 손목시계예요.'),
      P('请关门。', 'Qǐng guān mén.', 'Please close the door.', '문 좀 닫아 주세요.'),
      P('我要买药。', 'Wǒ yào mǎi yào.', 'I want to buy medicine.', '약을 사야 해요.'),
    ],
    builds: [
      build('Where is my pencil?', '제 연필 어디 있어요?', ['我的', '铅笔', '在', '哪儿', '？'], ['报纸', '门']),
      build('I read the newspaper on the phone.', '저는 휴대전화로 신문을 읽어요.', ['我', '用', '手机', '看', '报纸', '。'], ['药', '门']),
    ],
    fill: fill(['请', null, '一下，我要用', null, '。'], ['开门', '铅笔'], ['药', '手表']),
    bubble: P('我的手机在桌子上。', 'Wǒ de shǒujī zài zhuōzi shang.', 'My phone is on the table.', '제 휴대전화는 탁자 위에 있어요.'),
    dialogue: [
      A('你的手表几点？', 'Nǐ de shǒubiǎo jǐ diǎn?', 'What time is it on your watch?', '손목시계로 몇 시예요?'),
      B('我的手表八点，手机也是八点。', 'Wǒ de shǒubiǎo bā diǎn, shǒujī yě shì bā diǎn.', 'My watch says eight, and my phone does too.', '시계는 8시, 휴대전화도 8시예요.'),
      A('你有铅笔吗？我忘了带。', 'Nǐ yǒu qiānbǐ ma? Wǒ wàng le dài.', 'Do you have a pencil? I forgot to bring one.', '연필 있어요? 깜빡하고 안 가져왔어요.'),
      B('有，给你。还有药吗？你不舒服吗？', 'Yǒu, gěi nǐ. Hái yǒu yào ma? Nǐ bù shūfu ma?', 'Yes, here you go. Do you have medicine? Are you not feeling well?', '여기요. 약도 있어요? 몸이 안 좋아요?'),
    ],
    q: g('What does B give A?', 'B는 A에게 무엇을 주었나요?'),
    speaks: [
      speak(['我的手机', '在桌子上。'], 'Wǒ de shǒujī zài zhuōzi shang.', 'My phone is on the table.', '제 휴대전화는 탁자 위에 있어요.'),
      speak(['我要买', '药。'], 'Wǒ yào mǎi yào.', 'I want to buy medicine.', '약을 사야 해요.'),
    ],
    notes: [{
      h: g('Things around you', '주변 물건'),
      items: [
        N('在 + place (location)', 'be located: 在桌子上', '~에 있다: 在桌子上'),
        N('请 + verb', 'please + verb: 请关门', '~해 주세요: 请关门'),
        N('要 + verb', 'want to / need to: 要买药', '~해야 하다: 要买药'),
      ],
    }],
  },

  /* 13 · colours */
  {
    week: 13,
    title: g('Colours and looks', '색깔과 외모'),
    chapterTitle: '颜色',
    words: [
      W('白', 'bái', 'white', '하얗다, 흰색', pos.adj), W('黑', 'hēi', 'black', '검다, 검은색', pos.adj),
      W('红', 'hóng', 'red', '빨갛다, 빨간색', pos.adj), W('颜色', 'yán sè', 'colour', '색깔', pos.noun),
      W('眼睛', 'yǎn jing', 'eye', '눈', pos.noun), W('鱼', 'yú', 'fish', '물고기', pos.noun),
    ],
    listen: [
      P('这是什么颜色？', 'Zhè shì shénme yánsè?', 'What colour is this?', '이건 무슨 색이에요?'),
      P('她穿白衣服。', 'Tā chuān bái yīfu.', 'She wears white clothes.', '그녀는 흰 옷을 입어요.'),
      P('我的眼睛是黑的。', 'Wǒ de yǎnjing shì hēi de.', 'My eyes are black.', '제 눈은 검은색이에요.'),
      P('我喜欢红色的鱼。', 'Wǒ xǐhuan hóngsè de yú.', 'I like red fish.', '저는 빨간 물고기를 좋아해요.'),
    ],
    builds: [
      build('What colour is your phone?', '휴대전화 색깔이 뭐예요?', ['你的', '手机', '是', '什么', '颜色', '？'], ['白', '鱼']),
      build('The fish is red and white.', '그 물고기는 빨갛고 하얘요.', ['鱼', '是', '红', '的', '白', '的', '。'], ['黑', '眼睛']),
    ],
    fill: fill(['她的', null, '是', null, '的。'], ['眼睛', '黑'], ['鱼', '红']),
    bubble: P('这是什么颜色？', 'Zhè shì shénme yánsè?', 'What colour is this?', '이건 무슨 색이에요?'),
    dialogue: [
      A('你喜欢什么颜色？', 'Nǐ xǐhuan shénme yánsè?', 'What colour do you like?', '무슨 색을 좋아해요?'),
      B('我喜欢白色，也喜欢红色。', 'Wǒ xǐhuan báisè, yě xǐhuan hóngsè.', 'I like white, and I also like red.', '저는 흰색을 좋아하고, 빨간색도 좋아해요.'),
      A('我的眼睛是黑的，你的呢？', 'Wǒ de yǎnjing shì hēi de, nǐ de ne?', 'My eyes are black, and yours?', '제 눈은 검은색인데, 당신은요?'),
      B('我的眼睛也是黑的。', 'Wǒ de yǎnjing yě shì hēi de.', 'My eyes are black too.', '제 눈도 검은색이에요.'),
    ],
    q: g('What colours does B like?', 'B는 어떤 색을 좋아하나요?'),
    speaks: [
      speak(['这是', '什么颜色？'], 'Zhè shì shénme yánsè?', 'What colour is this?', '이건 무슨 색이에요?'),
      speak(['她穿', '白衣服。'], 'Tā chuān bái yīfu.', 'She wears white clothes.', '그녀는 흰 옷을 입어요.'),
    ],
    notes: [{
      h: g('Describing colour', '색깔 표현'),
      items: [
        N('颜色 + 是 + colour', 'The colour is …', '색깔은 ~이다'),
        N('adjective + 的', 'a noun-like word: 黑的 (black one)', '~한 것: 黑的'),
        N('喜欢 + noun', 'like: 喜欢红色', '좋아하다: 喜欢红色'),
      ],
    }],
  },

  /* 14 · weather & size */
  {
    week: 14,
    title: g('Weather, length and height', '날씨, 길이, 키'),
    chapterTitle: '天气',
    words: [
      W('晴', 'qíng', 'clear (weather)', '맑다', pos.adj), W('阴', 'yīn', 'overcast; cloudy', '흐리다', pos.adj),
      W('雪', 'xuě', 'snow', '눈(내리는)', pos.noun), W('长', 'cháng', 'long', '길다', pos.adj),
      W('高', 'gāo', 'tall; high', '키가 크다, 높다', pos.adj), W('新', 'xīn', 'new', '새롭다', pos.adj),
    ],
    listen: [
      P('今天天气很晴。', 'Jīntiān tiānqì hěn qíng.', 'The weather is clear today.', '오늘은 날씨가 맑아요.'),
      P('明天可能阴。', 'Míngtiān kěnéng yīn.', 'It may be cloudy tomorrow.', '내일은 흐릴 것 같아요.'),
      P('外面下雪了。', 'Wàimiàn xià xuě le.', 'It is snowing outside.', '밖에 눈이 와요.'),
      P('他很高，我的头发很长。', 'Tā hěn gāo, wǒ de tóufa hěn cháng.', 'He is tall, and my hair is long.', '그는 키가 크고, 제 머리는 길어요.'),
    ],
    builds: [
      build('Is the weather clear today?', '오늘 날씨 맑아요?', ['今天', '天气', '晴', '吗', '？'], ['雪', '新']),
      build('I bought a new bag.', '저는 새 가방을 샀어요.', ['我', '买', '了', '一个', '新', '包', '。'], ['长', '高']),
    ],
    fill: fill(['今天', null, '，明天', null, '。'], ['晴', '阴'], ['雪', '新']),
    bubble: P('今天天气很晴。', 'Jīntiān tiānqì hěn qíng.', 'The weather is clear today.', '오늘은 날씨가 맑아요.'),
    dialogue: [
      A('今天天气怎么样？', 'Jīntiān tiānqì zěnmeyàng?', 'How is the weather today?', '오늘 날씨 어때요?'),
      B('很晴，不过明天可能下雪。', 'Hěn qíng, búguò míngtiān kěnéng xià xuě.', 'It is clear, but it may snow tomorrow.', '맑아요, 하지만 내일은 눈이 올 수도 있어요.'),
      A('你的新手机很好，是不是？', 'Nǐ de xīn shǒujī hěn hǎo, shì bu shì?', 'Your new phone is nice, isn’t it?', '새 휴대전화 좋네요, 그렇죠?'),
      B('谢谢，它的屏幕很长。', 'Xièxie, tā de píngmù hěn cháng.', 'Thank you, its screen is very long.', '고마워요, 화면이 아주 길어요.'),
    ],
    q: g('What may happen tomorrow?', '내일 무슨 일이 있을 수 있나요?'),
    speaks: [
      speak(['今天天气', '很晴。'], 'Jīntiān tiānqì hěn qíng.', 'The weather is clear today.', '오늘은 날씨가 맑아요.'),
      speak(['他很高，', '我的头发很长。'], 'Tā hěn gāo, wǒ de tóufa hěn cháng.', 'He is tall, and my hair is long.', '그는 키가 크고, 제 머리는 길어요.'),
    ],
    notes: [{
      h: g('Weather and size', '날씨와 크기'),
      items: [
        N('下 + 雪 / 雨', 'to snow / to rain: 下雪, 下雨', '눈 / 비가 오다: 下雪, 下雨'),
        N('可能 + verb', 'may happen: 可能下雪', '~일 수도 있다: 可能下雪'),
        N('很 + 高 / 长', 'tall / long (adjectives as predicates)', '키가 크다 / 길다'),
      ],
    }],
  },

  /* 15 · health */
  {
    week: 15,
    title: g('Health and rest', '건강과 휴식'),
    chapterTitle: '身体',
    words: [
      W('身体', 'shēn tǐ', 'body', '몸', pos.noun), W('生病', 'shēng bìng', 'fall ill', '병이 나다', pos.verb),
      W('累', 'lèi', 'tired', '피곤하다', pos.adj), W('休息', 'xiū xi', 'rest', '쉬다', pos.verb),
      W('起床', 'qǐ chuáng', 'get up (from bed)', '일어나다', pos.verb), W('忙', 'máng', 'busy', '바쁘다', pos.adj),
    ],
    listen: [
      P('你身体好吗？', 'Nǐ shēntǐ hǎo ma?', 'Are you well?', '건강하세요?'),
      P('他生病了。', 'Tā shēngbìng le.', 'He is ill.', '그는 병이 났어요.'),
      P('我很累，我要休息。', 'Wǒ hěn lèi, wǒ yào xiūxi.', "I'm very tired, I need to rest.", '저는 많이 피곤해서 쉬어야 해요.'),
      P('你几点起床？', 'Nǐ jǐ diǎn qǐchuáng?', 'What time do you get up?', '몇 시에 일어나요?'),
    ],
    builds: [
      build('I am too tired to work today.', '저는 오늘 너무 피곤해서 일을 못 해요.', ['我', '今天', '太', '累', '了', '，', '不能', '工作', '。'], ['生病', '忙']),
      build('I am busy, I get up early every day.', '저는 바빠서 매일 일찍 일어나요.', ['我', '很忙', '，', '每天', '早', '起床', '。'], ['休息', '身体']),
    ],
    fill: fill(['他', null, '了，需要', null, '。'], ['生病', '休息'], ['起床', '身体']),
    bubble: P('我很累，我要休息。', 'Wǒ hěn lèi, wǒ yào xiūxi.', "I'm very tired, I need to rest.", '저는 많이 피곤해서 쉬어야 해요.'),
    dialogue: [
      A('你身体怎么样？脸色不好。', 'Nǐ shēntǐ zěnmeyàng? Liǎnsè bù hǎo.', 'How are you? You look unwell.', '몸은 어때요? 안색이 안 좋아요.'),
      B('我最近很忙，很累。', 'Wǒ zuìjìn hěn máng, hěn lèi.', 'I have been busy lately and very tired.', '요즘 바쁘고 많이 피곤해요.'),
      A('那你要早点休息，不要太晚起床。', 'Nà nǐ yào zǎo diǎn xiūxi, bú yào tài wǎn qǐchuáng.', "Then you should rest early and don't get up too late.", '그럼 일찍 쉬어야 해요, 너무 늦게 일어나지 마세요.'),
      B('好，谢谢你的关心。', 'Hǎo, xièxie nǐ de guānxīn.', 'OK, thank you for caring.', '네, 걱정해 주셔서 감사해요.'),
    ],
    q: g('Why is B tired?', 'B는 왜 피곤한가요?'),
    speaks: [
      speak(['你身体', '好吗？'], 'Nǐ shēntǐ hǎo ma?', 'Are you well?', '건강하세요?'),
      speak(['我很累，', '我要休息。'], 'Wǒ hěn lèi, wǒ yào xiūxi.', "I'm very tired, I need to rest.", '저는 많이 피곤해서 쉬어야 해요.'),
    ],
    notes: [{
      h: g('Feeling unwell', '몸 상태 말하기'),
      items: [
        N('太 + adj + 了', 'too …: 太累了', '너무 ~하다: 太累了'),
        N('要 + 休息 / 起床', 'need to / have to', '~해야 한다'),
        N('忙 / 累 / 生病', 'busy / tired / ill', '바쁘다 / 피곤하다 / 병이 나다'),
      ],
    }],
  },

  /* 16 · feelings */
  {
    week: 16,
    title: g('Feelings and speed', '기분과 속도'),
    chapterTitle: '快乐',
    words: [
      W('快乐', 'kuài lè', 'happy', '즐겁다, 행복하다', pos.adj), W('快', 'kuài', 'fast; quick', '빠르다', pos.adj),
      W('慢', 'màn', 'slow', '느리다', pos.adj), W('觉得', 'jué de', 'feel; think', '~라고 느끼다, 생각하다', pos.verb),
      W('希望', 'xī wàng', 'hope', '바라다, 희망', pos.verb), W('笑', 'xiào', 'smile; laugh', '웃다', pos.verb),
    ],
    listen: [
      P('祝你快乐！', 'Zhù nǐ kuàilè!', 'Wish you happiness!', '행복하세요!'),
      P('你走得很快。', 'Nǐ zǒu de hěn kuài.', 'You walk very fast.', '당신은 아주 빨리 걸어요.'),
      P('我觉得他很好。', 'Wǒ juéde tā hěn hǎo.', 'I think he is very nice.', '제 생각에 그는 아주 좋아요.'),
      P('我希望你笑。', 'Wǒ xīwàng nǐ xiào.', 'I hope you smile.', '당신이 웃기를 바라요.'),
    ],
    builds: [
      build('I think this bus is slow.', '이 버스는 느린 것 같아요.', ['我', '觉得', '这辆', '公共汽车', '很慢', '。'], ['快乐', '希望']),
      build('I hope you are happy every day.', '매일 행복하시기를 바랍니다.', ['我', '希望', '你', '每天', '快乐', '。'], ['笑', '快']),
    ],
    fill: fill(['你走得很', null, '，我们', null, '吧。'], ['快', '笑'], ['慢', '快乐']),
    bubble: P('祝你快乐！', 'Zhù nǐ kuàilè!', 'Wish you happiness!', '행복하세요!'),
    dialogue: [
      A('今天你觉得怎么样？', 'Jīntiān nǐ juéde zěnmeyàng?', 'How do you feel today?', '오늘 기분 어때요?'),
      B('我很快乐，希望天气很好。', 'Wǒ hěn kuàilè, xīwàng tiānqì hěn hǎo.', 'I am happy, and I hope the weather is nice.', '즐거워요, 날씨가 좋았으면 좋겠어요.'),
      A('我们快一点吧，我觉得车很慢。', 'Wǒmen kuài yìdiǎn ba, wǒ juéde chē hěn màn.', "Let's go a bit faster, I think the car is slow.", '조금 서둘러요, 차가 너무 느린 것 같아요.'),
      B('好，你要笑，别担心！', 'Hǎo, nǐ yào xiào, bié dānxīn!', "OK, smile, don't worry!", '좋아요, 웃어요, 걱정하지 마세요!'),
    ],
    q: g('What does A feel the car is?', 'A는 차가 어떻다고 느끼나요?'),
    speaks: [
      speak(['祝你', '快乐！'], 'Zhù nǐ kuàilè!', 'Wish you happiness!', '행복하세요!'),
      speak(['我觉得', '他很好。'], 'Wǒ juéde tā hěn hǎo.', 'I think he is very nice.', '제 생각에 그는 아주 좋아요.'),
    ],
    notes: [{
      h: g('Feelings and speed', '기분과 속도'),
      items: [
        N('觉得 + clause', 'think / feel that …: 我觉得很好', '~라고 생각하다: 我觉得很好'),
        N('verb + 得 + adj', 'degree of a verb: 走得很快', '동작의 정도: 走得很快'),
        N('快 / 慢', 'fast / slow', '빠르다 / 느리다'),
      ],
    }],
  },

  /* 17 · daily actions */
  {
    week: 17,
    title: g('Everyday actions', '일상 동작'),
    chapterTitle: '洗',
    words: [
      W('出', 'chū', 'go out', '나가다', pos.verb), W('穿', 'chuān', 'wear', '입다', pos.verb),
      W('等', 'děng', 'wait', '기다리다', pos.verb), W('洗', 'xǐ', 'wash', '씻다', pos.verb),
      W('上班', 'shàng bān', 'go to work', '출근하다', pos.verb), W('走', 'zǒu', 'walk; leave', '걷다, 가다', pos.verb),
    ],
    listen: [
      P('我每天七点出门。', 'Wǒ měitiān qī diǎn chūmén.', 'I leave home at seven every day.', '저는 매일 일곱 시에 집을 나서요.'),
      P('今天很冷，多穿一点。', 'Jīntiān hěn lěng, duō chuān yìdiǎn.', 'It is cold today, wear a bit more.', '오늘 추우니 좀 더 입으세요.'),
      P('请等一下。', 'Qǐng děng yíxià.', 'Please wait a moment.', '잠깐 기다려 주세요.'),
      P('我先去洗手。', 'Wǒ xiān qù xǐshǒu.', 'I will go wash my hands first.', '먼저 손을 씻으러 갈게요.'),
    ],
    builds: [
      build('I go to work by bus.', '저는 버스로 출근해요.', ['我', '坐', '公共汽车', '上班', '。'], ['走', '洗']),
      build('Please wait here.', '여기서 기다려 주세요.', ['请', '在', '这儿', '等', '。'], ['穿', '出']),
    ],
    fill: fill(['我们', null, '一下，我要', null, '衣服。'], ['等', '洗'], ['出', '穿']),
    bubble: P('请等一下。', 'Qǐng děng yíxià.', 'Please wait a moment.', '잠깐 기다려 주세요.'),
    dialogue: [
      A('你几点出门？', 'Nǐ jǐ diǎn chūmén?', 'What time do you leave?', '몇 시에 나가요?'),
      B('八点，我要去上班，我还没洗澡。', 'Bā diǎn, wǒ yào qù shàngbān, wǒ hái méi xǐzǎo.', "At eight. I have to go to work, and I haven't showered yet.", '여덟 시예요. 출근해야 하는데 아직 샤워를 안 했어요.'),
      A('那你快去洗吧，我在门口等你。', 'Nà nǐ kuài qù xǐ ba, wǒ zài ménkǒu děng nǐ.', "Then go wash quickly, I'll wait for you at the door.", '그럼 빨리 씻어요, 문 앞에서 기다릴게요.'),
      B('好，你穿什么衣服？我穿这件。', 'Hǎo, nǐ chuān shénme yīfu? Wǒ chuān zhè jiàn.', 'OK, what will you wear? I will wear this one.', '좋아요, 무슨 옷 입을 거예요? 저는 이 옷 입을게요.'),
    ],
    q: g('When does B leave?', 'B는 언제 나가나요?'),
    speaks: [
      speak(['我每天七点', '出门。'], 'Wǒ měitiān qī diǎn chūmén.', 'I leave home at seven every day.', '저는 매일 일곱 시에 집을 나서요.'),
      speak(['请等', '一下。'], 'Qǐng děng yíxià.', 'Please wait a moment.', '잠깐 기다려 주세요.'),
    ],
    notes: [{
      h: g('Daily routine verbs', '일상 동사'),
      items: [
        N('出门 / 上班', 'go out / go to work', '외출하다 / 출근하다'),
        N('穿 / 洗', 'wear / wash', '입다 / 씻다'),
        N('去 + place + verb', 'go to do: 去洗手', '~하러 가다: 去洗手'),
      ],
    }],
  },

  /* 18 · sports */
  {
    week: 18,
    title: g('Sports and hobbies', '운동과 취미'),
    chapterTitle: '运动',
    words: [
      W('唱歌', 'chàng gē', 'sing', '노래하다', pos.verb), W('跳舞', 'tiào wǔ', 'dance', '춤추다', pos.verb),
      W('跑步', 'pǎo bù', 'run; jog', '달리기 하다', pos.verb), W('游泳', 'yóu yǒng', 'swim', '수영하다', pos.verb),
      W('踢足球', 'tī zúqiú', 'play soccer', '축구하다', pos.verb), W('打篮球', 'dǎ lánqiú', 'play basketball', '농구하다', pos.verb),
    ],
    listen: [
      P('她很会唱歌。', 'Tā hěn huì chàng gē.', 'She sings very well.', '그녀는 노래를 아주 잘해요.'),
      P('我们周末跳舞。', 'Wǒmen zhōumò tiào wǔ.', 'We dance on weekends.', '우리는 주말에 춤을 춰요.'),
      P('他每天跑步。', 'Tā měitiān pǎo bù.', 'He runs every day.', '그는 매일 달리기를 해요.'),
      P('我们去游泳吧！', 'Wǒmen qù yóuyǒng ba!', "Let's go swimming!", '수영하러 가요!'),
    ],
    builds: [
      build('Do you play basketball?', '농구 해요?', ['你', '打篮球', '吗', '？'], ['唱歌', '跳舞']),
      build('He likes to play soccer on Sunday.', '그는 일요일에 축구하는 걸 좋아해요.', ['他', '星期天', '喜欢', '踢足球', '。'], ['游泳', '跑步']),
    ],
    fill: fill(['我周末', null, '，也', null, '。'], ['游泳', '跑步'], ['唱歌', '踢足球']),
    bubble: P('她很会唱歌。', 'Tā hěn huì chàng gē.', 'She sings very well.', '그녀는 노래를 아주 잘해요.'),
    dialogue: [
      A('你喜欢什么运动？', 'Nǐ xǐhuan shénme yùndòng?', 'What sport do you like?', '무슨 운동 좋아해요?'),
      B('我喜欢游泳，也喜欢打篮球。', 'Wǒ xǐhuan yóuyǒng, yě xǐhuan dǎ lánqiú.', 'I like swimming, and I also like basketball.', '저는 수영을 좋아하고, 농구도 좋아해요.'),
      A('我不会游泳，我会跑步。', 'Wǒ bú huì yóuyǒng, wǒ huì pǎo bù.', "I can't swim, but I can run.", '저는 수영은 못 하고, 달리기는 할 수 있어요.'),
      B('那我们一起去跑步吧！', 'Nà wǒmen yìqǐ qù pǎo bù ba!', "Then let's go running together!", '그럼 같이 달리기하러 가요!'),
    ],
    q: g('What can A do?', 'A는 무엇을 할 수 있나요?'),
    speaks: [
      speak(['我喜欢', '游泳。'], 'Wǒ xǐhuan yóuyǒng.', 'I like swimming.', '저는 수영을 좋아해요.'),
      speak(['我们去', '跳舞吧！'], 'Wǒmen qù tiàowǔ ba!', "Let's go dancing!", '춤추러 가요!'),
    ],
    notes: [{
      h: g('Talking about sports', '운동 이야기'),
      items: [
        N('会 + sport', 'can (learned skill): 会游泳', '~할 수 있다: 会游泳'),
        N('打 / 踢 + ball', 'play ball sports: 打篮球, 踢足球', '공 운동 하기: 打篮球, 踢足球'),
        N('喜欢 + verb', 'like to do: 喜欢跑步', '~하는 것을 좋아하다: 喜欢跑步'),
      ],
    }],
  },

  /* 19 · play & travel */
  {
    week: 19,
    title: g('Play and travel', '놀이와 여행'),
    chapterTitle: '玩',
    words: [
      W('玩', 'wán', 'play; have fun', '놀다', pos.verb), W('旅游', 'lǚ yóu', 'travel; tourism', '여행하다', pos.verb),
      W('运动', 'yùn dòng', 'sport; exercise', '운동', pos.noun), W('完', 'wán', 'finish; complete', '끝내다', pos.verb),
      W('一起', 'yì qǐ', 'together', '함께', pos.adv), W('开始', 'kāi shǐ', 'begin; start', '시작하다', pos.verb),
    ],
    listen: [
      P('我想去旅游。', 'Wǒ xiǎng qù lǚyóu.', 'I want to go travelling.', '저는 여행을 가고 싶어요.'),
      P('你们一起玩吧！', 'Nǐmen yìqǐ wán ba!', 'You all play together!', '여러분 같이 노세요!'),
      P('作业写完了。', 'Zuòyè xiě wán le.', 'I finished the homework.', '숙제를 다 썼어요.'),
      P('比赛马上开始。', 'Bǐsài mǎshàng kāishǐ.', 'The match is about to begin.', '경기가 곧 시작해요.'),
    ],
    builds: [
      build('We will travel together next week.', '우리는 다음 주에 함께 여행할 거예요.', ['我们', '下周', '一起', '去', '旅游', '。'], ['运动', '完']),
      build('When does the sport start?', '운동은 언제 시작해요?', ['运动', '什么时候', '开始', '？'], ['完', '玩']),
    ],
    fill: fill(['我们', null, '去', null, '吧！'], ['一起', '玩'], ['完', '开始']),
    bubble: P('我想去旅游。', 'Wǒ xiǎng qù lǚyóu.', 'I want to go travelling.', '저는 여행을 가고 싶어요.'),
    dialogue: [
      A('你周末做什么？', 'Nǐ zhōumò zuò shénme?', 'What are you doing this weekend?', '주말에 뭐 해요?'),
      B('我想去旅游，你呢？', 'Wǒ xiǎng qù lǚyóu, nǐ ne?', 'I want to go travelling. And you?', '저는 여행 가고 싶어요, 당신은요?'),
      A('我们一起去玩吧，我们可以运动。', 'Wǒmen yìqǐ qù wán ba, wǒmen kěyǐ yùndòng.', "Let's go and have fun together, we can do some sport.", '같이 놀러 가요, 운동도 할 수 있어요.'),
      B('好，等我把工作完成，我们就开始吧！', 'Hǎo, děng wǒ bǎ gōngzuò wán chéng, wǒmen jiù kāishǐ ba!', "OK, once I finish my work, let's start!", '좋아요, 제 일 끝내고 시작해요!'),
    ],
    q: g('What will they do together?', '두 사람은 함께 무엇을 할까요?'),
    speaks: [
      speak(['我想去', '旅游。'], 'Wǒ xiǎng qù lǚyóu.', 'I want to go travelling.', '저는 여행을 가고 싶어요.'),
      speak(['我们一起', '玩吧！'], 'Wǒmen yìqǐ wán ba!', "Let's have fun together!", '같이 놀아요!'),
    ],
    notes: [{
      h: g('Plans and finishing', '계획과 끝내기'),
      items: [
        N('verb + 完', 'finish doing: 写完了', '다 ~하다: 写完了'),
        N('一起 + verb', 'do together: 一起去', '같이 ~하다: 一起去'),
        N('开始 + verb', 'begin to: 开始学习', '~하기 시작하다: 开始学习'),
      ],
    }],
  },

  /* 20 · talking */
  {
    week: 20,
    title: g('Talking to people', '사람과 대화하기'),
    chapterTitle: '说话',
    words: [
      W('说话', 'shuō huà', 'speak; talk', '말하다', pos.verb), W('告诉', 'gào su', 'tell', '말해 주다, 알려 주다', pos.verb),
      W('帮助', 'bāng zhù', 'help', '돕다', pos.verb), W('找', 'zhǎo', 'look for', '찾다', pos.verb),
      W('让', 'ràng', 'let; make', '~하게 하다', pos.verb), W('事情', 'shì qing', 'matter; thing', '일, 사건', pos.noun),
    ],
    listen: [
      P('请不要大声说话。', 'Qǐng bú yào dàshēng shuōhuà.', 'Please do not talk loudly.', '크게 말하지 마세요.'),
      P('你告诉我。', 'Nǐ gàosu wǒ.', 'Tell me.', '저에게 알려 주세요.'),
      P('谢谢你的帮助。', 'Xièxie nǐ de bāngzhù.', 'Thank you for your help.', '도와주셔서 감사해요.'),
      P('我在找我的书。', 'Wǒ zài zhǎo wǒ de shū.', "I'm looking for my book.", '제 책을 찾고 있어요.'),
    ],
    builds: [
      build('Please let me help you.', '제가 도와드리게 해 주세요.', ['请', '让', '我', '帮助', '你', '。'], ['告诉', '说话']),
      build('What happened? Please tell me.', '무슨 일이에요? 말해 주세요.', ['什么', '事情', '？', '请', '告诉', '我', '。'], ['找', '让']),
    ],
    fill: fill(['你能', null, '我一下吗？我在', null, '钥匙。'], ['帮助', '找'], ['告诉', '说话']),
    bubble: P('谢谢你的帮助。', 'Xièxie nǐ de bāngzhù.', 'Thank you for your help.', '도와주셔서 감사해요.'),
    dialogue: [
      A('你在找什么？', 'Nǐ zài zhǎo shénme?', 'What are you looking for?', '뭘 찾고 있어요?'),
      B('我找我的手机，你看见了吗？', 'Wǒ zhǎo wǒ de shǒujī, nǐ kànjiàn le ma?', 'I am looking for my phone. Did you see it?', '휴대전화를 찾고 있어요. 혹시 보셨어요?'),
      A('让我帮助你找一下。', 'Ràng wǒ bāngzhù nǐ zhǎo yíxià.', 'Let me help you look.', '제가 같이 찾아 드릴게요.'),
      B('谢谢，你能告诉我它在哪儿吗？', 'Xièxie, nǐ néng gàosu wǒ tā zài nǎr ma?', 'Thank you, can you tell me where it is?', '고마워요, 어디 있는지 알려 주실래요?'),
    ],
    q: g('What is B looking for?', 'B는 무엇을 찾고 있나요?'),
    speaks: [
      speak(['谢谢你的', '帮助。'], 'Xièxie nǐ de bāngzhù.', 'Thank you for your help.', '도와주셔서 감사해요.'),
      speak(['请不要', '大声说话。'], 'Qǐng bú yào dàshēng shuōhuà.', 'Please do not talk loudly.', '크게 말하지 마세요.'),
    ],
    notes: [{
      h: g('Helping and telling', '돕기와 알려 주기'),
      items: [
        N('让 + person + verb', 'let someone do: 让我帮助你', '~하게 하다: 让我帮助你'),
        N('告诉 + person + thing', 'tell someone: 告诉我', '~에게 알려 주다: 告诉我'),
        N('找 + thing', 'look for: 找手机', '~을 찾다: 找手机'),
      ],
    }],
  },

  /* 21 · connectors */
  {
    week: 21,
    title: g('Linking ideas', '이유와 연결'),
    chapterTitle: '因为',
    words: [
      W('虽然…但是…', 'suīrán… dànshì…', 'although… but…', '비록 ~지만 ~하다', pos.conj), W('因为…所以…', 'yīnwèi… suǒyǐ…', 'because… so…', '~때문에 그래서 ~하다', pos.conj),
      W('也', 'yě', 'also; too', '~도', pos.adv), W('还', 'hái', 'still; also; in addition', '아직, 또', pos.adv),
      W('已经', 'yǐ jīng', 'already', '이미', pos.adv), W('可以', 'kě yǐ', 'may; can; OK', '~해도 된다, 할 수 있다', pos.verb),
    ],
    listen: [
      P('虽然很累，但是很快乐。', 'Suīrán hěn lèi, dànshì hěn kuàilè.', 'Although I am tired, I am happy.', '피곤하지만 즐거워요.'),
      P('因为下雨，所以我不去。', 'Yīnwèi xià yǔ, suǒyǐ wǒ bú qù.', "Because it's raining, I'm not going.", '비가 와서 저는 안 가요.'),
      P('我已经吃了。', 'Wǒ yǐjīng chī le.', 'I have already eaten.', '저는 이미 먹었어요.'),
      P('你可以坐这儿。', 'Nǐ kěyǐ zuò zhèr.', 'You can sit here.', '여기 앉으셔도 돼요.'),
    ],
    builds: [
      build('Although it is raining, I still go out.', '비가 오지만 저는 그래도 나가요.', ['虽然', '下雨', '，', '我', '还', '出门', '。'], ['因为', '已经']),
      build('Because I am busy, I did not go.', '바빠서 저는 가지 않았어요.', ['因为', '我', '很忙', '，', '所以', '我', '没去', '。'], ['也', '可以']),
    ],
    fill: fill(['因为', null, '，所以', null, '去。'], ['忙', '我也'], ['累', '可以']),
    bubble: P('因为下雨，所以我不去。', 'Yīnwèi xià yǔ, suǒyǐ wǒ bú qù.', "Because it's raining, I'm not going.", '비가 와서 저는 안 가요.'),
    dialogue: [
      A('你明天来吗？', 'Nǐ míngtiān lái ma?', 'Are you coming tomorrow?', '내일 와요?'),
      B('虽然我很忙，但是我可以来。', 'Suīrán wǒ hěn máng, dànshì wǒ kěyǐ lái.', 'Although I am busy, I can come.', '바쁘지만 올 수 있어요.'),
      A('太好了！我已经买了东西。', 'Tài hǎo le! Wǒ yǐjīng mǎi le dōngxi.', 'Great! I have already bought things.', '잘됐다! 저는 이미 물건을 샀어요.'),
      B('我也买了，因为天气很好。', 'Wǒ yě mǎi le, yīnwèi tiānqì hěn hǎo.', 'I bought some too, because the weather is nice.', '저도 샀어요, 날씨가 좋아서요.'),
    ],
    q: g('Why did B buy things?', 'B는 왜 물건을 샀나요?'),
    speaks: [
      speak(['虽然很累，', '但是很快乐。'], 'Suīrán hěn lèi, dànshì hěn kuàilè.', 'Although I am tired, I am happy.', '피곤하지만 즐거워요.'),
      speak(['因为下雨，', '所以我不去。'], 'Yīnwèi xià yǔ, suǒyǐ wǒ bú qù.', "Because it's raining, I'm not going.", '비가 와서 저는 안 가요.'),
    ],
    notes: [{
      h: g('Cause and contrast', '원인과 대조'),
      items: [
        N('虽然…，但是…', 'although … but …', '비록 …지만 …'),
        N('因为…，所以…', 'because …, so …', '…때문에 그래서 …'),
        N('也 / 还 / 已经', 'also / still / already (placed before the verb)', '~도 / 아직·또 / 이미 (동사 앞)'),
      ],
    }],
  },

  /* 22 · adverbs */
  {
    week: 22,
    title: g('Degree and timing', '정도와 시점'),
    chapterTitle: '非常',
    words: [
      W('非常', 'fēi cháng', 'very; extremely', '매우', pos.adv), W('真', 'zhēn', 'really; truly', '정말', pos.adv),
      W('正在', 'zhèng zài', 'in progress; right now', '~하는 중이다', pos.adv), W('可能', 'kě néng', 'possible; maybe', '아마도, 가능성 있다', pos.adv),
      W('最', 'zuì', 'most', '가장', pos.adv), W('到', 'dào', 'arrive; reach', '도착하다', pos.verb),
    ],
    listen: [
      P('今天非常热。', 'Jīntiān fēicháng rè.', 'Today is very hot.', '오늘은 아주 더워요.'),
      P('你真好！', 'Nǐ zhēn hǎo!', 'You are really nice!', '정말 좋으세요!'),
      P('他正在工作。', 'Tā zhèngzài gōngzuò.', 'He is working right now.', '그는 지금 일하는 중이에요.'),
      P('我们可能会到晚上。', 'Wǒmen kěnéng huì dào wǎnshang.', 'We may arrive in the evening.', '우리는 저녁쯤 도착할 것 같아요.'),
    ],
    builds: [
      build('I am very happy today.', '오늘 저는 아주 행복해요.', ['我', '今天', '非常', '快乐', '。'], ['真', '最']),
      build('He is the most patient teacher.', '그는 가장 인내심 있는 선생님이에요.', ['他', '是', '最', '好', '的', '老师', '。'], ['正在', '到']),
    ],
    fill: fill(['他', null, '到了，他正在', null, '。'], ['真', '最'], ['可能', '非常']),
    bubble: P('今天非常热。', 'Jīntiān fēicháng rè.', 'Today is very hot.', '오늘은 아주 더워요.'),
    dialogue: [
      A('你到家了吗？', 'Nǐ dào jiā le ma?', 'Have you arrived home?', '집에 도착했어요?'),
      B('还没有，我正在路上，可能要半个小时。', 'Hái méiyǒu, wǒ zhèngzài lùshang, kěnéng yào bàn ge xiǎoshí.', "Not yet, I'm on the way, maybe half an hour.", '아직이요, 지금 가는 길이에요, 아마 30분쯤 걸릴 거예요.'),
      A('天气非常热，你要慢慢走。', 'Tiānqì fēicháng rè, nǐ yào mànmàn zǒu.', 'The weather is very hot, walk slowly.', '날씨가 아주 더우니 천천히 가세요.'),
      B('真的谢谢你，你是最好的朋友！', 'Zhēn de xièxie nǐ, nǐ shì zuì hǎo de péngyou!', 'Thank you so much, you are the best friend!', '정말 고마워요, 제일 좋은 친구예요!'),
    ],
    q: g('Where is B now?', 'B는 지금 어디에 있나요?'),
    speaks: [
      speak(['今天', '非常热。'], 'Jīntiān fēicháng rè.', 'Today is very hot.', '오늘은 아주 더워요.'),
      speak(['我正在', '工作。'], 'Wǒ zhèngzài gōngzuò.', 'I am working right now.', '지금 일하는 중이에요.'),
    ],
    notes: [{
      h: g('Adverbs', '부사'),
      items: [
        N('非常 / 真 + adj', 'very / really + adjective', '매우 / 정말 + 형용사'),
        N('正在 + verb', 'in progress: 正在工作', '~하는 중: 正在工作'),
        N('最 + adj', 'the most: 最好', '가장: 最好'),
      ],
    }],
  },

  /* 23 · particles */
  {
    week: 23,
    title: g('Particles and small words', '조사와 작은 단어'),
    chapterTitle: '过',
    words: [
      W('得', 'de', 'structural particle (after a verb)', '~게 (동사 뒤 정도 표현)', pos.part),
      W('过', 'guo', 'experience particle (have done before)', '~한 적 있다', pos.part),
      W('着', 'zhe', 'continuous particle', '~하고 있다, ~한 채로', pos.part),
      W('别', 'bié', 'do not', '~하지 마라', pos.adv),
      W('它', 'tā', 'it', '그것(사물, 동물)', pos.pron),
      W('对', 'duì', 'to; towards (with a person)', '~에게, ~에 대해', pos.prep),
    ],
    listen: [
      P('我去过北京。', 'Wǒ qùguo Běijīng.', 'I have been to Beijing.', '저는 베이징에 가 본 적이 있어요.'),
      P('门开着。', 'Mén kāizhe.', 'The door is open.', '문이 열려 있어요.'),
      P('别担心！', 'Bié dānxīn!', "Don't worry!", '걱정하지 마세요!'),
      P('它很可爱。', 'Tā hěn kě’ài.', 'It is very cute.', '그것은 아주 귀여워요.'),
    ],
    builds: [
      build('Have you ever eaten Chinese food?', '중국 음식 먹어 본 적 있어요?', ['你', '吃过', '中国菜', '吗', '？'], ['别', '着']),
      build('Please do not stand, sit down.', '서지 마시고 앉으세요.', ['别', '站', '着', '，', '请', '坐', '。'], ['它', '对']),
    ],
    fill: fill(['我', null, '他说，', null, '是对的。'], ['对', '觉得'], ['别', '它']),
    bubble: P('我去过北京。', 'Wǒ qùguo Běijīng.', 'I have been to Beijing.', '저는 베이징에 가 본 적이 있어요.'),
    dialogue: [
      A('你吃过这个菜吗？', 'Nǐ chīguo zhège cài ma?', 'Have you ever eaten this dish?', '이 요리 먹어 본 적 있어요?'),
      B('吃过，它很好吃，我对它很喜欢。', 'Chīguo, tā hěn hǎochī, wǒ duì tā hěn xǐhuan.', 'Yes, it is very tasty. I really like it.', '먹어 봤어요, 아주 맛있어서 정말 좋아해요.'),
      A('别生气，我再给你做一次。', 'Bié shēngqì, wǒ zài gěi nǐ zuò yí cì.', "Don't be angry, I'll make it for you once more.", '화내지 마세요, 한 번 더 만들어 드릴게요.'),
      B('好，你做的菜很好吃，我等着。', 'Hǎo, nǐ zuò de cài hěn hǎochī, wǒ děngzhe.', 'OK, the food you make is delicious, I will wait.', '좋아요, 당신이 만든 요리는 맛있어요, 기다리고 있을게요.'),
    ],
    q: g('What does B say about the dish?', 'B는 요리에 대해 뭐라고 했나요?'),
    speaks: [
      speak(['我去过', '北京。'], 'Wǒ qùguo Běijīng.', 'I have been to Beijing.', '저는 베이징에 가 본 적이 있어요.'),
      speak(['别担心！'], 'Bié dānxīn!', "Don't worry!", '걱정하지 마세요!'),
    ],
    notes: [{
      h: g('Small but important words', '작지만 중요한 단어'),
      items: [
        N('verb + 过', 'have done before: 吃过', '~한 적 있다: 吃过'),
        N('别 + verb', 'do not …: 别担心', '~하지 마라: 别担心'),
        N('对 + person', 'to / toward a person: 对我', '~에게: 对我 (对 duì 와 对 correct 는 다른 단어)'),
      ],
    }],
  },

  /* 24 · numbers */
  {
    week: 24,
    title: g('Numbers and comparisons', '숫자와 비교'),
    chapterTitle: '百',
    words: [
      W('百', 'bǎi', 'hundred', '백', pos.num), W('千', 'qiān', 'thousand', '천', pos.num),
      W('两', 'liǎng', 'two (quantity)', '둘(양)', pos.num), W('零', 'líng', 'zero', '영', pos.num),
      W('比', 'bǐ', 'compare; than', '~보다', pos.prep), W('第一', 'dì yī', 'first', '첫 번째, 제일', pos.num),
    ],
    listen: [
      P('这个一百块。', 'Zhège yìbǎi kuài.', 'This one is one hundred yuan.', '이것은 100위안이에요.'),
      P('我有两个孩子。', 'Wǒ yǒu liǎng ge háizi.', 'I have two children.', '저는 아이가 둘 있어요.'),
      P('他比我高。', 'Tā bǐ wǒ gāo.', 'He is taller than me.', '그는 저보다 키가 커요.'),
      P('我是第一名。', 'Wǒ shì dì yī míng.', 'I am number one.', '저는 1등이에요.'),
    ],
    builds: [
      build('My phone costs two thousand yuan.', '제 휴대전화는 2천 위안이에요.', ['我的', '手机', '两千', '块', '。'], ['百', '零']),
      build('This book is more expensive than that one.', '이 책은 저 책보다 비싸요.', ['这', '本书', '比', '那', '本', '贵', '。'], ['两', '第一']),
    ],
    fill: fill(['我买了', null, '本书，花了', null, '块钱。'], ['两', '一百'], ['零', '第一']),
    bubble: P('他比我高。', 'Tā bǐ wǒ gāo.', 'He is taller than me.', '그는 저보다 키가 커요.'),
    dialogue: [
      A('这双鞋多少钱？', 'Zhè shuāng xié duōshao qián?', 'How much are these shoes?', '이 신발 얼마예요?'),
      B('一百块，比那双便宜。', 'Yìbǎi kuài, bǐ nà shuāng piányi.', 'One hundred yuan, cheaper than that pair.', '100위안이에요, 저것보다 싸요.'),
      A('那我买两双。', 'Nà wǒ mǎi liǎng shuāng.', "Then I'll buy two pairs.", '그럼 두 켤레 살게요.'),
      B('好的，你是第一个买的人！', 'Hǎo de, nǐ shì dì yī ge mǎi de rén!', 'OK, you are the first person to buy!', '좋아요, 첫 번째 손님이세요!'),
    ],
    q: g('How many pairs does A buy?', 'A는 몇 켤레를 사나요?'),
    speaks: [
      speak(['这个', '一百块。'], 'Zhège yìbǎi kuài.', 'This one is one hundred yuan.', '이것은 100위안이에요.'),
      speak(['他比我', '高。'], 'Tā bǐ wǒ gāo.', 'He is taller than me.', '그는 저보다 키가 커요.'),
    ],
    notes: [{
      h: g('Numbers and comparison', '숫자와 비교'),
      items: [
        N('两 + measure word', 'two + measure word: 两个, 两本', '둘 + 양사: 两个, 两本'),
        N('A + 比 + B + adj', 'A is more … than B: 他比我高', 'A는 B보다 ~하다: 他比我高'),
        N('一百 / 两千 / 零', 'hundred / two thousand / zero', '백 / 이천 / 영'),
      ],
    }],
  },

  /* 25 · shop & service */
  {
    week: 25,
    title: g('Service and wants', '서비스와 부탁'),
    chapterTitle: '服务',
    words: [
      W('服务员', 'fú wù yuán', 'waiter; staff', '종업원, 직원', pos.noun), W('好吃', 'hǎo chī', 'tasty; delicious', '맛있다', pos.adj),
      W('您', 'nín', 'you (polite)', '당신 (존칭)', pos.pron), W('要', 'yào', 'want; need; will', '원하다, ~하려고 하다', pos.verb),
      W('一下', 'yí xià', 'once; a little bit', '좀, 한번', pos.mw), W('准备', 'zhǔn bèi', 'prepare; get ready', '준비하다', pos.verb),
    ],
    listen: [
      P('服务员，请给我菜单。', 'Fúwùyuán, qǐng gěi wǒ càidān.', 'Waiter, please give me the menu.', '종업원, 메뉴판 좀 주세요.'),
      P('这个菜很好吃。', 'Zhège cài hěn hǎochī.', 'This dish is delicious.', '이 요리는 맛있어요.'),
      P('您要喝什么？', 'Nín yào hē shénme?', 'What would you like to drink?', '무엇을 드시겠어요?'),
      P('请等一下，我准备好了。', 'Qǐng děng yíxià, wǒ zhǔnbèi hǎo le.', 'Please wait a moment, I am ready.', '잠깐만 기다려 주세요, 준비 다 됐어요.'),
    ],
    builds: [
      build('Waiter, may I have a cup of tea?', '종업원, 차 한 잔 주실래요?', ['服务员', '，', '我', '要', '一杯', '茶', '吗', '？'], ['您', '一下']),
      build('Please wait a moment, I am getting ready.', '잠깐 기다려 주세요, 준비하고 있어요.', ['请', '等', '一下', '，', '我', '正在', '准备', '。'], ['好吃', '您']),
    ],
    fill: fill(['服务员，', null, '来一下，这个菜很', null, '。'], ['您', '好吃'], ['要', '准备']),
    bubble: P('这个菜很好吃。', 'Zhège cài hěn hǎochī.', 'This dish is delicious.', '이 요리는 맛있어요.'),
    dialogue: [
      A('您好！您要点什么？', 'Nín hǎo! Nín yào diǎn shénme?', 'Hello! What would you like to order?', '안녕하세요! 무엇을 주문하시겠어요?'),
      B('我要一碗面条，这个菜好吃吗？', 'Wǒ yào yì wǎn miàntiáo, zhège cài hǎochī ma?', 'I want a bowl of noodles. Is this dish tasty?', '국수 한 그릇 주세요, 이 요리 맛있어요?'),
      A('很好吃！请稍等，我马上准备。', 'Hěn hǎochī! Qǐng shāo děng, wǒ mǎshàng zhǔnbèi.', "Very tasty! Please wait a moment, I'll prepare it right away.", '아주 맛있어요! 잠시만 기다려 주세요, 바로 준비할게요.'),
      B('谢谢，服务员，请再给我一下水。', 'Xièxie, fúwùyuán, qǐng zài gěi wǒ yí xià shuǐ.', 'Thank you, waiter, please bring me some water once more.', '고마워요, 종업원, 물 좀 한 번 더 주세요.'),
    ],
    q: g('What does B order?', 'B는 무엇을 주문했나요?'),
    speaks: [
      speak(['服务员，', '请给我菜单。'], 'Fúwùyuán, qǐng gěi wǒ càidān.', 'Waiter, please give me the menu.', '종업원, 메뉴판 좀 주세요.'),
      speak(['这个菜', '很好吃。'], 'Zhège cài hěn hǎochī.', 'This dish is delicious.', '이 요리는 맛있어요.'),
    ],
    notes: [{
      h: g('Asking politely', '정중하게 부탁하기'),
      items: [
        N('请 + verb + 一下', 'please … a little: 请等一下', '좀 ~해 주세요: 请等一下'),
        N('您 + 要 + thing', 'polite question: 您要什么？', '(존칭) 무엇을 원하세요?: 您要什么？'),
        N('要 + noun / verb', 'want / will: 我要一杯茶', '~을 원하다 / ~하려고 하다: 我要一杯茶'),
      ],
    }],
  },
];
