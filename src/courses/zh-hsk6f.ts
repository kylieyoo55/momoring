// HSK 6 exam prep, part F: lessons 51–60 (HSK 3.0 Level 6, words 3901–3960 in list order).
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

export const HSK6F: Lesson[] = [
  /* 51 */ { week: 51, title: g('Electric power, shop, power source, hang, transfer, go fishing', '전력, 가게, 전원, 매달다, 배치하다, 낚시하다'), chapterTitle: '电力',
    words: [W('电力', 'diànlì', 'electrical power; electricity', '전력'), W('店铺', 'diànpù', 'shop; store', '가게'), W('电源', 'diànyuán', 'power source', '전원'), W('吊', 'diào', 'to hang up; to suspend', '매달다', pos.verb), W('调动', 'diàodòng', 'to transfer; to mobilize', '배치하다', pos.verb), W('钓鱼', 'diàoyú', 'to fish', '낚시하다', pos.verb)],
    listen: [P('这里停电了，电力没有了。', 'Zhèli tíngdiàn le, diànlì méiyǒu le.', 'The power is out here; there is no electricity.', '여기 정전이 됐어요. 전기가 없어요.'), P('他每个周末都去钓鱼。', 'Tā měi ge zhōumò dōu qù diàoyú.', 'He goes fishing every weekend.', '그는 주말마다 낚시하러 가요.')],
    builds: [build('Please turn off the power source first.', '먼저 전원을 꺼 주세요.', ['请', '先', '关掉', '电源', '。'], ['吊', '店铺'])],
    fill: fill(['这家', null, '的生意很好。'], ['店铺'], ['吊', '钓鱼']),
    bubble: P('请把灯吊在天花板上。', 'Qǐng bǎ dēng diào zài tiānhuābǎn shàng.', 'Please hang the lamp from the ceiling.', '등은 천장에 매달아 주세요.'),
    dialogue: [A('店铺为什么停业了？', 'Diànpù wèishénme tíngyè le?', 'Why did the shop close?', '가게는 왜 문을 닫았어요?'), B('电力供应出了问题，电源坏了。老板把员工调动到另一家店。周末他还去钓鱼，说要放松一下。', 'Diànlì gōngyìng chū le wèntí, diànyuán huài le. Lǎobǎn bǎ yuángōng diàodòng dào lìng yì jiā diàn. Zhōumò tā hái qù diàoyú, shuō yào fàngsōng yíxià.', 'There was a problem with the power supply, and the power source broke. The boss moved the staff to another store. On weekends he goes fishing to relax.', '전력 공급에 문제가 생겨서 전원이 고장 났어요. 사장님은 직원들을 다른 가게로 옮겼어요. 주말에는 낚시하러 가서 쉰대요.')],
    q: g('Where were the staff moved?', '직원들은 어디로 옮겨졌나요?'),
    speaks: [speak(['请把这个电源关掉。'], 'Qǐng bǎ zhège diànyuán guān diào.', 'Please turn off this power source.', '이 전원을 꺼 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('电力', 'electrical power; electricity', '전력'), N('店铺', 'shop; store', '가게'), N('电源', 'power source', '전원'), N('吊', 'to hang up; to suspend', '매달다'), N('调动', 'to transfer; to mobilize', '배치하다'), N('钓鱼', 'to fish', '낚시하다')] }] },

  /* 52 */ { week: 52, title: g('Fall, top, order, engagement, set price, schedule', '떨어지다, 최고의, 주문서, 약혼하다, 가격을 정하다, 정시에 하다'), chapterTitle: '跌',
    words: [W('跌', 'diē', 'to fall; to tumble', '떨어지다', pos.verb), W('顶', 'dǐng', 'top; to carry on the head', '꼭대기, 최고', pos.noun), W('订单', 'dìngdān', 'purchase order', '주문서'), W('订婚', 'dìnghūn', 'to get engaged', '약혼하다', pos.verb), W('定价', 'dìngjià', 'to set a price', '가격을 정하다', pos.verb), W('定时', 'dìngshí', 'fixed time; scheduled', '정시에 하다', pos.adj)],
    listen: [P('股票跌了很多。', 'Gǔpiào diē le hěn duō.', 'The stock price dropped a lot.', '주가가 많이 떨어졌어요.'), P('这份订单很大。', 'Zhè fèn dìngdān hěn dà.', 'This order is very large.', '이 주문은 아주 커요.')],
    builds: [build('The price has dropped again.', '가격이 또 떨어졌어요.', ['价格', '又', '跌', '了', '。'], ['顶', '定时'])],
    fill: fill(['他们', null, '了，大家都很开心。'], ['订婚'], ['跌', '定价']),
    bubble: P('这个价格是我们定的。', 'Zhège jiàgé shì wǒmen dìng de.', 'We set this price.', '이 가격은 우리가 정한 거예요.'),
    dialogue: [A('新产品的价格怎么定？', 'Xīn chǎnpǐn de jiàgé zěnme dìng?', 'How should the price of the new product be set?', '신제품 가격은 어떻게 정하죠?'), B('我们会定时检查市场，先定价再看订单量。顶层的意见是不要降价太多，否则价格跌得太厉害。', 'Wǒmen huì dìngshí jiǎnchá shìchǎng, xiān dìngjià zài kàn dìngdān liàng. Dǐngcéng de yìjiàn shì bú yào jiàng jià tài duō, fǒuzé jiàgé diē de tài lìhai.', 'We will check the market on a fixed schedule, set the price first, then look at the order volume. The top management suggests not lowering the price too much, or it will fall too sharply.', '정기적으로 시장을 점검하고 먼저 가격을 정한 뒤 주문량을 볼 거예요. 최고 경영진은 가격을 너무 많이 내리지 말라고 해요. 그렇지 않으면 너무 크게 떨어질 수 있어요.')],
    q: g('What does top management suggest?', '최고 경영진은 무엇을 제안하나요?'),
    speaks: [speak(['这个订单要按时交付。'], 'Zhège dìngdān yào ànshí jiāofù.', 'This order must be delivered on time.', '이 주문은 제때 납품해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('跌', 'to fall; to tumble', '떨어지다'), N('顶', 'top; to carry on the head', '꼭대기, 최고'), N('订单', 'purchase order', '주문서'), N('订婚', 'to get engaged', '약혼하다'), N('定价', 'to set a price', '가격을 정하다'), N('定时', 'fixed time; scheduled', '정시에 하다')] }] },

  /* 53 */ { week: 53, title: g('Position, locate, define, custom-make, building, motive', '위치, 위치를 정하다, 정의하다, 맞춤 제작하다, 동, 동기'), chapterTitle: '定位',
    words: [W('定位', 'dìngwèi', 'to position; positioning', '위치를 정하다', pos.verb), W('定义', 'dìngyì', 'definition; to define', '정의하다', pos.verb), W('定制', 'dìngzhì', 'to custom-make', '맞춤 제작하다', pos.verb), W('栋', 'dòng', 'measure word for buildings', '동', pos.mw), W('动机', 'dòngjī', 'motive; motivation', '동기'), W('动力', 'dònglì', 'power; motivation', '동력, 원동력')],
    listen: [P('这个产品的定位很清楚。', 'Zhège chǎnpǐn de dìngwèi hěn qīngchu.', 'This product’s positioning is very clear.', '이 제품의 포지셔닝은 아주 분명해요.'), P('这栋楼有三十层。', 'Zhè dòng lóu yǒu sānshí céng.', 'This building has thirty floors.', '이 건물은 서른 층이에요.')],
    builds: [build('Our motive is to serve customers.', '우리의 동기는 고객을 섬기는 거예요.', ['我们的', '动机', '是', '服务', '客户', '。'], ['动力', '定制'])],
    fill: fill(['这套房子是', null, '的，很舒服。'], ['定制'], ['定位', '栋']),
    bubble: P('这个词很难定义。', 'Zhège cí hěn nán dìngyì.', 'This word is hard to define.', '이 단어는 정의하기 어려워요.'),
    dialogue: [A('你们为什么要做这栋楼的项目？', 'Nǐmen wèishénme yào zuò zhè dòng lóu de xiàngmù?', 'Why are you doing this building project?', '이 건물 프로젝트는 왜 하는 거예요?'), B('我们的动机很简单，就是提供定制的办公空间。定位清楚了，动力也就有了。什么是好的办公室，我们会先定义清楚。', 'Wǒmen de dòngjī hěn jiǎndān, jiù shì tígōng dìngzhì de bàngōng kōngjiān. Dìngwèi qīngchu le, dònglì yě jiù yǒu le. Shénme shì hǎo de bàngōngshì, wǒmen huì xiān dìngyì qīngchu.', 'Our motive is simple: to offer custom-made office spaces. Once the positioning is clear, the motivation follows. We will define clearly what a good office is first.', '우리의 동기는 단순해요. 맞춤형 사무 공간을 제공하는 거예요. 포지셔닝이 명확해지면 원동력도 생겨요. 좋은 사무실이 무엇인지 먼저 분명히 정의할 거예요.')],
    q: g('What do they plan to offer?', '그들은 무엇을 제공할 계획인가요?'),
    speaks: [speak(['我们要定制一个新方案。'], 'Wǒmen yào dìngzhì yí ge xīn fāng’àn.', 'We will custom-make a new plan.', '우리는 새로운 방안을 맞춤으로 만들 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('定位', 'to position; positioning', '위치를 정하다'), N('定义', 'definition; to define', '정의하다'), N('定制', 'to custom-make', '맞춤 제작하다'), N('栋', 'measure word for buildings', '동'), N('动机', 'motive; motivation', '동기'), N('动力', 'power; motivation', '동력, 원동력')] }] },

  /* 54 */ { week: 54, title: g('Animation and comics, dynamic, moving, fun, boxing, struggle', '애니메이션과 만화, 동향, 감동적인, 재미있다, 등 여러 가지 말, 투쟁하다'), chapterTitle: '动漫',
    words: [W('动漫', 'dòngmàn', 'animation and comics', '애니메이션과 만화'), W('动态', 'dòngtài', 'latest developments', '동향', pos.noun), W('动听', 'dòngtīng', 'pleasant to listen to', '감동적인', pos.adj), W('逗', 'dòu', 'to tease; amusing', '재미있는', pos.adj), W('斗争', 'dòuzhēng', 'to struggle', '투쟁하다', pos.verb), W('都市', 'dūshì', 'city; metropolis', '도시')],
    listen: [P('最近的动漫很受欢迎。', 'Zuìjìn de dòngmàn hěn shòu huānyíng.', 'Recent animation is very popular.', '요즘 애니메이션이 아주 인기가 많아요.'), P('他的歌声很动听。', 'Tā de gēshēng hěn dòngtīng.', 'His singing voice is very moving.', '그의 노랫소리는 아주 감동적이에요.')],
    builds: [build('This story is very funny.', '이 이야기는 아주 재미있어요.', ['这个', '故事', '很', '逗', '。'], ['都市', '斗争'])],
    fill: fill(['这座', null, '的夜景很美。'], ['都市'], ['斗争', '动态']),
    bubble: P('这是最新的动态。', 'Zhè shì zuìxīn de dòngtài.', 'This is the latest update.', '이것이 가장 최신 동향이에요.'),
    dialogue: [A('你最近在关注什么？', 'Nǐ zuìjìn zài guānzhù shénme?', 'What have you been following lately?', '요즘 무엇에 관심이 있어요?'), B('我在看动漫的最新动态。有些作品很逗，有些讲的是都市里的斗争，故事很动听。', 'Wǒ zài kàn dòngmàn de zuìxīn dòngtài. Yǒuxiē zuòpǐn hěn dòu, yǒuxiē jiǎng de shì dūshì lǐ de dòuzhēng, gùshi hěn dòngtīng.', 'I am following the latest developments in animation. Some works are very funny, and some tell of struggles in the city. The stories are very moving.', '애니메이션의 최신 동향을 보고 있어요. 어떤 작품은 아주 재미있고, 어떤 작품은 도시에서의 투쟁을 다뤄요. 이야기가 참 감동적이에요.')],
    q: g('What kind of works is B watching?', 'B는 어떤 작품을 보고 있나요?'),
    speaks: [speak(['这首歌很动听。'], 'Zhè shǒu gē hěn dòngtīng.', 'This song is very moving.', '이 노래는 아주 감동적이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('动漫', 'animation and comics', '애니메이션과 만화'), N('动态', 'latest developments', '동향'), N('动听', 'pleasant to listen to', '감동적인'), N('逗', 'to tease; amusing', '재미있는'), N('斗争', 'to struggle', '투쟁하다'), N('都市', 'city; metropolis', '도시')] }] },

  /* 55 */ { week: 55, title: g('Poison, ferry across, carry, shortage, symmetrical, connect', '독, 건너다, 가져오다, 부족하다, 대칭의, 도킹하다'), chapterTitle: '毒',
    words: [W('毒', 'dú', 'poison; toxic', '독', pos.noun), W('渡', 'dù', 'to cross; to ferry', '건너다', pos.verb), W('端', 'duān', 'to carry; to serve', '가져오다', pos.verb), W('短缺', 'duǎnquē', 'to be in short supply', '부족하다', pos.verb), W('对称', 'duìchèn', 'symmetrical', '대칭의', pos.adj), W('对接', 'duìjiē', 'to connect; to coordinate', '도킹하다', pos.verb)],
    listen: [P('这种车用电力作为动力。', 'Zhè zhǒng chē yòng diànlì zuòwéi dònglì.', 'This car uses electricity as its power.', '이 차는 전기를 동력으로 써요.'), P('这种东西有毒，别碰。', 'Zhè zhǒng dōngxi yǒu dú, bié pèng.', 'This thing is poisonous; don’t touch it.', '이건 독이 있으니 만지지 마세요.')],
    builds: [build('The design is symmetrical.', '디자인이 대칭이에요.', ['这个', '设计', '很', '对称', '。'], ['渡', '端'])],
    fill: fill(['请', null, '一杯热茶过来。'], ['端'], ['渡', '毒']),
    bubble: P('水资源有点短缺。', 'Shuǐ zīyuán yǒudiǎn duǎnquē.', 'Water resources are somewhat short.', '수자원이 조금 부족해요.'),
    dialogue: [A('这条河你们是怎么渡过的？', 'Zhè tiáo hé nǐmen shì zěnme dù guò de?', 'How did you cross this river?', '이 강은 어떻게 건너셨어요?'), B('我们用船渡过的。水里有毒的东西，我们端着设备，小心前进。食物短缺的时候，大家也互相帮忙，这股动力很重要。', 'Wǒmen yòng chuán dù guò de. Shuǐ lǐ yǒu dú de dōngxi, wǒmen duānzhe shèbèi, xiǎoxīn qiánjìn. Shíwù duǎnquē de shíhou, dàjiā yě hùxiāng bāngmáng, zhè gǔ dònglì hěn zhòngyào.', 'We crossed by boat. There were poisonous things in the water, so we carried the equipment and moved forward carefully. When food was short, everyone also helped each other, and that drive was very important.', '배로 건넜어요. 물속에 독성 있는 것들이 있어서 장비를 들고 조심해서 나아갔어요. 식량이 부족할 때도 서로 도왔고 그 원동력이 아주 중요했어요.')],
    q: g('How did they cross the river?', '그들은 강을 어떻게 건넜나요?'),
    speaks: [speak(['这个形状是对称的。'], 'Zhège xíngzhuàng shì duìchèn de.', 'This shape is symmetrical.', '이 모양은 대칭이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('毒', 'poison; toxic', '독'), N('渡', 'to cross; to ferry', '건너다'), N('端', 'to carry; to serve', '가져오다'), N('短缺', 'to be in short supply', '부족하다'), N('对称', 'symmetrical', '대칭의'), N('对接', 'to connect; to coordinate', '도킹하다')] }] },

  /* 56 */ { week: 56, title: g('Opposition, stand opposed, correspond, crouch, immediately, talented', '대항하다, 대립하다, 상응하다, 쭈그리고 앉다, 즉시, 재능이 많은'), chapterTitle: '对抗',
    words: [W('对抗', 'duìkàng', 'to oppose; to resist', '대항하다', pos.verb), W('对立', 'duìlì', 'to stand opposed', '대립하다', pos.verb), W('对应', 'duìyìng', 'to correspond to', '상응하다', pos.verb), W('蹲', 'dūn', 'to crouch; to squat', '쭈그리고 앉다', pos.verb), W('顿时', 'dùnshí', 'immediately; suddenly', '즉시', pos.adv), W('多才多艺', 'duōcái-duōyì', 'talented in many ways', '재능이 많은', pos.adj)],
    listen: [P('两个系统已经对接成功。', 'Liǎng ge xìtǒng yǐjīng duìjiē chénggōng.', 'The two systems have connected successfully.', '두 시스템이 성공적으로 연결됐어요.'), P('他顿时明白了。', 'Tā dùnshí míngbai le.', 'He understood immediately.', '그는 즉시 알아들었어요.')],
    builds: [build('These two numbers must match.', '이 두 숫자는 서로 맞아야 해요.', ['这两个', '数字', '要', '对应', '。'], ['对立', '蹲'])],
    fill: fill(['每个数据都要', null, '到正确的字段。'], ['对应'], ['对立', '蹲']),
    bubble: P('他蹲在地上找东西。', 'Tā dūn zài dì shàng zhǎo dōngxi.', 'He crouched on the ground looking for something.', '그는 바닥에 쭈그리고 앉아 뭔가를 찾고 있어요.'),
    dialogue: [A('两个部门的意见为什么一直对立？', 'Liǎng ge bùmén de yìjiàn wèishénme yìzhí duìlì?', 'Why have the two departments’ opinions been opposed all along?', '두 부서의 의견이 왜 계속 대립하죠?'), B('因为接口没有对接好，数据也没有一一对应。大家一开始还对抗，但是看到结果后，顿时就同意重新来。', 'Yīnwèi jiēkǒu méiyǒu duìjiē hǎo, shùjù yě méiyǒu yīyī duìyìng. Dàjiā yì kāishǐ hái duìkàng, dànshì kàndào jiéguǒ hòu, dùnshí jiù tóngyì chóngxīn lái.', 'Because the interfaces were not connected properly, and the data did not match one to one. At first everyone resisted, but once they saw the result, they immediately agreed to start over.', '인터페이스가 제대로 연결되지 않았고 데이터도 하나하나 맞지 않았기 때문이에요. 처음에는 다들 반대했지만 결과를 보고는 즉시 다시 하는 데 동의했어요.')],
    q: g('What did they agree to do?', '그들은 무엇을 하기로 동의했나요?'),
    speaks: [speak(['这两个数字要对应起来。'], 'Zhè liǎng ge shùzì yào duìyìng qǐlái.', 'These two numbers need to match.', '이 두 숫자는 서로 맞아야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('对抗', 'to oppose; to resist', '대항하다'), N('对立', 'to stand opposed', '대립하다'), N('对应', 'to correspond to', '상응하다'), N('蹲', 'to crouch; to squat', '쭈그리고 앉다'), N('顿时', 'immediately; suddenly', '즉시'), N('多才多艺', 'talented in many ways', '재능이 많은')] }] },

  /* 57 */ { week: 57, title: g('Thanks to, multimedia, surplus, diverse, seize, seize (take)', '덕분에, 멀티미디어, 쓸데없는, 다원적인, 빼앗다, 탈취하다'), chapterTitle: '多亏',
    words: [W('夺取', 'duóqǔ', 'to seize; to capture', '탈취하다', pos.verb), W('多亏', 'duōkuī', 'thanks to; luckily', '덕분에'), W('多媒体', 'duōméitǐ', 'multimedia', '멀티미디어'), W('多余', 'duōyú', 'surplus; unnecessary', '쓸데없는', pos.adj), W('多元', 'duōyuán', 'diverse; multiple', '다원적인', pos.adj), W('夺', 'duó', 'to seize', '빼앗다', pos.verb)],
    listen: [P('他多才多艺，什么都会。', 'Tā duōcái-duōyì, shénme dōu huì.', 'He is talented in many ways and can do everything.', '그는 재능이 많아서 뭐든지 잘해요.'), P('多亏你的帮助，我们完成了。', 'Duōkuī nǐ de bāngzhù, wǒmen wánchéng le.', 'Thanks to your help, we finished it.', '당신 덕분에 우리가 끝냈어요.')],
    builds: [build('This is a multimedia course.', '이것은 멀티미디어 강좌예요.', ['这是', '一门', '多媒体', '课程', '。'], ['夺', '多余'])],
    fill: fill(['这份报告的内容很', null, '，可以删掉。'], ['多余'], ['多元', '夺']),
    bubble: P('他要夺回冠军的位置。', 'Tā yào duóhuí guànjūn de wèizhi.', 'He wants to take back the championship position.', '그는 챔피언 자리를 되찾으려고 해요.'),
    dialogue: [A('这个团队的成员怎么样？', 'Zhège tuánduì de chéngyuán zěnmeyàng?', 'How are the members of this team?', '이 팀 구성원은 어때요?'), B('大家多才多艺，很多人擅长多媒体制作。多亏了他们，我们的展示很精彩。团队的背景也很多元，没有多余的人。', 'Dàjiā duōcái-duōyì, hěn duō rén shàncháng duōméitǐ zhìzuò. Duōkuī le tāmen, wǒmen de zhǎnshì hěn jīngcǎi. Tuánduì de bèijǐng yě hěn duōyuán, méiyǒu duōyú de rén.', 'Everyone is talented in many ways, and many are good at making multimedia. Thanks to them, our presentation was wonderful. The team’s backgrounds are also diverse, with no one unnecessary.', '다들 재능이 많아요. 멀티미디어 제작을 잘하는 사람도 많아요. 덕분에 발표가 훌륭했어요. 팀의 배경도 다양해서 쓸데없는 사람은 없어요.')],
    q: g('What is the team’s background like?', '팀의 배경은 어떤가요?'),
    speaks: [speak(['多亏大家的努力，我们成功了。'], 'Duōkuī dàjiā de nǔlì, wǒmen chénggōng le.', 'Thanks to everyone’s effort, we succeeded.', '여러분의 노력 덕분에 성공했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('夺取', 'to seize; to capture', '탈취하다'), N('多亏', 'thanks to; luckily', '덕분에'), N('多媒体', 'multimedia', '멀티미디어'), N('多余', 'surplus; unnecessary', '쓸데없는'), N('多元', 'diverse; multiple', '다원적인'), N('夺', 'to seize', '빼앗다')] }] },

  /* 58 */ { week: 58, title: g('Dodge, unpleasant, seize, nausea, poor, pediatrics', '피하다, 피하다, 빼앗다, 메스껍다, 나쁜, 소아과'), chapterTitle: '躲避',
    words: [W('躲避', 'duǒbì', 'to hide; to evade', '피하다', pos.verb), W('恶心', 'ěxin', 'to feel nauseated; disgusting', '메스껍다', pos.adj), W('恶劣', 'èliè', 'terrible; vile', '나쁜', pos.adj), W('儿科', 'érkē', 'pediatrics', '소아과'), W('耳环', 'ěrhuán', 'earring', '귀걸이'), W('二氧化碳', 'èryǎnghuàtàn', 'carbon dioxide', '이산화탄소')],
    listen: [P('他在躲避大雨。', 'Tā zài duǒbì dà yǔ.', 'He is taking shelter from the heavy rain.', '그는 폭우를 피하고 있어요.'), P('这里的天气很恶劣。', 'Zhèli de tiānqì hěn èliè.', 'The weather here is terrible.', '이곳 날씨는 아주 나빠요.')],
    builds: [build('The air has a lot of carbon dioxide.', '공기에 이산화탄소가 많아요.', ['空气中', '有', '很多', '二氧化碳', '。'], ['耳环', '儿科'])],
    fill: fill(['她带孩子去了', null, '看病。'], ['儿科'], ['耳环', '恶心']),
    bubble: P('我闻到的味道很恶心。', 'Wǒ wéndào de wèidao hěn ěxin.', 'The smell I noticed is disgusting.', '맡은 냄새가 아주 메스꺼워요.'),
    dialogue: [A('你为什么这么急着离开？', 'Nǐ wèishénme zhème jí zhe líkāi?', 'Why are you in such a hurry to leave?', '왜 이렇게 서둘러 떠나요?'), B('外面的天气很恶劣，我要躲避烟和二氧化碳。我的孩子在儿科看病，我得去陪他。耳环掉在路上了，我也没心思找。', 'Wàimiàn de tiānqì hěn èliè, wǒ yào duǒbì yān hé èryǎnghuàtàn. Wǒ de háizi zài érkē kànbìng, wǒ děi qù péi tā. Ěrhuán diào zài lù shàng le, wǒ yě méi xīnsi zhǎo.', 'The weather outside is terrible, and I need to avoid the smoke and carbon dioxide. My child is seeing a doctor in pediatrics, and I have to go be with him. I dropped an earring on the road, but I have no mind to look for it.', '밖의 날씨가 나빠서 연기와 이산화탄소를 피해야 해요. 아이가 소아과에서 진료받고 있어서 가 봐야 해요. 귀걸이를 길에서 떨어뜨렸는데 찾을 겨를도 없어요.')],
    q: g('Where is B’s child?', 'B의 아이는 어디에 있나요?'),
    speaks: [speak(['请不要躲避问题。'], 'Qǐng bú yào duǒbì wèntí.', 'Please do not avoid the problem.', '문제를 피하지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('躲避', 'to hide; to evade', '피하다'), N('恶心', 'to feel nauseated; disgusting', '메스껍다'), N('恶劣', 'terrible; vile', '나쁜'), N('儿科', 'pediatrics', '소아과'), N('耳环', 'earring', '귀걸이'), N('二氧化碳', 'carbon dioxide', '이산화탄소')] }] },

  /* 59 */ { week: 59, title: g('Fall ill, worry, generate power, launch, distribute, glow', '병이 나다, 걱정하다, 발전하다, 시작하다, 발급하다, 빛나다'), chapterTitle: '发病',
    words: [W('发病', 'fābìng', 'to fall ill; to have an attack', '병이 나다', pos.verb), W('发愁', 'fāchóu', 'to worry; to fret', '걱정하다', pos.verb), W('发电', 'fādiàn', 'to generate electricity', '발전하다', pos.verb), W('发动', 'fādòng', 'to start; to launch', '시작하다', pos.verb), W('发放', 'fāfàng', 'to distribute; to issue', '배포하다', pos.verb), W('发光', 'fāguāng', 'to emit light; to shine', '빛나다', pos.verb)],
    listen: [P('他最近突然发病了。', 'Tā zuìjìn tūrán fābìng le.', 'He suddenly fell ill recently.', '그는 최근 갑자기 병이 났어요.'), P('这座工厂能发电。', 'Zhè zuò gōngchǎng néng fādiàn.', 'This factory can generate electricity.', '이 공장은 전기를 만들 수 있어요.')],
    builds: [build('The sun gives off light.', '태양은 빛을 내요.', ['太阳', '会', '发光', '。'], ['发放', '发愁'])],
    fill: fill(['政府将', null, '补贴给农民。'], ['发放'], ['发愁', '发电']),
    bubble: P('我不要为这件事发愁。', 'Wǒ bú yào wèi zhè jiàn shì fāchóu.', 'I shouldn’t worry about this matter.', '이 일로 걱정하지 말아야겠어요.'),
    dialogue: [A('工厂的生产怎么样了？', 'Gōngchǎng de shēngchǎn zěnmeyàng le?', 'How is the factory production going?', '공장 생산은 어떻게 됐어요?'), B('设备发动了，我们还在发电。员工有人发病，大家都很发愁。好在奖金已经发放了，车间里的灯也很亮，发光很好。', 'Shèbèi fādòng le, wǒmen hái zài fādiàn. Yuángōng yǒu rén fābìng, dàjiā dōu hěn fāchóu. Hǎozài jiǎngjīn yǐjīng fāfàng le, chējiān lǐ de dēng yě hěn liàng, fāguāng hěn hǎo.', 'The equipment has started, and we are still generating electricity. Some staff fell ill, so everyone is worried. Fortunately the bonuses have been paid out, and the lights in the workshop are bright.', '설비를 가동했고 아직 발전 중이에요. 직원 중에 아픈 사람이 있어서 다들 걱정하고 있어요. 다행히 보너스는 지급됐고 작업장 불도 밝아요.')],
    q: g('What did they distribute?', '그들은 무엇을 지급했나요?'),
    speaks: [speak(['这盏灯发光很亮。'], 'Zhè zhǎn dēng fāguāng hěn liàng.', 'This lamp shines very brightly.', '이 등은 아주 밝게 빛나요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('发病', 'to fall ill; to have an attack', '병이 나다'), N('发愁', 'to worry; to fret', '걱정하다'), N('发电', 'to generate electricity', '발전하다'), N('发动', 'to start; to launch', '시작하다'), N('发放', 'to distribute; to issue', '배포하다'), N('发光', 'to emit light; to shine', '빛나다')] }] },

  /* 60 */ { week: 60, title: g('Inflamed, invoice, issue, development, legal, statutory', '염증이 생기다, 영수증, 발행하다, 발육하다, 법정의, 법에 따라 정한'), chapterTitle: '发炎',
    words: [W('发炎', 'fāyán', 'to become inflamed', '염증이 생기다', pos.verb), W('发票', 'fāpiào', 'invoice; official receipt', '영수증'), W('发行', 'fāxíng', 'to publish; to issue', '발행하다', pos.verb), W('发育', 'fāyù', 'to develop; to mature', '발육하다', pos.verb), W('法定', 'fǎdìng', 'legal; statutory', '법정의', pos.adj), W('法官', 'fǎguān', 'judge', '판사')],
    listen: [P('我的喉咙发炎了。', 'Wǒ de hóulong fāyán le.', 'My throat is inflamed.', '목에 염증이 생겼어요.'), P('请给我开一张发票。', 'Qǐng gěi wǒ kāi yì zhāng fāpiào.', 'Please give me an invoice.', '영수증 한 장 발행해 주세요.')],
    builds: [build('The judge read the law.', '판사가 법을 읽었어요.', ['法官', '读', '了', '法律', '。'], ['发行', '法定'])],
    fill: fill(['这本书由出版社', null, '。'], ['发行'], ['发育', '法官']),
    bubble: P('这是法定的假期。', 'Zhè shì fǎdìng de jiàqī.', 'This is a statutory holiday.', '이것은 법정 휴일이에요.'),
    dialogue: [A('你的伤口怎么样了？', 'Nǐ de shāngkǒu zěnmeyàng le?', 'How is your wound?', '상처는 어떻게 됐어요?'), B('有点发炎，我去医院看了。医生开了发票，还说孩子的发育也要注意。这件事法定要处理，法官也这么说。', 'Yǒudiǎn fāyán, wǒ qù yīyuàn kàn le. Yīshēng kāi le fāpiào, hái shuō háizi de fāyù yě yào zhùyì. Zhè jiàn shì fǎdìng yào chǔlǐ, fǎguān yě zhème shuō.', 'It became a little inflamed, so I went to the hospital. The doctor issued an invoice and also said to watch the child’s development. This matter must be handled according to law, and the judge also says so.', '조금 염증이 생겨서 병원에 다녀왔어요. 의사가 영수증을 발급해 줬고 아이 발육도 잘 살펴야 한다고 했어요. 이 일은 법에 따라 처리해야 하고 판사님도 그렇게 말씀하셨어요.')],
    q: g('What did the doctor also tell B?', '의사는 B에게 또 무엇을 말했나요?'),
    speaks: [speak(['请把发票给我。'], 'Qǐng bǎ fāpiào gěi wǒ.', 'Please give me the invoice.', '영수증을 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('发炎', 'to become inflamed', '염증이 생기다'), N('发票', 'invoice; official receipt', '영수증'), N('发行', 'to publish; to issue', '발행하다'), N('发育', 'to develop; to mature', '발육하다'), N('法定', 'legal; statutory', '법정의'), N('法官', 'judge', '판사')] }] },
];
