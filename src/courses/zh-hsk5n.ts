// HSK 5 exam prep, part N: lessons 135–144 (HSK 3.0 Level 5, words 2799–2858 in list order).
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

export const HSK5N: Lesson[] = [
  /* 135 */ { week: 135, title: g('Age, New Year’s Eve dinner, read aloud', '나이, 설날 전날 저녁, 낭독하다'), chapterTitle: '年纪',
    words: [W('年纪', 'niánjì', 'age', '나이'), W('年夜饭', 'niányèfàn', 'New Year’s Eve dinner', '설날 전날 저녁 식사'), W('念', 'niàn', 'to read aloud', '낭독하다', pos.verb), W('牛仔裤', 'niúzǎikù', 'jeans', '청바지'), W('浓', 'nóng', 'thick, strong', '진한', pos.adj), W('农民', 'nóngmín', 'farmer', '농부')],
    listen: [P('他年纪不大。', 'Tā niánjì bú dà.', 'He is not very old.', '그는 나이가 많지 않아요.'), P('我们一起吃年夜饭。', 'Wǒmen yìqǐ chī niányèfàn.', 'We eat the New Year’s Eve dinner together.', '우리는 함께 설날 전날 저녁을 먹어요.')],
    builds: [build('This coffee is very strong.', '이 커피는 아주 진해요.', ['这杯', '咖啡', '很', '浓', '。'], ['牛仔裤', '农民'])],
    fill: fill(['我买了一条新的', null, '。'], ['牛仔裤'], ['浓', '念']),
    bubble: P('请你念一下这段话。', 'Qǐng nǐ niàn yíxià zhè duàn huà.', 'Please read this passage aloud.', '이 글을 소리 내어 읽어 주세요.'),
    dialogue: [A('你的年纪比我小吧？', 'Nǐ de niánjì bǐ wǒ xiǎo ba?', 'You are younger than me, right?', '저보다 어리시죠?'), B('是的。年夜饭那天，我穿着牛仔裤去我奶奶家，她念了一首诗给我听。', 'Shì de. Niányèfàn nà tiān, wǒ chuānzhe niúzǎikù qù wǒ nǎinai jiā, tā niàn le yì shǒu shī gěi wǒ tīng.', 'Yes. On New Year’s Eve, I went to my grandmother’s house in jeans, and she read a poem aloud for me.', '네. 설날 전날에 청바지를 입고 할머니 댁에 갔는데, 할머니가 시를 한 편 낭독해 주셨어요.')],
    q: g('What did the grandmother do?', '할머니는 무엇을 했나요?'),
    speaks: [speak(['我的年纪还小，但我很想学习。'], 'Wǒ de niánjì hái xiǎo, dàn wǒ hěn xiǎng xuéxí.', 'I am still young, but I really want to learn.', '저는 아직 어리지만 배우고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('年纪', 'age', '나이'), N('年夜饭', 'New Year’s Eve dinner', '설날 전날 저녁 식사'), N('念', 'to read aloud', '낭독하다'), N('牛仔裤', 'jeans', '청바지'), N('浓', 'thick, strong', '진한'), N('农民', 'farmer', '농부')] }] },

  /* 136 */ { week: 136, title: g('Agriculture, woman, Europe', '농업, 여성, 유럽'), chapterTitle: '农业',
    words: [W('农业', 'nóngyè', 'agriculture', '농업'), W('女子', 'nǚzǐ', 'woman', '여성'), W('哦', 'ò', 'oh', '아, 오', pos.interj), W('欧洲', 'Ōuzhōu', 'Europe', '유럽'), W('偶然', 'ǒurán', 'by chance', '우연히', pos.adv), W('拍摄', 'pāishè', 'to shoot (film)', '촬영하다', pos.verb)],
    listen: [P('农业是国家的基础。', 'Nóngyè shì guójiā de jīchǔ.', 'Agriculture is the foundation of a country.', '농업은 나라의 기초예요.'), P('我偶然遇到了老朋友。', 'Wǒ ǒurán yùdào le lǎo péngyou.', 'I ran into an old friend by chance.', '우연히 옛 친구를 만났어요.')],
    builds: [build('We went to Europe last year.', '우리는 작년에 유럽에 갔어요.', ['我们', '去年', '去过', '欧洲', '。'], ['农业', '拍摄'])],
    fill: fill(['这部电影在北京', null, '。'], ['拍摄'], ['偶然', '女子']),
    bubble: P('哦，原来是这样。', 'Ò, yuánlái shì zhèyàng.', 'Oh, so that’s how it is.', '아, 그랬구나.'),
    dialogue: [A('你为什么研究农业？', 'Nǐ wèishénme yánjiū nóngyè?', 'Why do you study agriculture?', '왜 농업을 연구하세요?'), B('偶然的机会，我在欧洲看到一位女子拍摄的纪录片，哦，我就被吸引了。', 'Ǒurán de jīhuì, wǒ zài Ōuzhōu kàndào yí wèi nǚzǐ pāishè de jìlùpiàn, ò, wǒ jiù bèi xīyǐn le.', 'By chance, I saw a documentary shot by a woman in Europe. Oh, I was drawn in right away.', '우연한 계기로 유럽에서 한 여성이 촬영한 다큐멘터리를 봤는데, 아, 바로 빠져들었어요.')],
    q: g('Where did B see the documentary?', 'B는 다큐멘터리를 어디서 봤나요?'),
    speaks: [speak(['农业是我最感兴趣的领域。'], 'Nóngyè shì wǒ zuì gǎn xìngqù de lǐngyù.', 'Agriculture is the field I am most interested in.', '농업은 제가 가장 관심 있는 분야예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('农业', 'agriculture', '농업'), N('女子', 'woman', '여성'), N('哦', 'oh', '아, 오'), N('欧洲', 'Europe', '유럽'), N('偶然', 'by chance', '우연히'), N('拍摄', 'to shoot (film)', '촬영하다')] }] },

  /* 137 */ { week: 137, title: g('Arrange, send, police station', '배열하다, 파견하다, 파출소'), chapterTitle: '排列',
    words: [W('排列', 'páiliè', 'to arrange', '배열하다', pos.verb), W('派', 'pài', 'to send', '파견하다', pos.verb), W('派出所', 'pàichūsuǒ', 'police station', '파출소'), W('跑道', 'pǎodào', 'runway, track', '활주로, 트랙'), W('赔', 'péi', 'to compensate', '배상하다', pos.verb), W('陪伴', 'péibàn', 'to accompany', '동반하다', pos.verb)],
    listen: [P('请按顺序排列。', 'Qǐng àn shùnxù páiliè.', 'Please arrange them in order.', '순서대로 배열해 주세요.'), P('他被派到上海工作。', 'Tā bèi pài dào Shànghǎi gōngzuò.', 'He was sent to work in Shanghai.', '그는 상하이에 파견되어 일해요.')],
    builds: [build('Please arrange these books neatly.', '이 책들을 가지런히 배열해 주세요.', ['请', '把', '这些', '书', '排列', '整齐', '。'], ['派出所', '赔'])],
    fill: fill(['我的弟弟需要有人', null, '他去医院。'], ['陪伴'], ['跑道', '派出所']),
    bubble: P('他去派出所报了案。', 'Tā qù pàichūsuǒ bào le àn.', 'He went to the police station to report a case.', '그는 파출소에 신고하러 갔어요.'),
    dialogue: [A('你的钱包找到了吗？', 'Nǐ de qiánbāo zhǎo dào le ma?', 'Did you find your wallet?', '지갑 찾았어요?'), B('没有。我去派出所报了案，他们说会派人帮我找，还会赔偿损失。', 'Méiyǒu. Wǒ qù pàichūsuǒ bào le àn, tāmen shuō huì pài rén bāng wǒ zhǎo, hái huì péicháng sǔnshī.', 'No. I went to the police station to report it. They said they would send someone to help me look, and they would also compensate me for the loss.', '아니요. 파출소에 신고했는데, 사람을 보내서 찾아 준다고 했고, 손해도 배상해 준다고 했어요.')],
    q: g('What did the police station say they would do?', '파출소는 무엇을 하겠다고 했나요?'),
    speaks: [speak(['请排列好队伍，陪我一起等。'], 'Qǐng páiliè hǎo duìwu, péi wǒ yìqǐ děng.', 'Please line up and wait with me.', '줄을 맞춰 서서 저와 같이 기다려 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('排列', 'to arrange', '배열하다'), N('派', 'to send', '파견하다'), N('派出所', 'police station', '파출소'), N('跑道', 'runway, track', '활주로, 트랙'), N('赔', 'to compensate', '배상하다'), N('陪伴', 'to accompany', '동반하다')] }] },

  /* 138 */ { week: 138, title: g('Train, cultivate, match', '훈련하다, 기르다, 배합하다'), chapterTitle: '培训',
    words: [W('培训', 'péixùn', 'to train', '훈련하다', pos.verb), W('培养', 'péiyǎng', 'to cultivate', '기르다', pos.verb), W('配', 'pèi', 'to match', '어울리다', pos.verb), W('配合', 'pèihé', 'to cooperate', '협력하다', pos.verb), W('配送', 'pèisòng', 'to deliver', '배송하다', pos.verb), W('盆', 'pén', 'basin, pot', '대야, 화분')],
    listen: [P('公司要对员工进行培训。', 'Gōngsī yào duì yuángōng jìnxíng péixùn.', 'The company will train its employees.', '회사는 직원들을 교육할 예정이에요.'), P('请我们好好配合。', 'Qǐng wǒmen hǎohao pèihé.', 'Please let us cooperate well.', '우리가 잘 협력하도록 해 주세요.')],
    builds: [build('They deliver food to homes every day.', '그들은 매일 집으로 음식을 배송해요.', ['他们', '每天', '配送', '食物', '到', '家里', '。'], ['盆', '培养'])],
    fill: fill(['这盆花需要', null, '照顾。'], ['培养'], ['配合', '配送']),
    bubble: P('我们需要更多的配合。', 'Wǒmen xūyào gèng duō de pèihé.', 'We need more cooperation.', '우리는 더 많은 협력이 필요해요.'),
    dialogue: [A('新员工的培训怎么样？', 'Xīn yuángōng de péixùn zěnmeyàng?', 'How is the training for new employees?', '신입 직원 교육은 어때요?'), B('很好。大家配合得很好，经理说要培养我们的团队能力。', 'Hěn hǎo. Dàjiā pèihé de hěn hǎo, jīnglǐ shuō yào péiyǎng wǒmen de tuánduì nénglì.', 'Very good. Everyone cooperates well, and the manager says they want to develop our team’s ability.', '아주 좋아요. 다들 잘 협력하고 있고, 팀장님이 우리 팀의 역량을 키우고 싶다고 하셨어요.')],
    q: g('What does the manager want to do?', '팀장님은 무엇을 하고 싶어 하나요?'),
    speaks: [speak(['我们要培养好的习惯。'], 'Wǒmen yào péiyǎng hǎo de xíguàn.', 'We must cultivate good habits.', '우리는 좋은 습관을 길러야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('培训', 'to train', '훈련하다'), N('培养', 'to cultivate', '기르다'), N('配', 'to match', '어울리다'), N('配合', 'to cooperate', '협력하다'), N('配送', 'to deliver', '배송하다'), N('盆', 'basin, pot', '대야, 화분')] }] },

  /* 139 */ { week: 139, title: g('Touch, run into, approve', '부딪히다, 우연히 만나다, 승인하다'), chapterTitle: '碰',
    words: [W('碰', 'pèng', 'to bump, touch', '부딪치다', pos.verb), W('碰见', 'pèngjiàn', 'to run into', '우연히 만나다', pos.verb), W('批', 'pī', 'batch', '무더기, 묶음', pos.mw), W('批评', 'pīpíng', 'to criticize', '비판하다', pos.verb), W('批准', 'pīzhǔn', 'to approve', '승인하다', pos.verb), W('匹', 'pǐ', 'measure word for horses, cloth', '필(말, 천 세는 단위)', pos.mw)],
    listen: [P('我在街上碰见了老同学。', 'Wǒ zài jiē shàng pèngjiàn le lǎo tóngxué.', 'I ran into an old classmate on the street.', '거리에서 옛 동창을 우연히 만났어요.'), P('经理批准了我的申请。', 'Jīnglǐ pīzhǔn le wǒ de shēnqǐng.', 'The manager approved my application.', '팀장님이 제 신청을 승인해 주셨어요.')],
    builds: [build('The office approved the plan.', '사무실이 그 계획을 승인했어요.', ['办公室', '批准', '了', '这个', '计划', '。'], ['碰见', '匹'])],
    fill: fill(['请不要', null, '桌子上的东西。'], ['碰'], ['批准', '碰见']),
    bubble: P('我们碰到了一个问题。', 'Wǒmen pèng dào le yí ge wèntí.', 'We ran into a problem.', '우리는 문제에 부딪혔어요.'),
    dialogue: [A('你的报告通过了吗？', 'Nǐ de bàogào tōngguò le ma?', 'Was your report approved?', '보고서 통과됐어요?'), B('通过了！我本来担心经理会批评，结果碰见他时，他就批准了。', 'Tōngguò le! Wǒ běnlái dānxīn jīnglǐ huì pīpíng, jiéguǒ pèngjiàn tā shí, tā jiù pīzhǔn le.', 'It passed! I was worried the manager would criticize it, but when I ran into him, he approved it right away.', '통과됐어요! 팀장님이 비판하실까 봐 걱정했는데, 우연히 마주쳤더니 바로 승인해 주셨어요.')],
    q: g('What happened when B ran into the manager?', 'B가 팀장님을 마주쳤을 때 무슨 일이 있었나요?'),
    speaks: [speak(['请批准我的请假。'], 'Qǐng pīzhǔn wǒ de qǐngjià.', 'Please approve my leave request.', '제 휴가 신청을 승인해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('碰', 'to bump, touch', '부딪치다'), N('碰见', 'to run into', '우연히 만나다'), N('批', 'batch', '무더기, 묶음'), N('批评', 'to criticize', '비판하다'), N('批准', 'to approve', '승인하다'), N('匹', 'measure word for horses, cloth', '필(말, 천 세는 단위)')] }] },

  /* 140 */ { week: 140, title: g('Cheat, spell, brand', '속이다, 맞추다, 브랜드'), chapterTitle: '骗',
    words: [W('骗', 'piàn', 'to cheat', '속이다', pos.verb), W('拼', 'pīn', 'to put together', '조합하다', pos.verb), W('拼音', 'pīnyīn', 'pinyin', '병음'), W('品', 'pǐn', 'product', '물품', pos.noun), W('品牌', 'pǐnpái', 'brand', '브랜드'), W('品质', 'pǐnzhì', 'quality', '품질')],
    listen: [P('小心，别被骗了。', 'Xiǎoxīn, bié bèi piàn le.', 'Be careful, don’t get cheated.', '조심해요, 속지 마세요.'), P('请用拼音写出这个字。', 'Qǐng yòng pīnyīn xiěchū zhège zì.', 'Please write this character with pinyin.', '이 글자를 병음으로 써 주세요.')],
    builds: [build('This brand has very good quality.', '이 브랜드는 품질이 아주 좋아요.', ['这个', '品牌', '的', '品质', '很好', '。'], ['拼音', '骗'])],
    fill: fill(['我们学习', null, '来认字。'], ['拼音'], ['品牌', '骗']),
    bubble: P('这件商品的品质很高。', 'Zhè jiàn shāngpǐn de pǐnzhì hěn gāo.', 'The quality of this product is very high.', '이 상품의 품질은 아주 높아요.'),
    dialogue: [A('你买的包是真的吗？', 'Nǐ mǎi de bāo shì zhēn de ma?', 'Is the bag you bought genuine?', '산 가방 진품이에요?'), B('我差点被骗了。后来我用拼音查了品牌名，才发现品质不对。', 'Wǒ chàdiǎn bèi piàn le. Hòulái wǒ yòng pīnyīn chá le pǐnpái míng, cái fāxiàn pǐnzhì bú duì.', 'I almost got cheated. Later I looked up the brand name using pinyin, and only then did I find the quality was wrong.', '거의 속을 뻔했어요. 나중에 병음으로 브랜드 이름을 검색해 보고서야 품질이 이상하다는 걸 알았어요.')],
    q: g('How did B find out the bag was not right?', 'B는 가방이 이상하다는 걸 어떻게 알았나요?'),
    speaks: [speak(['这个品牌的品质很稳定。'], 'Zhège pǐnpái de pǐnzhì hěn wěndìng.', 'This brand’s quality is very stable.', '이 브랜드는 품질이 아주 안정적이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('骗', 'to cheat', '속이다'), N('拼', 'to put together', '조합하다'), N('拼音', 'pinyin', '병음'), N('品', 'product', '물품'), N('品牌', 'brand', '브랜드'), N('品质', 'quality', '품질')] }] },

  /* 141 */ { week: 141, title: g('Variety, hire, flat, safe', '품종, 초빙하다, 평평하다, 안전하다'), chapterTitle: '品种',
    words: [W('品种', 'pǐnzhǒng', 'variety', '품종'), W('聘请', 'pìnqǐng', 'to hire', '초빙하다', pos.verb), W('平', 'píng', 'flat', '평평한', pos.adj), W('评', 'píng', 'to evaluate', '평가하다', pos.verb), W('凭', 'píng', 'based on', '근거하여', pos.prep), W('平安', 'píngān', 'safe', '평안한', pos.adj)],
    listen: [P('这个品种的苹果很甜。', 'Zhège pǐnzhǒng de píngguǒ hěn tián.', 'This variety of apple is very sweet.', '이 품종의 사과는 아주 달아요.'), P('公司聘请了一位专家。', 'Gōngsī pìnqǐng le yí wèi zhuānjiā.', 'The company hired an expert.', '회사는 전문가를 초빙했어요.')],
    builds: [build('The road is very flat.', '길이 아주 평평해요.', ['这条', '路', '很', '平', '。'], ['凭', '评'])],
    fill: fill(['大家一起', null, '这个方案。'], ['评'], ['平', '凭']),
    bubble: P('祝你一路平安。', 'Zhù nǐ yílù píng’ān.', 'Wishing you a safe journey.', '가시는 길 평안하시길 바랍니다.'),
    dialogue: [A('你们为什么聘请他？', 'Nǐmen wèishénme pìnqǐng tā?', 'Why did you hire him?', '왜 그분을 초빙했어요?'), B('凭他的经验。这个品种的研究，他做得很好，大家都评价他很专业。', 'Píng tā de jīngyàn. Zhège pǐnzhǒng de yánjiū, tā zuò de hěn hǎo, dàjiā dōu píngjià tā hěn zhuānyè.', 'Based on his experience. His research on this variety is excellent, and everyone rates him as very professional.', '그분의 경험을 보고요. 이 품종 연구를 아주 잘해서, 모두 그분을 아주 전문적이라고 평가해요.')],
    q: g('What is the basis for hiring him?', '그분을 초빙한 근거는 무엇인가요?'),
    speaks: [speak(['祝你平安健康。'], 'Zhù nǐ píng’ān jiànkāng.', 'Wishing you safety and good health.', '평안하시고 건강하시길 바랍니다.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('品种', 'variety', '품종'), N('聘请', 'to hire', '초빙하다'), N('平', 'flat', '평평한'), N('评', 'to evaluate', '평가하다'), N('凭', 'based on', '근거하여'), N('平安', 'safe', '평안한')] }] },

  /* 142 */ { week: 142, title: g('Balance, evaluate, rely on, calm, average, screen', '균형, 평가하다, 의지하다, 고요하다, 평균, 화면'), chapterTitle: '平衡',
    words: [W('平衡', 'pínghéng', 'balance', '균형'), W('评价', 'píngjià', 'to evaluate', '평가하다', pos.verb), W('凭借', 'píngjiè', 'to rely on', '~에 의지하다', pos.verb), W('平静', 'píngjìng', 'calm', '차분한', pos.adj), W('平均', 'píngjūn', 'average', '평균', pos.adj), W('屏幕', 'píngmù', 'screen', '화면')],
    listen: [P('生活要有平衡。', 'Shēnghuó yào yǒu pínghéng.', 'Life needs balance.', '삶에는 균형이 필요해요.'), P('他的心情很平静。', 'Tā de xīnqíng hěn píngjìng.', 'His mood is very calm.', '그의 마음은 아주 차분해요.')],
    builds: [build('The average score is high.', '평균 점수가 높아요.', ['平均', '分数', '很', '高', '。'], ['屏幕', '凭借'])],
    fill: fill(['请看一下电脑的', null, '。'], ['屏幕'], ['平衡', '平静']),
    bubble: P('他凭借努力取得了成功。', 'Tā píngjiè nǔlì qǔdé le chénggōng.', 'He succeeded by relying on his effort.', '그는 노력에 힘입어 성공했어요.'),
    dialogue: [A('你在看什么？', 'Nǐ zài kàn shénme?', 'What are you looking at?', '뭘 보고 있어요?'), B('我在看屏幕上的评价。凭借这些数据，平均分数很高，我的心情也很平静。','Wǒ zài kàn píngmù shàng de píngjià. Píngjiè zhèxiē shùjù, píngjūn fēnshù hěn gāo, wǒ de xīnqíng yě hěn píngjìng.','I am looking at the reviews on the screen. Relying on this data, the average score is high, and I feel very calm.','화면에 있는 평가를 보고 있어요. 이 데이터에 의지하면 평균 점수가 높고, 마음도 아주 차분해요.')],
    q: g('What is B looking at?', 'B는 무엇을 보고 있나요?'),
    speaks: [speak(['保持平衡，心情会更平静。'], 'Bǎochí pínghéng, xīnqíng huì gèng píngjìng.', 'Keep your balance and your mind will be calmer.', '균형을 유지하면 마음이 더 차분해져요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('平衡', 'balance', '균형'), N('评价', 'to evaluate', '평가하다'), N('凭借', 'to rely on', '~에 의지하다'), N('平静', 'calm', '차분한'), N('平均', 'average', '평균'), N('屏幕', 'screen', '화면')] }] },

  /* 143 */ { week: 143, title: g('Platform, destroy, popularize, expect, period, even', '플랫폼, 파괴하다, 보급하다, 기대하다, 기간, 가지런하다'), chapterTitle: '平台',
    words: [W('平台', 'píngtái', 'platform', '플랫폼'), W('破坏', 'pòhuài', 'to destroy', '파괴하다', pos.verb), W('普及', 'pǔjí', 'to popularize', '보급하다', pos.verb), W('期待', 'qīdài', 'to expect', '기대하다', pos.verb), W('期间', 'qījiān', 'period', '기간'), W('齐', 'qí', 'even, complete', '가지런한', pos.adj)],
    listen: [P('这个平台很受欢迎。', 'Zhège píngtái hěn shòu huānyíng.', 'This platform is very popular.', '이 플랫폼은 아주 인기가 많아요.'), P('我期待你的回信。', 'Wǒ qīdài nǐ de huíxìn.', 'I look forward to your reply.', '당신의 답장을 기대하고 있어요.')],
    builds: [build('We look forward to a great result.', '우리는 좋은 결과를 기대해요.', ['我们', '期待', '好', '结果', '。'], ['齐', '破坏'])],
    fill: fill(['在比赛', null, '，请保持安静。'], ['期间'], ['平台', '普及']),
    bubble: P('不要破坏大家的计划。', 'Bú yào pòhuài dàjiā de jìhuà.', 'Don’t ruin everyone’s plan.', '모두의 계획을 망치지 마세요.'),
    dialogue: [A('新平台什么时候普及？', 'Xīn píngtái shénme shíhou pǔjí?', 'When will the new platform become popular?', '새 플랫폼은 언제 보급돼요?'), B('我们期待在今年期间全面普及。大家都很期待，只希望不要破坏现在的齐整感。', 'Wǒmen qīdài zài jīnnián qījiān quánmiàn pǔjí. Dàjiā dōu hěn qīdài, zhǐ xīwàng bú yào pòhuài xiànzài de qízhěng gǎn.', 'We expect it to become fully popular during this year. Everyone is looking forward to it; we only hope it doesn’t break the current sense of order.', '올해 안에 전면 보급되기를 기대하고 있어요. 모두 기대하고 있고, 지금의 질서가 깨지지 않기를 바랄 뿐이에요.')],
    q: g('When do they expect the platform to be popular?', '그들은 플랫폼이 언제 보급되기를 기대하나요?'),
    speaks: [speak(['我期待这段时间能顺利进行。'], 'Wǒ qīdài zhè duàn shíjiān néng shùnlì jìnxíng.', 'I hope this period goes smoothly.', '이 기간이 순조롭게 진행되기를 기대해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('平台', 'platform', '플랫폼'), N('破坏', 'to destroy', '파괴하다'), N('普及', 'to popularize', '보급하다'), N('期待', 'to expect', '기대하다'), N('期间', 'period', '기간'), N('齐', 'even, complete', '가지런한')] }] },

  /* 144 */ { week: 144, title: g('His/her, miracle, the rest, enterprise, balloon, gasoline', '그의, 기적, 나머지, 기업, 풍선, 휘발유'), chapterTitle: '其',
    words: [W('其', 'qí', 'his, her, its', '그의, 그녀의', pos.pron), W('奇迹', 'qíjì', 'miracle', '기적'), W('其余', 'qíyú', 'the rest', '나머지', pos.pron), W('企业', 'qǐyè', 'enterprise', '기업'), W('气球', 'qìqiú', 'balloon', '풍선'), W('汽油', 'qìyóu', 'gasoline', '휘발유')],
    listen: [P('这是一个奇迹。', 'Zhè shì yí ge qíjì.', 'This is a miracle.', '이건 기적이에요.'), P('企业需要稳定的汽油供应。', 'Qǐyè xūyào wěndìng de qìyóu gōngyìng.', 'Enterprises need a stable supply of gasoline.', '기업에는 안정적인 휘발유 공급이 필요해요.')],
    builds: [build('The rest of the balloons are red.', '나머지 풍선은 빨간색이에요.', ['其余', '的', '气球', '都是', '红色', '的', '。'], ['汽油', '奇迹'])],
    fill: fill(['孩子们把', null, '放上了天空。'], ['气球'], ['汽油', '企业']),
    bubble: P('其实我早就知道了。', 'Qíshí wǒ zǎo jiù zhīdào le.', 'Actually, I knew it long ago.', '사실 저는 일찍부터 알고 있었어요.'),
    dialogue: [A('你们企业的业绩怎么样？', 'Nǐmen qǐyè de yèjì zěnmeyàng?', 'How is your company’s performance?', '회사 실적은 어때요?'), B('其余的部门都不错，这次能完成目标，简直是个奇迹。', 'Qíyú de bùmén dōu búcuò, zhè cì néng wánchéng mùbiāo, jiǎnzhí shì ge qíjì.', 'The other departments are all doing well, and being able to reach this goal is practically a miracle.', '나머지 부서도 모두 잘하고 있고, 이번에 목표를 달성한 건 거의 기적이에요.')],
    q: g('What does B call reaching the goal?', 'B는 목표 달성을 무엇이라고 하나요?'),
    speaks: [speak(['这是一个奇迹般的成功。'], 'Zhè shì yí ge qíjì bān de chénggōng.', 'This is a miraculous success.', '이것은 기적 같은 성공이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('其', 'his, her, its', '그의, 그녀의'), N('奇迹', 'miracle', '기적'), N('其余', 'the rest', '나머지'), N('企业', 'enterprise', '기업'), N('气球', 'balloon', '풍선'), N('汽油', 'gasoline', '휘발유')] }] },
];
