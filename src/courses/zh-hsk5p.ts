// HSK 5 exam prep, part P: lessons 151–160 (HSK 3.0 Level 5, words 2895–2954 in list order).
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

export const HSK5P: Lesson[] = [
  /* 151 */ { week: 151, title: g('Trend, area, pass away, right, entitlement, all one’s strength', '추세, 지역, 세상을 떠나다, 권리, 권리, 전력'), chapterTitle: '趋势',
    words: [W('趋势', 'qūshì', 'trend', '추세'), W('区域', 'qūyù', 'area, region', '지역'), W('去世', 'qùshì', 'to pass away', '세상을 떠나다', pos.verb), W('权', 'quán', 'right, authority', '권한', pos.noun), W('权利', 'quánlì', 'right, entitlement', '권리'), W('全力', 'quánlì', 'all one’s strength', '전력', pos.adv)],
    listen: [P('这是未来的发展趋势。', 'Zhè shì wèilái de fāzhǎn qūshì.', 'This is the future development trend.', '이것이 앞으로의 발전 추세예요.'), P('他的父亲去世了。', 'Tā de fùqin qùshì le.', 'His father passed away.', '그의 아버지가 세상을 떠나셨어요.')],
    builds: [build('This area is very quiet.', '이 지역은 아주 조용해요.', ['这个', '区域', '很', '安静', '。'], ['趋势', '权利'])],
    fill: fill(['每个人都有受教育的', null, '。'], ['权利'], ['区域', '去世']),
    bubble: P('我们要全力以赴。', 'Wǒmen yào quánlì yǐ fù.', 'We will go all out.', '우리는 전력을 다할 거예요.'),
    dialogue: [A('你为什么突然辞职？', 'Nǐ wèishénme tūrán cízhí?', 'Why did you suddenly quit?', '왜 갑자기 그만두셨어요?'), B('我父亲去世了，我想回到这个区域照顾家里。我尽力争取自己的权利，但也要全力处理家事。', 'Wǒ fùqin qùshì le, wǒ xiǎng huídào zhège qūyù zhàogù jiālǐ. Wǒ jìnlì zhēngqǔ zìjǐ de quánlì, dàn yě yào quánlì chǔlǐ jiāshì.', 'My father passed away, and I want to return to this area to take care of my family. I try my best to claim my rights, but I also have to put all my strength into family matters.', '아버지가 돌아가셔서 이 지역으로 돌아가 가족을 돌보려고 해요. 제 권리를 찾으려 노력하면서도 집안일에 전력을 다해야 해요.')],
    q: g('Why did B quit?', 'B는 왜 그만두었나요?'),
    speaks: [speak(['这个趋势会持续很久。'], 'Zhège qūshì huì chíxù hěn jiǔ.', 'This trend will last for a long time.', '이 추세는 오랫동안 이어질 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('趋势', 'trend', '추세'), N('区域', 'area, region', '지역'), N('去世', 'to pass away', '세상을 떠나다'), N('权', 'right, authority', '권한'), N('权利', 'right, entitlement', '권리'), N('全力', 'all one’s strength', '전력')] }] },

  /* 152 */ { week: 152, title: g('Comprehensive, whole group, brand new, persuade, lack, ensure', '전면적인, 전체 구성원, 완전히 새로운, 권하다, 결핍되다, 보장하다'), chapterTitle: '全面',
    words: [W('全面', 'quánmiàn', 'comprehensive', '전면적인', pos.adj), W('全体', 'quántǐ', 'all members', '전체 구성원'), W('全新', 'quánxīn', 'brand new', '완전히 새로운', pos.adj), W('劝', 'quàn', 'to persuade, to advise', '권하다', pos.verb), W('缺乏', 'quēfá', 'to lack', '결핍되다', pos.verb), W('确保', 'quèbǎo', 'to ensure', '보장하다', pos.verb)],
    listen: [P('我们要全面了解情况。', 'Wǒmen yào quánmiàn liǎojiě qíngkuàng.', 'We need to understand the situation comprehensively.', '우리는 상황을 전면적으로 파악해야 해요.'), P('全体员工都参加了会议。', 'Quántǐ yuángōng dōu cānjiā le huìyì.', 'All employees attended the meeting.', '전체 직원이 회의에 참석했어요.')],
    builds: [build('This phone is brand new.', '이 휴대폰은 완전히 새것이에요.', ['这部', '手机', '是', '全新', '的', '。'], ['劝', '缺乏'])],
    fill: fill(['我们要', null, '食品安全。'], ['确保'], ['劝', '缺乏']),
    bubble: P('我劝你早点休息。', 'Wǒ quàn nǐ zǎodiǎn xiūxi.', 'I advise you to rest early.', '일찍 쉬라고 권할게요.'),
    dialogue: [A('新方案怎么样？', 'Xīn fāng’àn zěnmeyàng?', 'How is the new plan?', '새 방안은 어때요?'), B('我们缺乏经验，但全体同事都很努力。我劝大家全面检查，确保方案没有问题。', 'Wǒmen quēfá jīngyàn, dàn quántǐ tóngshì dōu hěn nǔlì. Wǒ quàn dàjiā quánmiàn jiǎnchá, quèbǎo fāng’àn méiyǒu wèntí.', 'We lack experience, but all my colleagues are working hard. I advise everyone to check comprehensively to make sure the plan has no problems.', '경험은 부족하지만 동료들 모두 열심히 하고 있어요. 방안에 문제가 없도록 모두 전면적으로 점검하자고 권했어요.')],
    q: g('What does B advise?', 'B는 무엇을 권하나요?'),
    speaks: [speak(['我们要确保全体人员安全。'], 'Wǒmen yào quèbǎo quántǐ rényuán ānquán.', 'We must ensure the safety of all personnel.', '우리는 전체 인원의 안전을 보장해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('全面', 'comprehensive', '전면적인'), N('全体', 'all members', '전체 구성원'), N('全新', 'brand new', '완전히 새로운'), N('劝', 'to persuade, to advise', '권하다'), N('缺乏', 'to lack', '결핍되다'), N('确保', 'to ensure', '보장하다')] }] },

  /* 153 */ { week: 153, title: g('Certain, confirm, group, group (of people), burn, go around', '확정하다, 확인하다, 무리, 집단, 타다, 돌다'), chapterTitle: '确定',
    words: [W('确定', 'quèdìng', 'to determine', '확정하다', pos.verb), W('确认', 'quèrèn', 'to confirm', '확인하다', pos.verb), W('群', 'qún', 'group, crowd', '무리', pos.mw), W('群体', 'qúntǐ', 'group of people', '집단', pos.noun), W('燃烧', 'ránshāo', 'to burn', '타다', pos.verb), W('绕', 'rào', 'to go around', '돌아가다', pos.verb)],
    listen: [P('时间还没有确定。', 'Shíjiān hái méiyǒu quèdìng.', 'The time has not been decided yet.', '시간은 아직 정해지지 않았어요.'), P('请确认一下你的信息。', 'Qǐng quèrèn yíxià nǐ de xìnxī.', 'Please confirm your information.', '정보를 확인해 주세요.')],
    builds: [build('The fire burned for a long time.', '불이 오랫동안 탔어요.', ['火', '燃烧', '了', '很长', '时间', '。'], ['绕', '群'])],
    fill: fill(['一', null, '鸟飞过了天空。'], ['群'], ['绕', '燃烧']),
    bubble: P('请绕过这个路口。', 'Qǐng ràoguò zhège lùkǒu.', 'Please go around this intersection.', '이 교차로는 돌아가 주세요.'),
    dialogue: [A('会议的时间确定了吗？', 'Huìyì de shíjiān quèdìng le ma?', 'Has the meeting time been decided?', '회의 시간은 확정됐어요?'), B('还没有。我要先确认一下，这个群体的成员是否都能参加。', 'Hái méiyǒu. Wǒ yào xiān quèrèn yíxià, zhège qúntǐ de chéngyuán shìfǒu dōu néng cānjiā.', 'Not yet. I need to confirm first whether everyone in this group can attend.', '아직이요. 먼저 이 집단의 구성원들이 모두 참석할 수 있는지 확인해 볼게요.')],
    q: g('What does B need to confirm?', 'B는 무엇을 확인해야 하나요?'),
    speaks: [speak(['请确定你的答案。'], 'Qǐng quèdìng nǐ de dá’àn.', 'Please confirm your answer.', '답을 확정해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('确定', 'to determine', '확정하다'), N('确认', 'to confirm', '확인하다'), N('群', 'group, crowd', '무리'), N('群体', 'group of people', '집단'), N('燃烧', 'to burn', '타다'), N('绕', 'to go around', '돌아가다')] }] },

  /* 154 */ { week: 154, title: g('Love deeply, calories, enthusiastic, warmhearted, talent, artificial', '깊이 사랑하다, 열량, 열렬한, 친절한, 인재, 인공의'), chapterTitle: '热爱',
    words: [W('热爱', 'rè’ài', 'to love deeply', '깊이 사랑하다', pos.verb), W('热量', 'rèliàng', 'calories', '열량'), W('热烈', 'rèliè', 'enthusiastic', '열렬한', pos.adj), W('热心', 'rèxīn', 'warmhearted', '친절한', pos.adj), W('人才', 'réncái', 'talent', '인재'), W('人工', 'réngōng', 'artificial', '인공의', pos.adj)],
    listen: [P('他热爱音乐。', 'Tā rè’ài yīnyuè.', 'He loves music deeply.', '그는 음악을 깊이 사랑해요.'), P('这顿饭的热量很高。', 'Zhè dùn fàn de rèliàng hěn gāo.', 'The calories in this meal are high.', '이 식사의 열량은 높아요.')],
    builds: [build('The audience gave a warm welcome.', '관객들이 열렬히 환영했어요.', ['观众', '热烈', '地', '欢迎', '。'], ['热心', '人才'])],
    fill: fill(['他是一位很', null, '的邻居。'], ['热心'], ['热量', '人工']),
    bubble: P('我们需要更多人才。', 'Wǒmen xūyào gèng duō réncái.', 'We need more talent.', '우리는 더 많은 인재가 필요해요.'),
    dialogue: [A('你为什么学人工智能？', 'Nǐ wèishénme xué réngōng zhìnéng?', 'Why are you studying artificial intelligence?', '왜 인공지능을 공부해요?'), B('因为我热爱技术。老师很热心，他说这个领域很需要人才。', 'Yīnwèi wǒ rè’ài jìshù. Lǎoshī hěn rèxīn, tā shuō zhège lǐngyù hěn xūyào réncái.', 'Because I love technology deeply. The teacher is very warmhearted, and he says this field really needs talent.', '기술을 깊이 사랑하기 때문이에요. 선생님이 아주 친절하셨고, 이 분야에 인재가 많이 필요하다고 하셨어요.')],
    q: g('Why does B study this field?', 'B는 왜 이 분야를 공부하나요?'),
    speaks: [speak(['我热爱这份工作。'], 'Wǒ rè’ài zhè fèn gōngzuò.', 'I love this job deeply.', '저는 이 일을 깊이 사랑해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('热爱', 'to love deeply', '깊이 사랑하다'), N('热量', 'calories', '열량'), N('热烈', 'enthusiastic', '열렬한'), N('热心', 'warmhearted', '친절한'), N('人才', 'talent', '인재'), N('人工', 'artificial', '인공의')] }] },

  /* 155 */ { week: 155, title: g('Interpersonal, population, humanity, manpower, people, RMB', '대인 관계의, 인구, 인류, 인력, 국민, 위안화'), chapterTitle: '人际',
    words: [W('人际', 'rénjì', 'interpersonal', '대인 관계의', pos.adj), W('人口', 'rénkǒu', 'population', '인구'), W('人类', 'rénlèi', 'humanity', '인류'), W('人力', 'rénlì', 'manpower', '인력'), W('人民', 'rénmín', 'the people', '국민'), W('人民币', 'rénmínbì', 'Renminbi (RMB)', '위안화')],
    listen: [P('他的人际关系很好。', 'Tā de rénjì guānxi hěn hǎo.', 'His interpersonal relationships are very good.', '그는 대인 관계가 아주 좋아요.'), P('这座城市的人口很多。', 'Zhè zuò chéngshì de rénkǒu hěn duō.', 'This city has a large population.', '이 도시는 인구가 많아요.')],
    builds: [build('This project needs more manpower.', '이 프로젝트는 인력이 더 필요해요.', ['这个', '项目', '需要', '更多', '人力', '。'], ['人民', '人类'])],
    fill: fill(['这笔钱是', null, '的付款。'], ['人民币'], ['人口', '人力']),
    bubble: P('人类需要保护环境。', 'Rénlèi xūyào bǎohù huánjìng.', 'Humanity needs to protect the environment.', '인류는 환경을 보호해야 해요.'),
    dialogue: [A('这个城市怎么样？', 'Zhège chéngshì zěnmeyàng?', 'How is this city?', '이 도시는 어때요?'), B('人口很多，人民很友好。在这里工作，人际交往很方便，还能用人民币买东西。', 'Rénkǒu hěn duō, rénmín hěn yǒuhǎo. Zài zhèlǐ gōngzuò, rénjì jiāowǎng hěn fāngbiàn, hái néng yòng rénmínbì mǎi dōngxi.', 'The population is large, and the people are friendly. Working here makes interpersonal contact easy, and you can also buy things with RMB.', '인구가 많고 사람들도 친절해요. 여기서 일하면 대인 관계가 편하고, 위안화로 물건도 살 수 있어요.')],
    q: g('What currency can B use to buy things?', 'B는 무엇으로 물건을 살 수 있나요?'),
    speaks: [speak(['人民需要更好的生活。'], 'Rénmín xūyào gèng hǎo de shēnghuó.', 'The people need a better life.', '국민은 더 나은 삶이 필요해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('人际', 'interpersonal', '대인 관계의'), N('人口', 'population', '인구'), N('人类', 'humanity', '인류'), N('人力', 'manpower', '인력'), N('人民', 'the people', '국민'), N('人民币', 'Renminbi (RMB)', '위안화')] }] },

  /* 156 */ { week: 156, title: g('Crowd, human body, notable person, endure, recognize, calendar', '군중, 인체, 인물, 참다, 알아보다, 달력'), chapterTitle: '人群',
    words: [W('人群', 'rénqún', 'crowd', '군중'), W('人体', 'réntǐ', 'human body', '인체'), W('人物', 'rénwù', 'notable person', '인물'), W('忍', 'rěn', 'to bear, to endure', '참다', pos.verb), W('认', 'rèn', 'to recognize', '알아보다', pos.verb), W('日历', 'rìlì', 'calendar', '달력')],
    listen: [P('人群中有很多人在等车。', 'Rénqún zhōng yǒu hěn duō rén zài děng chē.', 'There are many people waiting for the bus in the crowd.', '군중 속에 버스를 기다리는 사람이 많아요.'), P('这本书的人物很有意思。', 'Zhè běn shū de rénwù hěn yǒu yìsi.', 'The characters in this book are very interesting.', '이 책의 인물들이 아주 흥미로워요.')],
    builds: [build('I cannot recognize his face.', '나는 그의 얼굴을 알아보지 못해요.', ['我', '认不出', '他的', '脸', '。'], ['忍', '日历'])],
    fill: fill(['请在墙上挂一本新的', null, '。'], ['日历'], ['人体', '忍']),
    bubble: P('我忍不住笑了。', 'Wǒ rěn bu zhù xiào le.', 'I could not help laughing.', '저도 모르게 웃음이 났어요.'),
    dialogue: [A('你为什么在人群里找人？', 'Nǐ wèishénme zài rénqún lǐ zhǎo rén?', 'Why are you looking for someone in the crowd?', '왜 군중 속에서 사람을 찾아요?'), B('我忍不住想找他。我认出了他，他是这本日历上的人物。', 'Wǒ rěn bu zhù xiǎng zhǎo tā. Wǒ rèn chū le tā, tā shì zhè běn rìlì shàng de rénwù.', 'I could not help wanting to find him. I recognized him; he is the person featured on this calendar.', '참을 수가 없어서 그를 찾고 싶었어요. 알아봤어요. 이 달력에 나온 인물이에요.')],
    q: g('Where did B recognize the man from?', 'B는 그 남자를 어디에서 알아봤나요?'),
    speaks: [speak(['人体需要充足的睡眠。'], 'Réntǐ xūyào chōngzú de shuìmián.', 'The human body needs enough sleep.', '인체에는 충분한 수면이 필요해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('人群', 'crowd', '군중'), N('人体', 'human body', '인체'), N('人物', 'notable person', '인물'), N('忍', 'to bear, to endure', '참다'), N('认', 'to recognize', '알아보다'), N('日历', 'calendar', '달력')] }] },

  /* 157 */ { week: 157, title: g('Daily necessities, like, such, how, nowadays, just like', '생필품, ~처럼, 이와 같이, 어떻게, 요즘, ~와 같다'), chapterTitle: '日用品',
    words: [W('日用品', 'rìyòngpǐn', 'everyday items', '생필품'), W('如', 'rú', 'to be like, if', '같다', pos.verb), W('如此', 'rúcǐ', 'like this, so', '이와 같이', pos.pron), W('如何', 'rúhé', 'how, what', '어떻게', pos.pron), W('如今', 'rújīn', 'nowadays', '요즘', pos.noun), W('如同', 'rútóng', 'to be like', '마치 ~와 같다', pos.verb)],
    listen: [P('超市里有很多日用品。', 'Chāoshì lǐ yǒu hěn duō rìyòngpǐn.', 'There are many everyday items in the supermarket.', '마트에는 생필품이 많아요.'), P('如今交通很方便。', 'Rújīn jiāotōng hěn fāngbiàn.', 'Transportation is very convenient nowadays.', '요즘에는 교통이 아주 편해요.')],
    builds: [build('How should we solve this problem?', '우리는 이 문제를 어떻게 해결해야 하나요?', ['这个', '问题', '我们', '应该', '如何', '解决', '？'], ['如此', '如同'])],
    fill: fill(['这个方案', null, '好，我们就这样做。'], ['如此'], ['如今', '如何']),
    bubble: P('他的表现如同专家一样。', 'Tā de biǎoxiàn rútóng zhuānjiā yíyàng.', 'His performance was just like an expert.', '그의 실력은 마치 전문가 같았어요.'),
    dialogue: [A('你需要买什么？', 'Nǐ xūyào mǎi shénme?', 'What do you need to buy?', '뭘 사야 해요?'), B('如今物价都在上涨，我只买日用品，如同以前一样，不买多余的东西。', 'Rújīn wùjià dōu zài shàngzhǎng, wǒ zhǐ mǎi rìyòngpǐn, rútóng yǐqián yíyàng, bù mǎi duōyú de dōngxi.', 'Nowadays prices are all going up, so I only buy everyday items, just like before, and I do not buy unnecessary things.', '요즘은 물가가 다 오르니까, 예전처럼 생필품만 사고 쓸데없는 물건은 사지 않아요.')],
    q: g('What does B buy now?', 'B는 지금 무엇을 사나요?'),
    speaks: [speak(['如果你愿意，我们可以如此安排。'], 'Rúguǒ nǐ yuànyì, wǒmen kěyǐ rúcǐ ānpái.', 'If you agree, we can arrange it this way.', '괜찮으시다면 이렇게 준비해 볼 수 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('日用品', 'everyday items', '생필품'), N('如', 'to be like, if', '같다'), N('如此', 'like this, so', '이와 같이'), N('如何', 'how, what', '어떻게'), N('如今', 'nowadays', '요즘'), N('如同', 'to be like', '마치 ~와 같다')] }] },

  /* 158 */ { week: 158, title: g('As follows, soft, software, weak, sprinkle, venue', '다음과 같다, 부드러운, 소프트웨어, 약한, 뿌리다, 경기장'), chapterTitle: '如下',
    words: [W('如下', 'rúxià', 'as follows', '다음과 같다', pos.verb), W('软', 'ruǎn', 'soft', '부드러운', pos.adj), W('软件', 'ruǎnjiàn', 'software', '소프트웨어'), W('弱', 'ruò', 'weak', '약한', pos.adj), W('洒', 'sǎ', 'to sprinkle', '뿌리다', pos.verb), W('赛场', 'sàichǎng', 'competition venue', '경기장')],
    listen: [P('请看下面的步骤如下。', 'Qǐng kàn xiàmiàn de bùzhòu rúxià.', 'Please see the steps as follows.', '아래 단계는 다음과 같아요.'), P('这个软件很好用。', 'Zhège ruǎnjiàn hěn hǎo yòng.', 'This software is very easy to use.', '이 소프트웨어는 아주 쓰기 편해요.')],
    builds: [build('This bread is very soft.', '이 빵은 아주 부드러워요.', ['这个', '面包', '很', '软', '。'], ['弱', '洒'])],
    fill: fill(['请安装最新的', null, '。'], ['软件'], ['软', '弱']),
    bubble: P('他的身体很弱。', 'Tā de shēntǐ hěn ruò.', 'His body is weak.', '그는 몸이 약해요.'),
    dialogue: [A('比赛在哪里举行？', 'Bǐsài zài nǎlǐ jǔxíng?', 'Where is the competition held?', '경기는 어디에서 열려요?'), B('赛场如下：南门进入，然后看到一个软件公司的大屏幕。别在地上洒水，地面很滑。', 'Sàichǎng rúxià: Nán mén jìnrù, ránhòu kàndào yí ge ruǎnjiàn gōngsī de dà píngmù. Bié zài dìshàng sǎshuǐ, dìmiàn hěn huá.', 'The venue is as follows: enter from the south gate, and then you will see a big screen from a software company. Do not sprinkle water on the ground, the surface is very slippery.', '경기장은 다음과 같아요. 남문으로 들어가면 소프트웨어 회사의 큰 화면이 보여요. 바닥에 물을 뿌리지 마세요, 아주 미끄러워요.')],
    q: g('What should you not do on the ground?', '바닥에서 하면 안 되는 것은 무엇인가요?'),
    speaks: [speak(['我的力气很弱，请帮我一下。'], 'Wǒ de lìqi hěn ruò, qǐng bāng wǒ yíxià.', 'My strength is weak, please help me.', '제 힘이 약하니 좀 도와주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('如下', 'as follows', '다음과 같다'), N('软', 'soft', '부드러운'), N('软件', 'software', '소프트웨어'), N('弱', 'weak', '약한'), N('洒', 'to sprinkle', '뿌리다'), N('赛场', 'competition venue', '경기장')] }] },

  /* 159 */ { week: 159, title: g('Colour, desert, sand, foolish, dry in the sun, delete', '색채, 사막, 모래, 어리석은, 햇볕에 말리다, 지우다'), chapterTitle: '色彩',
    words: [W('色彩', 'sècǎi', 'color', '색채'), W('沙漠', 'shāmò', 'desert', '사막'), W('沙子', 'shāzi', 'sand', '모래'), W('傻', 'shǎ', 'foolish', '어리석은', pos.adj), W('晒', 'shài', 'to dry in the sun', '햇볕에 말리다', pos.verb), W('删', 'shān', 'to delete', '지우다', pos.verb)],
    listen: [P('这幅画的色彩很美。', 'Zhè fú huà de sècǎi hěn měi.', 'The colors of this painting are beautiful.', '이 그림의 색채가 아주 아름다워요.'), P('沙漠里没有水。', 'Shāmò lǐ méiyǒu shuǐ.', 'There is no water in the desert.', '사막에는 물이 없어요.')],
    builds: [build('The beach is covered with sand.', '해변은 모래로 덮여 있어요.', ['海滩', '上', '都是', '沙子', '。'], ['傻', '删'])],
    fill: fill(['请把照片', null, '掉。'], ['删'], ['晒', '傻']),
    bubble: P('别傻了，快去晒被子。', 'Bié shǎ le, kuài qù shài bèizi.', 'Don’t be silly, go dry the quilt in the sun quickly.', '바보같이 굴지 말고, 얼른 가서 이불을 햇볕에 말려요.'),
    dialogue: [A('你为什么去沙漠？', 'Nǐ wèishénme qù shāmò?', 'Why did you go to the desert?', '왜 사막에 갔어요?'), B('我想拍下那里的色彩。别担心，我没有傻到在沙子里迷路。我还把照片删掉了一些。', 'Wǒ xiǎng pāixià nàlǐ de sècǎi. Bié dānxīn, wǒ méiyǒu shǎ dào zài shāzi lǐ mílù. Wǒ hái bǎ zhàopiàn shān diào le yìxiē.', 'I wanted to take pictures of the colors there. Don’t worry, I was not foolish enough to get lost in the sand. I also deleted some of the photos.', '그곳의 색채를 찍고 싶었어요. 걱정 마세요, 모래 속에서 길을 잃을 만큼 어리석지는 않았어요. 사진도 몇 장 지웠어요.')],
    q: g('What did B delete?', 'B는 무엇을 지웠나요?'),
    speaks: [speak(['我想把这件衣服晒干。'], 'Wǒ xiǎng bǎ zhè jiàn yīfu shài gān.', 'I want to dry this piece of clothing in the sun.', '이 옷을 햇볕에 말리고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('色彩', 'color', '색채'), N('沙漠', 'desert', '사막'), N('沙子', 'sand', '모래'), N('傻', 'foolish', '어리석은'), N('晒', 'to dry in the sun', '햇볕에 말리다'), N('删', 'to delete', '지우다')] }] },

  /* 160 */ { week: 160, title: g('Fan, delete, mountain area, be good at, kind-hearted, be adept at', '부채, 삭제하다, 산간 지역, 잘하다, 착한, 잘하다'), chapterTitle: '扇',
    words: [W('扇', 'shān', 'to fan, to slap', '부채질하다', pos.verb), W('删除', 'shānchú', 'to delete', '삭제하다', pos.verb), W('山区', 'shānqū', 'mountain area', '산간 지역'), W('擅长', 'shàncháng', 'to be good at', '잘하다', pos.verb), W('善良', 'shànliáng', 'kind-hearted', '착한', pos.adj), W('善于', 'shànyú', 'to be adept at', '~을 잘하다', pos.verb)],
    listen: [P('请用扇子扇一扇风。', 'Qǐng yòng shànzi shān yí shān fēng.', 'Please use a fan to create some wind.', '부채로 바람을 좀 일으켜 주세요.'), P('他擅长画画。', 'Tā shàncháng huàhuà.', 'He is good at painting.', '그는 그림을 잘 그려요.')],
    builds: [build('She is a kind-hearted person.', '그녀는 착한 사람이에요.', ['她', '是', '一个', '善良', '的', '人', '。'], ['擅长', '山区'])],
    fill: fill(['请不要', null, '这个文件。'], ['删除'], ['擅长', '善良']),
    bubble: P('他善于与人交流。', 'Tā shànyú yǔ rén jiāoliú.', 'He is good at communicating with people.', '그는 사람들과 소통을 잘해요.'),
    dialogue: [A('你为什么去山区工作？', 'Nǐ wèishénme qù shānqū gōngzuò?', 'Why did you go to work in the mountain area?', '왜 산간 지역에 가서 일해요?'), B('因为那里的人很善良，我擅长教书，也善于帮助他们。我还删除了我以前的错误资料。', 'Yīnwèi nàlǐ de rén hěn shànliáng, wǒ shàncháng jiāoshū, yě shànyú bāngzhù tāmen. Wǒ hái shānchú le wǒ yǐqián de cuòwù zīliào.', 'Because the people there are very kind-hearted. I am good at teaching, and I am also good at helping them. I also deleted my old, incorrect materials.', '그곳 사람들이 아주 착하기 때문이에요. 저는 가르치는 걸 잘하고, 도움을 주는 것도 잘해요. 예전의 잘못된 자료도 삭제했어요.')],
    q: g('What is B good at?', 'B는 무엇을 잘하나요?'),
    speaks: [speak(['他善良又擅长沟通。'], 'Tā shànliáng yòu shàncháng gōutōng.', 'He is kind and good at communicating.', '그는 착하고 소통도 잘해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('扇', 'to fan, to slap', '부채질하다'), N('删除', 'to delete', '삭제하다'), N('山区', 'mountain area', '산간 지역'), N('擅长', 'to be good at', '잘하다'), N('善良', 'kind-hearted', '착한'), N('善于', 'to be adept at', '~을 잘하다')] }] },
];
