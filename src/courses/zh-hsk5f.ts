// HSK 5 exam prep, part F: lessons 61–70 (HSK 3.0 Level 5, words 2361–2420 in list order).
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

export const HSK5F: Lesson[] = [
  /* 61 */ { week: 61, title: g('Custom, risk, deny', '풍속, 위험, 부정하다'), chapterTitle: '风俗',
    words: [W('风俗', 'fēngsú', 'social custom', '풍속'), W('风险', 'fēngxiǎn', 'risk', '위험'), W('否定', 'fǒudìng', 'to deny', '부정하다', pos.verb), W('否认', 'fǒurèn', 'to deny', '부인하다', pos.verb), W('夫妇', 'fūfù', 'married couple', '부부'), W('扶', 'fú', 'to support', '부축하다', pos.verb)],
    listen: [P('每个地方都有自己的风俗。', 'Měi ge dìfang dōu yǒu zìjǐ de fēngsú.', 'Every place has its own customs.', '지역마다 고유한 풍속이 있어요.'), P('投资有一定的风险。', 'Tóuzī yǒu yídìng de fēngxiǎn.', 'Investing carries a certain risk.', '투자에는 어느 정도 위험이 따라요.')],
    builds: [build('He denied this.', '그는 이것을 부인했어요.', ['他', '否认', '了', '这件事', '。'], ['扶', '风险'])],
    fill: fill(['老人走路时需要别人', null, '。'], ['扶'], ['夫妇', '否定']),
    bubble: P('请扶好扶手。', 'Qǐng fú hǎo fúshǒu.', 'Please hold the handrail.', '손잡이를 잘 잡으세요.'),
    dialogue: [A('这件事是真的吗？', 'Zhè jiàn shì shì zhēn de ma?', 'Is this really true?', '이 일 정말이에요?'), B('他否认了，但我觉得风险很大，还是要小心。', 'Tā fǒurèn le, dàn wǒ juéde fēngxiǎn hěn dà, háishi yào xiǎoxīn.', 'He denied it, but I think the risk is high, so we still need to be careful.', '그는 부인했어요. 그래도 위험이 커 보여서 조심해야 해요.')],
    q: g('What does B think?', 'B는 무엇을 생각하나요?'),
    speaks: [speak(['这对夫妇每天一起散步。'], 'Zhè duì fūfù měitiān yìqǐ sànbù.', 'This couple takes a walk together every day.', '이 부부는 매일 함께 산책해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('风俗', 'social custom', '풍속'), N('风险', 'risk', '위험'), N('否定', 'to deny', '부정하다'), N('否认', 'to deny', '부인하다'), N('夫妇', 'married couple', '부부'), N('扶', 'to support', '부축하다')] }] },

  /* 62 */ { week: 62, title: g('Fortune, clothing, pair', '복, 복장, 쌍'), chapterTitle: '福',
    words: [W('福', 'fú', 'good fortune', '복'), W('服装', 'fúzhuāng', 'clothing', '복장'), W('副', 'fù', 'set; pair', '쌍, 벌', pos.mw), W('富', 'fù', 'rich', '부유한', pos.adj), W('付出', 'fùchū', 'to put in; to pay', '쏟다, 치르다', pos.verb), W('负担', 'fùdān', 'burden', '부담')],
    listen: [P('祝你幸福快乐，福气多多。', 'Zhù nǐ xìngfú kuàilè, fúqi duōduō.', 'Wishing you happiness and good fortune.', '행복하고 복 많이 받으세요.'), P('他付出了很多努力。', 'Tā fùchū le hěn duō nǔlì.', 'He put in a lot of effort.', '그는 많은 노력을 쏟았어요.')],
    builds: [build('This pair of glasses is expensive.', '이 안경은 비싸요.', ['这', '副', '眼镜', '很', '贵', '。'], ['富', '福'])],
    fill: fill(['这件事对我来说是一个很大的', null, '。'], ['负担'], ['服装', '付出']),
    bubble: P('这套服装很适合你。', 'Zhè tào fúzhuāng hěn shìhé nǐ.', 'This outfit suits you well.', '이 옷은 당신에게 잘 어울려요.'),
    dialogue: [A('你为什么看起来这么累？', 'Nǐ wèishénme kànqǐlái zhème lèi?', 'Why do you look so tired?', '왜 이렇게 피곤해 보여요?'), B('我最近工作负担很重，不过我付出的努力会有回报的。', 'Wǒ zuìjìn gōngzuò fùdān hěn zhòng, búguò wǒ fùchū de nǔlì huì yǒu huíbào de.', 'My workload has been very heavy lately, but the effort I put in will be rewarded.', '요즘 업무 부담이 커요. 그래도 쏟은 노력은 보답이 있을 거예요.')],
    q: g('Why does B look tired?', 'B는 왜 피곤해 보이나요?'),
    speaks: [speak(['他是一个富有经验的老师。'], 'Tā shì yí ge fùyǒu jīngyàn de lǎoshī.', 'He is a teacher rich in experience.', '그는 경험이 풍부한 선생님이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('福', 'good fortune', '복'), N('服装', 'clothing', '복장'), N('副', 'set; pair', '쌍, 벌'), N('富', 'rich', '부유한'), N('付出', 'to put in; to pay', '쏟다, 치르다'), N('负担', 'burden', '부담')] }] },

  /* 63 */ { week: 63, title: g('Women, rich in, copy', '여성, 풍부한, 복제하다'), chapterTitle: '妇女',
    words: [W('妇女', 'fùnǚ', 'woman', '여성'), W('富有', 'fùyǒu', 'rich in', '풍부한', pos.adj), W('复制', 'fùzhì', 'to copy', '복제하다', pos.verb), W('改革', 'gǎigé', 'to reform', '개혁하다', pos.verb), W('改进', 'gǎijìn', 'to improve', '개선하다', pos.verb), W('改善', 'gǎishàn', 'to improve', '개선하다', pos.verb)],
    listen: [P('这个节目是为妇女设计的。', 'Zhège jiémù shì wèi fùnǚ shèjì de.', 'This program was designed for women.', '이 프로그램은 여성을 위해 만들어졌어요.'), P('我们需要改革这个制度。', 'Wǒmen xūyào gǎigé zhège zhìdù.', 'We need to reform this system.', '우리는 이 제도를 개혁해야 해요.')],
    builds: [build('Her life is very rich.', '그녀의 삶은 아주 풍요로워요.', ['她', '的', '生活', '很', '富有', '。'], ['复制', '改革'])],
    fill: fill(['我们要', null, '服务质量。'], ['改善'], ['改进', '复制']),
    bubble: P('请不要复制别人的作业。', 'Qǐng bú yào fùzhì biéren de zuòyè.', 'Please don’t copy other people’s homework.', '다른 사람의 숙제를 베끼지 마세요.'),
    dialogue: [A('你的产品怎么比以前好了这么多？', 'Nǐ de chǎnpǐn zěnme bǐ yǐqián hǎo le zhème duō?', 'How did your product get so much better than before?', '제품이 어떻게 이전보다 이렇게 좋아졌어요?'), B('我们改进了设计，还做了一次改革，现在的质量改善了很多。', 'Wǒmen gǎijìn le shèjì, hái zuò le yí cì gǎigé, xiànzài de zhìliàng gǎishàn le hěn duō.', 'We improved the design and also carried out a reform; now the quality has improved a lot.', '디자인을 개선했고 개혁도 한 번 했어요. 지금은 품질이 많이 좋아졌어요.')],
    q: g('What did B change?', 'B는 무엇을 바꿨나요?'),
    speaks: [speak(['妇女在这个行业很重要。'], 'Fùnǚ zài zhège hángyè hěn zhòngyào.', 'Women are important in this industry.', '이 업계에서 여성은 중요해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('妇女', 'woman', '여성'), N('富有', 'rich in', '풍부한'), N('复制', 'to copy', '복제하다'), N('改革', 'to reform', '개혁하다'), N('改进', 'to improve', '개선하다'), N('改善', 'to improve', '개선하다')] }] },

  /* 64 */ { week: 64, title: g('Another day, correct, concept', '다른 날, 바로잡다, 개념'), chapterTitle: '改天',
    words: [W('改天', 'gǎitiān', 'another day', '다른 날', pos.adv), W('改正', 'gǎizhèng', 'to correct', '바로잡다', pos.verb), W('盖', 'gài', 'to cover; to build', '덮다, 짓다', pos.verb), W('概括', 'gàikuò', 'to summarize', '요약하다', pos.verb), W('概念', 'gàiniàn', 'concept', '개념'), W('敢于', 'gǎnyú', 'to dare to', '과감히 ~하다', pos.verb)],
    listen: [P('今天太忙了，改天再见吧。', 'Jīntiān tài máng le, gǎitiān zài jiàn ba.', 'I’m too busy today; let’s meet another day.', '오늘은 너무 바빠요. 다음에 만나요.'), P('他敢于说出自己的看法。', 'Tā gǎnyú shuōchū zìjǐ de kànfǎ.', 'He dares to speak his own views.', '그는 자신의 생각을 과감히 말해요.')],
    builds: [build('Please correct this mistake.', '이 잘못을 바로잡아 주세요.', ['请', '改正', '这个', '错误', '。'], ['盖', '概念'])],
    fill: fill(['这个', null, '很抽象。'], ['概念'], ['概括', '盖']),
    bubble: P('请用一句话概括一下。', 'Qǐng yòng yí jù huà gàikuò yíxià.', 'Please summarize it in one sentence.', '한 문장으로 요약해 주세요.'),
    dialogue: [A('你的报告写完了吗？', 'Nǐ de bàogào xiě wán le ma?', 'Have you finished your report?', '보고서 다 썼어요?'), B('还没有。我今天概括了主要观点，改天再把概念部分补上。', 'Hái méiyǒu. Wǒ jīntiān gàikuò le zhǔyào guāndiǎn, gǎitiān zài bǎ gàiniàn bùfen bǔ shàng.', 'Not yet. Today I summarized the main points; I will fill in the concept part another day.', '아직이요. 오늘은 핵심 내용을 요약했고, 개념 부분은 다른 날 채울게요.')],
    q: g('What did B summarize today?', 'B는 오늘 무엇을 요약했나요?'),
    speaks: [speak(['我敢于承认自己的错误。'], 'Wǒ gǎnyú chéngrèn zìjǐ de cuòwù.', 'I dare to admit my mistake.', '저는 제 잘못을 기꺼이 인정해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('改天', 'another day', '다른 날'), N('改正', 'to correct', '바로잡다'), N('盖', 'to cover; to build', '덮다, 짓다'), N('概括', 'to summarize', '요약하다'), N('概念', 'concept', '개념'), N('敢于', 'to dare to', '과감히 ~하다')] }] },

  /* 65 */ { week: 65, title: g('Just right, tall, high-end', '딱 맞다, 키가 큰, 고급의'), chapterTitle: '刚好',
    words: [W('刚好', 'gānghǎo', 'just right', '딱, 마침', pos.adv), W('高大', 'gāodà', 'tall and big', '키가 크고 큰', pos.adj), W('高档', 'gāodàng', 'high-end', '고급의', pos.adj), W('高度', 'gāodù', 'height', '높이, 고도'), W('高级', 'gāojí', 'advanced', '고급의', pos.adj), W('高科技', 'gāokējì', 'high technology', '첨단 기술')],
    listen: [P('这件衣服刚好合适。', 'Zhè jiàn yīfu gānghǎo héshì.', 'This piece of clothing fits just right.', '이 옷이 딱 맞아요.'), P('这座山的高度很惊人。', 'Zhè zuò shān de gāodù hěn jīngrén.', 'The height of this mountain is amazing.', '이 산의 높이는 놀라워요.')],
    builds: [build('He is a tall man.', '그는 키가 큰 남자예요.', ['他', '是', '一个', '高大', '的', '男人', '。'], ['高档', '高级'])],
    fill: fill(['这家', null, '餐厅的价格很贵。'], ['高档'], ['高级', '高科技']),
    bubble: P('这项技术属于高科技。', 'Zhè xiàng jìshù shǔyú gāokējì.', 'This technology belongs to high tech.', '이 기술은 첨단 기술에 속해요.'),
    dialogue: [A('这个包是新买的吗？看起来很高级。', 'Zhège bāo shì xīn mǎi de ma? Kànqǐlái hěn gāojí.', 'Did you just buy this bag? It looks very high-quality.', '이 가방 새로 샀어요? 아주 고급스러워 보여요.'), B('是的，刚好打折，我就买了。它是高档品牌的。', 'Shì de, gānghǎo dǎzhé, wǒ jiù mǎi le. Tā shì gāodàng pǐnpái de.', 'Yes, it happened to be on sale, so I bought it. It’s a high-end brand.', '네, 마침 할인하고 있어서 샀어요. 고급 브랜드예요.')],
    q: g('Why did B buy the bag?', 'B는 왜 가방을 샀나요?'),
    speaks: [speak(['他的个子很高大。'], 'Tā de gèzi hěn gāodà.', 'He is tall and big.', '그는 키가 크고 덩치가 커요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('刚好', 'just right', '딱, 마침'), N('高大', 'tall and big', '키가 크고 큰'), N('高档', 'high-end', '고급의'), N('高度', 'height', '높이, 고도'), N('高级', 'advanced', '고급의'), N('高科技', 'high technology', '첨단 기술')] }] },

  /* 66 */ { week: 66, title: g('Efficient, handle, farewell', '효율적인, 하다, 작별하다'), chapterTitle: '高效',
    words: [W('高效', 'gāoxiào', 'efficient', '효율적인', pos.adj), W('搞', 'gǎo', 'to do', '하다', pos.verb), W('告别', 'gàobié', 'to say goodbye', '작별하다', pos.verb), W('歌词', 'gēcí', 'lyrics', '가사'), W('歌曲', 'gēqǔ', 'song', '노래'), W('隔', 'gé', 'to separate', '사이를 두다', pos.verb)],
    listen: [P('这个方法既省时又高效。', 'Zhège fāngfǎ jì shěng shí yòu gāoxiào.', 'This method saves time and is efficient.', '이 방법은 시간도 줄이고 효율적이에요.'), P('我们在车站告别了。', 'Wǒmen zài chēzhàn gàobié le.', 'We said goodbye at the station.', '우리는 역에서 작별 인사를 했어요.')],
    builds: [build('The lyrics of this song are very moving.', '이 노래의 가사는 아주 감동적이에요.', ['这首', '歌曲', '的', '歌词', '很', '感人', '。'], ['搞', '隔'])],
    fill: fill(['你到底在', null, '什么鬼？'], ['搞'], ['告别', '隔']),
    bubble: P('我们隔了两年才再见面。', 'Wǒmen gé le liǎng nián cái zài jiànmiàn.', 'We didn’t meet again until two years later.', '우리는 2년이 지나서야 다시 만났어요.'),
    dialogue: [A('你喜欢哪首歌？', 'Nǐ xǐhuan nǎ shǒu gē?', 'Which song do you like?', '어떤 노래를 좋아해요?'), B('这首歌曲的歌词很温暖，我每次告别朋友时都会听。', 'Zhè shǒu gēqǔ de gēcí hěn wēnnuǎn, wǒ měi cì gàobié péngyou shí dōu huì tīng.', 'The lyrics of this song are very warm; I listen to it every time I say goodbye to friends.', '이 노래의 가사가 아주 따뜻해요. 친구와 헤어질 때마다 들어요.')],
    q: g('When does B listen to the song?', 'B는 언제 이 노래를 듣나요?'),
    speaks: [speak(['我们隔着窗户说话。'], 'Wǒmen gézhe chuānghu shuōhuà.', 'We are talking through the window.', '우리는 창문 너머로 이야기하고 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('高效', 'efficient', '효율적인'), N('搞', 'to do', '하다'), N('告别', 'to say goodbye', '작별하다'), N('歌词', 'lyrics', '가사'), N('歌曲', 'song', '노래'), N('隔', 'to separate', '사이를 두다')] }] },

  /* 67 */ { week: 67, title: g('Especially, individual, personality', '특히, 개인, 개성'), chapterTitle: '格外',
    words: [W('格外', 'géwài', 'especially', '특히', pos.adv), W('个别', 'gèbié', 'a few; exceptional', '일부의', pos.adj), W('各行各业', 'gèháng-gèyè', 'all walks of life', '각계각층'), W('个人', 'gèrén', 'individual', '개인'), W('个性', 'gèxìng', 'personality', '개성'), W('各自', 'gèzì', 'each', '각자', pos.pron)],
    listen: [P('今天的天气格外好。', 'Jīntiān de tiānqì géwài hǎo.', 'The weather today is especially nice.', '오늘 날씨가 유난히 좋아요.'), P('个别同学还没交作业。', 'Gèbié tóngxué hái méi jiāo zuòyè.', 'A few students still haven’t handed in homework.', '일부 학생들은 아직 숙제를 내지 않았어요.')],
    builds: [build('Everyone has their own personality.', '모든 사람은 자신만의 개성이 있어요.', ['每个人', '都', '有', '自己的', '个性', '。'], ['个别', '各自'])],
    fill: fill(['请', null, '准备好自己的材料。'], ['各自'], ['个人', '格外']),
    bubble: P('各行各业都需要人才。', 'Gè háng gè yè dōu xūyào réncái.', 'Every walk of life needs talent.', '각계각층 모두 인재가 필요해요.'),
    dialogue: [A('你们公司的员工都是什么背景？', 'Nǐmen gōngsī de yuángōng dōu shì shénme bèijǐng?', 'What backgrounds do your employees have?', '회사 직원들은 어떤 배경을 가지고 있어요?'), B('各行各业的人都有。每个人的个性不同，我们格外重视个人特长。', 'Gè háng gè yè de rén dōu yǒu. Měi ge rén de gèxìng bù tóng, wǒmen géwài zhòngshì gèrén tècháng.', 'People from every walk of life. Everyone has a different personality, so we particularly value individual strengths.', '각계각층 사람들이 있어요. 사람마다 개성이 달라서 개인의 특기를 특히 중시해요.')],
    q: g('What does the company especially value?', '회사는 특히 무엇을 중시하나요?'),
    speaks: [speak(['我们各自负责一部分工作。'], 'Wǒmen gèzì fùzé yí bùfen gōngzuò.', 'Each of us is responsible for part of the work.', '우리는 각자 일부 업무를 맡아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('格外', 'especially', '특히'), N('个别', 'a few; exceptional', '일부의'), N('各行各业', 'all walks of life', '각계각층'), N('个人', 'individual', '개인'), N('个性', 'personality', '개성'), N('各自', 'each', '각자')] }] },

  /* 68 */ { week: 68, title: g('Root, fundamental, update', '뿌리, 근본적인, 업데이트하다'), chapterTitle: '根',
    words: [W('根', 'gēn', 'root', '뿌리, 근원'), W('根本', 'gēnběn', 'fundamental', '근본적인', pos.adj), W('更换', 'gēnghuàn', 'to replace', '교체하다', pos.verb), W('更新', 'gēngxīn', 'to update', '업데이트하다', pos.verb), W('公布', 'gōngbù', 'to announce', '발표하다', pos.verb), W('工程', 'gōngchéng', 'project', '공사, 프로젝트')],
    listen: [P('这棵树的根很深。', 'Zhè kē shù de gēn hěn shēn.', 'This tree has deep roots.', '이 나무는 뿌리가 깊어요.'), P('考试成绩明天公布。', 'Kǎoshì chéngjì míngtiān gōngbù.', 'The exam results will be announced tomorrow.', '시험 성적은 내일 발표돼요.')],
    builds: [build('This project is very big.', '이 프로젝트는 아주 커요.', ['这个', '工程', '很', '大', '。'], ['更换', '更新'])],
    fill: fill(['这个软件需要定期', null, '。'], ['更新'], ['更换', '公布']),
    bubble: P('问题的根本原因是什么？', 'Wèntí de gēnběn yuányīn shì shénme?', 'What is the root cause of the problem?', '문제의 근본 원인은 무엇인가요?'),
    dialogue: [A('手机的电池坏了，怎么办？', 'Shǒujī de diànchí huài le, zěnme bàn?', 'The phone battery is broken. What should I do?', '휴대폰 배터리가 고장 났어요. 어떡하죠?'), B('换一个新的电池就行。根本的问题是系统老了，工程组正在更新。', 'Huàn yí ge xīn de diànchí jiù xíng. Gēnběn de wèntí shì xìtǒng lǎo le, gōngchéngzǔ zhèngzài gēngxīn.', 'Just replace it with a new battery. The fundamental problem is that the system is old, and the engineering team is updating it.', '새 배터리로 바꾸면 돼요. 근본적인 문제는 시스템이 낡았다는 거예요. 엔지니어링 팀이 업데이트하고 있어요.')],
    q: g('What is the fundamental problem?', '근본적인 문제는 무엇인가요?'),
    speaks: [speak(['我们要更换这些旧设备。'], 'Wǒmen yào gēnghuàn zhèxiē jiù shèbèi.', 'We need to replace these old devices.', '우리는 이 오래된 장비들을 교체해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('根', 'root', '뿌리, 근원'), N('根本', 'fundamental', '근본적인'), N('更换', 'to replace', '교체하다'), N('更新', 'to update', '업데이트하다'), N('公布', 'to announce', '발표하다'), N('工程', 'project', '공사, 프로젝트')] }] },

  /* 69 */ { week: 69, title: g('Engineer, tool, civil servant', '엔지니어, 도구, 공무원'), chapterTitle: '工程师',
    words: [W('工程师', 'gōngchéngshī', 'engineer', '엔지니어'), W('工具', 'gōngjù', 'tool', '도구'), W('功能', 'gōngnéng', 'function', '기능'), W('公平', 'gōngpíng', 'fair', '공평한', pos.adj), W('公务员', 'gōngwùyuán', 'civil servant', '공무원'), W('恭喜', 'gōngxǐ', 'to congratulate', '축하하다', pos.verb)],
    listen: [P('他是一名很厉害的工程师。', 'Tā shì yì míng hěn lìhai de gōngchéngshī.', 'He is a very capable engineer.', '그는 아주 유능한 엔지니어예요.'), P('这个新功能很实用。', 'Zhège xīn gōngnéng hěn shíyòng.', 'This new feature is very practical.', '이 새 기능은 아주 실용적이에요.')],
    builds: [build('He fixed the chair with a tool.', '그는 도구로 의자를 고쳤어요.', ['他', '用', '工具', '修好', '了', '椅子', '。'], ['功能', '公务员'])],
    fill: fill(['他想成为一名', null, '。'], ['公务员'], ['工程师', '工具']),
    bubble: P('恭喜你考上了大学！', 'Gōngxǐ nǐ kǎo shàng le dàxué!', 'Congratulations on getting into university!', '대학 합격 축하해요!'),
    dialogue: [A('我考上公务员了！', 'Wǒ kǎo shàng gōngwùyuán le!', 'I passed the civil service exam!', '공무원 시험에 붙었어요!'), B('恭喜恭喜！处理事情要公平，你一定会做得很好。', 'Gōngxǐ gōngxǐ! Chǔlǐ shìqing yào gōngpíng, nǐ yídìng huì zuò de hěn hǎo.', 'Congratulations! Handle things fairly, and you will surely do very well.', '축하해요! 일을 공평하게 처리하면 분명 잘하실 거예요.')],
    q: g('What did A do?', 'A는 무엇을 했나요?'),
    speaks: [speak(['这个工具的功能很多。'], 'Zhège gōngjù de gōngnéng hěn duō.', 'This tool has many functions.', '이 도구는 기능이 많아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('工程师', 'engineer', '엔지니어'), N('工具', 'tool', '도구'), N('功能', 'function', '기능'), N('公平', 'fair', '공평한'), N('公务员', 'civil servant', '공무원'), N('恭喜', 'to congratulate', '축하하다')] }] },

  /* 70 */ { week: 70, title: g('Industry, craft, contribute', '공업, 공예, 기여하다'), chapterTitle: '工业',
    words: [W('工业', 'gōngyè', 'industry', '공업'), W('工艺', 'gōngyì', 'craftsmanship', '공예'), W('公寓', 'gōngyù', 'apartment', '아파트'), W('贡献', 'gòngxiàn', 'to contribute', '기여하다', pos.verb), W('共享', 'gòngxiǎng', 'to share', '공유하다', pos.verb), W('沟通', 'gōutōng', 'to communicate', '소통하다', pos.verb)],
    listen: [P('这个城市的工业很发达。', 'Zhège chéngshì de gōngyè hěn fādá.', 'This city’s industry is very developed.', '이 도시의 공업은 아주 발달했어요.'), P('他为公司做出了很大贡献。', 'Tā wèi gōngsī zuòchū le hěn dà gòngxiàn.', 'He made a great contribution to the company.', '그는 회사에 큰 기여를 했어요.')],
    builds: [build('We need to strengthen communication.', '우리는 소통을 강화해야 해요.', ['我们', '要', '加强', '沟通', '。'], ['贡献', '公寓'])],
    fill: fill(['这件', null, '品做得很精致。'], ['工艺'], ['工业', '共享']),
    bubble: P('我们住在一个小公寓里。', 'Wǒmen zhù zài yí ge xiǎo gōngyù lǐ.', 'We live in a small apartment.', '우리는 작은 아파트에 살아요.'),
    dialogue: [A('你们公司的员工能共享资料吗？', 'Nǐmen gōngsī de yuángōng néng gòngxiǎng zīliào ma?', 'Can your company’s employees share materials?', '회사 직원들이 자료를 공유할 수 있어요?'), B('可以。大家经常沟通，每个人都为团队做出贡献。', 'Kěyǐ. Dàjiā jīngcháng gōutōng, měi ge rén dōu wèi tuánduì zuòchū gòngxiàn.', 'Yes. Everyone communicates often, and each person contributes to the team.', '네. 모두 자주 소통하고, 각자 팀에 기여하고 있어요.')],
    q: g('How often do they communicate?', '그들은 얼마나 자주 소통하나요?'),
    speaks: [speak(['这些资料可以共享。'], 'Zhèxiē zīliào kěyǐ gòngxiǎng.', 'These materials can be shared.', '이 자료들은 공유할 수 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('工业', 'industry', '공업'), N('工艺', 'craftsmanship', '공예'), N('公寓', 'apartment', '아파트'), N('贡献', 'to contribute', '기여하다'), N('共享', 'to share', '공유하다'), N('沟通', 'to communicate', '소통하다')] }] },
];
