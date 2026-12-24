// HSK 6 exam prep, part K: lessons 101–110 (HSK 3.0 Level 6, words 4201–4260 in list order).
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

export const HSK6K: Lesson[] = [
  /* 101 */ { week: 101, title: g('Currency, truck, defeat, base, motor vehicle, hungry', '화폐, 화물차, 물리치다, 기지, 차량, 배고픈'), chapterTitle: '货币',
    words: [W('货币', 'huòbì', 'currency; money', '화폐'), W('货车', 'huòchē', 'truck; van', '화물차'), W('击败', 'jībài', 'to defeat; to beat', '물리치다', pos.verb), W('基地', 'jīdì', 'base of operations', '기지'), W('机动车', 'jīdòngchē', 'motor vehicle', '차량'), W('饥饿', 'jī’è', 'hungry; starving', '배고픈', pos.adj)],
    listen: [P('这种货币在国外也能用。', 'Zhè zhǒng huòbì zài guówài yě néng yòng.', 'This currency can also be used abroad.', '이 화폐는 해외에서도 쓸 수 있어요.'), P('他们的基地在南方。', 'Tāmen de jīdì zài nánfāng.', 'Their base is in the south.', '그들의 기지는 남쪽에 있어요.')],
    builds: [build('The truck is carrying goods.', '화물차가 물건을 싣고 있어요.', ['货车', '正在', '运货', '。'], ['饥饿', '基地'])],
    fill: fill(['这辆', null, '很大。'], ['货车'], ['机动车', '饥饿']),
    bubble: P('我太饥饿了。', 'Wǒ tài jī’è le.', 'I am so hungry.', '너무 배고파요.'),
    dialogue: [A('你们为什么要去那个基地？', 'Nǐmen wèishénme yào qù nàge jīdì?', 'Why are you going to that base?', '왜 그 기지에 가요?'), B('我们要运一批货币和物资过去。路上不能开机动车，只能用货车。大家都很饥饿，但任务要先完成。', 'Wǒmen yào yùn yì pī huòbì hé wùzī guòqù. Lùshang bù néng kāi jīdòngchē, zhǐ néng yòng huòchē. Dàjiā dōu hěn jī’è, dàn rènwu yào xiān wánchéng.', 'We need to transport a batch of currency and supplies there. On the way we cannot drive motor vehicles, only trucks. Everyone is hungry, but the mission must be finished first.', '화폐와 물자를 한 묶음 옮겨야 해요. 길에서는 승용차를 못 몰고 화물차만 써야 해요. 다들 배고프지만 임무를 먼저 끝내야 해요.')],
    q: g('What vehicle must they use on the way?', '길에서는 어떤 차량을 써야 하나요?'),
    speaks: [speak(['我们要击败困难。'], 'Wǒmen yào jībài kùnnan.', 'We must defeat the difficulties.', '우리는 어려움을 이겨 내야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('货币', 'currency; money', '화폐'), N('货车', 'truck; van', '화물차'), N('击败', 'to defeat; to beat', '물리치다'), N('基地', 'base of operations', '기지'), N('机动车', 'motor vehicle', '차량'), N('饥饿', 'hungry; starving', '배고픈')] }] },

  /* 102 */ { week: 102, title: g('Arouse, fund, motivate, passion, machinery, gene', '불러일으키다, 기금, 격려하다, 열정, 기계, 유전자'), chapterTitle: '激发',
    words: [W('激发', 'jīfā', 'to arouse; to stimulate', '불러일으키다', pos.verb), W('基金', 'jījīn', 'fund', '기금'), W('激励', 'jīlì', 'to motivate; to inspire', '격려하다', pos.verb), W('激情', 'jīqíng', 'passion; fervor', '열정'), W('机械', 'jīxiè', 'machinery; mechanical', '기계'), W('基因', 'jīyīn', 'gene', '유전자')],
    listen: [P('这件事激发了大家的兴趣。', 'Zhè jiàn shì jīfā le dàjiā de xìngqù.', 'This matter aroused everyone’s interest.', '이 일은 모두의 흥미를 불러일으켰어요.'), P('他有很强的工作激情。', 'Tā yǒu hěn qiáng de gōngzuò jīqíng.', 'He has a strong passion for work.', '그는 일에 대한 열정이 아주 강해요.')],
    builds: [build('The fund supports young scientists.', '기금은 젊은 과학자를 지원해요.', ['基金', '支持', '年轻', '科学家', '。'], ['机械', '基因'])],
    fill: fill(['这个项目得到了', null, '的支持。'], ['基金'], ['激情', '机械']),
    bubble: P('老师的话激励了我。', 'Lǎoshī de huà jīlì le wǒ.', 'The teacher’s words inspired me.', '선생님 말씀에 힘을 얻었어요.'),
    dialogue: [A('你为什么对研究这么有热情？', 'Nǐ wèishénme duì yánjiū zhème yǒu rèqíng?', 'Why are you so enthusiastic about research?', '연구에 왜 이렇게 열정이 있어요?'), B('导师的故事激发了我。他用基金做基因研究，还在机械实验室里带着我们工作。他的激情一直在激励我。', 'Dǎoshī de gùshi jīfā le wǒ. Tā yòng jījīn zuò jīyīn yánjiū, hái zài jīxiè shíyànshì lǐ dài zhe wǒmen gōngzuò. Tā de jīqíng yìzhí zài jīlì wǒ.', 'My advisor’s story inspired me. He uses the fund for gene research and works with us in the machinery lab. His passion keeps motivating me.', '지도 교수님 이야기에 자극을 받았어요. 기금으로 유전자 연구를 하고 기계 실험실에서 우리와 함께 일해요. 그분의 열정이 계속 저를 격려해요.')],
    q: g('What does the advisor use the fund for?', '지도 교수님은 기금을 무엇에 쓰나요?'),
    speaks: [speak(['这些故事会激发孩子们的想象力。'], 'Zhèxiē gùshi huì jīfā háizimen de xiǎngxiànglì.', 'These stories will stimulate children’s imagination.', '이 이야기들은 아이들의 상상력을 키워 줄 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('激发', 'to arouse; to stimulate', '불러일으키다'), N('基金', 'fund', '기금'), N('激励', 'to motivate; to inspire', '격려하다'), N('激情', 'passion; fervor', '열정'), N('机械', 'machinery; mechanical', '기계'), N('基因', 'gene', '유전자')] }] },

  /* 103 */ { week: 103, title: g('Opportunity, mechanism, even if, extreme, first aid, eager', '기회, 메커니즘, 설령, 극단적인, 응급처치, 간절한'), chapterTitle: '机遇',
    words: [W('机遇', 'jīyù', 'opportunity', '기회'), W('机制', 'jīzhì', 'mechanism; system', '메커니즘'), W('即便', 'jíbiàn', 'even if', '설령 ~하더라도', pos.conj), W('极端', 'jíduān', 'extreme', '극단적인', pos.adj), W('急救', 'jíjiù', 'to give first aid', '응급 처치하다', pos.verb), W('急切', 'jíqiè', 'eager; impatient', '간절한', pos.adj)],
    listen: [P('这是一次难得的机遇。', 'Zhè shì yí cì nándé de jīyù.', 'This is a rare opportunity.', '이것은 흔치 않은 기회예요.'), P('即便下雨，我们也要去。', 'Jíbiàn xiàyǔ, wǒmen yě yào qù.', 'Even if it rains, we will still go.', '비가 와도 우리는 갈 거예요.')],
    builds: [build('Even if it is hard, we must try.', '설령 어렵더라도 우리는 노력해야 해요.', ['即便', '很难', '我们', '也', '要', '努力', '。'], ['急救', '机制'])],
    fill: fill(['这个', null, '很完善。'], ['机制'], ['机遇', '急救']),
    bubble: P('我们需要急救箱。', 'Wǒmen xūyào jíjiùxiāng.', 'We need a first aid kit.', '응급 상자가 필요해요.'),
    dialogue: [A('这次合作你们怎么看？', 'Zhè cì hézuò nǐmen zěnme kàn?', 'What do you think about this cooperation?', '이번 협력에 대해 어떻게 생각해요?'), B('这是难得的机遇。即便风险很高，我们也愿意试。合作机制已经很完善，大家都很急切地想开始。', 'Zhè shì nándé de jīyù. Jíbiàn fēngxiǎn hěn gāo, wǒmen yě yuànyì shì. Hézuò jīzhì yǐjīng hěn wánshàn, dàjiā dōu hěn jíqiè de xiǎng kāishǐ.', 'This is a rare opportunity. Even though the risk is high, we are still willing to try. The cooperation mechanism is already well developed, and everyone is eager to start.', '드문 기회예요. 위험이 커도 해 볼 생각이에요. 협력 체계는 이미 잘 갖춰졌고 다들 간절히 시작하고 싶어 해요.')],
    q: g('Why are they willing to try?', '그들은 왜 해 보려고 하나요?'),
    speaks: [speak(['我们不能走极端。'], 'Wǒmen bù néng zǒu jíduān.', 'We must not go to extremes.', '우리는 극단으로 가면 안 돼요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('机遇', 'opportunity', '기회'), N('机制', 'mechanism; system', '메커니즘'), N('即便', 'even if', '설령 ~하더라도'), N('极端', 'extreme', '극단적인'), N('急救', 'to give first aid', '응급 처치하다'), N('急切', 'eager; impatient', '간절한')] }] },

  /* 104 */ { week: 104, title: g('Group, extremely, lucky, inherit, bronze medal, discipline', '그룹, 매우, 상서로운, 계승하다, 3위, 규율'), chapterTitle: '集团',
    words: [W('集团', 'jítuán', 'group of companies; bloc', '그룹'), W('极为', 'jíwéi', 'extremely; exceedingly', '매우', pos.adv), W('吉祥', 'jíxiáng', 'lucky; auspicious', '상서로운', pos.adj), W('继承', 'jìchéng', 'to inherit; to carry on', '계승하다', pos.verb), W('季军', 'jìjūn', 'bronze medalist', '3위'), W('纪律', 'jìlǜ', 'discipline', '규율')],
    listen: [P('这个集团规模很大。', 'Zhège jítuán guīmó hěn dà.', 'This group is very large.', '이 그룹은 규모가 아주 커요.'), P('他得了比赛的季军。', 'Tā dé le bǐsài de jìjūn.', 'He won third place in the competition.', '그는 대회에서 3위를 했어요.')],
    builds: [build('This is an extremely important discipline.', '이것은 매우 중요한 규율이에요.', ['这是', '极为', '重要', '的', '纪律', '。'], ['吉祥', '季军'])],
    fill: fill(['他', null, '了父亲的事业。'], ['继承'], ['吉祥', '季军']),
    bubble: P('祝你一切吉祥。', 'Zhù nǐ yíqiè jíxiáng.', 'Wishing you all good luck.', '모든 일이 잘되길 빌어요.'),
    dialogue: [A('你们集团为什么能发展得这么快？', 'Nǐmen jítuán wèishénme néng fāzhǎn de zhème kuài?', 'Why has your group grown so fast?', '그룹이 왜 이렇게 빨리 성장했어요?'), B('我们很重视纪律，管理极为严格。老板说，要继承老传统，大家一起努力。今年我们拿到了行业季军，这是吉祥的开始。', 'Wǒmen hěn zhòngshì jìlǜ, guǎnlǐ jíwéi yángé. Lǎobǎn shuō, yào jìchéng lǎo chuántǒng, dàjiā yìqǐ nǔlì. Jīnnián wǒmen ná dào le hángyè jìjūn, zhè shì jíxiáng de kāishǐ.', 'We value discipline, and our management is extremely strict. The boss says we must inherit the old traditions and work together. This year we took third place in the industry, a lucky start.', '우리는 규율을 중시하고 관리가 아주 엄격해요. 사장님은 옛 전통을 계승해서 함께 노력하자고 해요. 올해 업계 3위를 해서 좋은 출발이에요.')],
    q: g('What place did the group take?', '그룹은 몇 위를 했나요?'),
    speaks: [speak(['我们要遵守纪律。'], 'Wǒmen yào zūnshǒu jìlǜ.', 'We must observe discipline.', '우리는 규율을 지켜야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('集团', 'group of companies; bloc', '그룹'), N('极为', 'extremely; exceedingly', '매우'), N('吉祥', 'lucky; auspicious', '상서로운'), N('继承', 'to inherit; to carry on', '계승하다'), N('季军', 'bronze medalist', '3위'), N('纪律', 'discipline', '규율')] }] },

  /* 105 */ { week: 105, title: g('Lonely, skill, craft, clip, double, home-style', '외로운, 기교, 기예, 끼우다, 배가하다, 가정식의'), chapterTitle: '寂寞',
    words: [W('寂寞', 'jìmò', 'lonely; lonesome', '외로운', pos.adj), W('技巧', 'jìqiǎo', 'skill; technique', '기교'), W('技艺', 'jìyì', 'skill; craft', '기예'), W('夹', 'jiā', 'to hold between two things', '끼우다', pos.verb), W('加倍', 'jiābèi', 'to double', '배가하다', pos.verb), W('家常', 'jiācháng', 'home-style (of cooking)', '가정식의', pos.adj)],
    listen: [P('老人很寂寞。', 'Lǎorén hěn jìmò.', 'The old man is lonely.', '노인은 외로워요.'), P('这位厨师的技艺很高。', 'Zhè wèi chúshī de jìyì hěn gāo.', 'This chef’s craft is excellent.', '이 요리사의 기예는 아주 뛰어나요.')],
    builds: [build('Please pick up the food with chopsticks.', '젓가락으로 음식을 집어 주세요.', ['请', '用', '筷子', '夹', '菜', '。'], ['寂寞', '家常'])],
    fill: fill(['这道菜是', null, '做法。'], ['家常'], ['寂寞', '加倍']),
    bubble: P('工作量要加倍。', 'Gōngzuòliàng yào jiābèi.', 'The workload must be doubled.', '작업량을 두 배로 늘려야 해요.'),
    dialogue: [A('你的家常菜为什么这么好吃？', 'Nǐ de jiācháng cài wèishénme zhème hǎochī?', 'Why is your home-style cooking so delicious?', '가정식이 왜 이렇게 맛있어요?'), B('我用的是老师傅的技艺，技巧也很简单。以前一个人住很寂寞，现在大家一起吃饭，我的工作量也加倍了，但很开心。', 'Wǒ yòng de shì lǎoshīfu de jìyì, jìqiǎo yě hěn jiǎndān. Yǐqián yí ge rén zhù hěn jìmò, xiànzài dàjiā yìqǐ chīfàn, wǒ de gōngzuòliàng yě jiābèi le, dàn hěn kāixīn.', 'I use the craft of an old master, and the technique is simple. Living alone used to be lonely. Now everyone eats together, and my workload has doubled, but I am happy.', '노련한 스승님의 기예를 쓰고 기술도 간단해요. 예전에는 혼자 살아서 외로웠는데, 지금은 다 같이 먹어서 일이 두 배로 늘었지만 즐거워요.')],
    q: g('Why is B happy now?', 'B는 지금 왜 즐거운가요?'),
    speaks: [speak(['我愿意学习这门技艺。'], 'Wǒ yuànyì xuéxí zhè mén jìyì.', 'I am willing to learn this craft.', '저는 이 기예를 배우고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('寂寞', 'lonely; lonesome', '외로운'), N('技巧', 'skill; technique', '기교'), N('技艺', 'skill; craft', '기예'), N('夹', 'to hold between two things', '끼우다'), N('加倍', 'to double', '배가하다'), N('家常', 'home-style (of cooking)', '가정식의')] }] },

  /* 106 */ { week: 106, title: g('Every household, intensify, home, family member, apply, homeland', '집집마다, 심해지다, 가정, 가족, 가하다, 고향'), chapterTitle: '家家户户',
    words: [W('家家户户', 'jiājiāhùhù', 'every household', '집집마다'), W('加剧', 'jiājù', 'to intensify', '심해지다', pos.verb), W('家居', 'jiājū', 'home furnishings', '가정'), W('家属', 'jiāshǔ', 'family member', '가족'), W('加以', 'jiāyǐ', 'to apply; to carry out', '가하다', pos.verb), W('家园', 'jiāyuán', 'homeland', '고향')],
    listen: [P('春节时家家户户都贴对联。', 'Chūnjié shí jiājiāhùhù dōu tiē duìlián.', 'During Spring Festival every household puts up couplets.', '설날에는 집집마다 대련을 붙여요.'), P('家属可以进入病房。', 'Jiāshǔ kěyǐ jìnrù bìngfáng.', 'Family members may enter the ward.', '가족은 병실에 들어갈 수 있어요.')],
    builds: [build('Every household has a garden.', '집집마다 정원이 있어요.', ['家家户户', '都', '有', '花园', '。'], ['家园', '加剧'])],
    fill: fill(['这里是我们的', null, '。'], ['家园'], ['家属', '家居']),
    bubble: P('问题需要加以解决。', 'Wèntí xūyào jiāyǐ jiějué.', 'The problem must be solved.', '문제는 해결해야 해요.'),
    dialogue: [A('村子的情况怎么样？', 'Cūnzi de qíngkuàng zěnmeyàng?', 'How is the village doing?', '마을 상황은 어때요?'), B('家家户户都很关心。最近天气变化让矛盾加剧了，我们要对家居和家属做好保护，并把问题加以整理。这里是我们共同的家园。', 'Jiājiāhùhù dōu hěn guānxīn. Zuìjìn tiānqì biànhuà ràng máodùn jiājù le, wǒmen yào duì jiājū hé jiāshǔ zuòhǎo bǎohù, bìng bǎ wèntí jiāyǐ zhěnglǐ. Zhèlǐ shì wǒmen gòngtóng de jiāyuán.', 'Every household cares about it. Recently the weather changes have made the tensions worse, so we must protect homes and families and organize the problems. This is our shared homeland.', '집집마다 많이 신경 쓰고 있어요. 최근 날씨 변화로 갈등이 심해져서 집과 가족을 잘 보호하고 문제를 정리해야 해요. 여기는 우리 모두의 고향이에요.')],
    q: g('What must be protected?', '무엇을 보호해야 하나요?'),
    speaks: [speak(['我们要保护自己的家园。'], 'Wǒmen yào bǎohù zìjǐ de jiāyuán.', 'We must protect our homeland.', '우리는 고향을 지켜야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('家家户户', 'every household', '집집마다'), N('加剧', 'to intensify', '심해지다'), N('家居', 'home furnishings', '가정'), N('家属', 'family member', '가족'), N('加以', 'to apply; to carry out', '가하다'), N('家园', 'homeland', '고향')] }] },

  /* 107 */ { week: 107, title: g('Make heavier, hypothesis, marry, pointed, shoulder, monitor', '가중하다, 가정, 시집가다, 뾰족한, 어깨, 감시하다'), chapterTitle: '加重',
    words: [W('加重', 'jiāzhòng', 'to make heavier', '가중하다', pos.verb), W('假设', 'jiǎshè', 'to suppose; hypothesis', '가정'), W('嫁', 'jià', 'to marry (a husband)', '시집가다', pos.verb), W('尖', 'jiān', 'pointed; sharp', '뾰족한', pos.adj), W('肩膀', 'jiānbǎng', 'shoulder', '어깨'), W('监测', 'jiāncè', 'to monitor', '감시하다', pos.verb)],
    listen: [P('他的担子加重了。', 'Tā de dànzi jiāzhòng le.', 'His burden has become heavier.', '그의 짐이 더 무거워졌어요.'), P('我们假设这个方法有效。', 'Wǒmen jiǎshè zhège fāngfǎ yǒuxiào.', 'We assume this method works.', '우리는 이 방법이 효과가 있다고 가정해요.')],
    builds: [build('He put his hand on my shoulder.', '그는 내 어깨에 손을 얹었어요.', ['他', '把手', '放在', '我的', '肩膀', '上', '。'], ['尖', '监测'])],
    fill: fill(['这支笔的笔尖很', null, '。'], ['尖'], ['嫁', '假设']),
    bubble: P('系统在实时监测空气质量。', 'Xìtǒng zài shíshí jiāncè kōngqì zhìliàng.', 'The system monitors air quality in real time.', '시스템이 공기질을 실시간으로 감시해요.'),
    dialogue: [A('你们的实验为什么要重新做？', 'Nǐmen de shíyàn wèishénme yào chóngxīn zuò?', 'Why are you redoing the experiment?', '실험을 왜 다시 하는 거예요?'), B('我们假设的方向有问题，结果让负担加重了。我们要监测每一步，然后再决定。有人说，我们得像扛起肩膀上的任务一样认真。', 'Wǒmen jiǎshè de fāngxiàng yǒu wèntí, jiéguǒ ràng fùdān jiāzhòng le. Wǒmen yào jiāncè měi yí bù, ránhòu zài juédìng. Yǒu rén shuō, wǒmen děi xiàng kánqǐ jiānbǎng shàng de rènwu yíyàng rènzhēn.', 'Our hypothesis had a problem in its direction, and that made the burden heavier. We must monitor each step before deciding. Someone said we should be as serious as shouldering a responsibility.', '가정한 방향에 문제가 있어서 부담이 커졌어요. 한 단계씩 점검하고 결정해야 해요. 어깨에 짊어진 임무처럼 진지하게 해야 한다고 해요.')],
    q: g('Why must the experiment be redone?', '실험을 왜 다시 해야 하나요?'),
    speaks: [speak(['请帮我监测温度。'], 'Qǐng bāng wǒ jiāncè wēndù.', 'Please help me monitor the temperature.', '온도를 확인해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('加重', 'to make heavier', '가중하다'), N('假设', 'to suppose; hypothesis', '가정'), N('嫁', 'to marry (a husband)', '시집가다'), N('尖', 'pointed; sharp', '뾰족한'), N('肩膀', 'shoulder', '어깨'), N('监测', 'to monitor', '감시하다')] }] },

  /* 108 */ { week: 108, title: g('Firm, supervise, solid, resolute, difficult, arduous', '굳건한, 감독하다, 견고한, 단호한, 어려운, 고된'), chapterTitle: '坚定',
    words: [W('坚定', 'jiāndìng', 'firm; to strengthen resolve', '굳건한', pos.adj), W('监督', 'jiāndū', 'to supervise', '감독하다', pos.verb), W('坚固', 'jiāngù', 'solid; sturdy', '견고한', pos.adj), W('坚决', 'jiānjué', 'firm; resolute', '단호한', pos.adj), W('艰难', 'jiānnán', 'difficult; hard', '어려운', pos.adj), W('艰辛', 'jiānxīn', 'full of hardship', '고된', pos.adj)],
    listen: [P('他的信念很坚定。', 'Tā de xìnniàn hěn jiāndìng.', 'His belief is very firm.', '그의 신념은 아주 굳건해요.'), P('这座桥很坚固。', 'Zhè zuò qiáo hěn jiāngù.', 'This bridge is very solid.', '이 다리는 아주 튼튼해요.')],
    builds: [build('The house is very solid.', '이 집은 아주 튼튼해요.', ['这所房子', '很', '坚固', '。'], ['监督', '艰难'])],
    fill: fill(['我们要', null, '地执行这个计划。'], ['坚决'], ['艰辛', '监督']),
    bubble: P('工作很艰难，但我们不放弃。', 'Gōngzuò hěn jiānnán, dàn wǒmen bú fàngqì.', 'The work is hard, but we do not give up.', '일은 힘들지만 포기하지 않아요.'),
    dialogue: [A('这段时间的工作怎么样？', 'Zhè duàn shíjiān de gōngzuò zěnmeyàng?', 'How has the work been these days?', '요즘 일은 어때요?'), B('很艰辛，但是大家的态度很坚定。领导负责监督进度，我们的设施也很坚固。我坚决相信，我们能走完这段艰难的路。', 'Hěn jiānxīn, dànshì dàjiā de tàidù hěn jiāndìng. Lǐngdǎo fùzé jiāndū jìndù, wǒmen de shèshī yě hěn jiāngù. Wǒ jiānjué xiāngxìn, wǒmen néng zǒu wán zhè duàn jiānnán de lù.', 'It has been very hard, but everyone’s attitude is firm. The leader supervises the progress, and our facilities are solid. I firmly believe we can finish this difficult road.', '정말 고되지만 다들 태도가 굳건해요. 팀장님이 진행을 감독하고 설비도 튼튼해요. 이 어려운 길을 끝까지 갈 수 있다고 단호히 믿어요.')],
    q: g('What does the leader do?', '팀장님은 무엇을 하나요?'),
    speaks: [speak(['我们坚决不放弃。'], 'Wǒmen jiānjué bú fàngqì.', 'We will never give up.', '우리는 결코 포기하지 않을 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('坚定', 'firm; to strengthen resolve', '굳건한'), N('监督', 'to supervise', '감독하다'), N('坚固', 'solid; sturdy', '견고한'), N('坚决', 'firm; resolute', '단호한'), N('艰难', 'difficult; hard', '어려운'), N('艰辛', 'full of hardship', '고된')] }] },

  /* 109 */ { week: 109, title: g('Hard, part-time job, detect, simplify, brief introduction, weaken', '단단한, 아르바이트, 검사하다, 간소화하다, 간단한 소개, 약해지다'), chapterTitle: '坚硬',
    words: [W('坚硬', 'jiānyìng', 'hard; solid', '단단한', pos.adj), W('兼职', 'jiānzhí', 'part-time job', '아르바이트', pos.noun), W('检测', 'jiǎncè', 'to detect; to test', '검사하다', pos.verb), W('简化', 'jiǎnhuà', 'to simplify', '간소화하다', pos.verb), W('简介', 'jiǎnjiè', 'brief introduction', '간단한 소개'), W('减弱', 'jiǎnruò', 'to weaken', '약해지다', pos.verb)],
    listen: [P('这块石头很坚硬。', 'Zhè kuài shítou hěn jiānyìng.', 'This stone is very hard.', '이 돌은 아주 단단해요.'), P('他在做兼职。', 'Tā zài zuò jiānzhí.', 'He has a part-time job.', '그는 아르바이트를 하고 있어요.')],
    builds: [build('Please simplify the procedure.', '절차를 간소화해 주세요.', ['请', '简化', '这个', '流程', '。'], ['减弱', '简介'])],
    fill: fill(['请先做一份', null, '。'], ['简介'], ['兼职', '检测']),
    bubble: P('请检测一下水质。', 'Qǐng jiǎncè yíxià shuǐzhì.', 'Please test the water quality.', '수질을 검사해 주세요.'),
    dialogue: [A('这份文件是谁写的？', 'Zhè fèn wénjiàn shì shéi xiě de?', 'Who wrote this document?', '이 문서는 누가 썼어요?'), B('是我兼职时写的。坚硬的部分我们会先检测，然后简化流程。封面有一份简介，说明可以减弱风险。', 'Shì wǒ jiānzhí shí xiě de. Jiānyìng de bùfen wǒmen huì xiān jiǎncè, ránhòu jiǎnhuà liúchéng. Fēngmiàn yǒu yí fèn jiǎnjiè, shuōmíng kěyǐ jiǎnruò fēngxiǎn.', 'I wrote it while working a part-time job. We will test the hard parts first, then simplify the process. The cover has a brief introduction that explains how to reduce the risk.', '아르바이트를 하면서 썼어요. 단단한 부분은 먼저 검사하고 절차를 간소화할 거예요. 표지에는 위험을 줄이는 방법을 설명한 간단한 소개가 있어요.')],
    q: g('What does the cover contain?', '표지에는 무엇이 있나요?'),
    speaks: [speak(['这个问题要简化处理。'], 'Zhège wèntí yào jiǎnhuà chǔlǐ.', 'This problem should be handled simply.', '이 문제는 간단하게 처리해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('坚硬', 'hard; solid', '단단한'), N('兼职', 'part-time job', '아르바이트'), N('检测', 'to detect; to test', '검사하다'), N('简化', 'to simplify', '간소화하다'), N('简介', 'brief introduction', '간단한 소개'), N('减弱', 'to weaken', '약해지다')] }] },

  /* 110 */ { week: 110, title: g('Pressure relief, inspect, sword, arrow, appraise, gap', '스트레스 해소, 검사하다, 검, 화살, 감정하다, 간격'), chapterTitle: '减压',
    words: [W('减压', 'jiǎnyā', 'to relieve stress', '스트레스를 풀다', pos.verb), W('检验', 'jiǎnyàn', 'to inspect; to examine', '검사하다', pos.verb), W('剑', 'jiàn', 'sword', '검'), W('箭', 'jiàn', 'arrow', '화살'), W('鉴定', 'jiàndìng', 'to appraise', '감정하다', pos.verb), W('间隔', 'jiàngé', 'gap; to separate', '간격')],
    listen: [P('运动可以帮助减压。', 'Yùndòng kěyǐ bāngzhù jiǎnyā.', 'Exercise helps relieve stress.', '운동은 스트레스를 푸는 데 도움이 돼요.'), P('这把剑是古代的。', 'Zhè bǎ jiàn shì gǔdài de.', 'This sword is from ancient times.', '이 검은 고대의 것이에요.')],
    builds: [build('Leave a gap between the two rows.', '두 줄 사이에 간격을 두세요.', ['两行', '之间', '留', '一个', '间隔', '。'], ['剑', '箭'])],
    fill: fill(['这件文物需要专家', null, '。'], ['鉴定'], ['检验', '箭']),
    bubble: P('这批产品要严格检验。', 'Zhè pī chǎnpǐn yào yángé jiǎnyàn.', 'This batch of products must be strictly inspected.', '이 제품들은 엄격히 검사해야 해요.'),
    dialogue: [A('你最近怎么看起来很轻松？', 'Nǐ zuìjìn zěnme kàn qǐlái hěn qīngsōng?', 'Why do you look so relaxed lately?', '요즘 왜 이렇게 편해 보여요?'), B('我在做减压训练。博物馆有一把古剑和一支箭，专家正在鉴定。我们每周检验一次工作，中间留一个间隔，休息一下。', 'Wǒ zài zuò jiǎnyā xùnliàn. Bówùguǎn yǒu yì bǎ gǔ jiàn hé yì zhī jiàn, zhuānjiā zhèngzài jiàndìng. Wǒmen měi zhōu jiǎnyàn yí cì gōngzuò, zhōngjiān liú yí ge jiàngé, xiūxi yíxià.', 'I am doing stress-relief training. The museum has an ancient sword and an arrow, and experts are appraising them. We inspect our work once a week and leave a gap in between to rest.', '스트레스 해소 훈련을 하고 있어요. 박물관에 고대 검과 화살이 있는데 전문가가 감정 중이에요. 우리는 일주일에 한 번 업무를 점검하고 중간에 쉬는 간격을 둬요.')],
    q: g('How often do they inspect their work?', '업무는 얼마나 자주 점검하나요?'),
    speaks: [speak(['请检验这批货。'], 'Qǐng jiǎnyàn zhè pī huò.', 'Please inspect this batch of goods.', '이 물건들을 검사해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('减压', 'to relieve stress', '스트레스를 풀다'), N('检验', 'to inspect; to examine', '검사하다'), N('剑', 'sword', '검'), N('箭', 'arrow', '화살'), N('鉴定', 'to appraise', '감정하다'), N('间隔', 'gap; to separate', '간격')] }] },
];
