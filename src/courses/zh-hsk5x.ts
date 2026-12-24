// HSK 5 exam prep, part X: lessons 241–250 (HSK 3.0 Level 5, words 3435–3494 in list order).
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

export const HSK5X: Lesson[] = [
  /* 241 */ { week: 241, title: g('Wish, agree on, transport, shipping fee, luck, transport', '소망, 약속하다, 운송하다, 운송비, 운, 운송하다'), chapterTitle: '愿望',
    words: [W('愿望', 'yuànwàng', 'wish', '소망'), W('约定', 'yuēdìng', 'to agree on', '약속하다', pos.verb), W('运', 'yùn', 'to transport', '운송하다', pos.verb), W('运费', 'yùnfèi', 'shipping fee', '운송비'), W('运气', 'yùnqi', 'luck', '운'), W('运输', 'yùnshū', 'to transport', '수송하다', pos.verb)],
    listen: [P('我的愿望是去旅行。', 'Wǒ de yuànwàng shì qù lǚxíng.', 'My wish is to travel.', '제 소망은 여행을 가는 거예요.'), P('我们约定明天见。', 'Wǒmen yuēdìng míngtiān jiàn.', 'We agreed to meet tomorrow.', '우리는 내일 보기로 약속했어요.')],
    builds: [build('The shipping fee is very high.', '운송비가 아주 비싸요.', ['运费', '很', '贵', '。'], ['运气', '运输'])],
    fill: fill(['他的', null, '很好，总是能遇到好事。'], ['运气'], ['运费', '运输']),
    bubble: P('祝你好运！', 'Zhù nǐ hǎoyùn!', 'Good luck!', '행운을 빌어요!'),
    dialogue: [A('你的愿望实现了吗？', 'Nǐ de yuànwàng shíxiàn le ma?', 'Has your wish come true?', '소망은 이루어졌어요?'), B('差不多了。我和朋友约定一起去旅行，我们还在算运费，并考虑怎么运输行李。', 'Chàbuduō le. Wǒ hé péngyou yuēdìng yìqǐ qù lǚxíng, wǒmen hái zài suàn yùnfèi, bìng kǎolǜ zěnme yùnshū xíngli.', 'Almost. My friend and I agreed to travel together. We are still calculating the shipping fee and thinking about how to transport the luggage.', '거의 이뤘어요. 친구와 함께 여행 가기로 약속했고, 운송비를 계산하고 짐을 어떻게 운송할지도 고민하고 있어요.')],
    q: g('What is B calculating?', 'B는 무엇을 계산하고 있나요?'),
    speaks: [speak(['我希望运气越来越好。'], 'Wǒ xīwàng yùnqi yuèláiyuè hǎo.', 'I hope my luck gets better and better.', '운이 점점 좋아지기를 바라요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('愿望', 'wish', '소망'), N('约定', 'to agree on', '약속하다'), N('运', 'to transport', '운송하다'), N('运费', 'shipping fee', '운송비'), N('运气', 'luck', '운'), N('运输', 'to transport', '수송하다')] }] },

  /* 242 */ { week: 242, title: g('Apply, present, care about, included, online, lie in', '응용하다, 현장에 있다, 신경 쓰다, 포함하다, 온라인에 있다, 달려 있다'), chapterTitle: '运用',
    words: [W('运用', 'yùnyòng', 'to use', '응용하다', pos.verb), W('在场', 'zàichǎng', 'to be present', '현장에 있다', pos.verb), W('在乎', 'zàihu', 'to care about', '신경 쓰다', pos.verb), W('在内', 'zàinèi', 'included', '포함하여', pos.noun), W('在线', 'zàixiàn', 'to be online', '온라인에 있다', pos.verb), W('在于', 'zàiyú', 'to lie in', '달려 있다', pos.verb)],
    listen: [P('他在场吗？', 'Tā zàichǎng ma?', 'Was he present?', '그는 현장에 있었어요?'), P('我不在乎别人怎么说。', 'Wǒ bú zàihu biérén zěnme shuō.', 'I don’t care what others say.', '다른 사람이 뭐라고 하든 신경 쓰지 않아요.')],
    builds: [build('He is online right now.', '그는 지금 온라인 상태예요.', ['他', '现在', '在线', '。'], ['在内', '运用'])],
    fill: fill(['成功的关键', null, '于努力和坚持。'], ['在'], ['运用', '在乎']),
    bubble: P('我们要运用所学知识。', 'Wǒmen yào yùnyòng suǒ xué zhīshi.', 'We should apply what we have learned.', '우리는 배운 지식을 응용해야 해요.'),
    dialogue: [A('你们的会议谁在场？', 'Nǐmen de huìyì shéi zàichǎng?', 'Who was present at your meeting?', '회의에 누가 참석했어요?'), B('全部员工都在场，包括在线的同事。我们在乎的是怎么运用新方法，成功在于大家一起努力。', 'Quánbù yuángōng dōu zàichǎng, bāokuò zàixiàn de tóngshì. Wǒmen zàihu de shì zěnme yùnyòng xīn fāngfǎ, chénggōng zàiyú dàjiā yìqǐ nǔlì.', 'All the employees were present, including colleagues who were online. What we care about is how to apply the new method. Success lies in everyone working together.', '전 직원이 참석했고 온라인 동료도 포함돼요. 우리가 신경 쓰는 건 새 방법을 어떻게 응용하느냐예요. 성공은 모두가 함께 노력하는 데 달려 있어요.')],
    q: g('What do they care about?', '그들이 신경 쓰는 것은 무엇인가요?'),
    speaks: [speak(['我在线上运用这个工具。'], 'Wǒ zàixiàn shàng yùnyòng zhège gōngjù.', 'I use this tool online.', '저는 온라인에서 이 도구를 활용해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('运用', 'to use', '응용하다'), N('在场', 'to be present', '현장에 있다'), N('在乎', 'to care about', '신경 쓰다'), N('在内', 'included', '포함하여'), N('在线', 'to be online', '온라인에 있다'), N('在于', 'to lie in', '달려 있다')] }] },

  /* 243 */ { week: 243, title: g('Approve, bad, terrible, early period, sooner or later, long since', '찬성하다, 나쁜, 엉망인, 초기, 조만간, 진작에'), chapterTitle: '赞成',
    words: [W('赞成', 'zànchéng', 'to approve of', '찬성하다', pos.verb), W('糟', 'zāo', 'terrible', '엉망인', pos.adj), W('糟糕', 'zāogāo', 'too bad', '최악인', pos.adj), W('早期', 'zǎoqī', 'early period', '초기'), W('早晚', 'zǎowǎn', 'sooner or later', '조만간', pos.adv), W('早已', 'zǎoyǐ', 'long since', '진작에', pos.adv)],
    listen: [P('我赞成你的意见。', 'Wǒ zànchéng nǐ de yìjiàn.', 'I agree with your opinion.', '당신 의견에 찬성해요.'), P('糟糕，我忘带钥匙了。', 'Zāogāo, wǒ wàng dài yàoshi le.', 'Oh no, I forgot to bring my keys.', '아이고, 열쇠를 안 가져왔어요.')],
    builds: [build('The weather is terrible today.', '오늘 날씨가 엉망이에요.', ['今天', '天气', '很', '糟', '。'], ['早期', '早已'])],
    fill: fill(['我们', null, '会知道结果的。'], ['早晚'], ['早已', '糟糕']),
    bubble: P('我早已经知道了。', 'Wǒ zǎoyǐ jīngzhīdào le.', 'I have known it for a long time.', '저는 진작부터 알고 있었어요.'),
    dialogue: [A('大家赞成这个方案吗？', 'Dàjiā zànchéng zhège fāng’àn ma?', 'Does everyone agree with this plan?', '다들 이 방안에 찬성해요?'), B('大部分人赞成。早期的方案有些糟糕，但是我们早已修改了。早晚大家都会满意的。', 'Dà bùfen rén zànchéng. Zǎoqī de fāng’àn yǒuxiē zāogāo, dànshì wǒmen zǎoyǐ xiūgǎi le. Zǎowǎn dàjiā dōu huì mǎnyì de.', 'Most people agree. The early plan was a bit bad, but we revised it long ago. Sooner or later everyone will be satisfied.', '대부분 찬성해요. 초기 방안은 좀 엉망이었지만 우리는 진작에 수정했어요. 조만간 모두가 만족할 거예요.')],
    q: g('What did they do to the early plan?', '그들은 초기 방안을 어떻게 했나요?'),
    speaks: [speak(['这样的结果太糟了。'], 'Zhèyàng de jiéguǒ tài zāo le.', 'This result is too terrible.', '이런 결과는 너무 나빠요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('赞成', 'to approve of', '찬성하다'), N('糟', 'terrible', '엉망인'), N('糟糕', 'too bad', '최악인'), N('早期', 'early period', '초기'), N('早晚', 'sooner or later', '조만간'), N('早已', 'long since', '진작에')] }] },

  /* 244 */ { week: 244, title: g('Make, cause, increase, promote, strengthen, give as a gift', '만들다, 초래하다, 늘리다, 증진하다, 강화하다, 선물하다'), chapterTitle: '造',
    words: [W('造', 'zào', 'to make', '만들다', pos.verb), W('造成', 'zàochéng', 'to cause', '초래하다', pos.verb), W('增', 'zēng', 'to increase', '늘리다', pos.verb), W('增进', 'zēngjìn', 'to promote', '증진하다', pos.verb), W('增强', 'zēngqiáng', 'to strengthen', '강화하다', pos.verb), W('赠', 'zèng', 'to give as a gift', '선물하다', pos.verb)],
    listen: [P('这座房子是他造的。', 'Zhè zuò fángzi shì tā zào de.', 'He built this house.', '이 집은 그가 지었어요.'), P('这次事故造成了很大损失。', 'Zhè cì shìgù zàochéng le hěn dà sǔnshī.', 'This accident caused great losses.', '이번 사고로 큰 손실이 생겼어요.')],
    builds: [build('This will strengthen our team.', '이것은 우리 팀을 강화할 거예요.', ['这将', '增强', '我们的', '团队', '。'], ['增进', '赠'])],
    fill: fill(['请把这本书', null, '给朋友。'], ['赠'], ['增', '造']),
    bubble: P('希望能增进彼此的了解。', 'Xīwàng néng zēngjìn bǐcǐ de liǎojiě.', 'I hope it can deepen mutual understanding.', '서로에 대한 이해가 깊어지기를 바라요.'),
    dialogue: [A('你们的合作有什么成果？', 'Nǐmen de hézuò yǒu shénme chéngguǒ?', 'What results has your cooperation had?', '협력의 성과는 무엇이에요?'), B('我们一起造了一个新产品，增加了销量，也增进了团队的感情。我还赠送了朋友一份礼物。', 'Wǒmen yìqǐ zào le yí ge xīn chǎnpǐn, zēngjiā le xiāoliàng, yě zēngjìn le tuánduì de gǎnqíng. Wǒ hái zèngsòng le péngyou yí fèn lǐwù.', 'We built a new product together. It increased sales and also strengthened team feelings. I also gave a gift to a friend.', '함께 새 제품을 만들어 판매량을 늘렸고, 팀의 정도 더 깊어졌어요. 친구에게 선물도 하나 줬어요.')],
    q: g('What did B give to a friend?', 'B는 친구에게 무엇을 줬나요?'),
    speaks: [speak(['这种做法能增强信心。'], 'Zhè zhǒng zuòfǎ néng zēngqiáng xìnxīn.', 'This approach can strengthen confidence.', '이런 방식은 자신감을 높일 수 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('造', 'to make', '만들다'), N('造成', 'to cause', '초래하다'), N('增', 'to increase', '늘리다'), N('增进', 'to promote', '증진하다'), N('增强', 'to strengthen', '강화하다'), N('赠', 'to give as a gift', '선물하다')] }] },

  /* 245 */ { week: 245, title: g('Give as a gift, deep-fry, pick, narrow, exhibit, unfold', '선물로 주다, 튀기다, 따다, 좁다, 전시하다, 펼치다'), chapterTitle: '赠送',
    words: [W('赠送', 'zèngsòng', 'to present as a gift', '선물로 주다', pos.verb), W('炸', 'zhá', 'to deep-fry', '튀기다', pos.verb), W('摘', 'zhāi', 'to pick', '따다', pos.verb), W('窄', 'zhǎi', 'narrow', '좁은', pos.adj), W('展出', 'zhǎnchū', 'to exhibit', '전시하다', pos.verb), W('展开', 'zhǎnkāi', 'to unfold', '펼치다', pos.verb)],
    listen: [P('商店赠送了一个小礼物。', 'Shāngdiàn zèngsòng le yí ge xiǎo lǐwù.', 'The shop gave away a small gift.', '가게에서 작은 선물을 증정했어요.'), P('这条路很窄。', 'Zhè tiáo lù hěn zhǎi.', 'This road is very narrow.', '이 길은 아주 좁아요.')],
    builds: [build('She is picking apples in the orchard.', '그녀는 과수원에서 사과를 따고 있어요.', ['她', '在果园', '摘', '苹果', '。'], ['炸', '展出'])],
    fill: fill(['这些画下周将在博物馆', null, '。'], ['展出'], ['炸', '窄']),
    bubble: P('请把地图展开看看。', 'Qǐng bǎ dìtú zhǎnkāi kànkan.', 'Please unfold the map and take a look.', '지도를 펼쳐서 봐 주세요.'),
    dialogue: [A('你的新摊位在哪里？', 'Nǐ de xīn tānwèi zài nǎlǐ?', 'Where is your new stall?', '새 가판대는 어디예요?'), B('在一条很窄的小巷里。我在那里炸薯条，还赠送给客人一小份。明天开始我还要展开一个小展出。', 'Zài yì tiáo hěn zhǎi de xiǎo xiàng lǐ. Wǒ zài nàlǐ zhá shǔtiáo, hái zèngsòng gěi kèrén yì xiǎo fèn. Míngtiān kāishǐ wǒ hái yào zhǎnkāi yí ge xiǎo zhǎnchū.', 'In a very narrow little alley. I fry french fries there, and I also give a small portion to customers as a gift. Starting tomorrow, I will also open a small exhibition.', '아주 좁은 골목에 있어요. 거기서 감자튀김을 튀기고 손님에게 작은 한 봉지씩 선물로 드려요. 내일부터는 작은 전시도 열 거예요.')],
    q: g('What will B do starting tomorrow?', 'B는 내일부터 무엇을 할 건가요?'),
    speaks: [speak(['我想摘一些新鲜的水果。'], 'Wǒ xiǎng zhāi yìxiē xīnxiān de shuǐguǒ.', 'I want to pick some fresh fruit.', '신선한 과일을 조금 따고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('赠送', 'to present as a gift', '선물로 주다'), N('炸', 'to deep-fry', '튀기다'), N('摘', 'to pick', '따다'), N('窄', 'narrow', '좁은'), N('展出', 'to exhibit', '전시하다'), N('展开', 'to unfold', '펼치다')] }] },

  /* 246 */ { week: 246, title: g('Exhibition, display, show, occupy, platform, busy line', '전시회, 전시하다, 나타내다, 차지하다, 승강장, 통화 중이다'), chapterTitle: '展览',
    words: [W('展览', 'zhǎnlǎn', 'to exhibit', '전시회', pos.noun), W('展示', 'zhǎnshì', 'to display', '전시하다', pos.verb), W('展现', 'zhǎnxiàn', 'to show', '드러내다', pos.verb), W('占', 'zhàn', 'to occupy', '차지하다', pos.verb), W('站台', 'zhàntái', 'platform', '승강장'), W('占线', 'zhànxiàn', 'to be busy', '통화 중이다', pos.verb)],
    listen: [P('这个展览很有意思。', 'Zhège zhǎnlǎn hěn yǒu yìsi.', 'This exhibition is very interesting.', '이 전시회는 아주 흥미로워요.'), P('他在站台上等车。', 'Tā zài zhàntái shàng děng chē.', 'He is waiting for the train on the platform.', '그는 승강장에서 기차를 기다려요.')],
    builds: [build('This painting shows her talent.', '이 그림은 그녀의 재능을 보여 줘요.', ['这幅', '画', '展现', '了她的', '才华', '。'], ['展示', '占'])],
    fill: fill(['这个柜子', null, '了很大的空间。'], ['占'], ['展示', '占线']),
    bubble: P('电话占线，请稍后再打。', 'Diànhuà zhànxiàn, qǐng shāo hòu zài dǎ.', 'The line is busy, please call again later.', '통화 중입니다. 나중에 다시 걸어 주세요.'),
    dialogue: [A('你为什么没接电话？', 'Nǐ wèishénme méi jiē diànhuà?', 'Why didn’t you answer the phone?', '왜 전화를 안 받았어요?'), B('我在展览会上展示作品，电话一直占线。我在站台那里也一直忙着，没听见。', 'Wǒ zài zhǎnlǎnhuì shàng zhǎnshì zuòpǐn, diànhuà yìzhí zhànxiàn. Wǒ zài zhàntái nàlǐ yě yìzhí máng zhe, méi tīngjiàn.', 'I was displaying my work at the exhibition, and the phone line was busy the whole time. I was also busy at the platform, so I did not hear it.', '전시회에서 작품을 전시하고 있었는데 통화가 계속 통화 중이었어요. 승강장에서도 계속 바빠서 못 들었어요.')],
    q: g('What was B doing at the exhibition?', 'B는 전시회에서 무엇을 하고 있었나요?'),
    speaks: [speak(['这次展览展现了很多风格。'], 'Zhè cì zhǎnlǎn zhǎnxiàn le hěn duō fēnggé.', 'This exhibition showed many styles.', '이번 전시회는 여러 스타일을 보여 줬어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('展览', 'to exhibit', '전시회'), N('展示', 'to display', '전시하다'), N('展现', 'to show', '드러내다'), N('占', 'to occupy', '차지하다'), N('站台', 'platform', '승강장'), N('占线', 'to be busy', '통화 중이다')] }] },

  /* 247 */ { week: 247, title: g('Rise, raise prices, applause, master, account, bank account', '오르다, 값을 올리다, 박수, 숙달하다, 계정, 계좌'), chapterTitle: '涨',
    words: [W('涨', 'zhǎng', 'to rise', '오르다', pos.verb), W('涨价', 'zhǎngjià', 'to raise prices', '값을 올리다', pos.verb), W('掌声', 'zhǎngshēng', 'applause', '박수'), W('掌握', 'zhǎngwò', 'to master', '숙달하다', pos.verb), W('账号', 'zhànghào', 'account', '계정'), W('账户', 'zhànghù', 'bank account', '계좌')],
    listen: [P('水位在涨。', 'Shuǐwèi zài zhǎng.', 'The water level is rising.', '수위가 올라가고 있어요.'), P('台下响起了热烈的掌声。', 'Tái xià xiǎngqǐ le rèliè de zhǎngshēng.', 'Warm applause rang out from the audience.', '객석에서 뜨거운 박수가 터졌어요.')],
    builds: [build('They plan to raise prices next month.', '그들은 다음 달에 가격을 올릴 계획이에요.', ['他们', '计划', '下个月', '涨价', '。'], ['掌握', '账户'])],
    fill: fill(['请输入你的', null, '和密码。'], ['账号'], ['账户', '掌声']),
    bubble: P('他很快就掌握了这个技能。', 'Tā hěn kuài jiù zhǎngwò le zhège jìnéng.', 'He quickly mastered this skill.', '그는 이 기술을 금방 익혔어요.'),
    dialogue: [A('你们的产品价格有变化吗？', 'Nǐmen de chǎnpǐn jiàgé yǒu biànhuà ma?', 'Have your product prices changed?', '제품 가격이 바뀌었어요?'), B('原材料在涨，所以我们要涨价。不过我们会先给老客户的账户做优惠，大家都报以热烈的掌声。', 'Yuán cáiliào zài zhǎng, suǒyǐ wǒmen yào zhǎngjià. Búguò wǒmen huì xiān gěi lǎo kèhù de zhànghù zuò yōuhuì, dàjiā dōu bàoyǐ rèliè de zhǎngshēng.', 'Raw material prices are rising, so we have to raise prices. However, we will first give discounts to the accounts of long-term customers, and everyone responded with warm applause.', '원자재 가격이 오르고 있어서 가격을 올릴 수밖에 없어요. 다만 오랜 고객 계좌에는 먼저 할인을 해 드릴 거예요. 다들 뜨거운 박수를 보냈어요.')],
    q: g('Who will get discounts first?', '먼저 할인을 받는 사람은 누구인가요?'),
    speaks: [speak(['我已经掌握了这个账号的用法。'], 'Wǒ yǐjīng zhǎngwò le zhège zhànghào de yòngfǎ.', 'I have already mastered how to use this account.', '이 계정의 사용법은 이미 익혔어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('涨', 'to rise', '오르다'), N('涨价', 'to raise prices', '값을 올리다'), N('掌声', 'applause', '박수'), N('掌握', 'to master', '숙달하다'), N('账号', 'account', '계정'), N('账户', 'bank account', '계좌')] }] },

  /* 248 */ { week: 248, title: g('Catch a cold, convene, discount, philosophy, sincere, target', '감기에 걸리다, 개최하다, 할인, 철학, 진실한, ~을 겨냥하다'), chapterTitle: '着凉',
    words: [W('着凉', 'zháoliáng', 'to catch a cold', '감기에 걸리다', pos.verb), W('召开', 'zhàokāi', 'to convene', '개최하다', pos.verb), W('折扣', 'zhékòu', 'discount', '할인'), W('哲学', 'zhéxué', 'philosophy', '철학'), W('真诚', 'zhēnchéng', 'sincere', '진실한', pos.adj), W('针对', 'zhēnduì', 'to target', '~을 겨냥하다', pos.verb)],
    listen: [P('他昨天着凉了。', 'Tā zuótiān zháoliáng le.', 'He caught a cold yesterday.', '그는 어제 감기에 걸렸어요.'), P('我们明天召开会议。', 'Wǒmen míngtiān zhàokāi huìyì.', 'We will hold a meeting tomorrow.', '우리는 내일 회의를 열어요.')],
    builds: [build('This discount is only for students.', '이 할인은 학생에게만 해당해요.', ['这个', '折扣', '只', '针对', '学生', '。'], ['哲学', '真诚'])],
    fill: fill(['他的话很', null, '，让人感动。'], ['真诚'], ['哲学', '折扣']),
    bubble: P('他很喜欢哲学。', 'Tā hěn xǐhuan zhéxué.', 'He really likes philosophy.', '그는 철학을 아주 좋아해요.'),
    dialogue: [A('会议为什么提前召开？', 'Huìyì wèishénme tíqián zhàokāi?', 'Why was the meeting moved up?', '회의는 왜 앞당겨 열렸어요?'), B('因为有人着凉请假，我们需要调整时间。大家都讨论了哲学问题，还针对折扣政策提出了真诚的意见。', 'Yīnwèi yǒu rén zháoliáng qǐngjià, wǒmen xūyào tiáozhěng shíjiān. Dàjiā dōu tǎolùn le zhéxué wèntí, hái zhēnduì zhékòu zhèngcè tíchū le zhēnchéng de yìjiàn.', 'Because someone caught a cold and asked for leave, we had to adjust the time. Everyone discussed philosophical questions, and they also gave sincere opinions on the discount policy.', '누군가 감기에 걸려 휴가를 내서 시간을 조정해야 했어요. 다들 철학적인 문제를 토론했고, 할인 정책에 대해서도 진실한 의견을 냈어요.')],
    q: g('What did people discuss on the discount policy?', '사람들은 할인 정책에 대해 무엇을 했나요?'),
    speaks: [speak(['我针对这个问题提出真诚的建议。'], 'Wǒ zhēnduì zhège wèntí tíchū zhēnchéng de jiànyì.', 'I offer sincere suggestions on this issue.', '이 문제에 대해 진심 어린 제안을 드려요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('着凉', 'to catch a cold', '감기에 걸리다'), N('召开', 'to convene', '개최하다'), N('折扣', 'discount', '할인'), N('哲学', 'philosophy', '철학'), N('真诚', 'sincere', '진실한'), N('针对', 'to target', '~을 겨냥하다')] }] },

  /* 249 */ { week: 249, title: g('Precious, true, treasure, diagnose, gust (of wind), compete', '귀중한, 진짜의, 소중히 여기다, 진단하다, 바람·비 등을 세는 단위, 다투다'), chapterTitle: '珍贵',
    words: [W('珍贵', 'zhēnguì', 'precious', '귀중한', pos.adj), W('真实', 'zhēnshí', 'true', '진짜의', pos.adj), W('珍惜', 'zhēnxī', 'to treasure', '소중히 여기다', pos.verb), W('诊断', 'zhěnduàn', 'to diagnose', '진단하다', pos.verb), W('阵', 'zhèn', 'gust', '바람(줄기)을 세는 단위', pos.mw), W('争', 'zhēng', 'to compete', '다투다', pos.verb)],
    listen: [P('这件古董很珍贵。', 'Zhè jiàn gǔdǒng hěn zhēnguì.', 'This antique is very precious.', '이 골동품은 아주 귀중해요.'), P('医生在诊断病情。', 'Yīshēng zài zhěnduàn bìngqíng.', 'The doctor is diagnosing the condition.', '의사가 병세를 진단하고 있어요.')],
    builds: [build('We must treasure our time together.', '우리는 함께하는 시간을 소중히 여겨야 해요.', ['我们', '要', '珍惜', '在一起', '的时间', '。'], ['真实', '阵'])],
    fill: fill(['刮了一', null, '风，把门吹开了。'], ['阵'], ['争', '真实']),
    bubble: P('这是真实的故事。', 'Zhè shì zhēnshí de gùshi.', 'This is a true story.', '이것은 실제 이야기예요.'),
    dialogue: [A('你的检查结果出来了吗？', 'Nǐ de jiǎnchá jiéguǒ chūlái le ma?', 'Have your test results come out?', '검사 결과 나왔어요?'), B('出来了，医生诊断得很真实。我很珍惜这次机会，因为身体很珍贵。我们曾经为了治疗争论过一阵子。', 'Chūlái le, yīshēng zhěnduàn de hěn zhēnshí. Wǒ hěn zhēnxī zhè cì jīhuì, yīnwèi shēntǐ hěn zhēnguì. Wǒmen céngjīng wèile zhìliáo zhēnglùn guo yí zhèn zi.', 'They came out. The doctor’s diagnosis was very accurate. I really treasure this chance, because the body is precious. We argued about the treatment for a while.', '나왔어요. 의사 선생님의 진단이 아주 정확했어요. 이번 기회를 정말 소중히 여기고 있어요. 몸은 귀중하니까요. 치료 방법을 두고 잠시 다투기도 했어요.')],
    q: g('What did B and the doctor argue about?', 'B와 의사는 무엇을 두고 다퉜나요?'),
    speaks: [speak(['这些珍贵的东西要珍惜。'], 'Zhèxiē zhēnguì de dōngxi yào zhēnxī.', 'We should treasure these precious things.', '이 귀중한 것들은 소중히 여겨야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('珍贵', 'precious', '귀중한'), N('真实', 'true', '진짜의'), N('珍惜', 'to treasure', '소중히 여기다'), N('诊断', 'to diagnose', '진단하다'), N('阵', 'gust', '바람(줄기)을 세는 단위'), N('争', 'to compete', '다투다')] }] },

  /* 250 */ { week: 250, title: g('Strive for, neat, whole, entirety, whole, earn', '쟁취하다, 가지런한, 전체, 전체, 완전히, 벌다'), chapterTitle: '争取',
    words: [W('争取', 'zhēngqǔ', 'to strive for', '쟁취하다', pos.verb), W('整齐', 'zhěngqí', 'neat', '가지런한', pos.adj), W('整体', 'zhěngtǐ', 'the whole', '전체', pos.noun), W('整整', 'zhěngzhěng', 'whole', '꼬박', pos.adv), W('挣', 'zhèng', 'to earn', '벌다', pos.verb), W('政府', 'zhèngfǔ', 'government', '정부')],
    listen: [P('我们要争取胜利。', 'Wǒmen yào zhēngqǔ shènglì.', 'We will strive for victory.', '우리는 승리를 쟁취해야 해요.'), P('政府支持这个计划。', 'Zhèngfǔ zhīchí zhège jìhuà.', 'The government supports this plan.', '정부가 이 계획을 지지해요.')],
    builds: [build('We should look at the overall effect.', '우리는 전체 효과를 봐야 해요.', ['我们', '要', '看', '整体', '效果', '。'], ['整齐', '挣'])],
    fill: fill(['请把桌子摆得', null, '一点。'], ['整齐'], ['整体', '政府']),
    bubble: P('她整整等了三个小时。', 'Tā zhěngzhěng děng le sān ge xiǎoshí.', 'She waited for a full three hours.', '그녀는 꼬박 세 시간을 기다렸어요.'),
    dialogue: [A('你为什么要去打工？', 'Nǐ wèishénme yào qù dǎgōng?', 'Why are you going to work part-time?', '왜 아르바이트를 하려고 해요?'), B('我想挣点钱，争取自己的生活。政府的计划也有帮助，整体上很好，我整整一周都在找工作。', 'Wǒ xiǎng zhèng diǎn qián, zhēngqǔ zìjǐ de shēnghuó. Zhèngfǔ de jìhuà yě yǒu bāngzhù, zhěngtǐ shàng hěn hǎo, wǒ zhěngzhěng yì zhōu dōu zài zhǎo gōngzuò.', 'I want to earn some money and strive for my own life. The government’s plan also helps, and overall it is very good. I have been looking for a job for a whole week.', '돈도 벌고 제 생활을 위해 노력하고 싶어요. 정부 정책도 도움이 되고, 전체적으로 좋아요. 일주일 내내 일자리를 찾고 있어요.')],
    q: g('How long has B been looking for a job?', 'B는 얼마 동안 일자리를 찾고 있나요?'),
    speaks: [speak(['我们要争取整齐的队伍。'], 'Wǒmen yào zhēngqǔ zhěngqí de duìwu.', 'We should strive for a neat team.', '우리는 가지런한 팀을 만들기 위해 노력해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('争取', 'to strive for', '쟁취하다'), N('整齐', 'neat', '가지런한'), N('整体', 'the whole', '전체'), N('整整', 'whole', '꼬박'), N('挣', 'to earn', '벌다'), N('政府', 'government', '정부')] }] },
];
