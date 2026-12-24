// HSK 5 exam prep, part B: lessons 11–20 (HSK 3.0 Level 5, words 2061–2120 in list order).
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
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

export const HSK5B: Lesson[] = [
  /* 11 */ { week: 11, title: g('Sign, express and surface', '표지, 표현하다, 겉면'), chapterTitle: '标志',
    words: [W('标志', 'biāozhì', 'sign; symbol', '표지, 상징', pos.noun), W('表达', 'biǎodá', 'to express', '표현하다', pos.verb), W('表面', 'biǎomiàn', 'surface; outward appearance', '겉면, 표면'), W('表明', 'biǎomíng', 'to make clear', '분명히 보여 주다', pos.verb), W('表情', 'biǎoqíng', 'facial expression', '표정'), W('别', 'bié', 'don\'t; other', '~하지 마라, 다른', pos.adv)],
    listen: [P('这是交通标志。', 'Zhè shì jiāotōng biāozhì.', 'This is a traffic sign.', '이것은 교통 표지판이에요.'), P('他的表情很高兴。', 'Tā de biǎoqíng hěn gāoxìng.', 'His facial expression is very happy.', '그의 표정이 아주 기뻐 보여요.')],
    builds: [build('This sign is very clear.', '이 표지는 아주 분명해요.', ['这个标志', '很', '清楚', '。'], ['表达', '别'])],
    fill: fill(['请', null, '你的想法。'], ['表达'], ['表面', '标志']),
    bubble: P('他的表情很高兴。', 'Tā de biǎoqíng hěn gāoxìng.', 'His facial expression is very happy.', '그의 표정이 아주 기뻐 보여요.'),
    dialogue: [A('你为什么不说话？', 'Nǐ wèishénme bù shuōhuà?', 'Why aren\'t you saying anything?', '왜 말이 없어요?'), B('我想表达我的意见，但是表情让大家误会了。表面上看我很生气，别误会。', 'Wǒ xiǎng biǎodá wǒ de yìjiàn, dànshì biǎoqíng ràng dàjiā wùhuì le. Biǎomiàn shang kàn wǒ hěn shēngqì, bié wùhuì.', 'I wanted to express my opinion, but my expression made everyone misunderstand. On the surface I look angry, but please don\'t misunderstand.', '제 의견을 말하고 싶었는데 표정 때문에 다들 오해했어요. 겉으로는 화난 것처럼 보여도 오해하지 마세요.')],
    q: g('What did B want to express?', 'B는 무엇을 표현하고 싶었나요?'),
    speaks: [speak(['我想表达我的意见。'], 'Wǒ xiǎng biǎodá wǒ de yìjiàn.', 'I want to express my opinion.', '제 의견을 표현하고 싶어요.')],
    notes: [{ h: g('Express and show', '표현과 드러냄'), items: [N('表达 / 表明', 'express / make clear', '표현하다 / 분명히 하다'), N('表面', 'surface', '겉면')] }] },

  /* 12 */ { week: 12, title: g('Cake, ward and dial', '과자, 병실, 전화를 걸다'), chapterTitle: '饼',
    words: [W('饼', 'bǐng', 'cake; cookie', '빵, 과자'), W('病房', 'bìngfáng', 'ward; sickroom', '병실'), W('病情', 'bìngqíng', 'patient\'s condition', '병세'), W('拨打', 'bōdǎ', 'to call; to dial', '걸다', pos.verb), W('玻璃', 'bōli', 'glass', '유리'), W('博物馆', 'bówùguǎn', 'museum', '박물관')],
    listen: [P('病房在三楼。', 'Bìngfáng zài sān lóu.', 'The ward is on the third floor.', '병실은 3층에 있어요.'), P('请拨打这个电话。', 'Qǐng bōdǎ zhège diànhuà.', 'Please dial this number.', '이 번호로 전화해 주세요.')],
    builds: [build('This museum is very famous.', '이 박물관은 아주 유명해요.', ['这家', '博物馆', '很', '有名', '。'], ['饼', '玻璃'])],
    fill: fill(['医生说他的', null, '好转了。'], ['病情'], ['饼', '玻璃']),
    bubble: P('病房在三楼。', 'Bìngfáng zài sān lóu.', 'The ward is on the third floor.', '병실은 3층에 있어요.'),
    dialogue: [A('病人怎么样？', 'Bìngrén zěnmeyàng?', 'How is the patient?', '환자는 어때요?'), B('病情好多了。我从病房出来，在博物馆旁边的咖啡馆吃了一块饼。', 'Bìngqíng hǎo duō le. Wǒ cóng bìngfáng chūlái, zài bówùguǎn pángbiān de kāfēiguǎn chī le yí kuài bǐng.', 'The condition is much better. I left the ward and ate a cookie at a café next to the museum.', '병세가 많이 좋아졌어요. 병실에서 나와서 박물관 옆 카페에서 과자를 먹었어요.')],
    q: g('Where did B go after leaving the ward?', 'B는 병실에서 나온 뒤 어디에 갔나요?'),
    speaks: [speak(['病房在三楼。'], 'Bìngfáng zài sān lóu.', 'The ward is on the third floor.', '병실은 3층에 있어요.')],
    notes: [{ h: g('Hospital and museum', '병원과 박물관'), items: [N('病房 / 病情', 'ward / condition', '병실 / 병세'), N('拨打', 'to dial', '걸다')] }] },

  /* 13 */ { week: 13, title: g('Harmful, unfortunate and not serious', '해롭다, 불행하다, 괜찮다'), chapterTitle: '不利',
    words: [W('不利', 'búlì', 'unfavorable', '불리하다', pos.adj), W('不幸', 'búxìng', 'unfortunate', '불행하다', pos.adj), W('不要紧', 'búyàojǐn', 'not serious; never mind', '괜찮다', pos.adj), W('补充', 'bǔchōng', 'to add; to supplement', '보충하다', pos.verb), W('不得了', 'bùdéliǎo', 'terrible; extremely', '대단하다, 엄청나다', pos.adj), W('不符', 'bùfú', 'to not match', '맞지 않다', pos.verb)],
    listen: [P('这对健康不利。', 'Zhè duì jiànkāng búlì.', 'This is bad for your health.', '이것은 건강에 좋지 않아요.'), P('没关系，不要紧。', 'Méi guānxi, bú yàojǐn.', 'It doesn\'t matter, never mind.', '괜찮아요, 아무 일도 아니에요.')],
    builds: [build('Please add some information.', '자료를 조금 보충해 주세요.', ['请', '补充', '一些', '资料', '。'], ['不得了', '不符'])],
    fill: fill(['这个数字与事实', null, '。'], ['不符'], ['不幸', '不利']),
    bubble: P('没关系，不要紧。', 'Méi guānxi, bú yàojǐn.', 'It doesn\'t matter, never mind.', '괜찮아요, 아무 일도 아니에요.'),
    dialogue: [A('你的表格怎么样？', 'Nǐ de biǎogé zěnmeyàng?', 'How is your form?', '표는 어때요?'), B('有一点问题，信息不符。我需要补充一些资料。不要紧。', 'Yǒu yìdiǎn wèntí, xìnxī bù fú. Wǒ xūyào bǔchōng yìxiē zīliào. Bú yàojǐn.', 'There is a small problem, the information does not match. I need to add some material. It\'s not serious.', '조금 문제가 있어요. 정보가 맞지 않아서 자료를 보충해야 해요. 괜찮아요.')],
    q: g('What does B need to add?', 'B는 무엇을 보충해야 하나요?'),
    speaks: [speak(['没关系，', '不要紧。'], 'Méi guānxi, bú yàojǐn.', 'It doesn\'t matter, never mind.', '괜찮아요, 아무 일도 아니에요.')],
    notes: [{ h: g('Not good and not serious', '좋지 않음과 괜찮음'), items: [N('不利', 'unfavorable', '불리하다'), N('不要紧', 'not serious', '괜찮다')] }] },

  /* 14 */ { week: 14, title: g('Bad habit, otherwise and walk', '나쁜 습관, 그렇지 않으면, 걷다'), chapterTitle: '不良',
    words: [W('不良', 'bùliáng', 'bad; harmful', '나쁘다', pos.adj), W('不然', 'bùrán', 'otherwise', '그렇지 않으면', pos.conj), W('步行', 'bùxíng', 'to walk', '걸어가다', pos.verb), W('不足', 'bùzú', 'insufficient', '부족하다', pos.verb), W('才', 'cái', 'only; just', '겨우, 비로소', pos.adv), W('裁判', 'cáipàn', 'referee', '심판')],
    listen: [P('这种习惯不良。', 'Zhè zhǒng xíguàn bùliáng.', 'This kind of habit is bad.', '이런 습관은 좋지 않아요.'), P('我们步行去车站。', 'Wǒmen bùxíng qù chēzhàn.', 'We walk to the station.', '우리는 걸어서 역에 가요.')],
    builds: [build('Hurry up, otherwise you will be late.', '서두르세요, 안 그러면 늦을 거예요.', ['快点', '走', '，不然', '会', '迟到', '。'], ['不足', '裁判'])],
    fill: fill(['这场比赛的', null, '很公正。'], ['裁判'], ['才', '不足']),
    bubble: P('我们步行去车站。', 'Wǒmen bùxíng qù chēzhàn.', 'We walk to the station.', '우리는 걸어서 역에 가요.'),
    dialogue: [A('你们怎么去车站？', 'Nǐmen zěnme qù chēzhàn?', 'How are you going to the station?', '역에는 어떻게 가요?'), B('我们步行去。时间不足，不然就要迟到了。裁判刚才也这么说。', 'Wǒmen bùxíng qù. Shíjiān bùzú, bùrán jiù yào chídào le. Cáipàn gāngcái yě zhème shuō.', 'We are walking. We don\'t have enough time, otherwise we will be late. The referee also said so just now.', '걸어갈 거예요. 시간이 부족해서 안 그러면 늦어요. 심판도 방금 그렇게 말했어요.')],
    q: g('How will they go?', '그들은 어떻게 가나요?'),
    speaks: [speak(['我们步行去车站。'], 'Wǒmen bùxíng qù chēzhàn.', 'We walk to the station.', '우리는 걸어서 역에 가요.')],
    notes: [{ h: g('Time and rules', '시간과 규칙'), items: [N('不然', 'otherwise', '그렇지 않으면'), N('才', 'only; just', '겨우')] }] },

  /* 15 */ { week: 15, title: g('Interview, adopt and colour', '인터뷰하다, 채택하다, 컬러'), chapterTitle: '采访',
    words: [W('采访', 'cǎifǎng', 'to interview', '인터뷰하다', pos.verb), W('采取', 'cǎiqǔ', 'to take (measures)', '취하다', pos.verb), W('彩色', 'cǎisè', 'colour; multicolored', '컬러, 색깔', pos.adj), W('采用', 'cǎiyòng', 'to adopt', '채택하다', pos.verb), W('参考', 'cānkǎo', 'to consult; to refer to', '참고하다', pos.verb), W('餐饮', 'cānyǐn', 'food and beverage', '외식업')],
    listen: [P('记者在采访他。', 'Jìzhě zài cǎifǎng tā.', 'A reporter is interviewing him.', '기자가 그를 인터뷰하고 있어요.'), P('这张照片是彩色的。', 'Zhè zhāng zhàopiàn shì cǎisè de.', 'This photo is in color.', '이 사진은 컬러예요.')],
    builds: [build('We adopted this plan.', '우리는 이 계획을 채택했어요.', ['我们', '采用', '了', '这个', '方案', '。'], ['采访', '彩色'])],
    fill: fill(['请', null, '这份资料。'], ['参考'], ['采访', '彩色']),
    bubble: P('记者在采访他。', 'Jìzhě zài cǎifǎng tā.', 'A reporter is interviewing him.', '기자가 그를 인터뷰하고 있어요.'),
    dialogue: [A('你们的采访怎么样？', 'Nǐmen de cǎifǎng zěnmeyàng?', 'How was your interview?', '인터뷰는 어땠어요?'), B('很顺利。我们采取了新方法，采用彩色照片来介绍餐饮店，还参考了行业数据。', 'Hěn shùnlì. Wǒmen cǎiqǔ le xīn fāngfǎ, cǎiyòng cǎisè zhàopiàn lái jièshào cānyǐndiàn, hái cānkǎo le hángyè shùjù.', 'It went smoothly. We took a new approach, used color photos to introduce restaurants, and also referred to industry data.', '순조로웠어요. 새로운 방법을 택해서 컬러 사진으로 음식점을 소개했고, 업계 데이터도 참고했어요.')],
    q: g('What did they use in the report?', '보고서에는 무엇을 사용했나요?'),
    speaks: [speak(['记者在采访他。'], 'Jìzhě zài cǎifǎng tā.', 'A reporter is interviewing him.', '기자가 그를 인터뷰하고 있어요.')],
    notes: [{ h: g('Interview and reference', '인터뷰와 참고'), items: [N('采用', 'to adopt', '채택하다'), N('参考', 'to consult', '참고하다')] }] },

  /* 16 */ { week: 16, title: g('Take part, hide and test', '참여하다, 숨기다, 테스트하다'), chapterTitle: '参与',
    words: [W('参与', 'cānyù', 'to take part in', '참여하다', pos.verb), W('藏', 'cáng', 'to hide', '숨기다', pos.verb), W('操作', 'cāozuò', 'to operate', '조작하다', pos.verb), W('册', 'cè', 'measure word for volumes', '권(책)', pos.mw), W('测', 'cè', 'to measure; to test', '측정하다', pos.verb), W('测试', 'cèshì', 'to test', '테스트하다', pos.verb)],
    listen: [P('欢迎大家参与。', 'Huānyíng dàjiā cānyù.', 'Everyone is welcome to take part.', '모두 참여를 환영해요.'), P('请测试一下这个软件。', 'Qǐng cèshì yíxià zhège ruǎnjiàn.', 'Please test this software.', '이 소프트웨어를 한번 테스트해 주세요.')],
    builds: [build('Please operate it according to the instructions.', '설명서에 따라 조작해 주세요.', ['请', '按照', '说明', '操作', '。'], ['藏', '测'])],
    fill: fill(['这本书分为三', null, '。'], ['册'], ['藏', '测']),
    bubble: P('请测试一下这个软件。', 'Qǐng cèshì yíxià zhège ruǎnjiàn.', 'Please test this software.', '이 소프트웨어를 한번 테스트해 주세요.'),
    dialogue: [A('你参与了测试吗？', 'Nǐ cānyù le cèshì ma?', 'Did you take part in the test?', '테스트에 참여했어요?'), B('参与了。我负责操作机器，测试很顺利。那本说明书我藏在抽屉里了。', 'Cānyù le. Wǒ fùzé cāozuò jīqì, cèshì hěn shùnlì. Nà běn shuōmíngshū wǒ cáng zài chōuti lǐ le.', 'Yes, I did. I was in charge of operating the machine, and the test went smoothly. I hid that manual in the drawer.', '네, 참여했어요. 기계 조작을 맡았고 테스트는 순조로웠어요. 그 설명서는 서랍에 숨겨 두었어요.')],
    q: g('What did B do?', 'B는 무엇을 했나요?'),
    speaks: [speak(['欢迎大家参与。'], 'Huānyíng dàjiā cānyù.', 'Everyone is welcome to take part.', '모두 참여를 환영해요.')],
    notes: [{ h: g('Take part and test', '참여와 테스트'), items: [N('参与', 'take part', '참여하다'), N('测试 / 操作', 'test / operate', '테스트 / 조작')] }] },

  /* 17 */ { week: 17, title: g('Once, difference and fork', '예전에, 차이, 포크'), chapterTitle: '曾',
    words: [W('曾', 'céng', 'once; ever', '일찍이', pos.adv), W('曾经', 'céngjīng', 'once; at one time', '예전에', pos.adv), W('插', 'chā', 'to insert', '꽂다', pos.verb), W('差别', 'chābié', 'difference', '차이'), W('差距', 'chājù', 'gap', '격차'), W('叉子', 'chāzi', 'fork', '포크')],
    listen: [P('我曾经去过北京。', 'Wǒ céngjīng qù guo Běijīng.', 'I have been to Beijing before.', '저는 베이징에 가 본 적이 있어요.'), P('叉子在桌子上。', 'Chāzi zài zhuōzi shàng.', 'The fork is on the table.', '포크는 탁자 위에 있어요.')],
    builds: [build('I once studied Chinese.', '저는 예전에 중국어를 공부한 적이 있어요.', ['我', '曾经', '学过', '中文', '。'], ['差别', '叉子'])],
    fill: fill(['两者之间有很大的', null, '。'], ['差别'], ['差距', '插']),
    bubble: P('我曾经去过北京。', 'Wǒ céngjīng qù guo Běijīng.', 'I have been to Beijing before.', '저는 베이징에 가 본 적이 있어요.'),
    dialogue: [A('你以前吃过这种饭吗？', 'Nǐ yǐqián chī guo zhè zhǒng fàn ma?', 'Have you eaten this kind of food before?', '이런 음식 먹어 본 적 있어요?'), B('我曾经在这家餐厅吃过。用叉子和用筷子差别很大，我还是更喜欢筷子。', 'Wǒ céngjīng zài zhè jiā cāntīng chī guo. Yòng chāzi hé yòng kuàizi chābié hěn dà, wǒ háishi gèng xǐhuan kuàizi.', 'I have eaten at this restaurant before. Using a fork and using chopsticks are very different, and I still prefer chopsticks.', '이 식당에서 먹어 본 적이 있어요. 포크와 젓가락은 차이가 커요. 그래도 젓가락이 더 좋아요.')],
    q: g('What does B prefer?', 'B는 무엇을 더 좋아하나요?'),
    speaks: [speak(['我曾经去过北京。'], 'Wǒ céngjīng qù guo Běijīng.', 'I have been to Beijing before.', '저는 베이징에 가 본 적이 있어요.')],
    notes: [{ h: g('Before and difference', '예전과 차이'), items: [N('曾经', 'once', '예전에'), N('差别 / 差距', 'difference / gap', '차이 / 격차')] }] },

  /* 18 */ { week: 18, title: g('Insert, product and strength', '꽂다, 제품, 장점'), chapterTitle: '拆',
    words: [W('拆', 'chāi', 'to tear open', '뜯다', pos.verb), W('产', 'chǎn', 'to produce', '생산하다', pos.verb), W('产量', 'chǎnliàng', 'output', '생산량'), W('产品', 'chǎnpǐn', 'product; goods', '제품'), W('产业', 'chǎnyè', 'industry', '산업'), W('长处', 'chángchù', 'strong point', '장점')],
    listen: [P('请拆一下包装。', 'Qǐng chāi yíxià bāozhuāng.', 'Please open the packaging.', '포장을 한번 뜯어 주세요.'), P('这家工厂的产品很好。', 'Zhè jiā gōngchǎng de chǎnpǐn hěn hǎo.', 'This factory\'s products are very good.', '이 공장의 제품은 아주 좋아요.')],
    builds: [build('This product is very good.', '이 제품은 아주 좋아요.', ['这个', '产品', '很好', '。'], ['产量', '产业'])],
    fill: fill(['今年', null, '增加了很多。'], ['产量'], ['长处', '拆']),
    bubble: P('这家工厂的产品很好。', 'Zhè jiā gōngchǎng de chǎnpǐn hěn hǎo.', 'This factory\'s products are very good.', '이 공장의 제품은 아주 좋아요.'),
    dialogue: [A('这个产业怎么样？', 'Zhège chǎnyè zěnmeyàng?', 'How is this industry doing?', '이 산업은 어때요?'), B('发展很快。产品质量也有长处。今年产量增加了很多，我们要拆掉旧机器。', 'Fāzhǎn hěn kuài. Chǎnpǐn zhìliàng yě yǒu chángchù. Jīnnián chǎnliàng zēngjiā le hěn duō, wǒmen yào chāidiào jiù jīqì.', 'It is developing quickly. Our products also have strong points. Output increased a lot this year, and we are going to take apart the old machines.', '빨리 발전하고 있어요. 제품에도 장점이 있어요. 올해 생산량이 많이 늘어서 낡은 기계를 뜯어낼 거예요.')],
    q: g('What is increasing this year?', '올해 무엇이 늘었나요?'),
    speaks: [speak(['这家工厂的产品很好。'], 'Zhè jiā gōngchǎng de chǎnpǐn hěn hǎo.', 'This factory\'s products are very good.', '이 공장의 제품은 아주 좋아요.')],
    notes: [{ h: g('Produce and industry', '생산과 산업'), items: [N('产量 / 产品', 'output / product', '생산량 / 제품'), N('长处', 'strong point', '장점')] }] },

  /* 19 */ { week: 19, title: g('Length, long-lasting and common sense', '길이, 오래가다, 상식'), chapterTitle: '长度',
    words: [W('长度', 'chángdù', 'length', '길이'), W('长久', 'chángjiǔ', 'long-lasting', '오래가다', pos.adj), W('长期', 'chángqī', 'long-term', '장기적인', pos.adj), W('常识', 'chángshí', 'common sense', '상식'), W('尝试', 'chángshì', 'to try', '시도하다', pos.verb), W('长途', 'chángtú', 'long distance', '장거리', pos.adj)],
    listen: [P('他们的友谊很长久。', 'Tāmen de yǒuyì hěn chángjiǔ.', 'Their friendship is long-lasting.', '그들의 우정은 오래갑니다.'), P('我想尝试一下这道菜。', 'Wǒ xiǎng chángshì yíxià zhè dào cài.', 'I want to try this dish.', '이 요리를 한번 시도해 보고 싶어요.')],
    builds: [build('This is a long-distance trip.', '이것은 장거리 여행이에요.', ['这是', '一次', '长途', '旅行', '。'], ['常识', '长期'])],
    fill: fill(['这是一般的', null, '。'], ['常识'], ['长久', '尝试']),
    bubble: P('我想尝试一下这道菜。', 'Wǒ xiǎng chángshì yíxià zhè dào cài.', 'I want to try this dish.', '이 요리를 한번 시도해 보고 싶어요.'),
    dialogue: [A('你们以后打算做什么？', 'Nǐmen yǐhòu dǎsuan zuò shénme?', 'What are you planning to do later?', '앞으로 무엇을 할 계획이에요?'), B('我想尝试长途旅行。长期的计划很重要，友谊也要长久。', 'Wǒ xiǎng chángshì chángtú lǚxíng. Chángqī de jìhuà hěn zhòngyào, yǒuyì yě yào chángjiǔ.', 'I want to try a long-distance trip. Long-term plans are important, and friendship should last too.', '장거리 여행을 해 보고 싶어요. 장기 계획도 중요하고, 우정도 오래가야죠.')],
    q: g('What does B want to try?', 'B는 무엇을 시도하고 싶나요?'),
    speaks: [speak(['我想尝试一下这道菜。'], 'Wǒ xiǎng chángshì yíxià zhè dào cài.', 'I want to try this dish.', '이 요리를 한번 시도해 보고 싶어요.')],
    notes: [{ h: g('Long and lasting', '길고 오래감'), items: [N('长久 / 长期', 'long-lasting / long-term', '오래가는 / 장기적인'), N('尝试', 'to try', '시도하다')] }] },

  /* 20 */ { week: 20, title: g('Far-reaching, place and super', '장기적인, 장소, 초(超)'), chapterTitle: '长远',
    words: [W('长远', 'chángyuǎn', 'long-term', '먼 미래의', pos.adj), W('场所', 'chǎngsuǒ', 'place; venue', '장소'), W('超', 'chāo', 'to exceed', '넘다', pos.verb), W('超出', 'chāochū', 'to exceed', '넘어서다', pos.verb), W('超级', 'chāojí', 'super; ultra', '초(超)~, 매우', pos.adj), W('超速', 'chāosù', 'to speed', '과속하다', pos.verb)],
    listen: [P('我们要有长远的计划。', 'Wǒmen yào yǒu chángyuǎn de jìhuà.', 'We need a long-term plan.', '우리는 장기적인 계획이 필요해요.'), P('这里是一个公共场所。', 'Zhèlǐ shì yí ge gōnggòng chǎngsuǒ.', 'This is a public place.', '이곳은 공공장소예요.')],
    builds: [build('Please don\'t speed while driving.', '운전할 때 과속하지 마세요.', ['不要', '超速', '开车', '。'], ['超出', '超级'])],
    fill: fill(['这个方案', null, '我们的预算。'], ['超出'], ['超级', '长远']),
    bubble: P('这里是一个公共场所。', 'Zhèlǐ shì yí ge gōnggòng chǎngsuǒ.', 'This is a public place.', '이곳은 공공장소예요.'),
    dialogue: [A('为什么要慢慢开车？', 'Wèishénme yào mànmān kāichē?', 'Why do you have to drive slowly?', '왜 천천히 운전해야 해요?'), B('路上有警察，不能超速。这里是学校附近的场所，要有长远的安全意识。', 'Lùshang yǒu jǐngchá, bù néng chāosù. Zhèlǐ shì xuéxiào fùjìn de chǎngsuǒ, yào yǒu chángyuǎn de ānquán yìshí.', 'There are police on the road, so you can\'t speed. This is a place near a school, so we need a long-term sense of safety.', '길에 경찰이 있어서 과속하면 안 돼요. 여기는 학교 근처라서 장기적인 안전 의식이 필요해요.')],
    q: g('Why must B drive slowly?', 'B는 왜 천천히 운전해야 하나요?'),
    speaks: [speak(['不要超速', '开车。'], 'Bùyào chāosù kāichē.', 'Don\'t speed while driving.', '운전할 때 과속하지 마세요.')],
    notes: [{ h: g('Exceed and place', '넘음과 장소'), items: [N('超速', 'to speed', '과속하다'), N('长远', 'long-term', '장기적인')] }] },
];
