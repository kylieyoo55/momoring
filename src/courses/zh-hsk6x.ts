// HSK 6 exam prep, part X: lessons 231–240 (HSK 3.0 Level 6, words 4981–5040 in list order).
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
export const HSK6X: Lesson[] = [
  /* 231 */ { week: 231, title: g('Why, taste, appetite, mild, gentle, document', '왜, 미각, 입맛, 온화한, 다정한, 문서'), chapterTitle: '为何',
    words: [W('为何', 'wèihé', 'why', '왜', pos.adv), W('味觉', 'wèijué', 'sense of taste', '미각'), W('胃口', 'wèikǒu', 'appetite', '입맛'), W('温和', 'wēnhé', 'mild; gentle', '온화한', pos.adj), W('温柔', 'wēnróu', 'gentle and soft', '다정한', pos.adj), W('文档', 'wéndàng', 'document; file', '문서')],
    listen: [P('我今天没有胃口。', 'Wǒ jīntiān méiyǒu wèikǒu.', 'I have no appetite today.', '오늘은 입맛이 없어요.'), P('这里的气候很温和。', 'Zhèlǐ de qìhòu hěn wēnhé.', 'The climate here is mild.', '이곳 기후는 온화해요.')],
    builds: [build('Please save this document.', '이 문서를 저장해 주세요.', ['请', '保存', '这个', '文档', '。'], ['味觉', '为何'])],
    fill: fill(['她说话的声音很', null, '。'], ['温柔'], ['胃口', '文档']),
    bubble: P('感冒的时候，味觉会变差。', 'Gǎnmào de shíhou, wèijué huì biàn chà.', 'When you have a cold, your sense of taste gets worse.', '감기에 걸리면 미각이 둔해져요.'),
    dialogue: [A('你为何不吃饭？', 'Nǐ wèihé bù chī fàn?', 'Why are you not eating?', '왜 밥을 안 먹어요?'), B('最近胃口不好，可能是太累了。我还要改一份文档。', 'Zuìjìn wèikǒu bù hǎo, kěnéng shì tài lèi le. Wǒ hái yào gǎi yí fèn wéndàng.', 'My appetite has been poor lately; maybe I am too tired. I still have a document to revise.', '요즘 입맛이 없어요. 너무 피곤해서 그런가 봐요. 문서도 하나 고쳐야 해요.')],
    q: g('Why is B not eating?', 'B는 왜 밥을 안 먹나요?'),
    speaks: [speak(['他的性格很温和。'], 'Tā de xìnggé hěn wēnhé.', 'He has a gentle personality.', '그는 성격이 온화해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('为何', 'why', '왜'), N('味觉', 'sense of taste', '미각'), N('胃口', 'appetite', '입맛'), N('温和', 'mild; gentle', '온화한'), N('温柔', 'gentle and soft', '다정한'), N('文档', 'document; file', '문서')] }] },

  /* 232 */ { week: 232, title: g('Stationery, humanities, civilization, famous, cultural relic, literature', '문구, 문과, 문명, 유명하다, 문화재, 문헌'), chapterTitle: '文具',
    words: [W('文具', 'wénjù', 'stationery', '문구'), W('文科', 'wénkē', 'liberal arts; humanities', '문과'), W('文明', 'wénmíng', 'civilization; civilized', '문명'), W('闻名', 'wénmíng', 'to be famous', '유명하다', pos.verb), W('文物', 'wénwù', 'cultural relic', '문화재'), W('文献', 'wénxiàn', 'reference documents; literature', '문헌')],
    listen: [P('我去文具店买笔。', 'Wǒ qù wénjùdiàn mǎi bǐ.', 'I am going to the stationery shop to buy pens.', '문구점에 펜을 사러 가요.'), P('这座城市以美食闻名。', 'Zhè zuò chéngshì yǐ měishí wénmíng.', 'This city is famous for its food.', '이 도시는 음식으로 유명해요.')],
    builds: [build('The museum has many cultural relics.', '박물관에는 문화재가 많아요.', ['博物馆', '里', '有', '很多', '文物', '。'], ['文科', '文献'])],
    fill: fill(['写论文要查很多', null, '。'], ['文献'], ['文具', '闻名']),
    bubble: P('古代文明很神奇。', 'Gǔdài wénmíng hěn shénqí.', 'Ancient civilizations are fascinating.', '고대 문명은 정말 신기해요.'),
    dialogue: [A('你大学学的是什么？', 'Nǐ dàxué xué de shì shénme?', 'What did you study at university?', '대학에서 뭘 전공했어요?'), B('我学的是文科，主要研究文物和古代文明。', 'Wǒ xué de shì wénkē, zhǔyào yánjiū wénwù hé gǔdài wénmíng.', 'I studied the humanities, mainly cultural relics and ancient civilizations.', '문과였어요. 주로 문화재와 고대 문명을 연구했어요.')],
    q: g('What did B mainly study?', 'B는 주로 무엇을 연구했나요?'),
    speaks: [speak(['请讲文明。'], 'Qǐng jiǎng wénmíng.', 'Please be civil.', '예의를 지켜 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('文具', 'stationery', '문구'), N('文科', 'liberal arts; humanities', '문과'), N('文明', 'civilization; civilized', '문명'), N('闻名', 'to be famous', '유명하다'), N('文物', 'cultural relic', '문화재'), N('文献', 'reference documents; literature', '문헌')] }] },

  /* 233 */ { week: 233, title: g('Literature and art, turtle, sewage, not care, undoubtedly, weapon', '문예, 거북, 오수, 상관없다, 의심할 여지 없다, 무기'), chapterTitle: '文艺',
    words: [W('文艺', 'wényì', 'literature and art', '문예'), W('乌龟', 'wūguī', 'turtle', '거북'), W('污水', 'wūshuǐ', 'sewage', '오수'), W('无所谓', 'wúsuǒwèi', 'to not care; to not matter', '상관없다', pos.verb), W('无疑', 'wúyí', 'undoubtedly', '의심할 여지 없다', pos.verb), W('武器', 'wǔqì', 'weapon', '무기')],
    listen: [P('乌龟爬得很慢。', 'Wūguī pá de hěn màn.', 'Turtles crawl slowly.', '거북은 아주 느리게 기어요.'), P('去哪儿吃饭我都无所谓。', 'Qù nǎr chī fàn wǒ dōu wúsuǒwèi.', 'I do not mind where we eat.', '어디서 먹든 상관없어요.')],
    builds: [build('Sewage must not go into the river.', '오수가 강으로 흘러가면 안 돼요.', ['污水', '不能', '流', '进', '河里', '。'], ['武器', '文艺'])],
    fill: fill(['他', null, '是最好的选手。'], ['无疑'], ['无所谓', '乌龟']),
    bubble: P('学校举办了文艺晚会。', 'Xuéxiào jǔbàn le wényì wǎnhuì.', 'The school held an arts evening.', '학교에서 문예 공연을 열었어요.'),
    dialogue: [A('你养了什么宠物？', 'Nǐ yǎng le shénme chǒngwù?', 'What pet do you have?', '무슨 반려동물 키워요?'), B('一只乌龟。它很安静，吃什么都无所谓，很好养。', 'Yì zhī wūguī. Tā hěn ānjìng, chī shénme dōu wúsuǒwèi, hěn hǎo yǎng.', 'A turtle. It is quiet, not picky about food, and easy to keep.', '거북이 한 마리요. 조용하고 아무거나 잘 먹어서 키우기 쉬워요.')],
    q: g('What pet does B have?', 'B는 어떤 반려동물을 키우나요?'),
    speaks: [speak(['我无所谓。'], 'Wǒ wúsuǒwèi.', 'I do not mind.', '저는 상관없어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('文艺', 'literature and art', '문예'), N('乌龟', 'turtle', '거북'), N('污水', 'sewage', '오수'), N('无所谓', 'to not care; to not matter', '상관없다'), N('无疑', 'undoubtedly', '의심할 여지 없다'), N('武器', 'weapon', '무기')] }] },

  /* 234 */ { week: 234, title: g('Miss, misunderstand, object, draw (a lesson), wife, custom', '놓치다, 오해하다, 물체, 받아들이다, 며느리, 풍습'), chapterTitle: '误',
    words: [W('误', 'wù', 'to miss; to delay', '놓치다, 그르치다', pos.verb), W('误解', 'wùjiě', 'to misunderstand', '오해하다', pos.verb), W('物体', 'wùtǐ', 'object', '물체'), W('吸取', 'xīqǔ', 'to absorb; to draw (a lesson)', '받아들이다', pos.verb), W('媳妇', 'xífu', 'daughter-in-law; wife', '며느리, 아내'), W('习俗', 'xísú', 'custom', '풍습')],
    listen: [P('快走，别误了火车。', 'Kuài zǒu, bié wù le huǒchē.', 'Hurry, do not miss the train.', '빨리 가요, 기차 놓치지 마요.'), P('每个地方都有自己的习俗。', 'Měi ge dìfang dōu yǒu zìjǐ de xísú.', 'Every place has its own customs.', '지역마다 고유의 풍습이 있어요.')],
    builds: [build('We must learn from this lesson.', '이번 교훈을 받아들여야 해요.', ['我们', '要', '吸取', '这次', '教训', '。'], ['物体', '媳妇'])],
    fill: fill(['你', null, '我的意思了。'], ['误解'], ['误', '习俗']),
    bubble: P('他的媳妇很会做饭。', 'Tā de xífu hěn huì zuò fàn.', 'His wife is a great cook.', '그의 아내는 요리를 잘해요.'),
    dialogue: [A('天上那个发光的物体是什么？', 'Tiān shang nàge fāguāng de wùtǐ shì shénme?', 'What is that glowing object in the sky?', '하늘에 빛나는 저 물체는 뭐예요?'), B('别误解，那只是一架飞机。这里过年有放灯的习俗。', 'Bié wùjiě, nà zhǐ shì yí jià fēijī. Zhèlǐ guònián yǒu fàng dēng de xísú.', 'Do not get the wrong idea; it is just a plane. People here have a custom of releasing lanterns at New Year.', '오해하지 마세요. 그냥 비행기예요. 여기는 설에 등을 날리는 풍습이 있어요.')],
    q: g('What is the glowing object?', '빛나는 물체는 무엇인가요?'),
    speaks: [speak(['请不要误解我。'], 'Qǐng bú yào wùjiě wǒ.', 'Please do not misunderstand me.', '저를 오해하지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('误', 'to miss; to delay', '놓치다, 그르치다'), N('误解', 'to misunderstand', '오해하다'), N('物体', 'object', '물체'), N('吸取', 'to absorb; to draw (a lesson)', '받아들이다'), N('媳妇', 'daughter-in-law; wife', '며느리, 아내'), N('习俗', 'custom', '풍습')] }] },

  /* 235 */ { week: 235, title: g('Comedy, happy occasion, wash up, cell, bacterium, series', '희극, 경사, 세수하다, 세포, 세균, 시리즈'), chapterTitle: '喜剧',
    words: [W('喜剧', 'xǐjù', 'comedy', '희극, 코미디'), W('喜事', 'xǐshì', 'happy occasion; wedding', '경사'), W('洗漱', 'xǐshù', 'to wash up', '세수하고 양치하다', pos.verb), W('细胞', 'xìbāo', 'cell', '세포'), W('细菌', 'xìjūn', 'bacterium; germ', '세균'), W('系列', 'xìliè', 'series', '시리즈')],
    listen: [P('我喜欢看喜剧电影。', 'Wǒ xǐhuan kàn xǐjù diànyǐng.', 'I like watching comedies.', '저는 코미디 영화를 좋아해요.'), P('饭前要洗手，防止细菌。', 'Fàn qián yào xǐ shǒu, fángzhǐ xìjūn.', 'Wash your hands before eating to avoid germs.', '세균을 막으려면 밥 먹기 전에 손을 씻어야 해요.')],
    builds: [build('I wash up every morning.', '매일 아침 세수하고 양치해요.', ['我', '每天', '早上', '洗漱', '。'], ['细胞', '系列'])],
    fill: fill(['这套书是一个', null, '。'], ['系列'], ['喜事', '细菌']),
    bubble: P('他们家有喜事了。', 'Tāmen jiā yǒu xǐshì le.', 'Their family has a happy event.', '그 집에 경사가 났어요.'),
    dialogue: [A('你在看什么书？', 'Nǐ zài kàn shénme shū?', 'What book are you reading?', '무슨 책 읽고 있어요?'), B('一本讲细胞的科学书，是一个系列中的第一本。', 'Yì běn jiǎng xìbāo de kēxué shū, shì yí ge xìliè zhōng de dì yī běn.', 'A science book about cells; it is the first in a series.', '세포에 관한 과학책이에요. 시리즈의 첫 권이에요.')],
    q: g('What is the book about?', '그 책은 무엇에 관한 것인가요?'),
    speaks: [speak(['我去洗漱一下。'], 'Wǒ qù xǐshù yíxià.', 'I am going to wash up.', '세수 좀 하고 올게요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('喜剧', 'comedy', '희극, 코미디'), N('喜事', 'happy occasion; wedding', '경사'), N('洗漱', 'to wash up', '세수하고 양치하다'), N('细胞', 'cell', '세포'), N('细菌', 'bacterium; germ', '세균'), N('系列', 'series', '시리즈')] }] },

  /* 236 */ { week: 236, title: g('Chinese opera, meticulous, scare, put in effort, place an order, summer camp', '중국 전통극, 세밀한, 놀라게 하다, 공을 들이다, 주문하다, 여름 캠프'), chapterTitle: '戏曲',
    words: [W('戏曲', 'xìqǔ', 'Chinese opera', '중국 전통극'), W('细致', 'xìzhì', 'meticulous', '세밀한', pos.adj), W('吓', 'xià', 'to frighten', '놀라게 하다', pos.verb), W('下功夫', 'xià gōngfu', 'to put in effort', '공을 들이다', pos.verb), W('下单', 'xiàdān', 'to place an order', '주문하다', pos.verb), W('夏令营', 'xiàlìngyíng', 'summer camp', '여름 캠프')],
    listen: [P('奶奶喜欢听戏曲。', 'Nǎinai xǐhuan tīng xìqǔ.', 'Grandma likes listening to Chinese opera.', '할머니는 전통극 듣는 걸 좋아하세요.'), P('你吓了我一跳！', 'Nǐ xià le wǒ yí tiào!', 'You scared me!', '깜짝 놀랐잖아요!')],
    builds: [build('I placed an order online.', '인터넷으로 주문했어요.', ['我', '在', '网上', '下单', '了', '。'], ['细致', '戏曲'])],
    fill: fill(['学好汉语要多', null, '。'], ['下功夫'], ['夏令营', '吓']),
    bubble: P('她做事很细致。', 'Tā zuò shì hěn xìzhì.', 'She does things meticulously.', '그녀는 일을 세밀하게 해요.'),
    dialogue: [A('孩子暑假去哪儿？', 'Háizi shǔjià qù nǎr?', 'Where is your kid going for the summer break?', '아이는 여름방학에 어디 가요?'), B('去参加夏令营。我昨天就在网上下单报名了。', 'Qù cānjiā xiàlìngyíng. Wǒ zuótiān jiù zài wǎng shang xiàdān bàomíng le.', 'To summer camp. I signed up online yesterday.', '여름 캠프에 가요. 어제 인터넷으로 신청했어요.')],
    q: g('Where is the child going?', '아이는 어디에 가나요?'),
    speaks: [speak(['别吓我。'], 'Bié xià wǒ.', 'Do not scare me.', '놀라게 하지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('戏曲', 'Chinese opera', '중국 전통극'), N('细致', 'meticulous', '세밀한'), N('吓', 'to frighten', '놀라게 하다'), N('下功夫', 'to put in effort', '공을 들이다'), N('下单', 'to place an order', '주문하다'), N('夏令营', 'summer camp', '여름 캠프')] }] },

  /* 237 */ { week: 237, title: g('Go offline, end of month, clear-cut, previously, vivid, dislike', '오프라인이 되다, 하순, 선명한, 이전, 화려한, 싫어하다'), chapterTitle: '下线',
    words: [W('下线', 'xiàxiàn', 'to go offline', '오프라인이 되다', pos.verb), W('下旬', 'xiàxún', 'last ten days of a month', '하순'), W('鲜明', 'xiānmíng', 'bright; clear-cut', '선명한', pos.adj), W('先前', 'xiānqián', 'previously', '이전'), W('鲜艳', 'xiānyàn', 'brightly colored', '화려한', pos.adj), W('嫌', 'xián', 'to dislike; to mind', '싫어하다', pos.verb)],
    listen: [P('我先下线了，明天聊。', 'Wǒ xiān xiàxiàn le, míngtiān liáo.', 'I am logging off now; let’s talk tomorrow.', '먼저 나갈게요. 내일 얘기해요.'), P('这朵花的颜色很鲜艳。', 'Zhè duǒ huā de yánsè hěn xiānyàn.', 'This flower is brightly colored.', '이 꽃은 색이 아주 화려해요.')],
    builds: [build('The exam is in the last ten days of June.', '시험은 6월 하순이에요.', ['考试', '在', '六月', '下旬', '。'], ['嫌', '先前'])],
    fill: fill(['这两种观点对比很', null, '。'], ['鲜明'], ['鲜艳', '下线']),
    bubble: P('他嫌这里太吵。', 'Tā xián zhèlǐ tài chǎo.', 'He finds it too noisy here.', '그는 여기가 너무 시끄럽다고 싫어해요.'),
    dialogue: [A('这家店还在吗？', 'Zhè jiā diàn hái zài ma?', 'Is this shop still here?', '이 가게 아직 있어요?'), B('先前在这儿，后来搬走了。老板嫌房租太贵。', 'Xiānqián zài zhèr, hòulái bān zǒu le. Lǎobǎn xián fángzū tài guì.', 'It used to be here but later moved. The owner felt the rent was too high.', '예전엔 여기 있었는데 이사 갔어요. 사장님이 임대료가 너무 비싸다고 싫어했어요.')],
    q: g('Why did the shop move?', '가게는 왜 이사 갔나요?'),
    speaks: [speak(['我不嫌麻烦。'], 'Wǒ bù xián máfan.', 'I do not mind the trouble.', '번거로워도 괜찮아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('下线', 'to go offline', '오프라인이 되다'), N('下旬', 'last ten days of a month', '하순'), N('鲜明', 'bright; clear-cut', '선명한'), N('先前', 'previously', '이전'), N('鲜艳', 'brightly colored', '화려한'), N('嫌', 'to dislike; to mind', '싫어하다')] }] },

  /* 238 */ { week: 238, title: g('Show, dangerous, remarkable, limit, thread, exist at present', '드러나다, 위험한, 현저한, 제한하다, 실, 현존하다'), chapterTitle: '显',
    words: [W('显', 'xiǎn', 'obvious; to show', '드러나다', pos.verb), W('险', 'xiǎn', 'dangerous; nearly', '위험한, 하마터면', pos.adj), W('显著', 'xiǎnzhù', 'remarkable', '현저한', pos.adj), W('限', 'xiàn', 'to limit', '제한하다', pos.verb), W('线', 'xiàn', 'thread; line', '실, 선'), W('现存', 'xiàncún', 'to exist at present', '현존하다', pos.verb)],
    listen: [P('这件衣服显得你很年轻。', 'Zhè jiàn yīfu xiǎnde nǐ hěn niánqīng.', 'This outfit makes you look young.', '이 옷을 입으니 젊어 보여요.'), P('每人限买两个。', 'Měi rén xiàn mǎi liǎng ge.', 'Each person is limited to buying two.', '한 사람당 두 개까지만 살 수 있어요.')],
    builds: [build('The results are remarkable.', '효과가 현저해요.', ['效果', '很', '显著', '。'], ['线', '险'])],
    fill: fill(['这是', null, '最古老的建筑。'], ['现存'], ['显', '限']),
    bubble: P('好险，差点摔倒。', 'Hǎo xiǎn, chàdiǎn shuāidǎo.', 'That was close; I almost fell.', '큰일 날 뻔했어요. 넘어질 뻔했어요.'),
    dialogue: [A('你在缝什么？', 'Nǐ zài féng shénme?', 'What are you sewing?', '뭘 꿰매고 있어요?'), B('扣子掉了，我用线把它缝上。练习以后，我的技术进步很显著。', 'Kòuzi diào le, wǒ yòng xiàn bǎ tā féng shang. Liànxí yǐhòu, wǒ de jìshù jìnbù hěn xiǎnzhù.', 'A button fell off, so I am sewing it back with thread. After practicing, my skill has improved remarkably.', '단추가 떨어져서 실로 꿰매고 있어요. 연습하고 나니 실력이 눈에 띄게 늘었어요.')],
    q: g('What is B sewing?', 'B는 무엇을 꿰매고 있나요?'),
    speaks: [speak(['时间有限。'], 'Shíjiān yǒuxiàn.', 'Time is limited.', '시간이 제한돼 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('显', 'obvious; to show', '드러나다'), N('险', 'dangerous; nearly', '위험한, 하마터면'), N('显著', 'remarkable', '현저한'), N('限', 'to limit', '제한하다'), N('线', 'thread; line', '실, 선'), N('现存', 'to exist at present', '현존하다')] }] },

  /* 239 */ { week: 239, title: g('Limit, in stock, fall into, clue, be limited to, differ by', '한도, 재고품, 빠지다, 단서, ~에 국한되다, 차이가 나다'), chapterTitle: '限度',
    words: [W('限度', 'xiàndù', 'limit', '한도'), W('现货', 'xiànhuò', 'goods in stock', '재고품, 현물'), W('陷入', 'xiànrù', 'to sink into; to get caught up in', '빠지다', pos.verb), W('线索', 'xiànsuǒ', 'clue; lead', '단서'), W('限于', 'xiànyú', 'to be limited to', '~에 국한되다', pos.verb), W('相差', 'xiāngchà', 'to differ (by)', '차이가 나다', pos.verb)],
    listen: [P('我的耐心是有限度的。', 'Wǒ de nàixīn shì yǒu xiàndù de.', 'My patience has a limit.', '제 인내심에도 한도가 있어요.'), P('这款手机有现货。', 'Zhè kuǎn shǒujī yǒu xiànhuò.', 'This phone model is in stock.', '이 휴대폰은 재고가 있어요.')],
    builds: [build('The police found a new clue.', '경찰이 새 단서를 찾았어요.', ['警察', '找到', '了', '新', '线索', '。'], ['陷入', '限于'])],
    fill: fill(['两个人的年龄', null, '十岁。'], ['相差'], ['限度', '现货']),
    bubble: P('他陷入了深深的思考。', 'Tā xiànrù le shēnshēn de sīkǎo.', 'He fell into deep thought.', '그는 깊은 생각에 빠졌어요.'),
    dialogue: [A('这次优惠所有人都能参加吗？', 'Zhè cì yōuhuì suǒyǒu rén dōu néng cānjiā ma?', 'Can everyone join this promotion?', '이번 할인은 누구나 참여할 수 있어요?'), B('仅限于会员，而且只卖现货，卖完就没有了。', 'Jǐn xiànyú huìyuán, érqiě zhǐ mài xiànhuò, mài wán jiù méiyǒu le.', 'It is limited to members, and only stock on hand is sold; when it is gone, it is gone.', '회원만 가능하고, 재고만 팔아서 다 팔리면 끝이에요.')],
    q: g('Who can join the promotion?', '누가 할인 행사에 참여할 수 있나요?'),
    speaks: [speak(['你有什么线索吗？'], 'Nǐ yǒu shénme xiànsuǒ ma?', 'Do you have any clues?', '단서가 있어요?')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('限度', 'limit', '한도'), N('现货', 'goods in stock', '재고품, 현물'), N('陷入', 'to sink into; to get caught up in', '빠지다'), N('线索', 'clue; lead', '단서'), N('限于', 'to be limited to', '~에 국한되다'), N('相差', 'to differ (by)', '차이가 나다')] }] },

  /* 240 */ { week: 240, title: g('Sausage, legend has it, be equal, link, perfume, correspond', '소시지, 전해 내려오다, 같다, 서로 이어지다, 향수, 상응하다'), chapterTitle: '香肠',
    words: [W('香肠', 'xiāngcháng', 'sausage', '소시지'), W('相传', 'xiāngchuán', 'legend has it; to hand down', '전해 내려오다', pos.verb), W('相等', 'xiāngděng', 'to be equal', '같다', pos.verb), W('相连', 'xiānglián', 'to link; to join', '서로 이어지다', pos.verb), W('香水', 'xiāngshuǐ', 'perfume', '향수'), W('相应', 'xiāngyìng', 'to correspond', '상응하다', pos.verb)],
    listen: [P('早餐我吃了香肠和鸡蛋。', 'Zǎocān wǒ chī le xiāngcháng hé jīdàn.', 'I had sausage and eggs for breakfast.', '아침으로 소시지와 달걀을 먹었어요.'), P('她身上有香水的味道。', 'Tā shēn shang yǒu xiāngshuǐ de wèidao.', 'She smells of perfume.', '그녀에게서 향수 냄새가 나요.')],
    builds: [build('The two rooms are connected.', '두 방은 서로 이어져 있어요.', ['两个', '房间', '是', '相连', '的', '。'], ['相等', '香肠'])],
    fill: fill(['这两个数字', null, '。'], ['相等'], ['相传', '香水']),
    bubble: P('相传这里住过一位神仙。', 'Xiāngchuán zhèlǐ zhù guo yí wèi shénxiān.', 'Legend has it an immortal once lived here.', '전설에 따르면 이곳에 신선이 살았대요.'),
    dialogue: [A('工作多了，工资会涨吗？', 'Gōngzuò duō le, gōngzī huì zhǎng ma?', 'If the work increases, will pay go up?', '일이 많아지면 월급도 오르나요?'), B('会的，工资会做相应的调整。公司说付出和回报要相等。', 'Huì de, gōngzī huì zuò xiāngyìng de tiáozhěng. Gōngsī shuō fùchū hé huíbào yào xiāngděng.', 'Yes, pay will be adjusted accordingly. The company says effort and reward should be equal.', '네, 월급도 그에 맞게 조정돼요. 회사에서 노력과 보상이 같아야 한대요.')],
    q: g('What will happen to the pay?', '월급은 어떻게 되나요?'),
    speaks: [speak(['这个香水很好闻。'], 'Zhège xiāngshuǐ hěn hǎowén.', 'This perfume smells nice.', '이 향수는 향이 좋아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('香肠', 'sausage', '소시지'), N('相传', 'legend has it; to hand down', '전해 내려오다'), N('相等', 'to be equal', '같다'), N('相连', 'to link; to join', '서로 이어지다'), N('香水', 'perfume', '향수'), N('相应', 'to correspond', '상응하다')] }] },
];
