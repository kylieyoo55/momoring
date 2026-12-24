// HSK 6 exam prep, part Z: lessons 251–260 (HSK 3.0 Level 6, words 5101–5160 in list order).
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
export const HSK6Z: Lesson[] = [
  /* 251 */ { week: 251, title: g('Flood, submerge, strict, coastal area, bitterly cold, strictly prohibit', '잠기다, 물에 잠기다, 엄격한, 연해, 혹한, 엄금하다'), chapterTitle: '淹',
    words: [W('淹', 'yān', 'to flood; to submerge', '잠기다', pos.verb), W('淹没', 'yānmò', 'to submerge; to drown', '물에 잠기다', pos.verb), W('严', 'yán', 'strict; tight', '엄격한', pos.adj), W('沿海', 'yánhǎi', 'coastal area', '연해'), W('严寒', 'yánhán', 'bitterly cold', '혹한의', pos.adj), W('严禁', 'yánjìn', 'to strictly prohibit', '엄금하다', pos.verb)],
    listen: [P('大雨把路淹了。', 'Dà yǔ bǎ lù yān le.', 'The heavy rain flooded the road.', '폭우로 길이 물에 잠겼어요.'), P('这里严禁吸烟。', 'Zhèlǐ yánjìn xīyān.', 'Smoking is strictly prohibited here.', '이곳은 흡연을 엄금해요.')],
    builds: [build('He lives in a coastal city.', '그는 바닷가 도시에 살아요.', ['他', '住', '在', '沿海', '城市', '。'], ['严寒', '淹没'])],
    fill: fill(['我们的老师要求很', null, '。'], ['严'], ['淹', '沿海']),
    bubble: P('北方的冬天十分严寒。', 'Běifāng de dōngtiān shífēn yánhán.', 'Winters in the north are bitterly cold.', '북쪽 지방 겨울은 몹시 추워요.'),
    dialogue: [A('洪水严重吗？', 'Hóngshuǐ yánzhòng ma?', 'Is the flood serious?', '홍수가 심해요?'), B('很严重，很多农田被淹没了。沿海地区的人都搬走了。', 'Hěn yánzhòng, hěn duō nóngtián bèi yānmò le. Yánhǎi dìqū de rén dōu bān zǒu le.', 'Very serious; a lot of farmland is under water. People in the coastal areas have all moved away.', '아주 심해요. 많은 농토가 물에 잠겼어요. 연해 지역 사람들은 다 대피했어요.')],
    q: g('What happened to the farmland?', '농토는 어떻게 됐나요?'),
    speaks: [speak(['这里严禁停车。'], 'Zhèlǐ yánjìn tíngchē.', 'Parking is strictly prohibited here.', '이곳은 주차 금지예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('淹', 'to flood; to submerge', '잠기다'), N('淹没', 'to submerge; to drown', '물에 잠기다'), N('严', 'strict; tight', '엄격한'), N('沿海', 'coastal area', '연해'), N('严寒', 'bitterly cold', '혹한의'), N('严禁', 'to strictly prohibit', '엄금하다')] }] },

  /* 252 */ { week: 252, title: g('Severe, postpone, scorching, extend, discuss in depth, continue', '엄한, 연기하다, 무더운, 뻗다, 연구 토론하다, 계속되다'), chapterTitle: '严厉',
    words: [W('严厉', 'yánlì', 'severe; strict', '엄한', pos.adj), W('延期', 'yánqī', 'to postpone; to extend', '연기하다', pos.verb), W('炎热', 'yánrè', 'scorching hot', '무더운', pos.adj), W('延伸', 'yánshēn', 'to extend; to stretch', '뻗다', pos.verb), W('研讨', 'yántǎo', 'to discuss in depth', '연구 토론하다', pos.verb), W('延续', 'yánxù', 'to continue', '계속되다', pos.verb)],
    listen: [P('比赛因为下雨延期了。', 'Bǐsài yīnwèi xià yǔ yánqī le.', 'The match was postponed because of rain.', '비 때문에 경기가 연기됐어요.'), P('夏天这里很炎热。', 'Xiàtiān zhèlǐ hěn yánrè.', 'It is scorching here in summer.', '여름에 이곳은 아주 무더워요.')],
    builds: [build('The road stretches to the mountains.', '길이 산까지 뻗어 있어요.', ['这条', '路', '一直', '延伸', '到', '山里', '。'], ['严厉', '研讨'])],
    fill: fill(['他的父亲很', null, '。'], ['严厉'], ['延期', '炎热']),
    bubble: P('这个传统延续了几百年。', 'Zhège chuántǒng yánxù le jǐ bǎi nián.', 'This tradition has continued for centuries.', '이 전통은 수백 년 동안 이어져 왔어요.'),
    dialogue: [A('研讨会还开吗？', 'Yántǎohuì hái kāi ma?', 'Is the seminar still on?', '세미나는 아직 열려요?'), B('延期到下个月了。天气太炎热，很多专家来不了。', 'Yánqī dào xià ge yuè le. Tiānqì tài yánrè, hěn duō zhuānjiā lái bu liǎo.', 'It has been postponed to next month. It is too hot, and many experts cannot come.', '다음 달로 연기됐어요. 날씨가 너무 더워서 전문가들이 많이 못 와요.')],
    q: g('Why was the seminar postponed?', '세미나는 왜 연기됐나요?'),
    speaks: [speak(['会议延期了。'], 'Huìyì yánqī le.', 'The meeting was postponed.', '회의가 연기됐어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('严厉', 'severe; strict', '엄한'), N('延期', 'to postpone; to extend', '연기하다'), N('炎热', 'scorching hot', '무더운'), N('延伸', 'to extend; to stretch', '뻗다'), N('研讨', 'to discuss in depth', '연구 토론하다'), N('延续', 'to continue', '계속되다')] }] },

  /* 253 */ { week: 253, title: g('Speech, inflammation, insight, soon, perform (music), banquet', '말, 염증, 안목, 곧, 연주하다, 연회'), chapterTitle: '言语',
    words: [W('言语', 'yányǔ', 'words; speech', '말'), W('炎症', 'yánzhèng', 'inflammation', '염증'), W('眼光', 'yǎnguāng', 'eye; insight', '안목'), W('眼看', 'yǎnkàn', 'soon; to watch', '곧, 눈앞에', pos.adv), W('演奏', 'yǎnzòu', 'to perform on an instrument', '연주하다', pos.verb), W('宴会', 'yànhuì', 'banquet', '연회')],
    listen: [P('她在台上演奏钢琴。', 'Tā zài tái shang yǎnzòu gāngqín.', 'She is playing piano on stage.', '그녀는 무대에서 피아노를 연주해요.'), P('眼看就要下雨了。', 'Yǎnkàn jiù yào xià yǔ le.', 'It is about to rain.', '곧 비가 오겠어요.')],
    builds: [build('You have a good eye.', '안목이 좋으시네요.', ['你', '的', '眼光', '真', '好', '。'], ['炎症', '言语'])],
    fill: fill(['今晚有一场盛大的', null, '。'], ['宴会'], ['演奏', '言语']),
    bubble: P('他的言语很伤人。', 'Tā de yányǔ hěn shāng rén.', 'His words are hurtful.', '그의 말은 상처를 줘요.'),
    dialogue: [A('你的嗓子怎么了？', 'Nǐ de sǎngzi zěnme le?', 'What happened to your throat?', '목이 왜 그래요?'), B('医生说是炎症，要吃几天药。眼看宴会就要开始了，真着急。', 'Yīshēng shuō shì yánzhèng, yào chī jǐ tiān yào. Yǎnkàn yànhuì jiù yào kāishǐ le, zhēn zháojí.', 'The doctor says it is an inflammation, and I need medicine for a few days. The banquet is about to start; I am really anxious.', '의사 선생님이 염증이라서 며칠 약을 먹어야 한대요. 연회가 곧 시작하는데 정말 걱정이에요.')],
    q: g('What is wrong with B’s throat?', 'B의 목은 무엇이 문제인가요?'),
    speaks: [speak(['你很有眼光。'], 'Nǐ hěn yǒu yǎnguāng.', 'You have good taste.', '안목이 있으시네요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('言语', 'words; speech', '말'), N('炎症', 'inflammation', '염증'), N('眼光', 'eye; insight', '안목'), N('眼看', 'soon; to watch', '곧, 눈앞에'), N('演奏', 'to perform on an instrument', '연주하다'), N('宴会', 'banquet', '연회')] }] },

  /* 254 */ { week: 254, title: g('Verify, look up, itchy, retire, nursing home, oxygen', '검증하다, 우러러보다, 가려운, 노후를 보내다, 양로원, 산소'), chapterTitle: '验证',
    words: [W('验证', 'yànzhèng', 'to verify', '검증하다', pos.verb), W('仰', 'yǎng', 'to face upward; to look up', '우러러보다', pos.verb), W('痒', 'yǎng', 'itchy', '가려운', pos.adj), W('养老', 'yǎnglǎo', 'to provide for the elderly; to retire', '노후를 보내다', pos.verb), W('养老院', 'yǎnglǎoyuàn', 'nursing home', '양로원'), W('氧气', 'yǎngqì', 'oxygen', '산소')],
    listen: [P('请输入验证码。', 'Qǐng shūrù yànzhèngmǎ.', 'Please enter the verification code.', '인증 번호를 입력하세요.'), P('我的背很痒。', 'Wǒ de bèi hěn yǎng.', 'My back is itchy.', '등이 가려워요.')],
    builds: [build('Plants produce oxygen.', '식물은 산소를 만들어요.', ['植物', '会', '产生', '氧气', '。'], ['养老院', '仰'])],
    fill: fill(['他们想回老家', null, '。'], ['养老'], ['验证', '痒']),
    bubble: P('他仰着头看星星。', 'Tā yǎng zhe tóu kàn xīngxing.', 'He tilts his head up to look at the stars.', '그는 고개를 들어 별을 봐요.'),
    dialogue: [A('你周末去哪儿？', 'Nǐ zhōumò qù nǎr?', 'Where are you going this weekend?', '주말에 어디 가요?'), B('去养老院当志愿者，陪老人聊天。他们很喜欢有人去看他们。', 'Qù yǎnglǎoyuàn dāng zhìyuànzhě, péi lǎorén liáotiān. Tāmen hěn xǐhuan yǒu rén qù kàn tāmen.', 'To volunteer at a nursing home and chat with the elderly. They love having visitors.', '양로원에 봉사하러 가서 어르신들과 이야기해요. 누가 찾아오는 걸 정말 좋아하세요.')],
    q: g('What will B do at the nursing home?', 'B는 양로원에서 무엇을 하나요?'),
    speaks: [speak(['我的手很痒。'], 'Wǒ de shǒu hěn yǎng.', 'My hand is itchy.', '손이 가려워요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('验证', 'to verify', '검증하다'), N('仰', 'to face upward; to look up', '우러러보다'), N('痒', 'itchy', '가려운'), N('养老', 'to provide for the elderly; to retire', '노후를 보내다'), N('养老院', 'nursing home', '양로원'), N('氧气', 'oxygen', '산소')] }] },

  /* 255 */ { week: 255, title: g('Kind, distant, main point, either…or, key factor, wild', '가지(양사), 아득한, 요점, ~하든지, 요소, 야생의'), chapterTitle: '样',
    words: [W('样', 'yàng', 'measure word for kinds', '가지(양사)', pos.mw), W('遥远', 'yáoyuǎn', 'distant; remote', '아득한', pos.adj), W('要点', 'yàodiǎn', 'main point', '요점'), W('要么', 'yàome', 'either… or', '~하든지', pos.conj), W('要素', 'yàosù', 'essential factor', '요소'), W('野', 'yě', 'wild; rough', '야생의, 거친', pos.adj)],
    listen: [P('桌上有三样菜。', 'Zhuō shang yǒu sān yàng cài.', 'There are three kinds of dishes on the table.', '식탁에 요리가 세 가지 있어요.'), P('那是一个遥远的地方。', 'Nà shì yí ge yáoyuǎn de dìfang.', 'That is a faraway place.', '그곳은 아주 먼 곳이에요.')],
    builds: [build('Please write down the main points.', '요점을 적어 주세요.', ['请', '把', '要点', '写', '下来', '。'], ['要素', '野'])],
    fill: fill(['', null, '你来，要么我去。'], ['要么'], ['遥远', '样']),
    bubble: P('时间和地点是故事的要素。', 'Shíjiān hé dìdiǎn shì gùshi de yàosù.', 'Time and place are elements of a story.', '시간과 장소는 이야기의 요소예요.'),
    dialogue: [A('这只小猫是谁家的？', 'Zhè zhī xiǎo māo shì shéi jiā de?', 'Whose kitten is this?', '이 새끼 고양이 누구네 거예요?'), B('它是只野猫，没有主人。要么我们带它回家吧？', 'Tā shì zhī yěmāo, méiyǒu zhǔrén. Yàome wǒmen dài tā huí jiā ba?', 'It is a stray with no owner. Maybe we should take it home?', '길고양이라 주인이 없어요. 우리가 집에 데려갈까요?')],
    q: g('Whose kitten is it?', '그 새끼 고양이는 누구의 것인가요?'),
    speaks: [speak(['这几样我都要。'], 'Zhè jǐ yàng wǒ dōu yào.', 'I will take all of these.', '이것들 다 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('样', 'measure word for kinds', '가지(양사)'), N('遥远', 'distant; remote', '아득한'), N('要点', 'main point', '요점'), N('要么', 'either… or', '~하든지'), N('要素', 'essential factor', '요소'), N('野', 'wild; rough', '야생의, 거친')] }] },

  /* 256 */ { week: 256, title: g('That’s fine, wild, the outdoors, industry, liquid, still', '그것도 좋다, 야생의, 야외, 업, 액체, 여전히'), chapterTitle: '也好',
    words: [W('也好', 'yěhǎo', 'that’s fine; may as well', '그것도 좋다', g('particle', '조사')), W('野生', 'yěshēng', 'wild', '야생의', pos.adj), W('野外', 'yěwài', 'the outdoors; the wild', '야외'), W('业', 'yè', 'industry (suffix)', '업(업종)'), W('液体', 'yètǐ', 'liquid', '액체'), W('依旧', 'yījiù', 'still; as before', '여전히', pos.adv)],
    listen: [P('不去也好，在家休息吧。', 'Bú qù yěhǎo, zài jiā xiūxi ba.', 'It is fine not to go; rest at home.', '안 가도 괜찮아요. 집에서 쉬어요.'), P('飞机上不能带太多液体。', 'Fēijī shang bù néng dài tài duō yètǐ.', 'You cannot bring too much liquid on a plane.', '비행기에 액체를 너무 많이 가져갈 수 없어요.')],
    builds: [build('We camped in the wild.', '우리는 야외에서 캠핑했어요.', ['我们', '在', '野外', '露营', '。'], ['野生', '业'])],
    fill: fill(['多年过去了，他', null, '很年轻。'], ['依旧'], ['也好', '液体']),
    bubble: P('这里有很多野生动物。', 'Zhèlǐ yǒu hěn duō yěshēng dòngwù.', 'There are many wild animals here.', '이곳에는 야생 동물이 많아요.'),
    dialogue: [A('你在哪个行业工作？', 'Nǐ zài nǎ ge hángyè gōngzuò?', 'Which industry do you work in?', '어느 업종에서 일해요?'), B('旅游业。疫情以后，这一行依旧很难，但慢慢好起来了。', 'Lǚyóuyè. Yìqíng yǐhòu, zhè yì háng yījiù hěn nán, dàn mànmàn hǎo qǐlái le.', 'Tourism. Since the pandemic, the trade is still hard, but it is slowly getting better.', '관광업이요. 코로나 이후 여전히 어렵지만 조금씩 나아지고 있어요.')],
    q: g('Which industry does B work in?', 'B는 어느 업종에서 일하나요?'),
    speaks: [speak(['我喜欢去野外。'], 'Wǒ xǐhuan qù yěwài.', 'I like going outdoors.', '야외에 나가는 걸 좋아해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('也好', 'that’s fine; may as well', '그것도 좋다'), N('野生', 'wild', '야생의'), N('野外', 'the outdoors; the wild', '야외'), N('业', 'industry (suffix)', '업(업종)'), N('液体', 'liquid', '액체'), N('依旧', 'still; as before', '여전히')] }] },

  /* 257 */ { week: 257, title: g('Depend on, first-class, basic needs, medicine, one by one, aunt', '의존하다, 일류의, 의식주, 의약, 하나하나, 이모'), chapterTitle: '依赖',
    words: [W('依赖', 'yīlài', 'to depend on', '의존하다', pos.verb), W('一流', 'yīliú', 'first-class', '일류의', pos.adj), W('衣食住行', 'yī-shí-zhù-xíng', 'basic needs (clothing, food, housing, transport)', '의식주와 교통'), W('医药', 'yīyào', 'medicine; pharmaceuticals', '의약'), W('一一', 'yīyī', 'one by one', '하나하나', pos.adv), W('姨', 'yí', 'mother’s sister; aunt', '이모')],
    listen: [P('这是一所一流大学。', 'Zhè shì yì suǒ yīliú dàxué.', 'This is a first-class university.', '이곳은 일류 대학이에요.'), P('我姨住在上海。', 'Wǒ yí zhù zài Shànghǎi.', 'My aunt lives in Shanghai.', '우리 이모는 상하이에 살아요.')],
    builds: [build('Do not depend too much on your phone.', '휴대폰에 너무 의존하지 마세요.', ['不要', '太', '依赖', '手机', '。'], ['医药', '一一'])],
    fill: fill(['老师把问题', null, '解答了。'], ['一一'], ['一流', '姨']),
    bubble: P('衣食住行都要花钱。', 'Yī-shí-zhù-xíng dōu yào huā qián.', 'Clothing, food, housing and transport all cost money.', '의식주와 교통에 다 돈이 들어요.'),
    dialogue: [A('你姐姐做什么工作？', 'Nǐ jiějie zuò shénme gōngzuò?', 'What does your older sister do?', '언니는 무슨 일 해요?'), B('她在一家医药公司工作，那家公司的技术是一流的。', 'Tā zài yì jiā yīyào gōngsī gōngzuò, nà jiā gōngsī de jìshù shì yīliú de.', 'She works at a pharmaceutical company; its technology is first-class.', '제약 회사에서 일해요. 그 회사 기술은 일류예요.')],
    q: g('Where does B’s sister work?', 'B의 언니는 어디에서 일하나요?'),
    speaks:[speak(['我去看我姨。'], 'Wǒ qù kàn wǒ yí.', 'I am going to see my aunt.', '이모 보러 가요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('依赖', 'to depend on', '의존하다'), N('一流', 'first-class', '일류의'), N('衣食住行', 'basic needs (clothing, food, housing, transport)', '의식주와 교통'), N('医药', 'medicine; pharmaceuticals', '의약'), N('一一', 'one by one', '하나하나'), N('姨', 'mother’s sister; aunt', '이모')] }] },

  /* 258 */ { week: 258, title: g('Lifetime, inheritance, inherit (a trait), area, together, consistent', '한평생, 유산, 유전되다, 일대, 함께, 일관된'), chapterTitle: '一辈子',
    words: [W('一辈子', 'yíbèizi', 'a lifetime', '한평생'), W('遗产', 'yíchǎn', 'inheritance; heritage', '유산'), W('遗传', 'yíchuán', 'to inherit (a trait)', '유전되다', pos.verb), W('一带', 'yídài', 'the area around', '일대'), W('一道', 'yídào', 'together', '함께', pos.adv), W('一贯', 'yíguàn', 'consistent', '일관된', pos.adj)],
    listen: [P('我会记住你一辈子。', 'Wǒ huì jìzhù nǐ yíbèizi.', 'I will remember you all my life.', '평생 당신을 기억할게요.'), P('长城是世界文化遗产。', 'Chángchéng shì shìjiè wénhuà yíchǎn.', 'The Great Wall is a World Heritage site.', '만리장성은 세계 문화유산이에요.')],
    builds: [build('Let’s go together.', '우리 함께 가요.', ['我们', '一道', '走', '吧', '。'], ['遗传', '一带'])],
    fill: fill(['他的眼睛', null, '了妈妈。'], ['遗传'], ['遗产', '一贯']),
    bubble: P('这一带有很多饭店。', 'Zhè yídài yǒu hěn duō fàndiàn.', 'There are many restaurants around here.', '이 일대에는 식당이 많아요.'),
    dialogue: [A('他做事认真吗？', 'Tā zuò shì rènzhēn ma?', 'Is he careful in his work?', '그 사람 일을 성실하게 해요?'), B('非常认真，这是他一贯的态度。他在这一带工作了一辈子。', 'Fēicháng rènzhēn, zhè shì tā yíguàn de tàidu. Tā zài zhè yídài gōngzuò le yíbèizi.', 'Very; that is his consistent attitude. He has worked around here all his life.', '아주 성실해요. 그게 그의 한결같은 태도예요. 이 일대에서 평생 일했어요.')],
    q: g('How long has he worked in this area?', '그는 이 일대에서 얼마나 일했나요?'),
    speaks: [speak(['我们一道去吧。'], 'Wǒmen yídào qù ba.', 'Let’s go together.', '같이 가요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('一辈子', 'a lifetime', '한평생'), N('遗产', 'inheritance; heritage', '유산'), N('遗传', 'to inherit (a trait)', '유전되다'), N('一带', 'the area around', '일대'), N('一道', 'together', '함께'), N('一贯', 'consistent', '일관된')] }] },

  /* 259 */ { week: 259, title: g('Puzzled, without exception, immigrate, instrument, ceremony, always', '의아해하다, 일률적으로, 이민하다, 기기, 의식, 줄곧'), chapterTitle: '疑惑',
    words: [W('疑惑', 'yíhuò', 'to feel puzzled; doubt', '의아해하다', pos.verb), W('一律', 'yílǜ', 'without exception', '일률적으로', pos.adv), W('移民', 'yímín', 'to immigrate; immigrant', '이민하다', pos.verb), W('仪器', 'yíqì', 'instrument; apparatus', '기기'), W('仪式', 'yíshì', 'ceremony', '의식'), W('一向', 'yíxiàng', 'always; all along', '줄곧', pos.adv)],
    listen: [P('他们一家移民到了加拿大。', 'Tāmen yì jiā yímín dào le Jiānádà.', 'Their family immigrated to Canada.', '그 가족은 캐나다로 이민 갔어요.'), P('毕业仪式在下午举行。', 'Bìyè yíshì zài xiàwǔ jǔxíng.', 'The graduation ceremony is held in the afternoon.', '졸업식은 오후에 열려요.')],
    builds: [build('All tickets are half price.', '표는 모두 반값이에요.', ['门票', '一律', '半价', '。'], ['仪器', '疑惑'])],
    fill: fill(['他', null, '很准时。'], ['一向'], ['仪式', '移民']),
    bubble: P('实验室里有很多仪器。', 'Shíyànshì lǐ yǒu hěn duō yíqì.', 'There are many instruments in the lab.', '실험실에 기기가 많아요.'),
    dialogue: [A('你为什么看起来很疑惑？', 'Nǐ wèishénme kànqǐlái hěn yíhuò?', 'Why do you look so puzzled?', '왜 그렇게 의아해 보여요?'), B('我一向很准时，可是今天仪式怎么提前开始了？', 'Wǒ yíxiàng hěn zhǔnshí, kěshì jīntiān yíshì zěnme tíqián kāishǐ le?', 'I am always on time, but why did the ceremony start early today?', '저는 늘 시간을 잘 지키는데, 오늘 의식은 왜 일찍 시작했죠?')],
    q: g('Why is B puzzled?', 'B는 왜 의아해하나요?'),
    speaks: [speak(['仪式马上开始。'], 'Yíshì mǎshàng kāishǐ.', 'The ceremony starts soon.', '의식이 곧 시작해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('疑惑', 'to feel puzzled; doubt', '의아해하다'), N('一律', 'without exception', '일률적으로'), N('移民', 'to immigrate; immigrant', '이민하다'), N('仪器', 'instrument; apparatus', '기기'), N('仪式', 'ceremony', '의식'), N('一向', 'always; all along', '줄곧')] }] },

  /* 260 */ { week: 260, title: g('A series of, repeatedly, a burst, ruins, so that, so as not to', '일련의, 거듭, 한바탕, 유적, ~하도록, ~하지 않도록'), chapterTitle: '一系列',
    words: [W('一系列', 'yíxìliè', 'a series of', '일련의', pos.adj), W('一再', 'yízài', 'repeatedly', '거듭', pos.adv), W('一阵', 'yízhèn', 'a burst; a spell', '한바탕', pos.mw), W('遗址', 'yízhǐ', 'ruins; historic site', '유적'), W('以便', 'yǐbiàn', 'so that', '~하도록', pos.conj), W('以免', 'yǐmiǎn', 'so as not to', '~하지 않도록', pos.conj)],
    listen: [P('外面下了一阵雨。', 'Wàimiàn xià le yí zhèn yǔ.', 'There was a burst of rain outside.', '밖에 비가 한바탕 왔어요.'), P('我们参观了古城遗址。', 'Wǒmen cānguān le gǔchéng yízhǐ.', 'We visited the ruins of an ancient city.', '우리는 옛 도시 유적을 둘러봤어요.')],
    builds: [build('The company took a series of measures.', '회사는 일련의 조치를 취했어요.', ['公司', '采取', '了', '一系列', '措施', '。'], ['以便', '一再'])],
    fill: fill(['出门带上伞，', null, '淋雨。'], ['以免'], ['以便', '一阵']),
    bubble: P('他一再向我道歉。', 'Tā yízài xiàng wǒ dàoqiàn.', 'He apologized to me repeatedly.', '그는 저에게 거듭 사과했어요.'),
    dialogue: [A('你为什么提前出发？', 'Nǐ wèishénme tíqián chūfā?', 'Why are you leaving early?', '왜 일찍 출발해요?'), B('早点到，以便找个好位置，也以免路上堵车。', 'Zǎodiǎn dào, yǐbiàn zhǎo ge hǎo wèizhi, yě yǐmiǎn lù shang dǔchē.', 'To arrive early so I can find a good seat, and so as not to get stuck in traffic.', '일찍 가서 좋은 자리를 잡고, 길이 막히지 않도록 하려고요.')],
    q: g('Why is B leaving early?', 'B는 왜 일찍 출발하나요?'),
    speaks: [speak(['我们一再提醒他。'], 'Wǒmen yízài tíxǐng tā.', 'We reminded him again and again.', '우리는 그에게 거듭 알려 줬어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('一系列', 'a series of', '일련의'), N('一再', 'repeatedly', '거듭'), N('一阵', 'a burst; a spell', '한바탕'), N('遗址', 'ruins; historic site', '유적'), N('以便', 'so that', '~하도록'), N('以免', 'so as not to', '~하지 않도록')] }] },
];
