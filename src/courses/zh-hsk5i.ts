// HSK 5 exam prep, part I: lessons 91–100 (HSK 3.0 Level 5, words 2541–2600 in list order).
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

export const HSK5I: Lesson[] = [
  /* 91 */ { week: 91, title: g('Record, record, documentary', '기록하다, 기록, 다큐멘터리'), chapterTitle: '记录',
    words: [W('记录', 'jìlù', 'to record', '기록하다', pos.verb), W('纪录', 'jìlù', 'record', '기록(신기록)'), W('纪录片', 'jìlùpiàn', 'documentary', '다큐멘터리'), W('技能', 'jìnéng', 'skill', '기능, 기술'), W('纪念', 'jìniàn', 'to commemorate', '기념하다', pos.verb), W('纪念日', 'jìniànrì', 'anniversary', '기념일')],
    listen: [P('请把会议内容记录下来。', 'Qǐng bǎ huìyì nèiróng jìlù xiàlái.', 'Please record the meeting content.', '회의 내용을 기록해 주세요.'), P('他打破了世界纪录。', 'Tā dǎpò le shìjiè jìlù.', 'He broke a world record.', '그는 세계 기록을 깼어요.')],
    builds: [build('He shot a documentary.', '그는 다큐멘터리를 한 편 찍었어요.', ['他', '拍', '了', '一部', '纪录片', '。'], ['技能', '纪念'])],
    fill: fill(['他有很强的沟通', null, '。'], ['技能'], ['记录', '纪念']),
    bubble: P('今天是我们的结婚纪念日。', 'Jīntiān shì wǒmen de jiéhūn jìniànrì.', 'Today is our wedding anniversary.', '오늘은 우리의 결혼기념일이에요.'),
    dialogue: [A('你的纪念日想怎么过？', 'Nǐ de jìniànrì xiǎng zěnme guò?', 'How do you want to spend your anniversary?', '기념일을 어떻게 보내고 싶어요?'), B('我们一起看一部纪录片，然后记录下我们的感受。', 'Wǒmen yìqǐ kàn yí bù jìlùpiàn, ránhòu jìlù xiàlái wǒmen de gǎnshòu.', 'Let’s watch a documentary together and then write down our feelings.', '같이 다큐멘터리를 보고 나서 우리의 느낌을 기록해요.')],
    q: g('What will they record?', '무엇을 기록할 건가요?'),
    speaks: [speak(['我们纪念这位老师。'], 'Wǒmen jìniàn zhè wèi lǎoshī.', 'We commemorate this teacher.', '우리는 이 선생님을 기념해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('记录', 'to record', '기록하다'), N('纪录', 'record', '기록(신기록)'), N('纪录片', 'documentary', '다큐멘터리'), N('技能', 'skill', '기능, 기술'), N('纪念', 'to commemorate', '기념하다'), N('纪念日', 'anniversary', '기념일')] }] },

  /* 92 */ { week: 92, title: g('Calculate, computer, memory', '계산하다, 컴퓨터, 기억'), chapterTitle: '计算',
    words: [W('计算', 'jìsuàn', 'to calculate', '계산하다', pos.verb), W('计算机', 'jìsuànjī', 'computer', '컴퓨터'), W('记忆', 'jìyì', 'memory', '기억'), W('记载', 'jìzǎi', 'to record', '기록하다', pos.verb), W('嘉宾', 'jiābīn', 'guest', '귀빈, 게스트'), W('家电', 'jiādiàn', 'home appliance', '가전제품')],
    listen: [P('请帮我计算一下总价。', 'Qǐng bāng wǒ jìsuàn yíxià zǒngjià.', 'Please help me calculate the total price.', '총액을 계산해 주세요.'), P('这个节目请来了一位嘉宾。', 'Zhège jiémù qǐng lái le yí wèi jiābīn.', 'This show invited a guest.', '이 프로그램에는 게스트 한 분이 초대됐어요.')],
    builds: [build('This computer is very fast.', '이 컴퓨터는 아주 빨라요.', ['这台', '计算机', '很', '快', '。'], ['记忆', '家电'])],
    fill: fill(['这本书', null, '了那段历史。'], ['记载'], ['记忆', '嘉宾']),
    bubble: P('我对童年的记忆很清楚。', 'Wǒ duì tóngnián de jìyì hěn qīngchu.', 'My memories of childhood are very clear.', '어린 시절 기억이 아주 선명해요.'),
    dialogue: [A('你最近要买家电吗？', 'Nǐ zuìjìn yào mǎi jiādiàn ma?', 'Are you planning to buy home appliances lately?', '요즘 가전제품 살 생각 있어요?'), B('要买。我先计算一下预算，再看看哪个家电比较适合。', 'Yào mǎi. Wǒ xiān jìsuàn yíxià yùsuàn, zài kànkan nǎ ge jiādiàn bǐjiào shìhé.', 'Yes. I’ll first calculate my budget, then see which appliance suits best.', '네, 살 거예요. 먼저 예산을 계산해 보고, 어떤 가전이 적당한지 볼 거예요.')],
    q: g('What will B do first?', 'B는 먼저 무엇을 할 건가요?'),
    speaks: [speak(['我的记忆力不太好。'], 'Wǒ de jìyìlì bú tài hǎo.', 'My memory is not very good.', '제 기억력은 별로 좋지 않아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('计算', 'to calculate', '계산하다'), N('计算机', 'computer', '컴퓨터'), N('记忆', 'memory', '기억'), N('记载', 'to record', '기록하다'), N('嘉宾', 'guest', '귀빈, 게스트'), N('家电', 'home appliance', '가전제품')] }] },

  /* 93 */ { week: 93, title: g('Process, heat, housework', '가공하다, 가열하다, 집안일'), chapterTitle: '加工',
    words: [W('加工', 'jiāgōng', 'to process', '가공하다', pos.verb), W('加热', 'jiārè', 'to heat', '가열하다', pos.verb), W('加深', 'jiāshēn', 'to deepen', '깊게 하다', pos.verb), W('加速', 'jiāsù', 'to speed up', '가속하다', pos.verb), W('家务', 'jiāwù', 'housework', '집안일'), W('甲', 'jiǎ', 'A (first)', '갑')],
    listen: [P('这些食品经过加工。', 'Zhèxiē shípǐn jīngguò jiāgōng.', 'These foods have been processed.', '이 식품들은 가공을 거쳤어요.'), P('请把牛奶加热一下。', 'Qǐng bǎ niúnǎi jiārè yíxià.', 'Please heat up the milk a little.', '우유를 좀 데워 주세요.')],
    builds: [build('He does housework every day.', '그는 매일 집안일을 해요.', ['他', '每天', '都', '做', '家务', '。'], ['加速', '甲'])],
    fill: fill(['我们要', null, '两国的友谊。'], ['加深'], ['加热', '加速']),
    bubble: P('火车正在加速。', 'Huǒchē zhèngzài jiāsù.', 'The train is speeding up.', '기차가 속도를 높이고 있어요.'),
    dialogue: [A('你家的家务谁来做？', 'Nǐ jiā de jiāwù shéi lái zuò?', 'Who does the housework at your house?', '집안일은 누가 해요?'), B('我们轮流做。我负责加热饭菜，这样能加深我们之间的默契。', 'Wǒmen lúnliú zuò. Wǒ fùzé jiārè fàncài, zhèyàng néng jiāshēn wǒmen zhījiān de mòqì.', 'We take turns. I’m in charge of heating the food, which deepens our mutual understanding.', '번갈아 해요. 저는 음식을 데우는 걸 맡고, 이렇게 해서 서로 호흡이 깊어져요.')],
    q: g('What is B in charge of?', 'B는 무엇을 맡고 있나요?'),
    speaks: [speak(['甲队赢了比赛。'], 'Jiǎ duì yíng le bǐsài.', 'Team A won the match.', '갑 팀이 경기에서 이겼어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('加工', 'to process', '가공하다'), N('加热', 'to heat', '가열하다'), N('加深', 'to deepen', '깊게 하다'), N('加速', 'to speed up', '가속하다'), N('家务', 'housework', '집안일'), N('甲', 'A (first)', '갑')] }] },

  /* 94 */ { week: 94, title: g('If, drive, value', '만약, 운전하다, 가치'), chapterTitle: '假如',
    words: [W('假如', 'jiǎrú', 'if', '만약', pos.conj), W('架', 'jià', 'measure word for planes', '대', pos.mw), W('驾驶', 'jiàshǐ', 'to drive', '운전하다', pos.verb), W('驾照', 'jiàzhào', 'driver’s license', '운전면허증'), W('价值', 'jiàzhí', 'value', '가치'), W('艰苦', 'jiānkǔ', 'hard', '힘든', pos.adj)],
    listen: [P('假如明天下雨，我们就不去了。', 'Jiǎrú míngtiān xiàyǔ, wǒmen jiù bú qù le.', 'If it rains tomorrow, we won’t go.', '만약 내일 비가 오면 우리는 안 가요.'), P('他有驾照，可以驾驶汽车。', 'Tā yǒu jiàzhào, kěyǐ jiàshǐ qìchē.', 'He has a driver’s license and can drive a car.', '그는 운전면허가 있어서 차를 운전할 수 있어요.')],
    builds: [build('This plane is very big.', '이 비행기는 아주 커요.', ['这', '架', '飞机', '很', '大', '。'], ['驾照', '艰苦'])],
    fill: fill(['他们的生活很', null, '。'], ['艰苦'], ['价值', '假如']),
    bubble: P('这件艺术品很有价值。', 'Zhè jiàn yìshùpǐn hěn yǒu jiàzhí.', 'This work of art is very valuable.', '이 예술품은 가치가 높아요.'),
    dialogue: [A('假如你有机会去工作，你会选哪里？', 'Jiǎrú nǐ yǒu jīhuì qù gōngzuò, nǐ huì xuǎn nǎlǐ?', 'If you had the chance to work somewhere, where would you choose?', '만약 일할 기회가 생기면 어디를 고르시겠어요?'), B('我会选艰苦一点的地方，那里的工作更有价值。', 'Wǒ huì xuǎn jiānkǔ yìdiǎn de dìfang, nàlǐ de gōngzuò gèng yǒu jiàzhí.', 'I would choose a tougher place; the work there is more valuable.', '저는 조금 힘든 곳을 고르겠어요. 그곳의 일이 더 가치 있어요.')],
    q: g('Where would B choose to work?', 'B는 어디에서 일하기를 고르겠다고 했나요?'),
    speaks: [speak(['我想考驾照。'], 'Wǒ xiǎng kǎo jiàzhào.', 'I want to take the driving test.', '저는 운전면허 시험을 보고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('假如', 'if', '만약'), N('架', 'measure word for planes', '대'), N('驾驶', 'to drive', '운전하다'), N('驾照', 'driver’s license', '운전면허증'), N('价值', 'value', '가치'), N('艰苦', 'hard', '힘든')] }] },

  /* 95 */ { week: 95, title: g('Resilient, pick up, scissors', '강인한, 줍다, 가위'), chapterTitle: '坚强',
    words: [W('坚强', 'jiānqiáng', 'resilient', '강인한', pos.adj), W('捡', 'jiǎn', 'to pick up', '줍다', pos.verb), W('剪', 'jiǎn', 'to cut', '자르다', pos.verb), W('剪刀', 'jiǎndāo', 'scissors', '가위'), W('减肥', 'jiǎnféi', 'to lose weight', '다이어트하다', pos.verb), W('简历', 'jiǎnlì', 'résumé', '이력서')],
    listen: [P('她是一个很坚强的人。', 'Tā shì yí ge hěn jiānqiáng de rén.', 'She is a very resilient person.', '그녀는 아주 강인한 사람이에요.'), P('我在路上捡到一个钱包。', 'Wǒ zài lùshang jiǎndào yí ge qiánbāo.', 'I picked up a wallet on the road.', '길에서 지갑을 주웠어요.')],
    builds: [build('Please cut open this package with scissors.', '가위로 이 포장을 잘라 주세요.', ['请', '用', '剪刀', '剪开', '这个', '包装', '。'], ['减肥', '简历'])],
    fill: fill(['请把你的', null, '发给我。'], ['简历'], ['剪刀', '减肥']),
    bubble: P('他最近在减肥。', 'Tā zuìjìn zài jiǎnféi.', 'He is trying to lose weight lately.', '그는 요즘 다이어트 중이에요.'),
    dialogue: [A('你的简历写好了吗？', 'Nǐ de jiǎnlì xiě hǎo le ma?', 'Have you finished your résumé?', '이력서는 다 썼어요?'), B('还没。我还要修改，但我会坚强地面对面试的。', 'Hái méi. Wǒ hái yào xiūgǎi, dàn wǒ huì jiānqiáng de miànduì miànshì de.', 'Not yet. I still need to revise it, but I will face the interview strongly.', '아직이요. 고쳐야 하지만, 면접은 굳건하게 맞이할 거예요.')],
    q: g('What does B still need to do?', 'B는 아직 무엇을 해야 하나요?'),
    speaks: [speak(['请把纸剪成方形。'], 'Qǐng bǎ zhǐ jiǎnchéng fāngxíng.', 'Please cut the paper into squares.', '종이를 네모 모양으로 잘라 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('坚强', 'resilient', '강인한'), N('捡', 'to pick up', '줍다'), N('剪', 'to cut', '자르다'), N('剪刀', 'scissors', '가위'), N('减肥', 'to lose weight', '다이어트하다'), N('简历', 'résumé', '이력서')] }] },

  /* 96 */ { week: 96, title: g('Simply, build, gradually', '정말로, 세우다, 점점'), chapterTitle: '简直',
    words: [W('简直', 'jiǎnzhí', 'simply', '정말로', pos.adv), W('建', 'jiàn', 'to build', '세우다', pos.verb), W('键', 'jiàn', 'key', '키, 버튼'), W('渐渐', 'jiànjiàn', 'gradually', '점점', pos.adv), W('建立', 'jiànlì', 'to establish', '구축하다', pos.verb), W('键盘', 'jiànpán', 'keyboard', '키보드')],
    listen: [P('这个设计简直太好了。', 'Zhège shèjì jiǎnzhí tài hǎo le.', 'This design is simply wonderful.', '이 디자인은 정말 최고예요.'), P('我们渐渐建立了信任。', 'Wǒmen jiànjiàn jiànlì le xìnrèn.', 'We gradually built trust.', '우리는 점점 신뢰를 쌓았어요.')],
    builds: [build('This keyboard is easy to use.', '이 키보드는 쓰기 편해요.', ['这台', '键盘', '很', '好用', '。'], ['建', '渐渐'])],
    fill: fill(['我们想在这里', null, '一个新的学校。'], ['建'], ['键', '建立']),
    bubble: P('按下这个键就可以了。', 'Ànxià zhège jiàn jiù kěyǐ le.', 'Just press this key.', '이 키를 누르면 돼요.'),
    dialogue: [A('你的电脑怎么样？用起来还顺手吗？', 'Nǐ de diànnǎo zěnmeyàng? Yòng qǐlái hái shùnshǒu ma?', 'How is your computer? Is it still easy to use?', '컴퓨터는 어때요? 쓰기 편해요?'), B('简直太好用了。键盘反应很快，我渐渐习惯了。', 'Jiǎnzhí tài hǎo yòng le. Jiànpán fǎnyìng hěn kuài, wǒ jiànjiàn xíguàn le.', 'It is simply so easy to use. The keyboard responds quickly, and I’ve gradually gotten used to it.', '정말 쓰기 편해요. 키보드 반응이 빨라서 점점 익숙해졌어요.')],
    q: g('How does B feel about the computer?', 'B는 컴퓨터가 어떻다고 하나요?'),
    speaks: [speak(['我们要建立一个好习惯。'], 'Wǒmen yào jiànlì yí ge hǎo xíguàn.', 'We should build a good habit.', '우리는 좋은 습관을 들여야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('简直', 'simply', '정말로'), N('建', 'to build', '세우다'), N('键', 'key', '키, 버튼'), N('渐渐', 'gradually', '점점'), N('建立', 'to establish', '구축하다'), N('键盘', 'keyboard', '키보드')] }] },

  /* 97 */ { week: 97, title: g('Construct, building, almost', '건설하다, 건물, 거의'), chapterTitle: '建设',
    words: [W('建设', 'jiànshè', 'to build', '건설하다', pos.verb), W('建造', 'jiànzào', 'to construct', '건조하다', pos.verb), W('建筑', 'jiànzhù', 'building', '건물'), W('将近', 'jiāngjìn', 'almost', '거의', pos.adv), W('讲话', 'jiǎnghuà', 'speech', '연설'), W('讲究', 'jiǎngjiu', 'to be particular', '신경 쓰다, 정교하다', pos.adj)],
    listen: [P('这个城市正在建设新的地铁。', 'Zhège chéngshì zhèngzài jiànshè xīn de dìtiě.', 'The city is building a new subway.', '이 도시는 새 지하철을 건설 중이에요.'), P('这栋建筑已经有一百年了。', 'Zhè dòng jiànzhù yǐjīng yǒu yìbǎi nián le.', 'This building is already one hundred years old.', '이 건물은 벌써 100년이 됐어요.')],
    builds: [build('They built a bridge.', '그들은 다리 하나를 건설했어요.', ['他们', '建造', '了', '一座', '桥', '。'], ['将近', '讲话'])],
    fill: fill(['他做事很', null, '。'], ['讲究'], ['建筑', '将近']),
    bubble: P('等了将近两个小时。', 'Děng le jiāngjìn liǎng ge xiǎoshí.', 'I waited for almost two hours.', '거의 두 시간을 기다렸어요.'),
    dialogue: [A('你的讲话准备好了吗？', 'Nǐ de jiǎnghuà zhǔnbèi hǎo le ma?', 'Is your speech ready?', '연설 준비 다 됐어요?'), B('基本好了，将近写了一个星期。我讲话时会讲究措辞，还会讲讲我们建设的城市。', 'Jīběn hǎo le, jiāngjìn xiě le yí ge xīngqī. Wǒ jiǎnghuà shí huì jiǎngjiu cuòcí, hái huì jiǎngjiǎng wǒmen jiànshè de chéngshì.', 'Basically ready; I’ve been writing for almost a week. I’ll be particular about my wording and talk about the city we are building.', '거의 다 됐어요. 거의 일주일 동안 썼어요. 말은 신경 써서 하고, 우리가 건설한 도시 이야기도 할 거예요.')],
    q: g('How long did B work on the speech?', 'B는 연설문을 얼마나 썼나요?'),
    speaks: [speak(['这座建筑很讲究。'], 'Zhè zuò jiànzhù hěn jiǎngjiu.', 'This building is very refined.', '이 건물은 아주 정교해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('建设', 'to build', '건설하다'), N('建造', 'to construct', '건조하다'), N('建筑', 'building', '건물'), N('将近', 'almost', '거의'), N('讲话', 'speech', '연설'), N('讲究', 'to be particular', '신경 쓰다, 정교하다')] }] },

  /* 98 */ { week: 98, title: g('Reward, narrate, lecture', '상을 주다, 이야기하다, 강좌'), chapterTitle: '奖励',
    words: [W('奖励', 'jiǎnglì', 'to reward', '상을 주다', pos.verb), W('讲述', 'jiǎngshù', 'to narrate', '이야기하다', pos.verb), W('讲座', 'jiǎngzuò', 'lecture', '강좌'), W('降水', 'jiàngshuǐ', 'precipitation', '강수하다', pos.verb), W('浇', 'jiāo', 'to water', '물을 주다', pos.verb), W('交换', 'jiāohuàn', 'to exchange', '교환하다', pos.verb)],
    listen: [P('老师奖励了他的努力。', 'Lǎoshī jiǎnglì le tā de nǔlì.', 'The teacher rewarded his effort.', '선생님은 그의 노력에 상을 주셨어요.'), P('我们明天去听一个讲座。', 'Wǒmen míngtiān qù tīng yí ge jiǎngzuò.', 'Tomorrow we are going to a lecture.', '우리는 내일 강연을 들으러 가요.')],
    builds: [build('Please help me water the flowers.', '꽃에 물 주는 것을 도와주세요.', ['请', '帮', '我', '浇', '花', '。'], ['交换', '降水'])],
    fill: fill(['我们', null, '了各自的意见。'], ['交换'], ['讲述', '奖励']),
    bubble: P('爷爷给我们讲述了他的故事。', 'Yéye gěi wǒmen jiǎngshù le tā de gùshi.', 'Grandpa told us his story.', '할아버지가 우리에게 그의 이야기를 들려주셨어요.'),
    dialogue: [A('明天的讲座你去吗？', 'Míngtiān de jiǎngzuò nǐ qù ma?', 'Are you going to tomorrow’s lecture?', '내일 강좌 가세요?'), B('去。主办方会奖励参加的人，还会讲述一个成功的案例。', 'Qù. Zhǔbànfāng huì jiǎnglì cānjiā de rén, hái huì jiǎngshù yí ge chénggōng de ànlì.', 'Yes. I heard the organizers will reward participants, and they will also tell a successful case.', '네. 주최 측이 참가자에게 상을 주고, 성공 사례도 들려준다고 들었어요.')],
    q: g('What does B hear the lecture will include?', 'B는 강좌에 무엇이 있다고 들었나요?'),
    speaks: [speak(['明天会降水，记得带伞。'], 'Míngtiān huì jiàngshuǐ, jìde dài sǎn.', 'It will rain tomorrow, remember to bring an umbrella.', '내일 비가 올 거예요, 우산 챙기세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('奖励', 'to reward', '상을 주다'), N('讲述', 'to narrate', '이야기하다'), N('讲座', 'lecture', '강좌'), N('降水', 'precipitation', '강수하다'), N('浇', 'to water', '물을 주다'), N('交换', 'to exchange', '교환하다')] }] },

  /* 99 */ { week: 99, title: g('Associate, deal, angle', '교제하다, 거래, 각도'), chapterTitle: '交往',
    words: [W('交往', 'jiāowǎng', 'to associate', '교제하다', pos.verb), W('交易', 'jiāoyì', 'transaction', '거래', pos.verb), W('脚步', 'jiǎobù', 'footstep', '발걸음'), W('角度', 'jiǎodù', 'angle', '각도, 관점'), W('较', 'jiào', 'relatively', '비교적', pos.adv), W('教材', 'jiàocái', 'textbook', '교재')],
    listen: [P('我们和他交往很久了。', 'Wǒmen hé tā jiāowǎng hěn jiǔ le.', 'We have been associating with him for a long time.', '우리는 그와 오랫동안 교류해 왔어요.'), P('这次交易很顺利。', 'Zhè cì jiāoyì hěn shùnlì.', 'This transaction went smoothly.', '이번 거래는 순조로웠어요.')],
    builds: [build('This method is relatively simple.', '이 방법은 비교적 간단해요.', ['这个', '方法', '较', '简单', '。'], ['角度', '教材'])],
    fill: fill(['请换一个', null, '看这个问题。'], ['角度'], ['脚步', '教材']),
    bubble: P('我听到了他的脚步声。', 'Wǒ tīng dào le tā de jiǎobù shēng.', 'I heard his footsteps.', '그의 발소리가 들렸어요.'),
    dialogue: [A('这本教材难吗？', 'Zhè běn jiàocái nán ma?', 'Is this textbook difficult?', '이 교재 어려워요?'), B('比较难，但换个角度看就容易多了。我还和同学交往，一起讨论。', 'Bǐjiào nán, dàn huàn ge jiǎodù kàn jiù róngyì duō le. Wǒ hái hé tóngxué jiāowǎng, yìqǐ tǎolùn.', 'It’s fairly hard, but it gets much easier from a different angle. I also get together with classmates to discuss.', '비교적 어려운데 관점을 바꿔 보면 훨씬 쉬워요. 반 친구들과 어울려서 같이 토론도 해요.')],
    q: g('How does B study better?', 'B는 어떻게 공부하나요?'),
    speaks: [speak(['我的脚步很快。'], 'Wǒ de jiǎobù hěn kuài.', 'My steps are quick.', '제 발걸음이 빨라요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('交往', 'to associate', '교제하다'), N('交易', 'transaction', '거래'), N('脚步', 'footstep', '발걸음'), N('角度', 'angle', '각도, 관점'), N('较', 'relatively', '비교적'), N('教材', 'textbook', '교재')] }] },

  /* 100 */ { week: 100, title: g('Contact, receive, stage', '접촉하다, 접대하다, 단계'), chapterTitle: '接触',
    words: [W('接触', 'jiēchù', 'to contact', '접촉하다', pos.verb), W('接待', 'jiēdài', 'to receive guests', '접대하다', pos.verb), W('阶段', 'jiēduàn', 'stage', '단계'), W('接近', 'jiējìn', 'to approach', '가까워지다', pos.verb), W('接收', 'jiēshōu', 'to receive', '받다', pos.verb), W('结', 'jié', 'to tie; to form', '맺다, 묶다', pos.verb)],
    listen: [P('我们接触过这个项目。', 'Wǒmen jiēchù guo zhège xiàngmù.', 'We have been in contact with this project.', '우리는 이 프로젝트와 접촉한 적이 있어요.'), P('我们接近终点了。', 'Wǒmen jiējìn zhōngdiǎn le.', 'We are approaching the finish line.', '우리는 결승점에 가까워졌어요.')],
    builds: [build('They warmly received the guests.', '그들은 손님을 따뜻하게 맞이했어요.', ['他们', '热情', '地', '接待', '了', '客人', '。'], ['阶段', '接收'])],
    fill: fill(['这是学习的一个重要', null, '。'], ['阶段'], ['接触', '结']),
    bubble: P('我收到了一份新邮件。', 'Wǒ shōudào le yí fèn xīn yóujiàn.', 'I received a new email.', '새 이메일을 받았어요.'),
    dialogue: [A('你的会议结束了吗？', 'Nǐ de huìyì jiéshù le ma?', 'Has your meeting ended?', '회의는 끝났어요?'), B('快结束了。我们接触过客户，他们已经接收了我们的方案，现在正在接待他们。', 'Kuài jiéshù le. Wǒmen jiēchù guo kèhù, tāmen yǐjīng jiēshōu le wǒmen de fāng’àn, xiànzài zhèngzài jiēdài tāmen.', 'Almost over. We’ve been in contact with the client; they have received our plan, and now we are hosting them.', '거의 끝나가요. 고객과 접촉했고, 우리 계획안을 받았어요. 지금은 고객을 접대하고 있어요.')],
    q: g('What is happening now?', '지금 무슨 일이 있나요?'),
    speaks: [speak(['我们要结束这个阶段。'], 'Wǒmen yào jiéshù zhège jiēduàn.', 'We need to finish this stage.', '우리는 이 단계를 마무리해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('接触', 'to contact', '접촉하다'), N('接待', 'to receive guests', '접대하다'), N('阶段', 'stage', '단계'), N('接近', 'to approach', '가까워지다'), N('接收', 'to receive', '받다'), N('结', 'to tie; to form', '맺다, 묶다')] }] },
];
