// HSK 3 exam prep, part B: lessons 11–25 (words 61–150 of the 300 new HSK 3 words, HSK 2.0 list).
// Same lesson shape as zh-hsk3a.ts. Sentences and translations are course-written and need native review.
import type { Build, Fill, G, Phrase, Speak, Word } from '../content';
import type { Lesson } from './zh-basics';

const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), pron: g('pronoun', '대명사'), adj: g('adjective', '형용사'),
  num: g('number', '수사'), part: g('particle', '조사'), mw: g('measure word', '양사'), q: g('question word', '의문사'),
  phrase: g('phrase', '표현'), adv: g('adverb', '부사'), prep: g('preposition', '전치사'), conj: g('conjunction', '접속사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

export const HSK3B: Lesson[] = [
  /* 11 · 饿 耳朵 发 发烧 发现 方便 */
  {
    week: 11,
    title: g('Hunger and senses', '배고픔과 감각'),
    chapterTitle: '饿',
    words: [
      W('饿', 'è', 'hungry', '배고프다', pos.adj), W('耳朵', 'ěrduo', 'ear', '귀', pos.noun),
      W('发', 'fā', 'send out; issue; develop', '보내다, 발전하다', pos.verb), W('发烧', 'fā shāo', 'have a fever', '열이 나다', pos.verb),
      W('发现', 'fāxiàn', 'discover', '발견하다', pos.verb), W('方便', 'fāngbiàn', 'convenient', '편리하다', pos.adj),
    ],
    listen: [
      P('我很饿，我们吃饭吧。', 'Wǒ hěn è, wǒmen chīfàn ba.', "I'm very hungry, let's eat.", '저 배고파요, 밥 먹어요.'),
      P('我的耳朵很疼。', 'Wǒ de ěrduo hěn téng.', 'My ear hurts.', '귀가 아파요.'),
      P('他发烧了。', 'Tā fāshāo le.', 'He has a fever.', '그는 열이 나요.'),
      P('这个地方很方便。', 'Zhège dìfang hěn fāngbiàn.', 'This place is very convenient.', '이곳은 아주 편리해요.'),
    ],
    builds: [
      build('I found a convenient shop.', '편리한 가게를 찾았어요.', ['我', '发现', '一家', '很方便', '的', '商店', '。'], ['饿', '耳朵']),
      build('I am hungry and my head hurts.', '배고프고 머리가 아파요.', ['我', '很饿', '，', '头', '疼', '。'], ['发烧', '方便']),
    ],
    fill: fill(['他', null, '了，我们快点', null, '他吧。'], ['发烧', '帮助'], ['饿', '方便']),
    bubble: P('我很饿，我们吃饭吧。', 'Wǒ hěn è, wǒmen chīfàn ba.', "I'm very hungry, let's eat.", '저 배고파요, 밥 먹어요.'),
    dialogue: [
      A('你怎么了？脸色不好。', 'Nǐ zěnme le? Liǎnsè bù hǎo.', 'What is wrong? You look unwell.', '왜 그래요? 안색이 안 좋아요.'),
      B('我发烧了，耳朵也很疼。', 'Wǒ fāshāo le, ěrduo yě hěn téng.', 'I have a fever and my ear hurts too.', '열이 나고 귀도 아파요.'),
      A('那你去医院，我发现附近有一家很方便的。', 'Nà nǐ qù yīyuàn, wǒ fāxiàn fùjìn yǒu yì jiā hěn fāngbiàn de.', 'Then go to the hospital, I found a very convenient one nearby.', '그럼 병원에 가요, 근처에 아주 편리한 곳을 찾았어요.'),
      B('好，我还很饿，先吃点东西吧。', 'Hǎo, wǒ hái hěn è, xiān chī diǎn dōngxi ba.', "OK, I'm still very hungry, let me eat something first.", '좋아요, 아직 배고프니 먼저 뭐 좀 먹을게요.'),
    ],
    q: g('What is wrong with B?', 'B는 어디가 안 좋나요?'),
    speaks: [
      speak(['我很饿，', '我们吃饭吧。'], 'Wǒ hěn è, wǒmen chīfàn ba.', "I'm very hungry, let's eat.", '저 배고파요, 밥 먹어요.'),
      speak(['我的耳朵', '很疼。'], 'Wǒ de ěrduo hěn téng.', 'My ear hurts.', '귀가 아파요.'),
    ],
    notes: [{
      h: g('Body and feelings', '몸과 느낌'),
      items: [
        N('发烧 / 生病', 'have a fever / be ill', '열이 나다 / 병이 나다'),
        N('发现 + thing', 'discover something', '~을 발견하다'),
        N('很 + 饿 / 疼', 'feel hungry / hurt', '배고프다 / 아프다'),
      ],
    }],
  },

  /* 12 · 放 放心 分 复习 附近 干净 */
  {
    week: 12,
    title: g('Review and cleanliness', '복습과 깨끗함'),
    chapterTitle: '复习',
    words: [
      W('放', 'fàng', 'put; release; set off', '놓다, 넣다', pos.verb), W('放心', 'fàngxīn', 'feel reassured', '안심하다', pos.verb),
      W('分', 'fēn', 'divide; minute; point', '나누다, 분(시간·점수)', pos.verb), W('复习', 'fùxí', 'review', '복습하다', pos.verb),
      W('附近', 'fùjìn', 'nearby', '근처', pos.noun), W('干净', 'gānjìng', 'clean; tidy', '깨끗하다', pos.adj),
    ],
    listen: [
      P('包放在桌子上。', 'Bāo fàng zài zhuōzi shang.', 'Put the bag on the table.', '가방을 탁자 위에 놓으세요.'),
      P('你放心，我会帮你。', 'Nǐ fàngxīn, wǒ huì bāng nǐ.', "Don't worry, I will help you.", '안심하세요, 제가 도와드릴게요.'),
      P('我们分一下工作。', 'Wǒmen fēn yíxià gōngzuò.', "Let's divide the work.", '일을 나눠서 해요.'),
      P('房间很干净。', 'Fángjiān hěn gānjìng.', 'The room is clean.', '방이 깨끗해요.'),
    ],
    builds: [
      build('Please review the lesson near the window.', '창가 근처에서 수업을 복습하세요.', ['请', '在', '窗户', '附近', '复习', '课', '。'], ['放心', '干净']),
      build('The room is very clean, please feel reassured.', '방이 아주 깨끗하니 안심하세요.', ['房间', '很', '干净', '，', '请', '放心', '。'], ['分', '放']),
    ],
    fill: fill(['明天要考试，我', null, '看书，你别', null, '。'], ['复习', '担心'], ['放心', '附近']),
    bubble: P('房间很干净。', 'Fángjiān hěn gānjìng.', 'The room is clean.', '방이 깨끗해요.'),
    dialogue: [
      A('你的房间干净吗？我要来看看。', 'Nǐ de fángjiān gānjìng ma? Wǒ yào lái kànkan.', 'Is your room clean? I want to come and see.', '방 깨끗해요? 보러 갈게요.'),
      B('很干净，你放心。我附近还有超市。', 'Hěn gānjìng, nǐ fàngxīn. Wǒ fùjìn hái yǒu chāoshì.', "It's very clean, don't worry. There is also a supermarket nearby.", '아주 깨끗해요, 걱정 마세요. 근처에 마트도 있어요.'),
      A('好，我们分一下，你复习，我做饭。', 'Hǎo, wǒmen fēn yíxià, nǐ fùxí, wǒ zuò fàn.', "OK, let's divide up: you review, I'll cook.", '좋아요, 나눠서 해요. 당신은 복습, 저는 요리할게요.'),
      B('好，你的包可以放在这儿。', 'Hǎo, nǐ de bāo kěyǐ fàng zài zhèr.', 'OK, you can put your bag here.', '좋아요, 가방은 여기에 두면 돼요.'),
    ],
    q: g('What does A cook?', 'A는 무엇을 요리하나요?'),
    speaks: [
      speak(['你放心，', '我会帮你。'], 'Nǐ fàngxīn, wǒ huì bāng nǐ.', "Don't worry, I will help you.", '안심하세요, 제가 도와드릴게요.'),
      speak(['房间很', '干净。'], 'Fángjiān hěn gānjìng.', 'The room is clean.', '방이 깨끗해요.'),
    ],
    notes: [{
      h: g('Sharing and reviewing', '나누기와 복습'),
      items: [
        N('分 + thing', 'divide: 分工作', '일을 나누다: 分工作'),
        N('放 + place', 'put it somewhere: 放在桌子上', '~에 두다: 放在桌子上'),
        N('附近 / 干净', 'nearby / clean', '근처 / 깨끗하다'),
      ],
    }],
  },

  /* 13 · 感冒 感兴趣 刚才 个子 根据 跟 */
  {
    week: 13,
    title: g('Cold and interests', '감기와 관심사'),
    chapterTitle: '感冒',
    words: [
      W('感冒', 'gǎnmào', 'catch a cold', '감기', pos.verb), W('感兴趣', 'gǎn xìng qù', 'be interested in', '흥미가 있다', pos.verb),
      W('刚才', 'gāngcái', 'just now', '방금', pos.adv), W('个子', 'gèzi', 'height; build', '키, 체격', pos.noun),
      W('根据', 'gēnjù', 'according to', '~에 따르면', pos.prep), W('跟', 'gēn', 'with; and; to follow', '~와, ~을 따라', pos.prep),
    ],
    listen: [
      P('我感冒了，很难受。', 'Wǒ gǎnmào le, hěn nánshòu.', 'I caught a cold and feel awful.', '감기에 걸려서 너무 힘들어요.'),
      P('你对音乐感兴趣吗？', 'Nǐ duì yīnyuè gǎn xìng qù ma?', 'Are you interested in music?', '음악에 관심 있어요?'),
      P('刚才他来过。', 'Gāngcái tā lái guo.', 'He came just now.', '방금 그가 왔었어요.'),
      P('他个子很高。', 'Tā gèzi hěn gāo.', 'He is tall.', '그는 키가 커요.'),
    ],
    builds: [
      build('According to the news, it will be cold tomorrow.', '뉴스에 따르면 내일은 추울 거예요.', ['根据', '新闻', '，', '明天', '很冷', '。'], ['感冒', '跟']),
      build('I went shopping with my friend just now.', '방금 친구와 함께 쇼핑을 갔어요.', ['我', '刚才', '跟', '朋友', '去', '购物', '了', '。'], ['个子', '感兴趣']),
    ],
    fill: fill(['我对', null, '很', null, '，想学画画。'], ['感兴趣', '感冒'], ['刚才', '个子']),
    bubble: P('我感冒了，很难受。', 'Wǒ gǎnmào le, hěn nánshòu.', 'I caught a cold and feel awful.', '감기에 걸려서 너무 힘들어요.'),
    dialogue: [
      A('你怎么没来？刚才你在哪儿？', 'Nǐ zěnme méi lái? Gāngcái nǐ zài nǎr?', 'Why didn’t you come? Where were you just now?', '왜 안 왔어요? 방금 어디 있었어요?'),
      B('我感冒了，在家休息。', 'Wǒ gǎnmào le, zài jiā xiūxi.', 'I caught a cold, I was resting at home.', '감기에 걸려서 집에서 쉬고 있었어요.'),
      A('根据天气预报，明天会好一点。你跟我一起去吧。', 'Gēnjù tiānqì yùbào, míngtiān huì hǎo yìdiǎn. Nǐ gēn wǒ yìqǐ qù ba.', 'According to the weather forecast, tomorrow will be a bit better. Come with me.', '일기예보에 따르면 내일은 좀 나아질 거예요. 같이 가요.'),
      B('好，我对那个活动很感兴趣。他个子很高的那个人也去吗？', 'Hǎo, wǒ duì nàge huódòng hěn gǎn xìng qù. Tā gèzi hěn gāo de nàge rén yě qù ma?', 'OK, I am very interested in that event. Is the tall guy going too?', '좋아요, 저는 그 행사에 관심이 많아요. 키 큰 그 사람도 가요?'),
    ],
    q: g('Why did B not come?', 'B는 왜 안 왔나요?'),
    speaks: [
      speak(['我感冒了，', '很难受。'], 'Wǒ gǎnmào le, hěn nánshòu.', 'I caught a cold and feel awful.', '감기에 걸려서 너무 힘들어요.'),
      speak(['你对音乐', '感兴趣吗？'], 'Nǐ duì yīnyuè gǎn xìng qù ma?', 'Are you interested in music?', '음악에 관심 있어요?'),
    ],
    notes: [{
      h: g('Sources and companions', '근거와 동행'),
      items: [
        N('根据 + source', 'according to: 根据新闻', '~에 따르면: 根据新闻'),
        N('跟 + person + verb', 'do with someone: 跟我一起去', '~와 함께 ~하다: 跟我一起去'),
        N('对…感兴趣', 'be interested in', '~에 관심이 있다'),
      ],
    }],
  },

  /* 14 · 更 公斤 公园 故事 刮风 关 */
  {
    week: 14,
    title: g('Weight, parks and stories', '무게, 공원, 이야기'),
    chapterTitle: '公园',
    words: [
      W('更', 'gèng', 'more; even more', '더, 더욱', pos.adv), W('公斤', 'gōngjīn', 'kilogram', '킬로그램', pos.mw),
      W('公园', 'gōngyuán', 'park', '공원', pos.noun), W('故事', 'gùshi', 'story', '이야기', pos.noun),
      W('刮风', 'guāfēng', 'be windy', '바람이 불다', pos.verb), W('关', 'guān', 'close; turn off', '닫다, 끄다', pos.verb),
    ],
    listen: [
      P('这个比那个更好。', 'Zhège bǐ nàge gèng hǎo.', 'This one is even better than that one.', '이게 저것보다 더 좋아요.'),
      P('我的包重五公斤。', 'Wǒ de bāo zhòng wǔ gōngjīn.', 'My bag weighs five kilograms.', '제 가방은 5킬로그램이에요.'),
      P('我们去公园散步吧。', 'Wǒmen qù gōngyuán sànbù ba.', "Let's go for a walk in the park.", '우리 공원에 산책하러 가요.'),
      P('今天刮风，请关门。', 'Jīntiān guāfēng, qǐng guān mén.', 'It is windy today, please close the door.', '오늘은 바람이 불어요, 문 좀 닫아 주세요.'),
    ],
    builds: [
      build('Please tell me a story about the park.', '공원에 관한 이야기를 해 주세요.', ['请', '给我', '讲', '一个', '关于', '公园', '的', '故事', '。'], ['更', '公斤']),
      build('It is windy, so please turn off the light.', '바람이 불어서 불을 꺼 주세요.', ['刮风', '了', '，', '请', '关', '灯', '。'], ['更', '故事']),
    ],
    fill: fill(['今天', null, '很大，我们不去', null, '了。'], ['刮风', '公园'], ['公斤', '故事']),
    bubble: P('这个比那个更好。', 'Zhège bǐ nàge gèng hǎo.', 'This one is even better than that one.', '이게 저것보다 더 좋아요.'),
    dialogue: [
      A('周末我们去公园吧？', 'Zhōumò wǒmen qù gōngyuán ba?', "Shall we go to the park on the weekend?", '주말에 공원 갈까요?'),
      B('好啊，不过如果刮风就更冷了。', 'Hǎo a, búguò rúguǒ guāfēng jiù gèng lěng le.', "Sure, but if it's windy it will be even colder.", '좋아요, 하지만 바람이 불면 더 추울 거예요.'),
      A('那我们带一个故事书去，坐在长椅上听我讲故事。', 'Nà wǒmen dài yí ge gùshi shū qù, zuò zài chángyǐ shang tīng wǒ jiǎng gùshi.', 'Then let’s bring a storybook, sit on a bench and listen to me tell a story.', '그럼 동화책을 가져가서, 벤치에 앉아 제가 이야기하는 걸 들어요.'),
      B('好，你先关一下窗户。', 'Hǎo, nǐ xiān guān yíxià chuānghu.', 'OK, first close the window.', '좋아요, 먼저 창문 좀 닫아 주세요.'),
    ],
    q: g('What will they bring?', '그들은 무엇을 가져갈 건가요?'),
    speaks: [
      speak(['这个比那个', '更好。'], 'Zhège bǐ nàge gèng hǎo.', 'This one is even better than that one.', '이게 저것보다 더 좋아요.'),
      speak(['我们去', '公园散步吧。'], 'Wǒmen qù gōngyuán sànbù ba.', "Let's go for a walk in the park.", '우리 공원에 산책하러 가요.'),
    ],
    notes: [{
      h: g('Comparison and weather', '비교와 날씨'),
      items: [
        N('比 + X + 更 + adj', 'even more … than X', 'X보다 더 ~하다'),
        N('刮风 / 下雨', 'windy / rainy', '바람이 불다 / 비가 오다'),
        N('关 vs 开', 'close / open (or turn off / on)', '닫다 / 열다 (끄다 / 켜다)'),
      ],
    }],
  },

  /* 15 · 关系 关心 关于 国家 过 过去 */
  {
    week: 15,
    title: g('Relationships and the past', '관계와 과거'),
    chapterTitle: '国家',
    words: [
      W('关系', 'guānxi', 'relationship', '관계', pos.noun), W('关心', 'guānxīn', 'care about', '관심을 갖다, 배려하다', pos.verb),
      W('关于', 'guānyú', 'about; concerning', '~에 관해', pos.prep), W('国家', 'guójiā', 'country; nation', '국가', pos.noun),
      W('过', 'guò', 'pass; spend (time)', '지나다, 보내다', pos.verb), W('过去', 'guòqu', 'past; go over', '과거, 지나가다', pos.noun),
    ],
    listen: [
      P('我们的关系很好。', 'Wǒmen de guānxi hěn hǎo.', 'Our relationship is very good.', '우리 관계는 아주 좋아요.'),
      P('妈妈很关心我。', 'Māma hěn guānxīn wǒ.', 'Mum cares about me a lot.', '엄마는 저를 많이 챙겨요.'),
      P('这是一本关于历史的书。', 'Zhè shì yì běn guānyú lìshǐ de shū.', 'This is a book about history.', '이건 역사에 관한 책이에요.'),
      P('过去我住在北京。', 'Guòqù wǒ zhù zài Běijīng.', 'In the past I lived in Beijing.', '예전에 저는 베이징에 살았어요.'),
    ],
    builds: [
      build('I know this country well.', '저는 이 나라를 잘 알아요.', ['我', '很', '了解', '这个', '国家', '。'], ['关系', '过去']),
      build('We spent a happy time in the past.', '우리는 과거에 즐거운 시간을 보냈어요.', ['我们', '过去', '过', '得', '很快乐', '。'], ['关心', '关于']),
    ],
    fill: fill(['他很', null, '我，我们的', null, '很好。'], ['关心', '关系'], ['过去', '国家']),
    bubble: P('我们的关系很好。', 'Wǒmen de guānxi hěn hǎo.', 'Our relationship is very good.', '우리 관계는 아주 좋아요.'),
    dialogue: [
      A('你们俩的关系怎么样？', 'Nǐmen liǎ de guānxi zěnmeyàng?', 'How is your relationship with each other?', '둘 사이 관계는 어때요?'),
      B('很好，过去我们常常一起过周末。', 'Hěn hǎo, guòqù wǒmen chángcháng yìqǐ guò zhōumò.', 'Very good, in the past we often spent weekends together.', '아주 좋아요, 예전에는 자주 같이 주말을 보냈어요.'),
      A('这是一本关于我们国家历史的书，你看吗？', 'Zhè shì yì běn guānyú wǒmen guójiā lìshǐ de shū, nǐ kàn ma?', 'This is a book about our country’s history, do you want to read it?', '우리나라 역사에 관한 책인데 볼래요?'),
      B('好，谢谢你这么关心我。', 'Hǎo, xièxie nǐ zhème guānxīn wǒ.', 'OK, thank you for caring about me so much.', '좋아요, 이렇게 챙겨 줘서 고마워요.'),
    ],
    q: g('What is the book about?', '그 책은 무엇에 관한 건가요?'),
    speaks: [
      speak(['我们的', '关系很好。'], 'Wǒmen de guānxi hěn hǎo.', 'Our relationship is very good.', '우리 관계는 아주 좋아요.'),
      speak(['过去我住在', '北京。'], 'Guòqù wǒ zhù zài Běijīng.', 'In the past I lived in Beijing.', '예전에 저는 베이징에 살았어요.'),
    ],
    notes: [{
      h: g('About and past', '관해서와 과거'),
      items: [
        N('关于 + topic', 'about a topic: 关于历史', '~에 관하여: 关于历史'),
        N('关心 + person', 'care about someone', '~을 챙기다'),
        N('过去 / 过', 'the past / spend time', '과거 / 시간을 보내다'),
      ],
    }],
  },

  /* 16 · 还是 害怕 黑板 后来 护照 花 */
  {
    week: 16,
    title: g('Choices and travel', '선택과 여행'),
    chapterTitle: '护照',
    words: [
      W('还是', 'háishi', 'or (in questions)', '아니면', pos.conj), W('害怕', 'hàipà', 'be afraid', '무서워하다', pos.verb),
      W('黑板', 'hēibǎn', 'blackboard', '칠판', pos.noun), W('后来', 'hòulái', 'afterwards; later', '나중에', pos.adv),
      W('护照', 'hùzhào', 'passport', '여권', pos.noun), W('花', 'huā', 'spend (money, time)', '쓰다 (돈, 시간)', pos.verb),
    ],
    listen: [
      P('你喝茶还是咖啡？', 'Nǐ hē chá háishi kāfēi?', 'Do you drink tea or coffee?', '차 드실래요, 아니면 커피 드실래요?'),
      P('我有点害怕。', 'Wǒ yǒudiǎn hàipà.', 'I am a bit scared.', '저는 조금 무서워요.'),
      P('老师在黑板上写字。', 'Lǎoshī zài hēibǎn shang xiě zì.', 'The teacher writes on the blackboard.', '선생님이 칠판에 글씨를 쓰세요.'),
      P('我的护照在包里。', 'Wǒ de hùzhào zài bāo lǐ.', 'My passport is in the bag.', '제 여권은 가방 안에 있어요.'),
    ],
    builds: [
      build('Do you want to travel by train or by plane?', '기차로 가시겠어요, 아니면 비행기로 가시겠어요?', ['你', '坐', '火车', '还是', '飞机', '？'], ['护照', '黑板']),
      build('Later I spent a lot of money on flowers.', '나중에 저는 꽃에 돈을 많이 썼어요.', ['后来', '我', '花', '了', '很多钱', '买', '花', '。'], ['害怕', '护照']),
    ],
    fill: fill(['我', null, '去机场，', null, '带护照。'], ['害怕', '一定要'], ['黑板', '后来']),
    bubble: P('我的护照在包里。', 'Wǒ de hùzhào zài bāo lǐ.', 'My passport is in the bag.', '제 여권은 가방 안에 있어요.'),
    dialogue: [
      A('明天去机场，你要坐地铁还是出租车？', 'Míngtiān qù jīchǎng, nǐ yào zuò dìtiě háishi chūzūchē?', 'Tomorrow we go to the airport, will you take the subway or a taxi?', '내일 공항 갈 때 지하철 탈래요, 아니면 택시 탈래요?'),
      B('我有点害怕坐飞机，你呢？', 'Wǒ yǒudiǎn hàipà zuò fēijī, nǐ ne?', 'I am a bit scared of flying, and you?', '저는 비행기 타는 게 좀 무서워요, 당신은요?'),
      A('我们先去黑板那儿的旅行社，后来再决定。', 'Wǒmen xiān qù hēibǎn nàr de lǚxíngshè, hòulái zài juédìng.', 'Let’s first go to the travel agency by the blackboard, then decide later.', '먼저 칠판 있는 여행사에 가서 나중에 결정해요.'),
      B('好，别忘了带护照，我不想花很多钱。', 'Hǎo, bié wàng le dài hùzhào, wǒ bù xiǎng huā hěn duō qián.', "OK, don't forget the passport, I don't want to spend much money.", '좋아요, 여권 챙기는 거 잊지 마세요, 돈은 많이 쓰고 싶지 않아요.'),
    ],
    q: g('What is B scared of?', 'B는 무엇이 무서운가요?'),
    speaks: [
      speak(['你喝茶', '还是咖啡？'], 'Nǐ hē chá háishi kāfēi?', 'Do you drink tea or coffee?', '차 드실래요, 아니면 커피 드실래요?'),
      speak(['我的护照', '在包里。'], 'Wǒ de hùzhào zài bāo lǐ.', 'My passport is in the bag.', '제 여권은 가방 안에 있어요.'),
    ],
    notes: [{
      h: g('Choices and later', '선택과 나중'),
      items: [
        N('A 还是 B？', 'A or B? (questions)', 'A 아니면 B?'),
        N('后来 / 然后', 'later / then', '나중에 / 그 다음에'),
        N('花 + money / time', 'spend money / time', '돈 / 시간을 쓰다'),
      ],
    }],
  },

  /* 17 · 花 画 坏 欢迎 环境 还 */
  {
    week: 17,
    title: g('Flowers, painting and welcome', '꽃, 그림, 환영'),
    chapterTitle: '花',
    words: [
      W('花', 'huā', 'flower', '꽃', pos.noun), W('画', 'huà', 'draw; picture', '그리다, 그림', pos.verb),
      W('坏', 'huài', 'bad; broken', '나쁘다, 고장 나다', pos.adj), W('欢迎', 'huānyíng', 'welcome', '환영하다', pos.verb),
      W('环境', 'huánjìng', 'environment', '환경', pos.noun), W('还', 'huán', 'return; pay back', '돌려주다', pos.verb),
    ],
    listen: [
      P('这束花很漂亮。', 'Zhè shù huā hěn piàoliang.', 'This bunch of flowers is beautiful.', '이 꽃다발 정말 예뻐요.'),
      P('我喜欢画画。', 'Wǒ xǐhuan huàhuà.', 'I like drawing.', '저는 그림 그리는 걸 좋아해요.'),
      P('我的手机坏了。', 'Wǒ de shǒujī huài le.', 'My phone is broken.', '제 휴대전화가 고장 났어요.'),
      P('欢迎你来我家！', 'Huānyíng nǐ lái wǒ jiā!', 'Welcome to my home!', '우리 집에 오신 걸 환영해요!'),
    ],
    builds: [
      build('Please return the book to me tomorrow.', '내일 책을 돌려주세요.', ['请', '明天', '把', '书', '还', '给我', '。'], ['花', '坏']),
      build('We need to protect the environment.', '우리는 환경을 지켜야 해요.', ['我们', '要', '保护', '环境', '。'], ['欢迎', '画']),
    ],
    fill: fill(['大家', null, '来我的家，这里的', null, '很好。'], ['欢迎', '环境'], ['花', '坏']),
    bubble: P('欢迎你来我家！', 'Huānyíng nǐ lái wǒ jiā!', 'Welcome to my home!', '우리 집에 오신 걸 환영해요!'),
    dialogue: [
      A('欢迎你来我的画室！', 'Huānyíng nǐ lái wǒ de huàshì!', 'Welcome to my studio!', '제 화실에 오신 걸 환영해요!'),
      B('这些花是你画的吗？真漂亮。', 'Zhèxiē huā shì nǐ huà de ma? Zhēn piàoliang.', 'Did you paint these flowers? They are really beautiful.', '이 꽃들 직접 그리셨어요? 정말 예뻐요.'),
      A('是的，但是我的画笔坏了，环境也不太好。', 'Shì de, dànshì wǒ de huàbǐ huài le, huánjìng yě bú tài hǎo.', 'Yes, but my brush is broken and the environment is not great.', '네, 그런데 붓이 망가졌고 환경도 별로예요.'),
      B('没关系，明天我把书还给你。', 'Méi guānxi, míngtiān wǒ bǎ shū huán gěi nǐ.', "No problem, I'll return the book to you tomorrow.", '괜찮아요, 내일 책 돌려 드릴게요.'),
    ],
    q: g('What is broken?', '무엇이 고장 났나요?'),
    speaks: [
      speak(['这束花', '很漂亮。'], 'Zhè shù huā hěn piàoliang.', 'This bunch of flowers is beautiful.', '이 꽃다발 정말 예뻐요.'),
      speak(['欢迎你来', '我家！'], 'Huānyíng nǐ lái wǒ jiā!', 'Welcome to my home!', '우리 집에 오신 걸 환영해요!'),
    ],
    notes: [{
      h: g('Welcome and returning', '환영과 돌려주기'),
      items: [
        N('把 + thing + 还 + 给 + person', 'return something to someone', '~을 ~에게 돌려주다'),
        N('坏', 'broken / bad', '고장 나다 / 나쁘다'),
        N('花 (flower) vs 花 (spend)', 'same character, different meaning', '같은 글자, 다른 뜻'),
      ],
    }],
  },

  /* 18 · 换 黄河 回答 会议 或者 几乎 */
  {
    week: 18,
    title: g('Exchange and meetings', '교환과 회의'),
    chapterTitle: '会议',
    words: [
      W('换', 'huàn', 'change; exchange', '바꾸다', pos.verb), W('黄河', 'huánghé', 'Yellow River', '황하', pos.noun),
      W('回答', 'huídá', 'answer; reply', '대답하다', pos.verb), W('会议', 'huìyì', 'meeting; conference', '회의', pos.noun),
      W('或者', 'huòzhě', 'or', '또는', pos.conj), W('几乎', 'jīhū', 'almost', '거의', pos.adv),
    ],
    listen: [
      P('我想换一个座位。', 'Wǒ xiǎng huàn yí ge zuòwèi.', 'I want to change seats.', '자리를 바꾸고 싶어요.'),
      P('黄河很长。', 'Huánghé hěn cháng.', 'The Yellow River is very long.', '황하는 아주 길어요.'),
      P('请回答这个问题。', 'Qǐng huídá zhège wèntí.', 'Please answer this question.', '이 질문에 답해 주세요.'),
      P('会议几乎结束了。', 'Huìyì jīhū jiéshù le.', 'The meeting is almost over.', '회의가 거의 끝났어요.'),
    ],
    builds: [
      build('Please change your answer or write it again.', '답을 바꾸거나 다시 써 주세요.', ['请', '换', '答案', '或者', '再写', '一下', '。'], ['会议', '几乎']),
      build('The meeting is almost over.', '회의가 거의 끝났어요.', ['会议', '几乎', '结束', '了', '。'], ['黄河', '回答']),
    ],
    fill: fill(['明天的', null, '在北京，我', null, '去。'], ['会议', '几乎'], ['黄河', '换']),
    bubble: P('请回答这个问题。', 'Qǐng huídá zhège wèntí.', 'Please answer this question.', '이 질문에 답해 주세요.'),
    dialogue: [
      A('会议还有多久？', 'Huìyì hái yǒu duōjiǔ?', 'How long until the meeting?', '회의까지 얼마나 남았어요?'),
      B('几乎要开始了，你要不要换一个座位？', 'Jīhū yào kāishǐ le, nǐ yào bu yào huàn yí ge zuòwèi?', 'It is about to start, do you want to change seats?', '거의 시작해요, 자리 바꾸실래요?'),
      A('不用，我坐这儿就好。老师问问题，你回答还是我回答？', 'Búyòng, wǒ zuò zhèr jiù hǎo. Lǎoshī wèn wèntí, nǐ huídá háishi wǒ huídá?', 'No need, this seat is fine. If the teacher asks a question, will you answer or shall I?', '괜찮아요, 여기 앉을게요. 선생님이 질문하면 당신이 답할래요, 아니면 제가 답할까요?'),
      B('我或者你，都可以。黄河的问题我很熟。', 'Wǒ huòzhě nǐ, dōu kěyǐ. Huánghé de wèntí wǒ hěn shú.', 'Either you or me, both are fine. I know the Yellow River question well.', '저나 당신, 둘 다 괜찮아요. 황하 문제는 제가 잘 알아요.'),
    ],
    q: g('Which question does B know well?', 'B가 잘 아는 질문은 무엇인가요?'),
    speaks: [
      speak(['请回答', '这个问题。'], 'Qǐng huídá zhège wèntí.', 'Please answer this question.', '이 질문에 답해 주세요.'),
      speak(['会议', '几乎结束了。'], 'Huìyì jīhū jiéshù le.', 'The meeting is almost over.', '회의가 거의 끝났어요.'),
    ],
    notes: [{
      h: g('Choice and almost', '선택과 거의'),
      items: [
        N('A 或者 B', 'A or B (statements)', 'A 또는 B (평서문)'),
        N('几乎 + verb', 'almost: 几乎结束了', '거의 ~하다: 几乎结束了'),
        N('换 + thing', 'change / exchange something', '~을 바꾸다'),
      ],
    }],
  },

  /* 19 · 机会 极 季节 记得 检查 简单 */
  {
    week: 19,
    title: g('Chances and checking', '기회와 확인'),
    chapterTitle: '机会',
    words: [
      W('机会', 'jīhuì', 'opportunity', '기회', pos.noun), W('极', 'jí', 'extremely', '극히, 매우', pos.adv),
      W('季节', 'jìjié', 'season', '계절', pos.noun), W('记得', 'jìde', 'remember', '기억하다', pos.verb),
      W('检查', 'jiǎnchá', 'check; inspect', '검사하다, 확인하다', pos.verb), W('简单', 'jiǎndān', 'simple', '간단하다', pos.adj),
    ],
    listen: [
      P('这是一个好机会。', 'Zhè shì yí ge hǎo jīhuì.', 'This is a good opportunity.', '좋은 기회예요.'),
      P('秋天是最好的季节。', 'Qiūtiān shì zuì hǎo de jìjié.', 'Autumn is the best season.', '가을은 가장 좋은 계절이에요.'),
      P('你还记得我吗？', 'Nǐ hái jìde wǒ ma?', 'Do you still remember me?', '저 아직 기억나세요?'),
      P('这个问题很简单。', 'Zhège wèntí hěn jiǎndān.', 'This question is simple.', '이 문제는 간단해요.'),
    ],
    builds: [
      build('Please check the door before you leave.', '나가기 전에 문을 확인해 주세요.', ['请', '离开', '前', '检查', '门', '。'], ['机会', '季节']),
      build('I remember this season is extremely beautiful.', '이 계절은 아주 아름다운 걸 기억해요.', ['我', '记得', '这个', '季节', '很', '美', '。'], ['简单', '极']),
    ],
    fill: fill(['这次是个好', null, '，题目很', null, '。'], ['机会', '简单'], ['季节', '检查']),
    bubble: P('这个问题很简单。', 'Zhège wèntí hěn jiǎndān.', 'This question is simple.', '이 문제는 간단해요.'),
    dialogue: [
      A('你记得考试的日期吗？', 'Nǐ jìde kǎoshì de rìqī ma?', 'Do you remember the exam date?', '시험 날짜 기억해요?'),
      B('记得，下个季节的第一天。', 'Jìde, xià ge jìjié de dì yī tiān.', 'Yes, the first day of next season.', '기억해요, 다음 계절 첫날이요.'),
      A('这次是一个很好的机会，题目应该很简单。', 'Zhè cì shì yí ge hěn hǎo de jīhuì, tímù yīnggāi hěn jiǎndān.', 'This is a very good chance, the questions should be quite simple.', '이번에 좋은 기회예요, 문제가 아주 쉬울 거예요.'),
      B('我们最好检查一下答案。', 'Wǒmen zuì hǎo jiǎnchá yíxià dá\'àn.', 'We had better check the answers.', '답은 한번 확인해 보는 게 좋아요.'),
    ],
    q: g('When is the exam?', '시험은 언제인가요?'),
    speaks: [
      speak(['这是一个', '好机会。'], 'Zhè shì yí ge hǎo jīhuì.', 'This is a good opportunity.', '좋은 기회예요.'),
      speak(['秋天是最好的', '季节。'], 'Qiūtiān shì zuì hǎo de jìjié.', 'Autumn is the best season.', '가을은 가장 좋은 계절이에요.'),
    ],
    notes: [{
      h: g('Remember and check', '기억과 확인'),
      items: [
        N('记得 vs 记住', 'remember (recall) vs memorise', '기억하다 (떠올림) / 외우다'),
        N('检查 + thing', 'check something', '~을 확인하다'),
        N('极 + adj', 'extremely: 极好', '극히 ~하다: 极好'),
      ],
    }],
  },

  /* 20 · 健康 见面 讲 教 脚 角 */
  {
    week: 20,
    title: g('Health and meeting', '건강과 만남'),
    chapterTitle: '健康',
    words: [
      W('健康', 'jiànkāng', 'health; healthy', '건강하다', pos.adj), W('见面', 'jiànmiàn', 'meet', '만나다', pos.verb),
      W('讲', 'jiǎng', 'explain; speak; lecture', '설명하다, 말하다', pos.verb), W('教', 'jiāo', 'teach', '가르치다', pos.verb),
      W('脚', 'jiǎo', 'foot', '발', pos.noun), W('角', 'jiǎo', 'corner; angle; 10 cents', '모퉁이, 각', pos.noun),
    ],
    listen: [
      P('祝你身体健康！', 'Zhù nǐ shēntǐ jiànkāng!', 'Wish you good health!', '건강하세요!'),
      P('我们明天见面吧。', 'Wǒmen míngtiān jiànmiàn ba.', "Let's meet tomorrow.", '우리 내일 만나요.'),
      P('老师在讲课。', 'Lǎoshī zài jiǎngkè.', 'The teacher is giving a lecture.', '선생님이 수업을 하고 계세요.'),
      P('他教我汉语。', 'Tā jiāo wǒ Hànyǔ.', 'He teaches me Chinese.', '그가 저에게 중국어를 가르쳐요.'),
    ],
    builds: [
      build('Let me teach you how to walk.', '걷는 법을 가르쳐 드릴게요.', ['我', '教', '你', '怎么', '走路', '。'], ['脚', '角']),
      build('Let us meet at the corner.', '모퉁이에서 만나요.', ['我们', '在', '角', '见面', '吧', '。'], ['健康', '讲']),
    ],
    fill: fill(['我的', null, '很疼，我们明天在', null, '见面。'], ['脚', '角'], ['讲', '教']),
    bubble: P('祝你身体健康！', 'Zhù nǐ shēntǐ jiànkāng!', 'Wish you good health!', '건강하세요!'),
    dialogue: [
      A('好久不见，你的身体怎么样？', 'Hǎojiǔ bú jiàn, nǐ de shēntǐ zěnmeyàng?', "Long time no see, how's your health?", '오랜만이에요, 건강은 어때요?'),
      B('很健康，我每天跑步。你还教汉语吗？', 'Hěn jiànkāng, wǒ měitiān pǎo bù. Nǐ hái jiāo Hànyǔ ma?', 'Very healthy, I run every day. Do you still teach Chinese?', '건강해요, 매일 달리기해요. 아직 중국어 가르쳐요?'),
      A('教，我讲得很慢。我们在街角见面吧。', 'Jiāo, wǒ jiǎng de hěn màn. Wǒmen zài jiējiǎo jiànmiàn ba.', "Yes, I speak quite slowly. Let's meet at the street corner.", '네, 천천히 설명해요. 길모퉁이에서 만나요.'),
      B('好，我的脚有点疼，我们慢慢走。', 'Hǎo, wǒ de jiǎo yǒudiǎn téng, wǒmen mànmàn zǒu.', 'OK, my foot hurts a bit, let’s walk slowly.', '좋아요, 발이 좀 아파서 천천히 가요.'),
    ],
    q: g('What hurts B?', 'B는 어디가 아픈가요?'),
    speaks: [
      speak(['祝你身体', '健康！'], 'Zhù nǐ shēntǐ jiànkāng!', 'Wish you good health!', '건강하세요!'),
      speak(['我们明天', '见面吧。'], 'Wǒmen míngtiān jiànmiàn ba.', "Let's meet tomorrow.", '우리 내일 만나요.'),
    ],
    notes: [{
      h: g('Teaching and meeting', '가르치기와 만나기'),
      items: [
        N('教 + person + thing', 'teach someone something', '~에게 ~을 가르치다'),
        N('讲 + thing', 'explain / give a lecture', '~을 설명하다'),
        N('脚 / 角 (jiǎo)', 'foot / corner (same sound, different character)', '발 / 모퉁이 (같은 발음, 다른 글자)'),
      ],
    }],
  },

  /* 21 · 接 街道 结婚 结束 节目 节日 */
  {
    week: 21,
    title: g('Streets and festivals', '거리와 축제'),
    chapterTitle: '节日',
    words: [
      W('接', 'jiē', 'receive; pick up; connect', '받다, 마중하다', pos.verb), W('街道', 'jiēdào', 'street', '거리, 도로', pos.noun),
      W('结婚', 'jiéhūn', 'get married', '결혼하다', pos.verb), W('结束', 'jiéshù', 'end; finish', '끝나다', pos.verb),
      W('节目', 'jiémù', 'programme; show', '프로그램, 공연', pos.noun), W('节日', 'jiérì', 'festival; holiday', '명절, 축제', pos.noun),
    ],
    listen: [
      P('我去机场接你。', 'Wǒ qù jīchǎng jiē nǐ.', "I'll go to the airport to pick you up.", '공항에 마중 나갈게요.'),
      P('这条街道很安静。', 'Zhè tiáo jiēdào hěn ānjìng.', 'This street is very quiet.', '이 거리는 아주 조용해요.'),
      P('他们下个月结婚。', 'Tāmen xià ge yuè jiéhūn.', 'They are getting married next month.', '그들은 다음 달에 결혼해요.'),
      P('节目结束了。', 'Jiémù jiéshù le.', 'The show has ended.', '프로그램이 끝났어요.'),
    ],
    builds: [
      build('Next week is a big festival.', '다음 주는 큰 명절이에요.', ['下周', '是', '一个', '大', '节日', '。'], ['节目', '结束']),
      build('The show finished on this street.', '이 거리에서 공연이 끝났어요.', ['节目', '在', '这条', '街道', '结束', '了', '。'], ['接', '结婚']),
    ],
    fill: fill(['我们明天去', null, '朋友，', null, '节目之后一起吃饭。'], ['接', '看完'], ['结束', '节日']),
    bubble: P('我去机场接你。', 'Wǒ qù jīchǎng jiē nǐ.', "I'll go to the airport to pick you up.", '공항에 마중 나갈게요.'),
    dialogue: [
      A('下个节日你打算做什么？', 'Xià ge jiérì nǐ dǎsuàn zuò shénme?', 'What do you plan for the next festival?', '다음 명절에 뭐 할 계획이에요?'),
      B('我要去街道的节目，还要去接朋友。', 'Wǒ yào qù jiēdào de jiémù, hái yào qù jiē péngyou.', 'I want to see the street show and pick up a friend.', '거리 공연 보러 가고, 친구도 마중 나가요.'),
      A('我朋友下个月结婚，节目结束后我们一起吃饭吧。', 'Wǒ péngyou xià ge yuè jiéhūn, jiémù jiéshù hòu wǒmen yìqǐ chīfàn ba.', "My friend is getting married next month, let's eat together after the show.", '제 친구가 다음 달에 결혼해요, 공연 끝나고 같이 밥 먹어요.'),
      B('好，节目结束后见。', 'Hǎo, jiémù jiéshù hòu jiàn.', 'OK, see you after the show.', '좋아요, 공연 끝나고 봐요.'),
    ],
    q: g('When will they eat together?', '그들은 언제 함께 식사하나요?'),
    speaks: [
      speak(['我去机场', '接你。'], 'Wǒ qù jīchǎng jiē nǐ.', "I'll go to the airport to pick you up.", '공항에 마중 나갈게요.'),
      speak(['节目结束了。'], 'Jiémù jiéshù le.', 'The show has ended.', '프로그램이 끝났어요.'),
    ],
    notes: [{
      h: g('Festivals and events', '명절과 행사'),
      items: [
        N('接 + person', 'pick up someone', '~를 마중 나가다'),
        N('…结束', 'finished', '~이 끝나다'),
        N('节日 vs 节目', 'festival vs programme (same sound)', '명절 vs 프로그램 (발음 같음)'),
      ],
    }],
  },

  /* 22 · 解决 借 经常 经过 经理 久 */
  {
    week: 22,
    title: g('Solving problems and managers', '문제 해결과 매니저'),
    chapterTitle: '解决',
    words: [
      W('解决', 'jiějué', 'solve; resolve', '해결하다', pos.verb), W('借', 'jiè', 'borrow; lend', '빌리다, 빌려주다', pos.verb),
      W('经常', 'jīngcháng', 'often; frequently', '자주', pos.adv), W('经过', 'jīngguò', 'pass; go through', '지나다, 거치다', pos.verb),
      W('经理', 'jīnglǐ', 'manager', '매니저, 부장', pos.noun), W('久', 'jiǔ', 'long (time)', '오래', pos.adj),
    ],
    listen: [
      P('我们一定能解决这个问题。', 'Wǒmen yídìng néng jiějué zhège wèntí.', 'We can definitely solve this problem.', '우리는 반드시 이 문제를 해결할 수 있어요.'),
      P('我可以借你的书吗？', 'Wǒ kěyǐ jiè nǐ de shū ma?', 'May I borrow your book?', '책 좀 빌려도 돼요?'),
      P('我经常去图书馆。', 'Wǒ jīngcháng qù túshūguǎn.', 'I often go to the library.', '저는 도서관에 자주 가요.'),
      P('经理在办公室里。', 'Jīnglǐ zài bàngōngshì lǐ.', 'The manager is in the office.', '매니저는 사무실에 있어요.'),
    ],
    builds: [
      build('The manager often passes by this street.', '매니저는 이 거리를 자주 지나가요.', ['经理', '经常', '经过', '这条', '街道', '。'], ['借', '久']),
      build('We have not seen each other for a long time.', '우리는 오랫동안 못 봤어요.', ['我们', '好久', '没', '见面', '了', '。'], ['解决', '经理']),
    ],
    fill: fill(['这个问题', null, '了，我想', null, '你的书。'], ['解决', '借'], ['经常', '久']),
    bubble: P('经理在办公室里。', 'Jīnglǐ zài bàngōngshì lǐ.', 'The manager is in the office.', '매니저는 사무실에 있어요.'),
    dialogue: [
      A('这个问题你解决了吗？', 'Zhège wèntí nǐ jiějué le ma?', 'Did you solve this problem?', '이 문제 해결했어요?'),
      B('还没有，经理经常来帮忙，我先去借资料。', 'Hái méiyǒu, jīnglǐ jīngcháng lái bāngmáng, wǒ xiān qù jiè zīliào.', 'Not yet, the manager often comes to help, I will go and borrow some materials first.', '아직이요, 매니저님이 자주 도와주세요, 먼저 자료를 빌리러 갈게요.'),
      A('我经过办公室时可以跟你一起去。', 'Wǒ jīngguò bàngōngshì shí kěyǐ gēn nǐ yìqǐ qù.', 'I can go with you when I pass the office.', '사무실을 지나갈 때 같이 가요.'),
      B('好，我们好久没一起工作了。', 'Hǎo, wǒmen hǎojiǔ méi yìqǐ gōngzuò le.', "OK, we haven't worked together for a long time.", '좋아요, 우리 같이 일한 지 오래됐어요.'),
    ],
    q: g('What does B go to borrow?', 'B는 무엇을 빌리러 가나요?'),
    speaks: [
      speak(['我们一定能', '解决这个问题。'], 'Wǒmen yídìng néng jiějué zhège wèntí.', 'We can definitely solve this problem.', '우리는 반드시 이 문제를 해결할 수 있어요.'),
      speak(['我经常去', '图书馆。'], 'Wǒ jīngcháng qù túshūguǎn.', 'I often go to the library.', '저는 도서관에 자주 가요.'),
    ],
    notes: [{
      h: g('Solving and borrowing', '해결과 빌리기'),
      items: [
        N('借 vs 还', 'borrow vs return', '빌리다 / 돌려주다'),
        N('经常 / 久', 'often / a long time', '자주 / 오래'),
        N('好久没 + verb', 'haven’t … for a long time', '오랫동안 ~하지 않았다'),
      ],
    }],
  },

  /* 23 · 旧 句子 决定 可爱 渴 刻 */
  {
    week: 23,
    title: g('Old things and decisions', '낡은 것과 결정'),
    chapterTitle: '决定',
    words: [
      W('旧', 'jiù', 'old (not new)', '낡은, 오래된', pos.adj), W('句子', 'jùzi', 'sentence', '문장', pos.noun),
      W('决定', 'juédìng', 'decide', '결정하다', pos.verb), W('可爱', 'kě\'ài', 'cute; lovely', '귀엽다', pos.adj),
      W('渴', 'kě', 'thirsty', '목마르다', pos.adj), W('刻', 'kè', 'quarter (hour); moment', '15분, 순간', pos.mw),
    ],
    listen: [
      P('这是一本旧书。', 'Zhè shì yì běn jiù shū.', 'This is an old book.', '이건 낡은 책이에요.'),
      P('这个句子很长。', 'Zhège jùzi hěn cháng.', 'This sentence is very long.', '이 문장은 아주 길어요.'),
      P('我决定明天去。', 'Wǒ juédìng míngtiān qù.', 'I have decided to go tomorrow.', '내일 가기로 결정했어요.'),
      P('这只小狗很可爱。', 'Zhè zhī xiǎo gǒu hěn kě\'ài.', 'This little dog is very cute.', '이 강아지는 아주 귀여워요.'),
    ],
    builds: [
      build('I am thirsty, I want to drink water.', '목이 말라서 물을 마시고 싶어요.', ['我', '很渴', '，', '想', '喝水', '。'], ['旧', '刻']),
      build('I decided to buy an old bicycle.', '낡은 자전거를 사기로 결정했어요.', ['我', '决定', '买', '一辆', '旧', '自行车', '。'], ['句子', '可爱']),
    ],
    fill: fill(['我们', null, '再等一', null, '吧，我有点渴。'], ['决定', '刻'], ['旧', '句子']),
    bubble: P('我决定明天去。', 'Wǒ juédìng míngtiān qù.', 'I have decided to go tomorrow.', '내일 가기로 결정했어요.'),
    dialogue: [
      A('你决定去哪儿旅行了吗？', 'Nǐ juédìng qù nǎr lǚxíng le ma?', 'Have you decided where to travel?', '어디로 여행 갈지 정했어요?'),
      B('还没，我很渴，先喝点水。', 'Hái méi, wǒ hěn kě, xiān hē diǎn shuǐ.', "Not yet, I'm very thirsty, let me have some water first.", '아직이요, 목이 말라서 물부터 마실게요.'),
      A('我想去看那只很可爱的小猫，你觉得呢？', 'Wǒ xiǎng qù kàn nà zhī hěn kě\'ài de xiǎo māo, nǐ juéde ne?', 'I want to see that very cute kitten, what do you think?', '저는 그 아주 귀여운 고양이를 보러 가고 싶어요, 어때요?'),
      B('好，你写一个句子告诉我，我们就决定。', 'Hǎo, nǐ xiě yí ge jùzi gàosu wǒ, wǒmen jiù juédìng.', 'OK, write me a sentence, and then we decide.', '좋아요, 문장 하나 써서 알려 주면 그때 결정해요.'),
    ],
    q: g('What is B doing first?', 'B는 먼저 무엇을 하나요?'),
    speaks: [
      speak(['这是一本', '旧书。'], 'Zhè shì yì běn jiù shū.', 'This is an old book.', '이건 낡은 책이에요.'),
      speak(['我决定', '明天去。'], 'Wǒ juédìng míngtiān qù.', 'I have decided to go tomorrow.', '내일 가기로 결정했어요.'),
    ],
    notes: [{
      h: g('Decide and describe', '결정과 묘사'),
      items: [
        N('决定 + verb', 'decide to do', '~하기로 결정하다'),
        N('可爱 / 旧 / 渴', 'cute / old / thirsty', '귀엽다 / 낡다 / 목마르다'),
        N('一刻', 'a quarter / a moment', '15분 / 잠깐'),
      ],
    }],
  },

  /* 24 · 客人 空调 口 哭 裤子 筷子 */
  {
    week: 24,
    title: g('Guests and home', '손님과 집'),
    chapterTitle: '客人',
    words: [
      W('客人', 'kèrén', 'guest; visitor', '손님', pos.noun), W('空调', 'kōngtiáo', 'air conditioner', '에어컨', pos.noun),
      W('口', 'kǒu', 'mouth; family member (count)', '입, 식구 (수)', pos.mw), W('哭', 'kū', 'cry', '울다', pos.verb),
      W('裤子', 'kùzi', 'trousers', '바지', pos.noun), W('筷子', 'kuàizi', 'chopsticks', '젓가락', pos.noun),
    ],
    listen: [
      P('客人来了，请进。', 'Kèrén lái le, qǐng jìn.', 'The guest has arrived, please come in.', '손님이 오셨어요, 들어오세요.'),
      P('房间里有空调。', 'Fángjiān lǐ yǒu kōngtiáo.', 'There is an air conditioner in the room.', '방에 에어컨이 있어요.'),
      P('我家有四口人。', 'Wǒ jiā yǒu sì kǒu rén.', 'There are four people in my family.', '우리 집은 네 식구예요.'),
      P('孩子哭了。', 'Háizi kū le.', 'The child is crying.', '아이가 울어요.'),
    ],
    builds: [
      build('Please use the chopsticks to eat.', '젓가락으로 드세요.', ['请', '用', '筷子', '吃饭', '。'], ['裤子', '哭']),
      build('The guest is wearing new trousers.', '손님은 새 바지를 입고 있어요.', ['客人', '穿着', '新', '裤子', '。'], ['口', '空调']),
    ],
    fill: fill(['请', null, '开空调，我家有', null, '口人。'], ['进', '四'], ['哭', '客人']),
    bubble: P('客人来了，请进。', 'Kèrén lái le, qǐng jìn.', 'The guest has arrived, please come in.', '손님이 오셨어요, 들어오세요.'),
    dialogue: [
      A('客人来了，我们开空调吧。', 'Kèrén lái le, wǒmen kāi kōngtiáo ba.', "The guest has come, let's turn on the air conditioner.", '손님 오셨으니 에어컨 켜요.'),
      B('好，我家有四口人，请用筷子吃饭。', 'Hǎo, wǒ jiā yǒu sì kǒu rén, qǐng yòng kuàizi chīfàn.', 'OK, there are four people in my family. Please use chopsticks to eat.', '좋아요, 우리 집은 네 식구예요, 젓가락으로 드세요.'),
      A('谢谢，我的孩子刚才哭了，因为裤子湿了。', 'Xièxie, wǒ de háizi gāngcái kū le, yīnwèi kùzi shī le.', 'Thank you, my child was crying just now because his trousers were wet.', '고마워요, 아이가 방금 바지가 젖어서 울었어요.'),
      B('没关系，我的空调很好，可以帮你。', 'Méi guānxi, wǒ de kōngtiáo hěn hǎo, kěyǐ bāng nǐ.', 'No problem, my air conditioner is good, it can help you.', '괜찮아요, 제 에어컨 좋으니 도와 드릴 수 있어요.'),
    ],
    q: g('Why did the child cry?', '아이는 왜 울었나요?'),
    speaks: [
      speak(['客人来了，', '请进。'], 'Kèrén lái le, qǐng jìn.', 'The guest has arrived, please come in.', '손님이 오셨어요, 들어오세요.'),
      speak(['请用', '筷子吃饭。'], 'Qǐng yòng kuàizi chīfàn.', 'Please use chopsticks to eat.', '젓가락으로 드세요.'),
    ],
    notes: [{
      h: g('Guests and measures', '손님과 양사'),
      items: [
        N('家有 + 数 + 口人', 'family of N people', '~식구가 N명이다'),
        N('用 + 筷子', 'use chopsticks', '젓가락을 쓰다'),
        N('哭 vs 笑', 'cry vs laugh', '울다 / 웃다'),
      ],
    }],
  },

  /* 25 · 蓝 老 离开 礼物 历史 脸 */
  {
    week: 25,
    title: g('Gifts and history', '선물과 역사'),
    chapterTitle: '礼物',
    words: [
      W('蓝', 'lán', 'blue', '파랗다', pos.adj), W('老', 'lǎo', 'old; senior', '늙다, 오래된', pos.adj),
      W('离开', 'líkāi', 'leave', '떠나다', pos.verb), W('礼物', 'lǐwù', 'gift', '선물', pos.noun),
      W('历史', 'lìshǐ', 'history', '역사', pos.noun), W('脸', 'liǎn', 'face', '얼굴', pos.noun),
    ],
    listen: [
      P('天空是蓝的。', 'Tiānkōng shì lán de.', 'The sky is blue.', '하늘이 파래요.'),
      P('这是我的老朋友。', 'Zhè shì wǒ de lǎo péngyou.', 'This is my old friend.', '이 사람은 제 오랜 친구예요.'),
      P('他离开了北京。', 'Tā líkāi le Běijīng.', 'He left Beijing.', '그는 베이징을 떠났어요.'),
      P('这是一个很好的礼物。', 'Zhè shì yí ge hěn hǎo de lǐwù.', 'This is a very nice gift.', '이건 아주 좋은 선물이에요.'),
    ],
    builds: [
      build('This is a gift for my old friend.', '이건 제 오랜 친구를 위한 선물이에요.', ['这是', '给', '我的', '老朋友', '的', '礼物', '。'], ['蓝', '历史']),
      build('I love the history of this city.', '저는 이 도시의 역사를 좋아해요.', ['我', '喜欢', '这个', '城市', '的', '历史', '。'], ['离开', '脸']),
    ],
    fill: fill(['他的', null, '是蓝色的，他', null, '了。'], ['脸', '离开'], ['历史', '礼物']),
    bubble: P('这是一个很好的礼物。', 'Zhè shì yí ge hěn hǎo de lǐwù.', 'This is a very nice gift.', '이건 아주 좋은 선물이에요.'),
    dialogue: [
      A('你要离开了吗？', 'Nǐ yào líkāi le ma?', 'Are you leaving?', '떠나시는 거예요?'),
      B('是的，我想送老朋友一个礼物，然后再去看历史博物馆。', 'Shì de, wǒ xiǎng sòng lǎo péngyou yí ge lǐwù, ránhòu zài qù kàn lìshǐ bówùguǎn.', 'Yes, I want to give my old friend a gift, and then go see the history museum.', '네, 오랜 친구에게 선물을 주고 역사 박물관에도 가려고요.'),
      A('蓝色的礼物很漂亮，你的脸也很开心。', 'Lánsè de lǐwù hěn piàoliang, nǐ de liǎn yě hěn kāixīn.', 'The blue gift is very pretty, and your face looks happy too.', '파란색 선물 예쁘네요, 얼굴도 기뻐 보여요.'),
      B('谢谢，我希望他也喜欢。', 'Xièxie, wǒ xīwàng tā yě xǐhuan.', 'Thank you, I hope he likes it too.', '고마워요, 그도 좋아했으면 좋겠어요.'),
    ],
    q: g('What colour is the gift?', '선물은 무슨 색인가요?'),
    speaks: [
      speak(['天空是', '蓝的。'], 'Tiānkōng shì lán de.', 'The sky is blue.', '하늘이 파래요.'),
      speak(['这是一个很好的', '礼物。'], 'Zhè shì yí ge hěn hǎo de lǐwù.', 'This is a very nice gift.', '이건 아주 좋은 선물이에요.'),
    ],
    notes: [{
      h: g('Gifts and leaving', '선물과 떠나기'),
      items: [
        N('老 + 朋友', 'old friend (long-known)', '오랜 친구'),
        N('离开 + place', 'leave a place', '~을 떠나다'),
        N('送 + 礼物', 'give a gift', '선물을 주다'),
      ],
    }],
  },
];
