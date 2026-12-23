// HSK 3 exam prep, part C: lessons 26–38 (words 151–228 of the 300 new HSK 3 words, HSK 2.0 list).
// Same lesson shape as zh-hsk3a.ts. Sentences and translations are course-written and need native review.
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

export const HSK3C: Lesson[] = [
  /* 26 · 练习 辆 聊天 了解 邻居 留学 */
  {
    week: 26,
    title: g('Practice and neighbours', '연습과 이웃'),
    chapterTitle: '练习',
    words: [
      W('练习', 'liànxí', 'practise; exercise', '연습하다', pos.verb), W('辆', 'liàng', 'measure word for vehicles', '대(차량)', pos.mw),
      W('聊天', 'liáotiān', 'chat', '수다 떨다', pos.verb), W('了解', 'liǎojiě', 'understand; know about', '알다, 이해하다', pos.verb),
      W('邻居', 'línjū', 'neighbour', '이웃', pos.noun), W('留学', 'liúxué', 'study abroad', '유학하다', pos.verb),
    ],
    listen: [
      P('我每天练习汉字。', 'Wǒ měitiān liànxí Hànzì.', 'I practise Chinese characters every day.', '저는 매일 한자를 연습해요.'),
      P('他买了一辆新车。', 'Tā mǎi le yí liàng xīn chē.', 'He bought a new car.', '그는 새 차를 한 대 샀어요.'),
      P('我们在聊天。', 'Wǒmen zài liáotiān.', 'We are chatting.', '우리는 수다를 떨고 있어요.'),
      P('我的邻居是老师。', 'Wǒ de línjū shì lǎoshī.', 'My neighbour is a teacher.', '제 이웃은 선생님이에요.'),
    ],
    builds: [
      build('I want to understand this rule.', '저는 이 규칙을 이해하고 싶어요.', ['我', '想', '了解', '这个', '规则', '。'], ['辆', '留学']),
      build('My neighbour studied abroad in China.', '제 이웃은 중국에 유학을 갔어요.', ['我', '的', '邻居', '去', '中国', '留学', '了', '。'], ['聊天', '练习']),
    ],
    fill: fill(['你每天', null, '汉语，我们可以一起', null, '。'], ['练习', '聊天'], ['辆', '邻居']),
    bubble: P('我每天练习汉字。', 'Wǒ měitiān liànxí Hànzì.', 'I practise Chinese characters every day.', '저는 매일 한자를 연습해요.'),
    dialogue: [
      A('你的邻居在做什么？', 'Nǐ de línjū zài zuò shénme?', 'What is your neighbour doing?', '이웃은 뭐 하고 있어요?'),
      B('他在聊天，他明年要去留学。', 'Tā zài liáotiān, tā míngnián yào qù liúxué.', 'He is chatting. He is going to study abroad next year.', '수다 떨고 있어요. 내년에 유학 갈 거예요.'),
      A('你了解他去的学校吗？', 'Nǐ liǎojiě tā qù de xuéxiào ma?', 'Do you know the school he is going to?', '그가 가는 학교 알아요?'),
      B('了解一点，我们可以一起练习汉语。', 'Liǎojiě yìdiǎn, wǒmen kěyǐ yìqǐ liànxí Hànyǔ.', 'I know a little. We can practise Chinese together.', '조금 알아요. 같이 중국어 연습할 수 있어요.'),
    ],
    q: g('Where is the neighbour going?', '이웃은 어디로 가나요?'),
    speaks: [
      speak(['我每天', '练习汉字。'], 'Wǒ měitiān liànxí Hànzì.', 'I practise Chinese characters every day.', '저는 매일 한자를 연습해요.'),
      speak(['我们在', '聊天。'], 'Wǒmen zài liáotiān.', 'We are chatting.', '우리는 수다를 떨고 있어요.'),
    ],
    notes: [{
      h: g('Practice and study', '연습과 유학'),
      items: [
        N('了解 + thing', 'know about: 了解规则', '~을 알다: 了解规则'),
        N('measure word 辆', 'for vehicles: 一辆车', '차량 양사: 一辆车'),
        N('留学', 'study abroad', '유학하다'),
      ],
    }],
  },

  /* 27 · 楼 绿 马 马上 满意 帽子 */
  {
    week: 27,
    title: g('Buildings and colours', '건물과 색'),
    chapterTitle: '楼',
    words: [
      W('楼', 'lóu', 'building; floor', '건물, 층', pos.noun), W('绿', 'lǜ', 'green', '초록색', pos.adj),
      W('马', 'mǎ', 'horse', '말', pos.noun), W('马上', 'mǎshàng', 'right away', '곧, 바로', pos.adv),
      W('满意', 'mǎnyì', 'satisfied', '만족하다', pos.adj), W('帽子', 'màozi', 'hat', '모자', pos.noun),
    ],
    listen: [
      P('我住在七楼。', 'Wǒ zhù zài qī lóu.', 'I live on the seventh floor.', '저는 7층에 살아요.'),
      P('树叶是绿色的。', 'Shùyè shì lǜsè de.', 'The leaves are green.', '나뭇잎은 초록색이에요.'),
      P('我马上就来。', 'Wǒ mǎshàng jiù lái.', "I'll be right there.", '바로 갈게요.'),
      P('你对这个结果满意吗？', 'Nǐ duì zhège jiéguǒ mǎnyì ma?', 'Are you satisfied with this result?', '이 결과에 만족하세요?'),
    ],
    builds: [
      build('This hat is green and very nice.', '이 모자는 초록색이고 아주 예뻐요.', ['这顶', '帽子', '是', '绿色的', '，', '很好看', '。'], ['马', '楼']),
      build('I will be satisfied when the horse arrives.', '말이 도착하면 만족할 거예요.', ['马', '来', '了', '我', '就', '满意', '。'], ['绿', '马上']),
    ],
    fill: fill(['他住在', null, '，我们', null, '去。'], ['三楼', '马上'], ['绿', '帽子']),
    bubble: P('我住在七楼。', 'Wǒ zhù zài qī lóu.', 'I live on the seventh floor.', '저는 7층에 살아요.'),
    dialogue: [
      A('你住在几楼？', 'Nǐ zhù zài jǐ lóu?', 'Which floor do you live on?', '몇 층에 살아요?'),
      B('我住在七楼，楼下有一个绿色的公园。', 'Wǒ zhù zài qī lóu, lóuxià yǒu yí ge lǜsè de gōngyuán.', 'I live on the seventh floor. There is a green park downstairs.', '7층에 살아요. 아래층에 초록색 공원이 있어요.'),
      A('很满意你的家，我们马上去吧。', 'Hěn mǎnyì nǐ de jiā, wǒmen mǎshàng qù ba.', "I'm very happy with your home, let's go right away.", '집이 정말 마음에 들어요, 바로 가요.'),
      B('好，你的帽子也很漂亮。', 'Hǎo, nǐ de màozi yě hěn piàoliang.', 'OK, your hat is also very pretty.', '좋아요, 모자도 예뻐요.'),
    ],
    q: g('What floor does B live on?', 'B는 몇 층에 사나요?'),
    speaks: [
      speak(['我住在', '七楼。'], 'Wǒ zhù zài qī lóu.', 'I live on the seventh floor.', '저는 7층에 살아요.'),
      speak(['我马上', '就来。'], 'Wǒ mǎshàng jiù lái.', "I'll be right there.", '바로 갈게요.'),
    ],
    notes: [{
      h: g('Floors and feelings', '층과 감정'),
      items: [
        N('几楼 / 七楼', 'which floor / seventh floor', '몇 층 / 7층'),
        N('马上 + verb', 'right away', '곧 ~하다'),
        N('对…满意', 'satisfied with', '~에 만족하다'),
      ],
    }],
  },

  /* 28 · 米 面包 明白 拿 奶奶 南 */
  {
    week: 28,
    title: g('Food and family again', '음식과 가족'),
    chapterTitle: '面包',
    words: [
      W('米', 'mǐ', 'rice; metre', '쌀, 미터', pos.noun), W('面包', 'miànbāo', 'bread', '빵', pos.noun),
      W('明白', 'míngbai', 'understand', '이해하다, 알다', pos.verb), W('拿', 'ná', 'take; hold', '잡다, 가지다', pos.verb),
      W('奶奶', 'nǎinai', 'paternal grandmother', '할머니 (친가)', pos.noun), W('南', 'nán', 'south', '남쪽', pos.noun),
    ],
    listen: [
      P('我喜欢吃米饭。', 'Wǒ xǐhuan chī mǐfàn.', 'I like to eat rice.', '저는 쌀밥을 좋아해요.'),
      P('我早上吃面包。', 'Wǒ zǎoshang chī miànbāo.', 'I eat bread in the morning.', '저는 아침에 빵을 먹어요.'),
      P('我明白你的意思。', 'Wǒ míngbai nǐ de yìsi.', 'I understand what you mean.', '당신 뜻을 알겠어요.'),
      P('奶奶住在南方。', 'Nǎinai zhù zài nánfāng.', 'Grandma lives in the south.', '할머니는 남쪽에 사세요.'),
    ],
    builds: [
      build('Please take this bread and eat it.', '이 빵을 가져가서 드세요.', ['请', '拿', '这个', '面包', '吃', '。'], ['米', '南']),
      build('Grandma lives in the south of China.', '할머니는 중국 남쪽에 사세요.', ['奶奶', '住在', '中国', '南方', '。'], ['明白', '拿']),
    ],
    fill: fill(['我', null, '你的话了，我会', null, '米饭给奶奶。'], ['明白', '拿'], ['南', '面包']),
    bubble: P('我明白你的意思。', 'Wǒ míngbai nǐ de yìsi.', 'I understand what you mean.', '당신 뜻을 알겠어요.'),
    dialogue: [
      A('你明白老师说的话吗？', 'Nǐ míngbai lǎoshī shuō de huà ma?', 'Do you understand what the teacher said?', '선생님 말씀 이해했어요?'),
      B('明白了。我早上拿面包，奶奶让我吃米饭。', 'Míngbai le. Wǒ zǎoshang ná miànbāo, nǎinai ràng wǒ chī mǐfàn.', 'I understand. In the morning I take bread, and Grandma tells me to eat rice.', '이해했어요. 아침엔 빵을 먹고, 할머니는 밥을 먹으라고 하세요.'),
      A('你奶奶住在哪里？', 'Nǐ nǎinai zhù zài nǎlǐ?', 'Where does your grandma live?', '할머니는 어디 사세요?'),
      B('她住在南方，那里的米很好吃。', 'Tā zhù zài nánfāng, nàlǐ de mǐ hěn hǎochī.', 'She lives in the south, and the rice there is very tasty.', '남쪽에 사시는데, 거기 쌀이 아주 맛있어요.'),
    ],
    q: g('Where does grandma live?', '할머니는 어디에 사시나요?'),
    speaks: [
      speak(['我明白你的', '意思。'], 'Wǒ míngbai nǐ de yìsi.', 'I understand what you mean.', '당신 뜻을 알겠어요.'),
      speak(['奶奶住在', '南方。'], 'Nǎinai zhù zài nánfāng.', 'Grandma lives in the south.', '할머니는 남쪽에 사세요.'),
    ],
    notes: [{
      h: g('Understanding and food', '이해와 음식'),
      items: [
        N('明白 vs 了解', 'understand a point vs know about', '이해하다 (말뜻) / 잘 알다'),
        N('拿 + thing', 'take / hold something', '~을 잡다'),
        N('南 / 北 / 东 / 西', 'directions', '남 / 북 / 동 / 서'),
      ],
    }],
  },

  /* 29 · 难 难过 年级 年轻 鸟 努力 */
  {
    week: 29,
    title: g('Difficulty and effort', '어려움과 노력'),
    chapterTitle: '努力',
    words: [
      W('难', 'nán', 'difficult', '어렵다', pos.adj), W('难过', 'nánguò', 'sad; to feel sorry', '슬프다', pos.adj),
      W('年级', 'niánjí', 'school grade', '학년', pos.noun), W('年轻', 'niánqīng', 'young', '젊다', pos.adj),
      W('鸟', 'niǎo', 'bird', '새', pos.noun), W('努力', 'nǔlì', 'make an effort; hard-working', '노력하다', pos.verb),
    ],
    listen: [
      P('这个问题很难。', 'Zhège wèntí hěn nán.', 'This question is difficult.', '이 문제는 어려워요.'),
      P('我很难过。', 'Wǒ hěn nánguò.', 'I feel very sad.', '저는 많이 슬퍼요.'),
      P('我是三年级的学生。', 'Wǒ shì sān niánjí de xuésheng.', 'I am a third-grade student.', '저는 3학년 학생이에요.'),
      P('他很年轻，也很努力。', 'Tā hěn niánqīng, yě hěn nǔlì.', 'He is young and works hard.', '그는 젊고 열심히 해요.'),
    ],
    builds: [
      build('The bird is very beautiful.', '그 새는 아주 아름다워요.', ['那只', '鸟', '很', '漂亮', '。'], ['难', '年级']),
      build('Although it is difficult, I will work hard.', '어렵지만 열심히 할 거예요.', ['虽然', '很难', '，', '我', '会', '努力', '的', '。'], ['难过', '年轻']),
    ],
    fill: fill(['他是', null, '的学生，学习很', null, '。'], ['三年级', '努力'], ['鸟', '难过']),
    bubble: P('这个问题很难。', 'Zhège wèntí hěn nán.', 'This question is difficult.', '이 문제는 어려워요.'),
    dialogue: [
      A('你觉得这个作业难吗？', 'Nǐ juéde zhège zuòyè nán ma?', 'Do you think this homework is difficult?', '이 숙제 어려워요?'),
      B('很难，我有点难过，但是我会努力。', 'Hěn nán, wǒ yǒudiǎn nánguò, dànshì wǒ huì nǔlì.', "Very difficult. I'm a bit sad, but I will work hard.", '아주 어려워요. 조금 속상하지만 열심히 할게요.'),
      A('你是几年级的学生？', 'Nǐ shì jǐ niánjí de xuésheng?', 'Which grade are you in?', '몇 학년이에요?'),
      B('我是二年级的，我还很年轻。', 'Wǒ shì èr niánjí de, wǒ hái hěn niánqīng.', "I'm in second grade, and I'm still young.", '2학년이에요. 아직 어려요.'),
    ],
    q: g('Why does B feel sad?', 'B는 왜 속상한가요?'),
    speaks: [
      speak(['这个问题', '很难。'], 'Zhège wèntí hěn nán.', 'This question is difficult.', '이 문제는 어려워요.'),
      speak(['我很', '难过。'], 'Wǒ hěn nánguò.', 'I feel very sad.', '저는 많이 슬퍼요.'),
    ],
    notes: [{
      h: g('Difficulty and effort', '어려움과 노력'),
      items: [
        N('难 vs 难过', 'difficult (task) vs sad (feeling)', '어렵다(일) / 슬프다(감정)'),
        N('虽然…，…', 'although …', '비록 ~지만'),
        N('年级 / 年轻', 'school grade / young', '학년 / 젊다'),
      ],
    }],
  },

  /* 30 · 爬山 盘子 胖 啤酒 皮鞋 瓶子 */
  {
    week: 30,
    title: g('Climbing and dinner', '등산과 저녁'),
    chapterTitle: '爬山',
    words: [
      W('爬山', 'páshān', 'climb a mountain', '등산하다', pos.verb), W('盘子', 'pánzi', 'plate', '접시', pos.noun),
      W('胖', 'pàng', 'fat; plump', '뚱뚱하다', pos.adj), W('啤酒', 'píjiǔ', 'beer', '맥주', pos.noun),
      W('皮鞋', 'píxié', 'leather shoes', '구두', pos.noun), W('瓶子', 'píngzi', 'bottle', '병', pos.noun),
    ],
    listen: [
      P('我们周末去爬山。', 'Wǒmen zhōumò qù páshān.', "We're going hiking at the weekend.", '우리는 주말에 등산하러 가요.'),
      P('盘子里有蛋糕。', 'Pánzi lǐ yǒu dàngāo.', 'There is cake on the plate.', '접시에 케이크가 있어요.'),
      P('他有点胖。', 'Tā yǒudiǎn pàng.', 'He is a little plump.', '그는 조금 통통해요.'),
      P('这瓶啤酒很冰。', 'Zhè píng píjiǔ hěn bīng.', 'This bottle of beer is very cold.', '이 맥주 한 병 아주 차가워요.'),
    ],
    builds: [
      build('Please put the cake on the plate.', '케이크를 접시에 놓아 주세요.', ['请', '把', '蛋糕', '放在', '盘子', '里', '。'], ['瓶子', '胖']),
      build('He bought a pair of leather shoes.', '그는 구두를 한 켤레 샀어요.', ['他', '买', '了', '一双', '皮鞋', '。'], ['啤酒', '爬山']),
    ],
    fill: fill(['周末我们去', null, '，还要带一', null, '水。'], ['爬山', '瓶'], ['盘子', '胖']),
    bubble: P('我们周末去爬山。', 'Wǒmen zhōumò qù páshān.', "We're going hiking on the weekend.", '우리는 주말에 등산하러 가요.'),
    dialogue: [
      A('周末你想做什么？', 'Zhōumò nǐ xiǎng zuò shénme?', 'What do you want to do at the weekend?', '주말에 뭐 하고 싶어요?'),
      B('我想去爬山，你要不要一起？', 'Wǒ xiǎng qù páshān, nǐ yào bu yào yìqǐ?', 'I want to go hiking, do you want to come?', '등산 가고 싶어요, 같이 갈래요?'),
      A('好，我穿皮鞋不方便，我穿运动鞋。', 'Hǎo, wǒ chuān píxié bù fāngbiàn, wǒ chuān yùndòngxié.', "OK, leather shoes aren't practical for me, I'll wear sports shoes.", '좋아요, 구두는 불편해서 운동화 신을게요.'),
      B('好，我去买一瓶水，盘子里的蛋糕也带上。', 'Hǎo, wǒ qù mǎi yì píng shuǐ, pánzi lǐ de dàngāo yě dài shàng.', 'OK, I will buy a bottle of water, and bring the cake from the plate too.', '좋아요, 물 한 병 사고, 접시에 있던 케이크도 가져갈게요.'),
    ],
    q: g('What will they bring?', '그들은 무엇을 가져갈 건가요?'),
    speaks: [
      speak(['我们周末去', '爬山。'], 'Wǒmen zhōumò qù páshān.', "We're going hiking on the weekend.", '우리는 주말에 등산하러 가요.'),
      speak(['盘子里有', '蛋糕。'], 'Pánzi lǐ yǒu dàngāo.', 'There is cake on the plate.', '접시에 케이크가 있어요.'),
    ],
    notes: [{
      h: g('Hiking and food', '등산과 음식'),
      items: [
        N('一 + 瓶 / 双 / 盘', 'measure words: 一瓶水, 一双鞋', '양사: 한 병, 한 켤레'),
        N('把 + thing + 放在 + place', 'put something in a place', '~을 ~에 놓다'),
        N('爬山 (verb-object)', 'hike; go up a mountain', '등산하다 (동사+목적어)'),
      ],
    }],
  },

  /* 31 · 其实 其他 奇怪 骑 起飞 起来 */
  {
    week: 31,
    title: g('Truth and transport', '진실과 이동'),
    chapterTitle: '其实',
    words: [
      W('其实', 'qíshí', 'actually; in fact', '사실은', pos.adv), W('其他', 'qítā', 'other', '다른', pos.pron),
      W('奇怪', 'qíguài', 'strange; odd', '이상하다', pos.adj), W('骑', 'qí', 'ride (bike, horse)', '타다 (자전거·말)', pos.verb),
      W('起飞', 'qǐfēi', 'take off (plane)', '이륙하다', pos.verb), W('起来', 'qǐlai', 'get up; begin', '일어나다, ~하기 시작하다', pos.verb),
    ],
    listen: [
      P('其实我不太忙。', 'Qíshí wǒ bú tài máng.', 'Actually, I am not very busy.', '사실 저는 별로 안 바빠요.'),
      P('其他人都来了。', 'Qítā rén dōu lái le.', 'All the others have come.', '다른 사람들은 모두 왔어요.'),
      P('这件事很奇怪。', 'Zhè jiàn shì hěn qíguài.', 'This matter is strange.', '이 일은 이상해요.'),
      P('我骑自行车上班。', 'Wǒ qí zìxíngchē shàngbān.', 'I ride a bicycle to work.', '저는 자전거를 타고 출근해요.'),
    ],
    builds: [
      build('The plane will take off in an hour.', '비행기는 한 시간 뒤에 이륙해요.', ['飞机', '一个小时', '后', '起飞', '。'], ['骑', '奇怪']),
      build('Actually, the other students are strange.', '사실 다른 학생들이 이상해요.', ['其实', '其他', '学生', '很奇怪', '。'], ['起来', '骑']),
    ],
    fill: fill(['我', null, '每天骑车，但是', null, '的人都坐车。'], ['骑', '其他'], ['奇怪', '起飞']),
    bubble: P('其实我不太忙。', 'Qíshí wǒ bú tài máng.', 'Actually, I am not very busy.', '사실 저는 별로 안 바빠요.'),
    dialogue: [
      A('你怎么每天骑车上班？', 'Nǐ zěnme měitiān qí chē shàngbān?', 'Why do you ride a bike to work every day?', '왜 매일 자전거로 출근해요?'),
      B('其实我很喜欢骑车，其他人都坐地铁，很奇怪吧？', 'Qíshí wǒ hěn xǐhuan qí chē, qítā rén dōu zuò dìtiě, hěn qíguài ba?', 'Actually I really like riding, everyone else takes the subway, that seems strange, right?', '사실 자전거 타는 걸 좋아해요. 다들 지하철 타는데 이상하죠?'),
      A('不奇怪，飞机起飞的时间快到了，我们快起来吧！', 'Bù qíguài, fēijī qǐfēi de shíjiān kuài dào le, wǒmen kuài qǐlai ba!', "Not strange. The plane is about to take off, let's get going!", '이상하지 않아요. 비행기 이륙 시간이 다 됐어요, 빨리 가요!'),
      B('好，我们骑车去机场吧。', 'Hǎo, wǒmen qí chē qù jīchǎng ba.', "OK, let's ride bikes to the airport.", '좋아요, 자전거 타고 공항 가요.'),
    ],
    q: g('How will B go to the airport?', 'B는 공항에 어떻게 가나요?'),
    speaks: [
      speak(['其实我不太', '忙。'], 'Qíshí wǒ bú tài máng.', 'Actually, I am not very busy.', '사실 저는 별로 안 바빠요.'),
      speak(['我骑自行车', '上班。'], 'Wǒ qí zìxíngchē shàngbān.', 'I ride a bicycle to work.', '저는 자전거를 타고 출근해요.'),
    ],
    notes: [{
      h: g('Truth and transport', '진실과 이동'),
      items: [
        N('其实', 'actually (correcting a view)', '사실은 (생각을 바로잡을 때)'),
        N('骑 + bike / horse', 'ride', '(자전거·말을) 타다'),
        N('verb + 起来', 'begin to / rise', '~하기 시작하다 / 일어나다'),
      ],
    }],
  },

  /* 32 · 清楚 请假 秋 裙子 然后 热情 */
  {
    week: 32,
    title: g('Clear, leave and warm', '분명함, 휴가, 따뜻함'),
    chapterTitle: '清楚',
    words: [
      W('清楚', 'qīngchu', 'clear', '분명하다', pos.adj), W('请假', 'qǐngjià', 'ask for leave', '휴가를 신청하다', pos.verb),
      W('秋', 'qiū', 'autumn', '가을', pos.noun), W('裙子', 'qúnzi', 'skirt', '치마', pos.noun),
      W('然后', 'ránhòu', 'then; afterwards', '그리고 나서', pos.conj), W('热情', 'rèqíng', 'enthusiastic; warm', '친절하다, 열정적이다', pos.adj),
    ],
    listen: [
      P('请你说得清楚一点。', 'Qǐng nǐ shuō de qīngchu yìdiǎn.', 'Please speak a bit more clearly.', '조금 더 분명하게 말해 주세요.'),
      P('我想请假一天。', 'Wǒ xiǎng qǐngjià yì tiān.', 'I want to ask for one day off.', '하루 휴가를 내고 싶어요.'),
      P('秋天的天气很好。', 'Qiūtiān de tiānqì hěn hǎo.', 'The weather in autumn is very nice.', '가을 날씨는 아주 좋아요.'),
      P('老师很热情。', 'Lǎoshī hěn rèqíng.', 'The teacher is very warm.', '선생님은 아주 친절해요.'),
    ],
    builds: [
      build('First explain it clearly, then ask for leave.', '먼저 분명하게 설명하고, 그다음에 휴가를 신청하세요.', ['先', '说清楚', '，', '然后', '请假', '。'], ['裙子', '热情']),
      build('She wears a red skirt in autumn.', '그녀는 가을에 빨간 치마를 입어요.', ['她', '秋天', '穿', '红色', '裙子', '。'], ['请假', '清楚']),
    ],
    fill: fill(['老板很', null, '，我想', null, '一天假。'], ['热情', '请'], ['秋', '裙子']),
    bubble: P('我想请假一天。', 'Wǒ xiǎng qǐngjià yì tiān.', 'I want to ask for one day off.', '하루 휴가를 내고 싶어요.'),
    dialogue: [
      A('你的事情说清楚了吗？', 'Nǐ de shìqing shuō qīngchu le ma?', 'Did you explain your matter clearly?', '일은 분명하게 말씀드렸어요?'),
      B('还没有，我想先请假，然后再去说。', 'Hái méiyǒu, wǒ xiǎng xiān qǐngjià, ránhòu zài qù shuō.', 'Not yet, I want to ask for leave first, then explain later.', '아직이요. 먼저 휴가를 신청하고 나서 다시 말씀드리려고요.'),
      A('老板很热情，他一定会同意。秋天也是请假的好时候。', 'Lǎobǎn hěn rèqíng, tā yídìng huì tóngyì. Qiūtiān yě shì qǐngjià de hǎo shíhou.', 'The boss is very warm, he will definitely agree. Autumn is also a good time to ask for leave.', '사장님이 친절하니 분명 허락하실 거예요. 가을도 휴가 내기 좋은 때예요.'),
      B('好，我穿着新裙子去见他。', 'Hǎo, wǒ chuānzhe xīn qúnzi qù jiàn tā.', 'OK, I will go and see him wearing my new skirt.', '좋아요, 새 치마를 입고 가서 뵐게요.'),
    ],
    q: g('What does B wear to meet the boss?', 'B는 사장님을 만날 때 무엇을 입나요?'),
    speaks: [
      speak(['请你说得', '清楚一点。'], 'Qǐng nǐ shuō de qīngchu yìdiǎn.', 'Please speak a bit more clearly.', '조금 더 분명하게 말해 주세요.'),
      speak(['我想', '请假一天。'], 'Wǒ xiǎng qǐngjià yì tiān.', 'I want to ask for one day off.', '하루 휴가를 내고 싶어요.'),
    ],
    notes: [{
      h: g('Order and asking leave', '순서와 휴가'),
      items: [
        N('先…，然后…', 'first …, then …', '먼저 ~, 그다음 ~'),
        N('请假 + time', 'ask for leave for a time', '~동안 휴가를 내다'),
        N('说清楚', 'explain clearly (result complement)', '분명하게 말하다'),
      ],
    }],
  },

  /* 33 · 认为 认真 容易 如果 伞 上网 */
  {
    week: 33,
    title: g('Think, study and online', '생각, 공부, 인터넷'),
    chapterTitle: '认为',
    words: [
      W('认为', 'rènwéi', 'think; consider', '생각하다, 여기다', pos.verb), W('认真', 'rènzhēn', 'serious; earnest', '성실하다, 진지하다', pos.adj),
      W('容易', 'róngyì', 'easy', '쉽다', pos.adj), W('如果', 'rúguǒ', 'if', '만약', pos.conj),
      W('伞', 'sǎn', 'umbrella', '우산', pos.noun), W('上网', 'shàngwǎng', 'go online', '인터넷을 하다', pos.verb),
    ],
    listen: [
      P('我认为这个办法很好。', 'Wǒ rènwéi zhège bànfǎ hěn hǎo.', 'I think this method is very good.', '저는 이 방법이 아주 좋다고 생각해요.'),
      P('他学习很认真。', 'Tā xuéxí hěn rènzhēn.', 'He studies very seriously.', '그는 아주 성실하게 공부해요.'),
      P('如果下雨，你带伞。', 'Rúguǒ xià yǔ, nǐ dài sǎn.', 'If it rains, bring an umbrella.', '비가 오면 우산을 가져가세요.'),
      P('我每天晚上上网。', 'Wǒ měitiān wǎnshang shàngwǎng.', 'I go online every evening.', '저는 매일 저녁 인터넷을 해요.'),
    ],
    builds: [
      build('If it is easy, I will do it.', '쉬우면 제가 할게요.', ['如果', '容易', '，', '我', '来做', '。'], ['伞', '认真']),
      build('I think you study seriously.', '저는 당신이 성실하게 공부한다고 생각해요.', ['我', '认为', '你', '学习', '很认真', '。'], ['上网', '容易']),
    ],
    fill: fill(['如果下雨，我们就带', null, '；如果不下，我们可以', null, '。'], ['伞', '上网'], ['容易', '认真']),
    bubble: P('我认为这个办法很好。', 'Wǒ rènwéi zhège bànfǎ hěn hǎo.', 'I think this method is very good.', '저는 이 방법이 아주 좋다고 생각해요.'),
    dialogue: [
      A('你认为这个作业容易吗？', 'Nǐ rènwéi zhège zuòyè róngyì ma?', 'Do you think this homework is easy?', '이 숙제 쉽다고 생각해요?'),
      B('如果你认真做，就不难。我可以上网查资料。', 'Rúguǒ nǐ rènzhēn zuò, jiù bù nán. Wǒ kěyǐ shàngwǎng chá zīliào.', "If you do it seriously, it's not hard. I can go online to look up materials.", '성실하게 하면 어렵지 않아요. 인터넷에서 자료를 찾을 수 있어요.'),
      A('好，如果下雨，我会带伞来找你。', 'Hǎo, rúguǒ xià yǔ, wǒ huì dài sǎn lái zhǎo nǐ.', 'OK, if it rains, I will bring an umbrella to find you.', '좋아요, 비가 오면 우산 가지고 찾아갈게요.'),
      B('谢谢，我认为你是最认真的人。', 'Xièxie, wǒ rènwéi nǐ shì zuì rènzhēn de rén.', 'Thank you, I think you are the most serious person.', '고마워요, 당신이 제일 성실한 사람이라고 생각해요.'),
    ],
    q: g('What will A bring if it rains?', '비가 오면 A는 무엇을 가져오나요?'),
    speaks: [
      speak(['我认为这个', '办法很好。'], 'Wǒ rènwéi zhège bànfǎ hěn hǎo.', 'I think this method is very good.', '저는 이 방법이 아주 좋다고 생각해요.'),
      speak(['如果下雨，', '你带伞。'], 'Rúguǒ xià yǔ, nǐ dài sǎn.', 'If it rains, bring an umbrella.', '비가 오면 우산을 가져가세요.'),
    ],
    notes: [{
      h: g('Opinion and condition', '의견과 조건'),
      items: [
        N('认为 + clause', 'think that …', '~라고 생각하다'),
        N('如果…，就…', 'if … then …', '만약 ~하면, 그러면 ~'),
        N('认真 / 容易', 'serious / easy', '성실하다 / 쉽다'),
      ],
    }],
  },

  /* 34 · 声音 生气 世界 试 瘦 叔叔 */
  {
    week: 34,
    title: g('Sound, anger and the world', '소리, 화, 세상'),
    chapterTitle: '声音',
    words: [
      W('声音', 'shēngyīn', 'sound; voice', '소리, 목소리', pos.noun), W('生气', 'shēngqì', 'angry', '화나다', pos.adj),
      W('世界', 'shìjiè', 'world', '세계', pos.noun), W('试', 'shì', 'try; test', '시도하다, 시험하다', pos.verb),
      W('瘦', 'shòu', 'thin; slim', '마르다', pos.adj), W('叔叔', 'shūshu', 'uncle (father’s younger brother)', '삼촌 (아빠 동생)', pos.noun),
    ],
    listen: [
      P('声音太大了。', 'Shēngyīn tài dà le.', 'The sound is too loud.', '소리가 너무 커요.'),
      P('你别生气。', 'Nǐ bié shēngqì.', "Don't be angry.", '화내지 마세요.'),
      P('世界很大。', 'Shìjiè hěn dà.', 'The world is very big.', '세상은 아주 넓어요.'),
      P('我想试一试。', 'Wǒ xiǎng shì yi shì.', 'I want to give it a try.', '한번 해 보고 싶어요.'),
    ],
    builds: [
      build('My uncle is thin and tall.', '제 삼촌은 마르고 키가 커요.', ['我', '叔叔', '很瘦', '，', '也', '很高', '。'], ['生气', '世界']),
      build('Please try to speak in a quieter voice.', '목소리를 조금 낮춰서 말해 보세요.', ['请', '试', '着', '小声', '说话', '。'], ['生气', '世界']),
    ],
    fill: fill(['你别', null, '，我们', null, '一下吧。'], ['生气', '试'], ['声音', '瘦']),
    bubble: P('声音太大了。', 'Shēngyīn tài dà le.', 'The sound is too loud.', '소리가 너무 커요.'),
    dialogue: [
      A('你怎么了？声音这么大。', 'Nǐ zěnme le? Shēngyīn zhème dà.', 'What happened? Your voice is so loud.', '왜 그래요? 목소리가 왜 이렇게 커요?'),
      B('我很生气，叔叔说我胖了，其实我更瘦了。', 'Wǒ hěn shēngqì, shūshu shuō wǒ pàng le, qíshí wǒ gèng shòu le.', 'I am very angry, my uncle said I got fat, but actually I got thinner.', '화났어요. 삼촌이 살쪘다고 하는데, 사실 더 말랐거든요.'),
      A('别生气，你可以试一试这个新方法。', 'Bié shēngqì, nǐ kěyǐ shì yi shì zhège xīn fāngfǎ.', 'Do not be angry, you can try this new method.', '화내지 마세요, 이 새로운 방법을 한번 해 보세요.'),
      B('好，这个世界上的好方法真多。', 'Hǎo, zhège shìjiè shang de hǎo fāngfǎ zhēn duō.', 'OK, there really are many good methods in this world.', '좋아요, 이 세상에는 좋은 방법이 정말 많네요.'),
    ],
    q: g('Why is B angry?', 'B는 왜 화가 났나요?'),
    speaks: [
      speak(['声音太', '大了。'], 'Shēngyīn tài dà le.', 'The sound is too loud.', '소리가 너무 커요.'),
      speak(['你别', '生气。'], 'Nǐ bié shēngqì.', "Don't be angry.", '화내지 마세요.'),
    ],
    notes: [{
      h: g('Feelings and trying', '감정과 시도'),
      items: [
        N('别 + verb', 'do not …', '~하지 마세요'),
        N('试一试 / 试着', 'try it (once) / try to', '한번 해 보다 / 시도하다'),
        N('更 + 瘦 / 大', 'even more …', '더 ~하다'),
      ],
    }],
  },

  /* 35 · 舒服 数学 树 刷牙 双 水平 */
  {
    week: 35,
    title: g('Comfort and study', '편안함과 공부'),
    chapterTitle: '舒服',
    words: [
      W('舒服', 'shūfu', 'comfortable', '편안하다', pos.adj), W('数学', 'shùxué', 'mathematics', '수학', pos.noun),
      W('树', 'shù', 'tree', '나무', pos.noun), W('刷牙', 'shuāyá', 'brush one’s teeth', '양치하다', pos.verb),
      W('双', 'shuāng', 'pair', '쌍, 켤레', pos.mw), W('水平', 'shuǐpíng', 'level; standard', '수준', pos.noun),
    ],
    listen: [
      P('这张床很舒服。', 'Zhè zhāng chuáng hěn shūfu.', 'This bed is very comfortable.', '이 침대는 아주 편안해요.'),
      P('我喜欢数学。', 'Wǒ xǐhuan shùxué.', 'I like maths.', '저는 수학을 좋아해요.'),
      P('树下很凉快。', 'Shù xià hěn liángkuai.', 'It is cool under the tree.', '나무 아래는 시원해요.'),
      P('我每天刷牙。', 'Wǒ měitiān shuāyá.', 'I brush my teeth every day.', '저는 매일 양치를 해요.'),
    ],
    builds: [
      build('I bought a pair of comfortable shoes.', '저는 편한 신발을 한 켤레 샀어요.', ['我', '买', '了', '一双', '舒服', '的', '鞋', '。'], ['树', '刷牙']),
      build('My maths level is quite good.', '제 수학 수준은 꽤 좋아요.', ['我的', '数学', '水平', '很好', '。'], ['双', '树']),
    ],
    fill: fill(['我每天晚上', null, '，然后去看', null, '。'], ['刷牙', '树'], ['双', '数学']),
    bubble: P('这张床很舒服。', 'Zhè zhāng chuáng hěn shūfu.', 'This bed is very comfortable.', '이 침대는 아주 편안해요.'),
    dialogue: [
      A('你的数学水平怎么样？', 'Nǐ de shùxué shuǐpíng zěnmeyàng?', 'How is your maths level?', '수학 실력은 어때요?'),
      B('还可以，我每天刷牙以后做题。', 'Hái kěyǐ, wǒ měitiān shuāyá yǐhòu zuò tí.', 'Not bad, after brushing my teeth every day I do exercises.', '괜찮아요. 매일 양치하고 나서 문제를 풀어요.'),
      A('我的新椅子很舒服，你可以坐在树下做题。', 'Wǒ de xīn yǐzi hěn shūfu, nǐ kěyǐ zuò zài shù xià zuò tí.', 'My new chair is very comfortable, you can sit under the tree to do exercises.', '제 새 의자가 편해요, 나무 아래 앉아서 문제 풀어요.'),
      B('好，我穿一双新鞋去，很舒服。', 'Hǎo, wǒ chuān yì shuāng xīn xié qù, hěn shūfu.', 'OK, I will go wearing a pair of new shoes, very comfortable.', '좋아요, 새 신발 한 켤레 신고 갈게요. 편하겠어요.'),
    ],
    q: g('Where will B do the exercises?', 'B는 어디에서 문제를 풀 건가요?'),
    speaks: [
      speak(['这张床很', '舒服。'], 'Zhè zhāng chuáng hěn shūfu.', 'This bed is very comfortable.', '이 침대는 아주 편안해요.'),
      speak(['我的数学', '水平很好。'], 'Wǒ de shùxué shuǐpíng hěn hǎo.', 'My maths level is very good.', '제 수학 실력은 아주 좋아요.'),
    ],
    notes: [{
      h: g('Comfort and levels', '편안함과 수준'),
      items: [
        N('一双 / 一张 / 一棵', 'pair of shoes / flat object / tree', '한 켤레 / 한 장 / 한 그루'),
        N('以后 / 以前', 'after / before', '~한 뒤 / ~하기 전'),
        N('水平', 'level of skill', '실력, 수준'),
      ],
    }],
  },

  /* 36 · 司机 太阳 特别 疼 提高 体育 */
  {
    week: 36,
    title: g('Driving, sun and sports', '운전, 해, 체육'),
    chapterTitle: '司机',
    words: [
      W('司机', 'sījī', 'driver', '운전기사', pos.noun), W('太阳', 'tàiyáng', 'sun', '해, 태양', pos.noun),
      W('特别', 'tèbié', 'especially; very', '특히, 아주', pos.adv), W('疼', 'téng', 'hurt; painful', '아프다', pos.adj),
      W('提高', 'tígāo', 'improve; raise', '향상시키다', pos.verb), W('体育', 'tǐyù', 'sports; PE', '체육', pos.noun),
    ],
    listen: [
      P('司机在哪儿？', 'Sījī zài nǎr?', 'Where is the driver?', '기사님은 어디 계세요?'),
      P('今天的太阳很大。', 'Jīntiān de tàiyáng hěn dà.', 'The sun is very strong today.', '오늘 햇빛이 아주 강해요.'),
      P('我的脚特别疼。', 'Wǒ de jiǎo tèbié téng.', 'My foot hurts a lot.', '발이 아주 많이 아파요.'),
      P('我想提高汉语水平。', 'Wǒ xiǎng tígāo Hànyǔ shuǐpíng.', 'I want to improve my Chinese level.', '중국어 실력을 높이고 싶어요.'),
    ],
    builds: [
      build('The driver is very friendly.', '운전기사님은 아주 친절해요.', ['司机', '特别', '友好', '。'], ['太阳', '体育']),
      build('I like sports and want to improve my health.', '저는 운동을 좋아하고 건강을 향상시키고 싶어요.', ['我', '喜欢', '体育', '，', '想', '提高', '身体', '。'], ['疼', '太阳']),
    ],
    fill: fill(['今天的', null, '很大，我想', null, '运动水平。'], ['太阳', '提高'], ['疼', '司机']),
    bubble: P('我想提高汉语水平。', 'Wǒ xiǎng tígāo Hànyǔ shuǐpíng.', 'I want to improve my Chinese level.', '중국어 실력을 높이고 싶어요.'),
    dialogue: [
      A('你的腿还疼吗？', 'Nǐ de tuǐ hái téng ma?', 'Does your leg still hurt?', '다리 아직 아파요?'),
      B('特别疼，我今天不能上体育课。', 'Tèbié téng, wǒ jīntiān bù néng shàng tǐyù kè.', "It really hurts. I can't go to PE class today.", '많이 아파요. 오늘은 체육 수업을 못 가요.'),
      A('那我们叫司机送你去医院，太阳很大，别走路。', 'Nà wǒmen jiào sījī sòng nǐ qù yīyuàn, tàiyáng hěn dà, bié zǒulù.', "Then let's call a driver to take you to the hospital, the sun is very strong, don't walk.", '그럼 기사님을 불러 병원에 모셔다 드릴게요. 해가 세니 걸어가지 마세요.'),
      B('谢谢，等我好了，我想提高我的体育成绩。', 'Xièxie, děng wǒ hǎo le, wǒ xiǎng tígāo wǒ de tǐyù chéngjì.', 'Thank you. When I get better, I want to improve my PE grades.', '고마워요. 나으면 체육 성적을 올리고 싶어요.'),
    ],
    q: g('Why can B not go to class?', 'B는 왜 수업에 못 가나요?'),
    speaks: [
      speak(['我的脚', '特别疼。'], 'Wǒ de jiǎo tèbié téng.', 'My foot hurts a lot.', '발이 아주 많이 아파요.'),
      speak(['我想提高', '汉语水平。'], 'Wǒ xiǎng tígāo Hànyǔ shuǐpíng.', 'I want to improve my Chinese level.', '중국어 실력을 높이고 싶어요.'),
    ],
    notes: [{
      h: g('Improving and feeling', '향상과 몸 상태'),
      items: [
        N('特别 + adj', 'especially / very', '아주 ~하다'),
        N('提高 + ability', 'improve a skill', '실력을 높이다'),
        N('体育课 / 体育成绩', 'PE class / PE grade', '체육 수업 / 체육 성적'),
      ],
    }],
  },

  /* 37 · 甜 条 同事 同意 头发 突然 */
  {
    week: 37,
    title: g('Sweet things and colleagues', '단맛과 동료'),
    chapterTitle: '甜',
    words: [
      W('甜', 'tián', 'sweet', '달다', pos.adj), W('条', 'tiáo', 'strip; item (long things)', '개, 가닥 (길쭉한 것)', pos.mw),
      W('同事', 'tóngshì', 'colleague', '동료', pos.noun), W('同意', 'tóngyì', 'agree', '동의하다', pos.verb),
      W('头发', 'tóufa', 'hair', '머리카락', pos.noun), W('突然', 'tūrán', 'suddenly', '갑자기', pos.adv),
    ],
    listen: [
      P('这个西瓜很甜。', 'Zhège xīguā hěn tián.', 'This watermelon is very sweet.', '이 수박은 아주 달아요.'),
      P('我买了一条鱼。', 'Wǒ mǎi le yì tiáo yú.', 'I bought a fish.', '저는 생선 한 마리를 샀어요.'),
      P('我的同事很好。', 'Wǒ de tóngshì hěn hǎo.', 'My colleague is very nice.', '제 동료는 아주 좋아요.'),
      P('突然下雨了。', 'Tūrán xià yǔ le.', 'It suddenly started to rain.', '갑자기 비가 왔어요.'),
    ],
    builds: [
      build('My colleague agreed with my idea.', '제 동료가 제 생각에 동의했어요.', ['我的', '同事', '同意', '我的', '想法', '。'], ['甜', '头发']),
      build('Her hair suddenly became long.', '그녀의 머리카락이 갑자기 길어졌어요.', ['她的', '头发', '突然', '长', '了', '。'], ['甜', '条']),
    ],
    fill: fill(['他', null, '吃了一块', null, '的蛋糕。'], ['同意', '甜'], ['头发', '同事']),
    bubble: P('这个西瓜很甜。', 'Zhège xīguā hěn tián.', 'This watermelon is very sweet.', '이 수박은 아주 달아요.'),
    dialogue: [
      A('你的同事同意这个计划吗？', 'Nǐ de tóngshì tóngyì zhège jìhuà ma?', 'Did your colleague agree with this plan?', '동료가 이 계획에 동의했어요?'),
      B('还没有，但是突然他说好了，他很喜欢甜的东西。', 'Hái méiyǒu, dànshì tūrán tā shuō hǎo le, tā hěn xǐhuan tián de dōngxi.', 'Not yet, but suddenly he said yes, he really likes sweet things.', '아직이요, 그런데 갑자기 좋다고 했어요. 단 걸 좋아하거든요.'),
      A('那你可以买一条鱼或者西瓜请他，他的头发也很长了。', 'Nà nǐ kěyǐ mǎi yì tiáo yú huòzhě xīguā qǐng tā, tā de tóufa yě hěn cháng le.', "Then you can buy a fish or a watermelon for him, his hair is quite long too.", '그럼 생선이나 수박을 사서 대접하세요. 머리도 많이 길었잖아요.'),
      B('好的，他一定会很开心的。', 'Hǎo de, tā yídìng huì hěn kāixīn de.', 'OK, he will definitely be very happy.', '좋아요, 분명 아주 기뻐할 거예요.'),
    ],
    q: g('What does B buy?', 'B는 무엇을 사나요?'),
    speaks: [
      speak(['这个西瓜', '很甜。'], 'Zhège xīguā hěn tián.', 'This watermelon is very sweet.', '이 수박은 아주 달아요.'),
      speak(['突然下雨', '了。'], 'Tūrán xià yǔ le.', 'It suddenly started to rain.', '갑자기 비가 왔어요.'),
    ],
    notes: [{
      h: g('Agree and sudden', '동의와 갑작스러움'),
      items: [
        N('同意 + proposal', 'agree to a plan', '~에 동의하다'),
        N('突然 + clause', 'suddenly', '갑자기'),
        N('一条 / 一块', 'long thing / piece (measure words)', '한 가닥(길쭉한 것) / 한 조각'),
      ],
    }],
  },

  /* 38 · 图书馆 腿 完成 碗 万 忘记 */
  {
    week: 38,
    title: g('Library, legs and forgetting', '도서관, 다리, 잊기'),
    chapterTitle: '图书馆',
    words: [
      W('图书馆', 'túshūguǎn', 'library', '도서관', pos.noun), W('腿', 'tuǐ', 'leg', '다리', pos.noun),
      W('完成', 'wánchéng', 'complete', '완성하다', pos.verb), W('碗', 'wǎn', 'bowl', '그릇', pos.noun),
      W('万', 'wàn', 'ten thousand', '만', pos.num), W('忘记', 'wàngjì', 'forget', '잊어버리다', pos.verb),
    ],
    listen: [
      P('图书馆在公园旁边。', 'Túshūguǎn zài gōngyuán pángbiān.', 'The library is next to the park.', '도서관은 공원 옆에 있어요.'),
      P('我的腿很疼。', 'Wǒ de tuǐ hěn téng.', 'My leg hurts.', '다리가 아파요.'),
      P('我们完成了作业。', 'Wǒmen wánchéng le zuòyè.', 'We finished the homework.', '우리는 숙제를 끝냈어요.'),
      P('我忘记带钥匙了。', 'Wǒ wàngjì dài yàoshi le.', 'I forgot to bring the key.', '열쇠 가져오는 걸 잊었어요.'),
    ],
    builds: [
      build('Please finish the bowl of rice.', '밥 한 그릇을 다 드세요.', ['请', '把', '这碗饭', '吃完', '。'], ['腿', '万']),
      build('I forgot the book in the library.', '저는 도서관에 책을 두고 온 걸 잊었어요.', ['我', '忘记', '在', '图书馆', '的', '书', '了', '。'], ['完成', '碗']),
    ],
    fill: fill(['我', null, '了作业，现在去', null, '看书。'], ['完成', '图书馆'], ['忘记', '腿']),
    bubble: P('图书馆在公园旁边。', 'Túshūguǎn zài gōngyuán pángbiān.', 'The library is next to the park.', '도서관은 공원 옆에 있어요.'),
    dialogue: [
      A('你的作业完成了吗？', 'Nǐ de zuòyè wánchéng le ma?', 'Did you finish your homework?', '숙제 다 했어요?'),
      B('还没有，我忘记带书了，我的腿也很累。', 'Hái méiyǒu, wǒ wàngjì dài shū le, wǒ de tuǐ yě hěn lèi.', "Not yet, I forgot to bring my book, and my legs are tired too.", '아직이요, 책 가져오는 걸 잊었고, 다리도 피곤해요.'),
      A('那你去图书馆吧，有一万本书呢。', 'Nà nǐ qù túshūguǎn ba, yǒu yí wàn běn shū ne.', 'Then go to the library, there are ten thousand books there.', '그럼 도서관에 가세요. 책이 만 권이나 있어요.'),
      B('好，我完成后，请你吃一碗面。', 'Hǎo, wǒ wánchéng hòu, qǐng nǐ chī yì wǎn miàn.', 'OK, after I finish, I will treat you to a bowl of noodles.', '좋아요, 다 끝내면 국수 한 그릇 대접할게요.'),
    ],
    q: g('What does B promise to do?', 'B는 무엇을 하겠다고 약속했나요?'),
    speaks: [
      speak(['图书馆在公园', '旁边。'], 'Túshūguǎn zài gōngyuán pángbiān.', 'The library is next to the park.', '도서관은 공원 옆에 있어요.'),
      speak(['我忘记带', '钥匙了。'], 'Wǒ wàngjì dài yàoshi le.', 'I forgot to bring the key.', '열쇠 가져오는 걸 잊었어요.'),
    ],
    notes: [{
      h: g('Finish and forget', '완성과 잊기'),
      items: [
        N('verb + 完', 'finish doing', '다 ~하다'),
        N('忘记 + verb', 'forget to do', '~하는 걸 잊다'),
        N('一万 / 一碗', 'ten thousand / a bowl', '만 / 한 그릇'),
      ],
    }],
  },
];
