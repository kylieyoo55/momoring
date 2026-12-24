// HSK 5 exam prep, part L: lessons 115–124 (HSK 3.0 Level 5, words 2679–2738 in list order).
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

export const HSK5L: Lesson[] = [
  /* 115 */ { week: 115, title: g('Lose, insect, expand', '손해 보다, 곤충, 확대하다'), chapterTitle: '亏',
    words: [W('亏', 'kuī', 'to lose money', '손해 보다', pos.verb), W('昆虫', 'kūnchóng', 'insect', '곤충'), W('扩大', 'kuòdà', 'to expand', '확대하다', pos.verb), W('来源', 'láiyuán', 'source', '출처, 근원'), W('劳动', 'láodòng', 'labor', '노동', pos.verb), W('老百姓', 'lǎobǎixìng', 'ordinary people', '일반 백성')],
    listen: [P('这次生意亏了不少钱。', 'Zhè cì shēngyi kuī le bù shǎo qián.', 'We lost quite a lot of money on this deal.', '이번 장사로 돈을 꽤 잃었어요.'), P('这种昆虫很小。', 'Zhè zhǒng kūnchóng hěn xiǎo.', 'This kind of insect is very small.', '이 곤충은 아주 작아요.')],
    builds: [build('We need to expand the market.', '우리는 시장을 넓혀야 해요.', ['我们', '需要', '扩大', '市场', '。'], ['来源', '劳动'])],
    fill: fill(['这些数据的', null, '是哪里？'], ['来源'], ['昆虫', '老百姓']),
    bubble: P('劳动是很光荣的。', 'Láodòng shì hěn guāngróng de.', 'Labor is honorable.', '노동은 명예로운 일이에요.'),
    dialogue: [A('你的店这个月赚钱了吗？', 'Nǐ de diàn zhège yuè zhuànqián le ma?', 'Did your shop make money this month?', '이번 달 가게는 돈을 벌었어요?'), B('没有，还亏了一点。不过我想扩大客源，让老百姓多来买。', 'Méiyǒu, hái kuī le yìdiǎn. Búguò wǒ xiǎng kuòdà kèyuán, ràng lǎobǎixìng duō lái mǎi.', 'No, we even lost a little. But I want to expand our customers so more ordinary people come to buy.', '아니요, 오히려 조금 손해 봤어요. 그래도 손님을 늘려서 많은 사람이 와서 사게 하고 싶어요.')],
    q: g('What does B want to do?', 'B는 무엇을 하고 싶나요?'),
    speaks: [speak(['这种昆虫来自南方。'], 'Zhè zhǒng kūnchóng láizì nánfāng.', 'This insect comes from the south.', '이 곤충은 남쪽에서 왔어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('亏', 'to lose money', '손해 보다'), N('昆虫', 'insect', '곤충'), N('扩大', 'to expand', '확대하다'), N('来源', 'source', '출처, 근원'), N('劳动', 'labor', '노동'), N('老百姓', 'ordinary people', '일반 백성')] }] },

  /* 116 */ { week: 116, title: g('Boss, husband, optimistic', '사장, 남편, 낙관적인'), chapterTitle: '老板',
    words: [W('老板', 'lǎobǎn', 'boss', '사장'), W('老公', 'lǎogōng', 'husband', '남편'), W('姥姥', 'lǎolao', 'maternal grandmother', '외할머니'), W('老婆', 'lǎopo', 'wife', '아내'), W('姥爷', 'lǎoye', 'maternal grandfather', '외할아버지'), W('乐观', 'lèguān', 'optimistic', '낙관적인', pos.adj)],
    listen: [P('老板今天来得很早。', 'Lǎobǎn jīntiān lái de hěn zǎo.', 'The boss came very early today.', '사장님이 오늘 아주 일찍 오셨어요.'), P('他是一个很乐观的人。', 'Tā shì yí ge hěn lèguān de rén.', 'He is a very optimistic person.', '그는 아주 낙관적인 사람이에요.')],
    builds: [build('My grandmother is very optimistic.', '외할머니는 아주 낙관적이에요.', ['姥姥', '很', '乐观', '。'], ['老公', '老婆'])],
    fill: fill(['我的', null, '在家做饭。'], ['老公'], ['老板', '姥爷']),
    bubble: P('我和老婆每周末一起去爬山。', 'Wǒ hé lǎopo měi zhōumò yìqǐ qù páshān.', 'My wife and I go hiking together every weekend.', '저와 아내는 매주 주말 함께 등산을 가요.'),
    dialogue: [A('你的老板同意了吗？', 'Nǐ de lǎobǎn tóngyì le ma?', 'Did your boss agree?', '사장님이 동의하셨어요?'), B('同意了。我跟老公、姥爷、姥姥都商量过，大家都很乐观。', 'Tóngyì le. Wǒ gēn lǎogōng, lǎoye, lǎolao dōu shāngliang guo, dàjiā dōu hěn lèguān.', 'Yes. I talked it over with my husband, my maternal grandfather, and my maternal grandmother; everyone is optimistic.', '동의하셨어요. 남편, 외할아버지, 외할머니께 다 상의했는데 모두 낙관적이에요.')],
    q: g('Who did B talk to?', 'B는 누구와 상의했나요?'),
    speaks: [speak(['我老婆很能干。'], 'Wǒ lǎopo hěn nénggàn.', 'My wife is very capable.', '제 아내는 아주 유능해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('老板', 'boss', '사장'), N('老公', 'husband', '남편'), N('姥姥', 'maternal grandmother', '외할머니'), N('老婆', 'wife', '아내'), N('姥爷', 'maternal grandfather', '외할아버지'), N('乐观', 'optimistic', '낙관적인')] }] },

  /* 117 */ { week: 117, title: g('Joy, tears, type', '즐거움, 눈물, 종류'), chapterTitle: '乐趣',
    words: [W('乐趣', 'lèqù', 'delight', '즐거움'), W('泪', 'lèi', 'tears', '눈물'), W('类', 'lèi', 'kind', '종류', pos.mw), W('泪水', 'lèishuǐ', 'tears', '눈물'), W('类似', 'lèisì', 'similar', '비슷하다', pos.verb), W('类型', 'lèixíng', 'type', '유형')],
    listen: [P('养花有很多乐趣。', 'Yǎng huā yǒu hěn duō lèqù.', 'Growing flowers brings many pleasures.', '꽃을 키우면 즐거움이 많아요.'), P('她眼里含着泪水。', 'Tā yǎn lǐ hánzhe lèishuǐ.', 'There were tears in her eyes.', '그녀의 눈에 눈물이 고였어요.')],
    builds: [build('This is a kind of fruit.', '이것은 한 종류의 과일이에요.', ['这', '是', '一', '类', '水果', '。'], ['泪', '类型'])],
    fill: fill(['这部电影属于哪种', null, '？'], ['类型'], ['类似', '泪']),
    bubble: P('他的经历和我很类似。', 'Tā de jīnglì hé wǒ hěn lèisì.', 'His experience is very similar to mine.', '그의 경험은 나와 아주 비슷해요.'),
    dialogue: [A('这个电影你看哭了吗？', 'Zhège diànyǐng nǐ kàn kū le ma?', 'Did you cry watching this movie?', '이 영화 보고 울었어요?'), B('哭了，眼泪都流下来了。这类电影我很喜欢，因为里面有很多生活的乐趣。', 'Kū le, yǎnlèi dōu liú xiàlái le. Zhè lèi diànyǐng wǒ hěn xǐhuan, yīnwèi lǐmiàn yǒu hěn duō shēnghuó de lèqù.', 'Yes, the tears came down. I like this kind of movie because it has a lot of life’s joys.', '울었어요. 눈물이 흘러내렸어요. 이런 종류의 영화는 생활의 즐거움이 많아서 좋아해요.')],
    q: g('Why does B like this kind of movie?', 'B는 왜 이런 영화를 좋아하나요?'),
    speaks: [speak(['这种类型的书很有意思。'], 'Zhè zhǒng lèixíng de shū hěn yǒuyìsi.', 'This type of book is very interesting.', '이런 유형의 책은 아주 재미있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('乐趣', 'delight', '즐거움'), N('泪', 'tears', '눈물'), N('类', 'kind', '종류'), N('泪水', 'tears', '눈물'), N('类似', 'similar', '비슷하다'), N('类型', 'type', '유형')] }] },

  /* 118 */ { week: 118, title: g('Pear, divorce, theory', '배, 이혼하다, 이론'), chapterTitle: '梨',
    words: [W('梨', 'lí', 'pear', '배'), W('离婚', 'líhūn', 'to divorce', '이혼하다', pos.verb), W('厘米', 'límǐ', 'centimeter', '센티미터', pos.mw), W('离职', 'lízhí', 'to resign', '퇴직하다', pos.verb), W('理论', 'lǐlùn', 'theory', '이론'), W('里头', 'lǐtou', 'inside', '안')],
    listen: [P('这个梨很甜。', 'Zhège lí hěn tián.', 'This pear is very sweet.', '이 배는 아주 달아요.'), P('这块木板长二十厘米。', 'Zhè kuài mùbǎn cháng èrshí límǐ.', 'This wooden board is twenty centimeters long.', '이 나무판은 길이가 20센티미터예요.')],
    builds: [build('The theory is in the book.', '이론은 책 안에 있어요.', ['理论', '在', '书', '里头', '。'], ['离婚', '离职'])],
    fill: fill(['他上个月', null, '了，去了另一家公司。'], ['离职'], ['离婚', '理论']),
    bubble: P('我们吃梨吧。', 'Wǒmen chī lí ba.', 'Let’s eat some pears.', '우리 배 먹어요.'),
    dialogue: [A('你听说了吗？他们要离婚了。', 'Nǐ tīngshuō le ma? Tāmen yào líhūn le.', 'Did you hear? They are getting divorced.', '들었어요? 그 둘이 이혼한대요.'), B('真的吗？我觉得理论上应该能解决，不过我也没想到。', 'Zhēn de ma? Wǒ juéde lǐlùn shàng yīnggāi néng jiějué, búguò wǒ yě méi xiǎngdào.', 'Really? In theory it should be solvable, but I didn’t expect it either.', '정말요? 이론상으로는 해결될 수 있을 것 같은데, 저도 생각 못 했어요.')],
    q: g('What did B say about the news?', 'B는 그 소식에 대해 무엇이라고 했나요?'),
    speaks: [speak(['这个箱子里头有书。'], 'Zhège xiāngzi lǐtou yǒu shū.', 'There are books inside this box.', '이 상자 안에 책이 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('梨', 'pear', '배'), N('离婚', 'to divorce', '이혼하다'), N('厘米', 'centimeter', '센티미터'), N('离职', 'to resign', '퇴직하다'), N('理论', 'theory', '이론'), N('里头', 'inside', '안')] }] },

  /* 119 */ { week: 119, title: g('Reason, power, immediate', '이유, 힘, 즉시'), chapterTitle: '理由',
    words: [W('理由', 'lǐyóu', 'reason', '이유'), W('力', 'lì', 'power', '힘', pos.noun), W('立即', 'lìjí', 'immediately', '즉시', pos.adv), W('立刻', 'lìkè', 'right away', '바로', pos.adv), W('力量', 'lìliàng', 'power', '힘, 역량'), W('利润', 'lìrùn', 'profit', '이윤')],
    listen: [P('你有什么理由迟到？', 'Nǐ yǒu shénme lǐyóu chídào?', 'What is your reason for being late?', '왜 늦었는지 이유가 뭐예요?'), P('他立刻去了医院。', 'Tā lìkè qù le yīyuàn.', 'He went to the hospital right away.', '그는 바로 병원에 갔어요.')],
    builds: [build('This company’s profit is very high.', '이 회사의 이윤은 아주 높아요.', ['这家', '公司', '的', '利润', '很高', '。'], ['力量', '立即'])],
    fill: fill(['团队的', null, '很大。'], ['力量'], ['力', '立刻']),
    bubble: P('请立即离开这里。', 'Qǐng lìjí líkāi zhèlǐ.', 'Please leave here immediately.', '즉시 여기를 떠나 주세요.'),
    dialogue: [A('你为什么要辞职？', 'Nǐ wèishénme yào cízhí?', 'Why do you want to resign?', '왜 그만두려고 해요?'), B('理由很简单，公司的利润不高，我想找更有力量的地方。', 'Lǐyóu hěn jiǎndān, gōngsī de lìrùn bù gāo, wǒ xiǎng zhǎo gèng yǒu lìliàng de dìfang.', 'The reason is simple: the company’s profit is not high, and I want to find a place with more strength.', '이유는 간단해요. 회사 이윤이 높지 않아서, 더 힘이 있는 곳을 찾고 싶어요.')],
    q: g('Why does B want to resign?', 'B는 왜 그만두려고 하나요?'),
    speaks: [speak(['我立刻回家。'], 'Wǒ lìkè huí jiā.', 'I will go home right away.', '저는 바로 집에 갈게요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('理由', 'reason', '이유'), N('力', 'power', '힘'), N('立即', 'immediately', '즉시'), N('立刻', 'right away', '바로'), N('力量', 'power', '힘, 역량'), N('利润', 'profit', '이윤')] }] },

  /* 120 */ { week: 120, title: g('Interest, use, unite', '이익, 이용하다, 연합하다'), chapterTitle: '利益',
    words: [W('利益', 'lìyì', 'benefit', '이익'), W('利用', 'lìyòng', 'to use', '이용하다', pos.verb), W('联合', 'liánhé', 'to unite', '연합하다', pos.verb), W('连接', 'liánjiē', 'to link', '연결하다', pos.verb), W('连忙', 'liánmáng', 'promptly', '얼른', pos.adv), W('连续', 'liánxù', 'to continue', '연속하다', pos.verb)],
    listen: [P('这样做对大家都有利益。', 'Zhèyàng zuò duì dàjiā dōu yǒu lìyì.', 'Doing it this way benefits everyone.', '이렇게 하면 모두에게 이익이 돼요.'), P('这座桥连接两条路。', 'Zhè zuò qiáo liánjiē liǎng tiáo lù.', 'This bridge connects two roads.', '이 다리는 두 길을 연결해요.')],
    builds: [build('We should make use of this chance.', '우리는 이 기회를 이용해야 해요.', ['我们', '要', '利用', '这个', '机会', '。'], ['联合', '连忙'])],
    fill: fill(['他', null, '地跑过来帮忙。'], ['连忙'], ['连续', '利益']),
    bubble: P('三天连续下雨。', 'Sān tiān liánxù xiàyǔ.', 'It rained for three days in a row.', '사흘 연속 비가 내렸어요.'),
    dialogue: [A('你们俩为什么要联合做这个项目？', 'Nǐmen liǎ wèishénme yào liánhé zuò zhège xiàngmù?', 'Why are you two joining forces on this project?', '두 분은 왜 이 프로젝트를 같이 하려고 해요?'), B('因为对双方都有利益。我们可以利用彼此的优势，连续合作一个月。','Yīnwèi duì shuāngfāng dōu yǒu lìyì. Wǒmen kěyǐ lìyòng bǐcǐ de yōushì, liánxù hézuò yí ge yuè.','Because it benefits both sides. We can use each other’s strengths and work together for a month in a row.','양쪽 모두에게 이익이 되니까요. 서로의 장점을 활용해서 한 달 동안 연속으로 협력할 수 있어요.')],
    q: g('How long will they cooperate?', '두 사람은 얼마나 오래 협력하나요?'),
    speaks: [speak(['请把这两根线连接起来。'], 'Qǐng bǎ zhè liǎng gēn xiàn liánjiē qǐlái.', 'Please connect these two wires.', '이 두 선을 연결해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('利益', 'benefit', '이익'), N('利用', 'to use', '이용하다'), N('联合', 'to unite', '연합하다'), N('连接', 'to link', '연결하다'), N('连忙', 'promptly', '얼른'), N('连续', 'to continue', '연속하다')] }] },

  /* 121 */ { week: 121, title: g('Complexion, love, grain', '안색, 연애, 식량'), chapterTitle: '脸色',
    words: [W('脸色', 'liǎnsè', 'complexion', '안색'), W('恋爱', 'liàn’ài', 'to be in love', '연애하다', pos.verb), W('良好', 'liánghǎo', 'good', '좋은', pos.adj), W('粮食', 'liángshi', 'grain', '식량'), W('量', 'liàng', 'amount', '양', pos.noun), W('了不起', 'liǎobuqǐ', 'amazing', '대단하다', pos.adj)],
    listen: [P('你的脸色不太好。', 'Nǐ de liǎnsè bú tài hǎo.', 'Your complexion doesn’t look very good.', '안색이 별로 좋지 않아요.'), P('他们在恋爱。', 'Tāmen zài liàn’ài.', 'They are in love.', '그들은 연애 중이에요.')],
    builds: [build('This is a good result.', '이것은 좋은 결과예요.', ['这是', '一个', '良好', '的', '结果', '。'], ['粮食', '了不起'])],
    fill: fill(['这次的', null, '很大。'], ['量'], ['脸色', '粮食']),
    bubble: P('你真了不起！', 'Nǐ zhēn liǎobuqǐ!', 'You are truly amazing!', '정말 대단하세요!'),
    dialogue: [A('你的朋友最近怎么了？脸色很差。', 'Nǐ de péngyou zuìjìn zěnme le? Liǎnsè hěn chà.', 'What happened to your friend recently? Their face looks bad.', '친구가 요즘 왜 그래요? 안색이 안 좋아 보여요.'), B('他在恋爱，压力量也很大。不过工作状态良好，大家都觉得他了不起。','Tā zài liàn’ài, yālì liàng yě hěn dà. Búguò gōngzuò zhuàngtài liánghǎo, dàjiā dōu juéde tā liǎobuqǐ.','He is in love, and the amount of pressure is high too. But his work condition is good, and everyone thinks he is amazing.','연애 중이라 부담도 많이 느껴요. 그래도 일하는 상태는 좋아서 다들 대단하다고 생각해요.')],
    q: g('How is his work?', '그의 일 상태는 어떤가요?'),
    speaks: [speak(['我们要保护粮食。'], 'Wǒmen yào bǎohù liángshi.', 'We must protect food supplies.', '우리는 식량을 보호해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('脸色', 'complexion', '안색'), N('恋爱', 'to be in love', '연애하다'), N('良好', 'good', '좋은'), N('粮食', 'grain', '식량'), N('量', 'amount', '양'), N('了不起', 'amazing', '대단하다')] }] },

  /* 122 */ { week: 122, title: g('Train, temporary, bell', '열차, 임시의, 종'), chapterTitle: '列车',
    words: [W('列车', 'lièchē', 'train', '열차'), W('临时', 'línshí', 'temporary', '임시의', pos.adj), W('铃', 'líng', 'bell', '방울, 벨'), W('灵活', 'línghuó', 'flexible', '유연한', pos.adj), W('领', 'lǐng', 'collar', '옷깃', pos.noun), W('领带', 'lǐngdài', 'necktie', '넥타이')],
    listen: [P('这趟列车去北京。', 'Zhè tàng lièchē qù Běijīng.', 'This train goes to Beijing.', '이 열차는 베이징에 가요.'), P('门铃响了。', 'Ménlíng xiǎng le.', 'The doorbell rang.', '초인종이 울렸어요.')],
    builds: [build('He wears a tie.', '그는 넥타이를 매요.', ['他', '打', '领带', '。'], ['领', '灵活'])],
    fill: fill(['我们请了一个', null, '的工作人员。'], ['临时'], ['灵活', '领带']),
    bubble: P('这个安排很灵活。', 'Zhège ānpái hěn línghuó.', 'This arrangement is very flexible.', '이 일정은 아주 유연해요.'),
    dialogue: [A('你明天几点的列车？', 'Nǐ míngtiān jǐ diǎn de lièchē?', 'What time is your train tomorrow?', '내일 몇 시 열차예요?'), B('早上七点。我请了临时假，行程可以灵活安排。','Zǎoshang qī diǎn. Wǒ qǐng le línshí jià, xíngchéng kěyǐ línghuó ānpái.','Seven in the morning. I took a temporary leave, so my schedule can be arranged flexibly.','아침 7시요. 임시 휴가를 냈어서 일정을 유연하게 짤 수 있어요.')],
    q: g('When is B’s train?', 'B의 열차는 몇 시인가요?'),
    speaks: [speak(['请系好领带的结。'], 'Qǐng jì hǎo lǐngdài de jié.', 'Please tie your necktie knot.', '넥타이 매듭을 잘 매 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('列车', 'train', '열차'), N('临时', 'temporary', '임시의'), N('铃', 'bell', '방울, 벨'), N('灵活', 'flexible', '유연한'), N('领', 'collar', '옷깃'), N('领带', 'necktie', '넥타이')] }] },

  /* 123 */ { week: 123, title: g('Leader, collect, lead', '지도자, 받아 가다, 앞서다'), chapterTitle: '领导',
    words: [W('领导', 'lǐngdǎo', 'leader', '지도자'), W('领取', 'lǐngqǔ', 'to collect', '받아 가다', pos.verb), W('领先', 'lǐngxiān', 'to lead', '앞서다', pos.verb), W('领域', 'lǐngyù', 'field', '분야'), W('令', 'lìng', 'to order', '명령하다', pos.verb), W('流传', 'liúchuán', 'to spread', '전해지다', pos.verb)],
    listen: [P('我们的领导很有能力。', 'Wǒmen de lǐngdǎo hěn yǒu nénglì.', 'Our leader is very capable.', '우리 지도자는 아주 유능해요.'), P('请到这里领取材料。', 'Qǐng dào zhèlǐ lǐngqǔ cáiliào.', 'Please come here to collect the materials.', '여기 와서 자료를 받아 가세요.')],
    builds: [build('Our company leads in this field.', '우리 회사는 이 분야에서 앞서 있어요.', ['我们', '公司', '在', '这个', '领域', '领先', '。'], ['令', '流传'])],
    fill: fill(['这个故事', null, '了很多年。'], ['流传'], ['领先', '令']),
    bubble: P('他在科技领域很有名。', 'Tā zài kējì lǐngyù hěn yǒumíng.', 'He is very famous in the field of technology.', '그는 과학 기술 분야에서 아주 유명해요.'),
    dialogue: [A('你们的领导这次有什么安排？', 'Nǐmen de lǐngdǎo zhè cì yǒu shénme ānpái?', 'What is your leader’s plan this time?', '이번에 지도자가 무슨 계획이 있어요?'), B('领导要我们去领取新的设备，然后在这个领域里领先。', 'Lǐngdǎo yào wǒmen qù lǐngqǔ xīn de shèbèi, ránhòu zài zhège lǐngyù lǐ lǐngxiān.', 'The leader wants us to go and collect the new equipment, and then take the lead in this field.', '지도자가 우리에게 새 장비를 받아 오라고 했어요. 그리고 이 분야에서 앞서 나가자고 하셨어요.')],
    q: g('What must B collect?', 'B는 무엇을 받아 와야 하나요?'),
    speaks: [speak(['老师令我们安静。'], 'Lǎoshī lìng wǒmen ānjìng.', 'The teacher ordered us to be quiet.', '선생님이 우리에게 조용히 하라고 하셨어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('领导', 'leader', '지도자'), N('领取', 'to collect', '받아 가다'), N('领先', 'to lead', '앞서다'), N('领域', 'field', '분야'), N('令', 'to order', '명령하다'), N('流传', 'to spread', '전해지다')] }] },

  /* 124 */ { week: 124, title: g('Flu, browse, message', '독감, 검색하다, 메시지'), chapterTitle: '流感',
    words: [W('流感', 'liúgǎn', 'flu', '독감'), W('浏览', 'liúlǎn', 'to browse', '둘러보다', pos.verb), W('留言', 'liúyán', 'to leave a message', '메시지를 남기다', pos.verb), W('龙', 'lóng', 'dragon', '용'), W('漏', 'lòu', 'to leak', '새다', pos.verb), W('录', 'lù', 'to record', '녹화하다', pos.verb)],
    listen: [P('今年的流感很严重。', 'Jīnnián de liúgǎn hěn yánzhòng.', 'This year’s flu is very serious.', '올해 독감이 아주 심해요.'), P('我在网上浏览了很多信息。', 'Wǒ zài wǎngshàng liúlǎn le hěn duō xìnxī.', 'I browsed a lot of information online.', '인터넷에서 많은 정보를 둘러봤어요.')],
    builds: [build('Please leave a message for me.', '저에게 메시지를 남겨 주세요.', ['请', '给', '我', '留言', '。'], ['录', '漏'])],
    fill: fill(['屋顶有个', null, '，要修一下。'], ['漏'], ['龙', '录']),
    bubble: P('这条龙在画里很可爱。', 'Zhè tiáo lóng zài huà lǐ hěn kě’ài.', 'This dragon is very cute in the painting.', '그림 속 이 용은 아주 귀여워요.'),
    dialogue: [A('你感冒了吗？脸色不好。', 'Nǐ gǎnmào le ma? Liǎnsè bù hǎo.', 'Do you have a cold? You look unwell.', '감기 걸렸어요? 안색이 안 좋아요.'), B('是流感。我在网上浏览了一下，还给医生留言了，他说得多休息。', 'Shì liúgǎn. Wǒ zài wǎngshàng liúlǎn le yíxià, hái gěi yīshēng liúyán le, tā shuō děi duō xiūxi.', 'It is the flu. I looked it up online and left a message for the doctor; he said I should rest a lot.', '독감이에요. 인터넷에서 찾아보고 의사 선생님께 메시지도 남겼는데, 많이 쉬라고 하셨어요.')],
    q: g('What did the doctor say?', '의사 선생님은 무엇이라고 했나요?'),
    speaks: [speak(['请把这段话录下来。'], 'Qǐng bǎ zhè duàn huà lù xiàlái.', 'Please record this passage.', '이 대목을 녹음해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('流感', 'flu', '독감'), N('浏览', 'to browse', '둘러보다'), N('留言', 'to leave a message', '메시지를 남기다'), N('龙', 'dragon', '용'), N('漏', 'to leak', '새다'), N('录', 'to record', '녹화하다')] }] },
];
