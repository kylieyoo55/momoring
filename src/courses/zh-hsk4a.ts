// HSK 4 exam prep, part A: lessons 1–28 (words from the Wikibooks HSK 4 A–G and H–M lists, in list order).
// Same lesson shape as zh-hsk3*.ts. Glosses, sentences and translations are course-written and need native review.
import type { Build, Fill, G, Phrase, Speak, Word } from '../content';
import type { Lesson } from './zh-basics';

const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), adj: g('adjective', '형용사'), adv: g('adverb', '부사'),
  conj: g('conjunction', '접속사'), prep: g('preposition', '전치사'), mw: g('measure word', '양사'), pron: g('pronoun', '대명사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

export const HSK4A: Lesson[] = [
  /* 1 · 爱情 安排 安全 按时 按照 百分之 */
  {
    week: 1,
    title: g('Love, plans and safety', '사랑, 계획, 안전'),
    chapterTitle: '爱情',
    words: [
      W('爱情', 'àiqíng', 'love (romantic)', '사랑 (연애)'), W('安排', 'ānpái', 'arrange; plan', '배치하다, 계획하다', pos.verb),
      W('安全', 'ānquán', 'safe; safety', '안전하다', pos.adj), W('按时', 'ànshí', 'on time', '제때', pos.adv),
      W('按照', 'ànzhào', 'according to', '~에 따라', pos.prep), W('百分之', 'bǎi fēn zhī', 'percent', '~퍼센트'),
    ],
    listen: [
      P('我安排好了明天的行程。', 'Wǒ ānpái hǎo le míngtiān de xíngchéng.', "I've arranged tomorrow's schedule.", '내일 일정을 짜 두었어요.'),
      P('请按照规定做。', 'Qǐng ànzhào guīdìng zuò.', 'Please follow the rules.', '규칙에 따라 해 주세요.'),
    ],
    builds: [build('Please arrive on time.', '제때 도착해 주세요.', ['请', '按时', '到达', '。'], ['爱情', '安全'])],
    fill: fill(['这里的', null, '很高，要注意', null, '。'], ['安全', '安全'], ['爱情', '按时']),
    bubble: P('我安排好了明天的行程。', 'Wǒ ānpái hǎo le míngtiān de xíngchéng.', "I've arranged tomorrow's schedule.", '내일 일정을 짜 두었어요.'),
    dialogue: [
      A('你按时到了吗？', 'Nǐ ànshí dào le ma?', 'Did you arrive on time?', '제때 도착했어요?'),
      B('到了，我按照你的安排走的，很安全。', 'Dào le, wǒ ànzhào nǐ de ānpái zǒu de, hěn ānquán.', 'Yes, I followed your plan and it was safe.', '네, 당신 계획대로 와서 안전했어요.'),
    ],
    q: g('How did B travel?', 'B는 어떻게 이동했나요?'),
    speaks: [speak(['请按照', '规定做。'], 'Qǐng ànzhào guīdìng zuò.', 'Please follow the rules.', '규칙에 따라 해 주세요.')],
    notes: [{ h: g('Plans and rules', '계획과 규칙'), items: [N('按照 + rule', 'according to', '~에 따라'), N('百分之 + number', 'percent', '~퍼센트')] }],
  },

  /* 2 · 棒 包子 保护 保证 报名 抱 */
  {
    week: 2,
    title: g('Great, buns and protection', '훌륭함, 찐빵, 보호'),
    chapterTitle: '棒',
    words: [
      W('棒', 'bàng', 'great; excellent', '훌륭하다', pos.adj), W('包子', 'bāozi', 'steamed bun', '찐빵, 만두'),
      W('保护', 'bǎohù', 'protect', '보호하다', pos.verb), W('保证', 'bǎozhèng', 'guarantee', '보장하다', pos.verb),
      W('报名', 'bàomíng', 'sign up', '신청하다, 등록하다', pos.verb), W('抱', 'bào', 'hold in one’s arms', '안다', pos.verb),
    ],
    listen: [
      P('你做的包子很棒。', 'Nǐ zuò de bāozi hěn bàng.', 'The buns you made are great.', '당신이 만든 찐빵 정말 맛있어요.'),
      P('我想报名参加比赛。', 'Wǒ xiǎng bàomíng cānjiā bǐsài.', 'I want to sign up for the competition.', '대회에 참가 신청하고 싶어요.'),
    ],
    builds: [build('I will protect the environment.', '저는 환경을 보호할 거예요.', ['我', '会', '保护', '环境', '。'], ['包子', '抱'])],
    fill: fill(['我想', null, '这个课程，老师会', null, '我的进步。'], ['报名', '保证'], ['抱', '棒']),
    bubble: P('你做的包子很棒。', 'Nǐ zuò de bāozi hěn bàng.', 'The buns you made are great.', '당신이 만든 찐빵 정말 맛있어요.'),
    dialogue: [
      A('你要报名哪个班？', 'Nǐ yào bàomíng nǎge bān?', 'Which class are you signing up for?', '어느 반에 신청하실 거예요?'),
      B('我报名了中文班，老师保证会很认真。', 'Wǒ bàomíng le Zhōngwén bān, lǎoshī bǎozhèng huì hěn rènzhēn.', 'I signed up for the Chinese class. The teacher promises to be very serious.', '중국어 반에 신청했어요. 선생님이 아주 성실하게 가르쳐 주신대요.'),
    ],
    q: g('What class did B sign up for?', 'B는 어떤 반에 신청했나요?'),
    speaks: [speak(['我想报名', '参加比赛。'], 'Wǒ xiǎng bàomíng cānjiā bǐsài.', 'I want to sign up for the competition.', '대회에 참가 신청하고 싶어요.')],
    notes: [{ h: g('Praise and sign up', '칭찬과 신청'), items: [N('棒', 'great (spoken)', '훌륭하다'), N('保证 + result', 'promise / guarantee', '보장하다')] }],
  },

  /* 3 · 抱歉 倍 本来 笨 比如 毕业 */
  {
    week: 3,
    title: g('Sorry, double and graduation', '미안함, 배, 졸업'),
    chapterTitle: '抱歉',
    words: [
      W('抱歉', 'bàoqiàn', 'sorry', '미안하다', pos.adj), W('倍', 'bèi', 'times; -fold', '배', pos.mw),
      W('本来', 'běnlái', 'originally', '원래', pos.adv), W('笨', 'bèn', 'stupid; clumsy', '멍청하다, 서툴다', pos.adj),
      W('比如', 'bǐrú', 'for example', '예를 들어', pos.conj), W('毕业', 'bìyè', 'graduate', '졸업하다', pos.verb),
    ],
    listen: [
      P('对不起，我很抱歉。', 'Duìbuqǐ, wǒ hěn bàoqiàn.', "I'm very sorry.", '죄송합니다, 정말 미안해요.'),
      P('这个价格是原来的两倍。', 'Zhège jiàgé shì yuánlái de liǎng bèi.', 'This price is twice the original.', '이 가격은 원래의 두 배예요.'),
    ],
    builds: [build('I was going to come, but I graduated.', '원래 오려고 했는데, 졸업했어요.', ['我', '本来', '想来', '，', '但是', '毕业', '了', '。'], ['笨', '比如'])],
    fill: fill(['我', null, '你，我不应该', null, '你。'], ['很抱歉', '这么笨'], ['毕业', '本来']),
    bubble: P('对不起，我很抱歉。', 'Duìbuqǐ, wǒ hěn bàoqiàn.', "I'm very sorry.", '죄송합니다, 정말 미안해요.'),
    dialogue: [
      A('你昨天为什么没来？', 'Nǐ zuótiān wèishénme méi lái?', 'Why did you not come yesterday?', '어제 왜 안 왔어요?'),
      B('很抱歉，我本来要来，比如堵车了。', 'Hěn bàoqiàn, wǒ běnlái yào lái, bǐrú dǔchē le.', 'I am sorry. I was going to come, but for example, I was stuck in traffic.', '정말 미안해요. 원래 가려고 했는데, 예를 들어 차가 막혔어요.'),
    ],
    q: g('Why did B not come?', 'B는 왜 오지 못했나요?'),
    speaks: [speak(['对不起，我很', '抱歉。'], 'Duìbuqǐ, wǒ hěn bàoqiàn.', "I'm very sorry.", '죄송합니다, 정말 미안해요.')],
    notes: [{ h: g('Apology and examples', '사과와 예시'), items: [N('本来 + intention', 'originally', '원래 ~하려고 했다'), N('比如', 'for example', '예를 들어')] }],
  },

  /* 4 · 遍 标准 表格 表示 表演 表扬 */
  {
    week: 4,
    title: g('Times, standards and shows', '번, 기준, 공연'),
    chapterTitle: '遍',
    words: [
      W('遍', 'biàn', 'time (whole process)', '번(처음부터 끝까지)', pos.mw), W('标准', 'biāozhǔn', 'standard', '기준', pos.noun),
      W('表格', 'biǎogé', 'form; table', '서식, 표', pos.noun), W('表示', 'biǎoshì', 'express; show', '나타내다, 표시하다', pos.verb),
      W('表演', 'biǎoyǎn', 'perform', '공연하다', pos.verb), W('表扬', 'biǎoyáng', 'praise', '칭찬하다', pos.verb),
    ],
    listen: [
      P('请再读一遍。', 'Qǐng zài dú yí biàn.', 'Please read it once more.', '한 번 더 읽어 주세요.'),
      P('这份表格很标准。', 'Zhè fèn biǎogé hěn biāozhǔn.', 'This form is standard.', '이 서식은 표준이에요.'),
    ],
    builds: [build('The teacher praised him for his performance.', '선생님은 그의 공연을 칭찬하셨어요.', ['老师', '表扬', '了', '他的', '表演', '。'], ['遍', '标准'])],
    fill: fill(['请填好这张', null, '，我们会', null, '你的努力。'], ['表格', '表扬'], ['遍', '标准']),
    bubble: P('请再读一遍。', 'Qǐng zài dú yí biàn.', 'Please read it once more.', '한 번 더 읽어 주세요.'),
    dialogue: [
      A('这个表格要怎么填？', 'Zhège biǎogé yào zěnme tián?', 'How do I fill in this form?', '이 서식은 어떻게 써요?'),
      B('请按照标准写，我再给你读一遍。', 'Qǐng ànzhào biāozhǔn xiě, wǒ zài gěi nǐ dú yí biàn.', "Please write it according to the standard. I'll read it to you once more.", '기준에 맞춰 써 주세요. 한 번 더 읽어 드릴게요.'),
    ],
    q: g('What will B do?', 'B는 무엇을 할 건가요?'),
    speaks: [speak(['这份表格很', '标准。'], 'Zhè fèn biǎogé hěn biāozhǔn.', 'This form is standard.', '이 서식은 표준이에요.')],
    notes: [{ h: g('Show and praise', '표현과 칭찬'), items: [N('一遍 / 一次', 'once (whole) / once', '한 번'), N('表扬 + person', 'praise someone', '~을 칭찬하다')] }],
  },

  /* 5 · 饼干 并且 博士 不过 不得不 不管 */
  {
    week: 5,
    title: g('Biscuits, doctorate and must', '과자, 박사, 어쩔 수 없이'),
    chapterTitle: '饼干',
    words: [
      W('饼干', 'bǐnggān', 'biscuit; cookie', '과자, 쿠키'), W('并且', 'bìngqiě', 'and; moreover', '게다가, 그리고'),
      W('博士', 'bóshì', 'PhD; doctor', '박사'), W('不过', 'búguò', 'but; however', '그러나'),
      W('不得不', 'bù dé bù', 'have to', '어쩔 수 없이 ~해야 한다', pos.adv), W('不管', 'bùguǎn', 'no matter', '~와 관계없이', pos.conj),
    ],
    listen: [
      P('这块饼干很好吃，并且很便宜。', 'Zhè kuài bǐnggān hěn hǎochī, bìngqiě hěn piányi.', 'This biscuit is tasty, and it is cheap too.', '이 과자는 맛있고 게다가 싸요.'),
      P('我不得不早点走。', 'Wǒ bù dé bù zǎo diǎn zǒu.', 'I have to leave early.', '일찍 떠날 수밖에 없어요.'),
    ],
    builds: [build('No matter what, I will finish this PhD.', '무슨 일이 있어도 이 박사 과정을 끝낼 거예요.', ['不管', '怎样', '，', '我', '都要', '完成', '博士', '。'], ['饼干', '不过'])],
    fill: fill(['他是', null, '，不过他', null, '吃饼干。'], ['博士', '不得不'], ['不管', '并且']),
    bubble: P('这块饼干很好吃，并且很便宜。', 'Zhè kuài bǐnggān hěn hǎochī, bìngqiě hěn piányi.', 'This biscuit is tasty, and it is cheap too.', '이 과자는 맛있고 게다가 싸요.'),
    dialogue: [
      A('你怎么不吃饼干？', 'Nǐ zěnme bù chī bǐnggān?', 'Why are you not eating the biscuits?', '왜 과자 안 먹어요?'),
      B('我不过是有点累，不管怎样，我不得不工作。', 'Wǒ búguò shì yǒudiǎn lèi, bùguǎn zěnyàng, wǒ bù dé bù gōngzuò.', 'I am just a bit tired. No matter what, I have to work.', '조금 피곤할 뿐이에요. 어쨌든 일을 해야 해요.'),
    ],
    q: g('Why does B have to work?', 'B는 왜 일해야 하나요?'),
    speaks: [speak(['我不得不', '早点走。'], 'Wǒ bù dé bù zǎo diǎn zǒu.', 'I have to leave early.', '일찍 떠날 수밖에 없어요.')],
    notes: [{ h: g('Connectors', '접속 표현'), items: [N('不过 / 并且', 'but / and also', '그러나 / 게다가'), N('不管 + question word + 都', 'no matter what', '무엇이든 ~하든')] }],
  },

  /* 6 · 不仅 部分 擦 猜 材料 参观 */
  {
    week: 6,
    title: g('Not only, parts and visits', '~뿐만 아니라, 부분, 견학'),
    chapterTitle: '不仅',
    words: [
      W('不仅', 'bùjǐn', 'not only', '~뿐만 아니라', pos.conj), W('部分', 'bùfen', 'part; portion', '부분'),
      W('擦', 'cā', 'wipe; rub', '닦다', pos.verb), W('猜', 'cāi', 'guess', '추측하다', pos.verb),
      W('材料', 'cáiliào', 'material; data', '재료, 자료'), W('参观', 'cānguān', 'visit; tour', '견학하다, 참관하다', pos.verb),
    ],
    listen: [
      P('他不仅聪明，而且很努力。', 'Tā bùjǐn cōngming, érqiě hěn nǔlì.', 'He is not only smart, but also hardworking.', '그는 똑똑할 뿐만 아니라 열심히 해요.'),
      P('我们去参观博物馆。', 'Wǒmen qù cānguān bówùguǎn.', 'We are going to visit the museum.', '우리는 박물관을 견학하러 가요.'),
    ],
    builds: [build('Please wipe the table first.', '먼저 탁자를 닦아 주세요.', ['请', '先', '擦', '桌子', '。'], ['猜', '材料'])],
    fill: fill(['这', null, '一部分材料，我们', null, '参观。'], ['部分', '去'], ['猜', '擦']),
    bubble: P('他不仅聪明，而且很努力。', 'Tā bùjǐn cōngming, érqiě hěn nǔlì.', 'He is not only smart, but also hardworking.', '그는 똑똑할 뿐만 아니라 열심히 해요.'),
    dialogue: [
      A('你猜这个材料是什么？', 'Nǐ cāi zhège cáiliào shì shénme?', 'Can you guess what this material is?', '이 재료가 뭔지 맞춰 보실래요?'),
      B('不仅是木头，还有一部分是金属。', 'Bùjǐn shì mùtou, hái yǒu yí bùfen shì jīnshǔ.', 'It is not only wood, part of it is metal too.', '나무일 뿐만 아니라 일부는 금속이에요.'),
    ],
    q: g('What is part of the material?', '재료의 일부는 무엇인가요?'),
    speaks: [speak(['我们去', '参观博物馆。'], 'Wǒmen qù cānguān bówùguǎn.', 'We are going to visit the museum.', '우리는 박물관을 견학하러 가요.')],
    notes: [{ h: g('Visits and parts', '견학과 부분'), items: [N('不仅…，而且…', 'not only … but also', '~뿐만 아니라 ~도'), N('一部分', 'a part of', '일부')] }],
  },

  /* 7 · 餐厅 厕所 差不多 尝 长城 长江 */
  {
    week: 7,
    title: g('Restaurant, toilet and landmarks', '식당, 화장실, 명소'),
    chapterTitle: '餐厅',
    words: [
      W('餐厅', 'cāntīng', 'restaurant; dining hall', '식당'), W('厕所', 'cèsuǒ', 'toilet', '화장실'),
      W('差不多', 'chàbuduō', 'almost; about the same', '거의, 비슷하다', pos.adv), W('尝', 'cháng', 'taste', '맛보다', pos.verb),
      W('长城', 'Chángchéng', 'Great Wall', '만리장성'), W('长江', 'Chángjiāng', 'Yangtze River', '양쯔강'),
    ],
    listen: [
      P('餐厅在哪儿？厕所呢？', 'Cāntīng zài nǎr? Cèsuǒ ne?', 'Where is the restaurant? And the toilet?', '식당은 어디예요? 화장실은요?'),
      P('长城差不多有两千年历史。', 'Chángchéng chàbuduō yǒu liǎng qiān nián lìshǐ.', 'The Great Wall is almost two thousand years old.', '만리장성은 거의 2천 년 역사를 가지고 있어요.'),
    ],
    builds: [build('Let me taste this soup first.', '먼저 이 국을 한번 맛볼게요.', ['我', '先', '尝', '一下', '这个汤', '。'], ['长江', '厕所'])],
    fill: fill(['我们去', null, '吃饭吧，吃完去', null, '看长城。'], ['餐厅', '参观'], ['厕所', '长江']),
    bubble: P('餐厅在哪儿？厕所呢？', 'Cāntīng zài nǎr? Cèsuǒ ne?', 'Where is the restaurant? And the toilet?', '식당은 어디예요? 화장실은요?'),
    dialogue: [
      A('长江和长城，你去过哪个？', 'Chángjiāng hé Chángchéng, nǐ qù guò nǎge?', 'Which have you been to, the Yangtze or the Great Wall?', '양쯔강과 만리장성 중 어디 가 봤어요?'),
      B('我去过长城，差不多都很美，你要尝尝餐厅的菜吗？', 'Wǒ qù guò Chángchéng, chàbuduō dōu hěn měi, nǐ yào chángchang cāntīng de cài ma?', 'I have been to the Great Wall. Both are almost equally beautiful. Do you want to taste the restaurant food?', '만리장성에 가 봤어요. 둘 다 거의 비슷하게 아름다워요. 식당 음식 맛볼래요?'),
    ],
    q: g('Which place did B visit?', 'B는 어디에 가 봤나요?'),
    speaks: [speak(['餐厅在哪儿？', '厕所呢？'], 'Cāntīng zài nǎr? Cèsuǒ ne?', 'Where is the restaurant? And the toilet?', '식당은 어디예요? 화장실은요?')],
    notes: [{ h: g('Places in China', '중국의 장소'), items: [N('去过', 'have been to', '가 본 적 있다'), N('尝尝 (verb reduplication)', 'try (a bit)', '좀 맛보다')] }],
  },

  /* 8 · 场 超过 乘坐 成功 成为 诚实 */
  {
    week: 8,
    title: g('Matches, exceed and success', '경기, 넘다, 성공'),
    chapterTitle: '场',
    words: [
      W('场', 'chǎng', 'measure word for events', '번, 차례(행사·경기)', pos.mw), W('超过', 'chāoguò', 'exceed; surpass', '넘다, 추월하다', pos.verb),
      W('乘坐', 'chéngzuò', 'ride; take (transport)', '타다', pos.verb), W('成功', 'chénggōng', 'success', '성공하다', pos.verb),
      W('成为', 'chéngwéi', 'become', '~이 되다', pos.verb), W('诚实', 'chéngshí', 'honest', '정직하다', pos.adj),
    ],
    listen: [
      P('昨天有一场比赛。', 'Zuótiān yǒu yì chǎng bǐsài.', 'There was a match yesterday.', '어제 경기가 한 번 있었어요.'),
      P('他乘坐地铁去上班。', 'Tā chéngzuò dìtiě qù shàngbān.', 'He takes the subway to work.', '그는 지하철을 타고 출근해요.'),
    ],
    builds: [build('He wants to become an honest doctor.', '그는 정직한 의사가 되고 싶어 해요.', ['他', '想', '成为', '诚实', '的医生', '。'], ['场', '超过'])],
    fill: fill(['这次', null, '的比赛，我们', null, '了对方。'], ['场', '超过'], ['成功', '诚实']),
    bubble: P('昨天有一场比赛。', 'Zuótiān yǒu yì chǎng bǐsài.', 'There was a match yesterday.', '어제 경기가 한 번 있었어요.'),
    dialogue: [
      A('你们那场比赛成功了吗？', 'Nǐmen nà chǎng bǐsài chénggōng le ma?', 'Did your match succeed?', '그 경기는 성공했어요?'),
      B('成功了，我们超过了对方，我诚实地说，队友很努力。', 'Chénggōng le, wǒmen chāoguò le duìfāng, wǒ chéngshí de shuō, duìyǒu hěn nǔlì.', 'Yes, we beat the other team. Honestly, my teammates worked very hard.', '성공했어요. 상대 팀을 이겼고, 솔직히 팀원들이 정말 열심히 했어요.'),
    ],
    q: g('What did B do in the match?', 'B는 경기에서 무엇을 했나요?'),
    speaks: [speak(['昨天有一', '场比赛。'], 'Zuótiān yǒu yì chǎng bǐsài.', 'There was a match yesterday.', '어제 경기가 한 번 있었어요.')],
    notes: [{ h: g('Events and results', '행사와 결과'), items: [N('一场 + event', 'a match / show', '한 번의 경기·공연'), N('超过 + object', 'surpass', '~을 넘다')] }],
  },

  /* 9 · 吃惊 重新 抽烟 出差 出发 出生 */
  {
    week: 9,
    title: g('Surprise, restart and trips', '놀람, 다시, 출장'),
    chapterTitle: '吃惊',
    words: [
      W('吃惊', 'chījīng', 'be surprised', '놀라다', pos.adj), W('重新', 'chóngxīn', 'again; anew', '다시, 새로', pos.adv),
      W('抽烟', 'chōuyān', 'smoke (cigarettes)', '담배를 피우다', pos.verb), W('出差', 'chūchāi', 'go on a business trip', '출장 가다', pos.verb),
      W('出发', 'chūfā', 'set off; depart', '출발하다', pos.verb), W('出生', 'chūshēng', 'be born', '태어나다', pos.verb),
    ],
    listen: [
      P('我很吃惊，你怎么来了？', 'Wǒ hěn chījīng, nǐ zěnme lái le?', 'I am surprised, how did you come?', '놀랐어요, 어떻게 왔어요?'),
      P('我明天出发去北京出差。', 'Wǒ míngtiān chūfā qù Běijīng chūchāi.', 'I leave for a business trip to Beijing tomorrow.', '저는 내일 베이징으로 출장 가요.'),
    ],
    builds: [build('He was born in Seoul.', '그는 서울에서 태어났어요.', ['他', '在', '首尔', '出生', '。'], ['抽烟', '重新'])],
    fill: fill(['我们明天', null, '，请你', null, '写一遍。'], ['出发', '重新'], ['吃惊', '抽烟']),
    bubble: P('我很吃惊，你怎么来了？', 'Wǒ hěn chījīng, nǐ zěnme lái le?', 'I am surprised, how did you come?', '놀랐어요, 어떻게 왔어요?'),
    dialogue: [
      A('你要出差吗？什么时候出发？', 'Nǐ yào chūchāi ma? Shénme shíhou chūfā?', 'Are you going on a business trip? When are you leaving?', '출장 가요? 언제 출발해요?'),
      B('明天出发。我很吃惊，老板居然让我重新去。', 'Míngtiān chūfā. Wǒ hěn chījīng, lǎobǎn jūrán ràng wǒ chóngxīn qù.', 'Tomorrow. I was surprised that the boss actually asked me to go again.', '내일 출발해요. 사장님이 저를 다시 보내셔서 놀랐어요.'),
    ],
    q: g('When does B leave?', 'B는 언제 출발하나요?'),
    speaks: [speak(['我很吃惊，', '你怎么来了？'], 'Wǒ hěn chījīng, nǐ zěnme lái le?', 'I am surprised, how did you come?', '놀랐어요, 어떻게 왔어요?')],
    notes: [{ h: g('Trips and surprise', '출장과 놀람'), items: [N('出 + place', 'go out to …', '~로 나가다'), N('重新 + verb', 'do again', '다시 ~하다')] }],
  },

  /* 10 · 出现 厨房 传真 窗户 词语 从来 */
  {
    week: 10,
    title: g('Appear, kitchen and words', '나타나다, 부엌, 단어'),
    chapterTitle: '出现',
    words: [
      W('出现', 'chūxiàn', 'appear', '나타나다', pos.verb), W('厨房', 'chúfáng', 'kitchen', '부엌'),
      W('传真', 'chuánzhēn', 'fax', '팩스'), W('窗户', 'chuānghu', 'window', '창문'),
      W('词语', 'cíyǔ', 'word; term', '낱말, 어휘'), W('从来', 'cónglái', 'always; ever', '여태껏, 지금까지', pos.adv),
    ],
    listen: [
      P('厨房里出现了一只猫。', 'Chúfáng lǐ chūxiàn le yì zhī māo.', 'A cat appeared in the kitchen.', '부엌에 고양이 한 마리가 나타났어요.'),
      P('我从来没去过那里。', 'Wǒ cónglái méi qù guò nàlǐ.', 'I have never been there.', '저는 그곳에 한 번도 가 본 적이 없어요.'),
    ],
    builds: [build('Please open the window.', '창문을 열어 주세요.', ['请', '打开', '窗户', '。'], ['厨房', '传真'])],
    fill: fill(['我', null, '用传真，我还是', null, '厨房做饭。'], ['从来不', '在'], ['出现', '词语']),
    bubble: P('厨房里出现了一只猫。', 'Chúfáng lǐ chūxiàn le yì zhī māo.', 'A cat appeared in the kitchen.', '부엌에 고양이 한 마리가 나타났어요.'),
    dialogue: [
      A('你会用这个词语吗？', 'Nǐ huì yòng zhège cíyǔ ma?', 'Can you use this word?', '이 어휘 쓸 줄 알아요?'),
      B('从来没用过，但是我在厨房里看到过。', 'Cónglái méi yòng guò, dànshì wǒ zài chúfáng lǐ kàn dào guò.', 'I have never used it, but I have seen it in the kitchen.', '여태 써 본 적은 없어요. 하지만 부엌에서 본 적은 있어요.'),
    ],
    q: g('Where did B see the word?', 'B는 그 단어를 어디에서 봤나요?'),
    speaks: [speak(['厨房里出现了', '一只猫。'], 'Chúfáng lǐ chūxiàn le yì zhī māo.', 'A cat appeared in the kitchen.', '부엌에 고양이 한 마리가 나타났어요.')],
    notes: [{ h: g('Appear and never', '나타남과 부정'), items: [N('从来不 / 从来没', 'never (so far)', '여태 ~한 적 없다'), N('出现 + thing', 'something appears', '~이 나타나다')] }],
  },

  /* 11 · 粗心 存 错误 答案 打扮 打扰 */
  {
    week: 11,
    title: g('Careless, mistake and answer', '부주의함, 실수, 답'),
    chapterTitle: '粗心',
    words: [
      W('粗心', 'cūxīn', 'careless', '부주의하다', pos.adj), W('存', 'cún', 'save; deposit', '저장하다, 저금하다', pos.verb),
      W('错误', 'cuòwù', 'mistake; error', '실수, 오류'), W('答案', 'dá’àn', 'answer', '답'),
      W('打扮', 'dǎban', 'dress up', '꾸미다, 차려입다', pos.verb), W('打扰', 'dǎrǎo', 'disturb', '방해하다', pos.verb),
    ],
    listen: [
      P('我太粗心了，写了一个错误。', 'Wǒ tài cūxīn le, xiě le yí ge cuòwù.', 'I was too careless and made a mistake.', '제가 너무 부주의해서 실수를 했어요.'),
      P('对不起，打扰一下。', 'Duìbuqǐ, dǎrǎo yíxià.', 'Sorry to disturb you.', '실례합니다.'),
    ],
    builds: [build('Please write down the answer first.', '먼저 답을 적어 주세요.', ['请', '先', '写下', '答案', '。'], ['粗心', '存'])],
    fill: fill(['我', null, '了，没有检查', null, '。'], ['粗心', '错误'], ['存', '答案']),
    bubble: P('我太粗心了，写了一个错误。', 'Wǒ tài cūxīn le, xiě le yí ge cuòwù.', 'I was too careless and made a mistake.', '제가 너무 부주의해서 실수를 했어요.'),
    dialogue: [
      A('你的答案是对的吗？', 'Nǐ de dá’àn shì duì de ma?', 'Is your answer correct?', '답이 맞아요?'),
      B('不对，我粗心，把一个错误的数字存进去了。', 'Bú duì, wǒ cūxīn, bǎ yí ge cuòwù de shùzì cún jìn qù le.', "No, I was careless and saved a wrong number in it.", '아니요, 부주의해서 틀린 숫자를 저장했어요.'),
    ],
    q: g('What was B\'s mistake?', 'B의 실수는 무엇인가요?'),
    speaks: [speak(['对不起，', '打扰一下。'], 'Duìbuqǐ, dǎrǎo yíxià.', 'Sorry to disturb you.', '실례합니다.')],
    notes: [{ h: g('Mistakes', '실수'), items: [N('粗心', 'careless', '부주의하다'), N('打扰', 'disturb politely', '실례하다')] }],
  },

  /* 12 · 打印 打招呼 打折 打针 大概 大使馆 */
  {
    week: 12,
    title: g('Printing, greetings and embassy', '인쇄, 인사, 대사관'),
    chapterTitle: '打印',
    words: [
      W('打印', 'dǎyìn', 'print', '인쇄하다', pos.verb), W('打招呼', 'dǎ zhāohu', 'greet', '인사하다', pos.verb),
      W('打折', 'dǎzhé', 'give a discount', '할인하다', pos.verb), W('打针', 'dǎzhēn', 'get an injection', '주사를 맞다', pos.verb),
      W('大概', 'dàgài', 'probably; roughly', '대략, 아마', pos.adv), W('大使馆', 'dàshǐguǎn', 'embassy', '대사관'),
    ],
    listen: [
      P('请帮我打印这份材料。', 'Qǐng bāng wǒ dǎyìn zhè fèn cáiliào.', 'Please print this material for me.', '이 자료 좀 인쇄해 주세요.'),
      P('这件衣服打八折。', 'Zhè jiàn yīfu dǎ bā zhé.', 'This clothing is 20% off.', '이 옷은 20% 할인해요.'),
    ],
    builds: [build('The embassy is about ten minutes away.', '대사관은 대략 10분 거리예요.', ['大使馆', '大概', '十分钟', '的', '路程', '。'], ['打针', '打折'])],
    fill: fill(['我', null, '了护照，然后去', null, '打招呼。'], ['打印', '大使馆'], ['打折', '大概']),
    bubble: P('请帮我打印这份材料。', 'Qǐng bāng wǒ dǎyìn zhè fèn cáiliào.', 'Please print this material for me.', '이 자료 좀 인쇄해 주세요.'),
    dialogue: [
      A('你要去大使馆做什么？', 'Nǐ yào qù dàshǐguǎn zuò shénme?', 'What are you going to the embassy for?', '대사관에 뭐 하러 가요?'),
      B('我要打印材料，大概一个小时就好。', 'Wǒ yào dǎyìn cáiliào, dàgài yí ge xiǎoshí jiù hǎo.', 'I need to print materials. It should be done in about an hour.', '자료를 인쇄하러 가요. 대략 한 시간이면 될 거예요.'),
    ],
    q: g('How long will it take?', '얼마나 걸릴까요?'),
    speaks: [speak(['请帮我打印', '这份材料。'], 'Qǐng bāng wǒ dǎyìn zhè fèn cáiliào.', 'Please print this material for me.', '이 자료 좀 인쇄해 주세요.')],
    notes: [{ h: g('Verbs starting with 打', '打로 시작하는 동사'), items: [N('打 + 折 / 针 / 印', 'discount / injection / print', '할인 / 주사 / 인쇄'), N('大概', 'roughly', '대략')] }],
  },

  /* 13 · 大约 大夫 戴 当 当时 刀 */
  {
    week: 13,
    title: g('About, doctor and wear', '대략, 의사, 착용'),
    chapterTitle: '大约',
    words: [
      W('大约', 'dàyuē', 'approximately', '대략', pos.adv), W('大夫', 'dàifu', 'doctor', '의사'),
      W('戴', 'dài', 'wear (glasses, hat)', '쓰다, 끼다', pos.verb), W('当', 'dāng', 'serve as; at', '~이 되다, ~할 때', pos.verb),
      W('当时', 'dāngshí', 'at that time', '당시', pos.noun), W('刀', 'dāo', 'knife', '칼'),
    ],
    listen: [
      P('大约要等半个小时。', 'Dàyuē yào děng bàn ge xiǎoshí.', 'We need to wait about half an hour.', '대략 30분은 기다려야 해요.'),
      P('大夫让我多休息。', 'Dàifu ràng wǒ duō xiūxi.', 'The doctor told me to rest more.', '의사 선생님이 더 쉬라고 하셨어요.'),
    ],
    builds: [build('He wears glasses and holds a knife.', '그는 안경을 쓰고 칼을 들고 있어요.', ['他', '戴着', '眼镜', '，', '拿着', '刀', '。'], ['当时', '大约'])],
    fill: fill(['当', null, '我在医院，', null, '大夫给我看病。'], ['时', '那'], ['刀', '戴']),
    bubble: P('大约要等半个小时。', 'Dàyuē yào děng bàn ge xiǎoshí.', 'We need to wait about half an hour.', '대략 30분은 기다려야 해요.'),
    dialogue: [
      A('你当时怎么不去看大夫？', 'Nǐ dāngshí zěnme bú qù kàn dàifu?', 'Why didn’t you go to the doctor at that time?', '그때 왜 의사한테 안 갔어요?'),
      B('大约一个月前，我觉得没事。现在戴口罩去看。', 'Dàyuē yí ge yuè qián, wǒ juéde méi shì. Xiànzài dài kǒuzhào qù kàn.', "About a month ago I thought it was nothing. Now I'm going to see him wearing a mask.", '한 달쯤 전엔 괜찮다고 생각했어요. 지금은 마스크를 쓰고 가요.'),
    ],
    q: g('What is B wearing?', 'B는 무엇을 쓰고 있나요?'),
    speaks: [speak(['大夫让我', '多休息。'], 'Dàifu ràng wǒ duō xiūxi.', 'The doctor told me to rest more.', '의사 선생님이 더 쉬라고 하셨어요.')],
    notes: [{ h: g('Time and doctors', '시간과 의사'), items: [N('当时', 'at that time', '그때'), N('戴 + wearable', 'wear', '~을 쓰다/끼다')] }],
  },

  /* 14 · 导游 倒 到处 到底 道歉 得 */
  {
    week: 14,
    title: g('Guide, everywhere and apologise', '가이드, 곳곳, 사과'),
    chapterTitle: '导游',
    words: [
      W('导游', 'dǎoyóu', 'tour guide', '가이드'), W('倒', 'dào', 'pour; actually (contrast)', '따르다, 오히려', pos.verb),
      W('到处', 'dàochù', 'everywhere', '곳곳에', pos.adv), W('到底', 'dàodǐ', 'on earth; after all', '도대체, 결국', pos.adv),
      W('道歉', 'dàoqiàn', 'apologise', '사과하다', pos.verb), W('得', 'de', 'complement marker', '보어를 이끄는 조사', pos.adv),
    ],
    listen: [
      P('导游带我们到处参观。', 'Dǎoyóu dài wǒmen dàochù cānguān.', 'The guide took us to visit everywhere.', '가이드가 우리를 곳곳으로 데리고 다녔어요.'),
      P('你到底去不去？', 'Nǐ dàodǐ qù bu qù?', 'Are you going or not, after all?', '도대체 갈 거예요, 말 거예요?'),
    ],
    builds: [build('Please apologise to him.', '그에게 사과하세요.', ['请', '向他', '道歉', '。'], ['导游', '倒'])],
    fill: fill(['这个', null, '讲得很好，他带我们', null, '参观。'], ['导游', '到处'], ['道歉', '到底']),
    bubble: P('导游带我们到处参观。', 'Dǎoyóu dài wǒmen dàochù cānguān.', 'The guide took us to visit everywhere.', '가이드가 우리를 곳곳으로 데리고 다녔어요.'),
    dialogue: [
      A('导游为什么生气？到底发生了什么？', 'Dǎoyóu wèishénme shēngqì? Dàodǐ fāshēng le shénme?', 'Why is the guide angry? What on earth happened?', '가이드가 왜 화가 났어요? 도대체 무슨 일이에요?'),
      B('我把水倒在地上，他说我应该道歉。', 'Wǒ bǎ shuǐ dào zài dìshang, tā shuō wǒ yīnggāi dàoqiàn.', 'I spilled the water on the floor, and he said I should apologise.', '물을 바닥에 쏟았어요. 사과해야 한다고 하셨어요.'),
    ],
    q: g('What did B do wrong?', 'B가 잘못한 것은 무엇인가요?'),
    speaks: [speak(['导游带我们', '到处参观。'], 'Dǎoyóu dài wǒmen dàochù cānguān.', 'The guide took us to visit everywhere.', '가이드가 우리를 곳곳으로 데리고 다녔어요.')],
    notes: [{ h: g('Guide words', '가이드 관련 표현'), items: [N('到底', 'on earth (in questions)', '도대체'), N('道歉', 'apologise', '사과하다')] }],
  },

  /* 15 · 得意 登机牌 等 低 底 地点 */
  {
    week: 15,
    title: g('Proud, boarding pass and place', '득의양양, 탑승권, 장소'),
    chapterTitle: '得意',
    words: [
      W('得意', 'déyì', 'proud; pleased with oneself', '득의양양하다', pos.adj), W('登机牌', 'dēngjīpái', 'boarding pass', '탑승권'),
      W('等', 'děng', 'wait', '기다리다', pos.verb), W('低', 'dī', 'low', '낮다', pos.adj),
      W('底', 'dǐ', 'bottom', '밑, 바닥', pos.noun), W('地点', 'dìdiǎn', 'place; location', '장소'),
    ],
    listen: [
      P('他很得意，因为考了第一名。', 'Tā hěn déyì, yīnwèi kǎo le dì yī míng.', 'He is very proud because he came first.', '그는 1등을 해서 아주 으쓱해요.'),
      P('请出示你的登机牌。', 'Qǐng chūshì nǐ de dēngjīpái.', 'Please show your boarding pass.', '탑승권을 보여 주세요.'),
    ],
    builds: [build('Please wait at the bottom of the stairs.', '계단 아래에서 기다려 주세요.', ['请', '在楼梯', '底下', '等', '。'], ['低', '地点'])],
    fill: fill(['请在这个', null, '集合，不要走远，我们在这里', null, '。'], ['地点', '等'], ['低', '登机牌']),
    bubble: P('他很得意，因为考了第一名。', 'Tā hěn déyì, yīnwèi kǎo le dì yī míng.', 'He is very proud because he came first.', '그는 1등을 해서 아주 으쓱해요.'),
    dialogue: [
      A('你的登机牌在哪儿？', 'Nǐ de dēngjīpái zài nǎr?', 'Where is your boarding pass?', '탑승권 어디 있어요?'),
      B('在包的底下。我很得意，这次没有忘记。', 'Zài bāo de dǐxia. Wǒ hěn déyì, zhècì méiyǒu wàngjì.', "It's at the bottom of my bag. I'm proud I didn't forget it this time.", '가방 밑에 있어요. 이번엔 잊지 않아서 뿌듯해요.'),
    ],
    q: g('Where is the boarding pass?', '탑승권은 어디에 있나요?'),
    speaks: [speak(['请出示你的', '登机牌。'], 'Qǐng chūshì nǐ de dēngjīpái.', 'Please show your boarding pass.', '탑승권을 보여 주세요.')],
    notes: [{ h: g('Places and feelings', '장소와 감정'), items: [N('在…底下', 'under / at the bottom of', '~의 아래에'), N('得意', 'proud', '득의양양하다')] }],
  },

  /* 16 · 地球 地址 掉 调查 丢 动作 */
  {
    week: 16,
    title: g('Earth, address and survey', '지구, 주소, 조사'),
    chapterTitle: '地球',
    words: [
      W('地球', 'dìqiú', 'earth', '지구'), W('地址', 'dìzhǐ', 'address', '주소'),
      W('掉', 'diào', 'fall; drop; lose', '떨어지다, 잃다', pos.verb), W('调查', 'diàochá', 'investigate; survey', '조사하다', pos.verb),
      W('丢', 'diū', 'lose; throw away', '잃어버리다', pos.verb), W('动作', 'dòngzuò', 'action; movement', '동작'),
    ],
    listen: [
      P('地球是我们的家。', 'Dìqiú shì wǒmen de jiā.', 'The earth is our home.', '지구는 우리의 집이에요.'),
      P('我的钱包丢了。', 'Wǒ de qiánbāo diū le.', 'I lost my wallet.', '지갑을 잃어버렸어요.'),
    ],
    builds: [build('Please write your address here.', '여기에 주소를 써 주세요.', ['请', '在这里', '写', '你的', '地址', '。'], ['丢', '调查'])],
    fill: fill(['我们正在', null, '学生的', null, '。'], ['调查', '地址'], ['丢', '动作']),
    bubble: P('地球是我们的家。', 'Dìqiú shì wǒmen de jiā.', 'The earth is our home.', '지구는 우리의 집이에요.'),
    dialogue: [
      A('你的钥匙掉了吗？', 'Nǐ de yàoshi diào le ma?', 'Did your key fall off?', '열쇠 떨어뜨렸어요?'),
      B('是的，我好像丢在了地铁上。', 'Shì de, wǒ hǎoxiàng diū zài le dìtiě shàng.', 'Yes, I think I left it on the subway.', '네, 지하철에 두고 내린 것 같아요.'),
    ],
    q: g('Where did B lose the key?', 'B는 열쇠를 어디에서 잃어버렸나요?'),
    speaks: [speak(['我的钱包', '丢了。'], 'Wǒ de qiánbāo diū le.', 'I lost my wallet.', '지갑을 잃어버렸어요.')],
    notes: [{ h: g('Losing and checking', '잃어버림과 조사'), items: [N('掉 vs 丢', 'fall off vs lose', '떨어지다 / 잃어버리다'), N('调查 + subject', 'investigate', '~을 조사하다')] }],
  },

  /* 17 · 堵车 肚子 短信 对话 对面 对于 */
  {
    week: 17,
    title: g('Traffic, stomach and messages', '교통 체증, 배, 문자'),
    chapterTitle: '堵车',
    words: [
      W('堵车', 'dǔchē', 'traffic jam', '차가 막히다', pos.verb), W('肚子', 'dùzi', 'belly; stomach', '배(복부)'),
      W('短信', 'duǎnxìn', 'text message', '문자 메시지'), W('对话', 'duìhuà', 'dialogue', '대화'),
      W('对面', 'duìmiàn', 'opposite side', '맞은편'), W('对于', 'duìyú', 'concerning; as for', '~에 대하여', pos.prep),
    ],
    listen: [
      P('今天堵车，我迟到了。', 'Jīntiān dǔchē, wǒ chídào le.', 'There was a traffic jam today, so I was late.', '오늘 차가 막혀서 늦었어요.'),
      P('我的肚子很饿。', 'Wǒ de dùzi hěn è.', 'I am very hungry.', '배가 많이 고파요.'),
    ],
    builds: [build('The bank is on the opposite side of the street.', '은행은 길 맞은편에 있어요.', ['银行', '在', '马路', '对面', '。'], ['短信', '堵车'])],
    fill: fill(['我', null, '发了一条', null, '给你。'], ['对于', '短信'], ['对面', '堵车']),
    bubble: P('今天堵车，我迟到了。', 'Jīntiān dǔchē, wǒ chídào le.', 'There was a traffic jam today, so I was late.', '오늘 차가 막혀서 늦었어요.'),
    dialogue: [
      A('你怎么现在才来？', 'Nǐ zěnme xiànzài cái lái?', 'Why have you only come now?', '왜 이제 왔어요?'),
      B('堵车了，我肚子也饿了。我给你发了短信，你看到了吗？', 'Dǔchē le, wǒ dùzi yě è le. Wǒ gěi nǐ fā le duǎnxìn, nǐ kàn dào le ma?', 'There was a jam, and I was hungry too. I sent you a text, did you see it?', '차가 막혔고 배도 고팠어요. 문자 보냈는데 봤어요?'),
    ],
    q: g('Why was B late?', 'B는 왜 늦었나요?'),
    speaks: [speak(['今天堵车，', '我迟到了。'], 'Jīntiān dǔchē, wǒ chídào le.', 'There was a traffic jam today, so I was late.', '오늘 차가 막혀서 늦었어요.')],
    notes: [{ h: g('Traffic and messages', '교통과 메시지'), items: [N('对于', 'concerning', '~에 대해서'), N('对面 / 对话', 'opposite / dialogue', '맞은편 / 대화')] }],
  },

  /* 18 · 儿童 而 发生 发展 法律 翻译 */
  {
    week: 18,
    title: g('Children, happen and translate', '아이, 발생하다, 번역'),
    chapterTitle: '儿童',
    words: [
      W('儿童', 'értóng', 'child', '아동'), W('而', 'ér', 'and; but (written)', '그리고, 그러나', pos.conj),
      W('发生', 'fāshēng', 'happen; occur', '발생하다', pos.verb), W('发展', 'fāzhǎn', 'develop', '발전하다', pos.verb),
      W('法律', 'fǎlǜ', 'law', '법률'), W('翻译', 'fānyì', 'translate', '번역하다', pos.verb),
    ],
    listen: [
      P('儿童应该多运动。', 'Értóng yīnggāi duō yùndòng.', 'Children should exercise more.', '아이들은 운동을 많이 해야 해요.'),
      P('这件事发生在昨天。', 'Zhè jiàn shì fāshēng zài zuótiān.', 'This happened yesterday.', '이 일은 어제 일어났어요.'),
    ],
    builds: [build('He wants to translate this law.', '그는 이 법률을 번역하고 싶어 해요.', ['他', '想', '翻译', '这个', '法律', '。'], ['儿童', '发展'])],
    fill: fill(['经济在', null, '，我们需要懂', null, '的人。'], ['发展', '法律'], ['儿童', '翻译']),
    bubble: P('儿童应该多运动。', 'Értóng yīnggāi duō yùndòng.', 'Children should exercise more.', '아이들은 운동을 많이 해야 해요.'),
    dialogue: [
      A('昨天发生了什么事？', 'Zuótiān fāshēng le shénme shì?', 'What happened yesterday?', '어제 무슨 일이 있었어요?'),
      B('一个儿童在马路上跑，这件事很危险，法律也有规定。', 'Yí ge értóng zài mǎlù shàng pǎo, zhè jiàn shì hěn wēixiǎn, fǎlǜ yě yǒu guīdìng.', 'A child ran onto the road. That is very dangerous, and the law has rules about it.', '아이가 도로에서 뛰었어요. 아주 위험하고 법에도 규정이 있어요.'),
    ],
    q: g('What happened?', '무슨 일이 있었나요?'),
    speaks: [speak(['儿童应该', '多运动。'], 'Értóng yīnggāi duō yùndòng.', 'Children should exercise more.', '아이들은 운동을 많이 해야 해요.')],
    notes: [{ h: g('Events and rules', '사건과 규칙'), items: [N('发生 / 发展', 'happen / develop', '발생하다 / 발전하다'), N('法律', 'law', '법률')] }],
  },

  /* 19 · 烦恼 反对 方法 方面 方向 房东 */
  {
    week: 19,
    title: g('Worries, methods and landlord', '걱정, 방법, 집주인'),
    chapterTitle: '烦恼',
    words: [
      W('烦恼', 'fánnǎo', 'worry; annoyance', '걱정, 고민', pos.noun), W('反对', 'fǎnduì', 'oppose', '반대하다', pos.verb),
      W('方法', 'fāngfǎ', 'method', '방법'), W('方面', 'fāngmiàn', 'aspect; respect', '측면, 분야'),
      W('方向', 'fāngxiàng', 'direction', '방향'), W('房东', 'fángdōng', 'landlord', '집주인'),
    ],
    listen: [
      P('我有一个烦恼。', 'Wǒ yǒu yí ge fánnǎo.', 'I have a worry.', '고민이 하나 있어요.'),
      P('这个方法很好。', 'Zhège fāngfǎ hěn hǎo.', 'This method is very good.', '이 방법 아주 좋아요.'),
    ],
    builds: [build('The landlord opposed the direction of the plan.', '집주인은 그 계획의 방향에 반대했어요.', ['房东', '反对', '这个计划', '的方向', '。'], ['烦恼', '方法'])],
    fill: fill(['你的', null, '在哪个', null, '？'], ['烦恼', '方面'], ['方向', '房东']),
    bubble: P('我有一个烦恼。', 'Wǒ yǒu yí ge fánnǎo.', 'I have a worry.', '고민이 하나 있어요.'),
    dialogue: [
      A('你有什么烦恼？', 'Nǐ yǒu shénme fánnǎo?', 'What is bothering you?', '무슨 고민 있어요?'),
      B('房东反对我养猫，我不知道用什么方法说服他。', 'Fángdōng fǎnduì wǒ yǎng māo, wǒ bù zhīdào yòng shénme fāngfǎ shuōfú tā.', "My landlord objects to my keeping a cat, and I don't know what method to use to persuade him.", '집주인이 고양이 키우는 걸 반대해요. 어떻게 설득해야 할지 모르겠어요.'),
    ],
    q: g('What is B worried about?', 'B는 무엇을 걱정하나요?'),
    speaks: [speak(['我有一个', '烦恼。'], 'Wǒ yǒu yí ge fánnǎo.', 'I have a worry.', '고민이 하나 있어요.')],
    notes: [{ h: g('Problems and solutions', '문제와 해결'), items: [N('方法 + verb', 'a way to do', '~하는 방법'), N('方面', 'aspect', '측면')] }],
  },

  /* 20 · 放弃 放暑假 放松 份 丰富 否则 */
  {
    week: 20,
    title: g('Give up, rest and rich', '포기, 방학, 풍부함'),
    chapterTitle: '放弃',
    words: [
      W('放弃', 'fàngqì', 'give up', '포기하다', pos.verb), W('放暑假', 'fàng shǔjià', 'have summer holiday', '여름방학하다', pos.verb),
      W('放松', 'fàngsōng', 'relax', '긴장을 풀다', pos.verb), W('份', 'fèn', 'measure word for documents, meals', '인분, 부(서류)', pos.mw),
      W('丰富', 'fēngfù', 'rich; abundant', '풍부하다', pos.adj), W('否则', 'fǒuzé', 'otherwise', '그렇지 않으면', pos.conj),
    ],
    listen: [
      P('不要轻易放弃。', 'Búyào qīngyì fàngqì.', "Don't give up easily.", '쉽게 포기하지 마세요.'),
      P('我们放暑假了，可以放松一下。', 'Wǒmen fàng shǔjià le, kěyǐ fàngsōng yíxià.', 'We have summer holidays, so we can relax a bit.', '여름방학이라 좀 쉴 수 있어요.'),
    ],
    builds: [build('Please eat, otherwise it will get cold.', '드세요, 그렇지 않으면 식어요.', ['请', '吃', '，', '否则', '会凉', '。'], ['份', '丰富'])],
    fill: fill(['我要', null, '一份饭，内容很', null, '。'], ['份', '丰富'], ['放弃', '否则']),
    bubble: P('不要轻易放弃。', 'Búyào qīngyì fàngqì.', "Don't give up easily.", '쉽게 포기하지 마세요.'),
    dialogue: [
      A('你打算放暑假做什么？', 'Nǐ dǎsuan fàng shǔjià zuò shénme?', 'What do you plan to do in the summer holiday?', '여름방학에 뭐 할 계획이에요?'),
      B('我想放松一下，学习一份新的菜谱，否则我会放弃。', 'Wǒ xiǎng fàngsōng yíxià, xuéxí yí fèn xīn de càipǔ, fǒuzé wǒ huì fàngqì.', 'I want to relax, learn a new recipe, or else I would give up.', '좀 쉬면서 새 요리법을 배우고 싶어요. 그렇지 않으면 포기할지도 몰라요.'),
    ],
    q: g('What will B learn?', 'B는 무엇을 배울 건가요?'),
    speaks: [speak(['不要轻易', '放弃。'], 'Búyào qīngyì fàngqì.', "Don't give up easily.", '쉽게 포기하지 마세요.')],
    notes: [{ h: g('Breaks and choices', '휴식과 선택'), items: [N('否则', 'otherwise', '그렇지 않으면'), N('一份 + food / document', 'one portion / copy', '한 인분 / 한 부')] }],
  },

  /* 21 · 符合 付款 复印 复杂 富 父亲 */
  {
    week: 21,
    title: g('Match, pay and copy', '부합, 결제, 복사'),
    chapterTitle: '符合',
    words: [
      W('符合', 'fúhé', 'conform to; match', '부합하다', pos.verb), W('付款', 'fùkuǎn', 'pay', '지불하다', pos.verb),
      W('复印', 'fùyìn', 'photocopy', '복사하다', pos.verb), W('复杂', 'fùzá', 'complicated', '복잡하다', pos.adj),
      W('富', 'fù', 'rich', '부유하다', pos.adj), W('父亲', 'fùqīn', 'father', '아버지'),
    ],
    listen: [
      P('这个要求符合规定。', 'Zhège yāoqiú fúhé guīdìng.', 'This request complies with the rules.', '이 요구는 규정에 맞아요.'),
      P('请在这里付款。', 'Qǐng zài zhèlǐ fùkuǎn.', 'Please pay here.', '여기서 결제해 주세요.'),
    ],
    builds: [build('My father is rich, but his work is complicated.', '아버지는 부자지만 일이 복잡해요.', ['我父亲', '很富', '，', '但是', '工作', '很复杂', '。'], ['付款', '复印'])],
    fill: fill(['请', null, '这份文件，然后去收银台', null, '。'], ['复印', '付款'], ['富', '父亲']),
    bubble: P('这个要求符合规定。', 'Zhège yāoqiú fúhé guīdìng.', 'This request complies with the rules.', '이 요구는 규정에 맞아요.'),
    dialogue: [
      A('复印这份文件要多少钱？', 'Fùyìn zhè fèn wénjiàn yào duōshao qián?', 'How much does it cost to photocopy this document?', '이 서류 복사하면 얼마예요?'),
      B('很便宜，但是付款方式有点复杂。', 'Hěn piányi, dànshì fùkuǎn fāngshì yǒudiǎn fùzá.', 'It is cheap, but the payment method is a bit complicated.', '싸요. 다만 결제 방식이 조금 복잡해요.'),
    ],
    q: g('Is the payment simple?', '결제가 간단한가요?'),
    speaks: [speak(['这个要求', '符合规定。'], 'Zhège yāoqiú fúhé guīdìng.', 'This request complies with the rules.', '이 요구는 규정에 맞아요.')],
    notes: [{ h: g('Paperwork', '서류 작업'), items: [N('复印 / 付款', 'photocopy / pay', '복사 / 결제'), N('符合 + standard', 'match a standard', '기준에 맞다')] }],
  },

  /* 22 · 负责 改变 干杯 感动 感觉 感情 */
  {
    week: 22,
    title: g('Responsibility, change and feelings', '책임, 변화, 감정'),
    chapterTitle: '负责',
    words: [
      W('负责', 'fùzé', 'be responsible for', '책임지다', pos.verb), W('改变', 'gǎibiàn', 'change', '바꾸다', pos.verb),
      W('干杯', 'gānbēi', 'cheers', '건배하다', pos.verb), W('感动', 'gǎndòng', 'moved; touched', '감동하다', pos.verb),
      W('感觉', 'gǎnjué', 'feel; sense', '느끼다, 느낌', pos.verb), W('感情', 'gǎnqíng', 'feeling; emotion', '감정, 정'),
    ],
    listen: [
      P('我负责这个项目。', 'Wǒ fùzé zhège xiàngmù.', 'I am responsible for this project.', '제가 이 프로젝트를 맡고 있어요.'),
      P('我感觉很感动。', 'Wǒ gǎnjué hěn gǎndòng.', 'I feel very moved.', '정말 감동받았어요.'),
    ],
    builds: [build('Let’s make a toast to our friendship.', '우리의 우정을 위해 건배해요.', ['为', '我们的', '友谊', '干杯', '。'], ['感情', '改变'])],
    fill: fill(['他', null, '这次活动，大家都很', null, '。'], ['负责', '感动'], ['改变', '干杯']),
    bubble: P('我负责这个项目。', 'Wǒ fùzé zhège xiàngmù.', 'I am responsible for this project.', '제가 이 프로젝트를 맡고 있어요.'),
    dialogue: [
      A('谁负责这次聚会？', 'Shéi fùzé zhè cì jùhuì?', 'Who is in charge of this party?', '이번 모임은 누가 맡았어요?'),
      B('我负责。大家干杯时，我感觉很感动，感情也更好了。', 'Wǒ fùzé. Dàjiā gānbēi shí, wǒ gǎnjué hěn gǎndòng, gǎnqíng yě gèng hǎo le.', 'I am. When everyone toasted, I felt very moved, and our feelings got even better.', '제가 맡았어요. 다들 건배할 때 정말 감동받았고, 우리 사이도 더 좋아졌어요.'),
    ],
    q: g('Who is responsible for the party?', '누가 파티를 맡았나요?'),
    speaks: [speak(['我感觉很', '感动。'], 'Wǒ gǎnjué hěn gǎndòng.', 'I feel very moved.', '정말 감동받았어요.')],
    notes: [{ h: g('Feelings and duty', '감정과 책임'), items: [N('负责', 'be in charge', '책임지다'), N('感觉 + adj', 'feel …', '~하게 느끼다')] }],
  },

  /* 23 · 感谢 敢 赶 干 刚 高速公路 */
  {
    week: 23,
    title: g('Thanks, dare and hurry', '감사, 감히, 서두르다'),
    chapterTitle: '感谢',
    words: [
      W('感谢', 'gǎnxiè', 'thank', '감사하다', pos.verb), W('敢', 'gǎn', 'dare', '감히 ~하다', pos.verb),
      W('赶', 'gǎn', 'hurry; catch up', '서두르다, 쫓아가다', pos.verb), W('干', 'gàn', 'do; work', '하다, 일하다', pos.verb),
      W('刚', 'gāng', 'just; only just', '막, 방금', pos.adv), W('高速公路', 'gāosù gōnglù', 'highway', '고속도로'),
    ],
    listen: [
      P('非常感谢你的帮助。', 'Fēicháng gǎnxiè nǐ de bāngzhù.', 'Thank you very much for your help.', '도와주셔서 정말 감사합니다.'),
      P('我刚到家。', 'Wǒ gāng dào jiā.', 'I just got home.', '막 집에 도착했어요.'),
    ],
    builds: [build('I dare not go on the highway alone.', '저는 혼자 고속도로에 가 볼 용기가 없어요.', ['我', '不敢', '一个人', '上', '高速公路', '。'], ['赶', '刚'])],
    fill: fill(['我', null, '去车站，', null, '上了车。'], ['赶', '刚'], ['敢', '干']),
    bubble: P('非常感谢你的帮助。', 'Fēicháng gǎnxiè nǐ de bāngzhù.', 'Thank you very much for your help.', '도와주셔서 정말 감사합니다.'),
    dialogue: [
      A('你怎么这么急？', 'Nǐ zěnme zhème jí?', 'Why are you in such a hurry?', '왜 이렇게 급해요?'),
      B('我要赶火车，刚才在高速公路上堵车了。谢谢你的提醒！', 'Wǒ yào gǎn huǒchē, gāngcái zài gāosù gōnglù shàng dǔchē le. Xièxie nǐ de tíxǐng!', 'I have to catch the train. We were stuck on the highway just now. Thanks for the reminder!', '기차를 타야 해요. 방금 고속도로에서 차가 막혔어요. 알려 줘서 고마워요!'),
    ],
    q: g('Why is B hurrying?', 'B는 왜 서두르나요?'),
    speaks: [speak(['非常感谢你的', '帮助。'], 'Fēicháng gǎnxiè nǐ de bāngzhù.', 'Thank you very much for your help.', '도와주셔서 정말 감사합니다.')],
    notes: [{ h: g('Thanks and speed', '감사와 속도'), items: [N('刚 + past', 'just did', '막 ~했다'), N('赶 + transport', 'catch', '(차 등을) 잡으러 서두르다')] }],
  },

  /* 24 · 胳膊 各 公里 功夫 工资 共同 */
  {
    week: 24,
    title: g('Arms, distance and salary', '팔, 거리, 월급'),
    chapterTitle: '胳膊',
    words: [
      W('胳膊', 'gēbo', 'arm', '팔'), W('各', 'gè', 'each; every', '각각', pos.pron),
      W('公里', 'gōnglǐ', 'kilometre', '킬로미터', pos.mw), W('功夫', 'gōngfu', 'skill; kung fu', '솜씨, 쿵푸'),
      W('工资', 'gōngzī', 'salary', '월급'), W('共同', 'gòngtóng', 'common; together', '공동의', pos.adj),
    ],
    listen: [
      P('我的胳膊疼。', 'Wǒ de gēbo téng.', 'My arm hurts.', '팔이 아파요.'),
      P('这里离市中心十公里。', 'Zhèlǐ lí shì zhōngxīn shí gōnglǐ.', 'It is ten kilometres from the city centre.', '여기서 시내까지 10킬로미터예요.'),
    ],
    builds: [build('We have a common goal.', '우리에게는 공동의 목표가 있어요.', ['我们', '有', '一个', '共同', '的目标', '。'], ['工资', '功夫'])],
    fill: fill(['各', null, '的工资不同，大家的目标是', null, '。'], ['位', '共同'], ['公里', '胳膊']),
    bubble: P('我的胳膊疼。', 'Wǒ de gēbo téng.', 'My arm hurts.', '팔이 아파요.'),
    dialogue: [
      A('你的胳膊怎么了？', 'Nǐ de gēbo zěnme le?', 'What happened to your arm?', '팔 왜 그래요?'),
      B('我练功夫时摔了一下。我每天要跑两公里，工资也要靠它。', 'Wǒ liàn gōngfu shí shuāi le yíxià. Wǒ měitiān yào pǎo liǎng gōnglǐ, gōngzī yě yào kào tā.', 'I fell while practising martial arts. I run two kilometres every day, and my salary depends on it too.', '무술 연습하다가 넘어졌어요. 매일 2킬로미터를 뛰어야 하고, 월급도 그걸로 받아요.'),
    ],
    q: g('What happened to B?', 'B에게 무슨 일이 있었나요?'),
    speaks: [speak(['我的胳膊', '疼。'], 'Wǒ de gēbo téng.', 'My arm hurts.', '팔이 아파요.')],
    notes: [{ h: g('Body, distance, money', '신체, 거리, 돈'), items: [N('公里', 'kilometre', '킬로미터'), N('共同 + noun', 'shared', '공동의 ~')] }],
  },

  /* 25 · 够 购物 估计 鼓励 故意 顾客 */
  {
    week: 25,
    title: g('Enough, shopping and guess', '충분함, 쇼핑, 추측'),
    chapterTitle: '够',
    words: [
      W('够', 'gòu', 'enough', '충분하다', pos.adj), W('购物', 'gòuwù', 'shopping', '쇼핑하다', pos.verb),
      W('估计', 'gūjì', 'estimate; guess', '추측하다', pos.verb), W('鼓励', 'gǔlì', 'encourage', '격려하다', pos.verb),
      W('故意', 'gùyì', 'deliberately', '고의로', pos.adv), W('顾客', 'gùkè', 'customer', '손님'),
    ],
    listen: [
      P('钱够不够？', 'Qián gòu bu gòu?', 'Is there enough money?', '돈 충분해요?'),
      P('我估计他明天会来。', 'Wǒ gūjì tā míngtiān huì lái.', 'I estimate he will come tomorrow.', '그는 내일 올 것 같아요.'),
    ],
    builds: [build('The customer deliberately came late.', '손님이 일부러 늦게 왔어요.', ['顾客', '故意', '来晚了', '。'], ['购物', '够'])],
    fill: fill(['我想去', null, '，你', null, '我一下。'], ['购物', '鼓励'], ['估计', '故意']),
    bubble: P('钱够不够？', 'Qián gòu bu gòu?', 'Is there enough money?', '돈 충분해요?'),
    dialogue: [
      A('你觉得钱够买这些吗？', 'Nǐ juéde qián gòu mǎi zhèxiē ma?', 'Do you think there is enough money to buy these?', '이걸 살 돈은 충분한 것 같아요?'),
      B('我估计不够。你别故意买这么多，但是我鼓励你多买一点。', 'Wǒ gūjì bú gòu. Nǐ bié gùyì mǎi zhème duō, dànshì wǒ gǔlì nǐ duō mǎi yìdiǎn.', "I estimate it's not enough. Don't buy so much on purpose, but I encourage you to buy a bit more.", '부족할 것 같아요. 일부러 이렇게 많이 사지 마세요. 그래도 조금 더 사는 건 응원할게요.'),
    ],
    q: g('Is the money enough?', '돈은 충분한가요?'),
    speaks: [speak(['钱够不够？'], 'Qián gòu bu gòu?', 'Is there enough money?', '돈 충분해요?')],
    notes: [{ h: g('Enough and shopping', '충분함과 쇼핑'), items: [N('够 / 够不够', 'enough / is it enough', '충분하다 / 충분한가'), N('故意', 'on purpose', '고의로')] }],
  },

  /* 26 · 挂 关键 观众 管理 光 广播 */
  {
    week: 26,
    title: g('Hang up, key and audience', '걸다, 핵심, 관객'),
    chapterTitle: '挂',
    words: [
      W('挂', 'guà', 'hang; put up', '걸다', pos.verb), W('关键', 'guānjiàn', 'key; crucial', '핵심, 관건', pos.adj),
      W('观众', 'guānzhòng', 'audience', '관객'), W('管理', 'guǎnlǐ', 'manage', '관리하다', pos.verb),
      W('光', 'guāng', 'light; only', '빛, 그저', pos.noun), W('广播', 'guǎngbō', 'broadcast', '방송'),
    ],
    listen: [
      P('请把衣服挂起来。', 'Qǐng bǎ yīfu guà qǐlái.', 'Please hang up the clothes.', '옷을 걸어 주세요.'),
      P('观众很多。', 'Guānzhòng hěn duō.', 'There is a big audience.', '관객이 많아요.'),
    ],
    builds: [build('The key to success is good management.', '성공의 핵심은 좋은 관리예요.', ['成功', '的关键', '是', '好的管理', '。'], ['光', '广播'])],
    fill: fill(['请听', null, '的通知，我们会', null, '这件事。'], ['广播', '管理'], ['挂', '观众']),
    bubble: P('请把衣服挂起来。', 'Qǐng bǎ yīfu guà qǐlái.', 'Please hang up the clothes.', '옷을 걸어 주세요.'),
    dialogue: [
      A('演出的关键是什么？', 'Yǎnchū de guānjiàn shì shénme?', 'What is the key to the performance?', '공연의 핵심은 뭐예요?'),
      B('是观众。他们的反应很关键，我们要管理好时间。', 'Shì guānzhòng. Tāmen de fǎnyìng hěn guānjiàn, wǒmen yào guǎnlǐ hǎo shíjiān.', 'The audience. Their reaction is crucial, so we have to manage the time well.', '관객이에요. 관객의 반응이 중요해서 시간 관리를 잘해야 해요.'),
    ],
    q: g('What is crucial for the performance?', '공연에서 중요한 것은 무엇인가요?'),
    speaks: [speak(['请把衣服', '挂起来。'], 'Qǐng bǎ yīfu guà qǐlái.', 'Please hang up the clothes.', '옷을 걸어 주세요.')],
    notes: [{ h: g('Key and manage', '핵심과 관리'), items: [N('关键', 'key', '핵심'), N('管理', 'manage', '관리하다')] }],
  },

  /* 27 · 广告 逛 规定 国籍 国际 果汁 */
  {
    week: 27,
    title: g('Ads, browse and rules', '광고, 구경, 규정'),
    chapterTitle: '广告',
    words: [
      W('广告', 'guǎnggào', 'advertisement', '광고'), W('逛', 'guàng', 'stroll; window-shop', '구경하다', pos.verb),
      W('规定', 'guīdìng', 'rule; regulation', '규정'), W('国籍', 'guójí', 'nationality', '국적'),
      W('国际', 'guójì', 'international', '국제', pos.adj), W('果汁', 'guǒzhī', 'juice', '주스'),
    ],
    listen: [
      P('这个广告很有意思。', 'Zhège guǎnggào hěn yǒu yìsi.', 'This advertisement is very interesting.', '이 광고 아주 재미있어요.'),
      P('我们去商场逛逛。', 'Wǒmen qù shāngchǎng guàngguang.', "Let's go browse the shopping mall.", '쇼핑몰에 구경 가요.'),
    ],
    builds: [build('The rules say you must show your nationality.', '규정에는 국적을 보여 줘야 한다고 되어 있어요.', ['规定', '要', '出示', '国籍', '。'], ['果汁', '国际'])],
    fill: fill(['这是', null, '的规定，我们要遵守', null, '标准。'], ['国际', '国际'], ['果汁', '广告']),
    bubble: P('这个广告很有意思。', 'Zhège guǎnggào hěn yǒu yìsi.', 'This advertisement is very interesting.', '이 광고 아주 재미있어요.'),
    dialogue: [
      A('你下午去哪儿？', 'Nǐ xiàwǔ qù nǎr?', 'Where are you going this afternoon?', '오후에 어디 가요?'),
      B('我去逛国际市场，看看广告上的果汁。', 'Wǒ qù guàng guójì shìchǎng, kànkan guǎnggào shàng de guǒzhī.', 'I am going to browse the international market and look at the juices from the ads.', '국제 시장에 구경 가서 광고에 나온 주스를 보려고요.'),
    ],
    q: g('Where is B going?', 'B는 어디에 가나요?'),
    speaks: [speak(['这个广告很', '有意思。'], 'Zhège guǎnggào hěn yǒu yìsi.', 'This advertisement is very interesting.', '이 광고 아주 재미있어요.')],
    notes: [{ h: g('Shopping and rules', '쇼핑과 규정'), items: [N('逛', 'browse', '구경하다'), N('国籍 / 国际', 'nationality / international', '국적 / 국제')] }],
  },

  /* 28 · 过程 海洋 害羞 寒假 汗 航班 */
  {
    week: 28,
    title: g('Process, ocean and holiday', '과정, 바다, 겨울방학'),
    chapterTitle: '过程',
    words: [
      W('过程', 'guòchéng', 'process', '과정'), W('海洋', 'hǎiyáng', 'ocean', '바다'),
      W('害羞', 'hàixiū', 'shy', '수줍다', pos.adj), W('寒假', 'hánjià', 'winter holiday', '겨울방학'),
      W('汗', 'hàn', 'sweat', '땀'), W('航班', 'hángbān', 'flight', '항공편'),
    ],
    listen: [
      P('学习的过程很重要。', 'Xuéxí de guòchéng hěn zhòngyào.', 'The learning process is very important.', '배우는 과정이 아주 중요해요.'),
      P('他很害羞。', 'Tā hěn hàixiū.', 'He is very shy.', '그는 아주 수줍어해요.'),
    ],
    builds: [build('Look at the ocean in winter holiday.', '겨울방학에 바다를 보세요.', ['寒假', '去看', '海洋', '。'], ['汗', '航班'])],
    fill: fill(['我们', null, '的航班很早，我出了一身', null, '。'], ['坐', '汗'], ['海洋', '害羞']),
    bubble: P('学习的过程很重要。', 'Xuéxí de guòchéng hěn zhòngyào.', 'The learning process is very important.', '배우는 과정이 아주 중요해요.'),
    dialogue: [
      A('寒假你要去哪儿？', 'Hánjià nǐ yào qù nǎr?', 'Where will you go for the winter holiday?', '겨울방학에 어디 갈 거예요?'),
      B('我坐航班去海边。我有点害羞，但是这个过程很好。', 'Wǒ zuò hángbān qù hǎibiān. Wǒ yǒudiǎn hàixiū, dànshì zhège guòchéng hěn hǎo.', "I'll take a flight to the seaside. I'm a bit shy, but the whole process will be good.", '항공편으로 바닷가에 가요. 좀 수줍지만 그 과정도 좋을 거예요.'),
    ],
    q: g('How will B travel?', 'B는 어떻게 가나요?'),
    speaks: [speak(['学习的过程', '很重要。'], 'Xuéxí de guòchéng hěn zhòngyào.', 'The learning process is very important.', '배우는 과정이 아주 중요해요.')],
    notes: [{ h: g('Trips and feelings', '여행과 감정'), items: [N('过程', 'process', '과정'), N('害羞', 'shy', '수줍다')] }],
  },
];
