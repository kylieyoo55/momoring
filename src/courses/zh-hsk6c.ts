// HSK 6 exam prep, part C: lessons 21–30 (HSK 3.0 Level 6, words 3721–3780 in list order).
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

export const HSK6C: Lesson[] = [
  /* 21 */ { week: 21, title: g('Tear down, produce, place of origin, intestines, length, routine', '철거하다, 생산하다, 산지, 장, 길이, 일상적인'), chapterTitle: '拆除',
    words: [W('拆除', 'chāichú', 'to tear down; to demolish', '철거하다', pos.verb), W('产出', 'chǎnchū', 'to produce; to turn out', '생산하다', pos.verb), W('产地', 'chǎndì', 'place of origin', '산지'), W('肠', 'cháng', 'intestines', '장'), W('长短', 'chángduǎn', 'length', '길이'), W('常规', 'chángguī', 'routine; conventional', '일상적인, 통상의', pos.adj)],
    listen: [P('这座旧楼要拆除。', 'Zhè zuò jiù lóu yào chāichú.', 'This old building will be torn down.', '이 낡은 건물은 철거할 예정이에요.'), P('这个工厂每年产出很多零件。', 'Zhège gōngchǎng měi nián chǎnchū hěn duō língjiàn.', 'This factory produces many parts every year.', '이 공장은 매년 많은 부품을 생산해요.')],
    builds: [build('The origin of this tea is Yunnan.', '이 차의 산지는 윈난이에요.', ['这种茶', '的', '产地', '是', '云南', '。'], ['肠', '常规'])],
    fill: fill(['这栋楼下周要', null, '。'], ['拆除'], ['常规', '肠']),
    bubble: P('这条路的长短不一样。', 'Zhè tiáo lù de chángduǎn bù yíyàng.', 'The lengths of this road are not the same.', '이 길의 길이는 제각각이에요.'),
    dialogue: [A('这批货什么时候能出来？', 'Zhè pī huò shénme shíhou néng chūlái?', 'When will this batch of goods be ready?', '이 화물은 언제 나올 수 있어요?'), B('按常规流程，原料的产地确认后，我们就能安排生产。你放心。', 'Àn chángguī liúchéng, yuánliào de chǎndì quèrèn hòu, wǒmen jiù néng ānpái shēngchǎn. Nǐ fàngxīn.', 'Following the standard process, once the origin of the raw material is confirmed, we can arrange production. Don’t worry.', '정해진 절차대로 원료 산지가 확인되면 생산을 준비할 수 있어요. 걱정 마세요.')],
    q: g('When can the goods come out?', '화물은 언제 나올 수 있나요?'),
    speaks: [speak(['我的肠胃有点不舒服。'], 'Wǒ de chángwèi yǒudiǎn bù shūfu.', 'My stomach and intestines feel a bit unwell.', '속이 조금 불편해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('拆除', 'to tear down; to demolish', '철거하다'), N('产出', 'to produce; to turn out', '생산하다'), N('产地', 'place of origin', '산지'), N('肠', 'intestines', '장'), N('长短', 'length', '길이'), N('常规', 'routine; conventional', '일상적인, 통상의')] }] },

  /* 22 */ { week: 22, title: g('All year round, longevity, room temperature, number of showings, venue, arena', '일 년 내내, 장수, 상온, 상영 회차, 장소, 경기장'), chapterTitle: '常年',
    words: [W('常年', 'chángnián', 'all year round', '일 년 내내', pos.adv), W('长寿', 'chángshòu', 'long-lived; longevity', '장수하는', pos.adj), W('常温', 'chángwēn', 'room temperature', '상온'), W('场次', 'chǎngcì', 'number of showings; session', '회차'), W('场地', 'chǎngdì', 'venue; space', '장소'), W('场馆', 'chǎngguǎn', 'sports venue; arena', '경기장')],
    listen: [P('这里常年气温都很高。', 'Zhèli chángnián qìwēn dōu hěn gāo.', 'Temperatures here are high all year round.', '이곳은 일 년 내내 기온이 높아요.'), P('老人长寿是很多人的愿望。', 'Lǎorén chángshòu shì hěn duō rén de yuànwàng.', 'A long life for the elderly is many people’s wish.', '노인의 장수는 많은 사람의 바람이에요.')],
    builds: [build('Keep the milk at room temperature.', '우유는 상온에 보관하세요.', ['牛奶', '要', '放在', '常温', '下', '。'], ['场次', '场地'])],
    fill: fill(['这部电影今天有三个', null, '。'], ['场次'], ['场地', '常温']),
    bubble: P('我们的比赛场地在体育馆。', 'Wǒmen de bǐsài chǎngdì zài tǐyùguǎn.', 'Our competition venue is at the gym.', '우리 경기장소는 체육관이에요.'),
    dialogue: [A('明天的活动在哪里办？', 'Míngtiān de huódòng zài nǎlǐ bàn?', 'Where will tomorrow’s event be held?', '내일 행사는 어디서 해요?'), B('场地已经订好了，在市里的体育场馆。我们一共安排了两个场次，常年的客户都会来。', 'Chǎngdì yǐjīng dìng hǎo le, zài shì lǐ de tǐyù chǎngguǎn. Wǒmen yígòng ānpái le liǎng ge chǎngcì, chángnián de kèhù dōu huì lái.', 'The venue is already booked, at the city sports arena. We have arranged two sessions, and our long-term clients will all come.', '장소는 이미 예약했어요. 시내 체육관이에요. 회차는 두 번으로 잡았고, 오랜 고객들이 모두 올 거예요.')],
    q: g('How many sessions are there?', '회차는 몇 번인가요?'),
    speaks: [speak(['请保持常温保存。'], 'Qǐng bǎochí chángwēn bǎocún.', 'Please keep it at room temperature.', '상온에 보관해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('常年', 'all year round', '일 년 내내'), N('长寿', 'long-lived; longevity', '장수하는'), N('常温', 'room temperature', '상온'), N('场次', 'number of showings; session', '회차'), N('场地', 'venue; space', '장소'), N('场馆', 'sports venue; arena', '경기장')] }] },

  /* 23 */ { week: 23, title: g('Occasion, manufacturer, scene, spectacle, manufacturer, unobstructed', '자리, 제조사, 장면, 광경, 제조사, 원활한'), chapterTitle: '场合',
    words: [W('场合', 'chǎnghé', 'occasion; situation', '자리, 상황'), W('厂家', 'chǎngjiā', 'manufacturer', '제조사'), W('场景', 'chǎngjǐng', 'scene; setting', '장면'), W('场面', 'chǎngmiàn', 'scene; spectacle', '광경, 분위기'), W('厂商', 'chǎngshāng', 'manufacturer; producer', '제조사'), W('畅通', 'chàngtōng', 'unimpeded; smooth', '원활한', pos.adj)],
    listen: [P('这种场合要穿正式一点。', 'Zhè zhǒng chǎnghé yào chuān zhèngshì yìdiǎn.', 'On this kind of occasion, dress more formally.', '이런 자리에는 좀 더 격식 있게 입으세요.'), P('这条路现在畅通无阻。', 'Zhè tiáo lù xiànzài chàngtōng wú zǔ.', 'This road is now clear and unobstructed.', '이 길은 지금 막힘없이 뚫려 있어요.')],
    builds: [build('Many manufacturers attended the fair.', '많은 제조사가 박람회에 참가했어요.', ['很多', '厂家', '参加', '了', '展会', '。'], ['场面', '厂商'])],
    fill: fill(['这个', null, '的画面很感人。'], ['场景'], ['场面', '厂商']),
    bubble: P('现场的场面很热闹。', 'Xiànchǎng de chǎngmiàn hěn rènao.', 'The scene on site is very lively.', '현장 분위기가 아주 떠들썩해요.'),
    dialogue: [A('你们选哪家厂家合作？', 'Nǐmen xuǎn nǎ jiā chǎngjiā hézuò?', 'Which manufacturer will you work with?', '어느 제조사와 협력하세요?'), B('我们比较了几家厂商，最后选了一家。它们的交货很畅通，场面也稳定。这种场合下，我们更重视可靠。', 'Wǒmen bǐjiào le jǐ jiā chǎngshāng, zuìhòu xuǎn le yì jiā. Tāmen de jiāohuò hěn chàngtōng, chǎngmiàn yě wěndìng. Zhè zhǒng chǎnghé xià, wǒmen gèng zhòngshì kěkào.', 'We compared several manufacturers and finally chose one. Their delivery is smooth, and the situation is stable. On occasions like this, we value reliability more.', '여러 제조사를 비교해서 한 곳을 골랐어요. 납품이 원활하고 상황도 안정적이에요. 이런 자리에서는 신뢰성을 더 중시해요.')],
    q: g('What do they value most?', '그들이 가장 중시하는 것은 무엇인가요?'),
    speaks: [speak(['这个场合不适合大声说话。'], 'Zhège chǎnghé bú shìhé dàshēng shuōhuà.', 'This occasion is not suitable for speaking loudly.', '이런 자리에서는 큰 소리로 말하면 안 돼요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('场合', 'occasion; situation', '자리, 상황'), N('厂家', 'manufacturer', '제조사'), N('场景', 'scene; setting', '장면'), N('场面', 'scene; spectacle', '광경, 분위기'), N('厂商', 'manufacturer; producer', '제조사'), N('畅通', 'unimpeded; smooth', '원활한')] }] },

  /* 24 */ { week: 24, title: g('Sell well, copy, surpass, dynasty, trend, damp', '잘 팔리다, 베끼다, 넘어서다, 왕조, 유행, 습한'), chapterTitle: '畅销',
    words: [W('畅销', 'chàngxiāo', 'to sell well', '잘 팔리다', pos.verb), W('抄', 'chāo', 'to copy; to plagiarize', '베끼다', pos.verb), W('超越', 'chāoyuè', 'to surpass; to exceed', '넘어서다', pos.verb), W('朝代', 'cháodài', 'dynasty; reign', '왕조'), W('潮流', 'cháoliú', 'trend; tide', '유행'), W('潮湿', 'cháoshī', 'damp; moist', '습한', pos.adj)],
    listen: [P('这本书很畅销。', 'Zhè běn shū hěn chàngxiāo.', 'This book sells very well.', '이 책은 아주 잘 팔려요.'), P('我们要超越对手。', 'Wǒmen yào chāoyuè duìshǒu.', 'We must surpass our rivals.', '우리는 경쟁자를 넘어서야 해요.')],
    builds: [build('This style is the latest trend.', '이 스타일이 최신 유행이에요.', ['这种风格', '是', '最新的', '潮流', '。'], ['抄', '朝代'])],
    fill: fill(['中国的', null, '历史很长。'], ['朝代'], ['潮湿', '抄']),
    bubble: P('房间里很潮湿。', 'Fángjiān lǐ hěn cháoshī.', 'The room is very damp.', '방 안이 아주 습해요.'),
    dialogue: [A('你的新书卖得怎么样？', 'Nǐ de xīn shū mài de zěnmeyàng?', 'How is your new book selling?', '새 책은 잘 팔려요?'), B('很畅销，已经超越了上一本。我写的是一个朝代的故事，正好符合现在的潮流。仓库有点潮湿，我们要注意保存。', 'Hěn chàngxiāo, yǐjīng chāoyuè le shàng yì běn. Wǒ xiě de shì yí ge cháodài de gùshi, zhènghǎo fúhé xiànzài de cháoliú. Cāngkù yǒudiǎn cháoshī, wǒmen yào zhùyì bǎocún.', 'It is selling very well, already surpassing the last one. I wrote a story about a dynasty, which fits the current trend. The warehouse is a bit damp, so we must be careful about storage.', '아주 잘 팔려서 지난 책을 이미 넘어섰어요. 한 왕조의 이야기를 썼는데 지금 유행과 잘 맞아요. 창고가 조금 습해서 보관에 신경 써야 해요.')],
    q: g('Why is the warehouse a concern?', '창고가 왜 걱정인가요?'),
    speaks: [speak(['这本书的销量超越了我的预期。'], 'Zhè běn shū de xiāoliàng chāoyuè le wǒ de yùqī.', 'This book’s sales have exceeded my expectations.', '이 책의 판매량은 제 기대를 넘어섰어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('畅销', 'to sell well', '잘 팔리다'), N('抄', 'to copy; to plagiarize', '베끼다'), N('超越', 'to surpass; to exceed', '넘어서다'), N('朝代', 'dynasty; reign', '왕조'), N('潮流', 'trend; tide', '유행'), N('潮湿', 'damp; moist', '습한')] }] },

  /* 25 */ { week: 25, title: g('Mock, trade stocks, quarrel, withdraw, cancel, heavy', '비웃다, 주식 거래하다, 다투다, 철회하다, 취소하다, 무거운'), chapterTitle: '嘲笑',
    words: [W('嘲笑', 'cháoxiào', 'to mock; to laugh at', '비웃다', pos.verb), W('炒股', 'chǎogǔ', 'to trade stocks', '주식 거래하다', pos.verb), W('吵架', 'chǎojià', 'to quarrel', '다투다', pos.verb), W('撤回', 'chèhuí', 'to withdraw; to revoke', '철회하다', pos.verb), W('撤销', 'chèxiāo', 'to cancel; to revoke', '취소하다', pos.verb), W('沉重', 'chénzhòng', 'heavy; burdensome', '무거운', pos.adj)],
    listen: [P('别嘲笑别人的缺点。', 'Bié cháoxiào biérén de quēdiǎn.', 'Don’t mock other people’s weaknesses.', '남의 단점을 비웃지 마세요.'), P('他的负担很沉重。', 'Tā de fùdān hěn chénzhòng.', 'His burden is very heavy.', '그의 부담은 아주 무거워요.')],
    builds: [build('He withdrew his application.', '그는 신청을 철회했어요.', ['他', '撤回', '了', '申请', '。'], ['炒股', '沉重'])],
    fill: fill(['他们因为小事', null, '起来了。'], ['吵架'], ['炒股', '撤销']),
    bubble: P('他最近在炒股。', 'Tā zuìjìn zài chǎogǔ.', 'He has been trading stocks recently.', '그는 요즘 주식을 해요.'),
    dialogue: [A('那份合同怎么样了？', 'Nà fèn hétong zěnmeyàng le?', 'What happened with that contract?', '그 계약은 어떻게 됐어요?'), B('对方撤销了合同，我们只能撤回申请。我心里很沉重，不想跟他吵架，也不想嘲笑他。', 'Duìfāng chèxiāo le hétong, wǒmen zhǐ néng chèhuí shēnqǐng. Wǒ xīnlǐ hěn chénzhòng, bù xiǎng gēn tā chǎojià, yě bù xiǎng cháoxiào tā.', 'The other side canceled the contract, so we can only withdraw our application. I feel very heavy-hearted. I don’t want to quarrel with him, and I don’t want to mock him either.', '상대가 계약을 취소해서 우리는 신청을 철회할 수밖에 없어요. 마음이 무거워요. 그와 다투고 싶지도 않고 비웃고 싶지도 않아요.')],
    q: g('What did the other side do?', '상대방은 무엇을 했나요?'),
    speaks: [speak(['我们不要嘲笑他。'], 'Wǒmen bú yào cháoxiào tā.', 'We should not mock him.', '우리는 그를 비웃으면 안 돼요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('嘲笑', 'to mock; to laugh at', '비웃다'), N('炒股', 'to trade stocks', '주식 거래하다'), N('吵架', 'to quarrel', '다투다'), N('撤回', 'to withdraw; to revoke', '철회하다'), N('撤销', 'to cancel; to revoke', '취소하다'), N('沉重', 'heavy; burdensome', '무거운')] }] },

  /* 26 */ { week: 26, title: g('Take advantage of, hold up, title, address as, be called, become', '~를 틈타다, 버티다, 칭호, 호칭, ~라고 불리다, 이루다'), chapterTitle: '趁',
    words: [W('趁', 'chèn', 'to take advantage of; while', '~를 틈타다', pos.prep), W('撑', 'chēng', 'to support; to hold up', '버티다', pos.verb), W('称号', 'chēnghào', 'title; honorary name', '칭호'), W('称呼', 'chēnghu', 'to address as; form of address', '호칭', pos.verb), W('称作', 'chēngzuò', 'to be called; to be known as', '~라고 불리다', pos.verb), W('成', 'chéng', 'measure word for tenths', '성취하다', pos.verb)],
    listen: [P('趁现在天气好，我们去爬山吧。', 'Chèn xiànzài tiānqì hǎo, wǒmen qù páshān ba.', 'Let’s go hiking while the weather is nice.', '날씨 좋을 때 등산 가요.'), P('他的称号是最佳员工。', 'Tā de chēnghào shì zuìjiā yuángōng.', 'His title is best employee.', '그의 칭호는 최우수 직원이에요.')],
    builds: [build('Let’s dry the clothes while it is sunny.', '해가 있을 때 옷을 말리자.', ['趁', '天气', '好', '晾', '衣服', '吧', '。'], ['撑', '成'])],
    fill: fill(['他被', null, '我们小组的队长。'], ['称作'], ['称呼', '撑']),
    bubble: P('你撑得住吗？', 'Nǐ chēng de zhù ma?', 'Can you hold on?', '버틸 수 있겠어요?'),
    dialogue: [A('你现在还撑得住吗？', 'Nǐ xiànzài hái chēng de zhù ma?', 'Can you still hold on now?', '지금도 버틸 수 있어요?'), B('可以，我一直撑着。趁大家还没走，我们把任务完成吧。大家称呼我为队长，但我更希望大家都能成功。', 'Kěyǐ, wǒ yìzhí chēng zhe. Chèn dàjiā hái méi zǒu, wǒmen bǎ rènwu wánchéng ba. Dàjiā chēnghu wǒ wéi duìzhǎng, dàn wǒ gèng xīwàng dàjiā dōu néng chénggōng.', 'Yes, I have been holding on. While everyone is still here, let’s finish the task. Everyone calls me team leader, but I would rather everyone succeed.', '네, 계속 버티고 있어요. 다들 아직 있을 때 일을 마쳐요. 모두 저를 팀장이라고 부르지만 다 같이 성공하는 게 더 좋아요.')],
    q: g('What do people call B?', '사람들은 B를 무엇이라고 부르나요?'),
    speaks: [speak(['成功的人都很努力。'], 'Chénggōng de rén dōu hěn nǔlì.', 'Successful people all work hard.', '성공한 사람은 모두 열심히 노력해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('趁', 'to take advantage of; while', '~를 틈타다'), N('撑', 'to support; to hold up', '버티다'), N('称号', 'title; honorary name', '칭호'), N('称呼', 'to address as; form of address', '호칭'), N('称作', 'to be called; to be known as', '~라고 불리다'), N('成', 'measure word for tenths', '성취하다')] }] },

  /* 27 */ { week: 27, title: g('Multiply, fill, undertake, punish, deal concluded, promise', '곱하다, 담다, 맡아서 처리하다, 벌하다, 거래 성사, 약속하다'), chapterTitle: '乘',
    words: [W('乘', 'chéng', 'to multiply; to ride', '곱하다, 타다', pos.verb), W('盛', 'chéng', 'to fill; to ladle', '담다', pos.verb), W('承办', 'chéngbàn', 'to undertake; to host', '맡아서 처리하다', pos.verb), W('惩罚', 'chéngfá', 'to punish; to penalize', '벌하다', pos.verb), W('成交', 'chéngjiāo', 'to complete a deal', '거래가 성사되다', pos.verb), W('承诺', 'chéngnuò', 'to promise; to commit', '약속하다', pos.verb)],
    listen: [P('二乘三等于六。', 'Èr chéng sān děngyú liù.', 'Two times three equals six.', '2 곱하기 3은 6이에요.'), P('我们承诺按时交货。', 'Wǒmen chéngnuò ànshí jiāohuò.', 'We promise to deliver on time.', '우리는 제때 납품하겠다고 약속해요.')],
    builds: [build('Please serve the soup.', '국을 담아 주세요.', ['请', '盛', '汤', '。'], ['惩罚', '承办'])],
    fill: fill(['这次会议由我们', null, '。'], ['承办'], ['乘', '盛']),
    bubble: P('他受到了惩罚。', 'Tā shòudào le chéngfá.', 'He was punished.', '그는 벌을 받았어요.'),
    dialogue: [A('这笔买卖成交了吗？', 'Zhè bǐ mǎimai chéngjiāo le ma?', 'Did this deal go through?', '이 거래 성사됐어요?'), B('成交了。我们承诺按时完成，也承办了大部分环节。乘车去工厂那天，对方说如果违约要惩罚。', 'Chéngjiāo le. Wǒmen chéngnuò ànshí wánchéng, yě chéngbàn le dà bùfen huánjié. Chéng chē qù gōngchǎng nà tiān, duìfāng shuō rúguǒ wéiyuē yào chéngfá.', 'It did. We promised to finish on time and took charge of most of the steps. On the day we rode to the factory, the other side said there would be a penalty if the contract is broken.', '성사됐어요. 제때 끝내겠다고 약속했고 대부분의 단계를 맡았어요. 공장에 차를 타고 간 날, 상대는 계약을 어기면 벌을 주겠다고 했어요.')],
    q: g('What did they promise?', '그들은 무엇을 약속했나요?'),
    speaks: [speak(['我们盛情邀请大家。'], 'Wǒmen shèngqíng yāoqǐng dàjiā.', 'We warmly invite everyone.', '우리는 정성껏 여러분을 초대합니다.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('乘', 'to multiply; to ride', '곱하다, 타다'), N('盛', 'to fill; to ladle', '담다'), N('承办', 'to undertake; to host', '맡아서 처리하다'), N('惩罚', 'to punish; to penalize', '벌하다'), N('成交', 'to complete a deal', '거래가 성사되다'), N('承诺', 'to promise; to commit', '약속하다')] }] },

  /* 28 */ { week: 28, title: g('Thousands upon thousands, present, effect, integrity, idiom, town', '수많은, 나타내다, 효과, 성실함, 성어, 소도시'), chapterTitle: '成千上万',
    words: [W('成千上万', 'chéngqiān-shàngwàn', 'thousands upon thousands', '수많은'), W('呈现', 'chéngxiàn', 'to appear; to present', '나타내다', pos.verb), W('成效', 'chéngxiào', 'effect; result', '효과'), W('诚信', 'chéngxìn', 'honest; trustworthy', '성실한, 신뢰할 수 있는', pos.adj), W('成语', 'chéngyǔ', 'idiom; set expression', '성어'), W('城镇', 'chéngzhèn', 'town; cities and towns', '소도시')],
    listen: [P('成千上万的人来看比赛。', 'Chéngqiān-shàngwàn de rén lái kàn bǐsài.', 'Thousands upon thousands of people came to watch the match.', '수많은 사람들이 경기를 보러 왔어요.'), P('这个成语很有意思。', 'Zhège chéngyǔ hěn yǒu yìsi.', 'This idiom is very interesting.', '이 성어는 아주 재미있어요.')],
    builds: [build('Honesty is important in business.', '사업에서는 성실함이 중요해요.', ['做生意', '要', '讲', '诚信', '。'], ['城镇', '呈现'])],
    fill: fill(['这里的新', null, '很明显。'], ['成效'], ['呈现', '城镇']),
    bubble: P('新的画面呈现在眼前。', 'Xīn de huàmiàn chéngxiàn zài yǎnqián.', 'A new picture appears before our eyes.', '새로운 장면이 눈앞에 펼쳐져요.'),
    dialogue: [A('这个城镇的变化怎么样？', 'Zhège chéngzhèn de biànhuà zěnmeyàng?', 'How has this town changed?', '이 소도시는 어떻게 변했어요?'), B('变化很大，成千上万的人搬来了。画面呈现出很好的成效。我们做事一直讲诚信，所以大家都相信我们。', 'Biànhuà hěn dà, chéngqiān-shàngwàn de rén bān lái le. Huàmiàn chéngxiàn chū hěn hǎo de chéngxiào. Wǒmen zuòshì yìzhí jiǎng chéngxìn, suǒyǐ dàjiā dōu xiāngxìn wǒmen.', 'It has changed a lot. Thousands upon thousands of people have moved here. The scene shows good results. We have always been honest in our dealings, so everyone trusts us.', '많이 변했어요. 수많은 사람들이 이사 왔어요. 장면마다 좋은 결과가 드러나고 있어요. 우리는 늘 성실하게 일해 왔기 때문에 모두 우리를 믿어요.')],
    q: g('Why do people trust them?', '사람들은 왜 그들을 믿나요?'),
    speaks: [speak(['我们要讲诚信。'], 'Wǒmen yào jiǎng chéngxìn.', 'We must be honest.', '우리는 성실해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('成千上万', 'thousands upon thousands', '수많은'), N('呈现', 'to appear; to present', '나타내다'), N('成效', 'effect; result', '효과'), N('诚信', 'honest; trustworthy', '성실한, 신뢰할 수 있는'), N('成语', 'idiom; set expression', '성어'), N('城镇', 'town; cities and towns', '소도시')] }] },

  /* 29 */ { week: 29, title: g('Lasting, possess, ruler, size, impulse, impact', '오래가는, 보유하다, 자, 치수, 충동, 충격'), chapterTitle: '持久',
    words: [W('持久', 'chíjiǔ', 'lasting; enduring', '오래가는', pos.adj), W('持有', 'chíyǒu', 'to hold; to possess', '보유하다', pos.verb), W('尺', 'chǐ', 'ruler; Chinese foot', '자'), W('尺寸', 'chǐcùn', 'size; dimensions', '치수'), W('冲动', 'chōngdòng', 'impulse; impulsive', '충동', pos.noun), W('冲击', 'chōngjī', 'to hit; to have an impact on', '충격을 주다', pos.verb)],
    listen: [P('这种颜色很持久。', 'Zhè zhǒng yánsè hěn chíjiǔ.', 'This color lasts a long time.', '이 색은 오래가요.'), P('我的尺寸是中号。', 'Wǒ de chǐcùn shì zhōnghào.', 'My size is medium.', '제 사이즈는 M이에요.')],
    builds: [build('Do you have this size?', '이 사이즈 있어요?', ['你们', '有', '这个', '尺寸', '吗', '？'], ['冲动', '冲击'])],
    fill: fill(['这把', null, '一米长。'], ['尺'], ['尺寸', '冲动']),
    bubble: P('别冲动，先冷静一下。', 'Bié chōngdòng, xiān lěngjìng yíxià.', 'Don’t be impulsive; calm down first.', '충동적으로 하지 말고 먼저 진정하세요.'),
    dialogue: [A('你为什么突然要买那么大的房子？', 'Nǐ wèishénme tūrán yào mǎi nàme dà de fángzi?', 'Why did you suddenly decide to buy such a big house?', '왜 갑자기 그렇게 큰 집을 사려고 해요?'), B('一时冲动，后来想了想。我持有的股票受到冲击，房子的尺寸也太大了。我会持久地算清预算。', 'Yìshí chōngdòng, hòulái xiǎng le xiǎng. Wǒ chíyǒu de gǔpiào shòudào chōngjī, fángzi de chǐcùn yě tài dà le. Wǒ huì chíjiǔ de suàn qīng yùsuàn.', 'It was an impulse, but later I thought it over. The stocks I hold have taken a hit, and the house is too large. I will keep working out the budget steadily.', '순간 충동이었는데 나중에 생각해 봤어요. 제가 가진 주식이 타격을 받았고, 집도 너무 커요. 예산을 꾸준히 계산해 볼게요.')],
    q: g('Why did B reconsider?', 'B는 왜 다시 생각했나요?'),
    speaks: [speak(['这个方案很持久。'], 'Zhège fāng’àn hěn chíjiǔ.', 'This plan is sustainable.', '이 방안은 지속 가능해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('持久', 'lasting; enduring', '오래가는'), N('持有', 'to hold; to possess', '보유하다'), N('尺', 'ruler; Chinese foot', '자'), N('尺寸', 'size; dimensions', '치수'), N('冲动', 'impulse; impulsive', '충동'), N('冲击', 'to hit; to have an impact on', '충격을 주다')] }] },

  /* 30 */ { week: 30, title: g('Substantial, conflict, admire, rebuild, brew, lottery draw', '알찬, 충돌, 존경하다, 재건하다, 우리다, 추첨하다'), chapterTitle: '充实',
    words: [W('充实', 'chōngshí', 'rich; fulfilling', '알찬', pos.adj), W('冲突', 'chōngtū', 'to conflict; to clash', '충돌', pos.verb), W('崇拜', 'chóngbài', 'to admire; to worship', '존경하다', pos.verb), W('重建', 'chóngjiàn', 'to rebuild', '재건하다', pos.verb), W('冲', 'chòng', 'to brew; to rinse', '우리다', pos.verb), W('抽奖', 'chōujiǎng', 'to draw a prize', '추첨하다', pos.verb)],
    listen: [P('这一周过得很充实。', 'Zhè yì zhōu guò de hěn chōngshí.', 'This week was very fulfilling.', '이번 주는 아주 알차게 지냈어요.'), P('我们要重建这座城市。', 'Wǒmen yào chóngjiàn zhè zuò chéngshì.', 'We must rebuild this city.', '우리는 이 도시를 재건해야 해요.')],
    builds: [build('They held a lucky draw at the event.', '그들은 행사에서 추첨을 했어요.', ['他们', '在活动上', '举行了', '抽奖', '。'], ['冲突', '崇拜'])],
    fill: fill(['双方的', null, '已经解决了。'], ['冲突'], ['崇拜', '重建']),
    bubble: P('大家都很崇拜他。', 'Dàjiā dōu hěn chóngbài tā.', 'Everyone admires him.', '모두 그를 존경해요.'),
    dialogue: [A('你的周末过得怎么样？', 'Nǐ de zhōumò guò de zěnmeyàng?', 'How was your weekend?', '주말 어땠어요?'), B('很充实。我参加了社区的重建活动，之前也有过冲突，但大家都冷静下来。我们还抽了奖，我很崇拜那位组织者。', 'Hěn chōngshí. Wǒ cānjiā le shèqū de chóngjiàn huódòng, zhīqián yě yǒu guo chōngtū, dàn dàjiā dōu lěngjìng xiàlái. Wǒmen hái chōu le jiǎng, wǒ hěn chóngbài nà wèi zǔzhīzhě.', 'It was fulfilling. I joined the community rebuilding project. There had been a conflict earlier, but everyone calmed down. We also held a lucky draw, and I really admire that organizer.', '알찼어요. 동네 재건 활동에 참여했어요. 전에 충돌이 있었지만 다들 진정했어요. 추첨도 했는데, 그 주최자를 정말 존경해요.')],
    q: g('What did B take part in?', 'B는 무엇에 참여했나요?'),
    speaks: [speak(['先冲一杯茶再说。'], 'Xiān chōng yì bēi chá zài shuō.', 'Brew a cup of tea first, then talk.', '차 한 잔 우려서 다시 얘기해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('充实', 'rich; fulfilling', '알찬'), N('冲突', 'to conflict; to clash', '충돌'), N('崇拜', 'to admire; to worship', '존경하다'), N('重建', 'to rebuild', '재건하다'), N('冲', 'to brew; to rinse', '우리다'), N('抽奖', 'to draw a prize', '추첨하다')] }] },
];
