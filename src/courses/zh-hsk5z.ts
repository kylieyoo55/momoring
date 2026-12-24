// HSK 5 exam prep, part Z: lessons 259–267 (HSK 3.0 Level 5, words 3543–3600 in list order, the last words of the list).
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

export const HSK5Z: Lesson[] = [
  /* 259 */ { week: 259, title: g('Subjective, owner, director, staple food, theme, chairperson', '주관적인, 주인, 주임, 주식, 주제, 주석'), chapterTitle: '主观',
    words: [W('主观', 'zhǔguān', 'subjective', '주관적인', pos.adj), W('主人', 'zhǔrén', 'host', '주인'), W('主任', 'zhǔrèn', 'director', '주임'), W('主食', 'zhǔshí', 'staple food', '주식'), W('主题', 'zhǔtí', 'theme', '주제'), W('主席', 'zhǔxí', 'chairperson', '의장')],
    listen: [P('这个判断太主观了。', 'Zhège pànduàn tài zhǔguān le.', 'This judgment is too subjective.', '이 판단은 너무 주관적이에요.'), P('主人热情地招待了我们。', 'Zhǔrén rèqíng de zhāodài le wǒmen.', 'The host warmly welcomed us.', '주인이 우리를 따뜻하게 맞아 주었어요.')],
    builds: [build('Rice is our staple food.', '쌀은 우리의 주식이에요.', ['大米', '是', '我们的', '主食', '。'], ['主题', '主席'])],
    fill: fill(['这次会议的', null, '是环保。'], ['主题'], ['主观', '主任']),
    bubble: P('我们请主任来讲话。', 'Wǒmen qǐng zhǔrèn lái jiǎnghuà.', 'Let’s ask the director to speak.', '주임님께 말씀해 주십사 해요.'),
    dialogue: [A('会议的主题是什么？', 'Huìyì de zhǔtí shì shénme?', 'What is the theme of the meeting?', '회의 주제가 뭐예요?'), B('主席说是团队合作。我是主任，我的看法有点主观，但主食的安排大家都同意。', 'Zhǔxí shuō shì tuánduì hézuò. Wǒ shì zhǔrèn, wǒ de kànfǎ yǒudiǎn zhǔguān, dàn zhǔshí de ānpái dàjiā dōu tóngyì.', 'The chairperson says it is teamwork. I am the director, so my view is a bit subjective, but everyone agrees with the arrangement of the staple food.', '의장님은 팀워크라고 하셨어요. 저는 주임이라 제 생각이 조금 주관적이지만, 주식 준비는 모두 동의했어요.')],
    q: g('What did everyone agree on?', '모두가 무엇에 동의했나요?'),
    speaks: [speak(['主人，请给我一杯水。'], 'Zhǔrén, qǐng gěi wǒ yì bēi shuǐ.', 'Host, please give me a glass of water.', '주인님, 물 한 잔 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('主观', 'subjective', '주관적인'), N('主人', 'host', '주인'), N('主任', 'director', '주임'), N('主食', 'staple food', '주식'), N('主题', 'theme', '주제'), N('主席', 'chairperson', '의장')] }] },

  /* 260 */ { week: 260, title: g('Register, housing, lodge, home address, emphasize, grab', '등록하다, 주택, 숙박하다, 주소, 중시하다, 잡다'), chapterTitle: '注册',
    words: [W('注册', 'zhùcè', 'to register', '등록하다', pos.verb), W('住房', 'zhùfáng', 'housing', '주택'), W('住宿', 'zhùsù', 'to lodge', '숙박하다', pos.verb), W('住址', 'zhùzhǐ', 'home address', '주소'), W('注重', 'zhùzhòng', 'to emphasize', '중시하다', pos.verb), W('抓', 'zhuā', 'to grab', '잡다', pos.verb)],
    listen: [P('请先注册账号。', 'Qǐng xiān zhùcè zhànghào.', 'Please register an account first.', '먼저 계정을 등록해 주세요.'), P('我们注重质量。', 'Wǒmen zhùzhòng zhìliàng.', 'We place emphasis on quality.', '우리는 품질을 중시해요.')],
    builds: [build('We provide accommodation for students.', '우리는 학생들에게 숙박을 제공해요.', ['我们', '为学生', '提供', '住宿', '。'], ['住房', '抓'])],
    fill: fill(['请填写你的', null, '。'], ['住址'], ['住房', '注重']),
    bubble: P('他抓住了这个机会。', 'Tā zhuāzhù le zhège jīhuì.', 'He grabbed this opportunity.', '그는 이 기회를 붙잡았어요.'),
    dialogue: [A('你的住房安排好了吗？', 'Nǐ de zhùfáng ānpái hǎo le ma?', 'Have you arranged your housing?', '집은 정하셨어요?'), B('还没有。我要先注册学校的住宿，并把住址告诉他们。学校很注重学生的安全，我得抓紧时间。', 'Hái méiyǒu. Wǒ yào xiān zhùcè xuéxiào de zhùsù, bìng bǎ zhùzhǐ gàosu tāmen. Xuéxiào hěn zhùzhòng xuésheng de ānquán, wǒ děi zhuājǐn shíjiān.', 'Not yet. I need to register for school lodging first and tell them my address. The school places great emphasis on student safety, so I need to hurry.', '아직이요. 먼저 학교 기숙사를 등록하고 주소도 알려야 해요. 학교는 학생 안전을 아주 중시하니까 서둘러야 해요.')],
    q: g('What must B do first?', 'B는 무엇을 먼저 해야 하나요?'),
    speaks: [speak(['请注意注册的时间。'], 'Qǐng zhùyì zhùcè de shíjiān.', 'Please pay attention to the registration time.', '등록 기간을 확인해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('注册', 'to register', '등록하다'), N('住房', 'housing', '주택'), N('住宿', 'to lodge', '숙박하다'), N('住址', 'home address', '주소'), N('注重', 'to emphasize', '중시하다'), N('抓', 'to grab', '잡다')] }] },

  /* 261 */ { week: 261, title: g('Hurry up, expert, focused, change, pass on, decorate', '서두르다, 전문가, 집중한, 바뀌다, 전달하다, 장식하다'), chapterTitle: '抓紧',
    words: [W('抓紧', 'zhuājǐn', 'to make the most of', '서두르다', pos.verb), W('专家', 'zhuānjiā', 'expert', '전문가'), W('专心', 'zhuānxīn', 'focused', '집중한', pos.adj), W('转变', 'zhuǎnbiàn', 'to change', '바뀌다', pos.verb), W('转告', 'zhuǎngào', 'to pass on', '전달하다', pos.verb), W('装饰', 'zhuāngshì', 'to decorate', '장식하다', pos.verb)],
    listen: [P('请抓紧时间。', 'Qǐng zhuājǐn shíjiān.', 'Please make good use of the time.', '시간을 아껴 쓰세요.'), P('他是一位专家。', 'Tā shì yí wèi zhuānjiā.', 'He is an expert.', '그는 전문가예요.')],
    builds: [build('Please concentrate on your work.', '일에 집중해 주세요.', ['请', '专心', '工作', '。'], ['转告', '装饰'])],
    fill: fill(['请帮我把这个消息', null, '给大家。'], ['转告'], ['转变', '装饰']),
    bubble: P('他的想法发生了转变。', 'Tā de xiǎngfǎ fāshēng le zhuǎnbiàn.', 'His thinking has changed.', '그의 생각이 바뀌었어요.'),
    dialogue: [A('你们的活动准备得怎么样？', 'Nǐmen de huódòng zhǔnbèi de zěnmeyàng?', 'How is your event coming along?', '행사 준비는 어떻게 돼 가요?'), B('要抓紧了。专家说我们的想法有了转变，我请你转告大家，我们要专心装饰会场。', 'Yào zhuājǐn le. Zhuānjiā shuō wǒmen de xiǎngfǎ yǒu le zhuǎnbiàn, wǒ qǐng nǐ zhuǎngào dàjiā, wǒmen yào zhuānxīn zhuāngshì huìchǎng.', 'We need to hurry. The expert says our ideas have changed. Please pass this on to everyone: we need to focus on decorating the venue.', '서둘러야 해요. 전문가가 우리 생각이 바뀌었다고 했어요. 모두에게 전해 주세요. 행사장 장식에 집중해야 해요.')],
    q: g('What must they focus on?', '그들은 무엇에 집중해야 하나요?'),
    speaks: [speak(['我们要专心准备这个装饰。'], 'Wǒmen yào zhuānxīn zhǔnbèi zhège zhuāngshì.', 'We need to focus on preparing this decoration.', '이 장식을 준비하는 데 집중해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('抓紧', 'to make the most of', '서두르다'), N('专家', 'expert', '전문가'), N('专心', 'focused', '집중한'), N('转变', 'to change', '바뀌다'), N('转告', 'to pass on', '전달하다'), N('装饰', 'to decorate', '장식하다')] }] },

  /* 262 */ { week: 262, title: g('Renovate, bump into, condition, state, chase, pursue', '인테리어하다, 부딪히다, 상황, 상태, 쫓다, 추구하다'), chapterTitle: '装修',
    words: [W('装修', 'zhuāngxiū', 'to renovate', '인테리어하다', pos.verb), W('撞', 'zhuàng', 'to bump into', '부딪히다', pos.verb), W('状况', 'zhuàngkuàng', 'condition', '상황'), W('状态', 'zhuàngtài', 'state', '상태'), W('追', 'zhuī', 'to chase', '쫓다', pos.verb), W('追求', 'zhuīqiú', 'to pursue', '추구하다', pos.verb)],
    listen: [P('我家正在装修。', 'Wǒ jiā zhèngzài zhuāngxiū.', 'We are renovating our home.', '우리 집은 지금 인테리어 중이에요.'), P('他追求自由的生活。', 'Tā zhuīqiú zìyóu de shēnghuó.', 'He pursues a free life.', '그는 자유로운 삶을 추구해요.')],
    builds: [build('The car bumped into the wall.', '차가 벽에 부딪혔어요.', ['汽车', '撞', '到了', '墙上', '。'], ['追', '状态'])],
    fill: fill(['他的身体', null, '很好。'], ['状况'], ['状态', '装修']),
    bubble: P('我们的状态很好。', 'Wǒmen de zhuàngtài hěn hǎo.', 'Our condition is very good.', '우리 상태는 아주 좋아요.'),
    dialogue: [A('新房装修得怎么样？', 'Xīn fáng zhuāngxiū de zěnmeyàng?', 'How is the new house renovation going?', '새집 인테리어는 어때요?'), B('装修快完了。装修工人不小心撞到了门，他们正在追赶进度，状况还不错。我追求的是舒适的状态。', 'Zhuāngxiū kuài wán le. Zhuāngxiū gōngrén bù xiǎoxīn zhuàng dào le mén, tāmen zhèngzài zhuīgǎn jìndù, zhuàngkuàng hái búcuò. Wǒ zhuīqiú de shì shūshì de zhuàngtài.', 'The renovation is almost finished. A worker accidentally bumped into the door, and they are trying to catch up on the schedule. The condition is quite good. What I pursue is a comfortable state.', '인테리어가 거의 끝나 가요. 인부가 실수로 문에 부딪혔는데, 일정을 맞추려고 서두르고 있어요. 상황은 꽤 괜찮아요. 제가 추구하는 건 편안한 상태예요.')],
    q: g('What did a worker bump into?', '인부는 무엇에 부딪혔나요?'),
    speaks: [speak(['我要追上大家的进度。'], 'Wǒ yào zhuīshàng dàjiā de jìndù.', 'I need to catch up with everyone’s progress.', '모두의 진도를 따라잡아야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('装修', 'to renovate', '인테리어하다'), N('撞', 'to bump into', '부딪히다'), N('状况', 'condition', '상황'), N('状态', 'state', '상태'), N('追', 'to chase', '쫓다'), N('追求', 'to pursue', '추구하다')] }] },

  /* 263 */ { week: 263, title: g('Qualification, funds, posture, consult, resource, purple', '자격, 자금, 자세, 상담하다, 자원, 보라색'), chapterTitle: '资格',
    words: [W('资格', 'zīgé', 'qualifications', '자격'), W('资金', 'zījīn', 'funds', '자금'), W('姿势', 'zīshì', 'posture', '자세'), W('咨询', 'zīxún', 'to consult', '상담하다', pos.verb), W('资源', 'zīyuán', 'resource', '자원'), W('紫', 'zǐ', 'purple', '보라색', pos.adj)],
    listen: [P('你有参加比赛的资格。', 'Nǐ yǒu cānjiā bǐsài de zīgé.', 'You are qualified to take part in the competition.', '당신은 대회에 참가할 자격이 있어요.'), P('她穿了一件紫色的衣服。', 'Tā chuān le yí jiàn zǐsè de yīfu.', 'She is wearing a purple dress.', '그녀는 보라색 옷을 입었어요.')],
    builds: [build('Please keep a good posture when sitting.', '앉을 때는 바른 자세를 유지하세요.', ['坐的时候', '请', '保持', '好的', '姿势', '。'], ['咨询', '紫'])],
    fill: fill(['公司需要更多的', null, '来发展项目。'], ['资金'], ['资源', '咨询']),
    bubble: P('自然资源需要保护。', 'Zìrán zīyuán xūyào bǎohù.', 'Natural resources need protection.', '자연 자원은 보호해야 해요.'),
    dialogue: [A('你有申请这笔补助的资格吗？', 'Nǐ yǒu shēnqǐng zhè bǐ bǔzhù de zīgé ma?', 'Are you eligible to apply for this subsidy?', '이 보조금을 신청할 자격이 있어요?'), B('我去咨询了一下，资格是够的。资金和资源都要提前准备，姿势也要端正，我还要申请紫色标签的文件。', 'Wǒ qù zīxún le yíxià, zīgé shì gòu de. Zījīn hé zīyuán dōu yào tíqián zhǔnbèi, zīshì yě yào duānzhèng, wǒ hái yào shēnqǐng zǐsè biāoqiān de wénjiàn.', 'I went to consult, and I do qualify. The funds and resources must be prepared in advance, and the posture must also be proper. I also need to apply for the file with the purple label.', '문의해 봤는데 자격은 충분해요. 자금과 자원은 미리 준비해야 하고, 자세도 바르게 해야 해요. 보라색 표지 서류도 신청해야 해요.')],
    q: g('What colour is the label B must apply for?', 'B가 신청해야 하는 표지의 색은 무엇인가요?'),
    speaks: [speak(['我们需要更多资金和资源。'], 'Wǒmen xūyào gèng duō zījīn hé zīyuán.', 'We need more funds and resources.', '우리에게는 더 많은 자금과 자원이 필요해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('资格', 'qualifications', '자격'), N('资金', 'funds', '자금'), N('姿势', 'posture', '자세'), N('咨询', 'to consult', '상담하다'), N('资源', 'resource', '자원'), N('紫', 'purple', '보라색')] }] },

  /* 264 */ { week: 264, title: g('Children, since, automatically, self-aware, letter, oneself', '자녀, ~부터, 자동으로, 자각하는, 글자, 자신'), chapterTitle: '子女',
    words: [W('子女', 'zǐnǚ', 'children', '자녀'), W('自从', 'zìcóng', 'ever since', '~부터', pos.prep), W('自动', 'zìdòng', 'automatically', '자동으로', pos.adv), W('自觉', 'zìjué', 'self-disciplined', '자각하는', pos.adj), W('字母', 'zìmǔ', 'letter', '글자'), W('自身', 'zìshēn', 'oneself', '자신', pos.noun)],
    listen: [P('他的子女都在国外。', 'Tā de zǐnǚ dōu zài guówài.', 'His children are all abroad.', '그의 자녀들은 모두 해외에 있어요.'), P('自从搬家以后，我很少见朋友。', 'Zìcóng bānjiā yǐhòu, wǒ hěn shǎo jiàn péngyou.', 'Ever since I moved, I seldom see my friends.', '이사한 뒤로 친구를 거의 못 만나요.')],
    builds: [build('The door opens automatically.', '문이 자동으로 열려요.', ['门', '会', '自动', '打开', '。'], ['自觉', '字母'])],
    fill: fill(['我们应当', null, '地遵守规定。'], ['自觉'], ['自身', '字母']),
    bubble: P('要学会爱自身。', 'Yào xuéhuì ài zìshēn.', 'Learn to love yourself.', '자신을 사랑하는 법을 배워야 해요.'),
    dialogue: [A('你的子女现在在做什么？', 'Nǐ de zǐnǚ xiànzài zài zuò shénme?', 'What are your children doing now?', '자녀들은 지금 뭐 해요?'), B('自从上学以后，他们都很自觉。大女儿学会了字母，小儿子的书包会自动整理。他们也懂得爱护自身。', 'Zìcóng shàngxué yǐhòu, tāmen dōu hěn zìjué. Dà nǚ’ér xuéhuì le zìmǔ, xiǎo érzi de shūbāo huì zìdòng zhěnglǐ. Tāmen yě dǒngde àihù zìshēn.', 'Ever since they started school, they have been very self-disciplined. My older daughter has learned the alphabet, and my younger son’s schoolbag organizes itself automatically. They also understand how to take care of themselves.', '학교에 다니기 시작한 뒤로 아이들이 아주 스스로 잘해요. 큰딸은 알파벳을 배웠고, 작은아들의 책가방은 알아서 정리가 돼요. 자기 몸도 스스로 챙길 줄 알아요.')],
    q: g('What did B’s older daughter learn?', 'B의 큰딸은 무엇을 배웠나요?'),
    speaks: [speak(['子女要自觉完成作业。'], 'Zǐnǚ yào zìjué wánchéng zuòyè.', 'Children should finish their homework on their own.', '자녀는 스스로 숙제를 끝내야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('子女', 'children', '자녀'), N('自从', 'ever since', '~부터'), N('自动', 'automatically', '자동으로'), N('自觉', 'self-disciplined', '자각하는'), N('字母', 'letter', '글자'), N('自身', 'oneself', '자신')] }] },

  /* 265 */ { week: 265, title: g('Freedom, comprehensive, headquarters, altogether, total, overall', '자유, 종합하다, 본부, 전부, 총수, 전체'), chapterTitle: '自由',
    words: [W('自由', 'zìyóu', 'freedom', '자유'), W('综合', 'zōnghé', 'comprehensive', '종합하다', pos.verb), W('总部', 'zǒngbù', 'headquarters', '본부'), W('总共', 'zǒnggòng', 'altogether', '전부', pos.adv), W('总数', 'zǒngshù', 'total', '총수'), W('总体', 'zǒngtǐ', 'overall', '전체', pos.noun)],
    listen: [P('人人都需要自由。', 'Rénrén dōu xūyào zìyóu.', 'Everyone needs freedom.', '모든 사람에게는 자유가 필요해요.'), P('总部在首尔。', 'Zǒngbù zài Shǒu’ěr.', 'The headquarters is in Seoul.', '본사는 서울에 있어요.')],
    builds: [build('The total number of people is large.', '사람 총수가 많아요.', ['人数', '的', '总数', '很大', '。'], ['综合', '总共'])],
    fill: fill(['这份报告', null, '分析了市场情况。'], ['综合'], ['总共', '自由']),
    bubble: P('总体来看，计划很好。', 'Zǒngtǐ lái kàn, jìhuà hěn hǎo.', 'Overall, the plan is good.', '전체적으로 보면 계획이 좋아요.'),
    dialogue: [A('你们这次的出差怎么样？', 'Nǐmen zhè cì de chūchāi zěnmeyàng?', 'How was your business trip this time?', '이번 출장은 어땠어요?'), B('总部很满意。我们总共去了三个城市，有自由安排的时间，总数上也达标了。总体来说很顺利。', 'Zǒngbù hěn mǎnyì. Wǒmen zǒnggòng qù le sān ge chéngshì, yǒu zìyóu ānpái de shíjiān, zǒngshù shàng yě dábiāo le. Zǒngtǐ lái shuō hěn shùnlì.', 'Headquarters was very satisfied. We went to three cities altogether, and we had free time to plan. The total also met the target. Overall it went very smoothly.', '본사가 매우 만족했어요. 세 도시를 다녀왔고, 자유롭게 짤 수 있는 시간도 있었어요. 총수도 목표를 달성했어요. 전반적으로 아주 순조로웠어요.')],
    q: g('How many cities did B visit?', 'B는 몇 개의 도시를 방문했나요?'),
    speaks: [speak(['我们需要综合考虑各种因素。'], 'Wǒmen xūyào zōnghé kǎolǜ gèzhǒng yīnsù.', 'We need to consider all the factors together.', '여러 요인을 종합적으로 고려해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('自由', 'freedom', '자유'), N('综合', 'comprehensive', '종합하다'), N('总部', 'headquarters', '본부'), N('总共', 'altogether', '전부'), N('总数', 'total', '총수'), N('总体', 'overall', '전체')] }] },

  /* 266 */ { week: 266, title: g('President, in a word, rent, ethnic group, be enough, form', '대통령, 한마디로, 임대료, 민족, 충분하다, 구성하다'), chapterTitle: '总统',
    words: [W('总统', 'zǒngtǒng', 'president', '대통령'), W('总之', 'zǒngzhī', 'in a word', '한마디로', pos.conj), W('租金', 'zūjīn', 'rent', '임대료'), W('族', 'zú', 'ethnic group', '민족', pos.noun), W('足够', 'zúgòu', 'to be enough', '충분하다', pos.verb), W('组成', 'zǔchéng', 'to form', '구성하다', pos.verb)],
    listen: [P('总统发表了讲话。', 'Zǒngtǒng fābiǎo le jiǎnghuà.', 'The president gave a speech.', '대통령이 연설을 했어요.'), P('这个月的租金很贵。', 'Zhège yuè de zūjīn hěn guì.', 'This month’s rent is expensive.', '이번 달 임대료가 아주 비싸요.')],
    builds: [build('This money is enough for dinner.', '이 돈이면 저녁 먹기에 충분해요.', ['这些钱', '足够', '吃', '晚饭', '。'], ['组成', '族'])],
    fill: fill(['我们是多民', null, '的国家。'], ['族'], ['组成', '租金']),
    bubble: P('总之，我们要努力。', 'Zǒngzhī, wǒmen yào nǔlì.', 'In short, we must work hard.', '한마디로, 우리는 열심히 해야 해요.'),
    dialogue: [A('你们租的房子怎么样？', 'Nǐmen zū de fángzi zěnmeyàng?', 'How is the house you rent?', '빌린 집은 어때요?'), B('租金还算足够。房东是总统选举时的工作人员，由几个家庭组成。总之，我们住得很舒服。', 'Zūjīn hái suàn zúgòu. Fángdōng shì zǒngtǒng xuǎnjǔ shí de gōngzuò rényuán, yóu jǐ ge jiātíng zǔchéng. Zǒngzhī, wǒmen zhù de hěn shūfu.', 'The rent is quite enough. The landlord worked on the presidential election and is made up of several families. In short, we live very comfortably.', '임대료는 충분한 편이에요. 집주인은 대통령 선거 때 일했던 사람이고, 여러 가족으로 구성돼 있어요. 한마디로 아주 편하게 살고 있어요.')],
    q: g('What does B say about the living situation?', 'B는 지금 사는 곳에 대해 무엇이라고 하나요?'),
    speaks: [speak(['这个民族的文化很丰富。'], 'Zhège mínzú de wénhuà hěn fēngfù.', 'The culture of this ethnic group is very rich.', '이 민족의 문화는 아주 풍부해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('总统', 'president', '대통령'), N('总之', 'in a word', '한마디로'), N('租金', 'rent', '임대료'), N('族', 'ethnic group', '민족'), N('足够', 'to be enough', '충분하다'), N('组成', 'to form', '구성하다')] }] },

  /* 267 */ { week: 267, title: g('Combine, prevent, organize, mouth, drunk, initial', '조합하다, 막다, 조직하다, 입, 취하다, 처음'), chapterTitle: '组合',
    words: [W('组合', 'zǔhé', 'to combine', '조합하다', pos.verb), W('阻止', 'zǔzhǐ', 'to prevent', '막다', pos.verb), W('组织', 'zǔzhī', 'to organize', '조직하다', pos.verb), W('嘴巴', 'zuǐba', 'mouth', '입'), W('醉', 'zuì', 'to be drunk', '취하다', pos.verb), W('最初', 'zuìchū', 'at first', '처음'), W('最佳', 'zuìjiā', 'best', '최고의', pos.adj), W('尊敬', 'zūnjìng', 'to respect', '존경하다', pos.verb), W('遵守', 'zūnshǒu', 'to comply with', '지키다', pos.verb), W('作出', 'zuòchū', 'to make (a decision)', '내리다', pos.verb)],
    listen: [P('我们把两个团队组合起来。', 'Wǒmen bǎ liǎng ge tuánduì zǔhé qǐlái.', 'We combine the two teams.', '우리는 두 팀을 합쳤어요.'), P('请不要阻止他说话。', 'Qǐng bú yào zǔzhǐ tā shuōhuà.', 'Please do not stop him from speaking.', '그가 말하는 걸 막지 마세요.')],
    builds: [build('They organized a competition.', '그들은 대회를 조직했어요.', ['他们', '组织', '了', '一场', '比赛', '。'], ['嘴巴', '醉'])],
    fill: fill(['请大家', null, '交通规则。'], ['遵守'], ['尊敬', '阻止']),
    bubble: P('这是我最初的想法。', 'Zhè shì wǒ zuìchū de xiǎngfǎ.', 'This was my first idea.', '이것이 제 처음 생각이었어요.'),
    dialogue: [A('你们是怎样开始这个项目的？', 'Nǐmen shì zěnyàng kāishǐ zhège xiàngmù de?', 'How did you start this project?', '이 프로젝트는 어떻게 시작했어요?'), B('最初我们组织了一个小团队，大家都很尊敬彼此。我们组合了最佳人选，遵守规则，并作出决定，没有人阻止我们。醉了也要先开口说明。', 'Zuìchū wǒmen zǔzhī le yí ge xiǎo tuánduì, dàjiā dōu hěn zūnjìng bǐcǐ. Wǒmen zǔhé le zuìjiā rénxuǎn, zūnshǒu guīzé, bìng zuòchū juédìng, méiyǒu rén zǔzhǐ wǒmen. Zuì le yě yào xiān kāikǒu shuōmíng.', 'At first we organized a small team, and everyone respected one another. We combined the best candidates, followed the rules, and made decisions, and no one stopped us. Even if someone is drunk, they must first speak up and explain.', '처음에는 작은 팀을 꾸렸고, 서로 존중했어요. 최고의 사람들을 조합하고, 규칙을 지키며 결정을 내렸어요. 아무도 우리를 막지 않았어요. 취한 사람도 먼저 입을 열어 설명해야 해요.')],
    q: g('What did they make at the start?', '그들은 처음에 무엇을 조직했나요?'),
    speaks: [speak(['我们要遵守最初的约定。'], 'Wǒmen yào zūnshǒu zuìchū de yuēdìng.', 'We must keep to the original agreement.', '우리는 처음의 약속을 지켜야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('组合', 'to combine', '조합하다'), N('阻止', 'to prevent', '막다'), N('组织', 'to organize', '조직하다'), N('嘴巴', 'mouth', '입'), N('醉', 'to be drunk', '취하다'), N('最初', 'at first', '처음'), N('最佳', 'best', '최고의'), N('尊敬', 'to respect', '존경하다'), N('遵守', 'to comply with', '지키다'), N('作出', 'to make (a decision)', '내리다')] }] },
];
