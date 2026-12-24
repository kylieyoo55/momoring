// HSK 5 exam prep, part M: lessons 125–134 (HSK 3.0 Level 5, words 2739–2798 in list order).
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

export const HSK5M: Lesson[] = [
  /* 125 */ { week: 125, title: g('Land, admit, passer-by', '육지, 합격시키다, 행인'), chapterTitle: '陆地',
    words: [W('陆地', 'lùdì', 'dry land', '육지'), W('录取', 'lùqǔ', 'to admit', '합격시키다', pos.verb), W('路人', 'lùrén', 'passer-by', '행인'), W('路线', 'lùxiàn', 'route', '노선'), W('陆续', 'lùxù', 'one after another', '잇따라', pos.adv), W('录音', 'lùyīn', 'sound recording', '녹음', pos.verb)],
    listen: [P('飞机降落在陆地上。', 'Fēijī jiàngluò zài lùdì shàng.', 'The plane landed on dry land.', '비행기가 육지에 착륙했어요.'), P('他被大学录取了。', 'Tā bèi dàxué lùqǔ le.', 'He was admitted to university.', '그는 대학에 합격했어요.')],
    builds: [build('This bus route is very long.', '이 버스 노선은 아주 길어요.', ['这条', '公交', '路线', '很', '长', '。'], ['陆续', '路人'])],
    fill: fill(['请先', null, '一段录音。'], ['录音'], ['路人', '陆地']),
    bubble: P('客人陆续到了。', 'Kèrén lùxù dào le.', 'The guests arrived one after another.', '손님들이 잇따라 도착했어요.'),
    dialogue: [A('你的录取通知书收到了吗？', 'Nǐ de lùqǔ tōngzhīshū shōu dào le ma?', 'Did you receive your admission letter?', '합격 통지서 받았어요?'), B('收到了！我沿着这条路线去学校，路人都很热情。', 'Shōu dào le! Wǒ yánzhe zhè tiáo lùxiàn qù xuéxiào, lùrén dōu hěn rèqíng.', 'I did! I went to school along this route, and the passers-by were all very friendly.', '받았어요! 이 노선을 따라 학교에 갔는데, 행인들이 모두 친절했어요.')],
    q: g('How did B go to school?', 'B는 학교에 어떻게 갔나요?'),
    speaks: [speak(['请把这段话录音保存。'], 'Qǐng bǎ zhè duàn huà lùyīn bǎocún.', 'Please save this recording.', '이 대화를 녹음해서 저장해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('陆地', 'dry land', '육지'), N('录取', 'to admit', '합격시키다'), N('路人', 'passer-by', '행인'), N('路线', 'route', '노선'), N('陆续', 'one after another', '잇따라'), N('录音', 'sound recording', '녹음')] }] },

  /* 126 */ { week: 126, title: g('Travel agency, paper, logic', '여행사, 논문, 논리'), chapterTitle: '旅行社',
    words: [W('旅行社', 'lǚxíngshè', 'travel agency', '여행사'), W('论文', 'lùnwén', 'thesis', '논문'), W('逻辑', 'luójí', 'logic', '논리'), W('骂', 'mà', 'to scold', '욕하다', pos.verb), W('买卖', 'mǎimai', 'business', '장사, 거래'), W('满足', 'mǎnzú', 'to satisfy', '만족시키다', pos.verb)],
    listen: [P('我通过旅行社订了机票。', 'Wǒ tōngguò lǚxíngshè dìng le jīpiào.', 'I booked a plane ticket through a travel agency.', '여행사를 통해 항공권을 예약했어요.'), P('他的论文逻辑很清楚。', 'Tā de lùnwén luójí hěn qīngchu.', 'His thesis has very clear logic.', '그의 논문은 논리가 아주 명확해요.')],
    builds: [build('This business is very good.', '이 장사는 아주 잘돼요.', ['这笔', '买卖', '很', '好', '。'], ['骂', '满足'])],
    fill: fill(['这份', null, '让我很满意。'], ['满足'], ['骂', '论文']),
    bubble: P('不要随便骂人。', 'Bú yào suíbiàn mà rén.', 'Do not curse at people carelessly.', '함부로 사람을 욕하지 마세요.'),
    dialogue: [A('你的论文写完了吗？', 'Nǐ de lùnwén xiě wán le ma?', 'Have you finished your thesis?', '논문 다 썼어요?'), B('写完了，逻辑也检查过了。旅行社的朋友说，这次的合作能让客户满足。','Xiě wán le, luójí yě jiǎnchá guo le. Lǚxíngshè de péngyou shuō, zhè cì de hézuò néng ràng kèhù mǎnzú.','It’s finished, and I checked the logic too. A friend at the travel agency says this cooperation will satisfy the customers.','다 썼고 논리도 확인했어요. 여행사 친구가 이번 협력으로 고객들이 만족할 거라고 했어요.')],
    q: g('What does the travel agency friend say?', '여행사 친구는 무엇이라고 했나요?'),
    speaks: [speak(['我们要满足客户的需要。'], 'Wǒmen yào mǎnzú kèhù de xūyào.', 'We must satisfy our customers’ needs.', '우리는 고객의 필요를 충족시켜야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('旅行社', 'travel agency', '여행사'), N('论文', 'thesis', '논문'), N('逻辑', 'logic', '논리'), N('骂', 'to scold', '욕하다'), N('买卖', 'business', '장사, 거래'), N('满足', 'to satisfy', '만족시키다')] }] },

  /* 127 */ { week: 127, title: g('Busy, brush, contradiction', '바쁘다, 붓, 모순'), chapterTitle: '忙碌',
    words: [W('忙碌', 'mánglù', 'busy', '분주한', pos.adj), W('毛笔', 'máobǐ', 'writing brush', '붓'), W('毛病', 'máobìng', 'fault', '문제, 결함'), W('矛盾', 'máodùn', 'contradiction', '모순'), W('没法儿', 'méifǎr', 'unable to', '방법이 없다', pos.verb), W('玫瑰', 'méigui', 'rose', '장미')],
    listen: [P('他的生活很忙碌。', 'Tā de shēnghuó hěn mánglù.', 'His life is very busy.', '그의 생활은 아주 바빠요.'), P('这支毛笔很好用。', 'Zhè zhī máobǐ hěn hǎo yòng.', 'This brush is very easy to use.', '이 붓은 아주 쓰기 좋아요.')],
    builds: [build('There are roses in the garden.', '정원에 장미가 있어요.', ['花园', '里', '有', '玫瑰', '。'], ['毛病', '矛盾'])],
    fill: fill(['我没有办法，', null, '帮你。'], ['没法儿'], ['忙碌', '毛病']),
    bubble: P('这台机器有什么毛病？', 'Zhè tái jīqì yǒu shénme máobìng?', 'What is wrong with this machine?', '이 기계는 무슨 문제가 있어요?'),
    dialogue: [A('你的工作怎么样？看起来很忙碌。', 'Nǐ de gōngzuò zěnmeyàng? Kànqǐlái hěn mánglù.', 'How is your work? You look very busy.', '일은 어때요? 아주 바빠 보여요.'), B('很忙碌。我还要写毛笔字，这里有点矛盾，没法儿兼顾。', 'Hěn mánglù. Wǒ hái yào xiě máobǐzì, zhèlǐ yǒudiǎn máodùn, méifǎr jiāngù.', 'Very busy. I also need to practice brush calligraphy, which is a bit contradictory, and I can’t manage both.', '아주 바빠요. 붓글씨도 써야 해서 조금 모순돼요. 둘 다 챙길 방법이 없어요.')],
    q: g('What is B struggling with?', 'B는 무엇 때문에 힘들어하나요?'),
    speaks: [speak(['我的毛病是太粗心。'], 'Wǒ de máobìng shì tài cūxīn.', 'My problem is that I am too careless.', '제 단점은 너무 덜렁댄다는 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('忙碌', 'busy', '분주한'), N('毛笔', 'writing brush', '붓'), N('毛病', 'fault', '문제, 결함'), N('矛盾', 'contradiction', '모순'), N('没法儿', 'unable to', '방법이 없다'), N('玫瑰', 'rose', '장미')] }] },

  /* 128 */ { week: 128, title: g('Media, fine arts, delicious', '언론, 미술, 맛있는 음식'), chapterTitle: '媒体',
    words: [W('媒体', 'méitǐ', 'media', '언론'), W('美术', 'měishù', 'fine arts', '미술'), W('美味', 'měiwèi', 'delicious food', '맛있는 음식'), W('魅力', 'mèilì', 'charm', '매력'), W('门诊', 'ménzhěn', 'outpatient service', '외래 진료'), W('迷', 'mí', 'to be crazy about', '열광하다', pos.verb)],
    listen: [P('媒体都在报道这件事。', 'Méitǐ dōu zài bàodào zhè jiàn shì.', 'The media are all reporting this.', '언론이 모두 이 일을 보도하고 있어요.'), P('她有很大的魅力。', 'Tā yǒu hěn dà de mèilì.', 'She has great charm.', '그녀는 아주 큰 매력이 있어요.')],
    builds: [build('This food is delicious.', '이 음식은 맛있어요.', ['这道', '美味', '很', '好吃', '。'], ['美术', '门诊'])],
    fill: fill(['我周一要去医院的', null, '看病。'], ['门诊'], ['魅力', '迷']),
    bubble: P('我特别迷这位画家的作品。', 'Wǒ tèbié mí zhè wèi huàjiā de zuòpǐn.', 'I am especially crazy about this painter’s works.', '저는 이 화가의 작품에 푹 빠졌어요.'),
    dialogue: [A('你为什么喜欢美术？', 'Nǐ wèishénme xǐhuan měishù?', 'Why do you like fine arts?', '왜 미술을 좋아해요?'), B('因为美术很有魅力。媒体都在报道这位画家，我也很迷他的作品。','Yīnwèi měishù hěn yǒu mèilì. Méitǐ dōu zài bàodào zhè wèi huàjiā, wǒ yě hěn mí tā de zuòpǐn.','Because fine arts is very charming. The media are all reporting on this painter, and I am also crazy about his works.','미술이 아주 매력적이기 때문이에요. 언론이 이 화가를 보도하고 있고, 저도 그의 작품에 푹 빠졌어요.')],
    q: g('Why does B like fine arts?', 'B는 왜 미술을 좋아하나요?'),
    speaks: [speak(['这顿饭非常美味。'], 'Zhè dùn fàn fēicháng měiwèi.', 'This meal is extremely delicious.', '이 식사는 정말 맛있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('媒体', 'media', '언론'), N('美术', 'fine arts', '미술'), N('美味', 'delicious food', '맛있는 음식'), N('魅力', 'charm', '매력'), N('门诊', 'outpatient service', '외래 진료'), N('迷', 'to be crazy about', '열광하다')] }] },

  /* 129 */ { week: 129, title: g('Get lost, secret, close', '길을 잃다, 비밀, 밀접한'), chapterTitle: '迷路',
    words: [W('迷路', 'mílù', 'to get lost', '길을 잃다', pos.verb), W('秘密', 'mìmì', 'secret', '비밀'), W('密切', 'mìqiè', 'close', '밀접한', pos.adj), W('秘书', 'mìshū', 'secretary', '비서'), W('面', 'miàn', 'noodles', '면', pos.noun), W('面积', 'miànjī', 'area', '면적')],
    listen: [P('我们在山里迷路了。', 'Wǒmen zài shān lǐ mílù le.', 'We got lost in the mountains.', '우리는 산에서 길을 잃었어요.'), P('这是我们的秘密。', 'Zhè shì wǒmen de mìmì.', 'This is our secret.', '이건 우리만의 비밀이에요.')],
    builds: [build('This apartment has a large area.', '이 아파트는 면적이 넓어요.', ['这套', '公寓', '的', '面积', '很大', '。'], ['面', '秘书'])],
    fill: fill(['我的', null, '帮我安排了行程。'], ['秘书'], ['秘密', '迷路']),
    bubble: P('我们的关系很密切。', 'Wǒmen de guānxi hěn mìqiè.', 'Our relationship is very close.', '우리 관계는 아주 밀접해요.'),
    dialogue: [A('你要去哪里？', 'Nǐ yào qù nǎlǐ?', 'Where are you going?', '어디 가세요?'), B('我去找秘书拿文件。别迷路了，这里的面积很大。', 'Wǒ qù zhǎo mìshū ná wénjiàn. Bié mílù le, zhèlǐ de miànjī hěn dà.', 'I am going to find the secretary to get a document. Don’t get lost; this place is very large.', '비서를 찾아 서류를 받으러 가요. 길 잃지 마세요. 여기는 면적이 넓어요.')],
    q: g('Where is B going?', 'B는 어디에 가나요?'),
    speaks: [speak(['请不要泄露秘密。'], 'Qǐng bú yào xièlù mìmì.', 'Please do not reveal the secret.', '비밀을 누설하지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('迷路', 'to get lost', '길을 잃다'), N('秘密', 'secret', '비밀'), N('密切', 'close', '밀접한'), N('秘书', 'secretary', '비서'), N('面', 'noodles', '면'), N('面积', 'area', '면적')] }] },

  /* 130 */ { week: 130, title: g('Face, aim at, describe', '직면하다, ~을 향하다, 묘사하다'), chapterTitle: '面临',
    words: [W('面临', 'miànlín', 'to face', '직면하다', pos.verb), W('面向', 'miànxiàng', 'to face', '향하다', pos.verb), W('描述', 'miáoshù', 'to describe', '묘사하다', pos.verb), W('敏感', 'mǐngǎn', 'sensitive', '민감한', pos.adj), W('名称', 'míngchēng', 'name', '명칭'), W('名牌', 'míngpái', 'famous brand', '유명 브랜드')],
    listen: [P('公司面临很大的压力。', 'Gōngsī miànlín hěn dà de yālì.', 'The company is facing great pressure.', '회사는 큰 압박에 직면해 있어요.'), P('请描述一下你的感觉。', 'Qǐng miáoshù yíxià nǐ de gǎnjué.', 'Please describe your feelings.', '당신의 느낌을 묘사해 주세요.')],
    builds: [build('This product is aimed at young people.', '이 제품은 젊은 사람을 대상으로 해요.', ['这款', '产品', '面向', '年轻人', '。'], ['名牌', '名称'])],
    fill: fill(['这个皮肤很', null, '，请小心。'], ['敏感'], ['名称', '名牌']),
    bubble: P('这个品牌的名称很好记。', 'Zhège pǐnpái de míngchēng hěn hǎo jì.', 'This brand’s name is easy to remember.', '이 브랜드 이름은 기억하기 쉬워요.'),
    dialogue: [A('你们的新产品是给谁用的？', 'Nǐmen de xīn chǎnpǐn shì gěi shéi yòng de?', 'Who is your new product for?', '새 제품은 누구를 위한 거예요?'), B('面向年轻人。我们面临的问题是，名称会不会对敏感的人太强。','Miànxiàng niánqīngrén. Wǒmen miànlín de wèntí shì, míngchēng huì bu huì duì mǐngǎn de rén tài qiáng.','It is aimed at young people. The problem we face is whether the name would be too strong for sensitive people.','젊은 사람을 대상으로 해요. 우리가 직면한 문제는, 이 이름이 예민한 사람들에게 너무 강하지 않은가예요.')],
    q: g('What problem do they face?', '그들은 어떤 문제에 직면해 있나요?'),
    speaks: [speak(['请描述这个名牌的样子。'], 'Qǐng miáoshù zhège míngpái de yàngzi.', 'Please describe what this brand looks like.', '이 명품의 모양을 묘사해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('面临', 'to face', '직면하다'), N('面向', 'to face', '향하다'), N('描述', 'to describe', '묘사하다'), N('敏感', 'sensitive', '민감한'), N('名称', 'name', '명칭'), N('名牌', 'famous brand', '유명 브랜드')] }] },

  /* 131 */ { week: 131, title: g('Business card, clear, obvious', '명함, 명확한, 뚜렷한'), chapterTitle: '名片',
    words: [W('名片', 'míngpiàn', 'business card', '명함'), W('明确', 'míngquè', 'clear-cut', '명확한', pos.adj), W('明显', 'míngxiǎn', 'obvious', '뚜렷한', pos.adj), W('明星', 'míngxīng', 'star', '스타'), W('命', 'mìng', 'life', '목숨', pos.noun), W('命运', 'mìngyùn', 'fate', '운명')],
    listen: [P('请给我一张名片。', 'Qǐng gěi wǒ yì zhāng míngpiàn.', 'Please give me one of your business cards.', '명함 한 장 주세요.'), P('他的变化很明显。', 'Tā de biànhuà hěn míngxiǎn.', 'His change is very obvious.', '그의 변화는 아주 뚜렷해요.')],
    builds: [build('His goal is very clear.', '그의 목표는 아주 명확해요.', ['他', '的', '目标', '很', '明确', '。'], ['明星', '命运'])],
    fill: fill(['他是一位很有名的', null, '。'], ['明星'], ['名片', '明显']),
    bubble: P('这是我们的命运。', 'Zhè shì wǒmen de mìngyùn.', 'This is our fate.', '이것이 우리의 운명이에요.'),
    dialogue: [A('你的计划明确吗？', 'Nǐ de jìhuà míngquè ma?', 'Is your plan clear?', '계획은 명확해요?'), B('很明确。我会把名片发给大家，让大家知道这个项目的变化很明显。', 'Hěn míngquè. Wǒ huì bǎ míngpiàn fā gěi dàjiā, ràng dàjiā zhīdào zhège xiàngmù de biànhuà hěn míngxiǎn.', 'Very clear. I will send business cards to everyone so they know the changes in this project are obvious.', '아주 명확해요. 모두에게 명함을 보내서 이 프로젝트의 변화가 뚜렷하다는 걸 알리겠습니다.')],
    q: g('What will B send to everyone?', 'B는 모두에게 무엇을 보내나요?'),
    speaks: [speak(['我的命是你救的。'], 'Wǒ de mìng shì nǐ jiù de.', 'You saved my life.', '당신이 제 목숨을 구해 주셨어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('名片', 'business card', '명함'), N('明确', 'clear-cut', '명확한'), N('明显', 'obvious', '뚜렷한'), N('明星', 'star', '스타'), N('命', 'life', '목숨'), N('命运', 'fate', '운명')] }] },

  /* 132 */ { week: 132, title: g('Touch, blurry, pattern', '만지다, 흐릿한, 패턴'), chapterTitle: '摸',
    words: [W('摸', 'mō', 'to touch', '만지다', pos.verb), W('模糊', 'móhu', 'blurry', '흐릿한', pos.adj), W('模式', 'móshì', 'pattern', '양식, 패턴'), W('陌生', 'mòshēng', 'unfamiliar', '낯선', pos.adj), W('某', 'mǒu', 'a certain', '어떤', pos.pron), W('目光', 'mùguāng', 'gaze', '눈빛')],
    listen: [P('请不要摸这些画。', 'Qǐng bú yào mō zhèxiē huà.', 'Please do not touch these paintings.', '이 그림들을 만지지 마세요.'), P('照片有点模糊。', 'Zhàopiàn yǒudiǎn móhu.', 'The photo is a bit blurry.', '사진이 조금 흐릿해요.')],
    builds: [build('He has a strange look in his eyes.', '그는 눈빛이 낯설어요.', ['他', '的', '目光', '很', '陌生', '。'], ['某', '模式'])],
    fill: fill(['这是我们的新工作', null, '。'], ['模式'], ['摸', '陌生']),
    bubble: P('某人在门口等你。', 'Mǒu rén zài ménkǒu děng nǐ.', 'Someone is waiting for you at the door.', '어떤 사람이 문 앞에서 당신을 기다리고 있어요.'),
    dialogue: [A('你为什么看起来很紧张？', 'Nǐ wèishénme kànqǐlái hěn jǐnzhāng?', 'Why do you look so nervous?', '왜 그렇게 긴장해 보여요?'), B('某个陌生人的目光让我有点不安。我摸了摸口袋，想起了那份模糊的记忆。', 'Mǒu ge mòshēng rén de mùguāng ràng wǒ yǒudiǎn bù’ān. Wǒ mō le mō kǒudai, xiǎng qǐ le nà fèn móhu de jìyì.', 'A stranger’s gaze made me a bit uneasy. I touched my pocket and remembered a blurry memory.', '어떤 낯선 사람의 눈빛에 조금 불안했어요. 주머니를 만지다가 흐릿한 기억이 떠올랐어요.')],
    q: g('What made B uneasy?', 'B를 불안하게 한 것은 무엇인가요?'),
    speaks: [speak(['这种模式很有效。'], 'Zhè zhǒng móshì hěn yǒuxiào.', 'This pattern is very effective.', '이 방식은 아주 효과적이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('摸', 'to touch', '만지다'), N('模糊', 'blurry', '흐릿한'), N('模式', 'pattern', '양식, 패턴'), N('陌生', 'unfamiliar', '낯선'), N('某', 'a certain', '어떤'), N('目光', 'gaze', '눈빛')] }] },

  /* 133 */ { week: 133, title: g('Wood, even if, rare', '나무, 설령 ~라도, 얻기 힘든'), chapterTitle: '木头',
    words: [W('木头', 'mùtou', 'wood', '나무'), W('哪怕', 'nǎpà', 'even if', '설령 ~라도', pos.conj), W('难得', 'nándé', 'rare', '얻기 힘든', pos.adj), W('难度', 'nándù', 'difficulty', '난이도'), W('难以', 'nányǐ', 'hard to', '~하기 어렵다', pos.verb), W('男子', 'nánzǐ', 'man', '남자')],
    listen: [P('这是一块很好的木头。', 'Zhè shì yí kuài hěn hǎo de mùtou.', 'This is a very good piece of wood.', '이것은 아주 좋은 나무 조각이에요.'), P('哪怕很累，我也要完成。', 'Nǎpà hěn lèi, wǒ yě yào wánchéng.', 'Even if I am tired, I will finish it.', '설령 피곤해도 저는 끝낼 거예요.')],
    builds: [build('This job is very difficult.', '이 일은 난이도가 아주 높아요.', ['这份', '工作', '的', '难度', '很大', '。'], ['难以', '男子'])],
    fill: fill(['这种机会很', null, '。'], ['难得'], ['木头', '男子']),
    bubble: P('这种情况难以解释。', 'Zhè zhǒng qíngkuàng nányǐ jiěshì.', 'This situation is hard to explain.', '이런 상황은 설명하기 어려워요.'),
    dialogue: [A('你为什么要做这么难的事？', 'Nǐ wèishénme yào zuò zhème nán de shì?', 'Why do you want to do such a difficult thing?', '왜 이렇게 어려운 일을 하려고 해요?'), B('难得有机会，哪怕难度很高，我也想试试。那位男子说这件木头作品很难完成。', 'Nándé yǒu jīhuì, nǎpà nándù hěn gāo, wǒ yě xiǎng shìshi. Nà wèi nánzǐ shuō zhè jiàn mùtou zuòpǐn hěn nán wánchéng.', 'Such an opportunity is rare, so even though the difficulty is high, I want to try. That man said this wooden work is hard to finish.', '기회가 드물어서 난이도가 높아도 해 보고 싶어요. 그 남자분이 이 나무 작품은 완성하기 어렵다고 했어요.')],
    q: g('Why does B want to try?', 'B는 왜 해 보고 싶어 하나요?'),
    speaks: [speak(['哪怕只有一次机会，我也要抓住。'], 'Nǎpà zhǐ yǒu yí cì jīhuì, wǒ yě yào zhuāzhù.', 'Even if there is only one chance, I will seize it.', '기회가 한 번뿐이라도 저는 붙잡을 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('木头', 'wood', '나무'), N('哪怕', 'even if', '설령 ~라도'), N('难得', 'rare', '얻기 힘든'), N('难度', 'difficulty', '난이도'), N('难以', 'hard to', '~하기 어렵다'), N('男子', 'man', '남자')] }] },

  /* 134 */ { week: 134, title: g('Make noise, alarm clock, inside', '떠들썩하다, 알람 시계, 내부'), chapterTitle: '闹',
    words: [W('闹', 'nào', 'noisy', '떠들썩하다', pos.adj), W('闹钟', 'nàozhōng', 'alarm clock', '알람 시계'), W('内部', 'nèibù', 'interior', '내부'), W('能干', 'nénggàn', 'capable', '유능한', pos.adj), W('年初', 'niánchū', 'beginning of the year', '연초'), W('年代', 'niándài', 'decade', '시대, 연대')],
    listen: [P('闹钟响了，我该起床了。', 'Nàozhōng xiǎng le, wǒ gāi qǐchuáng le.', 'The alarm clock went off; I should get up.', '알람이 울렸으니 일어나야겠어요.'), P('这家公司的内部很干净。', 'Zhè jiā gōngsī de nèibù hěn gānjìng.', 'The inside of this company is very clean.', '이 회사 내부는 아주 깨끗해요.')],
    builds: [build('She is a very capable person.', '그녀는 아주 유능한 사람이에요.', ['她', '是', '一个', '很', '能干', '的', '人', '。'], ['闹', '年初'])],
    fill: fill(['这个', null, '的建筑很有特色。'], ['年代'], ['闹钟', '内部']),
    bubble: P('年初我们开了一个会。', 'Niánchū wǒmen kāi le yí ge huì.', 'We held a meeting at the beginning of the year.', '연초에 우리는 회의를 열었어요.'),
    dialogue: [A('你的闹钟为什么一直响？', 'Nǐ de nàozhōng wèishénme yìzhí xiǎng?', 'Why is your alarm clock ringing nonstop?', '알람이 왜 계속 울려요?'), B('是我设定错了。公司内部说年初要办一个大活动，我会把这件事做好。','Shì wǒ shèdìng cuò le. Gōngsī nèibù shuō niánchū yào bàn yí ge dà huódòng, wǒ huì bǎ zhè jiàn shì zuò hǎo.','I set it wrong. Internally, the company says we will hold a big event at the beginning of the year, and I will get it done well.','제가 잘못 설정했어요. 회사 내부에서 연초에 큰 행사를 연다고 해서, 잘 준비할 거예요.')],
    q: g('What does B plan to do at the start of the year?', 'B는 연초에 무엇을 하려고 하나요?'),
    speaks: [speak(['别闹了，安静一点。'], 'Bié nào le, ānjìng yìdiǎn.', 'Stop making noise and be quiet.', '떠들지 말고 조용히 해.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('闹', 'noisy', '떠들썩하다'), N('闹钟', 'alarm clock', '알람 시계'), N('内部', 'interior', '내부'), N('能干', 'capable', '유능한'), N('年初', 'beginning of the year', '연초'), N('年代', 'decade', '시대, 연대')] }] },
];
