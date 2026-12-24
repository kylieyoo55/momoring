// HSK 6 exam prep, part J: lessons 91–100 (HSK 3.0 Level 6, words 4141–4200 in list order).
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

export const HSK6J: Lesson[] = [
  /* 91 */ { week: 91, title: g('Harmonious, core, hey, dark, trace, ruthless', '조화로운, 핵심, 헤이, 어두운, 흔적, 잔인한'), chapterTitle: '和谐',
    words: [W('和谐', 'héxié', 'harmonious', '조화로운', pos.adj), W('核心', 'héxīn', 'core; nucleus', '핵심'), W('嘿', 'hēi', 'hey', '헤이', pos.interj), W('黑暗', 'hēi’àn', 'dark; gloomy', '어두운', pos.adj), W('痕迹', 'hénjì', 'trace; mark', '흔적'), W('狠', 'hěn', 'ruthless; firmly', '잔인한', pos.adj)],
    listen: [P('家庭关系很和谐。', 'Jiātíng guānxi hěn héxié.', 'Family relations are very harmonious.', '가족 관계가 아주 조화로워요.'), P('这是问题的核心。', 'Zhè shì wèntí de héxīn.', 'This is the core of the problem.', '이것이 문제의 핵심이에요.')],
    builds: [build('There is a trace of water on the floor.', '바닥에 물 흔적이 있어요.', ['地上', '有', '水', '的', '痕迹', '。'], ['黑暗', '狠'])],
    fill: fill(['这是事情的', null, '所在。'], ['核心'], ['痕迹', '黑暗']),
    bubble: P('嘿，你还好吗？', 'Hēi, nǐ hái hǎo ma?', 'Hey, are you doing okay?', '헤이, 잘 지내?'),
    dialogue: [A('房间里为什么这么黑暗？', 'Fángjiān lǐ wèishénme zhème hēi’àn?', 'Why is the room so dark?', '방이 왜 이렇게 어두워요?'), B('电灯坏了。墙上还有一些痕迹，是之前的水渍。嘿，我们把问题的核心找出来，就能让大家的关系变得更和谐。', 'Diàndēng huài le. Qiáng shàng hái yǒu yìxiē hénjì, shì zhīqián de shuǐzì. Hēi, wǒmen bǎ wèntí de héxīn zhǎo chūlái, jiù néng ràng dàjiā de guānxi biàn de gèng héxié.', 'The light is broken. There are still some marks on the wall from earlier water stains. Hey, if we find the core of the problem, everyone’s relationship can become more harmonious.', '전등이 고장 났어요. 벽에 예전 물 자국이 남아 있어요. 문제의 핵심을 찾으면 다들 더 화목해질 수 있어요.')],
    q: g('Why is the room dark?', '방은 왜 어두운가요?'),
    speaks: [speak(['他的性格有点狠。'], 'Tā de xìnggé yǒudiǎn hěn.', 'His personality is a bit ruthless.', '그의 성격은 조금 잔인해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('和谐', 'harmonious', '조화로운'), N('核心', 'core; nucleus', '핵심'), N('嘿', 'hey', '헤이'), N('黑暗', 'dark; gloomy', '어두운'), N('痕迹', 'trace; mark', '흔적'), N('狠', 'ruthless; firmly', '잔인한')] }] },

  /* 92 */ { week: 92, title: g('Hate, horizontal, weigh, grand, flood, descendants', '증오하다, 가로의, 헤아리다, 웅장한, 홍수, 후손'), chapterTitle: '恨',
    words: [W('恨', 'hèn', 'to hate; to regret', '증오하다', pos.verb), W('横', 'héng', 'horizontal; to place crosswise', '가로의', pos.adj), W('衡量', 'héngliáng', 'to weigh up; to assess', '헤아리다', pos.verb), W('宏大', 'hóngdà', 'grand; large-scale', '웅장한', pos.adj), W('洪水', 'hóngshuǐ', 'flood', '홍수'), W('后代', 'hòudài', 'descendant; later generations', '후손')],
    listen: [P('我恨自己没早点努力。', 'Wǒ hèn zìjǐ méi zǎo diǎn nǔlì.', 'I regret that I did not work harder earlier.', '좀 더 일찍 노력하지 않은 게 후회돼요.'), P('这座宫殿规模很宏大。', 'Zhè zuò gōngdiàn guīmó hěn hóngdà.', 'This palace is very grand in scale.', '이 궁전은 규모가 아주 웅장해요.')],
    builds: [build('The line is horizontal.', '선이 가로로 되어 있어요.', ['这条线', '是', '横', '的', '。'], ['洪水', '后代'])],
    fill: fill(['我们要', null, '一下这个方案的价值。'], ['衡量'], ['恨', '横']),
    bubble: P('洪水带走了很多东西。', 'Hóngshuǐ dài zǒu le hěn duō dōngxi.', 'The flood swept away many things.', '홍수가 많은 것을 휩쓸어 갔어요.'),
    dialogue: [A('这次的洪水对村子影响大吗？', 'Zhè cì de hóngshuǐ duì cūnzi yǐngxiǎng dà ma?', 'Did this flood affect the village a lot?', '이번 홍수가 마을에 피해가 컸어요?'), B('非常大。房子是横着倒下的，我们很恨这种天气。但我们要衡量清楚损失，给后代留下一个宏大的重建计划。', 'Fēicháng dà. Fángzi shì héngzhe dǎo xià de, wǒmen hěn hèn zhè zhǒng tiānqì. Dàn wǒmen yào héngliáng qīngchu sǔnshī, gěi hòudài liúxià yí ge hóngdà de chóngjiàn jìhuà.', 'Very much. The houses collapsed sideways, and we hate this kind of weather. But we must measure the losses clearly and leave our descendants a grand rebuilding plan.', '아주 컸어요. 집들이 옆으로 쓰러졌고 우리는 이런 날씨가 너무 싫어요. 그래도 손실을 정확히 헤아려서 후손에게 웅장한 재건 계획을 남겨야 해요.')],
    q: g('What will they leave for descendants?', '그들은 후손에게 무엇을 남기려 하나요?'),
    speaks: [speak(['请把这张图横放。'], 'Qǐng bǎ zhè zhāng tú héng fàng.', 'Please lay this picture horizontally.', '이 그림을 가로로 놓아 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('恨', 'to hate; to regret', '증오하다'), N('横', 'horizontal; to place crosswise', '가로의'), N('衡量', 'to weigh up; to assess', '헤아리다'), N('宏大', 'grand; large-scale', '웅장한'), N('洪水', 'flood', '홍수'), N('后代', 'descendant; later generations', '후손')] }] },

  /* 93 */ { week: 93, title: g('Later stage, later generations, retreat, the latter, neglect, kettle', '후기, 후세, 후퇴하다, 후자, 소홀히 하다, 주전자'), chapterTitle: '后期',
    words: [W('后期', 'hòuqī', 'late stage; later period', '후기'), W('后人', 'hòurén', 'later generations; descendants', '후세'), W('后退', 'hòutuì', 'to retreat; to back up', '후퇴하다', pos.verb), W('后者', 'hòuzhě', 'the latter', '후자', pos.pron), W('忽略', 'hūlüè', 'to neglect; to overlook', '소홀히 하다', pos.verb), W('壶', 'hú', 'kettle; teapot', '주전자')],
    listen: [P('这个工程已经进入后期。', 'Zhège gōngchéng yǐjīng jìnrù hòuqī.', 'This project has entered its late stage.', '이 공사는 이미 후기 단계에 들어갔어요.'), P('他往后退了一步。', 'Tā wǎng hòu tuì le yí bù.', 'He stepped back one pace.', '그는 한 걸음 뒤로 물러났어요.')],
    builds: [build('Please do not neglect the details.', '세부 사항을 소홀히 하지 마세요.', ['请', '不要', '忽略', '细节', '。'], ['壶', '后人'])],
    fill: fill(['我更喜欢前者，不太喜欢', null, '。'], ['后者'], ['忽略', '壶']),
    bubble: P('请把水壶放在桌子上。', 'Qǐng bǎ shuǐhú fàng zài zhuōzi shàng.', 'Please put the kettle on the table.', '주전자를 탁자 위에 놓아 주세요.'),
    dialogue: [A('这个项目进展怎么样？', 'Zhège xiàngmù jìnzhǎn zěnmeyàng?', 'How is this project progressing?', '이 프로젝트는 진척이 어때요?'), B('已经到后期了。我们不能忽略细节，否则后人会说我们没有认真做。前者是技术，后者是管理，两者都要兼顾。大家先别后退，坚持到底。', 'Yǐjīng dào hòuqī le. Wǒmen bù néng hūlüè xìjié, fǒuzé hòurén huì shuō wǒmen méiyǒu rènzhēn zuò. Qiánzhě shì jìshù, hòuzhě shì guǎnlǐ, liǎng zhě dōu yào jiān gù. Dàjiā xiān bié hòutuì, jiānchí dào dǐ.', 'It has reached the late stage. We cannot neglect the details, or future generations will say we did not do it seriously. The first is technology and the second is management; we must attend to both. Everyone, do not retreat now; persist to the end.', '후기 단계에 들어왔어요. 세부 사항을 소홀히 하면 후세가 우리가 성실하게 하지 않았다고 할 거예요. 앞의 것은 기술이고 뒤의 것은 관리예요. 둘 다 챙겨야 해요. 물러서지 말고 끝까지 버텨요.')],
    q: g('What should not be neglected?', '무엇을 소홀히 하면 안 되나요?'),
    speaks: [speak(['请用这把壶倒水。'], 'Qǐng yòng zhè bǎ hú dào shuǐ.', 'Please use this kettle to pour water.', '이 주전자로 물을 따라 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('后期', 'late stage; later period', '후기'), N('后人', 'later generations; descendants', '후세'), N('后退', 'to retreat; to back up', '후퇴하다'), N('后者', 'the latter', '후자'), N('忽略', 'to neglect; to overlook', '소홀히 하다'), N('壶', 'kettle; teapot', '주전자')] }] },

  /* 94 */ { week: 94, title: g('Beard, household, mutual aid, flower bud, peanut, ice-skate', '수염, 가구, 상호 부조, 꽃, 땅콩, 스케이트를 타다'), chapterTitle: '胡子',
    words: [W('胡子', 'húzi', 'beard; mustache or whiskers', '수염'), W('户', 'hù', 'measure word for households', '가구', pos.mw), W('互助', 'hùzhù', 'to help each other', '상호 부조', pos.verb), W('花朵', 'huāduǒ', 'flower; blossom', '꽃'), W('花生', 'huāshēng', 'peanut', '땅콩'), W('滑冰', 'huábīng', 'to skate; to go ice-skating', '스케이트를 타다', pos.verb)],
    listen: [P('他留了长胡子。', 'Tā liú le cháng húzi.', 'He has grown a long beard.', '그는 수염을 길렀어요.'), P('我们一起去滑冰。', 'Wǒmen yìqǐ qù huábīng.', 'Let’s go ice-skating together.', '같이 스케이트 타러 가요.')],
    builds: [build('The flowers are blooming in the garden.', '정원에 꽃이 피어 있어요.', ['花园里', '花朵', '开', '了', '。'], ['花生', '户'])],
    fill: fill(['这个村有五十', null, '人家。'], ['户'], ['花生', '胡子']),
    bubble: P('我们一起吃花生吧。', 'Wǒmen yìqǐ chī huāshēng ba.', 'Let’s eat peanuts together.', '우리 같이 땅콩 먹어요.'),
    dialogue: [A('这个村子的人怎么互相帮助？', 'Zhège cūnzi de rén zěnme hùxiāng bāngzhù?', 'How do people in this village help each other?', '이 마을 사람들은 어떻게 서로 도와요?'), B('每一户都很热情。老人留着胡子，给我们讲故事。冬天，孩子们会去河边滑冰，春天则到处都是花朵和花生田。', 'Měi yí hù dōu hěn rèqíng. Lǎorén liú zhe húzi, gěi wǒmen jiǎng gùshi. Dōngtiān, háizimen huì qù hébiān huábīng, chūntiān zé dàochù dōu shì huāduǒ hé huāshēng tián.', 'Every household is very warm. An old man with a beard tells us stories. In winter the children go skating by the river, and in spring there are flowers and peanut fields everywhere.', '집집마다 아주 따뜻해요. 수염 기른 할아버지가 이야기를 들려 주세요. 겨울에는 아이들이 강가에서 스케이트를 타고, 봄에는 꽃과 땅콩밭이 여기저기 있어요.')],
    q: g('What do the children do in winter?', '겨울에 아이들은 무엇을 하나요?'),
    speaks: [speak(['我们要互助合作。'], 'Wǒmen yào hùzhù hézuò.', 'We should help each other and cooperate.', '우리는 서로 도우며 협력해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('胡子', 'beard; mustache or whiskers', '수염'), N('户', 'measure word for households', '가구'), N('互助', 'to help each other', '상호 부조'), N('花朵', 'flower; blossom', '꽃'), N('花生', 'peanut', '땅콩'), N('滑冰', 'to skate; to go ice-skating', '스케이트를 타다')] }] },

  /* 95 */ { week: 95, title: g('Glide, ski, row, divide, fossil, microphone', '미끄러지다, 스키를 타다, 긋다, 나누다, 화석, 마이크'), chapterTitle: '滑行',
    words: [W('滑行', 'huáxíng', 'to glide; to taxi', '미끄러지다', pos.verb), W('滑雪', 'huáxuě', 'to ski', '스키를 타다', pos.verb), W('划', 'huà', 'to divide; to transfer; to assign', '긋다', pos.verb), W('划分', 'huàfēn', 'to divide up; to partition', '나누다', pos.verb), W('化石', 'huàshí', 'fossil', '화석'), W('话筒', 'huàtǒng', 'microphone; handset', '마이크')],
    listen: [P('飞机在跑道上滑行。', 'Fēijī zài pǎodào shàng huáxíng.', 'The plane is taxiing on the runway.', '비행기가 활주로에서 미끄러져 나가요.'), P('我们去山上滑雪。', 'Wǒmen qù shān shàng huáxuě.', 'We go skiing up the mountain.', '우리는 산에 스키를 타러 가요.')],
    builds: [build('This fossil is very old.', '이 화석은 아주 오래됐어요.', ['这块', '化石', '很', '老', '。'], ['话筒', '划分'])],
    fill: fill(['请把区域', null, '成三部分。'], ['划分'], ['滑雪', '化石']),
    bubble: P('请用话筒说话。', 'Qǐng yòng huàtǒng shuōhuà.', 'Please speak into the microphone.', '마이크를 사용해서 말씀해 주세요.'),
    dialogue: [A('这个地区是怎么划分的？', 'Zhège dìqū shì zěnme huàfēn de?', 'How is this area divided?', '이 지역은 어떻게 나뉘어 있어요?'), B('按照山谷和河流划分的。滑雪的人喜欢这里，因为雪很厚。博物馆里还陈列着化石，讲解员会用话筒给大家介绍。', 'Ànzhào shāngǔ hé héliú huàfēn de. Huáxuě de rén xǐhuan zhèlǐ, yīnwèi xuě hěn hòu. Bówùguǎn lǐ hái chénliè zhe huàshí, jiǎngjiěyuán huì yòng huàtǒng gěi dàjiā jièshào.', 'It is divided by valleys and rivers. Skiers like it here because the snow is thick. The museum also displays fossils, and a guide introduces them to everyone through a microphone.', '계곡과 강을 기준으로 나뉘어 있어요. 눈이 두꺼워서 스키 타는 사람들이 이곳을 좋아해요. 박물관에는 화석도 전시돼 있고, 해설사가 마이크로 설명해 줘요.')],
    q: g('Why do skiers like this area?', '스키 타는 사람들은 왜 이곳을 좋아하나요?'),
    speaks: [speak(['请在地图上划一条线。'], 'Qǐng zài dìtú shàng huà yì tiáo xiàn.', 'Please draw a line on the map.', '지도에 선을 한 줄 그어 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('滑行', 'to glide; to taxi', '미끄러지다'), N('滑雪', 'to ski', '스키를 타다'), N('划', 'to divide; to transfer; to assign', '긋다'), N('划分', 'to divide up; to partition', '나누다'), N('化石', 'fossil', '화석'), N('话筒', 'microphone; handset', '마이크')] }] },

  /* 96 */ { week: 96, title: g('Makeup, bosom, miss, pregnant, joyful, ring', '화장하다, 품, 그리워하다, 임신하다, 즐거운, 고리'), chapterTitle: '化妆',
    words: [W('化妆', 'huàzhuāng', 'to put on makeup', '화장하다', pos.verb), W('怀', 'huái', 'bosom; to keep in mind; to be pregnant with', '품', pos.noun), W('怀念', 'huáiniàn', 'to miss; to think fondly of', '그리워하다', pos.verb), W('怀孕', 'huáiyùn', 'to be pregnant', '임신하다', pos.verb), W('欢乐', 'huānlè', 'joyous; happy', '즐거운', pos.adj), W('环', 'huán', 'ring; measure word for links in a chain', '고리', pos.mw)],
    listen: [P('她在化妆间里化妆。', 'Tā zài huàzhuāngjiān lǐ huàzhuāng.', 'She is putting on makeup in the dressing room.', '그녀는 분장실에서 화장을 하고 있어요.'), P('我很怀念小时候的生活。', 'Wǒ hěn huáiniàn xiǎoshíhou de shēnghuó.', 'I miss my childhood very much.', '어릴 적 생활이 많이 그리워요.')],
    builds: [build('She is very happy.', '그녀는 아주 기뻐해요.', ['她', '很', '欢乐', '。'], ['化妆', '环'])],
    fill: fill(['这条项链有三', null, '。'], ['环'], ['怀念', '化妆']),
    bubble: P('他把孩子搂在怀里。', 'Tā bǎ háizi lǒu zài huái lǐ.', 'He held the child in his arms.', '그는 아이를 품에 안았어요.'),
    dialogue: [A('你今天为什么化妆？', 'Nǐ jīntiān wèishénme huàzhuāng?', 'Why are you wearing makeup today?', '오늘 왜 화장을 했어요?'), B('我朋友怀孕了，今天是她的欢乐聚会。大家都在怀念以前的时光，还戴着一个环形饰品互相送礼。', 'Wǒ péngyou huáiyùn le, jīntiān shì tā de huānlè jùhuì. Dàjiā dōu zài huáiniàn yǐqián de shíguāng, hái dài zhe yí ge huánxíng shìpǐn hùxiāng sòng lǐ.', 'My friend is pregnant, and today is her joyful party. Everyone is missing the old days, and wearing a ring-shaped accessory as they give each other gifts.', '친구가 임신했어요. 오늘은 그 친구의 즐거운 모임이에요. 다들 옛 시절을 그리워하며 고리 모양 장신구를 차고 선물을 주고받아요.')],
    q: g('Why is B wearing makeup?', 'B는 왜 화장을 했나요?'),
    speaks: [speak(['我很怀念那段时间。'], 'Wǒ hěn huáiniàn nà duàn shíjiān.', 'I miss that period very much.', '그 시절이 많이 그리워요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('化妆', 'to put on makeup', '화장하다'), N('怀', 'bosom; to keep in mind; to be pregnant with', '품'), N('怀念', 'to miss; to think fondly of', '그리워하다'), N('怀孕', 'to be pregnant', '임신하다'), N('欢乐', 'joyous; happy', '즐거운'), N('环', 'ring; measure word for links in a chain', '고리')] }] },

  /* 97 */ { week: 97, title: g('Restore, suffer, fantasy, patient, yellow, emperor', '복원하다, 앓다, 환상, 환자, 노란색, 황제'), chapterTitle: '还原',
    words: [W('还原', 'huányuán', 'to restore; to reconstruct', '복원하다', pos.verb), W('患', 'huàn', 'to suffer from an illness', '앓다', pos.verb), W('幻想', 'huànxiǎng', 'to fantasize; fantasy', '환상', pos.verb), W('患者', 'huànzhě', 'patient; sufferer', '환자'), W('黄', 'huáng', 'yellow', '노란색', pos.adj), W('皇帝', 'huángdì', 'emperor', '황제')],
    listen: [P('我们要还原古代的场景。', 'Wǒmen yào huányuán gǔdài de chǎngjǐng.', 'We want to reconstruct the ancient scene.', '우리는 고대의 장면을 복원하려고 해요.'), P('这位患者需要休息。', 'Zhè wèi huànzhě xūyào xiūxi.', 'This patient needs rest.', '이 환자는 쉬어야 해요.')],
    builds: [build('The emperor lived in the palace.', '황제는 궁전에 살았어요.', ['皇帝', '住', '在', '宫殿', '里', '。'], ['黄', '幻想'])],
    fill: fill(['这位', null, '需要休息。'], ['患者'], ['幻想', '黄']),
    bubble: P('这张纸是黄色的。', 'Zhè zhāng zhǐ shì huángsè de.', 'This paper is yellow.', '이 종이는 노란색이에요.'),
    dialogue: [A('这幅古画能还原吗？', 'Zhè fú gǔhuà néng huányuán ma?', 'Can this ancient painting be restored?', '이 고화는 복원할 수 있어요?'), B('可以还原一部分。画里的人物穿着黄色的衣服，是皇帝的侍从。患者，也就是那些病人，我们也打算在旁边重新画出来。你别幻想得太美好，要一步步来。', 'Kěyǐ huányuán yí bùfen. Huà lǐ de rénwù chuānzhe huángsè de yīfu, shì huángdì de shìcóng. Huànzhě, yě jiù shì nàxiē bìngrén, wǒmen yě dǎsuan zài pángbiān chóngxīn huà chūlái. Nǐ bié huànxiǎng de tài měihǎo, yào yíbùyíbù lái.', 'We can restore part of it. The figures in the painting wear yellow clothes and are the emperor’s attendants. We also plan to repaint the patients next to them. Do not fantasize too much; we must go step by step.', '일부는 복원할 수 있어요. 그림 속 인물은 노란 옷을 입은 황제의 시종이에요. 환자 장면도 옆에 다시 그릴 계획이에요. 너무 근사하게 상상하지 말고 한 단계씩 가요.')],
    q: g('What color are the figures’ clothes?', '그림 속 인물의 옷은 무슨 색인가요?'),
    speaks: [speak(['这幅画已经还原了。'], 'Zhè fú huà yǐjīng huányuán le.', 'This painting has been restored.', '이 그림은 복원되었어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('还原', 'to restore; to reconstruct', '복원하다'), N('患', 'to suffer from an illness', '앓다'), N('幻想', 'to fantasize; fantasy', '환상'), N('患者', 'patient; sufferer', '환자'), N('黄', 'yellow', '노란색'), N('皇帝', 'emperor', '황제')] }] },

  /* 98 */ { week: 98, title: g('Dust, discouraged, repay, look back, turn head, remit', '먼지, 낙담한, 보답하다, 돌아보다, 머리를 돌리다, 송금하다'), chapterTitle: '灰尘',
    words: [W('灰尘', 'huīchén', 'dust', '먼지'), W('灰心', 'huīxīn', 'discouraged; disheartened', '낙담한', pos.adj), W('回报', 'huíbào', 'to repay; to report back', '보답하다', pos.verb), W('回顾', 'huígù', 'to look back; to review', '돌아보다', pos.verb), W('回头', 'huítóu', 'to turn one’s head; later', '머리를 돌리다', pos.verb), W('汇', 'huì', 'to remit; to converge', '송금하다', pos.verb)],
    listen: [P('桌子上有很多灰尘。', 'Zhuōzi shàng yǒu hěn duō huīchén.', 'There is a lot of dust on the table.', '탁자 위에 먼지가 많아요.'), P('别灰心，再试一次。', 'Bié huīxīn, zài shì yí cì.', 'Do not be discouraged; try again.', '낙담하지 말고 한 번 더 해 봐요.')],
    builds: [build('Please wipe away the dust.', '먼지를 닦아 주세요.', ['请', '擦掉', '灰尘', '。'], ['回报', '汇'])],
    fill: fill(['他很', null, '，不想再努力了。'], ['灰心'], ['回报', '回顾']),
    bubble: P('我们回顾一下这一年。', 'Wǒmen huígù yíxià zhè yì nián.', 'Let’s look back on this year.', '올해를 한번 돌아봐요.'),
    dialogue: [A('你为什么突然回头看？', 'Nǐ wèishénme tūrán huítóu kàn?', 'Why did you suddenly look back?', '왜 갑자기 뒤돌아봤어요?'), B('我在回顾去年的工作。房间里全是灰尘，我有点灰心。不过，老朋友来汇报成果，让我觉得很有回报感。', 'Wǒ zài huígù qùnián de gōngzuò. Fángjiān lǐ quán shì huīchén, wǒ yǒudiǎn huīxīn. Búguò, lǎo péngyou lái huìbào chéngguǒ, ràng wǒ juéde hěn yǒu huíbàogǎn.', 'I was reviewing last year’s work. The room is full of dust, and I feel a little discouraged. But an old friend came to report results, and that made me feel rewarded.', '작년 업무를 돌아보고 있었어요. 방에 먼지가 가득해서 조금 낙담했어요. 그래도 오랜 친구가 성과를 보고하러 와서 보람을 느꼈어요.')],
    q: g('What made B feel rewarded?', 'B는 무엇 때문에 보람을 느꼈나요?'),
    speaks: [speak(['我要把钱汇回家。'], 'Wǒ yào bǎ qián huì huí jiā.', 'I will remit money back home.', '돈을 집으로 송금할 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('灰尘', 'dust', '먼지'), N('灰心', 'discouraged; disheartened', '낙담한'), N('回报', 'to repay; to report back', '보답하다'), N('回顾', 'to look back; to review', '돌아보다'), N('回头', 'to turn one’s head; later', '머리를 돌리다'), N('汇', 'to remit; to converge', '송금하다')] }] },

  /* 99 */ { week: 99, title: g('Report, painting, meet, remittance, marriage, mix', '보고하다, 그림, 만나다, 송금, 혼인, 섞다'), chapterTitle: '汇报',
    words: [W('汇报', 'huìbào', 'to report; to give an account of', '보고하다', pos.verb), W('绘画', 'huìhuà', 'to draw; to paint', '그림', pos.verb), W('会见', 'huìjiàn', 'to meet with a visitor', '만나다', pos.verb), W('汇款', 'huìkuǎn', 'to remit money; remittance', '송금', pos.verb), W('婚姻', 'hūnyīn', 'marriage', '혼인'), W('混', 'hùn', 'to mix; to muddle along', '섞다', pos.verb)],
    listen: [P('请你向领导汇报。', 'Qǐng nǐ xiàng lǐngdǎo huìbào.', 'Please report to the leader.', '상사에게 보고해 주세요.'), P('他擅长绘画。', 'Tā shàncháng huìhuà.', 'He is good at painting.', '그는 그림을 잘 그려요.')],
    builds: [build('They met with the minister yesterday.', '그들은 어제 장관을 만났어요.', ['他们', '昨天', '会见', '了', '部长', '。'], ['绘画', '婚姻'])],
    fill: fill(['请先把结果', null, '给我。'], ['汇报'], ['绘画', '混']),
    bubble: P('我们要去银行汇款。', 'Wǒmen yào qù yínháng huìkuǎn.', 'We need to go to the bank to remit money.', '은행에 가서 송금해야 해요.'),
    dialogue: [A('你们的婚姻是怎么安排的？', 'Nǐmen de hūnyīn shì zěnme ānpái de?', 'How did you arrange your marriage?', '결혼은 어떻게 준비하셨어요?'), B('我们先会见了双方的家长，然后汇报了各自的计划。家里还有人喜欢绘画，我们把她的作品也混进了婚礼布置里。汇款的事情我们也一起处理了。', 'Wǒmen xiān huìjiàn le shuāngfāng de jiāzhǎng, ránhòu huìbào le gèzì de jìhuà. Jiāli hái yǒu rén xǐhuan huìhuà, wǒmen bǎ tā de zuòpǐn yě hùn jìn le hūnlǐ bùzhì lǐ. Huìkuǎn de shìqing wǒmen yě yìqǐ chǔlǐ le.', 'We first met both families, then reported each other’s plans. Someone in the family also loves painting, so we mixed her artwork into the wedding decorations. We handled the remittance matters together too.', '먼저 양가 부모님을 뵙고 각자의 계획을 보고했어요. 가족 중 그림을 좋아하는 사람이 있어서 그 작품도 결혼식 장식에 섞었어요. 송금 문제도 함께 처리했어요.')],
    q: g('What was mixed into the decorations?', '장식에 무엇을 섞었나요?'),
    speaks: [speak(['我会向老师汇报。'], 'Wǒ huì xiàng lǎoshī huìbào.', 'I will report to the teacher.', '선생님께 보고할게요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('汇报', 'to report; to give an account of', '보고하다'), N('绘画', 'to draw; to paint', '그림'), N('会见', 'to meet with a visitor', '만나다'), N('汇款', 'to remit money; remittance', '송금'), N('婚姻', 'marriage', '혼인'), N('混', 'to mix; to muddle along', '섞다')] }] },

  /* 100 */ { week: 100, title: g('Mix, chaos, vitality, lively, match, fire disaster', '혼합하다, 혼란한, 활력, 활발한, 성냥, 화재'), chapterTitle: '混合',
    words: [W('混合', 'hùnhé', 'to mix; to blend', '혼합하다', pos.verb), W('混乱', 'hùnluàn', 'confused; chaotic', '혼란한', pos.adj), W('活力', 'huólì', 'energy; vitality', '활력'), W('活跃', 'huóyuè', 'active; lively', '활발한', pos.adj), W('火柴', 'huǒchái', 'match (for lighting fire)', '성냥'), W('火灾', 'huǒzāi', 'fire (a disaster)', '화재')],
    listen: [P('这两种颜色混合后很漂亮。', 'Zhè liǎng zhǒng yánsè hùnhé hòu hěn piàoliang.', 'These two colors look beautiful when mixed.', '이 두 색을 섞으면 아주 예뻐요.'), P('现场很混乱。', 'Xiànchǎng hěn hùnluàn.', 'The scene is very chaotic.', '현장이 아주 혼란스러워요.')],
    builds: [build('The children are very lively.', '아이들이 아주 활발해요.', ['孩子们', '很', '活跃', '。'], ['火柴', '火灾'])],
    fill: fill(['昨晚厨房发生了', null, '。'], ['火灾'], ['火柴', '活力']),
    bubble: P('他很有活力。', 'Tā hěn yǒu huólì.', 'He is full of energy.', '그는 활력이 넘쳐요.'),
    dialogue: [A('昨天的现场为什么这么混乱？', 'Zuótiān de xiànchǎng wèishénme zhème hùnluàn?', 'Why was the scene so chaotic yesterday?', '어제 현장은 왜 그렇게 혼란스러웠어요?'), B('有人不小心用火柴点火，引起了火灾。大家都很活跃地跑来跑去，有些东西混合在一起，烟很大。现在已经控制住了，大家的活力也慢慢恢复了。', 'Yǒu rén bù xiǎoxīn yòng huǒchái diǎn huǒ, yǐnqǐ le huǒzāi. Dàjiā dōu hěn huóyuè de pǎo lái pǎo qù, yǒuxiē dōngxi hùnhé zài yìqǐ, yān hěn dà. Xiànzài yǐjīng kòngzhì zhù le, dàjiā de huólì yě màn man huīfù le.', 'Someone accidentally lit a fire with a match, which caused a fire. Everyone was rushing around, and some materials mixed together, so there was a lot of smoke. It is under control now, and everyone’s energy is slowly coming back.', '누군가 부주의로 성냥으로 불을 붙여서 화재가 났어요. 다들 분주하게 뛰어다녔고 물건들이 뒤섞여서 연기가 많이 났어요. 지금은 진화됐고 다들 활력을 조금씩 되찾고 있어요.')],
    q: g('What caused the fire?', '화재는 무엇 때문에 났나요?'),
    speaks: [speak(['请不要用火柴点火。'], 'Qǐng bú yào yòng huǒchái diǎn huǒ.', 'Please do not light a fire with matches.', '성냥으로 불을 붙이지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('混合', 'to mix; to blend', '혼합하다'), N('混乱', 'confused; chaotic', '혼란한'), N('活力', 'energy; vitality', '활력'), N('活跃', 'active; lively', '활발한'), N('火柴', 'match (for lighting fire)', '성냥'), N('火灾', 'fire (a disaster)', '화재')] }] },
];
