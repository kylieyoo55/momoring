// HSK 6 exam prep, part T: lessons 191–200 (HSK 3.0 Level 6, words 4741–4800 in list order).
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
export const HSK6T: Lesson[] = [
  /* 191 */ { week: 191, title: g('Lightning, (door) measure word, trademark, wound, casualties, the injured', '번개, 짝(양사), 상표, 상처, 사상자, 부상자'), chapterTitle: '闪电',
    words: [W('闪电', 'shǎndiàn', 'lightning', '번개'), W('扇', 'shàn', 'measure word for doors and windows', '짝, 개(양사)', pos.mw), W('商标', 'shāngbiāo', 'trademark; logo', '상표'), W('伤口', 'shāngkǒu', 'wound; cut', '상처'), W('伤亡', 'shāngwáng', 'casualties', '사상자'), W('伤员', 'shāngyuán', 'injured person', '부상자')],
    listen: [P('天上出现了一道闪电。', 'Tiān shang chūxiàn le yí dào shǎndiàn.', 'A flash of lightning appeared in the sky.', '하늘에 번개가 한 줄기 쳤어요.'), P('请把那扇窗户关上。', 'Qǐng bǎ nà shàn chuānghu guān shang.', 'Please close that window.', '저 창문 좀 닫아 주세요.')],
    builds: [build('The wound has healed.', '상처가 나았어요.', ['伤口', '已经', '好', '了', '。'], ['商标', '伤员'])],
    fill: fill(['这个', null, '很容易记住。'], ['商标'], ['闪电', '伤亡']),
    bubble: P('医生正在照顾伤员。', 'Yīshēng zhèngzài zhàogù shāngyuán.', 'The doctors are caring for the injured.', '의사들이 부상자를 돌보고 있어요.'),
    dialogue: [A('昨天的事故严重吗？', 'Zuótiān de shìgù yánzhòng ma?', 'Was yesterday’s accident serious?', '어제 사고가 심했어요?'), B('还好，没有人员伤亡。只有一个人手上有个小伤口。', 'Hái hǎo, méiyǒu rényuán shāngwáng. Zhǐyǒu yí ge rén shǒu shang yǒu ge xiǎo shāngkǒu.', 'Not too bad; there were no casualties. Only one person has a small cut on the hand.', '다행히 사상자는 없었어요. 한 사람만 손에 작은 상처가 났어요.')],
    q: g('Were there any casualties?', '사상자가 있었나요?'),
    speaks: [speak(['外面在打闪电。'], 'Wàimiàn zài dǎ shǎndiàn.', 'There is lightning outside.', '밖에 번개가 쳐요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('闪电', 'lightning', '번개'), N('扇', 'measure word for doors and windows', '짝, 개(양사)'), N('商标', 'trademark; logo', '상표'), N('伤口', 'wound; cut', '상처'), N('伤亡', 'casualties', '사상자'), N('伤员', 'injured person', '부상자')] }] },

  /* 192 */ { week: 192, title: g('Be fooled, superiors, strive to improve, go on sale, above-mentioned, go on stage', '속다, 상급자, 향상하려 애쓰다, 출시하다, 상술한, 무대에 오르다'), chapterTitle: '上当',
    words: [W('上当', 'shàngdàng', 'to be fooled', '속다', pos.verb), W('上级', 'shàngjí', 'superiors', '상급자'), W('上进', 'shàngjìn', 'to strive to improve', '향상하려 애쓰다', pos.verb), W('上市', 'shàngshì', 'to hit the market; to go public', '출시하다, 상장하다', pos.verb), W('上述', 'shàngshù', 'above-mentioned', '상술한', pos.adj), W('上台', 'shàngtái', 'to go on stage', '무대에 오르다', pos.verb)],
    listen: [P('新手机下个月上市。', 'Xīn shǒujī xià ge yuè shàngshì.', 'The new phone goes on sale next month.', '새 휴대폰은 다음 달에 출시돼요.'), P('他是一个很上进的年轻人。', 'Tā shì yí ge hěn shàngjìn de niánqīngrén.', 'He is an ambitious young man.', '그는 아주 의욕적인 젊은이예요.')],
    builds: [build('Be careful not to be fooled.', '속지 않게 조심하세요.', ['小心', '别', '上当', '。'], ['上级', '上述'])],
    fill: fill(['请把', null, '问题写在报告里。'], ['上述'], ['上台', '上进']),
    bubble: P('轮到你上台表演了。', 'Lún dào nǐ shàngtái biǎoyǎn le.', 'It is your turn to go on stage.', '네가 무대에 오를 차례야.'),
    dialogue: [A('这件事要不要告诉上级？', 'Zhè jiàn shì yào bu yào gàosu shàngjí?', 'Should we tell our superiors about this?', '이 일을 윗사람에게 알려야 할까요?'), B('要告诉。产品马上就要上市了，我们不能出错。', 'Yào gàosu. Chǎnpǐn mǎshàng jiù yào shàngshì le, wǒmen bù néng chū cuò.', 'Yes. The product is about to hit the market, so we cannot make mistakes.', '알려야 해요. 제품이 곧 출시되니까 실수하면 안 돼요.')],
    q: g('Why can they not make mistakes?', '왜 실수하면 안 되나요?'),
    speaks: [speak(['我上当了。'], 'Wǒ shàngdàng le.', 'I was fooled.', '속았어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('上当', 'to be fooled', '속다'), N('上级', 'superiors', '상급자'), N('上进', 'to strive to improve', '향상하려 애쓰다'), N('上市', 'to hit the market; to go public', '출시하다, 상장하다'), N('上述', 'above-mentioned', '상술한'), N('上台', 'to go on stage', '무대에 오르다')] }] },

  /* 193 */ { week: 193, title: g('First ten days of a month, children, tongue, agency, shoot, involve', '상순, 어린이, 혀, 사, 쏘다, 관련되다'), chapterTitle: '上旬',
    words: [W('上旬', 'shàngxún', 'first ten days of a month', '상순'), W('少儿', 'shào’ér', 'children', '어린이'), W('舌头', 'shétou', 'tongue', '혀'), W('社', 'shè', 'organization; agency', '사(단체)'), W('射', 'shè', 'to shoot; to launch', '쏘다', pos.verb), W('涉及', 'shèjí', 'to involve', '관련되다', pos.verb)],
    listen: [P('会议定在三月上旬。', 'Huìyì dìng zài sān yuè shàngxún.', 'The meeting is set for early March.', '회의는 3월 상순으로 정해졌어요.'), P('我不小心咬到了舌头。', 'Wǒ bù xiǎoxīn yǎo dào le shétou.', 'I accidentally bit my tongue.', '실수로 혀를 깨물었어요.')],
    builds: [build('This question involves many fields.', '이 문제는 많은 분야와 관련돼요.', ['这个', '问题', '涉及', '很多', '领域', '。'], ['射', '少儿'])],
    fill: fill(['这是一个', null, '英语班。'], ['少儿'], ['上旬', '社']),
    bubble: P('他在一家旅行社工作。', 'Tā zài yì jiā lǚxíngshè gōngzuò.', 'He works at a travel agency.', '그는 여행사에서 일해요.'),
    dialogue: [A('你们的报告写好了吗？', 'Nǐmen de bàogào xiě hǎo le ma?', 'Is your report written?', '보고서 다 썼어요?'), B('还没有。报告涉及的内容很多，下个月上旬才能交。', 'Hái méiyǒu. Bàogào shèjí de nèiróng hěn duō, xià ge yuè shàngxún cái néng jiāo.', 'Not yet. It covers a lot, so we can only hand it in early next month.', '아직이요. 다루는 내용이 많아서 다음 달 상순에야 낼 수 있어요.')],
    q: g('When can they hand in the report?', '보고서는 언제 낼 수 있나요?'),
    speaks: [speak(['他把球射进了球门。'], 'Tā bǎ qiú shè jìn le qiúmén.', 'He shot the ball into the goal.', '그는 공을 골대에 차 넣었어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('上旬', 'first ten days of a month', '상순'), N('少儿', 'children', '어린이'), N('舌头', 'tongue', '혀'), N('社', 'organization; agency', '사(단체)'), N('射', 'to shoot; to launch', '쏘다'), N('涉及', 'to involve', '관련되다')] }] },

  /* 194 */ { week: 194, title: g('Shooting, film, imagine, webcam, body and mind, late at night', '사격, 촬영하다, 상상하다, 웹캠, 몸과 마음, 깊은 밤'), chapterTitle: '射击',
    words: [W('射击', 'shèjī', 'to shoot (a gun); shooting', '사격하다', pos.verb), W('摄像', 'shèxiàng', 'to film', '촬영하다', pos.verb), W('设想', 'shèxiǎng', 'to imagine; to assume', '상상하다', pos.verb), W('摄像头', 'shèxiàngtóu', 'camera; webcam', '카메라, 웹캠'), W('身心', 'shēnxīn', 'body and mind', '몸과 마음'), W('深夜', 'shēnyè', 'late at night', '깊은 밤')],
    listen: [P('他是射击运动员。', 'Tā shì shèjī yùndòngyuán.', 'He is a sport shooter.', '그는 사격 선수예요.'), P('他工作到深夜。', 'Tā gōngzuò dào shēnyè.', 'He worked until late at night.', '그는 밤늦게까지 일했어요.')],
    builds: [build('There is a camera at the door.', '문 앞에 카메라가 있어요.', ['门口', '有', '一个', '摄像头', '。'], ['射击', '身心'])],
    fill: fill(['运动对', null, '健康都有好处。'], ['身心'], ['深夜', '设想']),
    bubble: P('我设想过很多种可能。', 'Wǒ shèxiǎng guo hěn duō zhǒng kěnéng.', 'I have imagined many possibilities.', '여러 가지 가능성을 상상해 봤어요.'),
    dialogue: [A('婚礼谁来摄像？', 'Hūnlǐ shéi lái shèxiàng?', 'Who is filming the wedding?', '결혼식 촬영은 누가 해요?'), B('我朋友来摄像。他经常工作到深夜，但拍得很好。', 'Wǒ péngyou lái shèxiàng. Tā jīngcháng gōngzuò dào shēnyè, dàn pāi de hěn hǎo.', 'My friend is filming it. He often works late at night, but he films very well.', '제 친구가 촬영해요. 자주 밤늦게까지 일하지만 촬영 실력은 좋아요.')],
    q: g('Who will film the wedding?', '누가 결혼식을 촬영하나요?'),
    speaks: [speak(['深夜了，早点睡吧。'], 'Shēnyè le, zǎodiǎn shuì ba.', 'It is late at night; go to sleep.', '밤이 깊었어요. 일찍 자요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('射击', 'to shoot (a gun); shooting', '사격하다'), N('摄像', 'to film', '촬영하다'), N('设想', 'to imagine; to assume', '상상하다'), N('摄像头', 'camera; webcam', '카메라, 웹캠'), N('身心', 'body and mind', '몸과 마음'), N('深夜', 'late at night', '깊은 밤')] }] },

  /* 195 */ { week: 195, title: g('God, nerve, magical, aesthetic sense, liter, generate', '신, 신경, 신기한, 심미, 리터, 생성하다'), chapterTitle: '神',
    words: [W('神', 'shén', 'god; spirit; amazing', '신; 대단한'), W('神经', 'shénjīng', 'nerve', '신경'), W('神奇', 'shénqí', 'magical', '신기한', pos.adj), W('审美', 'shěnměi', 'aesthetic taste', '심미', pos.verb), W('升', 'shēng', 'liter', '리터', pos.mw), W('生成', 'shēngchéng', 'to generate', '생성하다', pos.verb)],
    listen: [P('这真是太神奇了！', 'Zhè zhēn shì tài shénqí le!', 'This is truly magical!', '이건 정말 신기해요!'), P('请买两升牛奶。', 'Qǐng mǎi liǎng shēng niúnǎi.', 'Please buy two liters of milk.', '우유 2리터 사 주세요.')],
    builds: [build('The computer generated a report.', '컴퓨터가 보고서를 생성했어요.', ['电脑', '生成', '了', '一份', '报告', '。'], ['神经', '审美'])],
    fill: fill(['每个人的', null, '都不一样。'], ['审美'], ['升', '神']),
    bubble: P('考试前我很紧张，神经都绷紧了。', 'Kǎoshì qián wǒ hěn jǐnzhāng, shénjīng dōu bēng jǐn le.', 'Before the exam I was so nervous; my nerves were on edge.', '시험 전에 너무 긴장해서 신경이 곤두섰어요.'),
    dialogue: [A('这幅画是你画的吗？', 'Zhè fú huà shì nǐ huà de ma?', 'Did you paint this?', '이 그림 당신이 그렸어요?'), B('是电脑生成的。现在的技术很神奇，不过我觉得审美还是要靠人。', 'Shì diànnǎo shēngchéng de. Xiànzài de jìshù hěn shénqí, búguò wǒ juéde shěnměi háishi yào kào rén.', 'A computer generated it. Today’s technology is amazing, but I think aesthetic taste still depends on people.', '컴퓨터가 만들었어요. 요즘 기술은 정말 신기하지만, 미적 감각은 그래도 사람에게 달려 있다고 생각해요.')],
    q: g('Who made the picture?', '그림은 누가 만들었나요?'),
    speaks: [speak(['你太神了！'], 'Nǐ tài shén le!', 'You are amazing!', '너 정말 대단해!')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('神', 'god; spirit; amazing', '신; 대단한'), N('神经', 'nerve', '신경'), N('神奇', 'magical', '신기한'), N('审美', 'aesthetic taste', '심미'), N('升', 'liter', '리터'), N('生成', 'to generate', '생성하다')] }] },

  /* 196 */ { week: 196, title: g('Tone, vitality, ecology, go on to higher school, remaining, poetry', '성조, 생명력, 생태, 진학하다, 남다, 시사'), chapterTitle: '声调',
    words: [W('声调', 'shēngdiào', 'tone (of a syllable)', '성조'), W('生命力', 'shēngmìnglì', 'vitality', '생명력'), W('生态', 'shēngtài', 'ecology', '생태'), W('升学', 'shēngxué', 'to go on to a higher school', '진학하다', pos.verb), W('剩余', 'shèngyú', 'to remain; to be left over', '남다', pos.verb), W('诗词', 'shīcí', 'poetry; verse', '시사(시와 사)')],
    listen: [P('汉语有四个声调。', 'Hànyǔ yǒu sì ge shēngdiào.', 'Chinese has four tones.', '중국어에는 성조가 네 개 있어요.'), P('我们要保护生态环境。', 'Wǒmen yào bǎohù shēngtài huánjìng.', 'We must protect the ecological environment.', '우리는 생태 환경을 보호해야 해요.')],
    builds: [build('The remaining time is not much.', '남은 시간이 많지 않아요.', ['剩余', '的', '时间', '不多', '了', '。'], ['诗词', '升学'])],
    fill: fill(['这棵老树很有', null, '。'], ['生命力'], ['生态', '声调']),
    bubble: P('爷爷喜欢读古代诗词。', 'Yéye xǐhuan dú gǔdài shīcí.', 'Grandpa likes reading classical poetry.', '할아버지는 옛 시를 즐겨 읽으세요.'),
    dialogue: [A('学汉语最难的是什么？', 'Xué Hànyǔ zuì nán de shì shénme?', 'What is hardest about learning Chinese?', '중국어 공부에서 제일 어려운 게 뭐예요?'), B('声调最难。我弟弟今年要升学，他也在学汉语诗词。', 'Shēngdiào zuì nán. Wǒ dìdi jīnnián yào shēngxué, tā yě zài xué Hànyǔ shīcí.', 'The tones. My younger brother is moving up to a higher school this year, and he is also studying Chinese poetry.', '성조가 제일 어려워요. 제 남동생은 올해 진학하는데, 중국 시도 공부하고 있어요.')],
    q: g('What does B find hardest?', 'B가 제일 어렵다고 느끼는 것은 무엇인가요?'),
    speaks: [speak(['请注意声调。'], 'Qǐng zhùyì shēngdiào.', 'Please pay attention to the tones.', '성조에 주의하세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('声调', 'tone (of a syllable)', '성조'), N('生命力', 'vitality', '생명력'), N('生态', 'ecology', '생태'), N('升学', 'to go on to a higher school', '진학하다'), N('剩余', 'to remain; to be left over', '남다'), N('诗词', 'poetry; verse', '시사(시와 사)')] }] },

  /* 197 */ { week: 197, title: g('Humidity, master, poetry, lion, recognize, pick up', '습도, 사부, 시가, 사자, 알다, 줍다'), chapterTitle: '湿度',
    words: [W('湿度', 'shīdù', 'humidity', '습도'), W('师父', 'shīfu', 'master; skilled worker', '사부, 기사님'), W('诗歌', 'shīgē', 'poetry; poems', '시가'), W('狮子', 'shīzi', 'lion', '사자'), W('识', 'shí', 'to know; to recognize', '알다', pos.verb), W('拾', 'shí', 'to pick up', '줍다', pos.verb)],
    listen: [P('今天的湿度很高。', 'Jīntiān de shīdù hěn gāo.', 'Humidity is high today.', '오늘은 습도가 높아요.'), P('动物园里有两只狮子。', 'Dòngwùyuán lǐ yǒu liǎng zhī shīzi.', 'There are two lions at the zoo.', '동물원에 사자가 두 마리 있어요.')],
    builds: [build('He picked up a wallet on the road.', '그는 길에서 지갑을 주웠어요.', ['他', '在', '路上', '拾', '到', '一个', '钱包', '。'], ['识', '诗歌'])],
    fill: fill(['她很喜欢写', null, '。'], ['诗歌'], ['湿度', '狮子']),
    bubble: P('师父，请问去火车站怎么走？', 'Shīfu, qǐngwèn qù huǒchēzhàn zěnme zǒu?', 'Excuse me, sir, how do I get to the train station?', '기사님, 기차역에 어떻게 가요?'),
    dialogue: [A('你跟谁学的功夫？', 'Nǐ gēn shéi xué de gōngfu?', 'Who taught you kung fu?', '쿵후는 누구한테 배웠어요?'), B('跟一位老师父学的。他还教我识字，读诗歌。', 'Gēn yí wèi lǎo shīfu xué de. Tā hái jiāo wǒ shí zì, dú shīgē.', 'From an old master. He also taught me to read characters and read poems.', '나이 많은 사부님께 배웠어요. 글자를 익히고 시 읽는 것도 가르쳐 주셨어요.')],
    q: g('What else did the master teach B?', '사부님은 B에게 또 무엇을 가르쳐 줬나요?'),
    speaks: [speak(['狮子在睡觉。'], 'Shīzi zài shuìjiào.', 'The lion is sleeping.', '사자가 자고 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('湿度', 'humidity', '습도'), N('师父', 'master; skilled worker', '사부, 기사님'), N('诗歌', 'poetry; poems', '시가'), N('狮子', 'lion', '사자'), N('识', 'to know; to recognize', '알다'), N('拾', 'to pick up', '줍다')] }] },

  /* 198 */ { week: 198, title: g('Identify, time, the truth, good value, opportunity, fashion', '식별하다, 시절, 진실, 실속 있는, 시기, 패션'), chapterTitle: '识别',
    words: [W('识别', 'shíbié', 'to distinguish; to identify', '식별하다', pos.verb), W('时光', 'shíguāng', 'time; days', '시절'), W('实话', 'shíhuà', 'the truth', '진실, 솔직한 말'), W('实惠', 'shíhuì', 'good value; affordable', '실속 있는', pos.adj), W('时机', 'shíjī', 'opportunity; the right moment', '시기, 타이밍'), W('时尚', 'shíshàng', 'fashion; fashionable', '패션, 유행하는', pos.adj)],
    listen: [P('这家饭馆的菜很实惠。', 'Zhè jiā fànguǎn de cài hěn shíhuì.', 'The food at this restaurant is good value.', '이 식당 음식은 실속 있어요.'), P('那段时光很美好。', 'Nà duàn shíguāng hěn měihǎo.', 'Those were wonderful days.', '그 시절은 정말 좋았어요.')],
    builds: [build('Tell me the truth.', '솔직하게 말해 주세요.', ['跟', '我', '说', '实话', '。'], ['时尚', '识别'])],
    fill: fill(['现在不是好', null, '，再等等吧。'], ['时机'], ['时光', '实惠']),
    bubble: P('她穿得很时尚。', 'Tā chuān de hěn shíshàng.', 'She dresses fashionably.', '그녀는 옷을 세련되게 입어요.'),
    dialogue: [A('手机怎么解锁？', 'Shǒujī zěnme jiěsuǒ?', 'How do you unlock the phone?', '휴대폰은 어떻게 잠금 해제해요?'), B('它能识别人脸。说实话，这部手机又时尚又实惠。', 'Tā néng shíbié rénliǎn. Shuō shíhuà, zhè bù shǒujī yòu shíshàng yòu shíhuì.', 'It can recognize faces. Honestly, this phone is both stylish and good value.', '얼굴을 인식해요. 솔직히 이 휴대폰은 세련되고 실속도 있어요.')],
    q: g('How does the phone unlock?', '휴대폰은 어떻게 잠금이 해제되나요?'),
    speaks: [speak(['我说的都是实话。'], 'Wǒ shuō de dōu shì shíhuà.', 'Everything I said is true.', '제가 한 말은 다 사실이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('识别', 'to distinguish; to identify', '식별하다'), N('时光', 'time; days', '시절'), N('实话', 'the truth', '진실, 솔직한 말'), N('实惠', 'good value; affordable', '실속 있는'), N('时机', 'opportunity; the right moment', '시기, 타이밍'), N('时尚', 'fashion; fashionable', '패션, 유행하는')] }] },

  /* 199 */ { week: 199, title: g('Real time, speed per hour, petroleum, appetite, essence, full', '실시간, 시속, 석유, 식욕, 본질, 충분한'), chapterTitle: '实时',
    words: [W('实时', 'shíshí', 'in real time', '실시간으로', pos.adv), W('时速', 'shísù', 'speed per hour', '시속'), W('石油', 'shíyóu', 'petroleum', '석유'), W('食欲', 'shíyù', 'appetite', '식욕'), W('实质', 'shízhì', 'substance; essence', '본질'), W('十足', 'shízú', 'full; complete', '충분한', pos.adj)],
    listen: [P('高铁的时速很快。', 'Gāotiě de shísù hěn kuài.', 'The high-speed train is very fast.', '고속 철도는 시속이 아주 빨라요.'), P('我最近没有食欲。', 'Wǒ zuìjìn méiyǒu shíyù.', 'I have had no appetite lately.', '요즘 식욕이 없어요.')],
    builds: [build('The app shows the weather in real time.', '앱이 날씨를 실시간으로 보여 줘요.', ['应用', '实时', '显示', '天气', '。'], ['石油', '十足'])],
    fill: fill(['问题的', null, '是缺少沟通。'], ['实质'], ['时速', '食欲']),
    bubble: P('他对比赛信心十足。', 'Tā duì bǐsài xìnxīn shízú.', 'He is full of confidence about the match.', '그는 경기에 자신감이 넘쳐요.'),
    dialogue: [A('最近油价怎么又涨了？', 'Zuìjìn yóujià zěnme yòu zhǎng le?', 'Why did fuel prices go up again recently?', '요즘 기름값이 왜 또 올랐어요?'), B('国际石油价格上涨了。新闻里实时报道了这个消息。', 'Guójì shíyóu jiàgé shàngzhǎng le. Xīnwén lǐ shíshí bàodào le zhège xiāoxi.', 'International oil prices rose. The news reported it in real time.', '국제 석유 가격이 올랐어요. 뉴스에서 실시간으로 보도했어요.')],
    q: g('Why did fuel prices rise?', '기름값은 왜 올랐나요?'),
    speaks: [speak(['他干劲十足。'], 'Tā gànjìn shízú.', 'He is full of drive.', '그는 의욕이 넘쳐요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('实时', 'in real time', '실시간으로'), N('时速', 'speed per hour', '시속'), N('石油', 'petroleum', '석유'), N('食欲', 'appetite', '식욕'), N('实质', 'substance; essence', '본질'), N('十足', 'full; complete', '충분한')] }] },

  /* 200 */ { week: 200, title: g('Push hard, soldier, moderate, demonstrate, release, afterwards', '힘을 쓰다, 병사, 적당한, 시범을 보이다, 풀어 주다, 사후'), chapterTitle: '使劲',
    words: [W('使劲', 'shǐjìn', 'to use all one’s strength', '힘을 쓰다', pos.verb), W('士兵', 'shìbīng', 'soldier', '병사'), W('适度', 'shìdù', 'moderate', '적당한', pos.adj), W('示范', 'shìfàn', 'to demonstrate', '시범을 보이다', pos.verb), W('释放', 'shìfàng', 'to release', '풀어 주다, 방출하다', pos.verb), W('事后', 'shìhòu', 'afterwards', '사후, 나중에')],
    listen: [P('他使劲推开了门。', 'Tā shǐjìn tuī kāi le mén.', 'He pushed the door open with all his strength.', '그는 힘껏 문을 밀어 열었어요.'), P('运动要适度。', 'Yùndòng yào shìdù.', 'Exercise should be moderate.', '운동은 적당히 해야 해요.')],
    builds: [build('The teacher demonstrated the movement.', '선생님이 동작 시범을 보였어요.', ['老师', '示范', '了', '这个', '动作', '。'], ['士兵', '事后'])],
    fill: fill(['运动可以', null, '压力。'], ['释放'], ['适度', '使劲']),
    bubble: P('士兵们在站岗。', 'Shìbīngmen zài zhàngǎng.', 'The soldiers are standing guard.', '병사들이 보초를 서고 있어요.'),
    dialogue: [A('你当时为什么不说？', 'Nǐ dāngshí wèishénme bù shuō?', 'Why didn’t you say anything at the time?', '그때 왜 말 안 했어요?'), B('当时太紧张了，事后才想起来。下次我会适度表达自己的意见。', 'Dāngshí tài jǐnzhāng le, shìhòu cái xiǎng qǐlái. Xià cì wǒ huì shìdù biǎodá zìjǐ de yìjiàn.', 'I was too nervous then and only thought of it afterwards. Next time I will express my opinion appropriately.', '그때는 너무 긴장해서 나중에야 생각났어요. 다음엔 제 의견을 적당히 표현할게요.')],
    q: g('When did B think of it?', 'B는 언제 생각이 났나요?'),
    speaks: [speak(['再使劲一点！'], 'Zài shǐjìn yìdiǎn!', 'Push a little harder!', '조금만 더 힘내요!')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('使劲', 'to use all one’s strength', '힘을 쓰다'), N('士兵', 'soldier', '병사'), N('适度', 'moderate', '적당한'), N('示范', 'to demonstrate', '시범을 보이다'), N('释放', 'to release', '풀어 주다, 방출하다'), N('事后', 'afterwards', '사후, 나중에')] }] },
];
