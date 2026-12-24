// HSK 6 exam prep, part N: lessons 131–140 (HSK 3.0 Level 6, words 4381–4440 in list order).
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

export const HSK6N: Lesson[] = [
  /* 131 */ { week: 131, title: g('Subject, science popularization, tasty, pitiful, long for, feasible', '과목, 과학 대중화, 맛있는, 불쌍한, 갈망하다, 실행 가능한'), chapterTitle: '科目',
    words: [W('科目', 'kēmù', 'academic subject', '과목'), W('科普', 'kēpǔ', 'to popularize science', '과학 대중화', pos.verb), W('可口', 'kěkǒu', 'tasty; delicious', '맛있는', pos.adj), W('可怜', 'kělián', 'pitiful', '불쌍한', pos.adj), W('渴望', 'kěwàng', 'to long for', '갈망하다', pos.verb), W('可行', 'kěxíng', 'feasible', '실행 가능한', pos.adj)],
    listen: [P('数学是我最喜欢的科目。', 'Shùxué shì wǒ zuì xǐhuan de kēmù.', 'Math is my favorite subject.', '수학은 제가 가장 좋아하는 과목이에요.'), P('这个方案可行吗？', 'Zhège fāng’àn kěxíng ma?', 'Is this plan feasible?', '이 방안은 실행 가능한가요?')],
    builds: [build('This food is very tasty.', '이 음식은 아주 맛있어요.', ['这道菜', '很', '可口', '。'], ['科普', '可怜'])],
    fill: fill(['他很', null, '这次的机会。'], ['渴望'], ['可行', '可怜']),
    bubble: P('我们要做科普活动。', 'Wǒmen yào zuò kēpǔ huódòng.', 'We will hold a science outreach event.', '우리는 과학 대중화 행사를 할 거예요.'),
    dialogue: [A('你的科目成绩怎么样？', 'Nǐ de kēmù chéngjì zěnmeyàng?', 'How are your grades in your subjects?', '과목 성적은 어때요?'), B('我的科普课很有意思，老师做的菜也很可口。我渴望参加竞赛，我们的方案也可行。', 'Wǒ de kēpǔ kè hěn yǒu yìsi, lǎoshī zuò de cài yě hěn kěkǒu. Wǒ kěwàng cānjiā jìngsài, wǒmen de fāng’àn yě kěxíng.', 'My science outreach class is interesting, and the teacher’s dishes are also delicious. I long to join the competition, and our plan is feasible too.', '과학 대중화 수업이 재밌고 선생님 요리도 맛있어요. 대회에 나가고 싶고 우리 방안도 실행할 수 있어요.')],
    q: g('What does B long to do?', 'B는 무엇을 하고 싶어 하나요?'),
    speaks: [speak(['这个想法很可行。'], 'Zhège xiǎngfǎ hěn kěxíng.', 'This idea is very feasible.', '이 생각은 실행 가능해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('科目', 'academic subject', '과목'), N('科普', 'to popularize science', '과학 대중화'), N('可口', 'tasty; delicious', '맛있는'), N('可怜', 'pitiful', '불쌍한'), N('渴望', 'to long for', '갈망하다'), N('可行', 'feasible', '실행 가능한')] }] },

  /* 132 */ { week: 132, title: g('Passenger bus, research topic, willing, fear, vacant land, free time', '버스, 과제, 기꺼이 하다, 두려움, 빈터, 한가한 시간'), chapterTitle: '客车',
    words: [W('客车', 'kèchē', 'passenger bus', '버스'), W('课题', 'kètí', 'research topic', '과제'), W('肯', 'kěn', 'to be willing to', '기꺼이 하다', pos.verb), W('恐惧', 'kǒngjù', 'fear', '두려움', pos.noun), W('空地', 'kòngdì', 'vacant land', '빈터'), W('空闲', 'kòngxián', 'free time', '한가한', pos.adj)],
    listen: [P('这辆客车去机场。', 'Zhè liàng kèchē qù jīchǎng.', 'This bus goes to the airport.', '이 버스는 공항에 가요.'), P('他肯帮我。', 'Tā kěn bāng wǒ.', 'He is willing to help me.', '그는 기꺼이 나를 도와줘요.')],
    builds: [build('This research topic is very important.', '이 연구 과제는 아주 중요해요.', ['这个', '课题', '很', '重要', '。'], ['空地', '恐惧'])],
    fill: fill(['工厂旁边有一块', null, '。'], ['空地'], ['客车', '空闲']),
    bubble: P('他很恐惧黑夜。', 'Tā hěn kǒngjù hēiyè.', 'He is very afraid of the dark.', '그는 밤을 아주 무서워해요.'),
    dialogue: [A('你周末空闲吗？', 'Nǐ zhōumò kòngxián ma?', 'Are you free this weekend?', '주말에 한가해요?'), B('有空。我们研究组的课题快做完了。我肯陪你去看那块空地，因为我们要在那里建一个新站，客车也能过去。', 'Yǒu kòng. Wǒmen yánjiūzǔ de kètí kuài zuò wán le. Wǒ kěn péi nǐ qù kàn nà kuài kòngdì, yīnwèi wǒmen yào zài nàlǐ jiàn yí ge xīn zhàn, kèchē yě néng guòqù.', 'I am free. Our research group’s topic is almost finished. I am willing to go with you to see that vacant land, because we will build a new station there, and passenger buses can get there too.', '시간 있어요. 우리 연구팀 과제는 거의 끝나가요. 그 빈터를 같이 보러 갈게요. 거기에 새 정류장을 지을 예정이라 버스도 갈 수 있어요.')],
    q: g('What will be built on the vacant land?', '빈터에는 무엇을 지을 예정인가요?'),
    speaks: [speak(['我不肯放弃这个课题。'], 'Wǒ bù kěn fàngqì zhège kètí.', 'I am not willing to give up this topic.', '이 과제를 포기하고 싶지 않아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('客车', 'passenger bus', '버스'), N('课题', 'research topic', '과제'), N('肯', 'to be willing to', '기꺼이 하다'), N('恐惧', 'fear', '두려움'), N('空地', 'vacant land', '빈터'), N('空闲', 'free time', '한가한')] }] },

  /* 133 */ { week: 133, title: g('Texture, slogan, oral cavity, verbal, fasten, dull', '식감, 구호, 구강, 구두의, 채우다, 지루한'), chapterTitle: '口感',
    words: [W('口感', 'kǒugǎn', 'mouthfeel; texture', '식감'), W('口号', 'kǒuhào', 'slogan', '구호'), W('口腔', 'kǒuqiāng', 'oral cavity', '구강'), W('口头', 'kǒutóu', 'oral; verbal', '구두의', pos.adj), W('扣', 'kòu', 'to fasten', '채우다', pos.verb), W('枯燥', 'kūzào', 'dull', '지루한', pos.adj)],
    listen: [P('这块饼的口感很好。', 'Zhè kuài bǐng de kǒugǎn hěn hǎo.', 'The texture of this cake is very good.', '이 빵은 식감이 아주 좋아요.'), P('大家在喊口号。', 'Dàjiā zài hǎn kǒuhào.', 'Everyone is shouting slogans.', '모두 구호를 외치고 있어요.')],
    builds: [build('Please fasten your seat belt.', '안전벨트를 채워 주세요.', ['请', '扣好', '安全带', '。'], ['口腔', '枯燥'])],
    fill: fill(['这项工作有点', null, '，每天都一样。'], ['枯燥'], ['口头', '扣']),
    bubble: P('请做一个口头报告。', 'Qǐng zuò yí ge kǒutóu bàogào.', 'Please give an oral report.', '구두 보고를 해 주세요.'),
    dialogue: [A('新产品的口感怎么样？', 'Xīn chǎnpǐn de kǒugǎn zěnmeyàng?', 'How does the new product taste?', '신제품 식감은 어때요?'), B('口感很好，口腔里很清爽。宣传口号我们也换了。工作虽然有点枯燥，但是我们按时扣好每一个包装。', 'Kǒugǎn hěn hǎo, kǒuqiāng lǐ hěn qīngshuǎng. Xuānchuán kǒuhào wǒmen yě huàn le. Gōngzuò suīrán yǒudiǎn kūzào, dànshì wǒmen ànshí kòuhǎo měi yí ge bāozhuāng.', 'The texture is very good, and it feels refreshing in the mouth. We have also changed the promotional slogan. Although the work is a bit dull, we fasten every package on time.', '식감이 좋고 입안이 상쾌해요. 홍보 구호도 바꿨어요. 일이 조금 지루하긴 하지만 포장은 제때 하나하나 잘 마무리하고 있어요.')],
    q: g('What did they change?', '무엇을 바꿨나요?'),
    speaks: [speak(['请把扣子扣好。'], 'Qǐng bǎ kòuzi kòu hǎo.', 'Please fasten your buttons.', '단추를 잘 채워 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('口感', 'mouthfeel; texture', '식감'), N('口号', 'slogan', '구호'), N('口腔', 'oral cavity', '구강'), N('口头', 'oral; verbal', '구두의'), N('扣', 'to fasten', '채우다'), N('枯燥', 'dull', '지루한')] }] },

  /* 134 */ { week: 134, title: g('Cool, praise, praise, exaggerated, accountant, quick', '멋진, 칭찬하다, 칭찬하다, 과장된, 회계사, 신속한'), chapterTitle: '酷',
    words: [W('酷', 'kù', 'cool', '멋진', pos.adj), W('夸', 'kuā', 'to praise', '칭찬하다', pos.verb), W('夸奖', 'kuājiǎng', 'to praise', '칭찬하다', pos.verb), W('夸张', 'kuāzhāng', 'exaggerated', '과장된', pos.adj), W('会计', 'kuàijì', 'accountant', '회계사'), W('快捷', 'kuàijié', 'quick', '신속한', pos.adj)],
    listen: [P('这个设计很酷。', 'Zhège shèjì hěn kù.', 'This design is very cool.', '이 디자인은 아주 멋져요.'), P('老师夸奖了他的作业。', 'Lǎoshī kuājiǎng le tā de zuòyè.', 'The teacher praised his homework.', '선생님이 그의 숙제를 칭찬했어요.')],
    builds: [build('Our service is very fast.', '우리 서비스는 아주 신속해요.', ['我们的', '服务', '很', '快捷', '。'], ['会计', '夸张'])],
    fill: fill(['我的', null, '负责管理账目。'], ['会计'], ['夸奖', '酷']),
    bubble: P('他的描述很夸张。', 'Tā de miáoshù hěn kuāzhāng.', 'His description is very exaggerated.', '그의 설명은 아주 과장돼요.'),
    dialogue: [A('你觉得他的表现怎么样？', 'Nǐ juéde tā de biǎoxiàn zěnmeyàng?', 'How do you think his performance was?', '그의 실력은 어땠다고 생각해요?'), B('很酷！大家都夸他。不过有些媒体说得太夸张了。会计还说，他的收入结算也很快捷。', 'Hěn kù! Dàjiā dōu kuā tā. Búguò yǒuxiē méitǐ shuō de tài kuāzhāng le. Kuàijì hái shuō, tā de shōurù jiésuàn yě hěn kuàijié.', 'Very cool! Everyone praises him. But some media exaggerated it too much. The accountant also said that his income settlement is very quick.', '정말 멋있어요! 다들 칭찬해요. 다만 일부 매체는 너무 과장했어요. 회계사도 그의 수입 정산이 아주 신속하다고 했어요.')],
    q: g('What did the accountant say?', '회계사는 무엇이라고 말했나요?'),
    speaks: [speak(['你的方法很快捷。'], 'Nǐ de fāngfǎ hěn kuàijié.', 'Your method is very quick.', '당신의 방법은 아주 빨라요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('酷', 'cool', '멋진'), N('夸', 'to praise', '칭찬하다'), N('夸奖', 'to praise', '칭찬하다'), N('夸张', 'exaggerated', '과장된'), N('会计', 'accountant', '회계사'), N('快捷', 'quick', '신속한')] }] },

  /* 135 */ { week: 135, title: g('Sum of money, style, run a deficit, trouble, expand, leave out', '금액, 스타일, 적자가 나다, 곤란하게 하다, 확장하다, 빠뜨리다'), chapterTitle: '款',
    words: [W('款', 'kuǎn', 'sum of money; style', '금액', pos.mw), W('款式', 'kuǎnshì', 'style; design', '스타일'), W('亏损', 'kuīsǔn', 'to run a deficit', '적자가 나다', pos.verb), W('困扰', 'kùnrǎo', 'to trouble', '곤란하게 하다', pos.verb), W('扩展', 'kuòzhǎn', 'to expand', '확장하다', pos.verb), W('落', 'là', 'to leave out', '빠뜨리다', pos.verb)],
    listen: [P('这一款衣服很流行。', 'Zhè yì kuǎn yīfu hěn liúxíng.', 'This style of clothing is very popular.', '이 스타일 옷은 아주 유행이에요.'), P('公司去年亏损了。', 'Gōngsī qùnián kuīsǔn le.', 'The company ran a deficit last year.', '회사는 작년에 적자를 봤어요.')],
    builds: [build('The company plans to expand its business.', '회사는 사업을 확장할 계획이에요.', ['公司', '计划', '扩展', '业务', '。'], ['款式', '落'])],
    fill: fill(['这个困难一直在', null, '我们。'], ['困扰'], ['亏损', '扩展']),
    bubble: P('不要落下任何一步。', 'Bú yào làxià rènhé yí bù.', 'Do not leave out a single step.', '한 단계도 빠뜨리지 마세요.'),
    dialogue: [A('这家店为什么亏损？', 'Zhè jiā diàn wèishénme kuīsǔn?', 'Why is this shop running a deficit?', '이 가게는 왜 적자예요?'), B('款式不多，又不愿意扩展店面。成本困扰着我们。现在要把每个环节都检查一遍，别落下问题。', 'Kuǎnshì bù duō, yòu bú yuànyì kuòzhǎn diànmiàn. Chéngběn kùnrǎo zhe wǒmen. Xiànzài yào bǎ měi ge huánjié dōu jiǎnchá yí biàn, bié làxià wèntí.', 'There are not many styles, and they are unwilling to expand the store. Costs keep troubling us. Now we must check every link again so that no problem is left out.', '디자인 종류가 많지 않고, 매장 확장도 하지 않았어요. 비용 문제가 계속 우리를 괴롭혀요. 이제 모든 단계를 다시 점검해서 문제를 놓치지 않아야 해요.')],
    q: g('What is troubling them?', '무엇이 그들을 괴롭히나요?'),
    speaks: [speak(['这一款商品很热门。'], 'Zhè yì kuǎn shāngpǐn hěn rèmén.', 'This product is very popular.', '이 상품은 아주 인기가 많아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('款', 'sum of money; style', '금액'), N('款式', 'style; design', '스타일'), N('亏损', 'to run a deficit', '적자가 나다'), N('困扰', 'to trouble', '곤란하게 하다'), N('扩展', 'to expand', '확장하다'), N('落', 'to leave out', '빠뜨리다')] }] },

  /* 136 */ { week: 136, title: g('Chili, particle, arrive, dealings, blame, block', '고추, 어기사, 도래하다, 왕래하다, 탓하다, 막다'), chapterTitle: '辣椒',
    words: [W('辣椒', 'làjiāo', 'hot pepper; chili', '고추'), W('啦', 'la', 'sentence-ending particle showing excitement', '어기사', pos.interj), W('来临', 'láilín', 'to arrive; to approach', '도래하다', pos.verb), W('来往', 'láiwǎng', 'to come and go; to have dealings', '왕래하다', pos.verb), W('赖', 'lài', 'to blame', '탓하다', pos.verb), W('拦', 'lán', 'to block', '막다', pos.verb)],
    listen: [P('这道菜加了很多辣椒。', 'Zhè dào cài jiā le hěn duō làjiāo.', 'This dish has a lot of chili.', '이 요리에는 고추가 많이 들어갔어요.'), P('春天来临了！', 'Chūntiān láilín le!', 'Spring has arrived!', '봄이 왔어요!')],
    builds: [build('Do not block the road.', '길을 막지 마세요.', ['不要', '拦', '在', '路上', '。'], ['赖', '辣椒'])],
    fill: fill(['这两家公司一直有', null, '。'], ['来往'], ['来临', '赖']),
    bubble: P('好啦，我们走吧！', 'Hǎo la, wǒmen zǒu ba!', 'Alright, let’s go!', '좋아, 가자!'),
    dialogue: [A('你们为什么生气？', 'Nǐmen wèishénme shēngqì?', 'Why are you angry?', '왜 화가 났어요?'), B('他总是赖别人，还拦着我们说话。我们和他一直没什么来往。不过新的合作机会快来临了，啦，大家一起努力吧。', 'Tā zǒngshì lài biérén, hái lán zhe wǒmen shuōhuà. Wǒmen hé tā yìzhí méi shénme láiwǎng. Búguò xīn de hézuò jīhuì kuài láilín le, la, dàjiā yìqǐ nǔlì ba.', 'He always blames others, and he even blocks us from talking. We have had little dealings with him. But a new cooperation opportunity is about to arrive, so let’s all work hard together.', '그는 늘 남 탓만 하고 말도 못 하게 막아요. 우리는 그와 왕래가 별로 없었어요. 그래도 새 협력 기회가 곧 와요. 다 같이 힘내요!')],
    q: g('What is coming?', '무엇이 다가오고 있나요?'),
    speaks: [speak(['请别拦着我。'], 'Qǐng bié lán zhe wǒ.', 'Please do not block me.', '저를 막지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('辣椒', 'hot pepper; chili', '고추'), N('啦', 'sentence-ending particle showing excitement', '어기사'), N('来临', 'to arrive; to approach', '도래하다'), N('来往', 'to come and go; to have dealings', '왕래하다'), N('赖', 'to blame', '탓하다'), N('拦', 'to block', '막다')] }] },

  /* 137 */ { week: 137, title: g('Fence, orchid, rotten, wolf, read aloud, prison', '울타리, 난초, 썩은, 늑대, 낭독하다, 감옥'), chapterTitle: '栏',
    words: [W('栏', 'lán', 'fence; railing', '울타리'), W('兰花', 'lánhuā', 'orchid', '난초'), W('烂', 'làn', 'rotten', '썩은', pos.adj), W('狼', 'láng', 'wolf', '늑대'), W('朗读', 'lǎngdú', 'to read aloud', '낭독하다', pos.verb), W('牢', 'láo', 'prison', '감옥')],
    listen: [P('请不要翻越栏杆。', 'Qǐng bú yào fānyuè lángān.', 'Please do not climb over the railing.', '난간을 넘지 마세요.'), P('老师让我们朗读课文。', 'Lǎoshī ràng wǒmen lǎngdú kèwén.', 'The teacher asked us to read the text aloud.', '선생님이 우리에게 본문을 낭독하라고 했어요.')],
    builds: [build('Please read the passage aloud.', '지문을 소리 내어 읽어 주세요.', ['请', '朗读', '这段', '文字', '。'], ['狼', '牢'])],
    fill: fill(['这个', null, '水果已经坏了。'], ['烂'], ['狼', '兰花']),
    bubble: P('客厅里摆着兰花。', 'Kètīng lǐ bǎi zhe lánhuā.', 'Orchids are on display in the living room.', '거실에 난초가 놓여 있어요.'),
    dialogue: [A('你们的课程讲得怎么样？', 'Nǐmen de kèchéng jiǎng de zěnmeyàng?', 'How is your course going?', '수업은 어때요?'), B('大家在朗读课文，有人讲狼的故事，还有人讲囚犯在牢里的经历。窗边的兰花很好看，但有一盆已经烂了。', 'Dàjiā zài lǎngdú kèwén, yǒu rén jiǎng láng de gùshi, hái yǒu rén jiǎng qiúfàn zài láo lǐ de jīnglì. Chuāngbiān de lánhuā hěn hǎokàn, dàn yǒu yì pén yǐjīng làn le.', 'Everyone is reading the text aloud. Someone tells a story about a wolf, and someone else talks about a prisoner’s experience in jail. The orchids by the window look nice, but one pot has already rotted.', '다들 본문을 낭독하고 있어요. 어떤 사람은 늑대 이야기를 하고, 또 어떤 사람은 감옥에 갇힌 사람의 경험을 얘기해요. 창가의 난초는 예쁜데 한 화분은 이미 썩었어요.')],
    q: g('Which orchid has rotted?', '어느 난초가 썩었나요?'),
    speaks: [speak(['这块肉已经烂了。'], 'Zhè kuài ròu yǐjīng làn le.', 'This piece of meat has already gone bad.', '이 고기는 이미 상했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('栏', 'fence; railing', '울타리'), N('兰花', 'orchid', '난초'), N('烂', 'rotten', '썩은'), N('狼', 'wolf', '늑대'), N('朗读', 'to read aloud', '낭독하다'), N('牢', 'prison', '감옥')] }] },

  /* 138 */ { week: 138, title: g('Labor force, honest, rat, elderly lady, be happy to, thunder', '노동력, 성실한, 쥐, 할머니, 기꺼이 ~하다, 천둥'), chapterTitle: '劳动力',
    words: [W('劳动力', 'láodònglì', 'labor force', '노동력'), W('老实', 'lǎoshi', 'honest; sincere', '성실한', pos.adj), W('老鼠', 'lǎoshǔ', 'rat; mouse', '쥐'), W('老太太', 'lǎotàitai', 'elderly lady', '할머니'), W('乐于', 'lèyú', 'to be happy to', '기꺼이 ~하다', pos.verb), W('雷', 'léi', 'thunder', '천둥')],
    listen: [P('村里缺少劳动力。', 'Cūn lǐ quēshǎo láodònglì.', 'The village lacks labor.', '마을에는 노동력이 부족해요.'), P('远处传来了雷声。', 'Yuǎnchù chuán lái le léishēng.', 'Thunder rumbled in the distance.', '멀리서 천둥소리가 들려와요.')],
    builds: [build('The old lady is very honest.', '그 할머니는 아주 성실해요.', ['那位', '老太太', '很', '老实', '。'], ['老鼠', '雷'])],
    fill: fill(['他很', null, '地帮助邻居。'], ['乐于'], ['老实', '雷']),
    bubble: P('房间里有一只老鼠。', 'Fángjiān lǐ yǒu yì zhī lǎoshǔ.', 'There is a rat in the room.', '방에 쥐가 한 마리 있어요.'),
    dialogue: [A('你们农场为什么招工？', 'Nǐmen nóngchǎng wèishénme zhāogōng?', 'Why is your farm hiring?', '농장에서 왜 사람을 뽑아요?'), B('缺少劳动力。老太太说，她乐于帮忙，人也很老实。前几天还有雷雨，老鼠都跑到了仓库里。', 'Quēshǎo láodònglì. Lǎotàitai shuō, tā lèyú bāngmáng, rén yě hěn lǎoshi. Qián jǐ tiān hái yǒu léiyǔ, lǎoshǔ dōu pǎo dào le cāngkù lǐ.', 'We are short of labor. The elderly lady says she is happy to help, and she is also honest. A few days ago there was a thunderstorm, and the rats all ran into the warehouse.', '일손이 부족해요. 할머니께서 기꺼이 도와주신다고 했고 성실하세요. 며칠 전 뇌우가 와서 쥐들이 창고로 다 들어갔어요.')],
    q: g('Where did the rats run?', '쥐들은 어디로 뛰어갔나요?'),
    speaks: [speak(['我乐于帮助大家。'], 'Wǒ lèyú bāngzhù dàjiā.', 'I am happy to help everyone.', '저는 기꺼이 모두를 도와요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('劳动力', 'labor force', '노동력'), N('老实', 'honest; sincere', '성실한'), N('老鼠', 'rat; mouse', '쥐'), N('老太太', 'elderly lady', '할머니'), N('乐于', 'to be happy to', '기꺼이 ~하다'), N('雷', 'thunder', '천둥')] }] },

  /* 139 */ { week: 139, title: g('Category, reason, personal finance, sciences, philosophy, rational', '범주, 이치, 재테크하다, 이과, 이념, 이성적인'), chapterTitle: '类别',
    words: [W('类别', 'lèibié', 'category', '범주'), W('理', 'lǐ', 'reason; logic', '이치'), W('理财', 'lǐcái', 'to manage finances', '재테크하다', pos.verb), W('理科', 'lǐkē', 'the sciences', '이과'), W('理念', 'lǐniàn', 'guiding philosophy', '이념'), W('理性', 'lǐxìng', 'rational', '이성적인', pos.adj)],
    listen: [P('这些书属于哪个类别？', 'Zhèxiē shū shǔyú nǎge lèibié?', 'Which category do these books belong to?', '이 책들은 어느 범주에 속하나요?'), P('他的话很有道理。', 'Tā de huà hěn yǒu dàolǐ.', 'His words make a lot of sense.', '그의 말은 아주 일리가 있어요.')],
    builds: [build('Please make your decision rationally.', '이성적으로 결정해 주세요.', ['请', '理性', '地', '做决定', '。'], ['理财', '理科'])],
    fill: fill(['这所学校的', null, '很先进。'], ['理念'], ['类别', '理财']),
    bubble: P('他很擅长理财。', 'Tā hěn shàncháng lǐcái.', 'He is very good at managing finances.', '그는 재테크를 아주 잘해요.'),
    dialogue: [A('你为什么选理科？', 'Nǐ wèishénme xuǎn lǐkē?', 'Why did you choose the sciences?', '왜 이과를 선택했어요?'), B('我觉得理性的思考很重要。这个类别的课题都讲道理，而且理念也很先进。以后我还打算学一点理财。', 'Wǒ juéde lǐxìng de sīkǎo hěn zhòngyào. Zhège lèibié de kètí dōu jiǎng dàolǐ, érqiě lǐniàn yě hěn xiānjìn. Yǐhòu wǒ hái dǎsuan xué yìdiǎn lǐcái.', 'I think rational thinking is very important. Topics in this category all follow logic, and the guiding philosophy is advanced. Later I also plan to learn a bit about managing finances.', '이성적인 사고가 중요하다고 생각해요. 이 범주의 과제들은 모두 이치에 맞고 이념도 앞서 있어요. 나중에는 재테크도 조금 배울 생각이에요.')],
    q: g('What does B plan to learn later?', 'B는 나중에 무엇을 배울 계획인가요?'),
    speaks: [speak(['这个理论很有道理。'], 'Zhège lǐlùn hěn yǒu dàolǐ.', 'This theory makes a lot of sense.', '이 이론은 아주 일리가 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('类别', 'category', '범주'), N('理', 'reason; logic', '이치'), N('理财', 'to manage finances', '재테크하다'), N('理科', 'the sciences', '이과'), N('理念', 'guiding philosophy', '이념'), N('理性', 'rational', '이성적인')] }] },

  /* 140 */ { week: 140, title: g('Stand, grain, standpoint, strength, go through, over the years', '세우다, 알갱이, 입장, 강도, 겪다, 역대'), chapterTitle: '立',
    words: [W('立', 'lì', 'to stand; to set up', '세우다', pos.verb), W('粒', 'lì', 'grain', '알갱이', pos.mw), W('立场', 'lìchǎng', 'standpoint', '입장'), W('力度', 'lìdù', 'strength', '강도'), W('历经', 'lìjīng', 'to go through', '겪다', pos.verb), W('历年', 'lìnián', 'over the years', '역대', pos.adv)],
    listen: [P('请立一块牌子。', 'Qǐng lì yí kuài páizi.', 'Please set up a sign.', '팻말을 세워 주세요.'), P('一粒米也不要浪费。', 'Yí lì mǐ yě bú yào làngfèi.', 'Do not waste even a single grain of rice.', '쌀 한 톨도 낭비하지 마세요.')],
    builds: [build('Our position is clear.', '우리의 입장은 분명해요.', ['我们的', '立场', '很', '明确', '。'], ['粒', '力度'])],
    fill: fill(['这个政策的', null, '很大。'], ['力度'], ['立场', '历年']),
    bubble: P('他历经了很多困难。', 'Tā lìjīng le hěn duō kùnnan.', 'He went through many difficulties.', '그는 많은 어려움을 겪었어요.'),
    dialogue: [A('你们这次为什么要表态？', 'Nǐmen zhè cì wèishénme yào biǎotài?', 'Why do you need to take a stand this time?', '이번엔 왜 입장을 밝혀야 해요?'), B('我们历经多次讨论，立场终于清楚了。历年的数据表明，支持力度一直在增加。每一粒数据我们都要仔细核对。', 'Wǒmen lìjīng duō cì tǎolùn, lìchǎng zhōngyú qīngchu le. Lìnián de shùjù biǎomíng, zhīchí lìdù yìzhí zài zēngjiā. Měi yí lì shùjù wǒmen dōu yào zǐxì héduì.', 'After many discussions, our standpoint is finally clear. Data over the years show that the strength of support has kept increasing. We must check every single data point carefully.', '여러 번 토론을 거쳐서 입장이 마침내 분명해졌어요. 역대 데이터를 보면 지지 강도가 계속 커지고 있어요. 데이터 하나하나를 꼼꼼히 확인해야 해요.')],
    q: g('What has kept increasing?', '무엇이 계속 늘고 있나요?'),
    speaks: [speak(['我们要立场坚定。'], 'Wǒmen yào lìchǎng jiāndìng.', 'We must be firm in our standpoint.', '우리는 입장이 확고해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('立', 'to stand; to set up', '세우다'), N('粒', 'grain', '알갱이'), N('立场', 'standpoint', '입장'), N('力度', 'strength', '강도'), N('历经', 'to go through', '겪다'), N('历年', 'over the years', '역대')] }] },
];
