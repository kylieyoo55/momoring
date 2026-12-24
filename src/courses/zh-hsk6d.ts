// HSK 6 exam prep, part D: lessons 31–40 (HSK 3.0 Level 6, words 3781–3840 in list order).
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

export const HSK6D: Lesson[] = [
  /* 31 */ { week: 31, title: g('Abstract, worry, prepare, initial, come on stage, elementary', '추상적인, 걱정하다, 준비하다, 초기의, 등장하다, 초등의'), chapterTitle: '抽象',
    words: [W('抽象', 'chōuxiàng', 'abstract', '추상적인', pos.adj), W('愁', 'chóu', 'to worry about', '걱정하다', pos.verb), W('筹备', 'chóubèi', 'to prepare for', '준비하다', pos.verb), W('初步', 'chūbù', 'initial; preliminary', '초기의', pos.adj), W('出场', 'chūchǎng', 'to come on stage', '등장하다', pos.verb), W('初等', 'chūděng', 'elementary; primary', '초등의', pos.adj)],
    listen: [P('这个概念太抽象了。', 'Zhège gàiniàn tài chōuxiàng le.', 'This concept is too abstract.', '이 개념은 너무 추상적이에요.'), P('我们正在筹备晚会。', 'Wǒmen zhèngzài chóubèi wǎnhuì.', 'We are preparing the evening party.', '우리는 저녁 행사를 준비하고 있어요.')],
    builds: [build('The preparations have only just started.', '준비는 이제 막 시작됐어요.', ['筹备', '工作', '才', '刚', '开始', '。'], ['抽象', '愁'])],
    fill: fill(['这个方案还处在', null, '阶段。'], ['初步'], ['出场', '初等']),
    bubble: P('他很愁这件事。', 'Tā hěn chóu zhè jiàn shì.', 'He is very worried about this matter.', '그는 이 일로 많이 걱정해요.'),
    dialogue: [A('活动准备得怎么样了？', 'Huódòng zhǔnbèi de zěnmeyàng le?', 'How is the event preparation going?', '행사 준비는 어떻게 돼 가요?'), B('还在初步阶段。我有点愁，因为节目太抽象，观众可能看不懂。明天的嘉宾出场前，我们要再讨论一次。', 'Hái zài chūbù jiēduàn. Wǒ yǒudiǎn chóu, yīnwèi jiémù tài chōuxiàng, guānzhòng kěnéng kàn bu dǒng. Míngtiān de jiābīn chūchǎng qián, wǒmen yào zài tǎolùn yí cì.', 'It is still at the initial stage. I am a bit worried, because the program is too abstract and the audience may not understand it. Before the guests come on stage tomorrow, we must discuss it once more.', '아직 초기 단계예요. 프로그램이 너무 추상적이라 관객이 이해하지 못할까 봐 걱정이에요. 내일 손님이 등장하기 전에 한 번 더 논의해야 해요.')],
    q: g('What is B worried about?', 'B는 무엇을 걱정하나요?'),
    speaks: [speak(['我们要认真筹备这次活动。'], 'Wǒmen yào rènzhēn chóubèi zhè cì huódòng.', 'We must carefully prepare for this event.', '우리는 이번 행사를 성실하게 준비해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('抽象', 'abstract', '추상적인'), N('愁', 'to worry about', '걱정하다'), N('筹备', 'to prepare for', '준비하다'), N('初步', 'initial; preliminary', '초기의'), N('出场', 'to come on stage', '등장하다'), N('初等', 'elementary; primary', '초등의')] }] },

  /* 32 */ { week: 32, title: g('Leave the country, exert effort, famous, discrepancy, show, outing', '출국하다, 힘을 쏟다, 유명한, 차이, 제시하다, 나들이'), chapterTitle: '出境',
    words: [W('出境', 'chūjìng', 'to leave a country', '출국하다', pos.verb), W('出力', 'chūlì', 'to exert effort', '힘을 쏟다', pos.verb), W('出名', 'chūmíng', 'famous; well-known', '유명한', pos.adj), W('出入', 'chūrù', 'discrepancy; to come and go', '차이', pos.noun), W('出示', 'chūshì', 'to show; to present', '제시하다', pos.verb), W('出游', 'chūyóu', 'to go on an outing', '나들이 가다', pos.verb)],
    listen: [P('出境时要出示护照。', 'Chūjìng shí yào chūshì hùzhào.', 'You must show your passport when leaving the country.', '출국할 때 여권을 보여 주셔야 해요.'), P('这家餐厅很出名。', 'Zhè jiā cāntīng hěn chūmíng.', 'This restaurant is very famous.', '이 식당은 아주 유명해요.')],
    builds: [build('Please show your ticket.', '표를 보여 주세요.', ['请', '出示', '您的', '票', '。'], ['出入', '出游'])],
    fill: fill(['这两份报告的数字有', null, '。'], ['出入'], ['出力', '出名']),
    bubble: P('我们要为公司出力。', 'Wǒmen yào wèi gōngsī chūlì.', 'We must put in effort for the company.', '우리는 회사를 위해 힘을 쏟아야 해요.'),
    dialogue: [A('你们这次出游去哪儿？', 'Nǐmen zhè cì chūyóu qù nǎr?', 'Where are you going on this trip?', '이번에 어디로 나들이 가세요?'), B('我们打算出境去日本，那里很出名的温泉。出境前要先出示证件，行程和费用有点出入，还需要再确认。', 'Wǒmen dǎsuàn chūjìng qù Rìběn, nàlǐ hěn chūmíng de wēnquán. Chūjìng qián yào xiān chūshì zhèngjiàn, xíngchéng hé fèiyòng yǒudiǎn chūrù, hái xūyào zài quèrèn.', 'We plan to leave the country for Japan, where the hot springs are very famous. Before leaving, we must show our ID. The schedule and costs are a little different, so we still need to confirm them.', '일본에 출국할 계획이에요. 그곳 온천이 아주 유명해요. 출국 전에 신분증을 보여 줘야 해요. 일정과 비용에 차이가 있어서 다시 확인해야 해요.')],
    q: g('What must they do before leaving the country?', '출국 전에 무엇을 해야 하나요?'),
    speaks: [speak(['请出示你的登机牌。'], 'Qǐng chūshì nǐ de dēngjīpái.', 'Please show your boarding pass.', '탑승권을 보여 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('出境', 'to leave a country', '출국하다'), N('出力', 'to exert effort', '힘을 쏟다'), N('出名', 'famous; well-known', '유명한'), N('出入', 'discrepancy; to come and go', '차이'), N('出示', 'to show; to present', '제시하다'), N('出游', 'to go on an outing', '나들이 가다')] }] },

  /* 33 */ { week: 33, title: g('Remove, unless, store, penalize, save, everywhere', '제거하다, ~이 아니라면, 저장하다, 처벌하다, 저축하다, 도처에'), chapterTitle: '除',
    words: [W('除', 'chú', 'to remove; except', '제거하다, ~외에', pos.verb), W('除非', 'chúfēi', 'unless; only if', '~이 아니라면', pos.conj), W('储存', 'chǔcún', 'to store; to stockpile', '저장하다', pos.verb), W('处罚', 'chǔfá', 'to penalize; to punish', '처벌하다', pos.verb), W('储蓄', 'chǔxù', 'to save money; savings', '저축하다', pos.verb), W('处处', 'chùchù', 'everywhere; in all respects', '도처에', pos.adv)],
    listen: [P('除了周末，我每天都上班。', 'Chú le zhōumò, wǒ měitiān dōu shàngbān.', 'Except weekends, I go to work every day.', '주말을 빼고는 매일 출근해요.'), P('除非下雨，我们就去公园。', 'Chúfēi xià yǔ, wǒmen jiù qù gōngyuán.', 'Unless it rains, we will go to the park.', '비가 오지 않는 한 공원에 갈 거예요.')],
    builds: [build('Unless you agree, I won’t go.', '당신이 동의하지 않는 한 저는 안 갈 거예요.', ['除非', '你', '同意', '，', '我', '不去', '。'], ['储存', '处罚'])],
    fill: fill(['这个城市到', null, '都有公园。'], ['处处'], ['除非', '储蓄']),
    bubble: P('他每个月都在储蓄。', 'Tā měi ge yuè dōu zài chǔxù.', 'He saves money every month.', '그는 매달 저축을 해요.'),
    dialogue: [A('你为什么要把文件储存在电脑里？', 'Nǐ wèishénme yào bǎ wénjiàn chǔcún zài diànnǎo lǐ?', 'Why do you store the files on the computer?', '왜 파일을 컴퓨터에 저장해요?'), B('除了电脑，我还有备份，除非断电，否则数据不会丢。违反规定会受到处罚，所以我处处小心。', 'Chú le diànnǎo, wǒ hái yǒu bèifèn, chúfēi duàn diàn, fǒuzé shùjù bú huì diū. Wéifǎn guīdìng huì shòudào chǔfá, suǒyǐ wǒ chùchù xiǎoxīn.', 'Besides the computer, I also have a backup. Unless the power goes out, the data will not be lost. Breaking the rules brings penalties, so I am careful everywhere.', '컴퓨터 말고도 백업이 있어요. 정전이 되지 않는 한 데이터는 사라지지 않아요. 규정을 어기면 처벌을 받으니 어디서나 조심해요.')],
    q: g('When would the data be lost?', '데이터는 언제 사라질 수 있나요?'),
    speaks: [speak(['我每个月都储蓄一些钱。'], 'Wǒ měi ge yuè dōu chǔxù yìxiē qián.', 'I save some money every month.', '저는 매달 돈을 조금씩 저축해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('除', 'to remove; except', '제거하다, ~외에'), N('除非', 'unless; only if', '~이 아니라면'), N('储存', 'to store; to stockpile', '저장하다'), N('处罚', 'to penalize; to punish', '처벌하다'), N('储蓄', 'to save money; savings', '저축하다'), N('处处', 'everywhere; in all respects', '도처에')] }] },

  /* 34 */ { week: 34, title: g('Inherit, convey, infect, infectious disease, impart, transmit', '계승하다, 전달하다, 감염시키다, 전염병, 가르쳐 주다, 전송하다'), chapterTitle: '传承',
    words: [W('传承', 'chuánchéng', 'to pass on; to inherit', '계승하다', pos.verb), W('传达', 'chuándá', 'to convey; to pass on', '전달하다', pos.verb), W('传染', 'chuánrǎn', 'to infect', '감염시키다', pos.verb), W('传染病', 'chuánrǎnbìng', 'infectious disease', '전염병'), W('传授', 'chuánshòu', 'to impart; to pass on', '가르쳐 주다', pos.verb), W('传输', 'chuánshū', 'to transmit', '전송하다', pos.verb)],
    listen: [P('这门手艺需要传承下去。', 'Zhè mén shǒuyì xūyào chuánchéng xiàqù.', 'This craft needs to be passed on.', '이 기술은 계속 전해져야 해요.'), P('这种病会传染。', 'Zhè zhǒng bìng huì chuánrǎn.', 'This disease is contagious.', '이 병은 전염돼요.')],
    builds: [build('The coach imparts skills to the students.', '코치는 학생들에게 기술을 가르쳐요.', ['教练', '向学生', '传授', '技术', '。'], ['传染', '传达'])],
    fill: fill(['请把会议的结果', null, '给大家。'], ['传达'], ['传染', '传输']),
    bubble: P('数据传输得很快。', 'Shùjù chuánshū de hěn kuài.', 'Data is transmitted very quickly.', '데이터가 아주 빨리 전송돼요.'),
    dialogue: [A('你们的老师傅还在吗？', 'Nǐmen de lǎo shīfu hái zài ma?', 'Is your old master still around?', '노장 장인께서는 아직 계세요?'), B('在。他一直在传授技艺，希望把手艺传承下去。最近有传染病，他也提醒我们注意，不要把病传染给别人。', 'Zài. Tā yìzhí zài chuánshòu jìyì, xīwàng bǎ shǒuyì chuánchéng xiàqù. Zuìjìn yǒu chuánrǎnbìng, tā yě tíxǐng wǒmen zhùyì, bú yào bǎ bìng chuánrǎn gěi biérén.', 'Yes, he is still teaching the craft and hopes to pass the skill on. Recently there has been an infectious disease, and he also reminded us to be careful not to infect others.', '네, 계세요. 계속 기술을 가르치며 전승되기를 바라세요. 요즘 전염병이 있어서 다른 사람에게 옮기지 않도록 조심하라고 하셨어요.')],
    q: g('What did the master remind them about?', '장인께서는 무엇을 조심하라고 하셨나요?'),
    speaks: [speak(['请把这份文件传输给我。'], 'Qǐng bǎ zhè fèn wénjiàn chuánshū gěi wǒ.', 'Please send this document to me.', '이 문서를 저에게 전송해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('传承', 'to pass on; to inherit', '계승하다'), N('传达', 'to convey; to pass on', '전달하다'), N('传染', 'to infect', '감염시키다'), N('传染病', 'infectious disease', '전염병'), N('传授', 'to impart; to pass on', '가르쳐 주다'), N('传输', 'to transmit', '전송하다')] }] },

  /* 35 */ { week: 35, title: g('Pass through, fax, ship, string, window, found', '지나가다, 팩스, 배, 꿰다, 창구, 설립하다'), chapterTitle: '穿过',
    words: [W('穿过', 'chuānguò', 'to pass through', '지나가다', pos.verb), W('传真', 'chuánzhēn', 'fax', '팩스'), W('船只', 'chuánzhī', 'ship; boat', '배'), W('串', 'chuàn', 'string; measure word for strings', '꿰다', pos.mw), W('窗口', 'chuāngkǒu', 'window; service counter', '창구'), W('创办', 'chuàngbàn', 'to found; to establish', '설립하다', pos.verb)],
    listen: [P('火车穿过了一座山。', 'Huǒchē chuānguò le yí zuò shān.', 'The train passed through a mountain.', '기차가 산을 지나갔어요.'), P('请把合同用传真发过来。', 'Qǐng bǎ hétong yòng chuánzhēn fā guòlái.', 'Please send the contract to me by fax.', '계약서를 팩스로 보내 주세요.')],
    builds: [build('Please send the contract by fax.', '계약서를 팩스로 보내 주세요.', ['请', '用', '传真', '发', '合同', '。'], ['船只', '窗口'])],
    fill: fill(['请到二号', null, '办理手续。'], ['窗口'], ['串', '创办']),
    bubble: P('这些船只停在港口。', 'Zhèxiē chuánzhī tíng zài gǎngkǒu.', 'These ships are parked at the port.', '이 배들은 항구에 정박해 있어요.'),
    dialogue: [A('你们公司是什么时候创办的？', 'Nǐmen gōngsī shì shénme shíhou chuàngbàn de?', 'When was your company founded?', '회사는 언제 설립하셨어요?'), B('是十年前创办的。当时我们用传真联系客户，船只运货也要经过很多地方。现在我们穿过不同的窗口处理业务，效率高了很多。', 'Shì shí nián qián chuàngbàn de. Dāngshí wǒmen yòng chuánzhēn liánxì kèhù, chuánzhī yùn huò yě yào jīngguò hěn duō dìfang. Xiànzài wǒmen chuānguò bùtóng de chuāngkǒu chǔlǐ yèwù, xiàolǜ gāo le hěn duō.', 'It was founded ten years ago. Back then we contacted clients by fax, and ships had to pass through many places to deliver goods. Now we go through different counters to handle business, and efficiency has improved a lot.', '10년 전에 설립했어요. 그때는 팩스로 고객에게 연락했고, 배로 물건을 나르려면 여러 곳을 거쳐야 했어요. 지금은 여러 창구를 거쳐 업무를 처리해서 효율이 많이 올랐어요.')],
    q: g('How did they contact clients back then?', '그때는 고객에게 어떻게 연락했나요?'),
    speaks: [speak(['我们要穿过这条小路。'], 'Wǒmen yào chuānguò zhè tiáo xiǎo lù.', 'We are going to pass through this small path.', '우리는 이 작은 길을 지나갈 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('穿过', 'to pass through', '지나가다'), N('传真', 'fax', '팩스'), N('船只', 'ship; boat', '배'), N('串', 'string; measure word for strings', '꿰다'), N('窗口', 'window; service counter', '창구'), N('创办', 'to found; to establish', '설립하다')] }] },

  /* 36 */ { week: 36, title: g('Rush in, establish, set up, creative idea, vertical, rush', '뛰어들다, 세우다, 설립하다, 창의적 아이디어, 수직의, 돌진하다'), chapterTitle: '闯',
    words: [W('闯', 'chuǎng', 'to rush in; to break through', '뛰어들다', pos.verb), W('创建', 'chuàngjiàn', 'to found; to establish', '세우다', pos.verb), W('创立', 'chuànglì', 'to set up', '설립하다', pos.verb), W('创意', 'chuàngyì', 'creative idea', '창의적 아이디어', pos.noun), W('垂直', 'chuízhí', 'to be vertical; perpendicular', '수직의', pos.adj), W('纯', 'chún', 'pure; purely', '순수한', pos.adj)],
    listen: [P('他敢闯，也敢创新。', 'Tā gǎn chuǎng, yě gǎn chuàngxīn.', 'He dares to take risks and dares to innovate.', '그는 과감하게 도전하고 혁신도 해요.'), P('这条线是垂直的。', 'Zhè tiáo xiàn shì chuízhí de.', 'This line is vertical.', '이 선은 수직이에요.')],
    builds: [build('This is a pure creative idea.', '이것은 순수한 창의적 아이디어예요.', ['这是', '一个', '纯', '创意', '。'], ['闯', '垂直'])],
    fill: fill(['这个品牌是十年前', null, '的。'], ['创立'], ['闯', '纯']),
    bubble: P('墙必须垂直安装。', 'Qiáng bìxū chuízhí ānzhuāng.', 'The wall must be installed vertically.', '벽은 반드시 수직으로 설치해야 해요.'),
    dialogue: [A('你们的新产品想法从哪里来？', 'Nǐmen de xīn chǎnpǐn xiǎngfǎ cóng nǎlǐ lái?', 'Where did your new product idea come from?', '새 제품 아이디어는 어디서 나왔어요?'), B('是团队的创意。我们敢闯市场，还想创建一个新的平台。纯靠想象还不够，设计的墙面要垂直、结构要稳。', 'Shì tuánduì de chuàngyì. Wǒmen gǎn chuǎng shìchǎng, hái xiǎng chuàngjiàn yí ge xīn de píngtái. Chún kào xiǎngxiàng hái bú gòu, shèjì de qiángmiàn yào chuízhí, jiégòu yào wěn.', 'It came from the team’s creativity. We dare to enter the market and want to build a new platform. Imagination alone is not enough; the design of the walls must be vertical and the structure must be stable.', '팀의 창의적 아이디어에서 나왔어요. 과감히 시장에 뛰어들고 새 플랫폼도 만들고 싶어요. 상상만으로는 부족하고, 설계한 벽은 수직이어야 하고 구조도 안정적이어야 해요.')],
    q: g('What are they planning to build?', '그들은 무엇을 만들려고 하나요?'),
    speaks: [speak(['我们要闯出一条新路。'], 'Wǒmen yào chuǎng chū yì tiáo xīn lù.', 'We must blaze a new path.', '우리는 새로운 길을 개척해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('闯', 'to rush in; to break through', '뛰어들다'), N('创建', 'to found; to establish', '세우다'), N('创立', 'to set up', '설립하다'), N('创意', 'creative idea', '창의적 아이디어'), N('垂直', 'to be vertical; perpendicular', '수직의'), N('纯', 'pure; purely', '순수한')] }] },

  /* 37 */ { week: 37, title: g('Pure, porcelain, now, stab, number of times, hurried', '순수한, 도자기, 지금, 찌르다, 횟수, 바쁜'), chapterTitle: '纯',
    words: [W('出于', 'chūyú', 'to stem from; to act out of', '~에서 비롯된', pos.verb), W('瓷器', 'cíqì', 'chinaware; porcelain', '도자기'), W('此刻', 'cǐkè', 'this moment; now', '지금'), W('刺', 'cì', 'to stab; thorn', '찌르다', pos.verb), W('次数', 'cìshù', 'number of times; frequency', '횟수'), W('匆匆', 'cōngcōng', 'hurried', '바쁜', pos.adj)],
    listen: [P('这个瓷器很纯净。', 'Zhège cíqì hěn chúnjìng.', 'This porcelain is very pure.', '이 도자기는 아주 순수해 보여요.'), P('他此刻很忙。', 'Tā cǐkè hěn máng.', 'He is very busy right now.', '그는 지금 아주 바빠요.')],
    builds: [build('He is very busy right now.', '그는 지금 아주 바빠요.', ['他', '此刻', '很', '忙', '。'], ['刺', '次数'])],
    fill: fill(['这几次的', null, '太多了。'], ['次数'], ['瓷器', '匆匆']),
    bubble: P('他匆匆离开了。', 'Tā cōngcōng líkāi le.', 'He left in a hurry.', '그는 서둘러 떠났어요.'),
    dialogue: [A('这个瓷器是什么时候做的？', 'Zhège cíqì shì shénme shíhou zuò de?', 'When was this porcelain made?', '이 도자기는 언제 만든 거예요?'), B('很久以前的。此刻我们看到的釉色很纯，我小心地拿着，防止刺破手。这次修复的次数不少，我得匆匆地去下一个工作室。', 'Hěn jiǔ yǐqián de. Cǐkè wǒmen kàn dào de yòusè hěn chún, wǒ xiǎoxīn de názhe, fángzhǐ cì pò shǒu. Zhè cì xiūfù de cìshù bù shǎo, wǒ děi cōngcōng de qù xià yí ge gōngzuòshì.', 'It was made long ago. The glaze we see right now is very pure, so I hold it carefully to keep it from cutting my hand. This repair has taken quite a number of tries, and I have to hurry to the next studio.', '아주 오래전에 만든 거예요. 지금 보이는 유약은 아주 맑아서 손을 베이지 않게 조심히 들고 있어요. 이번 수리는 횟수가 많아서 다음 작업실로 서둘러 가야 해요.')],
    q: g('Where is B going next?', 'B는 다음에 어디로 가나요?'),
    speaks: [speak(['此刻请保持安静。'], 'Cǐkè qǐng bǎochí ānjìng.', 'Please keep quiet at this moment.', '지금은 조용히 해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('出于', 'to stem from; to act out of', '~에서 비롯된'), N('瓷器', 'chinaware; porcelain', '도자기'), N('此刻', 'this moment; now', '지금'), N('刺', 'to stab; thorn', '찌르다'), N('次数', 'number of times; frequency', '횟수'), N('匆匆', 'hurried', '바쁜')] }] },

  /* 38 */ { week: 38, title: g('Ever, vinegar, crisp, fragile, village, store', '여태껏, 식초, 바삭한, 연약한, 마을, 저장하다'), chapterTitle: '从未',
    words: [W('从未', 'cóngwèi', 'never', '여태껏 ~한 적 없다', pos.adv), W('从业', 'cóngyè', 'to work in a trade', '종사하다', pos.verb), W('醋', 'cù', 'vinegar', '식초'), W('脆', 'cuì', 'crisp; brittle', '바삭한', pos.adj), W('脆弱', 'cuìruò', 'fragile; vulnerable', '연약한', pos.adj), W('村庄', 'cūnzhuāng', 'village; hamlet', '마을')],
    listen: [P('我从未去过那个村庄。', 'Wǒ cóngwèi qù guo nà ge cūnzhuāng.', 'I have never been to that village.', '저는 그 마을에 한 번도 가 본 적이 없어요.'), P('这种饼干很脆。', 'Zhè zhǒng bǐnggān hěn cuì.', 'This kind of cookie is very crisp.', '이 과자는 아주 바삭해요.')],
    builds: [build('I have never worked in this trade.', '저는 이 업종에서 일해 본 적이 없어요.', ['我', '从未', '从业', '过', '这个行业', '。'], ['醋', '脆'])],
    fill: fill(['这道菜要加一点', null, '。'], ['醋'], ['脆', '村庄']),
    bubble: P('这个系统很脆弱。', 'Zhège xìtǒng hěn cuìruò.', 'This system is very fragile.', '이 시스템은 아주 취약해요.'),
    dialogue: [A('你为什么一直在这个村庄做事？', 'Nǐ wèishénme yìzhí zài zhège cūnzhuāng zuò shì?', 'Why have you been working in this village all along?', '왜 이 마을에서 계속 일하셨어요?'), B('我从业十年了，从未离开这里。村里的食物很有特色，比如用醋做的脆菜。不过这里的经济很脆弱，我们要一起帮忙。', 'Wǒ cóngyè shí nián le, cóngwèi líkāi zhèlǐ. Cūnlǐ de shíwù hěn yǒu tèsè, bǐrú yòng cù zuò de cuì cài. Búguò zhèlǐ de jīngjì hěn cuìruò, wǒmen yào yìqǐ bāngmáng.', 'I have worked here for ten years and have never left. The food in the village has its own character, like crisp vegetables made with vinegar. But the local economy is fragile, so we must help each other.', '여기서 10년째 일했고 한 번도 떠난 적이 없어요. 마을 음식은 특색이 있어요. 식초로 만든 바삭한 채소 같은 것이요. 그런데 이곳 경제는 취약해서 다 같이 도와야 해요.')],
    q: g('Why does the village need help?', '마을은 왜 도움이 필요한가요?'),
    speaks: [speak(['这个村庄的水果很甜。'], 'Zhège cūnzhuāng de shuǐguǒ hěn tián.', 'The fruit in this village is very sweet.', '이 마을의 과일은 아주 달아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('从未', 'never', '여태껏 ~한 적 없다'), N('从业', 'to work in a trade', '종사하다'), N('醋', 'vinegar', '식초'), N('脆', 'crisp; brittle', '바삭한'), N('脆弱', 'fragile; vulnerable', '연약한'), N('村庄', 'village; hamlet', '마을')] }] },

  /* 39 */ { week: 39, title: g('Store, inch, setback, put up, match, reply', '저장하다, 촌, 좌절, 세우다, 어울리다, 답변하다'), chapterTitle: '存储',
    words: [W('存储', 'cúnchǔ', 'to store; to save', '저장하다', pos.verb), W('寸', 'cùn', 'Chinese inch', '촌'), W('挫折', 'cuòzhé', 'setback', '좌절'), W('搭', 'dā', 'to put up; to connect', '세우다', pos.verb), W('搭配', 'dāpèi', 'to match; well matched', '어울리다', pos.verb), W('答复', 'dáfù', 'to answer; to reply', '답변하다', pos.verb)],
    listen: [P('这些资料都存储在云端。', 'Zhèxiē zīliào dōu cúnchǔ zài yúnduān.', 'All this material is stored in the cloud.', '이 자료는 모두 클라우드에 저장돼 있어요.'), P('这次挫折让他成长了。', 'Zhè cì cuòzhé ràng tā chéngzhǎng le.', 'This setback helped him grow.', '이번 좌절로 그는 성장했어요.')],
    builds: [build('Please reply to the email as soon as possible.', '이메일에 최대한 빨리 답변해 주세요.', ['请', '尽快', '答复', '这封', '邮件', '。'], ['搭配', '寸'])],
    fill: fill(['这块布的长度只有一', null, '。'], ['寸'], ['搭', '挫折']),
    bubble: P('这两种颜色很搭配。', 'Zhè liǎng zhǒng yánsè hěn dāpèi.', 'These two colors go well together.', '이 두 색깔은 잘 어울려요.'),
    dialogue: [A('你们的系统怎么还没搭好？', 'Nǐmen de xìtǒng zěnme hái méi dā hǎo?', 'Why isn’t your system set up yet?', '시스템은 왜 아직 안 세웠어요?'), B('遇到一些挫折，数据存储的部分还要调整。我们会尽快答复客户。方案和硬件也要搭配好，不然速度跟不上。', 'Yùdào yìxiē cuòzhé, shùjù cúnchǔ de bùfen hái yào tiáozhěng. Wǒmen huì jǐnkuài dáfù kèhù. Fāng’àn hé yìngjiàn yě yào dāpèi hǎo, bùrán sùdù gēn bu shàng.', 'We ran into some setbacks, and the data storage part still needs adjusting. We will reply to the client as soon as possible. The plan and the hardware also need to match, or the speed won’t keep up.', '몇 가지 좌절이 있었고 데이터 저장 부분을 아직 조정해야 해요. 고객에게 최대한 빨리 답변할게요. 방안과 하드웨어도 맞아야 해요. 그렇지 않으면 속도가 따라오지 못해요.')],
    q: g('When will they answer the client?', '고객에게는 언제 답변하나요?'),
    speaks: [speak(['我们要搭好这个平台。'], 'Wǒmen yào dā hǎo zhège píngtái.', 'We must put this platform together well.', '우리는 이 플랫폼을 잘 세워야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('存储', 'to store; to save', '저장하다'), N('寸', 'Chinese inch', '촌'), N('挫折', 'setback', '좌절'), N('搭', 'to put up; to connect', '세우다'), N('搭配', 'to match; well matched', '어울리다'), N('答复', 'to answer; to reply', '답변하다')] }] },

  /* 40 */ { week: 40, title: g('Deal with, move, strike, fight, clock in, be', '교제하다, 감동시키다, 타격을 주다, 싸우다, 출근 체크하다'), chapterTitle: '打交道',
    words: [W('打交道', 'dǎ jiāodao', 'to deal with; to have dealings with', '교제하다', pos.verb), W('打动', 'dǎdòng', 'to move; to touch', '감동시키다', pos.verb), W('打击', 'dǎjī', 'to strike; to crack down on', '타격을 주다', pos.verb), W('打架', 'dǎjià', 'to fight; to scuffle', '싸우다', pos.verb), W('打卡', 'dǎkǎ', 'to clock in; to check in', '출근 체크하다', pos.verb), W('匆忙', 'cōngmáng', 'hasty; hurried', '급한', pos.adj)],
    listen: [P('我不想跟他打交道。', 'Wǒ bù xiǎng gēn tā dǎ jiāodao.', 'I don’t want to deal with him.', '저는 그와 교제하고 싶지 않아요.'), P('他的故事很打动人。', 'Tā de gùshi hěn dǎdòng rén.', 'His story is very moving.', '그의 이야기는 아주 감동적이에요.')],
    builds: [build('The boys were fighting in the park.', '아이들이 공원에서 싸우고 있었어요.', ['孩子们', '在公园', '打架', '。'], ['打击', '打卡'])],
    fill: fill(['每天早上八点要', null, '。'], ['打卡'], ['打架', '打动']),
    bubble: P('这次打击很大。', 'Zhè cì dǎjī hěn dà.', 'This blow was very hard.', '이번 타격은 아주 컸어요.'),
    dialogue: [A('你为什么不跟那家公司打交道了？', 'Nǐ wèishénme bù gēn nà jiā gōngsī dǎ jiāodao le?', 'Why did you stop dealing with that company?', '왜 그 회사와 거래를 끊으셨어요?'), B('他们的人很难沟通，还经常打架式地争论。我不被他们的方案打动。最近的打击也不小，但我还是会等他们答复。', 'Tāmen de rén hěn nán gōutōng, hái jīngcháng dǎ jiàshì de zhēnglùn. Wǒ bú bèi tāmen de fāng’àn dǎdòng. Zuìjìn de dǎjī yě bù xiǎo, dàn wǒ háishi huì děng tāmen dáfù.', 'Their people are hard to communicate with, and they often argue like a fight. Their plan did not move me. The recent blow was not small either, but I will still wait for their reply.', '그쪽 사람들은 소통이 어렵고 자주 싸우듯이 따져요. 그쪽 방안에는 마음이 움직이지 않았어요. 최근 타격도 적지 않았지만 그래도 답변을 기다릴 거예요.')],
    q: g('Why did B stop dealing with the company?', 'B는 왜 그 회사와 거래를 끊었나요?'),
    speaks: [speak(['我们要按时打卡上班。'], 'Wǒmen yào ànshí dǎkǎ shàngbān.', 'We must clock in on time for work.', '우리는 제때 출근 체크를 해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('打交道', 'to deal with; to have dealings with', '교제하다'), N('打动', 'to move; to touch', '감동시키다'), N('打击', 'to strike; to crack down on', '타격을 주다'), N('打架', 'to fight; to scuffle', '싸우다'), N('打卡', 'to clock in; to check in', '출근 체크하다'), N('匆忙', 'hasty; hurried', '급한')] }] },
];
