// HSK 6 exam prep, part M: lessons 121–130 (HSK 3.0 Level 6, words 4321–4380 in list order).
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

export const HSK6M: Lesson[] = [
  /* 121 */ { week: 121, title: g('Precise, well, warn, landscape, scene, neck vertebrae', '정밀한, 우물, 경고하다, 경관, 광경, 경추'), chapterTitle: '精准',
    words: [W('精准', 'jīngzhǔn', 'precise; accurate', '정밀한', pos.adj), W('井', 'jǐng', 'well (for water)', '우물'), W('警告', 'jǐnggào', 'to warn', '경고하다', pos.verb), W('景观', 'jǐngguān', 'landscape', '경관'), W('景象', 'jǐngxiàng', 'scene; sight', '광경'), W('颈椎', 'jǐngzhuī', 'cervical spine', '경추')],
    listen: [P('这个测量非常精准。', 'Zhège cèliáng fēicháng jīngzhǔn.', 'This measurement is very precise.', '이 측정은 아주 정밀해요.'), P('老师警告我们不要迟到。', 'Lǎoshī jǐnggào wǒmen bú yào chídào.', 'The teacher warned us not to be late.', '선생님이 지각하지 말라고 경고하셨어요.')],
    builds: [build('The view from here is beautiful.', '여기서 보는 경관은 아름다워요.', ['从这里', '看', '的', '景观', '很', '美', '。'], ['井', '颈椎'])],
    fill: fill(['这口', null, '已经干了。'], ['井'], ['景象', '颈椎']),
    bubble: P('我的颈椎有点不舒服。', 'Wǒ de jǐngzhuī yǒudiǎn bù shūfu.', 'My neck vertebrae feel a little uncomfortable.', '목뼈가 조금 불편해요.'),
    dialogue: [A('你为什么一直揉着脖子？', 'Nǐ wèishénme yìzhí róu zhe bózi?', 'Why do you keep rubbing your neck?', '왜 계속 목을 주물러요?'), B('颈椎有点疼。医生警告我，不要长时间低头。这里的景观很美，但我看景象看久了，颈椎就累了。', 'Jǐngzhuī yǒudiǎn téng. Yīshēng jǐnggào wǒ, bú yào chángshíjiān dītóu. Zhèlǐ de jǐngguān hěn měi, dàn wǒ kàn jǐngxiàng kàn jiǔ le, jǐngzhuī jiù lèi le.', 'My neck vertebrae hurt a bit. The doctor warned me not to look down for long periods. The landscape here is beautiful, but if I look at the scenery for too long my neck gets tired.', '목뼈가 조금 아파요. 의사가 오래 고개를 숙이지 말라고 경고했어요. 여기 경관은 아름답지만 풍경을 오래 보면 목이 피곤해져요.')],
    q: g('Why is B’s neck tired?', 'B의 목이 피곤한 이유는 무엇인가요?'),
    speaks: [speak(['这个数据很精准。'], 'Zhège shùjù hěn jīngzhǔn.', 'This data is very precise.', '이 데이터는 아주 정확해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('精准', 'precise; accurate', '정밀한'), N('井', 'well (for water)', '우물'), N('警告', 'to warn', '경고하다'), N('景观', 'landscape', '경관'), N('景象', 'scene; sight', '광경'), N('颈椎', 'cervical spine', '경추')] }] },

  /* 122 */ { week: 122, title: g('Clean, contest, camera lens, dispute, correct, alcohol', '깨끗한, 경기, 카메라 렌즈, 분쟁, 바로잡다, 알코올'), chapterTitle: '净',
    words: [W('净', 'jìng', 'clean; nothing but', '깨끗한', pos.adj), W('竞赛', 'jìngsài', 'competition; contest', '경기'), W('镜头', 'jìngtóu', 'camera lens; camera shot', '렌즈'), W('纠纷', 'jiūfēn', 'dispute', '분쟁'), W('纠正', 'jiūzhèng', 'to correct', '바로잡다', pos.verb), W('酒精', 'jiǔjīng', 'alcohol', '알코올')],
    listen: [P('这个镜头拍得很清楚。', 'Zhège jìngtóu pāi de hěn qīngchu.', 'This shot is very clear.', '이 장면은 아주 선명하게 찍혔어요.'), P('他们之间有纠纷。', 'Tāmen zhī jiān yǒu jiūfēn.', 'There is a dispute between them.', '그들 사이에 분쟁이 있어요.')],
    builds: [build('Please correct this mistake.', '이 실수를 바로잡아 주세요.', ['请', '纠正', '这个', '错误', '。'], ['净', '酒精'])],
    fill: fill(['请用', null, '消毒伤口。'], ['酒精'], ['镜头', '竞赛']),
    bubble: P('水很干净，可以喝。', 'Shuǐ hěn gānjìng, kěyǐ hē.', 'The water is clean and safe to drink.', '물이 깨끗해서 마셔도 돼요.'),
    dialogue: [A('这次竞赛的情况怎么样？', 'Zhè cì jìngsài de qíngkuàng zěnmeyàng?', 'How did the contest go?', '이번 경기는 어땠어요?'), B('选手们都很认真。有一个镜头拍到了纠纷，裁判立刻纠正了判罚。场地我们用酒精擦得很净。', 'Xuǎnshǒumen dōu hěn rènzhēn. Yǒu yí ge jìngtóu pāi dào le jiūfēn, cáipàn lìkè jiūzhèng le pànfá. Chǎngdì wǒmen yòng jiǔjīng cā de hěn jìng.', 'The players were all serious. One camera shot caught a dispute, and the referee immediately corrected the call. We wiped the venue very clean with alcohol.', '선수들이 모두 진지했어요. 카메라에 분쟁 장면이 찍혔는데 심판이 바로 판정을 바로잡았어요. 경기장은 알코올로 깨끗하게 닦았어요.')],
    q: g('What did the referee do?', '심판은 무엇을 했나요?'),
    speaks: [speak(['我们要纠正错误。'], 'Wǒmen yào jiūzhèng cuòwù.', 'We must correct the mistake.', '우리는 잘못을 바로잡아야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('净', 'clean; nothing but', '깨끗한'), N('竞赛', 'competition; contest', '경기'), N('镜头', 'camera lens; camera shot', '렌즈'), N('纠纷', 'dispute', '분쟁'), N('纠正', 'to correct', '바로잡다'), N('酒精', 'alcohol', '알코올')] }] },

  /* 123 */ { week: 123, title: g('Drinks, attend school, uncle, help, even if, rescue', '주류, 재학하다, 외삼촌, 살려 주세요, 설령, 구조하다'), chapterTitle: '酒水',
    words: [W('酒水', 'jiǔshuǐ', 'drinks', '주류'), W('就读', 'jiùdú', 'to go to school', '재학하다', pos.verb), W('舅舅', 'jiùjiu', 'maternal uncle', '외삼촌'), W('救命', 'jiùmìng', 'Help!', '살려 주세요', pos.interj), W('就算', 'jiùsuàn', 'even if', '설령 ~하더라도', pos.conj), W('救援', 'jiùyuán', 'to rescue', '구조하다', pos.verb)],
    listen: [P('我在这所大学就读。', 'Wǒ zài zhè suǒ dàxué jiùdú.', 'I attend this university.', '저는 이 대학교에 다니고 있어요.'), P('救命！有人掉进河里了！', 'Jiùmìng! Yǒu rén diào jìn hé lǐ le!', 'Help! Someone fell into the river!', '살려 주세요! 누군가 강에 빠졌어요!')],
    builds: [build('Even if it rains, we will rescue them.', '설령 비가 와도 우리는 그들을 구조할 거예요.', ['就算', '下雨', '我们', '也要', '救援', '他们', '。'], ['舅舅', '酒水'])],
    fill: fill(['我的', null, '在农村种地。'], ['舅舅'], ['酒水', '救命']),
    bubble: P('饮料区有各种酒水。', 'Yǐnliàoqū yǒu gèzhǒng jiǔshuǐ.', 'The drink area has all kinds of beverages.', '음료 코너에 여러 음료가 있어요.'),
    dialogue: [A('你现在在哪儿读书？', 'Nǐ xiànzài zài nǎr dúshū?', 'Where are you studying now?', '지금 어디서 공부해요?'), B('我在这里就读。昨天我舅舅打电话说，河边有人喊救命，就算天黑，救援队也去了。酒水区的工作人员也一起帮忙。', 'Wǒ zài zhèlǐ jiùdú. Zuótiān wǒ jiùjiu dǎ diànhuà shuō, hébiān yǒu rén hǎn jiùmìng, jiùsuàn tiānhēi, jiùyuán duì yě qù le. Jiǔshuǐ qū de gōngzuò rényuán yě yìqǐ bāngmáng.', 'I study here. Yesterday my uncle called and said someone was shouting for help by the river. Even though it was dark, the rescue team went. Staff from the drinks area also helped.', '여기서 다니고 있어요. 어제 외삼촌이 전화해서 강가에서 누가 살려 달라고 외친다고 했어요. 날이 어두웠지만 구조대가 출동했고, 음료 구역 직원들도 함께 도왔어요.')],
    q: g('Who called B?', '누가 B에게 전화했나요?'),
    speaks: [speak(['请帮我救援这位病人。'], 'Qǐng bāng wǒ jiùyuán zhè wèi bìngrén.', 'Please help me rescue this patient.', '이 환자를 구조하도록 도와주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('酒水', 'drinks', '주류'), N('就读', 'to go to school', '재학하다'), N('舅舅', 'maternal uncle', '외삼촌'), N('救命', 'Help!', '살려 주세요'), N('就算', 'even if', '설령 ~하더라도'), N('救援', 'to rescue', '구조하다')] }] },

  /* 124 */ { week: 124, title: g('Disaster relief, aid, round, bureau, chrysanthemum, situation', '재난 구호, 구조하다, 판, 국, 국화, 국면'), chapterTitle: '救灾',
    words: [W('救灾', 'jiùzāi', 'to provide disaster relief', '재난 구호하다', pos.verb), W('救助', 'jiùzhù', 'to help someone in trouble', '구조하다', pos.verb), W('局', 'jú', 'measure word for games or rounds', '판', pos.mw), W('局', 'jú', 'bureau; office', '국'), W('菊花', 'júhuā', 'chrysanthemum', '국화'), W('局面', 'júmiàn', 'situation', '국면')],
    listen: [P('我们下了一局棋。', 'Wǒmen xià le yì jú qí.', 'We played a game of chess.', '우리는 바둑 한 판을 뒀어요.'), P('他在菊花园里散步。', 'Tā zài júhuā yuán lǐ sànbù.', 'He is strolling in the chrysanthemum garden.', '그는 국화 정원에서 산책하고 있어요.')],
    builds: [build('The situation is improving.', '국면이 나아지고 있어요.', ['局面', '正在', '好转', '。'], ['救灾', '菊花'])],
    fill: fill(['这个', null, '的工作很重要。'], ['救助'], ['救灾', '局面']),
    bubble: P('政府开展了救灾工作。', 'Zhèngfǔ kāizhǎn le jiùzāi gōngzuò.', 'The government carried out disaster relief work.', '정부가 재난 구호 활동을 벌였어요.'),
    dialogue: [A('灾区的情况怎么样？', 'Zāiqū de qíngkuàng zěnmeyàng?', 'How is the disaster area?', '재난 지역 상황은 어때요?'), B('局面已经稳定了。救援队在救助被困的人，局里也在组织救灾物资。我们一局一局地推进工作，慢慢走出困境。', 'Júmiàn yǐjīng wěndìng le. Jiùyuánduì zài jiùzhù bèi kùn de rén, jú lǐ yě zài zǔzhī jiùzāi wùzī. Wǒmen yì jú yì jú de tuījìn gōngzuò, mànman zǒuchū kùnjìng.', 'The situation has stabilized. The rescue team is helping people who are trapped, and the bureau is also organizing disaster-relief supplies. We move the work forward step by step and gradually get out of the difficulty.', '상황은 안정됐어요. 구조대는 고립된 사람들을 돕고 있고, 국에서도 구호 물자를 준비하고 있어요. 우리는 한 단계씩 일을 밀고 나가서 어려움에서 벗어나고 있어요.')],
    q: g('What is being organized?', '무엇을 준비하고 있나요?'),
    speaks: [speak(['我们要尽快救助他们。'], 'Wǒmen yào jǐnkuài jiùzhù tāmen.', 'We must help them as quickly as possible.', '우리는 가능한 한 빨리 그들을 도와야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('救灾', 'to provide disaster relief', '재난 구호하다'), N('救助', 'to help someone in trouble', '구조하다'), N('局', 'measure word for games or rounds', '판'), N('局', 'bureau; office', '국'), N('菊花', 'chrysanthemum', '국화'), N('局面', 'situation', '국면')] }] },

  /* 125 */ { week: 125, title: g('Limit, action, script, gather, club, intense', '국한하다, 행동, 대본, 모이다, 클럽, 격렬한'), chapterTitle: '局限',
    words: [W('局限', 'júxiàn', 'to limit', '국한하다', pos.verb), W('举动', 'jǔdòng', 'act; action', '행동'), W('剧本', 'jùběn', 'script', '대본'), W('聚集', 'jùjí', 'to gather', '모이다', pos.verb), W('俱乐部', 'jùlèbù', 'club', '클럽'), W('剧烈', 'jùliè', 'intense; violent', '격렬한', pos.adj)],
    listen: [P('影响不要局限在一个地方。', 'Yǐngxiǎng bú yào júxiàn zài yí ge dìfang.', 'The impact should not be limited to one place.', '영향이 한 곳에만 머물지 않도록 해야 해요.'), P('他的剧本写得很好。', 'Tā de jùběn xiě de hěn hǎo.', 'His script is very well written.', '그의 대본은 아주 잘 써졌어요.')],
    builds: [build('The fans gathered at the stadium.', '팬들이 경기장에 모였어요.', ['粉丝', '聚集', '在', '体育场', '。'], ['俱乐部', '剧烈'])],
    fill: fill(['这个', null, '会员很多。'], ['俱乐部'], ['剧本', '剧烈']),
    bubble: P('他的举动很奇怪。', 'Tā de jǔdòng hěn qíguài.', 'His behavior is very strange.', '그의 행동이 아주 이상해요.'),
    dialogue: [A('你们剧本的创作进行得怎么样？', 'Nǐmen jùběn de chuàngzuò jìnxíng de zěnmeyàng?', 'How is your script writing going?', '대본 작업은 어떻게 되어 가요?'), B('我们的想法不要局限在一个角度。大家聚集在俱乐部里讨论，有人说情节太剧烈，有人说要保留主人公的举动。', 'Wǒmen de xiǎngfǎ bú yào júxiàn zài yí ge jiǎodù. Dàjiā jùjí zài jùlèbù lǐ tǎolùn, yǒu rén shuō qíngjié tài jùliè, yǒu rén shuō yào bǎoliú zhǔréngōng de jǔdòng.', 'Our ideas should not be limited to a single angle. Everyone gathers at the club to discuss, some say the plot is too intense, and others say we should keep the main character’s actions.', '우리 생각은 한 관점에만 머물면 안 돼요. 다들 클럽에 모여 토론하는데, 어떤 사람은 줄거리가 너무 격하다고 하고, 어떤 사람은 주인공의 행동을 살리자고 해요.')],
    q: g('Where do they discuss the script?', '그들은 대본을 어디서 토론하나요?'),
    speaks: [speak(['我们要让大家聚集起来。'], 'Wǒmen yào ràng dàjiā jùjí qǐlái.', 'We must bring everyone together.', '우리는 모두를 한데 모아야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('局限', 'to limit', '국한하다'), N('举动', 'act; action', '행동'), N('剧本', 'script', '대본'), N('聚集', 'to gather', '모이다'), N('俱乐部', 'club', '클럽'), N('剧烈', 'intense; violent', '격렬한')] }] },

  /* 126 */ { week: 126, title: g('Donate money, donate, roll up, volume, decision, despair', '기부금, 기증하다, 말다, 권, 결정, 절망하다'), chapterTitle: '捐款',
    words: [W('捐款', 'juānkuǎn', 'to donate money', '기부금', pos.verb), W('捐赠', 'juānzèng', 'to donate', '기증하다', pos.verb), W('卷', 'juǎn', 'to roll up', '말다', pos.verb), W('卷', 'juàn', 'measure word for volumes', '권', pos.mw), W('决策', 'juécè', 'decision-making', '결정', pos.noun), W('绝望', 'juéwàng', 'to despair', '절망하다', pos.verb)],
    listen: [P('大家都在踊跃捐款。', 'Dàjiā dōu zài yǒngyuè juānkuǎn.', 'Everyone is eagerly donating money.', '모두 기꺼이 기부하고 있어요.'), P('这套书共三卷。', 'Zhè tào shū gòng sān juàn.', 'This set of books has three volumes.', '이 책 세트는 전 3권이에요.')],
    builds: [build('He rolled up his sleeves.', '그는 소매를 걷어 올렸어요.', ['他', '把袖子', '卷', '起来', '。'], ['绝望', '决策'])],
    fill: fill(['这家公司决定', null, '一批设备。'], ['捐赠'], ['捐款', '卷']),
    bubble: P('我不会因此绝望。', 'Wǒ bú huì yīncǐ juéwàng.', 'I will not despair because of this.', '이 때문에 절망하지는 않을 거예요.'),
    dialogue: [A('这次的募捐情况怎么样？', 'Zhè cì de mùjuān qíngkuàng zěnmeyàng?', 'How is this fundraising going?', '이번 모금은 어때요?'), B('很好，大家捐款很踊跃。有人还捐赠了一整套书，共五卷。我们的决策是把钱用在最需要的地方。大家不要因为困难而绝望。', 'Hěn hǎo, dàjiā juānkuǎn hěn yǒngyuè. Yǒu rén hái juānzèng le yí zhěng tào shū, gòng wǔ juàn. Wǒmen de juécè shì bǎ qián yòng zài zuì xūyào de dìfang. Dàjiā bú yào yīnwèi kùnnan ér juéwàng.', 'Very well; people are donating eagerly. Someone also donated a complete set of books, five volumes in total. Our decision is to spend the money where it is most needed. Everyone, do not despair because of the difficulties.', '좋아요. 다들 기꺼이 기부하고 있어요. 어떤 분은 전 5권짜리 책 한 세트를 기증했어요. 우리 결정은 가장 필요한 곳에 돈을 쓰는 거예요. 어려움 때문에 절망하지 마세요.')],
    q: g('How many volumes were donated?', '기증된 책은 몇 권인가요?'),
    speaks: [speak(['我愿意捐款支持。'], 'Wǒ yuànyì juānkuǎn zhīchí.', 'I am willing to donate money to support it.', '기꺼이 기부해서 지원하겠어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('捐款', 'to donate money', '기부금'), N('捐赠', 'to donate', '기증하다'), N('卷', 'to roll up', '말다'), N('卷', 'measure word for volumes', '권'), N('决策', 'decision-making', '결정'), N('绝望', 'to despair', '절망하다')] }] },

  /* 127 */ { week: 127, title: g('Armed forces, soldier, even, card, pioneer, switch', '군대, 군인, 고른, 카드, 개척하다, 스위치'), chapterTitle: '军队',
    words: [W('军队', 'jūnduì', 'armed forces; troops', '군대'), W('军人', 'jūnrén', 'soldier', '군인'), W('均匀', 'jūnyún', 'even; well-distributed', '고른', pos.adj), W('卡片', 'kǎpiàn', 'card', '카드'), W('开创', 'kāichuàng', 'to pioneer', '개척하다', pos.verb), W('开关', 'kāiguān', 'switch', '스위치')],
    listen: [P('军队保卫着国家。', 'Jūnduì bǎowèi zhe guójiā.', 'The armed forces protect the country.', '군대는 나라를 지키고 있어요.'), P('请把油均匀地涂上去。', 'Qǐng bǎ yóu jūnyún de tú shàngqù.', 'Please spread the oil evenly.', '기름을 고르게 발라 주세요.')],
    builds: [build('He is a soldier in the army.', '그는 군대의 군인이에요.', ['他', '是', '军队', '里', '的', '军人', '。'], ['卡片', '开关'])],
    fill: fill(['请打开', null, '。'], ['开关'], ['卡片', '均匀']),
    bubble: P('这是一张生日卡片。', 'Zhè shì yì zhāng shēngrì kǎpiàn.', 'This is a birthday card.', '이것은 생일 카드예요.'),
    dialogue: [A('你为什么想当军人？', 'Nǐ wèishénme xiǎng dāng jūnrén?', 'Why do you want to become a soldier?', '왜 군인이 되고 싶어요?'), B('我想为国家保卫安全。军队里很讲纪律，训练也很均匀。前辈开创了很多好的做法，我想继承他们的精神。我还带着一张卡片，是家人送的。', 'Wǒ xiǎng wèi guójiā bǎowèi ānquán. Jūnduì lǐ hěn jiǎng jìlǜ, xùnliàn yě hěn jūnyún. Qiánbèi kāichuàng le hěn duō hǎo de zuòfǎ, wǒ xiǎng jìchéng tāmen de jīngshén. Wǒ hái dài zhe yì zhāng kǎpiàn, shì jiārén sòng de.', 'I want to protect the country’s safety. The armed forces are very disciplined, and the training is evenly spread. Predecessors pioneered many good practices, and I want to carry on their spirit. I also carry a card that my family gave me.', '나라의 안전을 지키고 싶어요. 군대는 규율이 엄격하고 훈련도 고르게 이뤄져요. 선배들이 좋은 방식을 많이 개척했는데 그 정신을 잇고 싶어요. 가족이 준 카드도 가지고 다녀요.')],
    q: g('What does B carry?', 'B는 무엇을 가지고 다니나요?'),
    speaks: [speak(['我们要开创新的局面。'], 'Wǒmen yào kāichuàng xīn de júmiàn.', 'We must open up a new situation.', '우리는 새로운 국면을 열어야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('军队', 'armed forces; troops', '군대'), N('军人', 'soldier', '군인'), N('均匀', 'even; well-distributed', '고른'), N('卡片', 'card', '카드'), N('开创', 'to pioneer', '개척하다'), N('开关', 'switch', '스위치')] }] },

  /* 128 */ { week: 128, title: g('Open, establish, begin, chop, look down on, regard', '열다, 개설하다, 시작하다, 베다, 얕보다, 대하다'), chapterTitle: '开启',
    words: [W('开启', 'kāiqǐ', 'to open; to start', '열다', pos.verb), W('开设', 'kāishè', 'to open (a business)', '개설하다', pos.verb), W('开头', 'kāitóu', 'to begin', '시작하다', pos.verb), W('砍', 'kǎn', 'to chop; to cut down', '베다', pos.verb), W('看不起', 'kànbuqǐ', 'to look down on', '얕보다', pos.verb), W('看待', 'kàndài', 'to look upon; to regard', '대하다', pos.verb)],
    listen: [P('请开启电脑。', 'Qǐng kāiqǐ diànnǎo.', 'Please turn on the computer.', '컴퓨터를 켜 주세요.'), P('别看不起别人。', 'Bié kànbuqǐ biérén.', 'Do not look down on others.', '남을 얕보지 마세요.')],
    builds: [build('Please do not look down on him.', '그를 얕보지 마세요.', ['请', '不要', '看不起', '他', '。'], ['砍', '开设'])],
    fill: fill(['他们计划在城里', null, '一家新店。'], ['开设'], ['开启', '砍']),
    bubble: P('我们应该怎样看待这件事？', 'Wǒmen yīnggāi zěnyàng kàndài zhè jiàn shì?', 'How should we regard this matter?', '우리는 이 일을 어떻게 봐야 할까요?'),
    dialogue: [A('新的合作从哪儿开头？', 'Xīn de hézuò cóng nǎr kāitóu?', 'Where does the new cooperation begin?', '새 협력은 어디서부터 시작하나요?'), B('先在城里开设一个办公室，然后开启新的项目。有人砍了很多树，大家不要看不起环境问题，要正确看待。', 'Xiān zài chéng lǐ kāishè yí ge bàngōngshì, ránhòu kāiqǐ xīn de xiàngmù. Yǒu rén kǎn le hěn duō shù, dàjiā bú yào kànbuqǐ huánjìng wèntí, yào zhèngquè kàndài.', 'First we open an office in the city and then start the new project. Someone chopped down many trees, so everyone should not look down on environmental problems and should regard them correctly.', '먼저 도시에 사무실을 열고 새 프로젝트를 시작할 거예요. 누군가 나무를 많이 베어 버렸어요. 환경 문제를 얕보지 말고 올바르게 봐야 해요.')],
    q: g('What did someone do?', '누군가 무엇을 했나요?'),
    speaks: [speak(['我们要开启新的开头。'], 'Wǒmen yào kāiqǐ xīn de kāitóu.', 'We must open a new beginning.', '우리는 새로운 출발을 열어야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('开启', 'to open; to start', '열다'), N('开设', 'to open (a business)', '개설하다'), N('开头', 'to begin', '시작하다'), N('砍', 'to chop; to cut down', '베다'), N('看不起', 'to look down on', '얕보다'), N('看待', 'to look upon; to regard', '대하다')] }] },

  /* 129 */ { week: 129, title: g('Think highly of, expect good prospects, seem, take a liking to, value, recover', '높이 평가하다, 전망이 좋다고 보다, 보기에 ~같다, 마음에 들다, 중시하다, 회복하다'), chapterTitle: '看得起',
    words: [W('看得起', 'kàndeqǐ', 'to think highly of', '높이 평가하다', pos.verb), W('看好', 'kànhǎo', 'to expect good prospects', '전망이 좋다고 보다', pos.verb), W('看似', 'kànsì', 'to seem', '보기에 ~같다', pos.verb), W('看中', 'kànzhòng', 'to take a liking to', '마음에 들다', pos.verb), W('看重', 'kànzhòng', 'to value', '중시하다', pos.verb), W('康复', 'kāngfù', 'to recover', '회복하다', pos.verb)],
    listen: [P('老板很看得起他。', 'Lǎobǎn hěn kàndeqǐ tā.', 'The boss thinks very highly of him.', '사장님은 그를 아주 높이 평가해요.'), P('他看似很累，其实很开心。', 'Tā kànsì hěn lèi, qíshí hěn kāixīn.', 'He seems tired but is actually very happy.', '그는 피곤해 보이지만 사실은 아주 기뻐해요.')],
    builds: [build('I value your opinion very much.', '저는 당신의 의견을 아주 중시해요.', ['我', '很', '看重', '你', '的', '意见', '。'], ['康复', '看好'])],
    fill: fill(['大家都', null, '这个项目的前景。'], ['有前途'], ['看中', '看似']),
    bubble: P('病人已经康复了。', 'Bìngrén yǐjīng kāngfù le.', 'The patient has recovered.', '환자는 이미 회복했어요.'),
    dialogue: [A('你们对这位选手怎么看？', 'Nǐmen duì zhè wèi xuǎnshǒu zěnme kàn?', 'What do you think of this player?', '이 선수를 어떻게 보세요?'), B('教练很看得起他，看好他的前途。他看似平静，其实很看重每次训练。受伤以后，他很快就康复了，我们看中的就是他这种韧劲。', 'Jiàoliàn hěn kàndeqǐ tā, kànhǎo tā de qiántú. Tā kànsì píngjìng, qíshí hěn kànzhòng měi cì xùnliàn. Shòushāng yǐhòu, tā hěn kuài jiù kāngfù le, wǒmen kànzhòng de jiù shì tā zhè zhǒng rènjìn.', 'The coach thinks very highly of him and expects a bright future. He seems calm, but actually values every training session. After the injury he recovered quickly, and what we value is this kind of perseverance.', '코치님이 그를 높이 평가하고 앞날이 밝다고 봐요. 그는 차분해 보이지만 사실 매번 훈련을 중시해요. 부상 뒤에도 빨리 회복했고, 우리가 마음에 들어 하는 건 이런 끈기예요.')],
    q: g('What did the player do after the injury?', '선수는 부상 후 무엇을 했나요?'),
    speaks: [speak(['大家都看好这个方案。'], 'Dàjiā dōu kànhǎo zhège fāng’àn.', 'Everyone expects this plan to do well.', '모두 이 방안이 잘될 거라고 기대해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('看得起', 'to think highly of', '높이 평가하다'), N('看好', 'to expect good prospects', '전망이 좋다고 보다'), N('看似', 'to seem', '보기에 ~같다'), N('看中', 'to take a liking to', '마음에 들다'), N('看重', 'to value', '중시하다'), N('康复', 'to recover', '회복하다')] }] },

  /* 130 */ { week: 130, title: g('Inspect, archaeology, assess, test, branch, science fiction', '고찰하다, 고고학, 평가하다, 시험하다, 학과, 공상과학'), chapterTitle: '考察',
    words: [W('考察', 'kǎochá', 'to inspect; to investigate on the spot', '고찰하다', pos.verb), W('考古', 'kǎogǔ', 'archaeology', '고고학', pos.verb), W('考核', 'kǎohé', 'to assess', '평가하다', pos.verb), W('考验', 'kǎoyàn', 'to test', '시험하다', pos.verb), W('科', 'kē', 'branch of study', '학과'), W('科幻', 'kēhuàn', 'science fiction', '공상과학')],
    listen: [P('我们去考察这座遗址。', 'Wǒmen qù kǎochá zhè zuò yízhǐ.', 'We are going to inspect this site.', '우리는 이 유적지를 고찰하러 가요.'), P('他喜欢看科幻小说。', 'Tā xǐhuan kàn kēhuàn xiǎoshuō.', 'He likes reading science fiction.', '그는 공상과학 소설 읽기를 좋아해요.')],
    builds: [build('The archaeology department is very famous.', '고고학과는 아주 유명해요.', ['考古', '科', '很', '有名', '。'], ['考核', '科幻'])],
    fill: fill(['这次的', null, '很严峻。'], ['考核'], ['考验', '科幻']) ,
    bubble: P('老板会定期考核员工。', 'Lǎobǎn huì dìngqī kǎohé yuángōng.', 'The boss assesses employees regularly.', '사장님은 정기적으로 직원을 평가해요.'),
    dialogue: [A('你们这次去哪里考察？', 'Nǐmen zhè cì qù nǎlǐ kǎochá?', 'Where are you going to inspect this time?', '이번에는 어디를 고찰하러 가요?'), B('去一个考古遗址。我们在那里考察了很久，还要考核出土文物的情况。这对我们也是一场考验。大家都很喜欢科幻的想象，但做研究要靠事实。', 'Qù yí ge kǎogǔ yízhǐ. Wǒmen zài nàlǐ kǎochá le hěn jiǔ, hái yào kǎohé chūtǔ wénwù de qíngkuàng. Zhè duì wǒmen yě shì yì chǎng kǎoyàn. Dàjiā dōu hěn xǐhuan kēhuàn de xiǎngxiàng, dàn zuò yánjiū yào kào shìshí.', 'To an archaeological site. We inspected it for a long time there, and we also need to assess the excavated relics. It is a real test for us too. Everyone likes science-fiction imagination, but research must rely on facts.', '고고학 유적지에 가요. 거기서 오래 고찰하고 출토 유물 상태도 평가해야 해요. 우리에게도 큰 시험이에요. 다들 공상과학 상상을 좋아하지만 연구는 사실에 근거해야 해요.')],
    q: g('What must be assessed?', '무엇을 평가해야 하나요?'),
    speaks: [speak(['我们要考察一下这个地区。'], 'Wǒmen yào kǎochá yíxià zhège dìqū.', 'We need to inspect this area.', '우리는 이 지역을 고찰해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('考察', 'to inspect; to investigate on the spot', '고찰하다'), N('考古', 'archaeology', '고고학'), N('考核', 'to assess', '평가하다'), N('考验', 'to test', '시험하다'), N('科', 'branch of study', '학과'), N('科幻', 'science fiction', '공상과학')] }] },
];
