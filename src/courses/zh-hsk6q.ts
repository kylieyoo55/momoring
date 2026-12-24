// HSK 6 exam prep, part Q: lessons 161–170 (HSK 3.0 Level 6, words 4561–4620 in list order).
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
export const HSK6Q: Lesson[] = [
  /* 161 */ { week: 161, title: g('Strong, farmland, warm, heating, idol, eliminate', '짙은, 농토, 따뜻한, 난방, 우상, 배제하다'), chapterTitle: '浓厚',
    words: [W('浓厚', 'nónghòu', 'thick; strong (interest, atmosphere)', '짙은, 깊은', pos.adj), W('农田', 'nóngtián', 'farmland', '농토'), W('暖', 'nuǎn', 'warm; to warm', '따뜻하다', pos.adj), W('暖气', 'nuǎnqì', 'central heating', '난방'), W('偶像', 'ǒuxiàng', 'idol', '우상, 아이돌'), W('排除', 'páichú', 'to eliminate', '배제하다', pos.verb)],
    listen: [P('他对历史有浓厚的兴趣。', 'Tā duì lìshǐ yǒu nónghòu de xìngqù.', 'He has a strong interest in history.', '그는 역사에 깊은 관심이 있어요.'), P('房间里的暖气很足。', 'Fángjiān lǐ de nuǎnqì hěn zú.', 'The heating in the room is strong.', '방 안의 난방이 충분해요.')],
    builds: [build('We must eliminate this possibility.', '우리는 이 가능성을 배제해야 해요.', ['我们', '要', '排除', '这种', '可能', '。'], ['偶像', '农田'])],
    fill: fill(['他是很多年轻人的', null, '。'], ['偶像'], ['暖气', '浓厚']),
    bubble: P('春天来了，天气变暖了。', 'Chūntiān lái le, tiānqì biàn nuǎn le.', 'Spring has come and the weather got warm.', '봄이 와서 날씨가 따뜻해졌어요.'),
    dialogue: [A('你家乡是什么样的？', 'Nǐ jiāxiāng shì shénme yàng de?', 'What is your hometown like?', '고향은 어떤 곳이에요?'), B('到处都是农田，过年的气氛很浓厚。冬天家里有暖气，一点也不冷。', 'Dàochù dōu shì nóngtián, guònián de qìfēn hěn nónghòu. Dōngtiān jiā lǐ yǒu nuǎnqì, yìdiǎn yě bù lěng.', 'There is farmland everywhere, and the New Year atmosphere is strong. In winter we have heating at home, so it is not cold at all.', '어디나 농토예요. 설 분위기가 아주 짙어요. 겨울엔 집에 난방이 있어서 하나도 안 추워요.')],
    q: g('Why is B’s home not cold in winter?', 'B의 집은 왜 겨울에 춥지 않나요?'),
    speaks: [speak(['请把暖气打开。'], 'Qǐng bǎ nuǎnqì dǎkāi.', 'Please turn on the heating.', '난방을 켜 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('浓厚', 'thick; strong (interest, atmosphere)', '짙은, 깊은'), N('农田', 'farmland', '농토'), N('暖', 'warm; to warm', '따뜻하다'), N('暖气', 'central heating', '난방'), N('偶像', 'idol', '우상, 아이돌'), N('排除', 'to eliminate', '배제하다')] }] },

  /* 162 */ { week: 162, title: g('Emit, rehearse, rank, plate, look forward to, huge', '배출하다, 리허설하다, 순위, 접시, 고대하다, 방대한'), chapterTitle: '排放',
    words: [W('排放', 'páifàng', 'to emit; to discharge', '배출하다', pos.verb), W('排练', 'páiliàn', 'to rehearse', '리허설하다', pos.verb), W('排名', 'páimíng', 'to rank', '순위를 매기다', pos.verb), W('盘', 'pán', 'measure word for dishes, games of chess', '접시, 판(양사)', pos.mw), W('盼望', 'pànwàng', 'to look forward to', '고대하다', pos.verb), W('庞大', 'pángdà', 'huge; enormous', '방대한', pos.adj)],
    listen: [P('工厂不能随便排放废水。', 'Gōngchǎng bù néng suíbiàn páifàng fèishuǐ.', 'Factories cannot discharge waste water freely.', '공장은 폐수를 함부로 배출하면 안 돼요.'), P('我们下午要排练节目。', 'Wǒmen xiàwǔ yào páiliàn jiémù.', 'We are rehearsing the show this afternoon.', '우리는 오후에 공연을 리허설해요.')],
    builds: [build('Our school ranks first.', '우리 학교가 1위예요.', ['我们', '学校', '排名', '第一', '。'], ['盼望', '庞大'])],
    fill: fill(['孩子们一直', null, '着放假。'], ['盼望'], ['排练', '排放']),
    bubble: P('这是一个庞大的计划。', 'Zhè shì yí ge pángdà de jìhuà.', 'This is a huge plan.', '이건 방대한 계획이에요.'),
    dialogue: [A('晚饭准备好了吗？', 'Wǎnfàn zhǔnbèi hǎo le ma?', 'Is dinner ready?', '저녁 준비됐어요?'), B('做了三盘菜。吃完饭我还要去排练，大家都盼望着演出，听说观众人数很庞大。', 'Zuò le sān pán cài. Chī wán fàn wǒ hái yào qù páiliàn, dàjiā dōu pànwàng zhe yǎnchū, tīngshuō guānzhòng rénshù hěn pángdà.', 'I made three plates of food. After dinner I have to go rehearse. Everyone is looking forward to the show, and I hear the audience will be huge.', '요리를 세 접시 만들었어요. 저녁 먹고 리허설하러 가야 해요. 다들 공연을 고대하고 있어요. 관객이 아주 많대요.')],
    q: g('What will B do after dinner?', 'B는 저녁을 먹고 무엇을 하나요?'),
    speaks: [speak(['我们来下一盘棋吧。'], 'Wǒmen lái xià yì pán qí ba.', 'Let’s play a game of chess.', '바둑 한 판 둬요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('排放', 'to emit; to discharge', '배출하다'), N('排练', 'to rehearse', '리허설하다'), N('排名', 'to rank', '순위를 매기다'), N('盘', 'measure word for dishes, games of chess', '접시, 판(양사)'), N('盼望', 'to look forward to', '고대하다'), N('庞大', 'huge; enormous', '방대한')] }] },

  /* 163 */ { week: 163, title: g('Throw, soak, compensate, accompany, cultivate, equip', '던지다, 담그다, 배상하다, 동행하다, 기르다, 갖추다'), chapterTitle: '抛',
    words: [W('抛', 'pāo', 'to throw; to toss', '던지다', pos.verb), W('泡', 'pào', 'bubble; to soak', '거품, 담그다', pos.verb), W('赔偿', 'péicháng', 'to compensate', '배상하다', pos.verb), W('陪同', 'péitóng', 'to accompany', '동행하다', pos.verb), W('培育', 'péiyù', 'to cultivate; to nurture', '기르다', pos.verb), W('配备', 'pèibèi', 'to equip', '갖추다', pos.verb)],
    listen: [P('他把球抛给我。', 'Tā bǎ qiú pāo gěi wǒ.', 'He tossed the ball to me.', '그가 공을 저에게 던졌어요.'), P('我泡了一杯茶。', 'Wǒ pào le yì bēi chá.', 'I made a cup of tea.', '차를 한 잔 우렸어요.')],
    builds: [build('The company must compensate the customer.', '회사는 고객에게 배상해야 해요.', ['公司', '必须', '赔偿', '顾客', '。'], ['抛', '培育'])],
    fill: fill(['每个教室都', null, '了电脑。'], ['配备'], ['陪同', '泡']),
    bubble: P('老师培育了很多学生。', 'Lǎoshī péiyù le hěn duō xuésheng.', 'The teacher has nurtured many students.', '선생님은 많은 학생을 길러 냈어요.'),
    dialogue: [A('明天谁陪同客人参观？', 'Míngtiān shéi péitóng kèrén cānguān?', 'Who will accompany the guests on the tour tomorrow?', '내일 누가 손님을 모시고 견학해요?'), B('我陪同他们。工厂配备了新机器，那里还培育新品种的花。', 'Wǒ péitóng tāmen. Gōngchǎng pèibèi le xīn jīqì, nàlǐ hái péiyù xīn pǐnzhǒng de huā.', 'I will. The factory has new machines, and they also grow new kinds of flowers there.', '제가 같이 가요. 공장에 새 기계가 갖춰져 있고, 새 품종의 꽃도 길러요.')],
    q: g('What does the factory have?', '공장에는 무엇이 갖춰져 있나요?'),
    speaks: [speak(['我想泡个热水澡。'], 'Wǒ xiǎng pào ge rè shuǐ zǎo.', 'I want to soak in a hot bath.', '따뜻한 물에 몸을 담그고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('抛', 'to throw; to toss', '던지다'), N('泡', 'bubble; to soak', '거품, 담그다'), N('赔偿', 'to compensate', '배상하다'), N('陪同', 'to accompany', '동행하다'), N('培育', 'to cultivate; to nurture', '기르다'), N('配备', 'to equip', '갖추다')] }] },

  /* 164 */ { week: 164, title: g('Admire, match up, spray, hold, collide, drape', '감탄하다, 세트를 이루다, 뿜다, 받쳐 들다, 충돌하다, 걸치다'), chapterTitle: '佩服',
    words: [W('佩服', 'pèifú', 'to admire', '감탄하다', pos.verb), W('配套', 'pèitào', 'to form a complete set', '세트를 이루다', pos.verb), W('喷', 'pēn', 'to spray', '뿜다', pos.verb), W('捧', 'pěng', 'to hold with both hands', '두 손으로 받쳐 들다', pos.verb), W('碰撞', 'pèngzhuàng', 'to collide', '충돌하다', pos.verb), W('披', 'pī', 'to drape over the shoulders', '걸치다', pos.verb)],
    listen: [P('我很佩服他的勇气。', 'Wǒ hěn pèifú tā de yǒngqì.', 'I really admire his courage.', '저는 그의 용기에 정말 감탄해요.'), P('两辆车碰撞了。', 'Liǎng liàng chē pèngzhuàng le.', 'Two cars collided.', '차 두 대가 충돌했어요.')],
    builds: [build('She draped a coat over her shoulders.', '그녀는 외투를 어깨에 걸쳤어요.', ['她', '披', '了', '一件', '外套', '。'], ['喷', '佩服'])],
    fill: fill(['这些家具是', null, '的。'], ['配套'], ['碰撞', '捧']),
    bubble: P('她捧着一束花。', 'Tā pěng zhe yí shù huā.', 'She is holding a bunch of flowers in both hands.', '그녀는 꽃다발을 두 손으로 들고 있어요.'),
    dialogue: [A('外面怎么这么吵？', 'Wàimiàn zěnme zhème chǎo?', 'Why is it so noisy outside?', '밖이 왜 이렇게 시끄러워요?'), B('两辆车碰撞了，水管也坏了，一直在喷水。我佩服那位警察，处理得很快。', 'Liǎng liàng chē pèngzhuàng le, shuǐguǎn yě huài le, yìzhí zài pēn shuǐ. Wǒ pèifú nà wèi jǐngchá, chǔlǐ de hěn kuài.', 'Two cars collided and a water pipe broke and keeps spraying water. I admire that police officer; he handled it quickly.', '차 두 대가 부딪쳤고 수도관도 터져서 물이 계속 뿜어져 나와요. 그 경찰관이 정말 대단해요. 빨리 처리했어요.')],
    q: g('Who does B admire?', 'B는 누구에게 감탄하나요?'),
    speaks: [speak(['我真佩服你。'], 'Wǒ zhēn pèifú nǐ.', 'I really admire you.', '정말 대단해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('佩服', 'to admire', '감탄하다'), N('配套', 'to form a complete set', '세트를 이루다'), N('喷', 'to spray', '뿜다'), N('捧', 'to hold with both hands', '두 손으로 받쳐 들다'), N('碰撞', 'to collide', '충돌하다'), N('披', 'to drape over the shoulders', '걸치다')] }] },

  /* 165 */ { week: 165, title: g('Skin, fatigue, a moment, one-sided, swindler, float', '가죽, 피로한, 잠깐, 일방적인, 사기꾼, 나부끼다'), chapterTitle: '皮',
    words: [W('皮', 'pí', 'skin; leather', '가죽, 껍질'), W('疲劳', 'píláo', 'tired; fatigued', '피로한', pos.adj), W('片刻', 'piànkè', 'a moment', '잠깐'), W('片面', 'piànmiàn', 'one-sided', '일방적인', pos.adj), W('骗子', 'piànzi', 'swindler; liar', '사기꾼'), W('飘', 'piāo', 'to float in the air; to flutter', '나부끼다', pos.verb)],
    listen: [P('这个包是真皮的。', 'Zhège bāo shì zhēn pí de.', 'This bag is real leather.', '이 가방은 진짜 가죽이에요.'), P('雪花在空中飘。', 'Xuěhuā zài kōngzhōng piāo.', 'Snowflakes are floating in the air.', '눈송이가 공중에 흩날려요.')],
    builds: [build('Please wait a moment.', '잠깐 기다려 주세요.', ['请', '稍等', '片刻', '。'], ['疲劳', '骗子'])],
    fill: fill(['你的看法太', null, '了。'], ['片面'], ['片刻', '飘']),
    bubble: P('工作一整天，我很疲劳。', 'Gōngzuò yì zhěng tiān, wǒ hěn píláo.', 'I worked all day and I am exhausted.', '하루 종일 일해서 너무 피곤해요.'),
    dialogue: [A('你怎么看起来这么疲劳？', 'Nǐ zěnme kànqǐlái zhème píláo?', 'Why do you look so tired?', '왜 이렇게 피곤해 보여요?'), B('昨天差点被骗子骗了，一晚上没睡好。我只想休息片刻。', 'Zuótiān chàdiǎn bèi piànzi piàn le, yì wǎnshang méi shuì hǎo. Wǒ zhǐ xiǎng xiūxi piànkè.', 'Yesterday I almost got scammed, and I did not sleep well all night. I just want to rest for a moment.', '어제 사기꾼한테 속을 뻔해서 밤새 잠을 못 잤어요. 잠깐만 쉬고 싶어요.')],
    q: g('What almost happened to B yesterday?', 'B는 어제 무슨 일을 당할 뻔했나요?'),
    speaks: [speak(['小心骗子。'], 'Xiǎoxīn piànzi.', 'Watch out for scammers.', '사기꾼을 조심하세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('皮', 'skin; leather', '가죽, 껍질'), N('疲劳', 'tired; fatigued', '피로한'), N('片刻', 'a moment', '잠깐'), N('片面', 'one-sided', '일방적인'), N('骗子', 'swindler; liar', '사기꾼'), N('飘', 'to float in the air; to flutter', '나부끼다')] }] },

  /* 166 */ { week: 166, title: g('Drift, channel, frequent, poor, frequency, taste', '떠다니다, 채널, 빈번한, 빈곤한, 빈도, 맛보다'), chapterTitle: '漂',
    words: [W('漂', 'piāo', 'to float; to drift', '떠다니다', pos.verb), W('频道', 'píndào', 'channel', '채널'), W('频繁', 'pínfán', 'frequent', '빈번한', pos.adj), W('贫困', 'pínkùn', 'poor; impoverished', '빈곤한', pos.adj), W('频率', 'pínlǜ', 'frequency', '빈도'), W('品尝', 'pǐncháng', 'to taste; to sample', '맛보다', pos.verb)],
    listen: [P('树叶在水上漂。', 'Shùyè zài shuǐ shàng piāo.', 'Leaves are drifting on the water.', '나뭇잎이 물 위에 떠다녀요.'), P('请换一个频道。', 'Qǐng huàn yí ge píndào.', 'Please change the channel.', '채널 좀 바꿔 주세요.')],
    builds: [build('Please taste this dish.', '이 요리를 맛보세요.', ['请', '品尝', '这道', '菜', '。'], ['频率', '漂'])],
    fill: fill(['他最近出差很', null, '。'], ['频繁'], ['贫困', '频道']),
    bubble: P('这个地区以前很贫困。', 'Zhège dìqū yǐqián hěn pínkùn.', 'This area used to be very poor.', '이 지역은 예전에 아주 가난했어요.'),
    dialogue: [A('你在看哪个频道？', 'Nǐ zài kàn nǎ ge píndào?', 'Which channel are you watching?', '어느 채널 보고 있어요?'), B('美食频道。主持人去贫困山区品尝当地的菜，节目更新的频率很高。', 'Měishí píndào. Zhǔchírén qù pínkùn shānqū pǐncháng dāngdì de cài, jiémù gēngxīn de pínlǜ hěn gāo.', 'The food channel. The host goes to poor mountain areas to taste local dishes, and the show updates frequently.', '음식 채널이요. 진행자가 가난한 산간 지역에 가서 그곳 음식을 맛봐요. 방송이 자주 업데이트돼요.')],
    q: g('What does the host do on the show?', '진행자는 방송에서 무엇을 하나요?'),
    speaks: [speak(['欢迎大家来品尝。'], 'Huānyíng dàjiā lái pǐncháng.', 'Everyone is welcome to come and taste.', '모두 와서 맛보세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('漂', 'to float; to drift', '떠다니다'), N('频道', 'channel', '채널'), N('频繁', 'frequent', '빈번한'), N('贫困', 'poor; impoverished', '빈곤한'), N('频率', 'frequency', '빈도'), N('品尝', 'to taste; to sample', '맛보다')] }] },

  /* 167 */ { week: 167, title: g('Equal, ordinary, square, square meter, evaluate, comment', '평등한, 평범한, 제곱, 제곱미터, 평가하다, 논평하다'), chapterTitle: '平等',
    words: [W('平等', 'píngděng', 'equal', '평등한', pos.adj), W('平凡', 'píngfán', 'ordinary', '평범한', pos.adj), W('平方', 'píngfāng', 'square; square meter', '제곱, 평방'), W('平方米', 'píngfāngmǐ', 'square meter', '제곱미터', pos.mw), W('评估', 'pínggū', 'to evaluate', '평가하다', pos.verb), W('评论', 'pínglùn', 'to comment on; comment', '논평하다', pos.verb)],
    listen: [P('人人都是平等的。', 'Rénrén dōu shì píngděng de.', 'Everyone is equal.', '모든 사람은 평등해요.'), P('这套房子有九十平方米。', 'Zhè tào fángzi yǒu jiǔshí píngfāngmǐ.', 'This apartment is ninety square meters.', '이 집은 90제곱미터예요.')],
    builds: [build('Experts will evaluate this project.', '전문가들이 이 프로젝트를 평가할 거예요.', ['专家', '会', '评估', '这个', '项目', '。'], ['平凡', '评论'])],
    fill: fill(['他过着', null, '的生活。'], ['平凡'], ['平等', '平方']),
    bubble: P('网上有很多评论。', 'Wǎng shàng yǒu hěn duō pínglùn.', 'There are many comments online.', '인터넷에 댓글이 많아요.'),
    dialogue: [A('你的新房子多大？', 'Nǐ de xīn fángzi duō dà?', 'How big is your new home?', '새 집은 얼마나 커요?'), B('一百平方米左右。买之前我们请人评估过价格，网上的评论也不错。', 'Yìbǎi píngfāngmǐ zuǒyòu. Mǎi zhīqián wǒmen qǐng rén pínggū guo jiàgé, wǎng shàng de pínglùn yě búcuò.', 'About a hundred square meters. Before buying, we had the price evaluated, and the online comments were good too.', '100제곱미터쯤이요. 사기 전에 가격을 평가받았고, 인터넷 후기도 괜찮았어요.')],
    q: g('What did B do before buying?', 'B는 사기 전에 무엇을 했나요?'),
    speaks: [speak(['我们应该平等对待每个人。'], 'Wǒmen yīnggāi píngděng duìdài měi ge rén.', 'We should treat everyone equally.', '모든 사람을 평등하게 대해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('平等', 'equal', '평등한'), N('平凡', 'ordinary', '평범한'), N('平方', 'square; square meter', '제곱, 평방'), N('平方米', 'square meter', '제곱미터'), N('评估', 'to evaluate', '평가하다'), N('评论', 'to comment on; comment', '논평하다')] }] },

  /* 168 */ { week: 168, title: g('Select by vote, slope, splash, go bankrupt, urgent, pounce', '선정하다, 비탈, 끼얹다, 파산하다, 절박한, 덮치다'), chapterTitle: '评选',
    words: [W('评选', 'píngxuǎn', 'to select by vote', '선정하다', pos.verb), W('坡', 'pō', 'slope', '비탈'), W('泼', 'pō', 'to splash; to spill', '끼얹다', pos.verb), W('破产', 'pòchǎn', 'to go bankrupt', '파산하다', pos.verb), W('迫切', 'pòqiè', 'urgent; pressing', '절박한', pos.adj), W('扑', 'pū', 'to pounce on; to throw oneself at', '덮치다, 달려들다', pos.verb)],
    listen: [P('他被评选为优秀员工。', 'Tā bèi píngxuǎn wéi yōuxiù yuángōng.', 'He was voted outstanding employee.', '그는 우수 직원으로 선정됐어요.'), P('这条路有个大坡。', 'Zhè tiáo lù yǒu ge dà pō.', 'This road has a steep slope.', '이 길에는 큰 비탈이 있어요.')],
    builds: [build('The company went bankrupt last year.', '그 회사는 작년에 파산했어요.', ['那家', '公司', '去年', '破产', '了', '。'], ['泼', '迫切'])],
    fill: fill(['我们', null, '需要你的帮助。'], ['迫切'], ['评选', '坡']),
    bubble: P('小狗扑到我身上。', 'Xiǎo gǒu pū dào wǒ shēn shang.', 'The puppy jumped onto me.', '강아지가 저한테 달려들었어요.'),
    dialogue: [A('你的衣服怎么湿了？', 'Nǐ de yīfu zěnme shī le?', 'Why are your clothes wet?', '옷이 왜 젖었어요?'), B('下坡的时候，有人不小心把水泼到我身上了。我迫切想回家换衣服。', 'Xià pō de shíhou, yǒu rén bù xiǎoxīn bǎ shuǐ pō dào wǒ shēn shang le. Wǒ pòqiè xiǎng huí jiā huàn yīfu.', 'Going down the slope, someone accidentally splashed water on me. I urgently want to go home and change.', '비탈을 내려갈 때 누가 실수로 물을 끼얹었어요. 빨리 집에 가서 옷을 갈아입고 싶어요.')],
    q: g('What happened to B’s clothes?', 'B의 옷은 어떻게 됐나요?'),
    speaks: [speak(['别把水泼在地上。'], 'Bié bǎ shuǐ pō zài dì shang.', 'Do not splash water on the floor.', '바닥에 물을 붓지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('评选', 'to select by vote', '선정하다'), N('坡', 'slope', '비탈'), N('泼', 'to splash; to spill', '끼얹다'), N('破产', 'to go bankrupt', '파산하다'), N('迫切', 'urgent; pressing', '절박한'), N('扑', 'to pounce on; to throw oneself at', '덮치다, 달려들다')] }] },

  /* 169 */ { week: 169, title: g('Spread, extinguish, plain, deceive, expectation, deadline', '깔다, 진화하다, 소박한, 속이다, 기대하다, 기한'), chapterTitle: '铺',
    words: [W('铺', 'pū', 'to spread; to lay out', '깔다', pos.verb), W('扑灭', 'pūmiè', 'to put out; to extinguish', '진화하다', pos.verb), W('朴素', 'pǔsù', 'plain and simple', '소박한', pos.adj), W('欺骗', 'qīpiàn', 'to deceive', '속이다', pos.verb), W('期望', 'qīwàng', 'to have expectations', '기대하다', pos.verb), W('期限', 'qīxiàn', 'deadline; time limit', '기한')],
    listen: [P('她把桌布铺在桌子上。', 'Tā bǎ zhuōbù pū zài zhuōzi shang.', 'She spread the tablecloth on the table.', '그녀는 식탁보를 탁자에 깔았어요.'), P('消防员扑灭了大火。', 'Xiāofángyuán pūmiè le dà huǒ.', 'The firefighters put out the big fire.', '소방관들이 큰불을 진화했어요.')],
    builds: [build('Do not deceive your friends.', '친구를 속이지 마세요.', ['不要', '欺骗', '你的', '朋友', '。'], ['期限', '铺'])],
    fill: fill(['这个任务的', null, '是下周五。'], ['期限'], ['期望', '朴素']),
    bubble: P('她穿得很朴素。', 'Tā chuān de hěn pǔsù.', 'She dresses very simply.', '그녀는 옷을 아주 소박하게 입어요.'),
    dialogue: [A('父母对你有什么期望？', 'Fùmǔ duì nǐ yǒu shénme qīwàng?', 'What do your parents expect of you?', '부모님은 당신에게 무엇을 기대하세요?'), B('他们希望我做个诚实的人，不欺骗别人，生活朴素一点。', 'Tāmen xīwàng wǒ zuò ge chéngshí de rén, bù qīpiàn biérén, shēnghuó pǔsù yìdiǎn.', 'They hope I will be an honest person who does not deceive others and lives simply.', '정직한 사람이 되어서 남을 속이지 않고 소박하게 살기를 바라세요.')],
    q: g('What kind of life do B’s parents hope for?', 'B의 부모님은 어떤 삶을 바라나요?'),
    speaks: [speak(['期限快到了。'], 'Qīxiàn kuài dào le.', 'The deadline is almost here.', '기한이 거의 다 됐어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('铺', 'to spread; to lay out', '깔다'), N('扑灭', 'to put out; to extinguish', '진화하다'), N('朴素', 'plain and simple', '소박한'), N('欺骗', 'to deceive', '속이다'), N('期望', 'to have expectations', '기대하다'), N('期限', 'deadline; time limit', '기한')] }] },

  /* 170 */ { week: 170, title: g('Meanwhile, complete, game piece, at first, starting point, launch', '그 사이, 완비된, 장기 말, 처음에는, 출발점, 시동하다'), chapterTitle: '其间',
    words: [W('其间', 'qíjiān', 'during that time; in between', '그 사이'), W('齐全', 'qíquán', 'complete', '완비된', pos.adj), W('棋子', 'qízǐ', 'game piece; pawn', '장기 말'), W('起初', 'qǐchū', 'at first', '처음에는'), W('起点', 'qǐdiǎn', 'starting point', '출발점'), W('启动', 'qǐdòng', 'to start; to launch', '시동하다, 가동하다', pos.verb)],
    listen: [P('这家店的商品很齐全。', 'Zhè jiā diàn de shāngpǐn hěn qíquán.', 'This shop has everything you need.', '이 가게는 물건이 다 갖춰져 있어요.'), P('起初我不太习惯。', 'Qǐchū wǒ bú tài xíguàn.', 'At first I was not used to it.', '처음에는 잘 적응이 안 됐어요.')],
    builds: [build('The project will launch next month.', '그 프로젝트는 다음 달에 시작해요.', ['项目', '下个月', '启动', '。'], ['棋子', '其间'])],
    fill: fill(['比赛从这里出发，这是', null, '。'], ['起点'], ['起初', '齐全']),
    bubble: P('棋子掉在地上了。', 'Qízǐ diào zài dì shang le.', 'A game piece fell on the floor.', '장기 말이 바닥에 떨어졌어요.'),
    dialogue: [A('你在国外住了三年，感觉怎么样？', 'Nǐ zài guówài zhù le sān nián, gǎnjué zěnmeyàng?', 'You lived abroad for three years. How was it?', '외국에서 3년 살았는데 어땠어요?'), B('起初很难，其间我换了两次工作。现在回国了，这是新的起点。', 'Qǐchū hěn nán, qíjiān wǒ huàn le liǎng cì gōngzuò. Xiànzài huí guó le, zhè shì xīn de qǐdiǎn.', 'It was hard at first, and in that time I changed jobs twice. Now I am back home, and this is a new starting point.', '처음에는 힘들었어요. 그 사이 직장을 두 번 바꿨어요. 이제 돌아왔으니 새로운 출발점이에요.')],
    q: g('How many times did B change jobs?', 'B는 직장을 몇 번 바꿨나요?'),
    speaks: [speak(['请启动电脑。'], 'Qǐng qǐdòng diànnǎo.', 'Please start the computer.', '컴퓨터를 켜 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('其间', 'during that time; in between', '그 사이'), N('齐全', 'complete', '완비된'), N('棋子', 'game piece; pawn', '장기 말'), N('起初', 'at first', '처음에는'), N('起点', 'starting point', '출발점'), N('启动', 'to start; to launch', '시동하다, 가동하다')] }] },
];
