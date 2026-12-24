// HSK 6 exam prep, part S: lessons 181–190 (HSK 3.0 Level 6, words 4681–4740 in list order).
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
export const HSK6S: Lesson[] = [
  /* 181 */ { week: 181, title: g('Power, coupon, defect, establish, the public, fuel', '권력, 쿠폰, 결함, 확립하다, 대중, 연료'), chapterTitle: '权力',
    words: [W('权力', 'quánlì', 'power; authority', '권력'), W('券', 'quàn', 'ticket; coupon', '쿠폰, 권'), W('缺陷', 'quēxiàn', 'defect; flaw', '결함'), W('确立', 'quèlì', 'to establish', '확립하다', pos.verb), W('群众', 'qúnzhòng', 'the masses; the public', '대중'), W('燃料', 'ránliào', 'fuel', '연료')],
    listen: [P('我有一张优惠券。', 'Wǒ yǒu yì zhāng yōuhuìquàn.', 'I have a discount coupon.', '할인 쿠폰이 한 장 있어요.'), P('这辆车的燃料快用完了。', 'Zhè liàng chē de ránliào kuài yòng wán le.', 'This car is almost out of fuel.', '이 차는 연료가 거의 다 떨어졌어요.')],
    builds: [build('This product has a defect.', '이 제품에는 결함이 있어요.', ['这个', '产品', '有', '缺陷', '。'], ['权力', '群众'])],
    fill: fill(['公司', null, '了新的目标。'], ['确立'], ['燃料', '券']),
    bubble: P('权力越大，责任越大。', 'Quánlì yuè dà, zérèn yuè dà.', 'The greater the power, the greater the responsibility.', '권력이 클수록 책임도 커요.'),
    dialogue: [A('这次活动群众反应怎么样？', 'Zhè cì huódòng qúnzhòng fǎnyìng zěnmeyàng?', 'How did the public react to the event?', '이번 행사에 대중 반응은 어땠어요?'), B('很好。我们给每个人发了一张券，不过系统还有一些缺陷。', 'Hěn hǎo. Wǒmen gěi měi ge rén fā le yì zhāng quàn, búguò xìtǒng hái yǒu yìxiē quēxiàn.', 'Very good. We gave everyone a coupon, but the system still has some flaws.', '아주 좋았어요. 모든 사람에게 쿠폰을 한 장씩 나눠 줬는데, 시스템에 아직 결함이 좀 있어요.')],
    q: g('What did everyone receive?', '모두 무엇을 받았나요?'),
    speaks: [speak(['这张券还能用吗？'], 'Zhè zhāng quàn hái néng yòng ma?', 'Can this coupon still be used?', '이 쿠폰 아직 쓸 수 있어요?')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('权力', 'power; authority', '권력'), N('券', 'ticket; coupon', '쿠폰, 권'), N('缺陷', 'defect; flaw', '결함'), N('确立', 'to establish', '확립하다'), N('群众', 'the masses; the public', '대중'), N('燃料', 'fuel', '연료')] }] },

  /* 182 */ { week: 182, title: g('Dye, hot spot, popularity, popular, water heater, hotline', '물들이다, 핫스폿, 인기, 인기 있는, 온수기, 핫라인'), chapterTitle: '染',
    words: [W('染', 'rǎn', 'to dye; to catch (an illness)', '물들이다', pos.verb), W('热点', 'rèdiǎn', 'hot spot; hot topic', '핫이슈'), W('热度', 'rèdù', 'heat; popularity', '인기, 열기'), W('热门', 'rèmén', 'popular item; hot topic', '인기 있는 것'), W('热水器', 'rèshuǐqì', 'water heater', '온수기'), W('热线', 'rèxiàn', 'hotline', '핫라인')],
    listen: [P('她把头发染成了红色。', 'Tā bǎ tóufa rǎn chéng le hóngsè.', 'She dyed her hair red.', '그녀는 머리를 빨갛게 염색했어요.'), P('热水器坏了。', 'Rèshuǐqì huài le.', 'The water heater is broken.', '온수기가 고장 났어요.')],
    builds: [build('This is a popular major.', '이건 인기 있는 전공이에요.', ['这是', '一个', '热门', '专业', '。'], ['热线', '染'])],
    fill: fill(['有问题可以打服务', null, '。'], ['热线'], ['热度', '热点']),
    bubble: P('这个话题的热度很高。', 'Zhège huàtí de rèdù hěn gāo.', 'This topic is very hot right now.', '이 주제는 요즘 인기가 높아요.'),
    dialogue: [A('最近网上的热点是什么？', 'Zuìjìn wǎng shang de rèdiǎn shì shénme?', 'What is the hot topic online lately?', '요즘 인터넷 핫이슈가 뭐예요?'), B('是一部新电视剧，热度一直很高。我家热水器坏了，正在打维修热线呢。', 'Shì yí bù xīn diànshìjù, rèdù yìzhí hěn gāo. Wǒ jiā rèshuǐqì huài le, zhèngzài dǎ wéixiū rèxiàn ne.', 'A new TV series; it has stayed very popular. My water heater broke, so I am calling the repair hotline.', '새 드라마인데 인기가 계속 높아요. 우리 집 온수기가 고장 나서 지금 수리 핫라인에 전화하고 있어요.')],
    q: g('Why is B calling the hotline?', 'B는 왜 핫라인에 전화하나요?'),
    speaks: [speak(['我想染头发。'], 'Wǒ xiǎng rǎn tóufa.', 'I want to dye my hair.', '머리를 염색하고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('染', 'to dye; to catch (an illness)', '물들이다'), N('热点', 'hot spot; hot topic', '핫이슈'), N('热度', 'heat; popularity', '인기, 열기'), N('热门', 'popular item; hot topic', '인기 있는 것'), N('热水器', 'water heater', '온수기'), N('热线', 'hotline', '핫라인')] }] },

  /* 183 */ { week: 183, title: g('Hotly discuss, AI, other people, per capita, huge crowds, public figure', '열띠게 논의하다, 인공 지능, 남, 1인당, 인산인해, 인사'), chapterTitle: '热议',
    words: [W('热议', 'rèyì', 'to discuss heatedly', '열띠게 논의하다', pos.verb), W('人工智能', 'réngōng zhìnéng', 'artificial intelligence', '인공 지능'), W('人家', 'rénjia', 'other people; someone else', '남, 다른 사람', pos.pron), W('人均', 'rénjūn', 'per capita', '1인당', pos.verb), W('人山人海', 'rénshān-rénhǎi', 'huge crowds', '인산인해'), W('人士', 'rénshì', 'person; public figure', '인사')],
    listen: [P('人工智能发展得很快。', 'Réngōng zhìnéng fāzhǎn de hěn kuài.', 'Artificial intelligence is developing fast.', '인공 지능이 빠르게 발전하고 있어요.'), P('节日的时候，公园里人山人海。', 'Jiérì de shíhou, gōngyuán lǐ rénshān-rénhǎi.', 'On holidays, the park is packed with people.', '명절에는 공원에 사람이 인산인해예요.')],
    builds: [build('Do not take other people’s things.', '남의 물건을 가져가지 마세요.', ['不要', '拿', '人家', '的', '东西', '。'], ['人士', '热议'])],
    fill: fill(['这个城市的', null, '收入很高。'], ['人均'], ['人士', '人家']),
    bubble: P('很多专业人士参加了会议。', 'Hěn duō zhuānyè rénshì cānjiā le huìyì.', 'Many professionals attended the meeting.', '많은 전문가가 회의에 참석했어요.'),
    dialogue: [A('网上大家在热议什么？', 'Wǎng shang dàjiā zài rèyì shénme?', 'What is everyone discussing online?', '인터넷에서 다들 뭘 열띠게 이야기해요?'), B('在热议人工智能会不会取代人的工作。很多业内人士都发表了看法。', 'Zài rèyì réngōng zhìnéng huì bu huì qǔdài rén de gōngzuò. Hěn duō yènèi rénshì dōu fābiǎo le kànfǎ.', 'Whether AI will replace people’s jobs. Many people in the industry have shared their views.', '인공 지능이 사람의 일자리를 대체할지에 대해서요. 업계 인사들도 많이 의견을 냈어요.')],
    q: g('What is being discussed online?', '인터넷에서 무엇이 논의되고 있나요?'),
    speaks: [speak(['今天人山人海。'], 'Jīntiān rénshān-rénhǎi.', 'It is packed with people today.', '오늘 사람이 정말 많아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('热议', 'to discuss heatedly', '열띠게 논의하다'), N('人工智能', 'artificial intelligence', '인공 지능'), N('人家', 'other people; someone else', '남, 다른 사람'), N('人均', 'per capita', '1인당'), N('人山人海', 'huge crowds', '인산인해'), N('人士', 'person; public figure', '인사')] }] },

  /* 184 */ { week: 184, title: g('Personnel, man-made, sidewalk, endure, admit a mistake, determine', '인사, 인위적인, 인도, 참다, 잘못을 인정하다, 단정하다'), chapterTitle: '人事',
    words: [W('人事', 'rénshì', 'personnel', '인사'), W('人为', 'rénwéi', 'man-made; artificial', '인위적인', pos.adj), W('人行道', 'rénxíngdào', 'sidewalk', '인도'), W('忍受', 'rěnshòu', 'to bear; to endure', '참다', pos.verb), W('认错', 'rèncuò', 'to admit a mistake', '잘못을 인정하다', pos.verb), W('认定', 'rèndìng', 'to firmly believe; to determine', '단정하다', pos.verb)],
    listen: [P('请走人行道。', 'Qǐng zǒu rénxíngdào.', 'Please walk on the sidewalk.', '인도로 걸으세요.'), P('这次事故是人为的。', 'Zhè cì shìgù shì rénwéi de.', 'This accident was man-made.', '이번 사고는 인재예요.')],
    builds: [build('He admitted his mistake to his mother.', '그는 엄마에게 잘못을 인정했어요.', ['他', '向', '妈妈', '认错', '了', '。'], ['人事', '忍受'])],
    fill: fill(['我实在不能', null, '这么大的噪音。'], ['忍受'], ['认定', '人为']),
    bubble: P('他认定自己是对的。', 'Tā rèndìng zìjǐ shì duì de.', 'He is convinced he is right.', '그는 자기가 옳다고 단정해요.'),
    dialogue: [A('新同事的手续办好了吗？', 'Xīn tóngshì de shǒuxù bàn hǎo le ma?', 'Is the new colleague’s paperwork done?', '새 동료 서류 처리는 끝났어요?'), B('人事部还在办。他上班第一天就走错了路，还很快认错了，大家都觉得他很真诚。', 'Rénshìbù hái zài bàn. Tā shàngbān dì yī tiān jiù zǒu cuò le lù, hái hěn kuài rèncuò le, dàjiā dōu juéde tā hěn zhēnchéng.', 'HR is still on it. On his first day he took a wrong turn, but he quickly admitted it, and everyone thinks he is sincere.', '인사부에서 아직 처리 중이에요. 출근 첫날 길을 잘못 들었는데 바로 잘못을 인정해서, 다들 진실하다고 생각해요.')],
    q: g('Which department is handling the paperwork?', '어느 부서가 서류를 처리하고 있나요?'),
    speaks: [speak(['我向你认错。'], 'Wǒ xiàng nǐ rèncuò.', 'I admit I was wrong.', '제가 잘못했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('人事', 'personnel', '인사'), N('人为', 'man-made; artificial', '인위적인'), N('人行道', 'sidewalk', '인도'), N('忍受', 'to bear; to endure', '참다'), N('认错', 'to admit a mistake', '잘못을 인정하다'), N('认定', 'to firmly believe; to determine', '단정하다')] }] },

  /* 185 */ { week: 185, title: g('Approve, identify with, cognition, still, someday, the other day', '인정하다, 공감하다, 인지, 여전히, 훗날, 며칠 전'), chapterTitle: '认可',
    words: [W('认可', 'rènkě', 'to approve; to recognize', '인정하다', pos.verb), W('认同', 'rèntóng', 'to agree with; to identify with', '공감하다', pos.verb), W('认知', 'rènzhī', 'cognition; to perceive', '인지', pos.verb), W('仍旧', 'réngjiù', 'still; as before', '여전히', pos.adv), W('日后', 'rìhòu', 'someday; in the future', '훗날'), W('日前', 'rìqián', 'the other day', '며칠 전')],
    listen: [P('他的能力得到了大家的认可。', 'Tā de nénglì dédào le dàjiā de rènkě.', 'His ability has been recognized by everyone.', '그의 능력은 모두에게 인정받았어요.'), P('雨停了，路上仍旧很湿。', 'Yǔ tíng le, lù shang réngjiù hěn shī.', 'The rain stopped, but the road is still wet.', '비는 그쳤지만 길은 여전히 젖어 있어요.')],
    builds: [build('I agree with your view.', '저는 당신 관점에 공감해요.', ['我', '认同', '你的', '观点', '。'], ['认知', '日前'])],
    fill: fill(['这件事', null, '再说吧。'], ['日后'], ['日前', '仍旧']),
    bubble: P('日前，学校举行了运动会。', 'Rìqián, xuéxiào jǔxíng le yùndònghuì.', 'A few days ago, the school held a sports day.', '며칠 전 학교에서 운동회를 열었어요.'),
    dialogue: [A('你的方案通过了吗？', 'Nǐ de fāng’àn tōngguò le ma?', 'Did your proposal pass?', '당신 기획안 통과됐어요?'), B('经理认可了，但有的同事仍旧不太认同。我打算日后再改改。', 'Jīnglǐ rènkě le, dàn yǒu de tóngshì réngjiù bú tài rèntóng. Wǒ dǎsuàn rìhòu zài gǎigai.', 'The manager approved it, but some colleagues still do not quite agree. I plan to revise it later.', '부장님은 인정했는데, 몇몇 동료는 여전히 별로 공감하지 않아요. 나중에 다시 고쳐 볼 생각이에요.')],
    q: g('Who approved B’s proposal?', '누가 B의 기획안을 인정했나요?'),
    speaks: [speak(['我很认同这句话。'], 'Wǒ hěn rèntóng zhè jù huà.', 'I really agree with this saying.', '이 말에 정말 공감해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('认可', 'to approve; to recognize', '인정하다'), N('认同', 'to agree with; to identify with', '공감하다'), N('认知', 'cognition; to perceive', '인지'), N('仍旧', 'still; as before', '여전히'), N('日后', 'someday; in the future', '훗날'), N('日前', 'the other day', '며칠 전')] }] },

  /* 186 */ { week: 186, title: g('Day and night, more and more, blend, melt, capacity, integrate', '밤낮, 날로, 융합하다, 녹다, 용량, 녹아들다'), chapterTitle: '日夜',
    words: [W('日夜', 'rìyè', 'day and night', '밤낮'), W('日益', 'rìyì', 'more and more', '날로', pos.adv), W('融合', 'rónghé', 'to merge; to blend', '융합하다', pos.verb), W('融化', 'rónghuà', 'to melt', '녹다', pos.verb), W('容量', 'róngliàng', 'capacity', '용량'), W('融入', 'róngrù', 'to blend into; to integrate', '녹아들다', pos.verb)],
    listen: [P('雪开始融化了。', 'Xuě kāishǐ rónghuà le.', 'The snow has started to melt.', '눈이 녹기 시작했어요.'), P('他日夜都在工作。', 'Tā rìyè dōu zài gōngzuò.', 'He works day and night.', '그는 밤낮으로 일해요.')],
    builds: [build('This phone has a large storage capacity.', '이 휴대폰은 저장 용량이 커요.', ['这部', '手机', '的', '容量', '很大', '。'], ['融合', '日夜'])],
    fill: fill(['他很快', null, '了新的环境。'], ['融入'], ['融化', '日益']),
    bubble: P('这道菜融合了中西方的特点。', 'Zhè dào cài rónghé le Zhōng-Xīfāng de tèdiǎn.', 'This dish blends Chinese and Western features.', '이 요리는 동서양의 특징을 융합했어요.'),
    dialogue: [A('你在新城市生活得怎么样？', 'Nǐ zài xīn chéngshì shēnghuó de zěnmeyàng?', 'How is life in the new city?', '새 도시에서 지내는 건 어때요?'), B('越来越好。我日益融入当地的生活，朋友也多了。', 'Yuè lái yuè hǎo. Wǒ rìyì róngrù dāngdì de shēnghuó, péngyou yě duō le.', 'Better and better. I am fitting into local life more each day, and I have more friends.', '점점 좋아져요. 날로 현지 생활에 녹아들고 있고 친구도 늘었어요.')],
    q: g('How is B’s life in the new city?', 'B의 새 도시 생활은 어떤가요?'),
    speaks: [speak(['冰淇淋融化了。'], 'Bīngqílín rónghuà le.', 'The ice cream melted.', '아이스크림이 녹았어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('日夜', 'day and night', '밤낮'), N('日益', 'more and more', '날로'), N('融合', 'to merge; to blend', '융합하다'), N('融化', 'to melt', '녹다'), N('容量', 'capacity', '용량'), N('融入', 'to blend into; to integrate', '녹아들다')] }] },

  /* 187 */ { week: 187, title: g('Honor, soft, enter a country, the basics, be selected, weakness', '영예, 부드러운, 입국하다, 입문, 선발되다, 약점'), chapterTitle: '荣誉',
    words: [W('荣誉', 'róngyù', 'honor; glory', '영예'), W('柔软', 'róuruǎn', 'soft', '부드러운', pos.adj), W('入境', 'rùjìng', 'to enter a country', '입국하다', pos.verb), W('入门', 'rùmén', 'to learn the basics; introduction', '입문하다', pos.verb), W('入选', 'rùxuǎn', 'to be selected', '선발되다', pos.verb), W('弱点', 'ruòdiǎn', 'weakness', '약점')],
    listen: [P('这条毛巾很柔软。', 'Zhè tiáo máojīn hěn róuruǎn.', 'This towel is very soft.', '이 수건은 아주 부드러워요.'), P('入境的时候要检查护照。', 'Rùjìng de shíhou yào jiǎnchá hùzhào.', 'Passports are checked when you enter the country.', '입국할 때 여권을 검사해요.')],
    builds: [build('He was selected for the national team.', '그는 국가대표팀에 선발됐어요.', ['他', '入选', '了', '国家队', '。'], ['弱点', '柔软'])],
    fill: fill(['这本书很适合', null, '。'], ['入门'], ['入境', '荣誉']),
    bubble: P('每个人都有弱点。', 'Měi ge rén dōu yǒu ruòdiǎn.', 'Everyone has weaknesses.', '누구나 약점이 있어요.'),
    dialogue: [A('你得了什么奖？', 'Nǐ dé le shénme jiǎng?', 'What award did you win?', '무슨 상을 받았어요?'), B('我的作品入选了展览，这是很大的荣誉。我的弱点是画画太慢。', 'Wǒ de zuòpǐn rùxuǎn le zhǎnlǎn, zhè shì hěn dà de róngyù. Wǒ de ruòdiǎn shì huà huà tài màn.', 'My work was selected for the exhibition; that is a great honor. My weakness is that I paint too slowly.', '제 작품이 전시회에 선정됐어요. 큰 영예예요. 제 약점은 그림을 너무 느리게 그리는 거예요.')],
    q: g('What is B’s weakness?', 'B의 약점은 무엇인가요?'),
    speaks: [speak(['这是我的荣誉。'], 'Zhè shì wǒ de róngyù.', 'It is my honor.', '영광이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('荣誉', 'honor; glory', '영예'), N('柔软', 'soft', '부드러운'), N('入境', 'to enter a country', '입국하다'), N('入门', 'to learn the basics; introduction', '입문하다'), N('入选', 'to be selected', '선발되다'), N('弱点', 'weakness', '약점')] }] },

  /* 188 */ { week: 188, title: g('Sprinkle, stuff, sports event, come loose, prose, disperse', '뿌리다, 쑤셔 넣다, 경기, 흩어지다, 산문, 해산하다'), chapterTitle: '撒',
    words: [W('撒', 'sǎ', 'to scatter; to sprinkle', '뿌리다', pos.verb), W('塞', 'sāi', 'to stuff; plug', '쑤셔 넣다', pos.verb), W('赛事', 'sàishì', 'sports event; competition', '경기'), W('散', 'sǎn', 'to come loose; to fall apart', '풀어지다', pos.verb), W('散文', 'sǎnwén', 'prose; essay', '산문'), W('散', 'sàn', 'to disperse; to break up', '흩어지다', pos.verb)],
    listen: [P('在汤里撒点盐。', 'Zài tāng lǐ sǎ diǎn yán.', 'Sprinkle a little salt into the soup.', '국에 소금을 조금 뿌려요.'), P('会议散了以后，我们去吃饭。', 'Huìyì sàn le yǐhòu, wǒmen qù chī fàn.', 'After the meeting breaks up, we will go eat.', '회의가 끝나면 우리 밥 먹으러 가요.')],
    builds: [build('He stuffed the clothes into the suitcase.', '그는 옷을 여행 가방에 쑤셔 넣었어요.', ['他', '把', '衣服', '塞', '进', '箱子', '。'], ['散文', '撒'])],
    fill: fill(['这本书收录了很多优美的', null, '。'], ['散文'], ['赛事', '塞']),
    bubble: P('鞋带散了。', 'Xiédài sǎn le.', 'Your shoelace came undone.', '신발 끈이 풀렸어요.'),
    dialogue: [A('周末有什么体育赛事吗？', 'Zhōumò yǒu shénme tǐyù sàishì ma?', 'Are there any sports events this weekend?', '주말에 무슨 스포츠 경기 있어요?'), B('有一场足球比赛。比赛散场以后人很多，路上可能会塞车。', 'Yǒu yì chǎng zúqiú bǐsài. Bǐsài sànchǎng yǐhòu rén hěn duō, lù shang kěnéng huì sāichē.', 'There is a football match. After it ends there will be a lot of people, and the roads may be jammed.', '축구 경기가 하나 있어요. 경기가 끝나면 사람이 많아서 길이 막힐 수 있어요.')],
    q: g('What might happen after the match?', '경기가 끝난 후 무슨 일이 생길 수 있나요?'),
    speaks: [speak(['我喜欢读散文。'], 'Wǒ xǐhuan dú sǎnwén.', 'I like reading essays.', '저는 산문 읽는 걸 좋아해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('撒', 'to scatter; to sprinkle', '뿌리다'), N('塞', 'to stuff; plug', '쑤셔 넣다'), N('赛事', 'sports event; competition', '경기'), N('散', 'to come loose; to fall apart', '풀어지다'), N('散文', 'prose; essay', '산문'), N('散', 'to disperse; to break up', '흩어지다')] }] },

  /* 189 */ { week: 189, title: g('Give off, throat, lose, scan, kill, brake', '내뿜다, 목, 잃다, 스캔하다, 죽이다, 브레이크'), chapterTitle: '散发',
    words: [W('散发', 'sànfā', 'to give off; to distribute', '내뿜다, 나눠 주다', pos.verb), W('嗓子', 'sǎngzi', 'throat; voice', '목'), W('丧失', 'sàngshī', 'to lose; to forfeit', '잃다', pos.verb), W('扫描', 'sǎomiáo', 'to scan', '스캔하다', pos.verb), W('杀', 'shā', 'to kill', '죽이다', pos.verb), W('刹车', 'shāchē', 'to brake; brake', '브레이크를 밟다', pos.verb)],
    listen: [P('花儿散发着香味。', 'Huār sànfā zhe xiāngwèi.', 'The flowers give off a sweet smell.', '꽃이 향기를 풍겨요.'), P('我嗓子疼。', 'Wǒ sǎngzi téng.', 'My throat hurts.', '목이 아파요.')],
    builds: [build('Please scan this QR code.', '이 QR 코드를 스캔해 주세요.', ['请', '扫描', '这个', '二维码', '。'], ['刹车', '丧失'])],
    fill: fill(['司机突然', null, '，车停住了。'], ['刹车'], ['散发', '杀']),
    bubble: P('电脑要定期杀毒。', 'Diànnǎo yào dìngqī shādú.', 'A computer needs regular virus scans.', '컴퓨터는 정기적으로 바이러스를 검사해야 해요.'),
    dialogue: [A('你的声音怎么了？', 'Nǐ de shēngyīn zěnme le?', 'What happened to your voice?', '목소리가 왜 그래요?'), B('昨天唱了一晚上歌，嗓子哑了。但我没有丧失信心，下周还要比赛。', 'Zuótiān chàng le yì wǎnshang gē, sǎngzi yǎ le. Dàn wǒ méiyǒu sàngshī xìnxīn, xià zhōu hái yào bǐsài.', 'I sang all night yesterday and lost my voice. But I have not lost confidence; I still have a contest next week.', '어제 밤새 노래를 불러서 목이 쉬었어요. 그래도 자신감은 잃지 않았어요. 다음 주에 또 대회가 있어요.')],
    q: g('Why did B lose their voice?', 'B는 왜 목이 쉬었나요?'),
    speaks: [speak(['我嗓子不舒服。'], 'Wǒ sǎngzi bù shūfu.', 'My throat does not feel well.', '목이 불편해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('散发', 'to give off; to distribute', '내뿜다, 나눠 주다'), N('嗓子', 'throat; voice', '목'), N('丧失', 'to lose; to forfeit', '잃다'), N('扫描', 'to scan', '스캔하다'), N('杀', 'to kill', '죽이다'), N('刹车', 'to brake; brake', '브레이크를 밟다')] }] },

  /* 190 */ { week: 190, title: g('Shark, screen, mountaintop, peak, hillside, flash', '상어, 선별하다, 산꼭대기, 산봉우리, 산비탈, 번쩍이다'), chapterTitle: '鲨鱼',
    words: [W('鲨鱼', 'shāyú', 'shark', '상어'), W('筛选', 'shāixuǎn', 'to screen; to filter', '선별하다', pos.verb), W('山顶', 'shāndǐng', 'mountaintop', '산꼭대기'), W('山峰', 'shānfēng', 'mountain peak', '산봉우리'), W('山坡', 'shānpō', 'hillside', '산비탈'), W('闪', 'shǎn', 'to flash; to dodge', '번쩍이다', pos.verb)],
    listen: [P('海里有鲨鱼。', 'Hǎi lǐ yǒu shāyú.', 'There are sharks in the sea.', '바다에 상어가 있어요.'), P('我们爬到了山顶。', 'Wǒmen pá dào le shāndǐng.', 'We climbed to the top of the mountain.', '우리는 산꼭대기까지 올라갔어요.')],
    builds: [build('We need to screen the applicants.', '지원자를 선별해야 해요.', ['我们', '需要', '筛选', '申请人', '。'], ['鲨鱼', '山坡'])],
    fill: fill(['远处的', null, '被白雪覆盖。'], ['山峰'], ['山坡', '闪']),
    bubble: P('天空闪了一下，要下雨了。', 'Tiānkōng shǎn le yíxià, yào xià yǔ le.', 'The sky flashed; it is going to rain.', '하늘이 번쩍했어요. 비가 오려나 봐요.'),
    dialogue: [A('从山顶能看到什么？', 'Cóng shāndǐng néng kàndào shénme?', 'What can you see from the top?', '산꼭대기에서 뭐가 보여요?'), B('能看到远处的山峰，山坡上开满了花，风景非常美。', 'Néng kàndào yuǎnchù de shānfēng, shānpō shang kāi mǎn le huā, fēngjǐng fēicháng měi.', 'You can see distant peaks, and the hillside is covered in flowers. The view is beautiful.', '멀리 산봉우리가 보이고, 산비탈에 꽃이 가득 피어 있어요. 경치가 정말 아름다워요.')],
    q: g('What covers the hillside?', '산비탈에는 무엇이 가득한가요?'),
    speaks: [speak(['山顶的风很大。'], 'Shāndǐng de fēng hěn dà.', 'It is very windy at the top.', '산꼭대기는 바람이 세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('鲨鱼', 'shark', '상어'), N('筛选', 'to screen; to filter', '선별하다'), N('山顶', 'mountaintop', '산꼭대기'), N('山峰', 'mountain peak', '산봉우리'), N('山坡', 'hillside', '산비탈'), N('闪', 'to flash; to dodge', '번쩍이다')] }] },
];
