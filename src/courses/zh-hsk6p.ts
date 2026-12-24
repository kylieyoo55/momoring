// HSK 6 exam prep, part P: lessons 151–160 (HSK 3.0 Level 6, words 4501–4560 in list order).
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

export const HSK6P: Lesson[] = [
  /* 151 */ { week: 151, title: g('Fascinating, dense, density, bee, crowded, cotton', '매력적인, 빽빽한, 밀도, 벌, 밀집한, 면'), chapterTitle: '迷人',
    words: [W('迷人', 'mírén', 'fascinating', '매력적인', pos.adj), W('密', 'mì', 'dense; close', '빽빽한, 가까운', pos.adj), W('密度', 'mìdù', 'density', '밀도'), W('蜜蜂', 'mìfēng', 'bee', '벌'), W('密集', 'mìjí', 'crowded; concentrated', '밀집한', pos.adj), W('棉', 'mián', 'cotton', '면, 솜')],
    listen: [P('这里的风景很迷人。', 'Zhèlǐ de fēngjǐng hěn mírén.', 'The scenery here is fascinating.', '이곳 풍경은 매우 매력적이에요.'), P('蜜蜂在花丛中飞。', 'Mìfēng zài huācóng zhōng fēi.', 'Bees fly among the flowers.', '벌이 꽃밭 사이를 날아다녀요.')],
    builds: [build('This cotton shirt is very comfortable.', '이 면 셔츠는 아주 편해요.', ['这件', '棉', '衬衫', '很', '舒服', '。'], ['蜜蜂', '密度'])],
    fill: fill(['人群很', null, '，大家都挤在一起。'], ['密集'], ['迷人', '蜜蜂']),
    bubble: P('这座城市很迷人。', 'Zhè zuò chéngshì hěn mírén.', 'This city is charming.', '이 도시는 정말 매력적이에요.'),
    dialogue: [A('你去过那个小镇吗？', 'Nǐ qùguo nàge xiǎozhèn ma?', 'Have you been to that small town?', '그 작은 마을에 가 본 적 있어요?'), B('去过，那里很迷人。路边有很多蜜蜂，房子也很密集。', 'Qùguo, nàlǐ hěn mírén. Lùbiān yǒu hěn duō mìfēng, fángzi yě hěn mìjí.', 'I have. It is fascinating there. Bees are everywhere by the road, and the houses are packed together.', '가 봤어요. 아주 매력적이에요. 길가에 벌이 많고, 집들도 빽빽하게 모여 있어요.')],
    q: g('What does B say about the houses?', 'B는 집들에 대해 뭐라고 하나요?'),
    speaks: [speak(['这件棉衬衫很便宜。'], 'Zhè jiàn mián chènshān hěn piányi.', 'This cotton shirt is very cheap.', '이 면 셔츠는 아주 저렴해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('迷人', 'fascinating', '매력적인'), N('密', 'dense; close', '빽빽한, 가까운'), N('密度', 'density', '밀도'), N('蜜蜂', 'bee', '벌'), N('密集', 'crowded; concentrated', '밀집한'), N('棉', 'cotton', '면, 솜')] }] },

  /* 152 */ { week: 152, title: g('Exempt, reluctant, tax-free, immune, face, flour', '면제하다, 억지로, 면세의, 면역이 있다, 얼굴, 밀가루'), chapterTitle: '免',
    words: [W('免', 'miǎn', 'to exempt; to avoid', '면제하다', pos.verb), W('勉强', 'miǎnqiǎng', 'reluctant; barely enough', '억지로, 간신히', pos.adj), W('免税', 'miǎnshuì', 'to be tax-free', '면세하다', pos.verb), W('免疫', 'miǎnyì', 'to be immune', '면역이 있다', pos.verb), W('面部', 'miànbù', 'face', '얼굴'), W('面粉', 'miànfěn', 'flour', '밀가루')],
    listen: [P('这种商品免税。', 'Zhè zhǒng shāngpǐn miǎnshuì.', 'This product is tax-free.', '이 상품은 면세예요.'), P('他勉强同意了。', 'Tā miǎnqiǎng tóngyì le.', 'He reluctantly agreed.', '그는 억지로 동의했어요.')],
    builds: [build('He reluctantly eats this.', '그는 이것을 억지로 먹어요.', ['他', '勉强', '吃', '这个', '。'], ['面粉', '免疫'])],
    fill: fill(['打完疫苗后，身体会产生', null, '。'], ['免疫'], ['面部', '面粉']),
    bubble: P('我用面粉做了面包。', 'Wǒ yòng miànfěn zuò le miànbāo.', 'I made bread with flour.', '밀가루로 빵을 만들었어요.'),
    dialogue: [A('你的面部看起来很累，怎么了？', 'Nǐ de miànbù kànqǐlái hěn lèi, zěnme le?', 'Your face looks tired. What happened?', '얼굴이 피곤해 보여요. 무슨 일이에요?'), B('没事，我只是勉强起床了。这件商品免税，买得很开心。', 'Méi shì, wǒ zhǐshì miǎnqiǎng qǐchuáng le. Zhè jiàn shāngpǐn miǎnshuì, mǎi de hěn kāixīn.', 'Nothing, I just got up reluctantly. This item is tax-free, so I bought it happily.', '괜찮아요. 억지로 일어났을 뿐이에요. 이 상품은 면세라서 기분 좋게 샀어요.')],
    q: g('Why did B buy the item?', 'B는 왜 그 물건을 샀나요?'),
    speaks: [speak(['这个商品免税吗？'], 'Zhège shāngpǐn miǎnshuì ma?', 'Is this product tax-free?', '이 상품은 면세인가요?')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('免', 'to exempt; to avoid', '면제하다'), N('勉强', 'reluctant; barely enough', '억지로, 간신히'), N('免税', 'to be tax-free', '면세하다'), N('免疫', 'to be immune', '면역이 있다'), N('面部', 'face', '얼굴'), N('面粉', 'flour', '밀가루')] }] },

  /* 153 */ { week: 153, title: g('Face, describe, depict, clever, put out, folk song', '체면, 묘사하다, 그리다, 기발한, 끄다, 민요'), chapterTitle: '面子',
    words: [W('面子', 'miànzi', 'face; prestige', '체면'), W('描绘', 'miáohuì', 'to describe; to portray', '묘사하다', pos.verb), W('描写', 'miáoxiě', 'to depict', '그려 내다', pos.verb), W('妙', 'miào', 'clever; wonderful', '기발한', pos.adj), W('灭', 'miè', 'to put out', '끄다', pos.verb), W('民歌', 'míngē', 'folk song', '민요')],
    listen: [P('他很在乎面子。', 'Tā hěn zàihu miànzi.', 'He cares a lot about face.', '그는 체면을 많이 신경 써요.'), P('这首民歌很好听。', 'Zhè shǒu míngē hěn hǎotīng.', 'This folk song sounds lovely.', '이 민요는 정말 듣기 좋아요.')],
    builds: [build('This folk song is very beautiful.', '이 민요는 정말 아름다워요.', ['这首', '民歌', '很', '美', '。'], ['妙', '灭'])],
    fill: fill(['他很会', null, '风景。'], ['描绘'], ['描写', '灭']),
    bubble: P('这个想法很妙。', 'Zhège xiǎngfǎ hěn miào.', 'This idea is clever.', '이 아이디어는 참 기발해요.'),
    dialogue: [A('你看过那部小说吗？', 'Nǐ kànguo nà bù xiǎoshuō ma?', 'Have you read that novel?', '그 소설 읽어 봤어요?'), B('看过，作者把人物描写得很生动。书里还有一首民歌，描绘了故乡的样子，写得很妙。', 'Kànguo, zuòzhě bǎ rénwù miáoxiě de hěn shēngdòng. Shū lǐ hái yǒu yì shǒu míngē, miáohuì le gùxiāng de yàngzi, xiě de hěn miào.', 'I have. The author describes the characters vividly. There is also a folk song that paints a picture of the hometown, cleverly written.', '네, 읽었어요. 작가가 인물을 아주 생동감 있게 묘사했어요. 고향 모습을 그린 민요도 나와요. 표현이 기발해요.')],
    q: g('What does B say the author did well?', 'B는 작가가 무엇을 잘했다고 하나요?'),
    speaks: [speak(['请把火灭了。'], 'Qǐng bǎ huǒ miè le.', 'Please put out the fire.', '불을 꺼 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('面子', 'face; prestige', '체면'), N('描绘', 'to describe; to portray', '묘사하다'), N('描写', 'to depict', '그려 내다'), N('妙', 'clever; wonderful', '기발한'), N('灭', 'to put out', '끄다'), N('民歌', 'folk song', '민요')] }] },

  /* 154 */ { week: 154, title: g('Folk, folk custom, homestay, the public, democracy, quota', '민간의, 민속, 민박, 민중, 민주, 정원'), chapterTitle: '民间',
    words: [W('民间', 'mínjiān', 'folk; among the people', '민간의', pos.adj), W('民俗', 'mínsú', 'folk custom', '민속'), W('民宿', 'mínsù', 'homestay', '민박'), W('民众', 'mínzhòng', 'the public', '민중'), W('民主', 'mínzhǔ', 'democracy', '민주', pos.adj), W('名额', 'míng’é', 'quota', '정원, 인원 수')],
    listen: [P('这是民间的传统手艺。', 'Zhè shì mínjiān de chuántǒng shǒuyì.', 'This is a traditional folk craft.', '이것은 민간의 전통 공예예요.'), P('我们住在一家民宿里。', 'Wǒmen zhù zài yì jiā mínsù lǐ.', 'We stayed at a homestay.', '우리는 민박집에서 묵었어요.')],
    builds: [build('The homestay has few spots.', '이 민박집은 자리가 적어요.', ['这家', '民宿', '的', '名额', '很少', '。'], ['民众', '民主'])],
    fill: fill(['这个', null, '很有特色。'], ['民俗'], ['民众', '民主']),
    bubble: P('民众的声音很重要。', 'Mínzhòng de shēngyīn hěn zhòngyào.', 'The voice of the people is important.', '민중의 목소리는 중요해요.'),
    dialogue: [A('这次报名名额还有吗？', 'Zhè cì bàomíng míng’é hái yǒu ma?', 'Are there still places for this sign-up?', '이번에 신청할 자리가 아직 있나요?'), B('名额不多了。我想去民宿体验民俗活动，民间的节目也很有意思。大家都支持民主讨论。', 'Míng’é bù duō le. Wǒ xiǎng qù mínsù tǐyàn mínsú huódòng, mínjiān de jiémù yě hěn yǒu yìsi. Dàjiā dōu zhīchí mínzhǔ tǎolùn.', 'Not many places are left. I want to stay at a homestay and join folk customs; the folk programs are also interesting. Everyone supports democratic discussion.', '자리가 많지 않아요. 민박에서 민속 활동을 체험하고 싶어요. 민간 프로그램도 재미있어요. 다들 민주적인 토론을 지지해요.')],
    q: g('Where does B want to stay?', 'B는 어디에서 묵고 싶어 하나요?'),
    speaks: [speak(['民众都很热情。'], 'Mínzhòng dōu hěn rèqíng.', 'The people are all very warm.', '사람들이 모두 친절해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('民间', 'folk; among the people', '민간의'), N('民俗', 'folk custom', '민속'), N('民宿', 'homestay', '민박'), N('民众', 'the public', '민중'), N('民主', 'democracy', '민주'), N('名额', 'quota', '정원, 인원 수')] }] },

  /* 155 */ { week: 155, title: g('Bright, obviously, reputation, scenic spot, order, name', '밝은, 분명히, 명성, 명승지, 명령, 이름 짓다'), chapterTitle: '明亮',
    words: [W('明亮', 'míngliàng', 'bright', '밝은', pos.adj), W('明明', 'míngmíng', 'obviously', '분명히', pos.adv), W('名气', 'míngqi', 'reputation; fame', '명성'), W('名胜', 'míngshèng', 'scenic spot', '명승지'), W('命令', 'mìnglìng', 'to order; order', '명령하다', pos.verb), W('命名', 'mìngmíng', 'to name', '이름 짓다', pos.verb)],
    listen: [P('房间很明亮。', 'Fángjiān hěn míngliàng.', 'The room is bright.', '방이 아주 밝아요.'), P('这里是有名的名胜。', 'Zhèlǐ shì yǒumíng de míngshèng.', 'This is a famous scenic spot.', '이곳은 유명한 명승지예요.')],
    builds: [build('The room is bright and clean.', '방이 밝고 깨끗해요.', ['房间', '很', '明亮', '干净', '。'], ['名气', '命令'])],
    fill: fill(['他的', null, '很大，很多人都认识他。'], ['名气'], ['命名', '命令']),
    bubble: P('他明明知道答案，却不说。', 'Tā míngmíng zhīdào dá’àn, què bù shuō.', 'He obviously knows the answer but won’t say it.', '그는 분명 답을 알면서도 말하지 않아요.'),
    dialogue: [A('你知道这里的名胜在哪儿吗？', 'Nǐ zhīdao zhèlǐ de míngshèng zài nǎr ma?', 'Do you know where the scenic spots here are?', '여기 명승지가 어디 있는지 알아요?'), B('明明就在前面，房间很明亮的那栋楼旁边。那里的名气很大，老板还给景点命名了。', 'Míngmíng jiù zài qiánmiàn, fángjiān hěn míngliàng de nà dòng lóu pángbiān. Nàlǐ de míngqi hěn dà, lǎobǎn hái gěi jǐngdiǎn mìngmíng le.', 'It is obviously right ahead, next to the building with the bright rooms. It is very famous, and the owner even named the spot.', '분명 바로 앞이에요. 방이 밝은 건물 옆이에요. 아주 유명해서 주인이 명소에 이름도 붙였어요.')],
    q: g('Where is the scenic spot?', '명승지는 어디에 있나요?'),
    speaks: [speak(['请不要给我下命令。'], 'Qǐng bú yào gěi wǒ xià mìnglìng.', 'Please do not order me around.', '저에게 명령하지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('明亮', 'bright', '밝은'), N('明明', 'obviously', '분명히'), N('名气', 'reputation; fame', '명성'), N('名胜', 'scenic spot', '명승지'), N('命令', 'to order; order', '명령하다'), N('命名', 'to name', '이름 짓다')] }] },

  /* 156 */ { week: 156, title: g('Imitate, simulate, model, motorcycle, model, quietly', '모방하다, 모의하다, 모델, 오토바이, 모형, 조용히'), chapterTitle: '模仿',
    words: [W('模仿', 'mófǎng', 'to imitate', '모방하다', pos.verb), W('模拟', 'mónǐ', 'to simulate', '모의하다', pos.verb), W('模特儿', 'mótèr', 'fashion model', '모델'), W('摩托车', 'mótuōchē', 'motorcycle', '오토바이'), W('模型', 'móxíng', 'model; mold', '모형'), W('默默', 'mòmò', 'in silence', '조용히', pos.adv)],
    listen: [P('孩子喜欢模仿大人。', 'Háizi xǐhuan mófǎng dàrén.', 'Children like to imitate adults.', '아이들은 어른을 따라 하는 걸 좋아해요.'), P('他骑摩托车去上班。', 'Tā qí mótuōchē qù shàngbān.', 'He rides a motorcycle to work.', '그는 오토바이를 타고 출근해요.')],
    builds: [build('He rides a motorcycle to work.', '그는 오토바이를 타고 출근해요.', ['他', '骑', '摩托车', '去', '上班', '。'], ['模型', '模拟'])],
    fill: fill(['这个', null, '做得很逼真。'], ['模型'], ['模仿', '默默']),
    bubble: P('她默默地工作。', 'Tā mòmò de gōngzuò.', 'She works quietly.', '그녀는 묵묵히 일해요.'),
    dialogue: [A('你的模特儿照片是在哪里拍的？', 'Nǐ de mótèr zhàopiàn shì zài nǎlǐ pāi de?', 'Where were your model photos taken?', '모델 사진은 어디서 찍었어요?'), B('是在模拟的摄影棚拍的。我模仿了别人的姿势，骑摩托车的那张也很好。她默默地帮我整理。', 'Shì zài mónǐ de shèyǐngpéng pāi de. Wǒ mófǎng le biérén de zīshì, qí mótuōchē de nà zhāng yě hěn hǎo. Tā mòmò de bāng wǒ zhěnglǐ.', 'They were taken in a simulated studio. I copied someone else’s pose, and the one on the motorcycle also turned out well. She quietly helped me get ready.', '가상으로 만든 스튜디오에서 찍었어요. 다른 사람 포즈를 따라 했는데, 오토바이 사진도 잘 나왔어요. 그녀는 말없이 준비를 도와줬어요.')],
    q: g('What did B copy?', 'B는 무엇을 따라 했나요?'),
    speaks: [speak(['这个模型很漂亮。'], 'Zhège móxíng hěn piàoliang.', 'This model is very pretty.', '이 모형은 참 예뻐요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('模仿', 'to imitate', '모방하다'), N('模拟', 'to simulate', '모의하다'), N('模特儿', 'fashion model', '모델'), N('摩托车', 'motorcycle', '오토바이'), N('模型', 'model; mold', '모형'), N('默默', 'in silence', '조용히')] }] },

  /* 157 */ { week: 157, title: g('Appearance, mother, native language, timber, catalog, powdered milk', '모습, 어미, 모국어, 목재, 목록, 분유'), chapterTitle: '模样',
    words: [W('模样', 'múyàng', 'appearance; look', '모습'), W('母', 'mǔ', 'female; mother', '암컷의, 어머니', pos.adj), W('母语', 'mǔyǔ', 'native language', '모국어'), W('木材', 'mùcái', 'timber', '목재'), W('目录', 'mùlù', 'catalog; table of contents', '목차'), W('奶粉', 'nǎifěn', 'powdered milk', '분유')],
    listen: [P('他的模样很像爸爸。', 'Tā de múyàng hěn xiàng bàba.', 'He looks a lot like his father.', '그는 외모가 아빠를 많이 닮았어요.'), P('我的母语是韩语。', 'Wǒ de mǔyǔ shì Hányǔ.', 'My native language is Korean.', '제 모국어는 한국어예요.')],
    builds: [build('My native language is Korean.', '제 모국어는 한국어예요.', ['我的', '母语', '是', '韩语', '。'], ['木材', '目录'])],
    fill: fill(['这张桌子是用', null, '做的。'], ['木材'], ['奶粉', '母语']),
    bubble: P('宝宝每天都要喝奶粉。', 'Bǎobao měi tiān dōu yào hē nǎifěn.', 'The baby drinks powdered milk every day.', '아기는 매일 분유를 먹어요.'),
    dialogue: [A('你看这本书的目录，有几章？', 'Nǐ kàn zhè běn shū de mùlù, yǒu jǐ zhāng?', 'Look at this book’s table of contents. How many chapters are there?', '이 책 목차 좀 봐요. 몇 장이에요?'), B('有八章。第一章讲木材，第二章讲母语的学习。我妈妈的模样很亲切，她说母语最重要。', 'Yǒu bā zhāng. Dì yī zhāng jiǎng mùcái, dì èr zhāng jiǎng mǔyǔ de xuéxí. Wǒ māma de múyàng hěn qīnqiè, tā shuō mǔyǔ zuì zhòngyào.', 'There are eight chapters. Chapter one is about timber, and chapter two is about learning your native language. My mother looks very kind, and she says the native language matters most.', '여덟 장이에요. 1장은 목재, 2장은 모국어 학습이에요. 우리 엄마는 인상이 참 따뜻한데, 모국어가 제일 중요하다고 하세요.')],
    q: g('What does chapter one cover?', '1장은 무엇을 다루나요?'),
    speaks: [speak(['我们买了一些奶粉。'], 'Wǒmen mǎi le yìxiē nǎifěn.', 'We bought some powdered milk.', '우리는 분유를 좀 샀어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('模样', 'appearance; look', '모습'), N('母', 'female; mother', '암컷의, 어머니'), N('母语', 'native language', '모국어'), N('木材', 'timber', '목재'), N('目录', 'catalog; table of contents', '목차'), N('奶粉', 'powdered milk', '분유')] }] },

  /* 158 */ { week: 158, title: g('Difficulty, Antarctica, South America, hard to avoid, head, brain', '어려운 부분, 남극 대륙, 남아메리카, 피하기 어렵다, 머리, 머리(두뇌)'), chapterTitle: '难点',
    words: [W('难点', 'nándiǎn', 'difficulty', '어려운 부분'), W('南极洲', 'Nánjízhōu', 'Antarctica', '남극 대륙', pos.noun), W('南美洲', 'Nánměizhōu', 'South America', '남아메리카'), W('难免', 'nánmiǎn', 'hard to avoid', '피하기 어렵다', pos.adj), W('脑袋', 'nǎodai', 'head', '머리'), W('脑子', 'nǎozi', 'brains; mind', '머리(두뇌)')],
    listen: [P('这是学习的难点。', 'Zhè shì xuéxí de nándiǎn.', 'This is a difficult point in learning.', '이것이 학습의 어려운 부분이에요.'), P('南极洲很冷。', 'Nánjízhōu hěn lěng.', 'Antarctica is very cold.', '남극 대륙은 아주 추워요.')],
    builds: [build('Making mistakes is hard to avoid.', '실수는 어쩔 수 없어요.', ['犯错误', '是', '难免', '的', '。'], ['脑子', '难点'])],
    fill: fill(['这道题的', null, '在哪里？'], ['难点'], ['脑袋', '南美洲']),
    bubble: P('我的脑子转得很快。', 'Wǒ de nǎozi zhuǎn de hěn kuài.', 'My brain works quickly.', '제 머리가 빨리 돌아가요.'),
    dialogue: [A('你去过南美洲吗？', 'Nǐ qùguo Nánměizhōu ma?', 'Have you been to South America?', '남아메리카에 가 본 적 있어요?'), B('没有，但我很想去。听说南极洲也很有意思。我难免会想得太多，脑袋总是在想这个问题。', 'Méiyǒu, dàn wǒ hěn xiǎng qù. Tīngshuō Nánjízhōu yě hěn yǒu yìsi. Wǒ nánmiǎn huì xiǎng de tài duō, nǎodai zǒngshì zài xiǎng zhège wèntí.', 'No, but I really want to go. I hear Antarctica is interesting too. I can’t help overthinking; my head keeps thinking about this.', '아니요, 하지만 꼭 가 보고 싶어요. 남극 대륙도 재미있다고 들었어요. 생각을 많이 하게 되네요. 머리가 계속 이 문제를 생각해요.')],
    q: g('Where does B want to go?', 'B는 어디에 가고 싶어 하나요?'),
    speaks: [speak(['我的脑袋很痛。'], 'Wǒ de nǎodai hěn tòng.', 'My head hurts.', '머리가 아파요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('难点', 'difficulty', '어려운 부분'), N('南极洲', 'Antarctica', '남극 대륙'), N('南美洲', 'South America', '남아메리카'), N('难免', 'hard to avoid', '피하기 어렵다'), N('脑袋', 'head', '머리'), N('脑子', 'brains; mind', '머리(두뇌)')] }] },

  /* 159 */ { week: 159, title: g('Inner meaning, internal medicine, inside and outside, underwear, energy, energy source', '내포, 내과, 안팎, 속옷, 에너지, 에너지원'), chapterTitle: '内涵',
    words: [W('内涵', 'nèihán', 'inner meaning', '내포, 깊은 뜻'), W('内科', 'nèikē', 'internal medicine', '내과'), W('内外', 'nèiwài', 'inside and outside', '안팎'), W('内衣', 'nèiyī', 'underwear', '속옷'), W('能量', 'néngliàng', 'energy', '에너지'), W('能源', 'néngyuán', 'energy source', '에너지원')],
    listen: [P('这首诗很有内涵。', 'Zhè shǒu shī hěn yǒu nèihán.', 'This poem has deep meaning.', '이 시는 깊은 뜻이 있어요.'), P('我去内科看病。', 'Wǒ qù nèikē kànbìng.', 'I went to internal medicine to see a doctor.', '저는 내과에 진료 보러 가요.')],
    builds: [build('Solar energy is a clean source of power.', '태양 에너지는 깨끗한 에너지원이에요.', ['太阳能', '是', '一种', '清洁', '能源', '。'], ['能量', '内衣'])],
    fill: fill(['身体需要', null, '才能工作。'], ['能量'], ['内外', '内衣']),
    bubble: P('这家店内外都很干净。', 'Zhè jiā diàn nèiwài dōu hěn gānjìng.', 'This shop is clean inside and out.', '이 가게는 안팎이 모두 깨끗해요.'),
    dialogue: [A('你的内衣怎么放在外面晾？', 'Nǐ de nèiyī zěnme fàng zài wàimiàn liàng?', 'Why is your underwear hanging outside?', '속옷을 왜 밖에 널었어요?'), B('怕室内太潮。我下午要去内科复诊，有点累，需要补充能量。', 'Pà shìnèi tài cháo. Wǒ xiàwǔ yào qù nèikē fùzhěn, yǒudiǎn lèi, xūyào bǔchōng néngliàng.', 'I worried the inside was too damp. I have a follow-up at internal medicine this afternoon, I am a little tired, and I need to recharge.', '실내가 너무 눅눅할까 봐요. 오후에 내과 재진을 받으러 가야 해서 좀 피곤해요. 에너지를 보충해야 해요.')],
    q: g('Why is B tired?', 'B는 왜 피곤한가요?'),
    speaks: [speak(['请节约能源。'], 'Qǐng jiéyuē néngyuán.', 'Please save energy.', '에너지를 아껴 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('内涵', 'inner meaning', '내포, 깊은 뜻'), N('内科', 'internal medicine', '내과'), N('内外', 'inside and outside', '안팎'), N('内衣', 'underwear', '속옷'), N('能量', 'energy', '에너지'), N('能源', 'energy source', '에너지원')] }] },

  /* 160 */ { week: 160, title: g('Mud, annual, year end, study, twist, farm produce', '진흙, 연간의, 연말, 공부하다, 비틀다, 농산물'), chapterTitle: '泥',
    words: [W('泥', 'ní', 'mud; clay', '진흙'), W('年度', 'niándù', 'year; annual', '연간의, 해당 연도'), W('年终', 'niánzhōng', 'end of the year', '연말'), W('念书', 'niànshū', 'to study', '공부하다', pos.verb), W('扭', 'niǔ', 'to turn; to twist', '비틀다', pos.verb), W('农产品', 'nóngchǎnpǐn', 'agricultural produce', '농산물')],
    listen: [P('孩子们在泥里玩。', 'Háizimen zài ní lǐ wán.', 'The children are playing in the mud.', '아이들이 진흙에서 놀아요.'), P('他年终时会拿到奖金。', 'Tā niánzhōng shí huì nádào jiǎngjīn.', 'He gets a bonus at year end.', '그는 연말에 상여금을 받아요.')],
    builds: [build('Farm produce is sold at the market.', '농산물은 시장에서 팔아요.', ['农产品', '在', '市场', '卖', '。'], ['泥', '扭'])],
    fill: fill(['这一年的', null, '报告写完了吗？'], ['年度'], ['年终', '扭']),
    bubble: P('他每天下午都念书。', 'Tā měi tiān xiàwǔ dōu niànshū.', 'He studies every afternoon.', '그는 매일 오후에 공부해요.'),
    dialogue: [A('年度考试快到了，你准备好了吗？', 'Niándù kǎoshì kuài dào le, nǐ zhǔnbèi hǎo le ma?', 'The annual exam is coming up. Are you ready?', '연간 시험이 곧 다가오네요. 준비 됐어요?'), B('还没有，我天天念书，但脑子有点乱。年终前要把农产品的资料也整理好。还有很多我没搞懂的地方。', 'Hái méiyǒu, wǒ tiāntiān niànshū, dàn nǎozi yǒudiǎn luàn. Niánzhōng qián yào bǎ nóngchǎnpǐn de zīliào yě zhěnglǐ hǎo. Hái yǒu hěn duō wǒ méi gǎodǒng de dìfang.', 'Not yet. I study every day, but my mind is a bit messy. Before year end I also need to organize the farm produce materials. There are still many parts I have not figured out.', '아직이요. 매일 공부하는데 머리가 좀 복잡해요. 연말 전에 농산물 자료도 정리해야 해요. 아직 이해 못 한 부분이 많아요.')],
    q: g('What does B still need to organize?', 'B는 무엇을 아직 정리해야 하나요?'),
    speaks: [speak(['泥很滑，请小心。'], 'Ní hěn huá, qǐng xiǎoxīn.', 'The mud is slippery, please be careful.', '진흙이 미끄러우니 조심하세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('泥', 'mud; clay', '진흙'), N('年度', 'year; annual', '연간의, 해당 연도'), N('年终', 'end of the year', '연말'), N('念书', 'to study', '공부하다'), N('扭', 'to turn; to twist', '비틀다'), N('农产品', 'agricultural produce', '농산물')] }] },
];
