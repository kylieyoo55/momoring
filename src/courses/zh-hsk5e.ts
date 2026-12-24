// HSK 5 exam prep, part E: lessons 51–60 (HSK 3.0 Level 5, words 2301–2360 in list order).
// Hanzi and pinyin come from the HSK 5 list; glosses, sentences and translations are course-written and need native review.
import type { Build, Fill, G, Phrase, Speak, Word } from '../content';
import type { Lesson } from './zh-basics';

const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), adj: g('adjective', '형용사'), adv: g('adverb', '부사'),
  conj: g('conjunction', '접속사'), prep: g('preposition', '전치사'), mw: g('measure word', '양사'), pron: g('pronoun', '대명사'),
  interj: g('interjection', '감탄사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });

export const HSK5E: Lesson[] = [
  /* 51 */ { week: 51, title: g('Shortcoming, short term, break', '단점, 단기, 끊다'), chapterTitle: '短处',
    words: [W('短处', 'duǎnchù', 'shortcoming', '단점'), W('短期', 'duǎnqī', 'short-term', '단기의', pos.adj), W('断', 'duàn', 'to break', '끊다', pos.verb), W('堆', 'duī', 'to pile up', '쌓다', pos.verb), W('对比', 'duìbǐ', 'to compare', '비교하다', pos.verb), W('对待', 'duìdài', 'to treat', '대하다', pos.verb)],
    listen: [P('每个人都有自己的短处。', 'Měi ge rén dōu yǒu zìjǐ de duǎnchù.', 'Everyone has their own shortcomings.', '누구에게나 자신의 단점이 있어요.'), P('我们做了一个短期计划。', 'Wǒmen zuò le yí ge duǎnqī jìhuà.', 'We made a short-term plan.', '우리는 단기 계획을 세웠어요.')],
    builds: [build('They piled the books on the table.', '그들은 책을 탁자 위에 쌓았어요.', ['他们', '把', '书', '堆', '在', '桌子', '上', '。'], ['断', '对比'])],
    fill: fill(['请', null, '一下这两个方案。'], ['对比'], ['对待', '堆']),
    bubble: P('我们要公平地对待每个人。', 'Wǒmen yào gōngpíng de duìdài měi ge rén.', 'We must treat everyone fairly.', '우리는 모든 사람을 공평하게 대해야 해요.'),
    dialogue: [A('你觉得自己最大的短处是什么？', 'Nǐ juéde zìjǐ zuì dà de duǎnchù shì shénme?', 'What do you think is your biggest shortcoming?', '자신의 가장 큰 단점은 뭐라고 생각해요?'), B('我有时候太急。不过我会努力改，这次短期的训练就是为了这个。', 'Wǒ yǒushíhou tài jí. Búguò wǒ huì nǔlì gǎi, zhè cì duǎnqī de xùnliàn jiù shì wèile zhège.', 'Sometimes I am too impatient. But I will work hard to change it; this short-term training is for that.', '가끔 너무 조급해요. 그래도 고치려고 노력할 거예요. 이번 단기 훈련이 바로 그것 때문이에요.')],
    q: g('What does B want to improve?', 'B는 무엇을 고치고 싶나요?'),
    speaks: [speak(['断了的线很难再接上。'], 'Duàn le de xiàn hěn nán zài jiē shàng.', 'A broken thread is hard to reconnect.', '끊어진 실은 다시 잇기 어려워요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('短处', 'shortcoming', '단점'), N('短期', 'short-term', '단기의'), N('断', 'to break', '끊다'), N('堆', 'to pile up', '쌓다'), N('对比', 'to compare', '비교하다'), N('对待', 'to treat', '대하다')] }] },

  /* 52 */ { week: 52, title: g('Opponent, team, target', '상대, 팀, 대상'), chapterTitle: '对手',
    words: [W('对手', 'duìshǒu', 'opponent', '상대, 라이벌'), W('队伍', 'duìwu', 'team; line', '팀, 대열'), W('对象', 'duìxiàng', 'target; partner', '대상, 연애 상대'), W('吨', 'dūn', 'ton', '톤', pos.mw), W('朵', 'duǒ', 'for flowers and clouds', '송이', pos.mw), W('躲', 'duǒ', 'to hide; to dodge', '숨다, 피하다', pos.verb)],
    listen: [P('他是我们最强的对手。', 'Tā shì wǒmen zuì qiáng de duìshǒu.', 'He is our strongest opponent.', '그는 우리의 가장 강한 상대예요.'), P('院子里开了一朵花。', 'Yuànzi lǐ kāi le yì duǒ huā.', 'A flower bloomed in the yard.', '마당에 꽃 한 송이가 피었어요.')],
    builds: [build('This truck can carry two tons of goods.', '이 트럭은 화물 2톤을 실을 수 있어요.', ['这', '车', '可以', '运', '两', '吨', '货', '。'], ['躲', '朵'])],
    fill: fill(['小猫', null, '到了床下。'], ['躲'], ['对手', '吨']),
    bubble: P('我们排好队伍，一个一个上车。', 'Wǒmen pái hǎo duìwu, yí ge yí ge shàng chē.', 'Let’s line up and board one by one.', '줄을 서서 한 명씩 타요.'),
    dialogue: [A('你们是怎么认识的？', 'Nǐmen shì zěnme rènshi de?', 'How did you two meet?', '두 분은 어떻게 알게 됐어요?'), B('在比赛的队伍里认识的。他一开始是我的对手，后来成了朋友。', 'Zài bǐsài de duìwu lǐ rènshi de. Tā yìkāi shǐ shì wǒ de duìshǒu, hòulái chéng le péngyou.', 'We met on a competition team. At first he was my opponent, and later he became a friend.', '대회 팀에서 알게 됐어요. 처음엔 상대였는데 나중에 친구가 됐어요.')],
    q: g('Where did they meet?', '두 사람은 어디에서 만났나요?'),
    speaks: [speak(['我们一起躲过了大雨。'], 'Wǒmen yìqǐ duǒ guò le dà yǔ.', 'We took shelter together from the heavy rain.', '우리는 함께 폭우를 피했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('对手', 'opponent', '상대, 라이벌'), N('队伍', 'team; line', '팀, 대열'), N('对象', 'target; partner', '대상, 연애 상대'), N('吨', 'ton', '톤'), N('朵', 'for flowers and clouds', '송이'), N('躲', 'to hide; to dodge', '숨다, 피하다')] }] },

  /* 53 */ { week: 53, title: g('Children, second-hand, QR code', '자녀, 중고, QR 코드'), chapterTitle: '儿女',
    words: [W('儿女', 'érnǚ', 'children', '자녀'), W('二手', 'èrshǒu', 'second-hand', '중고의', pos.adj), W('二维码', 'èrwéimǎ', 'QR code', 'QR 코드'), W('发表', 'fābiǎo', 'to publish', '발표하다', pos.verb), W('发布', 'fābù', 'to release', '발표하다, 공개하다', pos.verb), W('发达', 'fādá', 'developed', '발달한', pos.adj)],
    listen: [P('他有两个儿女。', 'Tā yǒu liǎng ge érnǚ.', 'He has two children.', '그에게는 두 명의 자녀가 있어요.'), P('我在网上买了一台二手电脑。', 'Wǒ zài wǎngshàng mǎi le yì tái èrshǒu diànnǎo.', 'I bought a second-hand computer online.', '저는 인터넷에서 중고 컴퓨터를 샀어요.')],
    builds: [build('Please scan this QR code.', 'QR 코드를 스캔해 주세요.', ['请', '扫描', '这个', '二维码', '。'], ['发布', '发达'])],
    fill: fill(['这家公司', null, '了新产品。'], ['发布'], ['发表', '发达']),
    bubble: P('这个国家的科技很发达。', 'Zhège guójiā de kējì hěn fādá.', 'This country’s technology is very advanced.', '이 나라의 과학 기술은 아주 발달했어요.'),
    dialogue: [A('你的儿女现在在做什么？', 'Nǐ de érnǚ xiànzài zài zuò shénme?', 'What are your children doing now?', '자녀분들은 지금 뭐 하세요?'), B('女儿刚发表了一篇论文，儿子在国外工作。', 'Nǚ’ér gāng fābiǎo le yì piān lùnwén, érzi zài guówài gōngzuò.', 'My daughter just published a paper, and my son works abroad.', '딸은 막 논문을 발표했고, 아들은 해외에서 일해요.')],
    q: g('What did the daughter just do?', '딸은 최근에 무엇을 했나요?'),
    speaks: [speak(['请扫一下二维码。'], 'Qǐng sǎo yíxià èrwéimǎ.', 'Please scan the QR code.', 'QR 코드를 한 번 스캔해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('儿女', 'children', '자녀'), N('二手', 'second-hand', '중고의'), N('二维码', 'QR code', 'QR 코드'), N('发表', 'to publish', '발표하다'), N('发布', 'to release', '발표하다, 공개하다'), N('发达', 'developed', '발달한')] }] },

  /* 54 */ { week: 54, title: g('Give play, invent, speak', '발휘하다, 발명하다, 발언하다'), chapterTitle: '发挥',
    words: [W('发挥', 'fāhuī', 'to make full use of', '발휘하다', pos.verb), W('发明', 'fāmíng', 'to invent', '발명하다', pos.verb), W('发起', 'fāqǐ', 'to initiate', '시작하다, 제안하다', pos.verb), W('发言', 'fāyán', 'to speak at a meeting', '발언하다', pos.verb), W('发音', 'fāyīn', 'to pronounce', '발음하다', pos.verb), W('罚', 'fá', 'to punish', '벌하다', pos.verb)],
    listen: [P('希望你能发挥自己的优势。', 'Xīwàng nǐ néng fāhuī zìjǐ de yōushì.', 'I hope you can make full use of your strengths.', '자신의 장점을 잘 발휘하기를 바라요.'), P('他发明了一种新机器。', 'Tā fāmíng le yì zhǒng xīn jīqì.', 'He invented a new kind of machine.', '그는 새로운 기계를 발명했어요.')],
    builds: [build('Please speak at the meeting.', '회의에서 발언해 주세요.', ['请', '在', '会上', '发言', '。'], ['发音', '罚'])],
    fill: fill(['他的', null, '很标准。'], ['发音'], ['发言', '罚']),
    bubble: P('迟到的人要被罚站。', 'Chídào de rén yào bèi fá zhàn.', 'People who arrive late are made to stand.', '지각한 사람은 벌로 서 있어야 해요.'),
    dialogue: [A('会议上你怎么不发言？', 'Huìyì shàng nǐ zěnme bù fāyán?', 'Why didn’t you speak at the meeting?', '회의에서 왜 발언 안 했어요?'), B('我怕发音不标准。不过我会尽力发挥，下次一定发言。', 'Wǒ pà fāyīn bù biāozhǔn. Búguò wǒ huì jìnlì fāhuī, xiàcì yídìng fāyán.', 'I was worried my pronunciation wouldn’t be standard. But I will do my best next time and definitely speak.', '발음이 정확하지 않을까 걱정됐어요. 다음에는 최선을 다해 꼭 발언할게요.')],
    q: g('Why didn’t B speak at the meeting?', 'B는 회의에서 왜 발언하지 않았나요?'),
    speaks: [speak(['他发起了一个环保活动。'], 'Tā fāqǐ le yí ge huánbǎo huódòng.', 'He launched an environmental campaign.', '그는 환경 보호 활동을 시작했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('发挥', 'to make full use of', '발휘하다'), N('发明', 'to invent', '발명하다'), N('发起', 'to initiate', '시작하다, 제안하다'), N('发言', 'to speak at a meeting', '발언하다'), N('发音', 'to pronounce', '발음하다'), N('罚', 'to punish', '벌하다')] }] },

  /* 55 */ { week: 55, title: g('Fine, court, tomato', '벌금, 법원, 토마토'), chapterTitle: '罚款',
    words: [W('罚款', 'fákuǎn', 'to fine', '벌금을 부과하다', pos.verb), W('法院', 'fǎyuàn', 'court of law', '법원'), W('翻', 'fān', 'to turn over', '뒤집다, 넘기다', pos.verb), W('番茄', 'fānqié', 'tomato', '토마토'), W('繁荣', 'fánróng', 'prosperous', '번영한', pos.adj), W('反', 'fǎn', 'opposite', '반대의', pos.adj)],
    listen: [P('闯红灯会被罚款。', 'Chuǎng hónglǐng huì bèi fákuǎn.', 'Running a red light will get you fined.', '빨간불을 무시하면 벌금을 물어요.'), P('这座城市变得很繁荣。', 'Zhè zuò chéngshì biàn de hěn fánróng.', 'This city has become very prosperous.', '이 도시는 아주 번영해졌어요.')],
    builds: [build('Stir-fried tomato and egg is delicious.', '토마토 달걀볶음은 맛있어요.', ['番茄', '炒', '蛋', '很', '好吃', '。'], ['翻', '法院'])],
    fill: fill(['请把书', null, '到第十页。'], ['翻'], ['反', '番茄']),
    bubble: P('法院明天开庭。', 'Fǎyuàn míngtiān kāitíng.', 'The court opens tomorrow.', '법원은 내일 개정해요.'),
    dialogue: [A('你为什么去法院？', 'Nǐ wèishénme qù fǎyuàn?', 'Why did you go to court?', '왜 법원에 가셨어요?'), B('因为违章被罚款了。我想问问能不能反对这个决定。', 'Yīnwèi wéizhāng bèi fákuǎn le. Wǒ xiǎng wènwen néng bu néng fǎnduì zhège juédìng.', 'I was fined for a traffic violation. I want to ask whether I can object to this decision.', '교통 위반으로 벌금을 물었어요. 이 결정에 반대할 수 있는지 알아보고 싶어요.')],
    q: g('Why did B go to court?', 'B는 왜 법원에 갔나요?'),
    speaks: [speak(['我的想法正好相反。'], 'Wǒ de xiǎngfǎ zhènghǎo xiāngfǎn.', 'My idea is exactly the opposite.', '제 생각은 정반대예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('罚款', 'to fine', '벌금을 부과하다'), N('法院', 'court of law', '법원'), N('翻', 'to turn over', '뒤집다, 넘기다'), N('番茄', 'tomato', '토마토'), N('繁荣', 'prosperous', '번영한'), N('反', 'opposite', '반대의')] }] },

  /* 56 */ { week: 56, title: g('On the contrary, repeat, return', '오히려, 반복하다, 돌아가다'), chapterTitle: '反而',
    words: [W('反而', 'fǎn’ér', 'on the contrary', '오히려', pos.adv), W('反复', 'fǎnfù', 'repeatedly', '반복해서', pos.adv), W('返回', 'fǎnhuí', 'to return', '돌아가다', pos.verb), W('反应', 'fǎnyìng', 'to react', '반응하다', pos.verb), W('反映', 'fǎnyìng', 'to reflect; to report', '반영하다, 보고하다', pos.verb), W('反正', 'fǎnzhèng', 'anyway', '어차피', pos.adv)],
    listen: [P('我越提醒他，他反而越不听。', 'Wǒ yuè tíxǐng tā, tā fǎn’ér yuè bù tīng.', 'The more I reminded him, the less he listened.', '제가 많이 일러줄수록 그는 오히려 듣지 않았어요.'), P('请反复练习这个句子。', 'Qǐng fǎnfù liànxí zhège jùzi.', 'Please practice this sentence repeatedly.', '이 문장을 반복해서 연습해 주세요.')],
    builds: [build('He returned to his hometown.', '그는 고향으로 돌아갔어요.', ['他', '返回', '了', '老家', '。'], ['反正', '反映'])],
    fill: fill(['他对这件事的', null, '很快。'], ['反应'], ['反映', '反复']),
    bubble: P('反正我已经决定了。', 'Fǎnzhèng wǒ yǐjīng juédìng le.', 'Anyway, I have already decided.', '어차피 저는 이미 결정했어요.'),
    dialogue: [A('这个方法好像没有用。', 'Zhège fāngfǎ hǎoxiàng méiyǒu yòng.', 'This method doesn’t seem to work.', '이 방법은 효과가 없는 것 같아요.'), B('别急，再试一次。反正时间还够。你的问题我们会反映给老师。', 'Bié jí, zài shì yí cì. Fǎnzhèng shíjiān hái gòu. Nǐ de wèntí wǒmen huì fǎnyìng gěi lǎoshī.', 'Don’t worry, let’s try again. Anyway, there is still enough time. We will report your problem to the teacher.', '걱정 마요, 한 번 더 해 봐요. 어차피 시간은 충분해요. 문제는 선생님께 보고할게요.')],
    q: g('What will B report to the teacher?', 'B는 선생님께 무엇을 보고하나요?'),
    speaks: [speak(['请反复读这些词。'], 'Qǐng fǎnfù dú zhèxiē cí.', 'Please read these words repeatedly.', '이 단어들을 반복해서 읽어 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('反而', 'on the contrary', '오히려'), N('反复', 'repeatedly', '반복해서'), N('返回', 'to return', '돌아가다'), N('反应', 'to react', '반응하다'), N('反映', 'to reflect; to report', '반영하다, 보고하다'), N('反正', 'anyway', '어차피')] }] },

  /* 57 */ { week: 57, title: g('Scope, square, plan', '범위, 네모, 방안'), chapterTitle: '范围',
    words: [W('范围', 'fànwéi', 'range; scope', '범위'), W('方', 'fāng', 'square', '네모난', pos.adj), W('方案', 'fāng’àn', 'plan', '방안'), W('防', 'fáng', 'to guard against', '막다', pos.verb), W('房屋', 'fángwū', 'house; building', '가옥, 건물'), W('防止', 'fángzhǐ', 'to prevent', '방지하다', pos.verb)],
    listen: [P('这个问题的范围很大。', 'Zhège wèntí de fànwéi hěn dà.', 'The scope of this problem is very large.', '이 문제의 범위는 아주 넓어요.'), P('我们要防止火灾。', 'Wǒmen yào fángzhǐ huǒzāi.', 'We must prevent fires.', '우리는 화재를 방지해야 해요.')],
    builds: [build('The table is square.', '탁자는 네모나요.', ['桌子', '是', '方', '的', '。'], ['方案', '防'])],
    fill: fill(['我们需要一个更好的', null, '。'], ['方案'], ['房屋', '防止']),
    bubble: P('这些房屋都很旧了。', 'Zhèxiē fángwū dōu hěn jiù le.', 'These houses are all very old now.', '이 집들은 모두 아주 낡았어요.'),
    dialogue: [A('你的工作范围包括什么？', 'Nǐ de gōngzuò fànwéi bāokuò shénme?', 'What does your scope of work include?', '당신의 업무 범위에는 무엇이 포함되나요?'), B('主要是检查房屋安全，防止事故。我们还要做一个新方案。', 'Zhǔyào shì jiǎnchá fángwū ānquán, fángzhǐ shìgù. Wǒmen hái yào zuò yí ge xīn fāng’àn.', 'Mainly checking the safety of buildings and preventing accidents. We also need to make a new plan.', '주로 건물 안전을 점검하고 사고를 막는 일이에요. 새로운 방안도 만들어야 해요.')],
    q: g('What is one of B’s tasks?', 'B의 업무 중 하나는 무엇인가요?'),
    speaks: [speak(['请防止孩子摔倒。'], 'Qǐng fángzhǐ háizi shuāidǎo.', 'Please keep the child from falling.', '아이가 넘어지지 않게 해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('范围', 'range; scope', '범위'), N('方', 'square', '네모난'), N('方案', 'plan', '방안'), N('防', 'to guard against', '막다'), N('房屋', 'house; building', '가옥, 건물'), N('防止', 'to prevent', '방지하다')] }] },

  /* 58 */ { week: 58, title: g('As if, visit, fly', '마치 ~인 듯, 방문하다, 비행하다'), chapterTitle: '仿佛',
    words: [W('仿佛', 'fǎngfú', 'as if', '마치 ~인 것 같다', pos.adv), W('访问', 'fǎngwèn', 'to visit', '방문하다', pos.verb), W('飞行', 'fēixíng', 'to fly', '비행하다', pos.verb), W('飞行员', 'fēixíngyuán', 'pilot', '비행사'), W('非洲', 'Fēizhōu', 'Africa', '아프리카'), W('分别', 'fēnbié', 'separately', '따로, 각각', pos.adv)],
    listen: [P('时间仿佛停住了。', 'Shíjiān fǎngfú tíng zhù le.', 'Time seemed to stop.', '시간이 멈춘 것 같았어요.'), P('他访问了非洲三个国家。', 'Tā fǎngwèn le Fēizhōu sān ge guójiā.', 'He visited three countries in Africa.', '그는 아프리카의 세 나라를 방문했어요.')],
    builds: [build('The pilot is very brave.', '비행사는 아주 용감해요.', ['飞行员', '很', '勇敢', '。'], ['分别', '非洲'])],
    fill: fill(['我想当一名', null, '。'], ['飞行员'], ['访问', '飞行']),
    bubble: P('我们分别坐了不同的飞机。', 'Wǒmen fēnbié zuò le bùtóng de fēijī.', 'We each took different planes.', '우리는 각각 다른 비행기를 탔어요.'),
    dialogue: [A('你以后想做什么？', 'Nǐ yǐhòu xiǎng zuò shénme?', 'What do you want to do in the future?', '앞으로 무엇을 하고 싶어요?'), B('我想当飞行员，去非洲访问很多地方。', 'Wǒ xiǎng dāng fēixíngyuán, qù Fēizhōu fǎngwèn hěn duō dìfang.', 'I want to be a pilot and visit many places in Africa.', '비행사가 돼서 아프리카의 많은 곳을 방문하고 싶어요.')],
    q: g('What job does B want?', 'B는 어떤 직업을 원하나요?'),
    speaks: [speak(['我仿佛回到了小时候。'], 'Wǒ fǎngfú huí dào le xiǎoshíhou.', 'It felt as if I had gone back to my childhood.', '마치 어린 시절로 돌아간 것 같아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('仿佛', 'as if', '마치 ~인 것 같다'), N('访问', 'to visit', '방문하다'), N('飞行', 'to fly', '비행하다'), N('飞行员', 'pilot', '비행사'), N('非洲', 'Africa', '아프리카'), N('分别', 'separately', '따로, 각각')] }] },

  /* 59 */ { week: 59, title: g('Distribute, one after another, classify', '분포하다, 잇따라, 분류하다'), chapterTitle: '分布',
    words: [W('分布', 'fēnbù', 'to be distributed', '분포하다', pos.verb), W('纷纷', 'fēnfēn', 'one after another', '잇따라', pos.adv), W('分类', 'fēnlèi', 'to classify', '분류하다', pos.verb), W('分离', 'fēnlí', 'to separate', '분리하다', pos.verb), W('分配', 'fēnpèi', 'to assign', '배분하다', pos.verb), W('分手', 'fēnshǒu', 'to break up', '헤어지다', pos.verb)],
    listen: [P('这种植物分布在南方。', 'Zhè zhǒng zhíwù fēnbù zài nánfāng.', 'This plant is distributed in the south.', '이 식물은 남부에 분포해 있어요.'), P('大家纷纷举手。', 'Dàjiā fēnfēn jǔ shǒu.', 'Everyone raised their hands one after another.', '모두 잇따라 손을 들었어요.')],
    builds: [build('Please sort the garbage.', '쓰레기를 분류해 주세요.', ['请', '把', '垃圾', '分类', '。'], ['分配', '分手'])],
    fill: fill(['老师', null, '了每个人的任务。'], ['分配'], ['分手', '分类']),
    bubble: P('这两个问题要分离开来看。', 'Zhè liǎng ge wèntí yào fēnlí kāi lái kàn.', 'These two problems should be looked at separately.', '이 두 문제는 떼어서 봐야 해요.'),
    dialogue: [A('你们俩怎么了？怎么不说话？', 'Nǐmen liǎ zěnme le? Zěnme bù shuōhuà?', 'What’s going on with you two? Why aren’t you talking?', '두 분 무슨 일 있어요? 왜 말이 없어요?'), B('我们没有分手，只是在分配工作。大家纷纷说这样很好。', 'Wǒmen méiyǒu fēnshǒu, zhǐshì zài fēnpèi gōngzuò. Dàjiā fēnfēn shuō zhèyàng hěn hǎo.', 'We haven’t broken up, we are just dividing up the work. Everyone said one after another that this is fine.', '헤어진 건 아니고, 업무를 나누고 있었어요. 모두 잇따라 좋다고 했어요.')],
    q: g('What were they doing?', '두 사람은 무엇을 하고 있었나요?'),
    speaks: [speak(['这些书要按主题分类。'], 'Zhèxiē shū yào àn zhǔtí fēnlèi.', 'These books should be sorted by topic.', '이 책들은 주제별로 분류해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('分布', 'to be distributed', '분포하다'), N('纷纷', 'one after another', '잇따라'), N('分类', 'to classify', '분류하다'), N('分离', 'to separate', '분리하다'), N('分配', 'to assign', '배분하다'), N('分手', 'to break up', '헤어지다')] }] },

  /* 60 */ { week: 60, title: g('Analyze, share, strive', '분석하다, 공유하다, 분투하다'), chapterTitle: '分析',
    words: [W('分析', 'fēnxī', 'to analyze', '분석하다', pos.verb), W('分享', 'fēnxiǎng', 'to share', '공유하다', pos.verb), W('奋斗', 'fèndòu', 'to strive', '분투하다', pos.verb), W('丰富多彩', 'fēngfù-duōcǎi', 'rich and colorful', '다채롭고 풍부한', pos.adj), W('风格', 'fēnggé', 'style', '스타일'), W('疯狂', 'fēngkuáng', 'crazy', '열광적인', pos.adj)],
    listen: [P('我们一起分析了这份数据。', 'Wǒmen yìqǐ fēnxī le zhè fèn shùjù.', 'We analyzed this data together.', '우리는 이 데이터를 함께 분석했어요.'), P('这座城市的生活丰富多彩。', 'Zhè zuò chéngshì de shēnghuó fēngfù duōcǎi.', 'Life in this city is rich and colorful.', '이 도시의 생활은 다채롭고 풍부해요.')],
    builds: [build('His paintings have a very unique style.', '그의 그림은 아주 독특한 스타일이에요.', ['他', '的', '画', '风格', '很', '独特', '。'], ['疯狂', '奋斗'])],
    fill: fill(['我想和你', null, '这个好消息。'], ['分享'], ['分析', '奋斗']),
    bubble: P('我们要为梦想奋斗。', 'Wǒmen yào wèi mèngxiǎng fèndòu.', 'We must strive for our dreams.', '우리는 꿈을 위해 분투해야 해요.'),
    dialogue: [A('这个设计你觉得怎么样？', 'Zhège shèjì nǐ juéde zěnmeyàng?', 'What do you think of this design?', '이 디자인 어떻게 생각해요?'), B('风格很疯狂，我很喜欢。我还想分析一下它的成功原因，然后分享给大家。', 'Fēnggé hěn fēngkuáng, wǒ hěn xǐhuan. Wǒ hái xiǎng fēnxī yíxià tā de chénggōng yuányīn, ránhòu fēnxiǎng gěi dàjiā.', 'The style is wild, and I really like it. I also want to analyze why it succeeded and then share it with everyone.', '스타일이 아주 파격적이라 정말 좋아요. 성공 이유도 분석해서 모두에게 공유하고 싶어요.')],
    q: g('What does B want to share?', 'B는 무엇을 공유하고 싶나요?'),
    speaks: [speak(['我们要为理想奋斗。'], 'Wǒmen yào wèi lǐxiǎng fèndòu.', 'We must strive for our ideals.', '우리는 이상을 위해 분투해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('分析', 'to analyze', '분석하다'), N('分享', 'to share', '공유하다'), N('奋斗', 'to strive', '분투하다'), N('丰富多彩', 'rich and colorful', '다채롭고 풍부한'), N('风格', 'style', '스타일'), N('疯狂', 'crazy', '열광적인')] }] },
];
