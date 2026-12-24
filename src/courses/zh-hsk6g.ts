// HSK 6 exam prep, part G: lessons 61–70 (HSK 3.0 Level 6, words 3961–4020 in list order).
// Hanzi and pinyin come from the HSK 6 list; glosses, sentences and translations are course-written and need native review.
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

export const HSK6G: Lesson[] = [
  /* 61 */ { week: 61, title: g('Laws and regulations, round, busy, every, breed, feedback', '법규, 번, 바쁜, 무릇, 번식하다, 피드백하다'), chapterTitle: '法规',
    words: [W('法规', 'fǎguī', 'laws and regulations; legislation', '법규'), W('番', 'fān', 'measure word for a round of effort or talk', '번, 한바탕', pos.mw), W('繁忙', 'fánmáng', 'busy; bustling', '바쁜', pos.adj), W('凡是', 'fánshì', 'each and every; all', '무릇, 모든', pos.adv), W('繁殖', 'fánzhí', 'to breed; to reproduce', '번식하다', pos.verb), W('反馈', 'fǎnkuì', 'to give feedback', '피드백하다', pos.verb)],
    listen: [P('这项法规明年生效。', 'Zhè xiàng fǎguī míngnián shēngxiào.', 'This regulation takes effect next year.', '이 법규는 내년에 시행됩니다.'), P('我们需要你的反馈。', 'Wǒmen xūyào nǐ de fǎnkuì.', 'We need your feedback.', '저희는 당신의 피드백이 필요해요.')],
    builds: [build('Every busy person needs to know this.', '바쁜 사람은 누구나 이것을 알아야 해요.', ['凡是', '繁忙', '的', '人', '都', '要', '知道', '。'], ['番', '繁殖'])],
    fill: fill(['这条', null, '很重要。'], ['法规'], ['番', '繁殖']),
    bubble: P('我们来一番讨论吧。', 'Wǒmen lái yì fān tǎolùn ba.', 'Let’s have a discussion.', '우리 한바탕 토론해 봅시다.'),
    dialogue: [A('这个新规定你们看了吗？', 'Zhège xīn guīdìng nǐmen kàn le ma?', 'Have you read this new regulation?', '이 새 규정 보셨어요?'), B('看了，法规里写得很清楚。大家最近很繁忙，凡是有问题，都可以反馈给我们。', 'Kàn le, fǎguī lǐ xiě de hěn qīngchu. Dàjiā zuìjìn hěn fánmáng, fánshì yǒu wèntí, dōu kěyǐ fǎnkuì gěi wǒmen.', 'I did, and the regulation is written very clearly. Everyone has been busy lately, so whenever there is a problem, you can send feedback to us.', '봤어요. 법규에 아주 명확하게 적혀 있어요. 요즘 다들 바쁘니까 문제가 생기면 무엇이든 우리에게 피드백을 주면 돼요.')],
    q: g('What should people do if they have a problem?', '문제가 생기면 사람들은 무엇을 해야 하나요?'),
    speaks: [speak(['请给我们一些反馈。'], 'Qǐng gěi wǒmen yìxiē fǎnkuì.', 'Please give us some feedback.', '저희에게 피드백을 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('法规', 'laws and regulations; legislation', '법규'), N('番', 'measure word for a round of effort or talk', '번, 한바탕'), N('繁忙', 'busy; bustling', '바쁜'), N('凡是', 'each and every; all', '무릇, 모든'), N('繁殖', 'to breed; to reproduce', '번식하다'), N('反馈', 'to give feedback', '피드백하다')] }] },

  /* 62 */ { week: 62, title: g('Reflect, commit, all aspects, direction, dialect, hinder', '돌아보다, 저지르다, 모든 방면, 방위, 방언, 방해하다'), chapterTitle: '反思',
    words: [W('反思', 'fǎnsī', 'to reflect on; to think back over', '돌아보다', pos.verb), W('犯', 'fàn', 'to commit (a crime or mistake)', '저지르다', pos.verb), W('方方面面', 'fāngfāngmiànmiàn', 'all sides; all aspects', '모든 방면'), W('方位', 'fāngwèi', 'direction; bearing', '방위'), W('方言', 'fāngyán', 'dialect', '방언'), W('妨碍', 'fáng’ài', 'to hinder; to obstruct', '방해하다', pos.verb)],
    listen: [P('我们要从方方面面反思。', 'Wǒmen yào cóng fāngfāngmiànmiàn fǎnsī.', 'We must reflect on this from all aspects.', '우리는 모든 측면에서 돌아봐야 해요.'), P('他说一口地道的方言。', 'Tā shuō yì kǒu dìdao de fāngyán.', 'He speaks authentic dialect.', '그는 정통 방언을 써요.')],
    builds: [build('Do not let the noise hinder your study.', '소음이 공부를 방해하지 않게 하세요.', ['不要', '让', '噪音', '妨碍', '你', '学习', '。'], ['犯', '方位'])],
    fill: fill(['他不小心', null, '了一个错误。'], ['犯'], ['反思', '方言']),
    bubble: P('请告诉我方位。', 'Qǐng gàosu wǒ fāngwèi.', 'Please tell me the direction.', '방향을 알려 주세요.'),
    dialogue: [A('这次失误的原因是什么？', 'Zhè cì shīwù de yuányīn shì shénme?', 'What was the reason for this mistake?', '이번 실수의 원인이 뭐예요?'), B('我们犯了错误，所以要反思。方方面面都要检查，连方言的理解问题也会妨碍沟通。', 'Wǒmen fàn le cuòwù, suǒyǐ yào fǎnsī. Fāngfāngmiànmiàn dōu yào jiǎnchá, lián fāngyán de lǐjiě wèntí yě huì fáng’ài gōutōng.', 'We made a mistake, so we need to reflect. We must check every aspect, and even misunderstandings caused by dialect can hinder communication.', '실수를 해서 돌아봐야 해요. 모든 측면을 점검해야 하고, 방언 때문에 이해가 어긋나는 것도 소통을 방해할 수 있어요.')],
    q: g('What may hinder communication?', '무엇이 소통을 방해할 수 있나요?'),
    speaks: [speak(['我们要反思这个问题。'], 'Wǒmen yào fǎnsī zhège wèntí.', 'We need to reflect on this problem.', '우리는 이 문제를 돌아봐야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('反思', 'to reflect on; to think back over', '돌아보다'), N('犯', 'to commit (a crime or mistake)', '저지르다'), N('方方面面', 'all sides; all aspects', '모든 방면'), N('方位', 'direction; bearing', '방위'), N('方言', 'dialect', '방언'), N('妨碍', 'to hinder; to obstruct', '방해하다')] }] },

  /* 63 */ { week: 63, title: g('House price, prevent and treat, interview, enlarge, release, rapidly', '집값, 예방·치료하다, 인터뷰하다, 확대하다, 날려 보내다, 빠르게'), chapterTitle: '房价',
    words: [W('房价', 'fángjià', 'house price; cost of housing', '집값'), W('防治', 'fángzhì', 'to prevent and treat', '예방·치료하다', pos.verb), W('访谈', 'fǎngtán', 'to interview; to visit and discuss', '인터뷰하다', pos.verb), W('放大', 'fàngdà', 'to enlarge; to magnify', '확대하다', pos.verb), W('放飞', 'fàngfēi', 'to let fly; to set free', '날려 보내다', pos.verb), W('飞速', 'fēisù', 'rapidly; at top speed', '빠르게', pos.adv)],
    listen: [P('房价涨得很快。', 'Fángjià zhǎng de hěn kuài.', 'House prices are rising very fast.', '집값이 아주 빠르게 오르고 있어요.'), P('记者正在做访谈。', 'Jìzhě zhèngzài zuò fǎngtán.', 'The reporter is conducting an interview.', '기자가 인터뷰를 하고 있어요.')],
    builds: [build('The price rose rapidly.', '가격이 빠르게 올랐어요.', ['价格', '飞速', '上涨', '了', '。'], ['放飞', '防治'])],
    fill: fill(['我们要', null, '这种疾病。'], ['防治'], ['访谈', '放大']),
    bubble: P('请把照片放大一点。', 'Qǐng bǎ zhàopiàn fàngdà yìdiǎn.', 'Please enlarge the photo a little.', '사진을 조금 확대해 주세요.'),
    dialogue: [A('你为什么要访谈这位专家？', 'Nǐ wèishénme yào fǎngtán zhè wèi zhuānjiā?', 'Why are you interviewing this expert?', '이 전문가는 왜 인터뷰하시는 거예요?'), B('因为房价变化很快，我想了解原因。他说，要想防治房价问题，得先看清楚现状。访谈结束后，我会放大图表给大家看。', 'Yīnwèi fángjià biànhuà hěn kuài, wǒ xiǎng liǎojiě yuányīn. Tā shuō, yào xiǎng fángzhì fángjià wèntí, děi xiān kàn qīngchu xiànzhuàng. Fǎngtán jiéshù hòu, wǒ huì fàngdà túbiǎo gěi dàjiā kàn.', 'House prices are changing very fast, and I want to understand why. He says that to deal with housing problems, we must first see the current situation clearly. After the interview, I will enlarge the charts for everyone to see.', '집값이 빠르게 변하고 있어서 이유를 알고 싶어요. 집값 문제를 해결하려면 먼저 현실을 정확히 봐야 한다고 해요. 인터뷰가 끝나면 차트를 확대해서 모두에게 보여 줄게요.')],
    q: g('Why did they interview the expert?', '그들은 왜 전문가를 인터뷰했나요?'),
    speaks: [speak(['我们要防治这个问题。'], 'Wǒmen yào fángzhì zhège wèntí.', 'We must prevent and treat this problem.', '우리는 이 문제를 예방하고 해결해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('房价', 'house price; cost of housing', '집값'), N('防治', 'to prevent and treat', '예방·치료하다'), N('访谈', 'to interview; to visit and discuss', '인터뷰하다'), N('放大', 'to enlarge; to magnify', '확대하다'), N('放飞', 'to let fly; to set free', '날려 보내다'), N('飞速', 'rapidly; at top speed', '빠르게')] }] },

  /* 64 */ { week: 64, title: g('Fat, obese, fertile, lung, pneumonia, divide the work', '살찐·기름진, 비만의, 비옥한, 폐, 폐렴, 역할을 나누다'), chapterTitle: '肥',
    words: [W('肥', 'féi', 'fat; fertile; loose-fitting', '살찐, 기름진', pos.adj), W('肥胖', 'féipàng', 'fat; obese', '비만의', pos.adj), W('肥沃', 'féiwò', 'fertile', '비옥한', pos.adj), W('肺', 'fèi', 'lung', '폐'), W('肺炎', 'fèiyán', 'pneumonia', '폐렴'), W('分工', 'fēngōng', 'to divide up the work', '역할을 나누다', pos.verb)],
    listen: [P('这块土地很肥沃。', 'Zhè kuài tǔdì hěn féiwò.', 'This piece of land is very fertile.', '이 땅은 아주 비옥해요.'), P('他得了肺炎。', 'Tā dé le fèiyán.', 'He caught pneumonia.', '그는 폐렴에 걸렸어요.')],
    builds: [build('We must divide the work clearly.', '역할을 분명하게 나눠야 해요.', ['我们', '要', '分工', '清楚', '。'], ['肺', '肥'])],
    fill: fill(['医生说他的', null, '有问题。'], ['肺'], ['肥', '分工']),
    bubble: P('医生提醒他要注意肥胖问题。', 'Yīshēng tíxǐng tā yào zhùyì féipàng wèntí.', 'The doctor reminded him to watch out for obesity.', '의사는 그에게 비만에 주의하라고 했어요.'),
    dialogue: [A('你的咳嗽怎么样了？', 'Nǐ de késou zěnmeyàng le?', 'How is your cough?', '기침은 좀 어때요?'), B('医生说我可能是肺炎，还提醒我要注意体重，别太肥胖。家里也分工照顾我，妈妈做饭，爸爸买药。', 'Yīshēng shuō wǒ kěnéng shì fèiyán, hái tíxǐng wǒ yào zhùyì tǐzhòng, bié tài féipàng. Jiālǐ yě fēngōng zhàogù wǒ, māma zuò fàn, bàba mǎi yào.', 'The doctor said I might have pneumonia, and reminded me to watch my weight so I do not become too overweight. At home we divide up the work: Mom cooks and Dad buys the medicine.', '의사 선생님은 폐렴일 수도 있다고 했고, 체중도 조심하라고 했어요. 집에서는 역할을 나눠서 엄마는 밥을 하고 아빠는 약을 사요.')],
    q: g('What did the doctor warn about?', '의사는 무엇을 주의하라고 했나요?'),
    speaks: [speak(['我们分工合作。'], 'Wǒmen fēngōng hézuò.', 'We divide the work and cooperate.', '우리는 역할을 나누어 협력해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('肥', 'fat; fertile; loose-fitting', '살찐, 기름진'), N('肥胖', 'fat; obese', '비만의'), N('肥沃', 'fertile', '비옥한'), N('肺', 'lung', '폐'), N('肺炎', 'pneumonia', '폐렴'), N('分工', 'to divide up the work', '역할을 나누다')] }] },

  /* 65 */ { week: 65, title: g('Classify, in stages, scattered, atmosphere, powder, angry', '등급을 나누다, 단계별로, 흩어진, 분위기, 가루, 분노한'), chapterTitle: '分级',
    words: [W('分级', 'fēnjí', 'to classify by level; to grade', '등급을 나누다', pos.verb), W('分期', 'fēnqī', 'to do in stages; to pay in installments', '단계별로 하다', pos.verb), W('分散', 'fēnsàn', 'scattered; to scatter', '흩어진', pos.adj), W('氛围', 'fēnwéi', 'ambience; atmosphere', '분위기'), W('粉', 'fěn', 'powder; flour; pink', '가루'), W('愤怒', 'fènnù', 'angry; indignant', '분노한', pos.adj)],
    listen: [P('这些内容要分级管理。', 'Zhèxiē nèiróng yào fēnjí guǎnlǐ.', 'This content must be managed by level.', '이 내용들은 등급별로 관리해야 해요.'), P('会议的氛围很好。', 'Huìyì de fēnwéi hěn hǎo.', 'The atmosphere at the meeting is very good.', '회의 분위기가 아주 좋아요.')],
    builds: [build('The atmosphere in the room is very good.', '방 안 분위기가 아주 좋아요.', ['房间里', '的', '氛围', '很', '好', '。'], ['粉', '愤怒'])],
    fill: fill(['他的话让我很', null, '。'], ['愤怒'], ['粉', '分散']),
    bubble: P('我们可以分期付款。', 'Wǒmen kěyǐ fēnqī fùkuǎn.', 'We can pay in installments.', '할부로 낼 수 있어요.'),
    dialogue: [A('这笔钱怎么付？', 'Zhè bǐ qián zěnme fù?', 'How should we pay this money?', '이 돈은 어떻게 내요?'), B('可以分期付。我们先把费用分级，再分散到每个月。大家刚开始有点愤怒，但会议氛围还是挺好的。', 'Kěyǐ fēnqī fù. Wǒmen xiān bǎ fèiyòng fēnjí, zài fēnsàn dào měi ge yuè. Dàjiā gāng kāishǐ yǒudiǎn fènnù, dànshì huìyì fēnwéi hái shì tǐng hǎo de.', 'We can pay in installments. First we will grade the costs by level, then spread them across each month. At first everyone was a little angry, but the atmosphere at the meeting was still quite good.', '할부로 낼 수 있어요. 먼저 비용을 등급별로 나누고 매달 나눠서 낼 거예요. 처음에는 다들 조금 화가 났지만 회의 분위기는 괜찮았어요.')],
    q: g('How will the payment be made?', '결제는 어떻게 하나요?'),
    speaks: [speak(['这个方案要分期进行。'], 'Zhège fāng’àn yào fēnqī jìnxíng.', 'This plan must be carried out in stages.', '이 방안은 단계별로 진행해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('分级', 'to classify by level; to grade', '등급을 나누다'), N('分期', 'to do in stages; to pay in installments', '단계별로 하다'), N('分散', 'scattered; to scatter', '흩어진'), N('氛围', 'ambience; atmosphere', '분위기'), N('粉', 'powder; flour; pink', '가루'), N('愤怒', 'angry; indignant', '분노한')] }] },

  /* 66 */ { week: 66, title: g('Seal off, scenery, wind power, bumper harvest, wind and rain, devote', '봉쇄하다, 풍경, 풍력, 풍작을 이루다, 비바람, 헌신하다'), chapterTitle: '封闭',
    words: [W('封闭', 'fēngbì', 'to close; to seal off', '봉쇄하다', pos.verb), W('风光', 'fēngguāng', 'landscape; scene', '풍경'), W('风力', 'fēnglì', 'wind force; wind power', '풍력'), W('丰收', 'fēngshōu', 'to have a bumper harvest', '풍작을 이루다', pos.verb), W('风雨', 'fēngyǔ', 'wind and rain; hardships', '비바람, 고난'), W('奉献', 'fèngxiàn', 'to devote; to dedicate', '헌신하다', pos.verb)],
    listen: [P('这条路因为施工被封闭了。', 'Zhè tiáo lù yīnwèi shīgōng bèi fēngbì le.', 'This road was closed because of construction.', '이 길은 공사 때문에 막혔어요.'), P('这里的风光很美。', 'Zhèli de fēngguāng hěn měi.', 'The scenery here is beautiful.', '이곳 풍경은 아름다워요.')],
    builds: [build('This year we had a bumper harvest.', '올해는 풍작을 이뤘어요.', ['今年', '我们', '丰收', '了', '。'], ['风力', '奉献'])],
    fill: fill(['他一生都在', null, '教育事业。'], ['奉献'], ['封闭', '风光']),
    bubble: P('风力发电很环保。', 'Fēnglì fādiàn hěn huánbǎo.', 'Wind power generation is very eco-friendly.', '풍력 발전은 아주 친환경적이에요.'),
    dialogue: [A('你为什么想去农村工作？', 'Nǐ wèishénme xiǎng qù nóngcūn gōngzuò?', 'Why do you want to work in the countryside?', '왜 농촌에서 일하고 싶어요?'), B('那里风光很美，风雨也多，农民很辛苦。我想奉献一点力量。如果村里能丰收，大家就会很开心。', 'Nàlǐ fēngguāng hěn měi, fēngyǔ yě duō, nóngmín hěn xīnkǔ. Wǒ xiǎng fèngxiàn yìdiǎn lìliàng. Rúguǒ cūn lǐ néng fēngshōu, dàjiā jiù huì hěn kāixīn.', 'The scenery there is beautiful, there is a lot of wind and rain, and the farmers work very hard. I want to devote some of my strength. If the village has a bumper harvest, everyone will be very happy.', '그곳 풍경은 아름답지만 비바람도 많고 농민들은 아주 고생해요. 저는 힘을 조금 보태고 싶어요. 마을에 풍작이 들면 모두가 아주 기뻐할 거예요.')],
    q: g('What does B want to do?', 'B는 무엇을 하고 싶어 하나요?'),
    speaks: [speak(['我愿意奉献自己的力量。'], 'Wǒ yuànyì fèngxiàn zìjǐ de lìliàng.', 'I am willing to devote my own strength.', '저는 제 힘을 바치고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('封闭', 'to close; to seal off', '봉쇄하다'), N('风光', 'landscape; scene', '풍경'), N('风力', 'wind force; wind power', '풍력'), N('丰收', 'to have a bumper harvest', '풍작을 이루다'), N('风雨', 'wind and rain; hardships', '비바람, 고난'), N('奉献', 'to devote; to dedicate', '헌신하다')] }] },

  /* 67 */ { week: 67, title: g('Madam, obey, float, comply, range, symbol', '부인, 따르다, 뜨다, 복종하다, 폭, 기호'), chapterTitle: '夫人',
    words: [W('夫人', 'fūrén', 'wife (polite term); madam; Mrs.', '부인'), W('服', 'fú', 'to obey; to be convinced; to take (medicine)', '따르다, 복용하다', pos.verb), W('浮', 'fú', 'to float; to drift', '뜨다', pos.verb), W('服从', 'fúcóng', 'to obey; to comply with', '복종하다', pos.verb), W('幅度', 'fúdù', 'extent; range (of a change)', '폭, 정도'), W('符号', 'fúhào', 'sign; symbol', '기호')],
    listen: [P('这位夫人很有礼貌。', 'Zhè wèi fūrén hěn yǒu lǐmào.', 'This lady is very polite.', '이 부인은 매우 예의가 발라요.'), P('这次调整的幅度很大。', 'Zhè cì tiáozhěng de fúdù hěn dà.', 'The range of this adjustment is very large.', '이번 조정의 폭이 아주 커요.')],
    builds: [build('Every member must obey the rules.', '모든 구성원은 규칙을 따라야 해요.', ['每位', '成员', '都', '要', '服从', '规则', '。'], ['浮', '符号'])],
    fill: fill(['这个', null, '代表什么意思？'], ['符号'], ['浮', '服从']),
    bubble: P('木头浮在水面上。', 'Mùtou fú zài shuǐmiàn shàng.', 'Wood floats on the water.', '나무가 물 위에 떠 있어요.'),
    dialogue: [A('你们对这个规定的看法是什么？', 'Nǐmen duì zhège guīdìng de kànfǎ shì shénme?', 'What do you think of this rule?', '이 규정에 대해 어떻게 생각하세요?'), B('规定要服从，但执行的幅度可以合理一些。夫人，您能解释一下这个符号的意思吗？', 'Guīdìng yào fúcóng, dàn zhíxíng de fúdù kěyǐ hélǐ yìxiē. Fūrén, nín néng jiěshì yíxià zhège fúhào de yìsi ma?', 'We must obey the rule, but the extent of its enforcement can be a bit more reasonable. Madam, could you explain what this symbol means?', '규정은 따라야 하지만 집행 정도는 좀 더 합리적일 수 있어요. 부인, 이 기호가 무슨 뜻인지 설명해 주실 수 있나요?')],
    q: g('What should everyone do with the rule?', '모두는 규정을 어떻게 해야 하나요?'),
    speaks: [speak(['我们要服从安排。'], 'Wǒmen yào fúcóng ānpái.', 'We must comply with the arrangement.', '우리는 배정에 따라야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('夫人', 'wife (polite term); madam; Mrs.', '부인'), N('服', 'to obey; to be convinced; to take (medicine)', '따르다, 복용하다'), N('浮', 'to float; to drift', '뜨다'), N('服从', 'to obey; to comply with', '복종하다'), N('幅度', 'extent; range (of a change)', '폭, 정도'), N('符号', 'sign; symbol', '기호')] }] },

  /* 68 */ { week: 68, title: g('Welfare, take (medicine), tutor, assist, deputy, cover', '복지, 복용하다, 과외하다, 보조하다, 부-, 덮다'), chapterTitle: '福利',
    words: [W('福利', 'fúlì', 'welfare; employee benefits', '복지'), W('服用', 'fúyòng', 'to take (medicine)', '복용하다', pos.verb), W('辅导', 'fǔdǎo', 'to tutor; to coach', '과외하다', pos.verb), W('辅助', 'fǔzhù', 'to assist; supplementary', '보조하다', pos.verb), W('副', 'fù', 'deputy; vice-; secondary', '부-', pos.adj), W('覆盖', 'fùgài', 'to cover', '덮다', pos.verb)],
    listen: [P('公司的福利很好。', 'Gōngsī de fúlì hěn hǎo.', 'The company’s benefits are very good.', '회사 복지가 아주 좋아요.'), P('请按时服用这个药。', 'Qǐng ànshí fúyòng zhège yào.', 'Please take this medicine on time.', '이 약은 제때 복용하세요.')],
    builds: [build('Please take the medicine after meals.', '식후에 약을 복용하세요.', ['请', '饭后', '服用', '药', '。'], ['副', '辅导'])],
    fill: fill(['老师每周', null, '我的数学。'], ['辅导'], ['覆盖', '副']),
    bubble: P('他是这家公司的副经理。', 'Tā shì zhè jiā gōngsī de fù jīnglǐ.', 'He is the deputy manager of this company.', '그는 이 회사의 차장이에요.'),
    dialogue: [A('你们的福利包括什么？', 'Nǐmen de fúlì bāokuò shénme?', 'What do your benefits include?', '복지에는 무엇이 포함되나요?'), B('有医疗保险，还有培训。副经理会负责覆盖每个部门的工作。大家下班后也可以接受辅导。', 'Yǒu yīliáo bǎoxiǎn, hái yǒu péixùn. Fù jīnglǐ huì fùzé fùgài měi ge bùmén de gōngzuò. Dàjiā xiàbān hòu yě kěyǐ jiēshòu fǔdǎo.', 'There is medical insurance, and also training. The deputy manager is in charge of covering the work of every department. After work, people can also receive tutoring.', '의료 보험도 있고 교육도 있어요. 차장이 모든 부서의 업무를 맡아서 챙겨요. 퇴근 후에도 지도를 받을 수 있어요.')],
    q: g('What does the welfare include?', '복지에는 무엇이 포함되나요?'),
    speaks: [speak(['我每天按时服用维生素。'], 'Wǒ měitiān ànshí fúyòng wéishēngsù.', 'I take vitamins on time every day.', '저는 매일 제때 비타민을 복용해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('福利', 'welfare; employee benefits', '복지'), N('服用', 'to take (medicine)', '복용하다'), N('辅导', 'to tutor; to coach', '과외하다'), N('辅助', 'to assist; supplementary', '보조하다'), N('副', 'deputy; vice-; secondary', '부-'), N('覆盖', 'to cover', '덮다')] }] },

  /* 69 */ { week: 69, title: g('Attachment, negative, prosperous, endow, this, adapt', '첨부 파일, 부정적인, 부유한, 부여하다, 해당의, 각색하다'), chapterTitle: '附件',
    words: [W('附件', 'fùjiàn', 'attachment; appendix', '첨부 파일'), W('负面', 'fùmiàn', 'negative', '부정적인', pos.adj), W('富裕', 'fùyù', 'prosperous; to make prosperous', '부유한', pos.adj), W('赋予', 'fùyǔ', 'to endow; to entrust', '부여하다', pos.verb), W('该', 'gāi', 'this; the above-mentioned', '해당의', pos.adj), W('改编', 'gǎibiān', 'to adapt; to rearrange', '각색하다', pos.verb)],
    listen: [P('请查收附件。', 'Qǐng cháshōu fùjiàn.', 'Please check the attachment.', '첨부 파일을 확인해 주세요.'), P('这部电影改编自一本小说。', 'Zhè bù diànyǐng gǎibiān zì yì běn xiǎoshuō.', 'This film is adapted from a novel.', '이 영화는 소설을 각색한 작품이에요.')],
    builds: [build('Please check the attachment in this email.', '이 이메일의 첨부 파일을 확인해 주세요.', ['请', '查看', '这封邮件', '的', '附件', '。'], ['负面', '赋予'])],
    fill: fill(['该公司决定', null, '员工更多的权利。'], ['赋予'], ['改编', '负面']),
    bubble: P('这个结果有负面影响。', 'Zhège jiéguǒ yǒu fùmiàn yǐngxiǎng.', 'This result has a negative impact.', '이 결과는 부정적인 영향이 있어요.'),
    dialogue: [A('这部剧是原创的吗？', 'Zhè bù jù shì yuánchuàng de ma?', 'Is this show an original?', '이 드라마는 오리지널인가요?'), B('不是，它是改编的，该作品的原著很有名。我把资料作为附件发给你，里面既有负面评价，也有好评。', 'Bú shì, tā shì gǎibiān de, gāi zuòpǐn de yuánzhù hěn yǒumíng. Wǒ bǎ zīliào zuòwéi fùjiàn fā gěi nǐ, lǐmiàn jì yǒu fùmiàn píngjià, yě yǒu hǎopíng.', 'No, it is an adaptation, and the original work of this piece is very famous. I sent the materials to you as an attachment, and there are both negative reviews and good ones.', '아니요, 각색한 작품이에요. 원작이 아주 유명해요. 자료는 첨부 파일로 보냈고, 부정적인 평가도 있고 좋은 평가도 있어요.')],
    q: g('What did B send A?', 'B는 A에게 무엇을 보냈나요?'),
    speaks: [speak(['这份附件很重要。'], 'Zhè fèn fùjiàn hěn zhòngyào.', 'This attachment is very important.', '이 첨부 파일은 아주 중요해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('附件', 'attachment; appendix', '첨부 파일'), N('负面', 'negative', '부정적인'), N('富裕', 'prosperous; to make prosperous', '부유한'), N('赋予', 'to endow; to entrust', '부여하다'), N('该', 'this; the above-mentioned', '해당의'), N('改编', 'to adapt; to rearrange', '각색하다')] }] },

  /* 70 */ { week: 70, title: g('Transform, probability, liver, simply, awkward, drought', '개조하다, 확률, 간, 차라리, 어색한, 가뭄의'), chapterTitle: '改造',
    words: [W('改造', 'gǎizào', 'to transform; to reform', '개조하다', pos.verb), W('概率', 'gàilǜ', 'probability', '확률'), W('肝', 'gān', 'liver', '간'), W('干脆', 'gāncuì', 'direct; simply; might as well', '차라리', pos.adv), W('尴尬', 'gāngà', 'awkward; embarrassed', '어색한', pos.adj), W('干旱', 'gānhàn', 'arid; dry; drought', '가뭄의', pos.adj)],
    listen: [P('这个方案成功的概率很高。', 'Zhège fāng’àn chénggōng de gàilǜ hěn gāo.', 'This plan has a high probability of success.', '이 방안이 성공할 확률이 높아요.'), P('气氛有点尴尬。', 'Qìfēn yǒudiǎn gāngà.', 'The mood is a bit awkward.', '분위기가 조금 어색해요.')],
    builds: [build('The probability of rain is high.', '비가 올 확률이 높아요.', ['下雨', '的', '概率', '很高', '。'], ['干旱', '改造'])],
    fill: fill(['我们要', null, '这栋老房子。'], ['改造'], ['肝', '干旱']),
    bubble: P('我们干脆重新开始吧。', 'Wǒmen gāncuì chóngxīn kāishǐ ba.', 'Let’s just start over.', '차라리 다시 시작하죠.'),
    dialogue: [A('这个地区为什么这几年农作物减产？', 'Zhège dìqū wèishénme zhè jǐ nián nóngzuòwù jiǎnchǎn?', 'Why have crop yields dropped in this area in recent years?', '이 지역은 왜 요 몇 년 농작물 생산이 줄었나요?'), B('因为干旱很严重。我们正在改造灌溉系统。说实话，要是还不行，我干脆换个地方种，不然场面太尴尬了。', 'Yīnwèi gānhàn hěn yánzhòng. Wǒmen zhèngzài gǎizào guàngài xìtǒng. Shuō shíhuà, yàoshi hái bù xíng, wǒ gāncuì huàn ge dìfang zhòng, bùrán chǎngmiàn tài gāngà le.', 'Because the drought is severe. We are reforming the irrigation system. To be honest, if it still does not work, I will simply move and plant somewhere else, otherwise the situation would be too awkward.', '가뭄이 심해서 지금 관개 시스템을 개선하고 있어요. 솔직히 그래도 안 되면 차라리 다른 곳에 가서 심을 거예요. 그렇지 않으면 상황이 너무 어색해져요.')],
    q: g('What are they doing about the drought?', '가뭄에 대해 무엇을 하고 있나요?'),
    speaks: [speak(['我们要改造这个系统。'], 'Wǒmen yào gǎizào zhège xìtǒng.', 'We need to transform this system.', '우리는 이 시스템을 개선해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('改造', 'to transform; to reform', '개조하다'), N('概率', 'probability', '확률'), N('肝', 'liver', '간'), N('干脆', 'direct; simply; might as well', '차라리'), N('尴尬', 'awkward; embarrassed', '어색한'), N('干旱', 'arid; dry; drought', '가뭄의')] }] },
];
