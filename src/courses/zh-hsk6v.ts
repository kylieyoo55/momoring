// HSK 6 exam prep, part V: lessons 211–220 (HSK 3.0 Level 6, words 4861–4920 in list order).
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
export const HSK6V: Lesson[] = [
  /* 211 */ { week: 211, title: g('Talk about, negotiate, flexibility, explore, discuss in depth, rice balls', '이야기하다, 협상하다, 탄력성, 탐색하다, 탐구하다, 탕위안'), chapterTitle: '谈论',
    words: [W('谈论', 'tánlùn', 'to talk about', '이야기하다', pos.verb), W('谈判', 'tánpàn', 'to negotiate', '협상하다', pos.verb), W('弹性', 'tánxìng', 'flexibility; elasticity', '탄력성'), W('探索', 'tànsuǒ', 'to explore', '탐색하다', pos.verb), W('探讨', 'tàntǎo', 'to discuss in depth', '탐구하다', pos.verb), W('汤圆', 'tāngyuán', 'sweet rice balls', '탕위안(찹쌀 경단)')],
    listen: [P('大家都在谈论这件事。', 'Dàjiā dōu zài tánlùn zhè jiàn shì.', 'Everyone is talking about this.', '다들 이 일에 대해 이야기하고 있어요.'), P('元宵节要吃汤圆。', 'Yuánxiāo Jié yào chī tāngyuán.', 'People eat sweet rice balls at the Lantern Festival.', '정월 대보름에는 탕위안을 먹어요.')],
    builds: [build('The two companies are negotiating.', '두 회사가 협상하고 있어요.', ['两家', '公司', '正在', '谈判', '。'], ['弹性', '汤圆'])],
    fill: fill(['我们的工作时间很有', null, '。'], ['弹性'], ['探索', '谈论']),
    bubble: P('人类一直在探索宇宙。', 'Rénlèi yìzhí zài tànsuǒ yǔzhòu.', 'Humans have always been exploring the universe.', '인류는 늘 우주를 탐색해 왔어요.'),
    dialogue: [A('明天的会议讨论什么？', 'Míngtiān de huìyì tǎolùn shénme?', 'What will tomorrow’s meeting discuss?', '내일 회의에서 뭘 논의해요?'), B('我们要探讨新的合作方式，下午还要和对方谈判。', 'Wǒmen yào tàntǎo xīn de hézuò fāngshì, xiàwǔ hái yào hé duìfāng tánpàn.', 'We will explore new ways of working together, and we will negotiate with the other side in the afternoon.', '새로운 협력 방식을 깊이 논의하고, 오후에는 상대방과 협상도 해요.')],
    q: g('What will they do in the afternoon?', '오후에는 무엇을 하나요?'),
    speaks: [speak(['我们来谈论一下吧。'], 'Wǒmen lái tánlùn yíxià ba.', 'Let’s talk about it.', '한번 이야기해 봐요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('谈论', 'to talk about', '이야기하다'), N('谈判', 'to negotiate', '협상하다'), N('弹性', 'flexibility; elasticity', '탄력성'), N('探索', 'to explore', '탐색하다'), N('探讨', 'to discuss in depth', '탐구하다'), N('汤圆', 'sweet rice balls', '탕위안(찹쌀 경단)')] }] },

  /* 212 */ { week: 212, title: g('Candy, scald, fish out, escape, run away, naughty', '사탕, 데다, 꺼내다, 도망치다, 달아나다, 장난스러운'), chapterTitle: '糖果',
    words: [W('糖果', 'tángguǒ', 'candy', '사탕'), W('烫', 'tàng', 'very hot; to scald; to perm', '뜨겁다, 데다', pos.adj), W('掏', 'tāo', 'to fish out (from a pocket)', '꺼내다', pos.verb), W('逃', 'táo', 'to escape', '도망치다', pos.verb), W('逃跑', 'táopǎo', 'to run away', '달아나다', pos.verb), W('淘气', 'táoqì', 'naughty', '장난스러운', pos.adj)],
    listen: [P('小心，汤很烫！', 'Xiǎoxīn, tāng hěn tàng!', 'Careful, the soup is very hot!', '조심하세요, 국이 아주 뜨거워요!'), P('他从口袋里掏出钥匙。', 'Tā cóng kǒudai lǐ tāo chū yàoshi.', 'He took the keys out of his pocket.', '그는 주머니에서 열쇠를 꺼냈어요.')],
    builds: [build('The child loves eating candy.', '아이는 사탕 먹는 걸 정말 좋아해요.', ['孩子', '很', '爱', '吃', '糖果', '。'], ['逃跑', '烫'])],
    fill: fill(['这个孩子很', null, '，总是跑来跑去。'], ['淘气'], ['糖果', '掏']),
    bubble: P('小偷逃跑了。', 'Xiǎotōu táopǎo le.', 'The thief ran away.', '도둑이 달아났어요.'),
    dialogue: [A('你的猫怎么不见了？', 'Nǐ de māo zěnme bú jiàn le?', 'Where did your cat go?', '고양이가 왜 안 보여요?'), B('它很淘气，门一开就逃出去了。我掏出一块糖果也没把它叫回来。', 'Tā hěn táoqì, mén yì kāi jiù táo chūqu le. Wǒ tāo chū yí kuài tángguǒ yě méi bǎ tā jiào huílái.', 'It is very naughty; it ran out the moment the door opened. I pulled out a candy, but that did not bring it back.', '장난이 심해서 문이 열리자마자 도망갔어요. 사탕을 꺼내 봐도 안 돌아왔어요.')],
    q: g('What did the cat do?', '고양이는 무엇을 했나요?'),
    speaks: [speak(['水太烫了。'], 'Shuǐ tài tàng le.', 'The water is too hot.', '물이 너무 뜨거워요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('糖果', 'candy', '사탕'), N('烫', 'very hot; to scald; to perm', '뜨겁다, 데다'), N('掏', 'to fish out (from a pocket)', '꺼내다'), N('逃', 'to escape', '도망치다'), N('逃跑', 'to run away', '달아나다'), N('淘气', 'naughty', '장난스러운')] }] },

  /* 213 */ { week: 213, title: g('Eliminate, set meal, especially, special skill, specially, specific', '도태시키다, 세트 메뉴, 특히, 특기, 일부러, 특정한'), chapterTitle: '淘汰',
    words: [W('淘汰', 'táotài', 'to eliminate; to phase out', '도태시키다', pos.verb), W('套餐', 'tàocān', 'set meal; package', '세트 메뉴'), W('特', 'tè', 'especially; very', '특히', pos.adv), W('特长', 'tècháng', 'special skill', '특기'), W('特地', 'tèdì', 'specially', '일부러', pos.adv), W('特定', 'tèdìng', 'specific', '특정한', pos.adj)],
    listen: [P('我要一份午餐套餐。', 'Wǒ yào yí fèn wǔcān tàocān.', 'I would like a lunch set.', '점심 세트 하나 주세요.'), P('他的特长是画画。', 'Tā de tècháng shì huà huà.', 'His special skill is drawing.', '그의 특기는 그림 그리기예요.')],
    builds: [build('Our team was eliminated.', '우리 팀은 탈락했어요.', ['我们', '队', '被', '淘汰', '了', '。'], ['特地', '套餐'])],
    fill: fill(['这种药只适合', null, '的人群。'], ['特定'], ['特长', '淘汰']),
    bubble: P('我特地来看你。', 'Wǒ tèdì lái kàn nǐ.', 'I came especially to see you.', '일부러 당신을 보러 왔어요.'),
    dialogue: [A('今天的菜怎么样？', 'Jīntiān de cài zěnmeyàng?', 'How is today’s food?', '오늘 음식 어때요?'), B('特好吃！这个套餐很划算。老板说旧菜单已经淘汰了。', 'Tè hǎochī! Zhège tàocān hěn huásuàn. Lǎobǎn shuō jiù càidān yǐjīng táotài le.', 'Really tasty! This set is good value. The owner says the old menu has been phased out.', '정말 맛있어요! 이 세트는 가성비가 좋아요. 사장님이 옛날 메뉴는 없앴대요.')],
    q: g('What happened to the old menu?', '옛날 메뉴는 어떻게 됐나요?'),
    speaks: [speak(['我的特长是唱歌。'], 'Wǒ de tècháng shì chàng gē.', 'My special skill is singing.', '제 특기는 노래예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('淘汰', 'to eliminate; to phase out', '도태시키다'), N('套餐', 'set meal; package', '세트 메뉴'), N('特', 'especially; very', '특히'), N('特长', 'special skill', '특기'), N('特地', 'specially', '일부러'), N('特定', 'specific', '특정한')] }] },

  /* 214 */ { week: 214, title: g('Characteristic, intentionally, subject matter, extract, prompt, gymnastics', '특성, 일부러, 소재, 추출하다, 일깨우다, 체조'), chapterTitle: '特性',
    words: [W('特性', 'tèxìng', 'characteristic', '특성'), W('特意', 'tèyì', 'specially; intentionally', '일부러', pos.adv), W('题材', 'tícái', 'subject matter', '소재'), W('提取', 'tíqǔ', 'to extract; to withdraw', '추출하다, 인출하다', pos.verb), W('提示', 'tíshì', 'to point out; to remind', '일깨우다, 힌트를 주다', pos.verb), W('体操', 'tǐcāo', 'gymnastics', '체조')],
    listen: [P('每种材料都有自己的特性。', 'Měi zhǒng cáiliào dōu yǒu zìjǐ de tèxìng.', 'Every material has its own characteristics.', '재료마다 고유의 특성이 있어요.'), P('她从小练体操。', 'Tā cóng xiǎo liàn tǐcāo.', 'She has done gymnastics since she was little.', '그녀는 어릴 때부터 체조를 했어요.')],
    builds: [build('I went to the bank to withdraw money.', '은행에 가서 돈을 찾았어요.', ['我', '去', '银行', '提取', '现金', '。'], ['题材', '特性'])],
    fill: fill(['老师给了我们一个', null, '。'], ['提示'], ['体操', '特意']),
    bubble: P('这部小说的题材很新。', 'Zhè bù xiǎoshuō de tícái hěn xīn.', 'This novel’s subject matter is fresh.', '이 소설은 소재가 참신해요.'),
    dialogue: [A('这个礼物是给我的吗？', 'Zhège lǐwù shì gěi wǒ de ma?', 'Is this gift for me?', '이 선물 제 거예요?'), B('对，我特意给你买的。店员还提示我，这种花的特性是不怕冷。', 'Duì, wǒ tèyì gěi nǐ mǎi de. Diànyuán hái tíshì wǒ, zhè zhǒng huā de tèxìng shì bú pà lěng.', 'Yes, I bought it especially for you. The clerk also pointed out that this flower does not mind the cold.', '네, 일부러 당신을 위해 샀어요. 점원이 이 꽃은 추위에 강한 게 특징이라고 알려 줬어요.')],
    q: g('What is special about the flower?', '그 꽃의 특성은 무엇인가요?'),
    speaks: [speak(['给我一点提示吧。'], 'Gěi wǒ yìdiǎn tíshì ba.', 'Give me a little hint.', '힌트 좀 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('特性', 'characteristic', '특성'), N('特意', 'specially; intentionally', '일부러'), N('题材', 'subject matter', '소재'), N('提取', 'to extract; to withdraw', '추출하다, 인출하다'), N('提示', 'to point out; to remind', '일깨우다, 힌트를 주다'), N('体操', 'gymnastics', '체조')] }] },

  /* 215 */ { week: 215, title: g('Volume, system, add, genius, add (to), natural', '부피, 체계, 더하다, 천재, 첨가하다, 천연의'), chapterTitle: '体积',
    words: [W('体积', 'tǐjī', 'volume; bulk', '부피'), W('体系', 'tǐxì', 'system', '체계'), W('添', 'tiān', 'to add; to increase', '더하다', pos.verb), W('天才', 'tiāncái', 'genius', '천재'), W('添加', 'tiānjiā', 'to add', '첨가하다', pos.verb), W('天然', 'tiānrán', 'natural', '천연의', pos.adj)],
    listen: [P('这个箱子的体积很大。', 'Zhège xiāngzi de tǐjī hěn dà.', 'This box is very bulky.', '이 상자는 부피가 커요.'), P('他是个音乐天才。', 'Tā shì ge yīnyuè tiāncái.', 'He is a musical genius.', '그는 음악 천재예요.')],
    builds: [build('This food has no additives.', '이 음식에는 첨가물이 없어요.', ['这种', '食品', '没有', '添加', '任何', '东西', '。'], ['体系', '天才'])],
    fill: fill(['这里的水是', null, '的矿泉水。'], ['天然'], ['体积', '添']),
    bubble: P('给你添麻烦了。', 'Gěi nǐ tiān máfan le.', 'Sorry to trouble you.', '폐를 끼쳤네요.'),
    dialogue: [A('这个国家的教育怎么样？', 'Zhège guójiā de jiàoyù zěnmeyàng?', 'What is education like in this country?', '이 나라 교육은 어때요?'), B('教育体系很完整。学校不只培养天才，也重视每个孩子。', 'Jiàoyù tǐxì hěn wánzhěng. Xuéxiào bù zhǐ péiyǎng tiāncái, yě zhòngshì měi ge háizi.', 'The education system is complete. Schools do not only train geniuses; they care about every child.', '교육 체계가 잘 갖춰져 있어요. 학교가 천재만 기르는 게 아니라 모든 아이를 중요하게 여겨요.')],
    q: g('What does B say about the education system?', 'B는 교육 체계에 대해 뭐라고 하나요?'),
    speaks: [speak(['请再添一碗饭。'], 'Qǐng zài tiān yì wǎn fàn.', 'Another bowl of rice, please.', '밥 한 그릇 더 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('体积', 'volume; bulk', '부피'), N('体系', 'system', '체계'), N('添', 'to add; to increase', '더하다'), N('天才', 'genius', '천재'), N('添加', 'to add', '첨가하다'), N('天然', 'natural', '천연의')] }] },

  /* 216 */ { week: 216, title: g('Natural gas, astronomy, the whole world, naive, field, track and field', '천연가스, 천문, 천하, 천진한, 밭, 육상'), chapterTitle: '天然气',
    words: [W('天然气', 'tiānránqì', 'natural gas', '천연가스'), W('天文', 'tiānwén', 'astronomy', '천문'), W('天下', 'tiānxià', 'the whole world', '천하'), W('天真', 'tiānzhēn', 'naive; innocent', '천진한', pos.adj), W('田', 'tián', 'field; farm', '밭'), W('田径', 'tiánjìng', 'track and field', '육상')],
    listen: [P('我们家用天然气做饭。', 'Wǒmen jiā yòng tiānránqì zuò fàn.', 'We cook with natural gas at home.', '우리 집은 천연가스로 요리해요.'), P('他对天文很感兴趣。', 'Tā duì tiānwén hěn gǎn xìngqù.', 'He is very interested in astronomy.', '그는 천문에 관심이 많아요.')],
    builds: [build('He is a track and field athlete.', '그는 육상 선수예요.', ['他', '是', '田径', '运动员', '。'], ['天下', '田'])],
    fill: fill(['孩子的笑容很', null, '。'], ['天真'], ['天文', '天然气']),
    bubble: P('农民在田里干活。', 'Nóngmín zài tián lǐ gàn huó.', 'The farmers are working in the fields.', '농부들이 밭에서 일해요.'),
    dialogue: [A('你小时候的梦想是什么？', 'Nǐ xiǎo shíhou de mèngxiǎng shì shénme?', 'What was your childhood dream?', '어릴 때 꿈이 뭐였어요?'), B('我天真地以为自己能走遍天下，还想当天文学家。', 'Wǒ tiānzhēn de yǐwéi zìjǐ néng zǒu biàn tiānxià, hái xiǎng dāng tiānwénxuéjiā.', 'I naively thought I could travel the whole world, and I wanted to be an astronomer.', '세상을 다 돌아다닐 수 있다고 천진하게 생각했고, 천문학자도 되고 싶었어요.')],
    q: g('What did B want to be?', 'B는 무엇이 되고 싶었나요?'),
    speaks: [speak(['你太天真了。'], 'Nǐ tài tiānzhēn le.', 'You are too naive.', '너무 순진하네요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('天然气', 'natural gas', '천연가스'), N('天文', 'astronomy', '천문'), N('天下', 'the whole world', '천하'), N('天真', 'naive; innocent', '천진한'), N('田', 'field; farm', '밭'), N('田径', 'track and field', '육상')] }] },

  /* 217 */ { week: 217, title: g('Regulate, dive, get close to, obedient, hearing, listen to', '조절하다, 다이빙하다, 밀착하다, 말을 잘 듣는, 청각, 청취하다'), chapterTitle: '调节',
    words: [W('调节', 'tiáojié', 'to adjust; to regulate', '조절하다', pos.verb), W('跳水', 'tiàoshuǐ', 'to dive', '다이빙하다', pos.verb), W('贴近', 'tiējìn', 'to get close to', '밀착하다, 가까이하다', pos.verb), W('听话', 'tīnghuà', 'obedient', '말을 잘 듣는', pos.adj), W('听觉', 'tīngjué', 'hearing', '청각'), W('听取', 'tīngqǔ', 'to listen to (views)', '청취하다', pos.verb)],
    listen: [P('请把空调温度调节一下。', 'Qǐng bǎ kōngtiáo wēndù tiáojié yíxià.', 'Please adjust the air conditioner temperature.', '에어컨 온도를 조절해 주세요.'), P('这个孩子很听话。', 'Zhège háizi hěn tīnghuà.', 'This child is very well-behaved.', '이 아이는 말을 아주 잘 들어요.')],
    builds: [build('He won a diving medal.', '그는 다이빙에서 메달을 땄어요.', ['他', '获得', '了', '跳水', '奖牌', '。'], ['听觉', '贴近'])],
    fill: fill(['经理认真', null, '了大家的意见。'], ['听取'], ['调节', '听话']),
    bubble: P('这部电影很贴近生活。', 'Zhè bù diànyǐng hěn tiējìn shēnghuó.', 'This film is very close to real life.', '이 영화는 실제 생활과 아주 가까워요.'),
    dialogue: [A('狗的听觉比人好吗？', 'Gǒu de tīngjué bǐ rén hǎo ma?', 'Do dogs hear better than people?', '개는 사람보다 청각이 좋아요?'), B('好很多。我家的狗很听话，一听到我的声音就跑过来。', 'Hǎo hěn duō. Wǒ jiā de gǒu hěn tīnghuà, yì tīngdào wǒ de shēngyīn jiù pǎo guòlái.', 'Much better. My dog is very obedient; it runs over as soon as it hears my voice.', '훨씬 좋아요. 우리 집 개는 말을 잘 들어서 제 목소리만 들리면 바로 달려와요.')],
    q: g('What does B’s dog do?', 'B의 개는 어떻게 하나요?'),
    speaks: [speak(['我喜欢看跳水比赛。'], 'Wǒ xǐhuan kàn tiàoshuǐ bǐsài.', 'I like watching diving competitions.', '다이빙 경기 보는 걸 좋아해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('调节', 'to adjust; to regulate', '조절하다'), N('跳水', 'to dive', '다이빙하다'), N('贴近', 'to get close to', '밀착하다, 가까이하다'), N('听话', 'obedient', '말을 잘 듣는'), N('听觉', 'hearing', '청각'), N('听取', 'to listen to (views)', '청취하다')] }] },

  /* 218 */ { week: 218, title: g('Passage, ventilate, talk on the phone, correspond, communications, general use', '통로, 환기하다, 통화하다, 통신하다, 통신, 통용되다'), chapterTitle: '通道',
    words: [W('通道', 'tōngdào', 'passage; channel', '통로'), W('通风', 'tōngfēng', 'to ventilate', '환기하다', pos.verb), W('通话', 'tōnghuà', 'to talk on the phone', '통화하다', pos.verb), W('通信', 'tōngxìn', 'to correspond; to communicate', '통신하다', pos.verb), W('通讯', 'tōngxùn', 'communications; news story', '통신'), W('通用', 'tōngyòng', 'to be in general use', '통용되다', pos.verb)],
    listen: [P('请不要在通道里停留。', 'Qǐng bú yào zài tōngdào lǐ tíngliú.', 'Please do not stop in the passageway.', '통로에 멈춰 서지 마세요.'), P('房间要经常通风。', 'Fángjiān yào jīngcháng tōngfēng.', 'Rooms should be aired out often.', '방은 자주 환기해야 해요.')],
    builds: [build('English is in general use worldwide.', '영어는 전 세계에서 통용돼요.', ['英语', '在', '世界', '上', '通用', '。'], ['通话', '通道'])],
    fill: fill(['我们已经', null, '了十分钟。'], ['通话'], ['通风', '通讯']),
    bubble: P('现在的通讯技术很发达。', 'Xiànzài de tōngxùn jìshù hěn fādá.', 'Communication technology is very advanced today.', '요즘 통신 기술은 아주 발달했어요.'),
    dialogue: [A('你们还保持联系吗？', 'Nǐmen hái bǎochí liánxì ma?', 'Are you still in touch?', '아직 연락하고 지내요?'), B('我们以前通信，现在每周视频通话一次。', 'Wǒmen yǐqián tōngxìn, xiànzài měi zhōu shìpín tōnghuà yí cì.', 'We used to write letters; now we video call once a week.', '예전엔 편지를 주고받았고, 지금은 매주 한 번 영상 통화해요.')],
    q: g('How do they keep in touch now?', '지금은 어떻게 연락하나요?'),
    speaks: [speak(['请打开窗户通通风。'], 'Qǐng dǎkāi chuānghu tōngtong fēng.', 'Please open the window to air the room.', '창문 열어서 환기 좀 해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('通道', 'passage; channel', '통로'), N('通风', 'to ventilate', '환기하다'), N('通话', 'to talk on the phone', '통화하다'), N('通信', 'to correspond; to communicate', '통신하다'), N('通讯', 'communications; news story', '통신'), N('通用', 'to be in general use', '통용되다')] }] },

  /* 219 */ { week: 219, title: g('Copper, companion, same trade, fairy tale, same kind, bronze medal', '구리, 동료, 동업자, 동화, 같은 종류, 동메달'), chapterTitle: '铜',
    words: [W('铜', 'tóng', 'copper', '구리'), W('同伴', 'tóngbàn', 'companion', '동료, 동반자'), W('同行', 'tóngháng', 'same trade; peer in the same trade', '동업자'), W('童话', 'tónghuà', 'fairy tale', '동화'), W('同类', 'tónglèi', 'same kind', '같은 종류'), W('铜牌', 'tóngpái', 'bronze medal', '동메달')],
    listen: [P('这个碗是铜做的。', 'Zhège wǎn shì tóng zuò de.', 'This bowl is made of copper.', '이 그릇은 구리로 만들었어요.'), P('他获得了一枚铜牌。', 'Tā huòdé le yì méi tóngpái.', 'He won a bronze medal.', '그는 동메달을 하나 땄어요.')],
    builds: [build('Mom tells me a fairy tale every night.', '엄마는 매일 밤 동화를 들려줘요.', ['妈妈', '每天', '晚上', '给', '我', '讲', '童话', '。'], ['同类', '铜'])],
    fill: fill(['他和', null, '一起去爬山。'], ['同伴'], ['同类', '铜牌']),
    bubble: P('这家店比同类的店便宜。', 'Zhè jiā diàn bǐ tónglèi de diàn piányi.', 'This shop is cheaper than similar shops.', '이 가게는 같은 종류의 가게보다 싸요.'),
    dialogue: [A('你们俩是同事吗？', 'Nǐmen liǎ shì tóngshì ma?', 'Are you two colleagues?', '두 분은 동료예요?'), B('不是，我们是同行，都做设计。今天我们一起来看铜器展览。', 'Bú shì, wǒmen shì tóngháng, dōu zuò shèjì. Jīntiān wǒmen yìqǐ lái kàn tóngqì zhǎnlǎn.', 'No, we are in the same trade; we both do design. Today we came together to see a bronze-ware exhibition.', '아니요, 같은 업계 사람이에요. 둘 다 디자인을 해요. 오늘은 같이 청동기 전시를 보러 왔어요.')],
    q: g('What do the two people do?', '두 사람은 무슨 일을 하나요?'),
    speaks: [speak(['我喜欢读童话。'], 'Wǒ xǐhuan dú tónghuà.', 'I like reading fairy tales.', '저는 동화 읽는 걸 좋아해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('铜', 'copper', '구리'), N('同伴', 'companion', '동료, 동반자'), N('同行', 'same trade; peer in the same trade', '동업자'), N('童话', 'fairy tale', '동화'), N('同类', 'same kind', '같은 종류'), N('铜牌', 'bronze medal', '동메달')] }] },

  /* 220 */ { week: 220, title: g('Delighted, steal, secretly, mind, vote, complain', '통쾌한, 훔치다, 몰래, 두뇌, 투표하다, 항의하다'), chapterTitle: '痛快',
    words: [W('痛快', 'tòngkuài', 'delighted; to one’s heart’s content', '통쾌한', pos.adj), W('偷', 'tōu', 'to steal', '훔치다', pos.verb), W('偷偷', 'tōutōu', 'secretly', '몰래', pos.adv), W('头脑', 'tóunǎo', 'brains; mind', '두뇌'), W('投票', 'tóupiào', 'to vote', '투표하다', pos.verb), W('投诉', 'tóusù', 'to complain', '항의하다', pos.verb)],
    listen: [P('今天玩得很痛快。', 'Jīntiān wán de hěn tòngkuài.', 'We had a great time today.', '오늘 정말 신나게 놀았어요.'), P('他的钱包被偷了。', 'Tā de qiánbāo bèi tōu le.', 'His wallet was stolen.', '그는 지갑을 도둑맞았어요.')],
    builds: [build('Everyone voted for him.', '모두 그에게 투표했어요.', ['大家', '都', '给', '他', '投票', '了', '。'], ['头脑', '偷偷'])],
    fill: fill(['服务太差，我要', null, '。'], ['投诉'], ['痛快', '偷']),
    bubble: P('他偷偷地哭了。', 'Tā tōutōu de kū le.', 'He cried secretly.', '그는 몰래 울었어요.'),
    dialogue: [A('你为什么这么生气？', 'Nǐ wèishénme zhème shēngqì?', 'Why are you so angry?', '왜 그렇게 화났어요?'), B('我的包在饭店被人偷了，服务员也不管。我已经打电话投诉了。', 'Wǒ de bāo zài fàndiàn bèi rén tōu le, fúwùyuán yě bù guǎn. Wǒ yǐjīng dǎ diànhuà tóusù le.', 'My bag was stolen at the restaurant, and the staff did nothing. I have already called to complain.', '식당에서 가방을 도둑맞았는데 직원도 신경을 안 써요. 이미 전화해서 항의했어요.')],
    q: g('What did B do about it?', 'B는 어떻게 했나요?'),
    speaks: [speak(['他很有头脑。'], 'Tā hěn yǒu tóunǎo.', 'He is very smart.', '그는 머리가 좋아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('痛快', 'delighted; to one’s heart’s content', '통쾌한'), N('偷', 'to steal', '훔치다'), N('偷偷', 'secretly', '몰래'), N('头脑', 'brains; mind', '두뇌'), N('投票', 'to vote', '투표하다'), N('投诉', 'to complain', '항의하다')] }] },
];
