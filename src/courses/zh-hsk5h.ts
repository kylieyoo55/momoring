// HSK 5 exam prep, part H: lessons 81–90 (HSK 3.0 Level 5, words 2481–2540 in list order).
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

export const HSK5H: Lesson[] = [
  /* 81 */ { week: 81, title: g('Cooperate, black, red', '협력하다, 검은, 빨간'), chapterTitle: '合作',
    words: [W('合作', 'hézuò', 'to cooperate', '협력하다', pos.verb), W('黑', 'hēi', 'black', '검은', pos.adj), W('红', 'hóng', 'red', '빨간', pos.adj), W('猴子', 'hóuzi', 'monkey', '원숭이'), W('厚度', 'hòudù', 'thickness', '두께'), W('后果', 'hòuguǒ', 'consequence', '결과, 후과')],
    listen: [P('我们双方要互相合作。', 'Wǒmen shuāngfāng yào hùxiāng hézuò.', 'Both sides should cooperate with each other.', '양측이 서로 협력해야 해요.'), P('这块木板的厚度是三厘米。', 'Zhè kuài mùbǎn de hòudù shì sān límǐ.', 'The thickness of this wooden board is three centimeters.', '이 나무판의 두께는 3센티미터예요.')],
    builds: [build('She wore a red dress.', '그녀는 빨간 옷을 입었어요.', ['她', '穿', '了', '一件', '红', '衣服', '。'], ['黑', '后果'])],
    fill: fill(['不认真工作的', null, '很严重。'], ['后果'], ['厚度', '猴子']),
    bubble: P('动物园里有很多猴子。', 'Dòngwùyuán lǐ yǒu hěn duō hóuzi.', 'There are many monkeys in the zoo.', '동물원에 원숭이가 많아요.'),
    dialogue: [A('这次的项目你们怎么分工？', 'Zhè cì de xiàngmù nǐmen zěnme fēngōng?', 'How are you dividing up the work on this project?', '이번 프로젝트는 어떻게 나눠서 하나요?'), B('我们两个团队合作，我负责设计，他负责测试。', 'Wǒmen liǎng ge tuánduì hézuò, wǒ fùzé shèjì, tā fùzé cèshì.', 'Our two teams are cooperating; I handle design and he handles testing.', '두 팀이 협력하고 있어요. 저는 디자인을, 그는 테스트를 맡아요.')],
    q: g('Who handles testing?', '누가 테스트를 맡나요?'),
    speaks: [speak(['这块布是黑色的。'], 'Zhè kuài bù shì hēisè de.', 'This piece of cloth is black.', '이 천은 검은색이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('合作', 'to cooperate', '협력하다'), N('黑', 'black', '검은'), N('红', 'red', '빨간'), N('猴子', 'monkey', '원숭이'), N('厚度', 'thickness', '두께'), N('后果', 'consequence', '결과, 후과')] }] },

  /* 82 */ { week: 82, title: g('Neglect, breathe, lake', '무시하다, 호흡하다, 호수'), chapterTitle: '忽视',
    words: [W('忽视', 'hūshì', 'to neglect', '무시하다', pos.verb), W('呼吸', 'hūxī', 'to breathe', '호흡하다', pos.verb), W('湖', 'hú', 'lake', '호수'), W('蝴蝶', 'húdié', 'butterfly', '나비'), W('胡同', 'hútòng', 'alley', '골목'), W('互动', 'hùdòng', 'to interact', '상호작용하다', pos.verb)],
    listen: [P('不要忽视身体的信号。', 'Bú yào hūshì shēntǐ de xìnhào.', 'Do not ignore your body’s signals.', '몸의 신호를 무시하지 마세요.'), P('湖边有一只蝴蝶。', 'Hú biān yǒu yì zhī húdié.', 'There is a butterfly by the lake.', '호숫가에 나비 한 마리가 있어요.')],
    builds: [build('The teacher interacts with students in class.', '선생님은 수업 중에 학생들과 상호작용해요.', ['老师', '和', '学生', '在', '课堂上', '互动', '。'], ['胡同', '湖'])],
    fill: fill(['请慢慢', null, '。'], ['呼吸'], ['忽视', '互动']),
    bubble: P('我们住在一条老胡同里。', 'Wǒmen zhù zài yì tiáo lǎo hútòng lǐ.', 'We live in an old alley.', '우리는 오래된 골목에 살아요.'),
    dialogue: [A('你为什么看起来很紧张？', 'Nǐ wèishénme kànqǐlái hěn jǐnzhāng?', 'Why do you look so nervous?', '왜 이렇게 긴장해 보여요?'), B('我要在大家面前做互动表演，所以一直在深呼吸。', 'Wǒ yào zài dàjiā miànqián zuò hùdòng biǎoyǎn, suǒyǐ yìzhí zài shēn hūxī.', 'I have to do an interactive performance in front of everyone, so I keep taking deep breaths.', '모두 앞에서 상호작용 공연을 해야 해서 계속 깊게 숨을 쉬고 있어요.')],
    q: g('Why is B nervous?', 'B는 왜 긴장했나요?'),
    speaks: [speak(['请不要忽视这个问题。'], 'Qǐng bú yào hūshì zhège wèntí.', 'Please do not ignore this problem.', '이 문제를 무시하지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('忽视', 'to neglect', '무시하다'), N('呼吸', 'to breathe', '호흡하다'), N('湖', 'lake', '호수'), N('蝴蝶', 'butterfly', '나비'), N('胡同', 'alley', '골목'), N('互动', 'to interact', '상호작용하다')] }] },

  /* 83 */ { week: 83, title: g('Outdoor, spend, slippery', '야외, 쓰다, 미끄러운'), chapterTitle: '户外',
    words: [W('户外', 'hùwài', 'outdoors', '야외', pos.noun), W('花费', 'huāfèi', 'to spend', '쓰다, 비용이 들다', pos.verb), W('滑', 'huá', 'slippery', '미끄러운', pos.adj), W('划', 'huá', 'to row', '노를 젓다', pos.verb), W('化', 'huà', 'to turn into', '~화하다', pos.verb), W('话费', 'huàfèi', 'call charge', '통화료')],
    listen: [P('我们喜欢户外运动。', 'Wǒmen xǐhuan hùwài yùndòng.', 'We like outdoor sports.', '우리는 야외 운동을 좋아해요.'), P('地上很滑，请小心。', 'Dìshàng hěn huá, qǐng xiǎoxīn.', 'The floor is slippery, please be careful.', '바닥이 미끄러우니 조심하세요.')],
    builds: [build('This trip cost a lot of money.', '이번 여행은 돈이 많이 들었어요.', ['这次', '旅行', '花费', '了', '很多', '钱', '。'], ['划', '话费'])],
    fill: fill(['他每个月的', null, '很高。'], ['话费'], ['化', '户外']),
    bubble: P('划船要注意安全。', 'Huáchuán yào zhùyì ānquán.', 'Be careful when rowing a boat.', '배를 저을 때는 안전에 주의하세요.'),
    dialogue: [A('周末你打算做什么？', 'Zhōumò nǐ dǎsuàn zuò shénme?', 'What are you planning to do on the weekend?', '주말에 뭐 할 계획이에요?'), B('我想去湖上划船，不过路很滑，户外活动要小心。', 'Wǒ xiǎng qù hú shàng huáchuán, búguò lù hěn huá, hùwài huódòng yào xiǎoxīn.', 'I want to go rowing on the lake, but the road is slippery; outdoor activities need care.', '호수에서 보트를 타고 싶은데 길이 미끄러워서, 야외 활동은 조심해야 해요.')],
    q: g('What does B want to do?', 'B는 무엇을 하고 싶나요?'),
    speaks: [speak(['这个计划会花费很多时间。'], 'Zhège jìhuà huì huāfèi hěn duō shíjiān.', 'This plan will take a lot of time.', '이 계획은 시간이 많이 걸릴 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('户外', 'outdoors', '야외'), N('花费', 'to spend', '쓰다, 비용이 들다'), N('滑', 'slippery', '미끄러운'), N('划', 'to row', '노를 젓다'), N('化', 'to turn into', '~화하다'), N('话费', 'call charge', '통화료')] }] },

  /* 84 */ { week: 84, title: g('Scene, topic, chemistry', '화면, 화제, 화학'), chapterTitle: '画面',
    words: [W('画面', 'huàmiàn', 'scene', '화면, 장면'), W('话题', 'huàtí', 'topic', '화제'), W('化学', 'huàxué', 'chemistry', '화학'), W('环节', 'huánjié', 'step; link', '단계, 고리'), W('缓解', 'huǎnjiě', 'to ease', '완화하다', pos.verb), W('缓慢', 'huǎnmàn', 'slow', '느린', pos.adj)],
    listen: [P('这部电影的画面很美。', 'Zhè bù diànyǐng de huàmiàn hěn měi.', 'The scenes in this movie are beautiful.', '이 영화의 화면은 아름다워요.'), P('这个环节很重要。', 'Zhège huánjié hěn zhòngyào.', 'This step is very important.', '이 단계는 아주 중요해요.')],
    builds: [build('The chemistry class is very interesting.', '화학 수업은 아주 재미있어요.', ['化学', '课', '很', '有意思', '。'], ['缓解', '缓慢'])],
    fill: fill(['吃药可以', null, '头痛。'], ['缓解'], ['画面', '环节']),
    bubble: P('今天的话题是环保。', 'Jīntiān de huàtí shì huánbǎo.', 'Today’s topic is environmental protection.', '오늘의 주제는 환경 보호예요.'),
    dialogue: [A('你们刚才在聊什么？', 'Nǐmen gāngcái zài liáo shénme?', 'What were you talking about just now?', '방금 무슨 얘기 했어요?'), B('我们在聊化学实验的话题。老师说这个环节要慢一点，缓慢做更安全。', 'Wǒmen zài liáo huàxué shíyàn de huàtí. Lǎoshī shuō zhège huánjié yào màn yìdiǎn, huǎnmàn zuò gèng ānquán.', 'We were talking about chemistry experiments. The teacher said this step should be slower; doing it slowly is safer.', '화학 실험 얘기를 하고 있었어요. 선생님이 이 단계는 천천히 해야 더 안전하다고 하셨어요.')],
    q: g('What did the teacher say?', '선생님은 무엇이라고 했나요?'),
    speaks: [speak(['这个画面很清楚。'], 'Zhège huàmiàn hěn qīngchu.', 'This picture is very clear.', '이 화면은 아주 선명해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('画面', 'scene', '화면, 장면'), N('话题', 'topic', '화제'), N('化学', 'chemistry', '화학'), N('环节', 'step; link', '단계, 고리'), N('缓解', 'to ease', '완화하다'), N('缓慢', 'slow', '느린')] }] },

  /* 85 */ { week: 85, title: g('Cucumber, gold, ash', '오이, 황금, 재'), chapterTitle: '黄瓜',
    words: [W('黄瓜', 'huángguā', 'cucumber', '오이'), W('黄金', 'huángjīn', 'gold', '황금'), W('灰', 'huī', 'ash; gray', '재, 잿빛'), W('挥', 'huī', 'to wave', '흔들다', pos.verb), W('恢复', 'huīfù', 'to recover', '회복하다', pos.verb), W('灰色', 'huīsè', 'gray', '회색')],
    listen: [P('这是新鲜的黄瓜。', 'Zhè shì xīnxiān de huángguā.', 'These are fresh cucumbers.', '이것은 신선한 오이예요.'), P('他挥手告别。', 'Tā huīshǒu gàobié.', 'He waved goodbye.', '그는 손을 흔들며 작별했어요.')],
    builds: [build('The sky is gray.', '하늘은 잿빛이에요.', ['天空', '是', '灰色', '的', '。'], ['黄金', '恢复'])],
    fill: fill(['他的身体终于', null, '了健康。'], ['恢复'], ['挥', '灰']),
    bubble: P('这块手表是黄金做的。', 'Zhè kuài shǒubiǎo shì huángjīn zuò de.', 'This watch is made of gold.', '이 손목시계는 금으로 만들었어요.'),
    dialogue: [A('你的沙拉里为什么放了这么多黄瓜？', 'Nǐ de shālā lǐ wèishénme fàng le zhème duō huángguā?', 'Why did you put so much cucumber in your salad?', '샐러드에 오이를 왜 이렇게 많이 넣었어요?'), B('我喜欢黄瓜，吃起来很清爽。今天天气灰蒙蒙的，吃完心情能恢复一些。', 'Wǒ xǐhuan huángguā, chī qǐlái hěn qīngshuǎng. Jīntiān tiānqì huī méngméng de, chī wán xīnqíng néng huīfù yìxiē.', 'I like cucumbers; they feel refreshing. The weather is gray today, and after eating, my mood recovers a bit.', '저는 오이를 좋아해요. 먹으면 상쾌하거든요. 오늘은 날씨가 잿빛이라 먹고 나면 기분이 좀 나아져요.')],
    q: g('Why does B like cucumbers?', 'B는 왜 오이를 좋아하나요?'),
    speaks: [speak(['他向我挥手。'], 'Tā xiàng wǒ huīshǒu.', 'He waved at me.', '그가 나에게 손을 흔들었어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('黄瓜', 'cucumber', '오이'), N('黄金', 'gold', '황금'), N('灰', 'ash; gray', '재, 잿빛'), N('挥', 'to wave', '흔들다'), N('恢复', 'to recover', '회복하다'), N('灰色', 'gray', '회색')] }] },

  /* 86 */ { week: 86, title: g('Recycle, exchange rate, wedding', '재활용하다, 환율, 결혼식'), chapterTitle: '回收',
    words: [W('回收', 'huíshōu', 'to recycle', '재활용하다', pos.verb), W('汇率', 'huìlǜ', 'exchange rate', '환율'), W('婚礼', 'hūnlǐ', 'wedding', '결혼식'), W('伙', 'huǒ', 'group', '무리', pos.mw), W('伙伴', 'huǒbàn', 'partner', '동반자'), W('火锅', 'huǒguō', 'hotpot', '훠궈')],
    listen: [P('请把废纸放进回收箱。', 'Qǐng bǎ fèizhǐ fàng jìn huíshōu xiāng.', 'Please put waste paper into the recycling bin.', '폐지는 재활용 상자에 넣어 주세요.'), P('最近美元的汇率上涨了。', 'Zuìjìn Měiyuán de huìlǜ shàngzhǎng le.', 'The dollar exchange rate has risen recently.', '최근 달러 환율이 올랐어요.')],
    builds: [build('Let’s eat hotpot together.', '같이 훠궈 먹어요.', ['我们', '一起', '吃', '火锅', '。'], ['婚礼', '伙伴'])],
    fill: fill(['他们参加了朋友的', null, '。'], ['婚礼'], ['伙伴', '回收']),
    bubble: P('他是我的好伙伴。', 'Tā shì wǒ de hǎo huǒbàn.', 'He is my good partner.', '그는 제 좋은 동반자예요.'),
    dialogue: [A('周末你们去哪儿了？', 'Zhōumò nǐmen qù nǎr le?', 'Where did you go on the weekend?', '주말에 어디 갔어요?'), B('我们一伙人去吃火锅，还去参加了朋友的婚礼。', 'Wǒmen yì huǒ rén qù chī huǒguō, hái qù cānjiā le péngyou de hūnlǐ.', 'A group of us went to eat hotpot, and we also attended a friend’s wedding.', '우리 일행은 훠궈를 먹으러 갔고, 친구 결혼식에도 참석했어요.')],
    q: g('What did B do on the weekend?', 'B는 주말에 무엇을 했나요?'),
    speaks: [speak(['请把瓶子放进回收桶。'], 'Qǐng bǎ píngzi fàng jìn huíshōu tǒng.', 'Please put the bottle into the recycling bin.', '병은 재활용 통에 넣어 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('回收', 'to recycle', '재활용하다'), N('汇率', 'exchange rate', '환율'), N('婚礼', 'wedding', '결혼식'), N('伙', 'group', '무리'), N('伙伴', 'partner', '동반자'), N('火锅', 'hotpot', '훠궈')] }] },

  /* 87 */ { week: 87, title: g('Or, goods, perhaps', '또는, 화물, 어쩌면'), chapterTitle: '或是',
    words: [W('或是', 'huòshì', 'or', '또는', pos.conj), W('货物', 'huòwù', 'goods', '화물'), W('或许', 'huòxǔ', 'perhaps', '어쩌면', pos.adv), W('机构', 'jīgòu', 'organization', '기관'), W('激烈', 'jīliè', 'fierce', '치열한', pos.adj), W('机器', 'jīqì', 'machine', '기계')],
    listen: [P('你想喝茶或是咖啡？', 'Nǐ xiǎng hē chá huòshì kāfēi?', 'Do you want tea or coffee?', '차 드실래요, 아니면 커피 드실래요?'), P('这家机构提供免费培训。', 'Zhè jiā jīgòu tígōng miǎnfèi péixùn.', 'This organization offers free training.', '이 기관은 무료 교육을 제공해요.')],
    builds: [build('The goods have already been shipped.', '화물은 이미 보내졌어요.', ['货物', '已经', '运', '到', '了', '。'], ['或许', '机器'])],
    fill: fill(['比赛的竞争非常', null, '。'], ['激烈'], ['机构', '机器']),
    bubble: P('他或许已经到家了。', 'Tā huòxǔ yǐjīng dào jiā le.', 'He may have already arrived home.', '그는 어쩌면 이미 집에 도착했을 거예요.'),
    dialogue: [A('明天的会议你去还是我去？', 'Míngtiān de huìyì nǐ qù háishi wǒ qù?', 'Will you go to tomorrow’s meeting or shall I?', '내일 회의는 당신이 가요, 아니면 제가 가요?'), B('或许你去比较好。那个机构的谈判很激烈，货物问题还没解决。', 'Huòxǔ nǐ qù bǐjiào hǎo. Nà ge jīgòu de tánpàn hěn jīliè, huòwù wèntí hái méi jiějué.', 'Perhaps you should go. The negotiations with that organization are fierce, and the goods issue is still unresolved.', '아마 당신이 가는 게 좋을 것 같아요. 그 기관과의 협상이 치열하고, 화물 문제는 아직 해결되지 않았어요.')],
    q: g('Why does B suggest A go?', 'B는 왜 A가 가라고 하나요?'),
    speaks: [speak(['这台机器可以处理货物。'], 'Zhè tái jīqì kěyǐ chǔlǐ huòwù.', 'This machine can handle goods.', '이 기계는 화물을 처리할 수 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('或是', 'or', '또는'), N('货物', 'goods', '화물'), N('或许', 'perhaps', '어쩌면'), N('机构', 'organization', '기관'), N('激烈', 'fierce', '치열한'), N('机器', 'machine', '기계')] }] },

  /* 88 */ { week: 88, title: g('Robot, muscle, level', '로봇, 근육, 단계'), chapterTitle: '机器人',
    words: [W('机器人', 'jīqìrén', 'robot', '로봇'), W('肌肉', 'jīròu', 'muscle', '근육'), W('及', 'jí', 'and', '및', pos.conj), W('级', 'jí', 'level', '단계, 등급', pos.mw), W('集', 'jí', 'episode', '편, 집', pos.mw), W('疾病', 'jíbìng', 'disease', '질병')],
    listen: [P('这个机器人会跳舞。', 'Zhège jīqìrén huì tiàowǔ.', 'This robot can dance.', '이 로봇은 춤을 출 수 있어요.'), P('多运动可以增加肌肉。', 'Duō yùndòng kěyǐ zēngjiā jīròu.', 'Exercising more can build muscle.', '운동을 많이 하면 근육이 늘어요.')],
    builds: [build('His muscles are very strong.', '그의 근육은 아주 튼튼해요.', ['他', '的', '肌肉', '很', '发达', '。'], ['机器人', '及'])],
    fill: fill(['这个电视剧共有二十', null, '。'], ['集'], ['级', '疾病']),
    bubble: P('他得了一种很少见的疾病。', 'Tā dé le yì zhǒng hěn shǎo jiàn de jíbìng.', 'He has a very rare disease.', '그는 매우 드문 질병에 걸렸어요.'),
    dialogue: [A('你学的汉语到几级了？', 'Nǐ xué de Hànyǔ dào jǐ jí le?', 'What HSK level have you reached in Chinese?', '중국어는 몇 급까지 했어요?'), B('我已经到五级了。我还在看一部电视剧，已经看了三集。', 'Wǒ yǐjīng dào wǔ jí le. Wǒ hái zài kàn yí bù diànshìjù, yǐjīng kàn le sān jí.', 'I’ve reached level five. I’m still watching a TV series and have seen three episodes.', '저는 5급까지 왔어요. 아직 드라마를 보고 있는데 3편 봤어요.')],
    q: g('How many episodes has B watched?', 'B는 몇 편을 봤나요?'),
    speaks: [speak(['请把这一级台阶擦干净。'], 'Qǐng bǎ zhè yì jí táijiē cā gānjìng.', 'Please clean this step.', '이 계단 한 단을 깨끗이 닦아 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('机器人', 'robot', '로봇'), N('肌肉', 'muscle', '근육'), N('及', 'and', '및'), N('级', 'level', '단계, 등급'), N('集', 'episode', '편, 집'), N('疾病', 'disease', '질병')] }] },

  /* 89 */ { week: 89, title: g('Pass, gather, soon', '합격하다, 모이다, 곧'), chapterTitle: '及格',
    words: [W('及格', 'jígé', 'to pass', '합격하다', pos.verb), W('集合', 'jíhé', 'to gather', '모이다', pos.verb), W('即将', 'jíjiāng', 'soon', '곧', pos.adv), W('急忙', 'jímáng', 'hastily', '급히', pos.adv), W('极其', 'jíqí', 'extremely', '몹시', pos.adv), W('集体', 'jítǐ', 'group', '단체')],
    listen: [P('这次考试我及格了。', 'Zhè cì kǎoshì wǒ jígé le.', 'I passed this exam.', '이번 시험에 합격했어요.'), P('列车即将到站。', 'Lièchē jíjiāng dào zhàn.', 'The train will arrive at the station soon.', '열차가 곧 역에 도착합니다.')],
    builds: [build('Please gather at the door.', '문 앞에 모여 주세요.', ['请', '大家', '在', '门口', '集合', '。'], ['集体', '急忙'])],
    fill: fill(['他', null, '地跑去接孩子。'], ['急忙'], ['极其', '即将']),
    bubble: P('这是一次很好的集体活动。', 'Zhè shì yí cì hěn hǎo de jítǐ huódòng.', 'This was a great group activity.', '이번 단체 활동은 아주 좋았어요.'),
    dialogue: [A('你的考试怎么样？', 'Nǐ de kǎoshì zěnmeyàng?', 'How was your exam?', '시험은 어땠어요?'), B('我极其紧张，不过终于及格了。下周我们集体去旅游，即将出发。', 'Wǒ jíqí jǐnzhāng, búguò zhōngyú jígé le. Xià zhōu wǒmen jítǐ qù lǚyóu, jíjiāng chūfā.', 'I was extremely nervous, but I finally passed. Next week our group is going on a trip, and we are about to set off.', '몹시 긴장했는데 결국 합격했어요. 다음 주에 단체로 여행을 가는데 곧 출발해요.')],
    q: g('What will B do next week?', 'B는 다음 주에 무엇을 하나요?'),
    speaks: [speak(['请大家准时集合。'], 'Qǐng dàjiā zhǔnshí jíhé.', 'Please gather on time.', '모두 제시간에 모여 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('及格', 'to pass', '합격하다'), N('集合', 'to gather', '모이다'), N('即将', 'soon', '곧'), N('急忙', 'hastily', '급히'), N('极其', 'extremely', '몹시'), N('集体', 'group', '단체')] }] },

  /* 90 */ { week: 90, title: g('Urgently need, concentrate, quarter', '시급히 필요하다, 집중하다, 분기'), chapterTitle: '急需',
    words: [W('急需', 'jíxū', 'to urgently need', '시급히 필요하다', pos.verb), W('急诊', 'jízhěn', 'emergency care', '응급 진료'), W('集中', 'jízhōng', 'to concentrate', '집중하다', pos.verb), W('挤', 'jǐ', 'to squeeze', '붐비다', pos.verb), W('系', 'jì', 'to tie', '매다', pos.verb), W('季度', 'jìdù', 'quarter', '분기')],
    listen: [P('我们急需更多的资金。', 'Wǒmen jíxū gèng duō de zījīn.', 'We urgently need more funding.', '우리는 자금이 많이 시급히 필요해요.'), P('请系好安全带。', 'Qǐng jì hǎo ānquándài.', 'Please fasten your seat belt.', '안전벨트를 매 주세요.')],
    builds: [build('He works in the emergency room.', '그는 응급실에서 일해요.', ['他', '在', '急诊室', '工作', '。'], ['集中', '挤'])],
    fill: fill(['请', null, '注意力，不要分心。'], ['集中'], ['挤', '季度']),
    bubble: P('地铁里太挤了。', 'Dìtiě lǐ tài jǐ le.', 'The subway is too crowded.', '지하철이 너무 붐벼요.'),
    dialogue: [A('你的第四季度报告写好了吗？', 'Nǐ de dì sì jìdù bàogào xiě hǎo le ma?', 'Have you finished your fourth-quarter report?', '4분기 보고서 다 썼어요?'), B('还没有。这个季度的数据我还需要再核对，老板急需结果。', 'Hái méiyǒu. Zhège jìdù de shùjù wǒ hái xūyào zài héduì, lǎobǎn jíxū jiéguǒ.', 'Not yet. I still need to double-check this quarter’s data, and the boss urgently needs the results.', '아직이요. 이번 분기 데이터를 다시 확인해야 해요. 사장님이 결과를 시급히 원하세요.')],
    q: g('Why has B not finished?', 'B는 왜 아직 끝내지 못했나요?'),
    speaks: [speak(['请不要在这里挤。'], 'Qǐng bú yào zài zhèlǐ jǐ.', 'Please do not crowd here.', '여기서 밀치지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('急需', 'to urgently need', '시급히 필요하다'), N('急诊', 'emergency care', '응급 진료'), N('集中', 'to concentrate', '집중하다'), N('挤', 'to squeeze', '붐비다'), N('系', 'to tie', '매다'), N('季度', 'quarter', '분기')] }] },
];
