// HSK 5 exam prep, part R: lessons 171–180 (HSK 3.0 Level 5, words 3015–3074 in list order).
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

export const HSK5R: Lesson[] = [
  /* 171 */ { week: 171, title: g('Real strength, period, implement, stone, intern, achieve', '실력, 시기, 실시하다, 돌, 실습하다, 실현하다'), chapterTitle: '实力',
    words: [W('实力', 'shílì', 'real strength', '실력'), W('时期', 'shíqī', 'period', '시기'), W('实施', 'shíshī', 'to implement', '실시하다', pos.verb), W('石头', 'shítou', 'stone', '돌'), W('实习', 'shíxí', 'to intern', '실습하다', pos.verb), W('实现', 'shíxiàn', 'to realize', '실현하다', pos.verb)],
    listen: [P('他的实力很强。', 'Tā de shílì hěn qiáng.', 'His real strength is very strong.', '그의 실력은 아주 뛰어나요.'), P('我在公司实习。', 'Wǒ zài gōngsī shíxí.', 'I am interning at a company.', '저는 회사에서 실습하고 있어요.')],
    builds: [build('This stone is very heavy.', '이 돌은 아주 무거워요.', ['这块', '石头', '很', '重', '。'], ['实现', '时期'])],
    fill: fill(['我的梦想一定能', null, '。'], ['实现'], ['实习', '石头']),
    bubble: P('这个时期很重要。', 'Zhège shíqī hěn zhòngyào.', 'This period is very important.', '이 시기는 아주 중요해요.'),
    dialogue: [A('你的实习怎么样？', 'Nǐ de shíxí zěnmeyàng?', 'How is your internship?', '실습은 어때요?'), B('很好。这个时期我学到了很多，老师说我的实力进步很快，我们一起实施了一个小项目。', 'Hěn hǎo. Zhège shíqī wǒ xué dào le hěn duō, lǎoshī shuō wǒ de shílì jìnbù hěn kuài, wǒmen yìqǐ shíshī le yí ge xiǎo xiàngmù.', 'Very good. During this period I learned a lot. The teacher says my real strength has improved quickly, and we carried out a small project together.', '아주 좋아요. 이 시기에 많이 배웠고, 선생님은 제 실력이 빨리 늘었다고 하셨어요. 함께 작은 프로젝트도 실행했어요.')],
    q: g('What did B do with the teacher?', 'B는 선생님과 무엇을 했나요?'),
    speaks: [speak(['我想实现我的目标。'], 'Wǒ xiǎng shíxiàn wǒ de mùbiāo.', 'I want to achieve my goal.', '저는 목표를 이루고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('实力', 'real strength', '실력'), N('时期', 'period', '시기'), N('实施', 'to implement', '실시하다'), N('石头', 'stone', '돌'), N('实习', 'to intern', '실습하다'), N('实现', 'to realize', '실현하다')] }] },

  /* 172 */ { week: 172, title: g('Laboratory, practical, edible, cause, all along, style', '실험실, 실용적인, 식용의, ~하게 하다, 시종일관, ~식'), chapterTitle: '实验',
    words: [W('实验', 'shíyàn', 'to experiment', '실험하다', pos.verb), W('实验室', 'shíyànshì', 'laboratory', '실험실'), W('实用', 'shíyòng', 'practical', '실용적인', pos.adj), W('食用', 'shíyòng', 'to eat', '식용의', pos.verb), W('使得', 'shǐde', 'to cause', '~하게 하다', pos.verb), W('始终', 'shǐzhōng', 'all along', '시종일관', pos.adv)],
    listen: [P('我们在实验室做实验。', 'Wǒmen zài shíyànshì zuò shíyàn.', 'We do experiments in the laboratory.', '우리는 실험실에서 실험을 해요.'), P('这个工具很实用。', 'Zhège gōngjù hěn shíyòng.', 'This tool is very practical.', '이 도구는 아주 실용적이에요.')],
    builds: [build('He has always supported us.', '그는 시종일관 우리를 지지해 왔어요.', ['他', '始终', '支持', '我们', '。'], ['使得', '食用'])],
    fill: fill(['这种菜可以', null, '。'], ['食用'], ['实验', '实用']),
    bubble: P('这次的成功使得大家很高兴。', 'Zhè cì de chénggōng shǐde dàjiā hěn gāoxìng.', 'This success made everyone very happy.', '이번 성공으로 모두가 아주 기뻐해요.'),
    dialogue: [A('你的实验做完了吗？', 'Nǐ de shíyàn zuò wán le ma?', 'Did you finish your experiment?', '실험은 끝났어요?'), B('还没有。我始终没找到原因，但这个方法很实用，使得结果更准确了。', 'Hái méiyǒu. Wǒ shǐzhōng méi zhǎo dào yuányīn, dàn zhège fāngfǎ hěn shíyòng, shǐde jiéguǒ gèng zhǔnquè le.', 'Not yet. I have not found the reason all along, but this method is very practical, and it has made the results more accurate.', '아직이요. 원인은 계속 찾지 못했지만, 이 방법이 아주 실용적이라 결과가 더 정확해졌어요.')],
    q: g('What has B not found?', 'B는 무엇을 찾지 못했나요?'),
    speaks: [speak(['这个实验室很实用。'], 'Zhège shíyànshì hěn shíyòng.', 'This laboratory is very practical.', '이 실험실은 아주 실용적이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('实验', 'to experiment', '실험하다'), N('实验室', 'laboratory', '실험실'), N('实用', 'practical', '실용적인'), N('食用', 'to eat', '식용의'), N('使得', 'to cause', '~하게 하다'), N('始终', 'all along', '시종일관')] }] },

  /* 173 */ { week: 173, title: g('Suitable, like, accident, incident, exam paper', '적절한, ~같은, 사고, 사건, 시험지'), chapterTitle: '适当',
    words: [W('式', 'shì', 'style, type (suffix)', '~식, ~형', pos.noun), W('适当', 'shìdàng', 'suitable', '적절한', pos.adj), W('似的', 'shìde', 'as if, just like', '~같은', pos.noun), W('事故', 'shìgù', 'accident', '사고'), W('事件', 'shìjiàn', 'incident', '사건'), W('试卷', 'shìjuàn', 'exam paper', '시험지')],
    listen: [P('这样的说法很适当。', 'Zhèyàng de shuōfǎ hěn shìdàng.', 'This way of putting it is very appropriate.', '이렇게 말하는 건 아주 적절해요.'), P('路上发生了一起事故。', 'Lùshàng fāshēng le yì qǐ shìgù.', 'An accident happened on the road.', '길에서 사고가 한 건 났어요.')],
    builds: [build('The exam paper is very difficult.', '시험지가 아주 어려워요.', ['这份', '试卷', '很', '难', '。'], ['事故', '适当'])],
    fill: fill(['他好像生病', null, '，脸色很差。'], ['似的'], ['式', '事件']),
    bubble: P('那个事件让我很难过。', 'Nàge shìjiàn ràng wǒ hěn nánguò.', 'That incident made me very sad.', '그 사건은 저를 아주 슬프게 했어요.'),
    dialogue: [A('你今天为什么迟到？', 'Nǐ jīntiān wèishénme chídào?', 'Why were you late today?', '오늘 왜 늦었어요?'), B('路上有一起事故，交通都堵住了。我看到的事件很可怕，好像电影似的。', 'Lùshàng yǒu yì qǐ shìgù, jiāotōng dōu dǔzhù le. Wǒ kàndào de shìjiàn hěn kěpà, hǎoxiàng diànyǐng shìde.', 'There was an accident on the road, and the traffic was completely jammed. The incident I saw was terrifying, just like a movie.', '길에서 사고가 나서 교통이 다 막혔어요. 제가 본 사건은 무서웠고, 마치 영화 같았어요.')],
    q: g('What made B late?', 'B는 왜 늦었나요?'),
    speaks: [speak(['请保持适当的距离，避免事故。'], 'Qǐng bǎochí shìdàng de jùlí, bìmiǎn shìgù.', 'Please keep an appropriate distance to avoid accidents.', '사고를 피하려면 적당한 거리를 유지해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('式', 'style, type (suffix)', '~식, ~형'), N('适当', 'suitable', '적절한'), N('似的', 'as if, just like', '~같은'), N('事故', 'accident', '사고'), N('事件', 'incident', '사건'), N('试卷', 'exam paper', '시험지')] }] },

  /* 174 */ { week: 174, title: g('Fact, regard as, things, in advance, test, career', '사실, ~로 여기다, 사물, 미리, 시험하다, 사업'), chapterTitle: '事实',
    words: [W('事实', 'shìshí', 'fact', '사실'), W('视为', 'shìwéi', 'to regard as', '~로 여기다', pos.verb), W('事物', 'shìwù', 'thing, object', '사물'), W('事先', 'shìxiān', 'in advance', '미리', pos.adv), W('试验', 'shìyàn', 'to test', '시험하다', pos.verb), W('事业', 'shìyè', 'career', '사업')],
    listen: [P('事实证明他是对的。', 'Shìshí zhèngmíng tā shì duì de.', 'The facts prove he was right.', '사실이 그가 옳았다는 걸 증명해요.'), P('请事先告诉我。', 'Qǐng shìxiān gàosu wǒ.', 'Please tell me in advance.', '미리 알려 주세요.')],
    builds: [build('We should prepare in advance.', '우리는 미리 준비해야 해요.', ['我们', '应该', '事先', '准备', '。'], ['试验', '事物'])],
    fill: fill(['这是一个新的', null, '的研究。'], ['试验'], ['事业', '事物']),
    bubble: P('他把工作视为自己的事业。', 'Tā bǎ gōngzuò shìwéi zìjǐ de shìyè.', 'He regards his work as his career.', '그는 일을 자기 사업으로 여겨요.'),
    dialogue: [A('你们的新产品准备好了吗？', 'Nǐmen de xīn chǎnpǐn zhǔnbèi hǎo le ma?', 'Is your new product ready?', '새 제품 준비 다 됐어요?'), B('还要再试验一次。事实上，我们事先发现了不少问题，把这个事物当成事业来做。', 'Hái yào zài shìyàn yí cì. Shìshí shàng, wǒmen shìxiān fāxiàn le bù shǎo wèntí, bǎ zhège shìwù dāngchéng shìyè lái zuò.', 'We still need to test it once more. In fact, we found many problems in advance, and we treat this product as a career.', '한 번 더 시험해야 해요. 사실 미리 문제를 많이 찾아냈고, 이 제품을 사업으로 여기고 하고 있어요.')],
    q: g('When did they find many problems?', '그들은 언제 많은 문제를 발견했나요?'),
    speaks: [speak(['这是我们的事实，请相信。'], 'Zhè shì wǒmen de shìshí, qǐng xiāngxìn.', 'This is our fact, please believe it.', '이게 저희의 사실이니 믿어 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('事实', 'fact', '사실'), N('视为', 'to regard as', '~로 여기다'), N('事物', 'thing, object', '사물'), N('事先', 'in advance', '미리'), N('试验', 'to test', '시험하다'), N('事业', 'career', '사업')] }] },

  /* 175 */ { week: 175, title: g('Trial use, applicable, harvest, collect, watch TV, guard', '시험 삼아 쓰다, 적용 가능한, 수확하다, 수집하다, 시청하다, 지키다'), chapterTitle: '试用',
    words: [W('试用', 'shìyòng', 'to try out', '시험 삼아 쓰다', pos.verb), W('适用', 'shìyòng', 'applicable', '적용 가능한', pos.adj), W('收获', 'shōuhuò', 'harvest, gains', '수확하다', pos.verb), W('收集', 'shōují', 'to collect', '수집하다', pos.verb), W('收看', 'shōukàn', 'to watch TV', '시청하다', pos.verb), W('守', 'shǒu', 'to guard', '지키다', pos.verb)],
    listen: [P('这款软件可以试用一个月。', 'Zhè kuǎn ruǎnjiàn kěyǐ shìyòng yí ge yuè.', 'This software can be tried for one month.', '이 소프트웨어는 한 달 동안 시험 사용할 수 있어요.'), P('这个规定适用于所有人。', 'Zhège guīdìng shìyòng yú suǒyǒu rén.', 'This rule applies to everyone.', '이 규정은 모든 사람에게 적용돼요.')],
    builds: [build('I collect stamps.', '나는 우표를 수집해요.', ['我', '收集', '邮票', '。'], ['收看', '守'])],
    fill: fill(['我们每天都', null, '新闻节目。'], ['收看'], ['收集', '守']),
    bubble: P('我们要守规则。', 'Wǒmen yào shǒu guīzé.', 'We must follow the rules.', '우리는 규칙을 지켜야 해요.'),
    dialogue: [A('你这个月有什么收获？', 'Nǐ zhège yuè yǒu shénme shōuhuò?', 'What did you gain this month?', '이번 달에 무엇을 얻었어요?'), B('我试用了一个新工具，它很适用。我还收集了很多资料，每晚都收看讲座，我会守住这个习惯。', 'Wǒ shìyòng le yí ge xīn gōngjù, tā hěn shìyòng. Wǒ hái shōují le hěn duō zīliào, měi wǎn dōu shōukàn jiǎngzuò, wǒ huì shǒuzhù zhège xíguàn.', 'I trialed a new tool, and it is very applicable. I also collected a lot of materials and watch lectures every night. I will keep this habit.', '새 도구를 시험 삼아 써 봤는데 잘 맞아요. 자료도 많이 모았고, 매일 밤 강의를 봐요. 이 습관을 지킬 거예요.')],
    q: g('What does B watch every night?', 'B는 매일 밤 무엇을 보나요?'),
    speaks: [speak(['我想收集一些好的经验。'], 'Wǒ xiǎng shōují yìxiē hǎo de jīngyàn.', 'I want to collect some good experiences.', '좋은 경험을 조금 모으고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('试用', 'to try out', '시험 삼아 쓰다'), N('适用', 'applicable', '적용 가능한'), N('收获', 'harvest, gains', '수확하다'), N('收集', 'to collect', '수집하다'), N('收看', 'to watch TV', '시청하다'), N('守', 'to guard', '지키다')] }] },

  /* 176 */ { week: 176, title: g('First time, means, handicraft, surgery, glove, procedure', '처음, 수단, 수공예품, 수술, 장갑, 절차'), chapterTitle: '首次',
    words: [W('首次', 'shǒucì', 'first time', '처음'), W('手段', 'shǒuduàn', 'method, means', '수단'), W('手工', 'shǒugōng', 'handicraft', '수공예품'), W('手术', 'shǒushù', 'surgery', '수술'), W('手套', 'shǒutào', 'glove', '장갑'), W('手续', 'shǒuxù', 'procedure', '절차')],
    listen: [P('这是我首次来中国。', 'Zhè shì wǒ shǒucì lái Zhōngguó.', 'This is my first time coming to China.', '중국에 온 것은 이번이 처음이에요.'), P('医生明天给他做手术。', 'Yīshēng míngtiān gěi tā zuò shǒushù.', 'The doctor will perform surgery on him tomorrow.', '의사가 내일 그의 수술을 해요.')],
    builds: [build('Please wear gloves in the lab.', '실험실에서는 장갑을 끼세요.', ['请在', '实验室', '戴', '手套', '。'], ['手工', '手续'])],
    fill: fill(['办理这些', null, '需要半个小时。'], ['手续'], ['手套', '手段']),
    bubble: P('这是一种有效的手段。', 'Zhè shì yì zhǒng yǒuxiào de shǒuduàn.', 'This is an effective method.', '이것은 효과적인 수단이에요.'),
    dialogue: [A('你第一次做手工吗？', 'Nǐ dì yī cì zuò shǒugōng ma?', 'Is this your first time doing handicrafts?', '수공예는 처음이에요?'), B('是的，我首次尝试。手术以后手不能用力，我戴着手套做手工，手续也都办好了。', 'Shì de, wǒ shǒucì chángshì. Shǒushù yǐhòu shǒu bù néng yònglì, wǒ dàizhe shǒutào zuò shǒugōng, shǒuxù yě dōu bàn hǎo le.', 'Yes, this is my first try. After surgery my hand cannot use much force, so I wear gloves to do handicrafts. The procedures have also all been completed.', '네, 처음 해 보는 거예요. 수술 후에는 손에 힘을 쓸 수 없어서 장갑을 끼고 수공예를 해요. 절차도 모두 마쳤어요.')],
    q: g('Why does B wear gloves?', 'B는 왜 장갑을 끼나요?'),
    speaks: [speak(['这是我首次使用这个手段。'], 'Zhè shì wǒ shǒucì shǐyòng zhège shǒuduàn.', 'This is my first time using this method.', '이 수단을 쓰는 건 이번이 처음이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('首次', 'first time', '처음'), N('手段', 'method, means', '수단'), N('手工', 'handicraft', '수공예품'), N('手术', 'surgery', '수술'), N('手套', 'glove', '장갑'), N('手续', 'procedure', '절차')] }] },

  /* 177 */ { week: 177, title: g('Finger, selling price, vegetables, calligraphy, study, bookshelf', '손가락, 판매가, 채소, 서예, 서재, 책장'), chapterTitle: '手指',
    words: [W('手指', 'shǒuzhǐ', 'finger', '손가락'), W('售价', 'shòujià', 'selling price', '판매가'), W('蔬菜', 'shūcài', 'vegetables', '채소'), W('书法', 'shūfǎ', 'calligraphy', '서예'), W('书房', 'shūfáng', 'study', '서재'), W('书架', 'shūjià', 'bookshelf', '책장')],
    listen: [P('他用手指指着地图。', 'Tā yòng shǒuzhǐ zhǐzhe dìtú.', 'He pointed at the map with his finger.', '그는 손가락으로 지도를 가리켰어요.'), P('这本书的售价是五十块。', 'Zhè běn shū de shòujià shì wǔshí kuài.', 'The selling price of this book is fifty yuan.', '이 책의 판매가는 50위안이에요.')],
    builds: [build('We eat vegetables every day.', '우리는 매일 채소를 먹어요.', ['我们', '每天', '吃', '蔬菜', '。'], ['书法', '书架'])],
    fill: fill(['我在', null, '里练字。'], ['书房'], ['书架', '书法']),
    bubble: P('他的书法很漂亮。', 'Tā de shūfǎ hěn piàoliang.', 'His calligraphy is very beautiful.', '그의 서예는 아주 아름다워요.'),
    dialogue: [A('你的书房在哪里？', 'Nǐ de shūfáng zài nǎlǐ?', 'Where is your study?', '서재는 어디에 있어요?'), B('在二楼。书架上放着书法作品，我用手指轻轻擦一擦。那些蔬菜画的售价不高。', 'Zài èr lóu. Shūjià shàng fàngzhe shūfǎ zuòpǐn, wǒ yòng shǒuzhǐ qīngqīng cā yi cā. Nàxiē shūcài huà de shòujià bù gāo.', 'On the second floor. There are calligraphy works on the bookshelf, and I gently wipe them with my finger. The selling price of those vegetable paintings is not high.', '2층에 있어요. 책장에는 서예 작품이 놓여 있는데, 손가락으로 살살 닦아 줘요. 그 채소 그림들은 판매가가 비싸지 않아요.')],
    q: g('Where is B’s study?', 'B의 서재는 어디에 있나요?'),
    speaks: [speak(['请把蔬菜放在书架下面。'], 'Qǐng bǎ shūcài fàng zài shūjià xiàmiàn.', 'Please put the vegetables under the bookshelf.', '채소는 책장 아래에 놓아 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('手指', 'finger', '손가락'), N('售价', 'selling price', '판매가'), N('蔬菜', 'vegetables', '채소'), N('书法', 'calligraphy', '서예'), N('书房', 'study', '서재'), N('书架', 'bookshelf', '책장')] }] },

  /* 178 */ { week: 178, title: g('Input, comfortable, skilled, acquaintance, count, mouse', '입력하다, 편안한, 능숙한, 아는 사람, 세다, 마우스'), chapterTitle: '输入',
    words: [W('输入', 'shūrù', 'to input', '입력하다', pos.verb), W('舒适', 'shūshì', 'comfortable', '편안한', pos.adj), W('熟练', 'shúliàn', 'skilled', '능숙한', pos.adj), W('熟人', 'shúrén', 'acquaintance', '아는 사람'), W('数', 'shǔ', 'to count', '세다', pos.verb), W('鼠标', 'shǔbiāo', 'computer mouse', '마우스')],
    listen: [P('请输入密码。', 'Qǐng shūrù mìmǎ.', 'Please enter your password.', '비밀번호를 입력해 주세요.'), P('这张椅子很舒适。', 'Zhè zhāng yǐzi hěn shūshì.', 'This chair is very comfortable.', '이 의자는 아주 편안해요.')],
    builds: [build('She is skilled at typing.', '그녀는 타이핑에 능숙해요.', ['她', '打字', '很', '熟练', '。'], ['鼠标', '熟人'])],
    fill: fill(['请用', null, '点击这个按钮。'], ['鼠标'], ['熟人', '数']),
    bubble: P('他是我的熟人。', 'Tā shì wǒ de shúrén.', 'He is an acquaintance of mine.', '그는 제가 아는 사람이에요.'),
    dialogue: [A('你的工作适应了吗？', 'Nǐ de gōngzuò shìyìng le ma?', 'Have you adjusted to your work?', '일에는 적응했어요?'), B('适应了。我输入数据很熟练，办公室的椅子也很舒适。同事里有几个熟人，我数了一下，有五个。', 'Shìyìng le. Wǒ shūrù shùjù hěn shúliàn, bàngōngshì de yǐzi yě hěn shūshì. Tóngshì lǐ yǒu jǐ ge shúrén, wǒ shǔ le yíxià, yǒu wǔ ge.', 'I have. I am skilled at entering data, and the office chairs are comfortable. I know a few people among my colleagues; I counted, and there are five.', '적응했어요. 데이터 입력은 능숙하고 사무실 의자도 편해요. 동료 중에 아는 사람이 몇 명 있는데, 세어 보니 다섯 명이에요.')],
    q: g('How many acquaintances does B have at work?', 'B는 직장에 아는 사람이 몇 명인가요?'),
    speaks: [speak(['我用鼠标点击了输入框。'], 'Wǒ yòng shǔbiāo diǎnjī le shūrù kuàng.', 'I clicked on the input box with the mouse.', '마우스로 입력창을 클릭했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('输入', 'to input', '입력하다'), N('舒适', 'comfortable', '편안한'), N('熟练', 'skilled', '능숙한'), N('熟人', 'acquaintance', '아는 사람'), N('数', 'to count', '세다'), N('鼠标', 'computer mouse', '마우스')] }] },

  /* 179 */ { week: 179, title: g('Belong to, bunch, data, trees, fall, both sides', '~에 속하다, 다발, 데이터, 나무들, 넘어지다, 쌍방'), chapterTitle: '属于',
    words: [W('属于', 'shǔyú', 'to belong to', '~에 속하다', pos.verb), W('束', 'shù', 'bunch, bundle', '다발', pos.mw), W('数据', 'shùjù', 'data', '데이터'), W('树木', 'shùmù', 'trees', '나무들'), W('摔', 'shuāi', 'to fall down', '넘어지다', pos.verb), W('双方', 'shuāngfāng', 'both sides', '쌍방')],
    listen: [P('这把伞属于我。', 'Zhè bǎ sǎn shǔyú wǒ.', 'This umbrella belongs to me.', '이 우산은 제 것이에요.'), P('他在路上摔了一跤。', 'Tā zài lùshàng shuāi le yì jiāo.', 'He fell down on the road.', '그는 길에서 넘어졌어요.')],
    builds: [build('This data is very important.', '이 데이터는 아주 중요해요.', ['这些', '数据', '很', '重要', '。'], ['树木', '束'])],
    fill: fill(['我买了一', null, '鲜花送给她。'], ['束'], ['数据', '摔']),
    bubble: P('双方都同意了这个方案。', 'Shuāngfāng dōu tóngyì le zhège fāng’àn.', 'Both sides agreed to this plan.', '쌍방이 이 방안에 동의했어요.'),
    dialogue: [A('这片树木是谁的？', 'Zhè piàn shùmù shì shéi de?', 'Whose trees are these?', '이 나무들은 누구 것이에요?'), B('属于公园，不属于个人。上次我在这里摔了一跤，双方都觉得很抱歉，还统计了数据。', 'Shǔyú gōngyuán, bù shǔyú gèrén. Shàngcì wǒ zài zhèlǐ shuāi le yì jiāo, shuāngfāng dōu juéde hěn bàoqiàn, hái tǒngjì le shùjù.', 'They belong to the park, not to an individual. Last time I fell here, and both sides felt very sorry, and they also collected data.', '공원 소속이고 개인 것이 아니에요. 지난번에 여기서 넘어졌을 때 양측 모두 미안해했고, 데이터도 집계했어요.')],
    q: g('Who do the trees belong to?', '나무들은 누구 소유인가요?'),
    speaks: [speak(['这束花属于谁？'], 'Zhè shù huā shǔyú shéi?', 'Who does this bunch of flowers belong to?', '이 꽃다발은 누구 것이에요?')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('属于', 'to belong to', '~에 속하다'), N('束', 'bunch, bundle', '다발'), N('数据', 'data', '데이터'), N('树木', 'trees', '나무들'), N('摔', 'to fall down', '넘어지다'), N('双方', 'both sides', '쌍방')] }] },

  /* 180 */ { week: 180, title: g('Sleep, tax, smooth, moisture', '수면, 세금, 순조로운, 수분'), chapterTitle: '睡眠',
    words: [W('睡眠', 'shuìmián', 'sleep', '수면'), W('税', 'shuì', 'taxes', '세금'), W('顺', 'shùn', 'smooth', '순조로운', pos.adj), W('水分', 'shuǐfèn', 'moisture', '수분')],
    listen: [P('良好的睡眠很重要。', 'Liánghǎo de shuìmián hěn zhòngyào.', 'Good sleep is very important.', '좋은 수면은 아주 중요해요.'), P('事情进行得很顺。', 'Shìqing jìnxíng de hěn shùn.', 'Things are going very smoothly.', '일이 아주 순조롭게 진행되고 있어요.')],
    builds: [build('Please pay the tax on time.', '제때 세금을 내 주세요.', ['请', '按时', '缴纳', '税', '。'], ['水分', '顺'])],
    fill: fill(['这种水果含有很多', null, '。'], ['水分'], ['税', '顺']),
    bubble: P('一切都很顺。', 'Yíqiè dōu hěn shùn.', 'Everything is going smoothly.', '모든 게 순조로워요.'),
    dialogue: [A('你最近睡得好吗？', 'Nǐ zuìjìn shuì de hǎo ma?', 'Have you been sleeping well lately?', '요즘 잠은 잘 자요?'), B('睡眠还可以。双方签的合同很顺利，我们按时交税，我感觉很放松。', 'Shuìmián hái kěyǐ. Shuāngfāng qiān de hétong hěn shùnlì, wǒmen ànshí jiāoshuì, wǒ gǎnjué hěn fàngsōng.', 'My sleep is fine. The contract both sides signed went very smoothly, and we paid our taxes on time, so I feel very relaxed.', '잠은 괜찮아요. 양측이 서명한 계약이 아주 순조로웠고, 세금도 제때 냈어서 마음이 편해요.')],
    q: g('Why does B feel relaxed?', 'B는 왜 마음이 편한가요?'),
    speaks: [speak(['我每天保证充足的睡眠。'], 'Wǒ měitiān bǎozhèng chōngzú de shuìmián.', 'I make sure to get enough sleep every day.', '저는 매일 충분한 수면을 보장해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('睡眠', 'sleep', '수면'), N('税', 'taxes', '세금'), N('顺', 'smooth', '순조로운'), N('水分', 'moisture', '수분')] }] },
];
