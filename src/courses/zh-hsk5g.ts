// HSK 5 exam prep, part G: lessons 71–80 (HSK 3.0 Level 5, words 2421–2480 in list order).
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

export const HSK5G: Lesson[] = [
  /* 71 */ { week: 71, title: g('Make up, ancient, drum', '구성하다, 오래된, 북'), chapterTitle: '构成',
    words: [W('构成', 'gòuchéng', 'to make up', '구성하다', pos.verb), W('古', 'gǔ', 'ancient', '오래된', pos.adj), W('鼓', 'gǔ', 'drum', '북'), W('古代', 'gǔdài', 'ancient times', '고대'), W('古老', 'gǔlǎo', 'ancient', '오래된', pos.adj), W('鼓掌', 'gǔzhǎng', 'to applaud', '박수치다', pos.verb)],
    listen: [P('水是由两种元素构成的。', 'Shuǐ shì yóu liǎng zhǒng yuánsù gòuchéng de.', 'Water is made up of two elements.', '물은 두 가지 원소로 구성돼요.'), P('大家都为他鼓掌。', 'Dàjiā dōu wèi tā gǔzhǎng.', 'Everyone applauded him.', '모두 그에게 박수를 쳤어요.')],
    builds: [build('This old bridge is very famous.', '이 오래된 다리는 아주 유명해요.', ['这座', '古老', '的', '桥', '很', '有名', '。'], ['古代', '鼓'])],
    fill: fill(['这是', null, '的文字。'], ['古代'], ['古老', '鼓掌']),
    bubble: P('这个小镇很古老。', 'Zhège xiǎo zhèn hěn gǔlǎo.', 'This small town is very old.', '이 작은 마을은 아주 오래됐어요.'),
    dialogue: [A('你们听过那个鼓的声音吗？', 'Nǐmen tīng guo nà ge gǔ de shēngyīn ma?', 'Have you heard the sound of that drum?', '그 북 소리 들어 보셨어요?'), B('听过，古代的鼓声很有气势。大家听完都鼓掌了。', 'Tīng guo, gǔdài de gǔshēng hěn yǒu qìshì. Dàjiā tīng wán dōu gǔzhǎng le.', 'Yes, the drum sound from ancient times is very impressive. Everyone applauded after listening.', '들어 봤어요. 고대의 북소리는 아주 웅장해요. 다들 듣고 박수를 쳤어요.')],
    q: g('What did everyone do after listening?', '모두 들은 뒤에 무엇을 했나요?'),
    speaks: [speak(['这些积木构成了一座城堡。'], 'Zhèxiē jīmù gòuchéng le yí zuò chéngbǎo.', 'These blocks make up a castle.', '이 블록들이 성 하나를 이뤄요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('构成', 'to make up', '구성하다'), N('古', 'ancient', '오래된'), N('鼓', 'drum', '북'), N('古代', 'ancient times', '고대'), N('古老', 'ancient', '오래된'), N('鼓掌', 'to applaud', '박수치다')] }] },

  /* 72 */ { week: 72, title: g('Fixed, hometown, observe', '고정된, 고향, 관찰하다'), chapterTitle: '固定',
    words: [W('固定', 'gùdìng', 'fixed', '고정된', pos.adj), W('故乡', 'gùxiāng', 'hometown', '고향'), W('挂号', 'guàhào', 'to register', '접수하다', pos.verb), W('怪', 'guài', 'strange', '이상한', pos.adj), W('关闭', 'guānbì', 'to close', '닫다', pos.verb), W('观察', 'guānchá', 'to observe', '관찰하다', pos.verb)],
    listen: [P('桌子要固定在地上。', 'Zhuōzi yào gùdìng zài dì shàng.', 'The table must be fixed to the floor.', '탁자는 바닥에 고정해야 해요.'), P('我想去医院挂号。', 'Wǒ xiǎng qù yīyuàn guàhào.', 'I want to go to the hospital to register.', '병원에 가서 접수하고 싶어요.')],
    builds: [build('He returns to his hometown every year.', '그는 매년 고향에 돌아가요.', ['他', '每年', '都', '回', '故乡', '。'], ['怪', '观察'])],
    fill: fill(['我们会', null, '实验的变化。'], ['观察'], ['关闭', '怪']),
    bubble: P('商店晚上九点关闭。', 'Shāngdiàn wǎnshang jiǔ diǎn guānbì.', 'The store closes at nine in the evening.', '가게는 저녁 9시에 문을 닫아요.'),
    dialogue: [A('你今天怎么这么晚才到医院？', 'Nǐ jīntiān zěnme zhème wǎn cái dào yīyuàn?', 'Why did you arrive at the hospital so late today?', '오늘 병원에 왜 이렇게 늦게 왔어요?'), B('挂号的人太多了。医生还在观察，我怪自己没早来。', 'Guàhào de rén tài duō le. Yīshēng hái zài guānchá, wǒ guài zìjǐ méi zǎo lái.', 'There were too many people registering. The doctor is still observing; I blame myself for not coming early.', '접수하는 사람이 너무 많았어요. 의사 선생님은 아직 관찰 중이에요. 일찍 오지 않은 제 자신이 원망스러워요.')],
    q: g('Why did B arrive late?', 'B는 왜 늦게 왔나요?'),
    speaks: [speak(['请把门固定好。'], 'Qǐng bǎ mén gùdìng hǎo.', 'Please fix the door in place.', '문을 잘 고정해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('固定', 'fixed', '고정된'), N('故乡', 'hometown', '고향'), N('挂号', 'to register', '접수하다'), N('怪', 'strange', '이상한'), N('关闭', 'to close', '닫다'), N('观察', 'to observe', '관찰하다')] }] },

  /* 73 */ { week: 73, title: g('Viewpoint, champion, light', '관점, 우승자, 빛'), chapterTitle: '观点',
    words: [W('观点', 'guāndiǎn', 'viewpoint', '관점'), W('观念', 'guānniàn', 'concept', '관념'), W('冠军', 'guànjūn', 'champion', '우승자'), W('光临', 'guānglín', 'to visit (polite)', '왕림하다', pos.verb), W('光明', 'guāngmíng', 'bright', '밝은', pos.adj), W('光线', 'guāngxiàn', 'light', '빛')],
    listen: [P('我们的观点不一样。', 'Wǒmen de guāndiǎn bù yíyàng.', 'Our viewpoints are different.', '우리의 관점은 달라요.'), P('他是今年的比赛冠军。', 'Tā shì jīnnián de bǐsài guànjūn.', 'He is this year’s competition champion.', '그는 올해 대회 우승자예요.')],
    builds: [build('Welcome to our shop.', '저희 가게에 오신 것을 환영합니다.', ['欢迎', '您', '光临', '我们', '的', '店', '。'], ['冠军', '光线'])],
    fill: fill(['这个房间的', null, '很暗。'], ['光线'], ['光明', '观念']),
    bubble: P('未来一定很光明。', 'Wèilái yídìng hěn guāngmíng.', 'The future will certainly be bright.', '미래는 분명 밝을 거예요.'),
    dialogue: [A('你的观念跟以前不一样了。', 'Nǐ de guānniàn gēn yǐqián bù yíyàng le.', 'Your ideas have changed from before.', '생각이 예전과 달라졌네요.'), B('是的，现在我的观点更开放。我觉得未来很光明。', 'Shì de, xiànzài wǒ de guāndiǎn gèng kāifàng. Wǒ juéde wèilái hěn guāngmíng.', 'Yes, my viewpoint is more open now. I think the future is bright.', '네, 지금은 제 관점이 더 열려 있어요. 미래가 밝다고 생각해요.')],
    q: g('How has B’s viewpoint changed?', 'B의 관점은 어떻게 바뀌었나요?'),
    speaks: [speak(['阳光的光线很温暖。'], 'Yángguāng de guāngxiàn hěn wēnnuǎn.', 'The sunlight is warm.', '햇살이 따뜻해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('观点', 'viewpoint', '관점'), N('观念', 'concept', '관념'), N('冠军', 'champion', '우승자'), N('光临', 'to visit (polite)', '왕림하다'), N('光明', 'bright', '밝은'), N('光线', 'light', '빛')] }] },

  /* 74 */ { week: 74, title: g('Wide, square, regularity', '넓은, 광장, 규칙'), chapterTitle: '广',
    words: [W('广', 'guǎng', 'wide', '넓은', pos.adj), W('广场', 'guǎngchǎng', 'square', '광장'), W('广大', 'guǎngdà', 'vast', '광대한', pos.adj), W('广泛', 'guǎngfàn', 'widespread', '광범위한', pos.adj), W('规律', 'guīlǜ', 'regularity', '규칙, 법칙'), W('规模', 'guīmó', 'scale', '규모')],
    listen: [P('这个广场很大。', 'Zhège guǎngchǎng hěn dà.', 'This square is very big.', '이 광장은 아주 커요.'), P('这个问题受到广泛关注。', 'Zhège wèntí shòudào guǎngfàn guānzhù.', 'This issue has received widespread attention.', '이 문제는 광범위한 관심을 받고 있어요.')],
    builds: [build('The scale of this event is very large.', '이 행사의 규모는 아주 커요.', ['这次', '活动', '的', '规模', '很', '大', '。'], ['规律', '广场'])],
    fill: fill(['自然界有很多', null, '。'], ['规律'], ['广泛', '规模']),
    bubble: P('人们在广场上跳舞。', 'Rénmen zài guǎngchǎng shàng tiàowǔ.', 'People dance in the square.', '사람들이 광장에서 춤을 춰요.'),
    dialogue: [A('这个城市的节日活动怎么样？', 'Zhège chéngshì de jiérì huódòng zěnmeyàng?', 'How are the festival events in this city?', '이 도시의 축제 행사는 어때요?'), B('规模很大，很多市民来参加。广场上到处都是人，广大市民都很开心。', 'Guīmó hěn dà, hěn duō shìmín lái cānjiā. Guǎngchǎng shàng dàochù dōu shì rén, guǎngdà shìmín dōu hěn kāixīn.', 'The scale is large, and many citizens come to join. There are people everywhere in the square, and the vast crowd of citizens are all happy.', '규모가 커요. 많은 시민이 참여해요. 광장에는 사람들이 가득하고, 많은 시민이 모두 즐거워해요.')],
    q: g('How is the square described?', '광장은 어떻게 묘사되나요?'),
    speaks: [speak(['这些现象有一定的规律。'], 'Zhèxiē xiànxiàng yǒu yídìng de guīlǜ.', 'These phenomena follow certain patterns.', '이 현상들에는 일정한 규칙이 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('广', 'wide', '넓은'), N('广场', 'square', '광장'), N('广大', 'vast', '광대한'), N('广泛', 'widespread', '광범위한'), N('规律', 'regularity', '규칙, 법칙'), N('规模', 'scale', '규모')] }] },

  /* 75 */ { week: 75, title: g('Rule, surname, pot', '규칙, 성함, 냄비'), chapterTitle: '规则',
    words: [W('规则', 'guīzé', 'rule', '규칙'), W('贵姓', 'guìxìng', 'your surname', '성함', pos.pron), W('柜子', 'guìzi', 'cabinet', '장'), W('滚', 'gǔn', 'to roll; to get lost', '구르다, 꺼지다', pos.verb), W('锅', 'guō', 'pot', '냄비'), W('国画', 'guóhuà', 'traditional painting', '전통화')],
    listen: [P('比赛要遵守规则。', 'Bǐsài yào zūnshǒu guīzé.', 'You must follow the rules in the competition.', '대회에서는 규칙을 지켜야 해요.'), P('他的国画很有名。', 'Tā de guóhuà hěn yǒumíng.', 'His traditional paintings are very famous.', '그의 전통화는 아주 유명해요.')],
    builds: [build('There is a big pot in the kitchen.', '주방에 큰 냄비가 하나 있어요.', ['厨房', '里', '有', '一口', '大锅', '。'], ['柜子', '滚'])],
    fill: fill(['请把衣服放进', null, '里。'], ['柜子'], ['锅', '滚']),
    bubble: P('您贵姓？', 'Nín guìxìng?', 'May I ask your surname?', '성함이 어떻게 되세요?'),
    dialogue: [A('您好，请问您贵姓？', 'Nín hǎo, qǐngwèn nín guìxìng?', 'Hello, may I ask your name?', '안녕하세요, 성함이 어떻게 되세요?'), B('我姓金。我想买一幅国画，放在柜子旁边。', 'Wǒ xìng Jīn. Wǒ xiǎng mǎi yì fú guóhuà, fàng zài guìzi pángbiān.', 'My surname is Kim. I want to buy a traditional painting to put next to the cabinet.', '김씨예요. 전통화 한 점을 사서 장 옆에 두고 싶어요.')],
    q: g('What does B want to buy?', 'B는 무엇을 사고 싶나요?'),
    speaks: [speak(['小心，别让锅烫到你。'], 'Xiǎoxīn, bié ràng guō tàng dào nǐ.', 'Be careful, do not let the pot burn you.', '조심하세요, 냄비에 데이지 않게요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('规则', 'rule', '규칙'), N('贵姓', 'your surname', '성함'), N('柜子', 'cabinet', '장'), N('滚', 'to roll; to get lost', '구르다, 꺼지다'), N('锅', 'pot', '냄비'), N('国画', 'traditional painting', '전통화')] }] },

  /* 76 */ { week: 76, title: g('National Day, sure enough, fruit', '국경절, 역시, 열매'), chapterTitle: '国庆',
    words: [W('国庆', 'guóqìng', 'National Day', '국경절'), W('果然', 'guǒrán', 'sure enough', '역시', pos.adv), W('果实', 'guǒshí', 'fruit', '열매'), W('过度', 'guòdù', 'excessive', '과도한', pos.adj), W('过分', 'guòfèn', 'excessive', '지나친', pos.adj), W('过敏', 'guòmǐn', 'to be allergic', '알레르기가 있다', pos.verb)],
    listen: [P('国庆节那天，大家都放假。', 'Guóqìng jié nà tiān, dàjiā dōu fàngjià.', 'On National Day everyone has a day off.', '국경절에는 모두 쉬어요.'), P('他果然按时到了。', 'Tā guǒrán ànshí dào le.', 'Sure enough, he arrived on time.', '역시 그는 제때 도착했어요.')],
    builds: [build('He is allergic to pollen.', '그는 꽃가루 알레르기가 있어요.', ['他', '对', '花粉', '过敏', '。'], ['过度', '过分'])],
    fill: fill(['你不要', null, '地担心。'], ['过分'], ['果实', '国庆']),
    bubble: P('树上结满了果实。', 'Shù shàng jiéman le guǒshí.', 'The tree is full of fruit.', '나무에 열매가 가득 열렸어요.'),
    dialogue: [A('你昨天说会来，果然来了！', 'Nǐ zuótiān shuō huì lái, guǒrán lái le!', 'You said you would come, and sure enough you did!', '어제 온다고 하더니 역시 왔네요!'), B('国庆节放假，我当然会来。不过我对花粉过敏，待久了会不舒服。', 'Guóqìng jié fàngjià, wǒ dāngrán huì lái. Búguò wǒ duì huāfěn guòmǐn, dài jiǔ le huì bù shūfu.', 'It’s National Day, so of course I came. But I’m allergic to pollen, so I feel unwell if I stay long.', '국경절이라 당연히 왔죠. 다만 꽃가루 알레르기가 있어서 오래 있으면 불편해요.')],
    q: g('Why does B not stay long?', 'B는 왜 오래 있지 못하나요?'),
    speaks: [speak(['这些果实已经成熟了。'], 'Zhèxiē guǒshí yǐjīng chéngshú le.', 'These fruits are already ripe.', '이 열매들은 이미 익었어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('国庆', 'National Day', '국경절'), N('果然', 'sure enough', '역시'), N('果实', 'fruit', '열매'), N('过度', 'excessive', '과도한'), N('过分', 'excessive', '지나친'), N('过敏', 'to be allergic', '알레르기가 있다')] }] },

  /* 77 */ { week: 77, title: g('Expire, customs, seafood', '만료되다, 세관, 해산물'), chapterTitle: '过期',
    words: [W('过期', 'guòqī', 'to expire', '만료되다', pos.verb), W('过于', 'guòyú', 'too much', '너무', pos.adv), W('哈', 'hā', 'ha', '하하', pos.interj), W('海关', 'hǎiguān', 'customs', '세관'), W('海外', 'hǎiwài', 'overseas', '해외'), W('海鲜', 'hǎixiān', 'seafood', '해산물')],
    listen: [P('这罐牛奶已经过期了。', 'Zhè guàn niúnǎi yǐjīng guòqī le.', 'This carton of milk has expired.', '이 우유는 유통기한이 지났어요.'), P('他在海外工作了五年。', 'Tā zài hǎiwài gōngzuò le wǔ nián.', 'He worked overseas for five years.', '그는 해외에서 5년 동안 일했어요.')],
    builds: [build('The seafood here is very fresh.', '여기 해산물은 아주 신선해요.', ['这里', '的', '海鲜', '很', '新鲜', '。'], ['哈', '过于'])],
    fill: fill(['他一下飞机就去', null, '检查行李。'], ['海关'], ['海外', '海鲜']),
    bubble: P('哈哈，这个笑话太好笑了！', 'Hāhā, zhège xiàohuà tài hǎoxiào le!', 'Ha ha, this joke is so funny!', '하하, 이 농담 정말 웃겨요!'),
    dialogue: [A('你的会员卡怎么了？', 'Nǐ de huìyuán kǎ zěnme le?', 'What happened to your membership card?', '회원 카드 왜 그래요?'), B('已经过期了。哈，我还以为它一直有效呢。', 'Yǐjīng guòqī le. Hā, wǒ hái yǐwéi tā yìzhí yǒuxiào ne.', 'It has expired. Ha, I thought it was still valid.', '만료됐어요. 하, 아직 유효한 줄 알았어요.')],
    q: g('What is wrong with B’s card?', 'B의 카드는 무엇이 문제인가요?'),
    speaks: [speak(['我们在海边吃海鲜。'], 'Wǒmen zài hǎibiān chī hǎixiān.', 'We eat seafood by the sea.', '우리는 바닷가에서 해산물을 먹어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('过期', 'to expire', '만료되다'), N('过于', 'too much', '너무'), N('哈', 'ha', '하하'), N('海关', 'customs', '세관'), N('海外', 'overseas', '해외'), N('海鲜', 'seafood', '해산물')] }] },

  /* 78 */ { week: 78, title: g('Contain, sweat, industry', '포함하다, 땀, 업계'), chapterTitle: '含',
    words: [W('含', 'hán', 'to contain', '포함하다', pos.verb), W('含量', 'hánliàng', 'content', '함량'), W('含有', 'hányǒu', 'to contain', '함유하다', pos.verb), W('汗水', 'hànshuǐ', 'sweat', '땀'), W('行', 'háng', 'row', '줄, 행', pos.mw), W('行业', 'hángyè', 'industry', '업계')],
    listen: [P('这种饮料含有很多糖。', 'Zhè zhǒng yǐnliào hányǒu hěn duō táng.', 'This drink contains a lot of sugar.', '이 음료에는 당분이 많이 들어 있어요.'), P('他的努力都化成了汗水。', 'Tā de nǔlì dōu huàchéng le hànshuǐ.', 'All his efforts turned into sweat.', '그의 노력은 모두 땀으로 바뀌었어요.')],
    builds: [build('The words in the first row are big.', '첫 줄의 글자가 커요.', ['第一', '行', '的', '字', '很', '大', '。'], ['行业', '含量'])],
    fill: fill(['这个', null, '很高，对健康有影响。'], ['含量'], ['含有', '汗水']),
    bubble: P('他在这个行业工作了十年。', 'Tā zài zhège hángyè gōngzuò le shí nián.', 'He has worked in this industry for ten years.', '그는 이 업계에서 10년간 일했어요.'),
    dialogue: [A('为什么你满头大汗？', 'Wèishénme nǐ mǎntóu dàhàn?', 'Why are you covered in sweat?', '왜 이렇게 땀을 흘리세요?'), B('我刚搬完行李。这个行业很辛苦，但是汗水没有白流。', 'Wǒ gāng bān wán xíngli. Zhège hángyè hěn xīnkǔ, dànshì hànshuǐ méiyǒu bái liú.', 'I just finished moving luggage. This industry is hard, but the sweat was not wasted.', '방금 짐을 옮겼어요. 이 업계는 힘들지만 땀은 헛되지 않았어요.')],
    q: g('Why is B sweating?', 'B는 왜 땀을 흘리나요?'),
    speaks: [speak(['这包饼干含有坚果。'], 'Zhè bāo bǐnggān hányǒu jiānguǒ.', 'This pack of biscuits contains nuts.', '이 과자 봉지에는 견과류가 들어 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('含', 'to contain', '포함하다'), N('含量', 'content', '함량'), N('含有', 'to contain', '함유하다'), N('汗水', 'sweat', '땀'), N('行', 'row', '줄, 행'), N('行业', 'industry', '업계')] }] },

  /* 79 */ { week: 79, title: g('Good review, good luck, curious', '좋은 평가, 행운, 호기심 많은'), chapterTitle: '好评',
    words: [W('好评', 'hǎopíng', 'positive review', '좋은 평가'), W('好运', 'hǎoyùn', 'good luck', '행운'), W('好转', 'hǎozhuǎn', 'to improve', '호전되다', pos.verb), W('好', 'hào', 'to like', '좋아하다', pos.verb), W('好奇', 'hàoqí', 'curious', '호기심 많은', pos.adj), W('合', 'hé', 'to suit', '맞다', pos.verb)],
    listen: [P('这家店收到很多好评。', 'Zhè jiā diàn shōudào hěn duō hǎopíng.', 'This store has received many positive reviews.', '이 가게는 좋은 평가를 많이 받았어요.'), P('他的病情好转了。', 'Tā de bìngqíng hǎozhuǎn le.', 'His condition has improved.', '그의 병세가 호전됐어요.')],
    builds: [build('He is curious about this machine.', '그는 이 기계가 궁금해요.', ['他', '很', '好奇', '这个', '机器', '。'], ['好运', '合'])],
    fill: fill(['我祝你', null, '！'], ['好运'], ['好评', '好奇']),
    bubble: P('我喜欢喝茶，尤其是绿茶。', 'Wǒ hào hē chá, yóuqí shì lǜchá.', 'I like drinking tea, especially green tea.', '저는 차를 좋아해요, 특히 녹차요.'),
    dialogue: [A('你的病好了吗？', 'Nǐ de bìng hǎo le ma?', 'Are you better now?', '병은 나았어요?'), B('好转了很多，谢谢你。我觉得自己真是有好运。', 'Hǎozhuǎn le hěn duō, xièxie nǐ. Wǒ juéde zìjǐ zhēn shì yǒu hǎoyùn.', 'I’m much better, thank you. I feel really lucky.', '많이 좋아졌어요, 고마워요. 정말 운이 좋은 것 같아요.')],
    q: g('How is B now?', 'B는 지금 어떤가요?'),
    speaks: [speak(['我很好奇你的答案。'], 'Wǒ hěn hàoqí nǐ de dá’àn.', 'I am curious about your answer.', '당신의 답이 궁금해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('好评', 'positive review', '좋은 평가'), N('好运', 'good luck', '행운'), N('好转', 'to improve', '호전되다'), N('好', 'to like', '좋아하다'), N('好奇', 'curious', '호기심 많은'), N('合', 'to suit', '맞다')] }] },

  /* 80 */ { week: 80, title: g('Lawful, boxed meal, contract', '합법적인, 도시락, 계약서'), chapterTitle: '合法',
    words: [W('合法', 'héfǎ', 'lawful', '합법적인', pos.adj), W('盒饭', 'héfàn', 'boxed meal', '도시락'), W('合理', 'hélǐ', 'reasonable', '합리적인', pos.adj), W('河流', 'héliú', 'river', '강'), W('合同', 'hétóng', 'contract', '계약서'), W('合影', 'héyǐng', 'group photo', '단체 사진을 찍다', pos.verb)],
    listen: [P('这份合同是合法的。', 'Zhè fèn hétóng shì héfǎ de.', 'This contract is lawful.', '이 계약서는 합법적이에요.'), P('这条河流很长。', 'Zhè tiáo héliú hěn cháng.', 'This river is very long.', '이 강은 아주 길어요.')],
    builds: [build('They took a group photo together.', '그들은 함께 단체 사진을 찍었어요.', ['他们', '一起', '合影', '留念', '。'], ['盒饭', '合理'])],
    fill: fill(['我们午饭吃的是', null, '。'], ['盒饭'], ['合理', '河流']),
    bubble: P('这个价格很合理。', 'Zhège jiàgé hěn hélǐ.', 'This price is reasonable.', '이 가격은 합리적이에요.'),
    dialogue: [A('这份合同你看过了吗？', 'Zhè fèn hétóng nǐ kàn guo le ma?', 'Have you looked at this contract?', '이 계약서 보셨어요?'), B('看过了，条款很合理，也是合法的。签完我们可以去河边合影。', 'Kàn guo le, tiáokuǎn hěn hélǐ, yě shì héfǎ de. Qiān wán wǒmen kěyǐ qù hébiān héyǐng.', 'I have. The terms are reasonable and it is lawful too. After signing we can go to the riverside for a group photo.', '봤어요. 조건도 합리적이고 합법적이에요. 서명하고 나서 강가에서 단체 사진을 찍어요.')],
    q: g('What will they do after signing?', '서명한 뒤 무엇을 하기로 했나요?'),
    speaks: [speak(['我们吃盒饭吧。'], 'Wǒmen chī héfàn ba.', 'Let’s eat boxed meals.', '우리 도시락 먹어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('合法', 'lawful', '합법적인'), N('盒饭', 'boxed meal', '도시락'), N('合理', 'reasonable', '합리적인'), N('河流', 'river', '강'), N('合同', 'contract', '계약서'), N('合影', 'group photo', '단체 사진을 찍다')] }] },
];
