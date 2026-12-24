// HSK 5 exam prep, part Y: lessons 251–258 (HSK 3.0 Level 5, words 3495–3542 in list order).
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

export const HSK5Y: Lesson[] = [
  /* 251 */ { week: 251, title: g('Evidence, just as, certificate, politics, measure word, well-known', '증거, ~와 같이, 증명서, 정치, 양사, 유명한'), chapterTitle: '证据',
    words: [W('证据', 'zhèngjù', 'evidence', '증거'), W('正如', 'zhèngrú', 'just as', '~와 같이', pos.verb), W('证书', 'zhèngshū', 'certificate', '증명서'), W('政治', 'zhèngzhì', 'politics', '정치'), W('支', 'zhī', 'measure word for long thin objects', '자루(가늘고 긴 물건을 세는 단위)', pos.mw), W('知名', 'zhīmíng', 'well-known', '유명한', pos.adj)],
    listen: [P('他有很多证据。', 'Tā yǒu hěn duō zhèngjù.', 'He has a lot of evidence.', '그에게는 증거가 많아요.'), P('我买了一支笔。', 'Wǒ mǎi le yì zhī bǐ.', 'I bought a pen.', '펜 한 자루를 샀어요.')],
    builds: [build('He has a well-known company.', '그는 유명한 회사를 가지고 있어요.', ['他', '有', '一家', '知名', '公司', '。'], ['证书', '政治'])],
    fill: fill(['他拿到了一张', null, '。'], ['证书'], ['证据', '政治']),
    bubble: P('正如老师所说，要多练习。', 'Zhèngrú lǎoshī suǒ shuō, yào duō liànxí.', 'Just as the teacher said, we should practice more.', '선생님이 말씀하신 것처럼 많이 연습해야 해요.'),
    dialogue: [A('你找到证据了吗？', 'Nǐ zhǎodào zhèngjù le ma?', 'Did you find the evidence?', '증거는 찾았어요?'), B('找到了。正如我们之前猜测的，知名专家也给出了证据。这支笔是我用来做记录的，政治话题我不太懂。', 'Zhǎodào le. Zhèngrú wǒmen zhīqián cāicè de, zhīmíng zhuānjiā yě gěi chū le zhèngjù. Zhè zhī bǐ shì wǒ yòng lái zuò jìlù de, zhèngzhì huàtí wǒ bú tài dǒng.', 'Yes. Just as we guessed before, a well-known expert also provided evidence. I use this pen to take notes. I do not understand political topics very well.', '찾았어요. 우리가 전에 추측했던 것처럼 유명 전문가도 증거를 제시했어요. 이 펜은 기록할 때 쓰는 거예요. 정치 얘기는 잘 몰라요.')],
    q: g('What does B use the pen for?', 'B는 펜을 무엇에 쓰나요?'),
    speaks: [speak(['我们需要更多的证据。'], 'Wǒmen xūyào gèng duō de zhèngjù.', 'We need more evidence.', '우리에게는 더 많은 증거가 필요해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('证据', 'evidence', '증거'), N('正如', 'just as', '~와 같이'), N('证书', 'certificate', '증명서'), N('政治', 'politics', '정치'), N('支', 'measure word for long thin objects', '자루(가늘고 긴 물건을 세는 단위)'), N('知名', 'well-known', '유명한')] }] },

  /* 252 */ { week: 252, title: g('Straight, livestream, workplace, staff, carry out, stop', '곧은, 생방송하다, 직장, 직원, 실행하다, 멈추다'), chapterTitle: '直',
    words: [W('直', 'zhí', 'straight', '곧은', pos.adj), W('直播', 'zhíbō', 'to livestream', '생방송하다', pos.verb), W('职场', 'zhíchǎng', 'workplace', '직장'), W('职工', 'zhígōng', 'staff', '직원'), W('执行', 'zhíxíng', 'to carry out', '실행하다', pos.verb), W('止', 'zhǐ', 'to stop', '멈추다', pos.verb)],
    listen: [P('这条路很直。', 'Zhè tiáo lù hěn zhí.', 'This road is very straight.', '이 길은 아주 곧아요.'), P('他在直播带货。', 'Tā zài zhíbō dài huò.', 'He is livestreaming to sell products.', '그는 생방송으로 물건을 팔고 있어요.')],
    builds: [build('We must carry out the plan.', '우리는 그 계획을 실행해야 해요.', ['我们', '必须', '执行', '这个', '计划', '。'], ['止', '职场'])],
    fill: fill(['请立即', null, '这种行为。'], ['止'], ['职工', '直播']),
    bubble: P('职场上要保持诚信。', 'Zhíchǎng shàng yào bǎochí chéngxìn.', 'In the workplace, one must keep honesty.', '직장에서는 신뢰를 지켜야 해요.'),
    dialogue: [A('你的职场生活怎么样？', 'Nǐ de zhíchǎng shēnghuó zěnmeyàng?', 'How is your working life?', '직장 생활은 어때요?'), B('职工们都很友好。我们的直播活动由团队执行，不过有时候需要停一停，让大家休息。', 'Zhígōngmen dōu hěn yǒuhǎo. Wǒmen de zhíbō huódòng yóu tuánduì zhíxíng, búguò yǒushí hòu xūyào tíng yi tíng, ràng dàjiā xiūxi.', 'The staff are all very friendly. Our livestream events are carried out by the team, but sometimes we need to stop for a while and let everyone rest.', '직원들이 모두 친절해요. 생방송 행사는 팀이 진행하는데, 가끔은 잠시 멈추고 쉬어야 해요.')],
    q: g('When do they stop the livestream?', '그들은 언제 생방송을 멈추나요?'),
    speaks: [speak(['请不要停止执行这个计划。'], 'Qǐng bú yào tíngzhǐ zhíxíng zhège jìhuà.', 'Please do not stop carrying out this plan.', '이 계획의 실행을 멈추지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('直', 'straight', '곧은'), N('直播', 'to livestream', '생방송하다'), N('职场', 'workplace', '직장'), N('职工', 'staff', '직원'), N('执行', 'to carry out', '실행하다'), N('止', 'to stop', '멈추다')] }] },

  /* 253 */ { week: 253, title: g('Guide, reach, treat, work out, formulate, system', '지도하다, 이르다, 치료하다, 짜다, 제정하다, 제도'), chapterTitle: '指导',
    words: [W('指导', 'zhǐdǎo', 'to guide', '지도하다', pos.verb), W('至', 'zhì', 'to reach', '이르다', pos.verb), W('治', 'zhì', 'to treat', '치료하다', pos.verb), W('制订', 'zhìdìng', 'to work out', '짜다', pos.verb), W('制定', 'zhìdìng', 'to draw up', '제정하다', pos.verb), W('制度', 'zhìdù', 'system', '제도')],
    listen: [P('老师在指导学生。', 'Lǎoshī zài zhǐdǎo xuésheng.', 'The teacher is guiding the students.', '선생님이 학생들을 지도하고 있어요.'), P('我们制定了新制度。', 'Wǒmen zhìdìng le xīn zhìdù.', 'We have set up a new system.', '우리는 새 제도를 만들었어요.')],
    builds: [build('They drew up a new rule.', '그들은 새 규칙을 제정했어요.', ['他们', '制定了', '一条', '新规则', '。'], ['制度', '至'])],
    fill: fill(['请大家按照', null, '去做。'], ['制度'], ['指导', '治']),
    bubble: P('他能治好这种病。', 'Tā néng zhìhǎo zhè zhǒng bìng.', 'He can cure this kind of illness.', '그는 이 병을 고칠 수 있어요.'),
    dialogue: [A('新的计划怎么安排？', 'Xīn de jìhuà zěnme ānpái?', 'How is the new plan arranged?', '새 계획은 어떻게 짜요?'), B('经理在指导我们，我们要制订一个时间表，一直到年底。我们还在制定新的制度，以便治理问题。', 'Jīnglǐ zài zhǐdǎo wǒmen, wǒmen yào zhìdìng yí ge shíjiān biǎo, yìzhí dào niándǐ. Wǒmen hái zài zhìdìng xīn de zhìdù, yǐbiàn zhìlǐ wèntí.', 'The manager is guiding us. We need to work out a timetable up to the end of the year. We are also drawing up a new system to deal with problems.', '팀장님이 지도해 주고 계세요. 연말까지 시간표를 짜야 해요. 문제를 해결하려고 새 제도도 만들고 있어요.')],
    q: g('How long does the timetable run?', '시간표는 언제까지 이어지나요?'),
    speaks: [speak(['我想制订一个治疗计划。'], 'Wǒ xiǎng zhìdìng yí ge zhìliáo jìhuà.', 'I want to work out a treatment plan.', '치료 계획을 짜고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('指导', 'to guide', '지도하다'), N('至', 'to reach', '이르다'), N('治', 'to treat', '치료하다'), N('制订', 'to work out', '짜다'), N('制定', 'to draw up', '제정하다'), N('制度', 'system', '제도')] }] },

  /* 254 */ { week: 254, title: g('Wisdom, until now, treatment, intelligence, volunteer, manufacture', '지혜, 지금까지, 치료, 지능, 자원봉사자, 제조하다'), chapterTitle: '智慧',
    words: [W('智慧', 'zhìhuì', 'wisdom', '지혜'), W('至今', 'zhìjīn', 'so far', '지금까지', pos.adv), W('治疗', 'zhìliáo', 'to treat', '치료하다', pos.verb), W('智能', 'zhìnéng', 'intelligence', '지능'), W('志愿者', 'zhìyuànzhě', 'volunteer', '자원봉사자'), W('制造', 'zhìzào', 'to manufacture', '제조하다', pos.verb)],
    listen: [P('这是古人的智慧。', 'Zhè shì gǔrén de zhìhuì.', 'This is the wisdom of the ancients.', '이것은 옛사람들의 지혜예요.'), P('这家工厂制造汽车。', 'Zhè jiā gōngchǎng zhìzào qìchē.', 'This factory manufactures cars.', '이 공장은 자동차를 제조해요.')],
    builds: [build('So far, the results have been good.', '지금까지 결과는 좋았어요.', ['至今', '结果', '都', '很好', '。'], ['智能', '治疗'])],
    fill: fill(['这台', null, '机器人很聪明。'], ['智能'], ['智慧', '志愿者']),
    bubble: P('他们为社区提供治疗服务。', 'Tāmen wèi shèqū tígōng zhìliáo fúwù.', 'They provide treatment services for the community.', '그들은 지역 사회에 치료 서비스를 제공해요.'),
    dialogue: [A('你为什么参加志愿者活动？', 'Nǐ wèishénme cānjiā zhìyuànzhě huódòng?', 'Why do you join volunteer activities?', '왜 자원봉사 활동에 참여해요?'), B('我至今都觉得这是很有智慧的选择。我们帮助病人治疗，也了解了智能设备是怎么制造的。', 'Wǒ zhìjīn dōu juéde zhè shì hěn yǒu zhìhuì de xuǎnzé. Wǒmen bāngzhù bìngrén zhìliáo, yě liǎojiě le zhìnéng shèbèi shì zěnme zhìzào de.', 'Until now I have always felt this was a very wise choice. We helped patients with treatment, and we also learned how smart devices are manufactured.', '지금까지도 이건 아주 지혜로운 선택이었다고 생각해요. 환자들의 치료를 도왔고, 스마트 기기가 어떻게 만들어지는지도 알게 됐어요.')],
    q: g('What did B learn?', 'B는 무엇을 알게 되었나요?'),
    speaks: [speak(['志愿者的智慧令人敬佩。'], 'Zhìyuànzhě de zhìhuì lìng rén jìngpèi.', 'The wisdom of volunteers commands respect.', '자원봉사자의 지혜는 존경스러워요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('智慧', 'wisdom', '지혜'), N('至今', 'so far', '지금까지'), N('治疗', 'to treat', '치료하다'), N('智能', 'intelligence', '지능'), N('志愿者', 'volunteer', '자원봉사자'), N('制造', 'to manufacture', '제조하다')] }] },

  /* 255 */ { week: 255, title: g('Make, China, Chinese nation, intermediate, agency, mid-term', '제작하다, 중화, 중화민족, 중급, 중개, 중기'), chapterTitle: '制作',
    words: [W('制作', 'zhìzuò', 'to make', '제작하다', pos.verb), W('中华', 'Zhōnghuá', 'China', '중화(중국)', pos.noun), W('中华民族', 'Zhōnghuá Mínzú', 'the Chinese nation', '중화민족'), W('中级', 'zhōngjí', 'intermediate', '중급', pos.adj), W('中介', 'zhōngjiè', 'agency', '중개', pos.noun), W('中期', 'zhōngqī', 'mid-term', '중기')],
    listen: [P('我们制作了一个视频。', 'Wǒmen zhìzuò le yí ge shìpín.', 'We made a video.', '우리는 영상 하나를 제작했어요.'), P('中华文化很悠久。', 'Zhōnghuá wénhuà hěn yōujiǔ.', 'Chinese culture has a long history.', '중화 문화는 역사가 깊어요.')],
    builds: [build('I am at the intermediate level.', '저는 중급 수준이에요.', ['我', '是', '中级', '水平', '。'], ['中期', '中介'])],
    fill: fill(['项目进行到', null, '阶段，需要检查。'], ['中期'], ['中级', '中介']),
    bubble: P('中华民族有很多优良传统。', 'Zhōnghuá mínzú yǒu hěn duō yōuliáng chuántǒng.', 'The Chinese nation has many fine traditions.', '중화민족에는 훌륭한 전통이 많아요.'),
    dialogue: [A('你找的房子是通过中介吗？', 'Nǐ zhǎo de fángzi shì tōngguò zhōngjiè ma?', 'Did you find the house through an agency?', '찾은 집은 중개를 통해서 구한 거예요?'), B('是的。中介帮我制作了房屋资料。我的中文现在是中级水平，中期会继续学习中华文化，中华民族的历史也很有意思。', 'Shì de. Zhōngjiè bāng wǒ zhìzuò le fángwū zīliào. Wǒ de Zhōngwén xiànzài shì zhōngjí shuǐpíng, zhōngqī huì jìxù xuéxí Zhōnghuá wénhuà, Zhōnghuá mínzú de lìshǐ yě hěn yǒu yìsi.', 'Yes. The agency helped me make the property documents. My Chinese is now at an intermediate level, and in the mid-term I will keep studying Chinese culture. The history of the Chinese nation is also very interesting.', '네. 중개인이 집 자료를 만들어 줬어요. 제 중국어는 지금 중급 수준이고, 중기에는 중화문화를 계속 공부할 거예요. 중화민족의 역사도 아주 흥미로워요.')],
    q: g('What will B study in the mid-term?', 'B는 중기에 무엇을 공부할 건가요?'),
    speaks: [speak(['我想制作一个中级课程。'], 'Wǒ xiǎng zhìzuò yí ge zhōngjí kèchéng.', 'I want to make an intermediate course.', '중급 과정을 만들고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('制作', 'to make', '제작하다'), N('中华', 'China', '중화(중국)'), N('中华民族', 'the Chinese nation', '중화민족'), N('中级', 'intermediate', '중급'), N('中介', 'agency', '중개'), N('中期', 'mid-term', '중기')] }] },

  /* 256 */ { week: 256, title: g('China and abroad, center, Chinese herbal medicine, traditional Chinese medicine, kind, seed', '중외, 중심, 한약, 한의학, 종류, 씨앗'), chapterTitle: '中外',
    words: [W('中外', 'zhōngwài', 'China and abroad', '중외'), W('中心', 'zhōngxīn', 'center', '중심'), W('中药', 'zhōngyào', 'Chinese herbal medicine', '한약'), W('中医', 'zhōngyī', 'traditional Chinese medicine', '한의학'), W('种类', 'zhǒnglèi', 'kind', '종류'), W('种子', 'zhǒngzi', 'seed', '씨앗')],
    listen: [P('这是中外合作的项目。', 'Zhè shì zhōngwài hézuò de xiàngmù.', 'This is a China-foreign cooperation project.', '이것은 중외 합작 프로젝트예요.'), P('这里是城市的中心。', 'Zhèlǐ shì chéngshì de zhōngxīn.', 'This is the center of the city.', '여기가 도시의 중심이에요.')],
    builds: [build('This kind of seed grows quickly.', '이런 종류의 씨앗은 빨리 자라요.', ['这种', '种子', '长得', '很快', '。'], ['种类', '中药'])],
    fill: fill(['他擅长', null, '，经常给人开药。'], ['中医'], ['中药', '中心']),
    bubble: P('中药有很多种类。', 'Zhōngyào yǒu hěn duō zhǒnglèi.', 'Chinese herbal medicine has many kinds.', '한약에는 종류가 많아요.'),
    dialogue: [A('你为什么去中心医院？', 'Nǐ wèishénme qù zhōngxīn yīyuàn?', 'Why did you go to the central hospital?', '왜 중심 병원에 가셨어요?'), B('我去看中医，中外的医生都有。医生说这种中药的种类很多，还让我收好种子一样的药材。', 'Wǒ qù kàn zhōngyī, zhōngwài de yīshēng dōu yǒu. Yīshēng shuō zhè zhǒng zhōngyào de zhǒnglèi hěn duō, hái ràng wǒ shōu hǎo zhǒngzi yíyàng de yàocái.', 'I went to see a traditional Chinese doctor. There are both Chinese and foreign doctors there. The doctor said there are many kinds of this herbal medicine, and asked me to keep the herbs, which look like seeds, safe.', '한의사에게 진료를 받으러 갔어요. 중외의 의사 모두 있더라고요. 의사 선생님이 이 한약 종류가 아주 많다고 하면서, 씨앗처럼 생긴 약재를 잘 보관하라고 했어요.')],
    q: g('Which doctor did B see?', 'B는 어떤 의사를 만났나요?'),
    speaks: [speak(['中医的治疗方法很有特色。'], 'Zhōngyī de zhìliáo fāngfǎ hěn yǒu tèsè.', 'The treatment methods of Chinese medicine are very distinctive.', '한의학의 치료 방법은 아주 특색 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('中外', 'China and abroad', '중외'), N('中心', 'center', '중심'), N('中药', 'Chinese herbal medicine', '한약'), N('中医', 'traditional Chinese medicine', '한의학'), N('种类', 'kind', '종류'), N('种子', 'seed', '씨앗')] }] },

  /* 257 */ { week: 257, title: g('Major, numerous, weight, plant, anniversary, pig', '중대한, 많은, 무게, 심다, 기념일, 돼지'), chapterTitle: '重大',
    words: [W('重大', 'zhòngdà', 'major', '중대한', pos.adj), W('众多', 'zhòngduō', 'numerous', '많은', pos.adj), W('重量', 'zhòngliàng', 'weight', '무게'), W('种植', 'zhòngzhí', 'to plant', '심다', pos.verb), W('周年', 'zhōunián', 'anniversary', '기념일'), W('猪', 'zhū', 'pig', '돼지')],
    listen: [P('这是一个重大的发现。', 'Zhè shì yí ge zhòngdà de fāxiàn.', 'This is a major discovery.', '이것은 중대한 발견이에요.'), P('农民在农田里种植蔬菜。', 'Nóngmín zài nóngtián lǐ zhòngzhí shūcài.', 'Farmers plant vegetables in the fields.', '농민들이 밭에 채소를 심어요.')],
    builds: [build('There are numerous visitors this year.', '올해는 방문객이 아주 많아요.', ['今年', '的', '参观者', '众多', '。'], ['重量', '周年'])],
    fill: fill(['今天是公司成立十', null, '纪念日。'], ['周年'], ['猪', '重量']),
    bubble: P('这个包的重量很轻。', 'Zhège bāo de zhòngliàng hěn qīng.', 'This bag is very light in weight.', '이 가방은 무게가 아주 가벼워요.'),
    dialogue: [A('公司的周年庆准备得怎么样？', 'Gōngsī de zhōunián qìng zhǔnbèi de zěnmeyàng?', 'How is the anniversary celebration coming along?', '회사 기념 행사는 어떻게 준비하고 있어요?'), B('很顺利。众多员工都来参加了。有一件重大的事，是我们计划在农场种植蔬菜，还准备了一头猪做活动。', 'Hěn shùnlì. Zhòngduō yuángōng dōu lái cānjiā le. Yǒu yí jiàn zhòngdà de shì, shì wǒmen jìhuà zài nóngchǎng zhòngzhí shūcài, hái zhǔnbèi le yì tóu zhū zuò huódòng.', 'It is going very smoothly. Numerous employees have come to take part. There is one major thing: we plan to plant vegetables on the farm, and we also prepared a pig for an event.', '순조로워요. 많은 직원들이 참석했어요. 중요한 일은 농장에 채소를 심는 것이고, 행사를 위해 돼지도 한 마리 준비했어요.')],
    q: g('What did they prepare for the event?', '그들은 행사를 위해 무엇을 준비했나요?'),
    speaks: [speak(['这次周年活动有众多的参与者。'], 'Zhè cì zhōunián huódòng yǒu zhòngduō de cānyùzhě.', 'This anniversary event has numerous participants.', '이번 기념 행사에는 참여자가 아주 많아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('重大', 'major', '중대한'), N('众多', 'numerous', '많은'), N('重量', 'weight', '무게'), N('种植', 'to plant', '심다'), N('周年', 'anniversary', '기념일'), N('猪', 'pig', '돼지')] }] },

  /* 258 */ { week: 258, title: g('Step by step, gradually, bamboo, cook, host, take the initiative', '단계적으로, 점차, 대나무, 삶다, 진행하다, 주도적인'), chapterTitle: '逐步',
    words: [W('逐步', 'zhúbù', 'step by step', '단계적으로', pos.adv), W('逐渐', 'zhújiàn', 'gradually', '점차', pos.adv), W('竹子', 'zhúzi', 'bamboo', '대나무'), W('煮', 'zhǔ', 'to cook', '삶다', pos.verb), W('主持', 'zhǔchí', 'to host', '진행하다', pos.verb), W('主动', 'zhǔdòng', 'proactive', '주도적인', pos.adj)],
    listen: [P('我们要逐步完成这个计划。', 'Wǒmen yào zhúbù wánchéng zhège jìhuà.', 'We will complete this plan step by step.', '우리는 이 계획을 단계적으로 완성할 거예요.'), P('他主持了今天的会议。', 'Tā zhǔchí le jīntiān de huìyì.', 'He hosted today’s meeting.', '그가 오늘 회의를 진행했어요.')],
    builds: [build('He gradually understood the situation.', '그는 점차 상황을 이해했어요.', ['他', '逐渐', '理解', '了', '情况', '。'], ['主动', '竹子'])],
    fill: fill(['请把饺子', null, '十分钟。'], ['煮'], ['竹子', '主动']),
    bubble: P('他总是主动帮助别人。', 'Tā zǒngshì zhǔdòng bāngzhù biérén.', 'He always takes the initiative to help others.', '그는 늘 먼저 나서서 남을 도와요.'),
    dialogue: [A('你们的节目谁来主持？', 'Nǐmen de jiémù shéi lái zhǔchí?', 'Who will host your program?', '프로그램은 누가 진행해요?'), B('我来主持。我会逐步介绍，并逐渐让大家参与进来。我还主动去准备竹子做的装饰，然后煮了一锅茶。', 'Wǒ lái zhǔchí. Wǒ huì zhúbù jièshào, bìng zhújiàn ràng dàjiā cānyù jìnlái. Wǒ hái zhǔdòng qù zhǔnbèi zhúzi zuò de zhuāngshì, ránhòu zhǔ le yì guō chá.', 'I will host. I will introduce things step by step and gradually get everyone involved. I also take the initiative to prepare decorations made of bamboo, and then I cooked a pot of tea.', '제가 진행할게요. 단계적으로 소개하면서 점차 모두가 참여하게 할 거예요. 대나무로 만든 장식도 먼저 준비하고, 차도 한 주전자 끓였어요.')],
    q: g('What did B prepare on their own initiative?', 'B는 스스로 무엇을 준비했나요?'),
    speaks: [speak(['我主动把竹子煮好了。'], 'Wǒ zhǔdòng bǎ zhúzi zhǔ hǎo le.', 'I took the initiative to cook the bamboo.', '제가 먼저 나서서 대나무를 삶아 두었어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('逐步', 'step by step', '단계적으로'), N('逐渐', 'gradually', '점차'), N('竹子', 'bamboo', '대나무'), N('煮', 'to cook', '삶다'), N('主持', 'to host', '진행하다'), N('主动', 'proactive', '주도적인')] }] },
];
