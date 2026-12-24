// HSK 6 exam prep, part L: lessons 111–120 (HSK 3.0 Level 6, words 4261–4320 in list order).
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

export const HSK6L: Lesson[] = [
  /* 111 */ { week: 111, title: g('Indirect, sound, building, general, explain, medal', '간접적인, 건전한, 건축물, 장군, 설명하다, 메달'), chapterTitle: '间接',
    words: [W('间接', 'jiànjiē', 'indirect', '간접적인', pos.adj), W('健全', 'jiànquán', 'sound; to improve a system', '건전한', pos.adj), W('建筑物', 'jiànzhùwù', 'building; structure', '건축물'), W('将军', 'jiāngjūn', 'general', '장군'), W('讲解', 'jiǎngjiě', 'to explain', '설명하다', pos.verb), W('奖牌', 'jiǎngpái', 'medal', '메달')],
    listen: [P('他是间接参与的。', 'Tā shì jiànjiē cānyù de.', 'He took part indirectly.', '그는 간접적으로 참여했어요.'), P('导游在讲解这座建筑物。', 'Dǎoyóu zài jiǎngjiě zhè zuò jiànzhùwù.', 'The guide is explaining this building.', '가이드가 이 건축물을 설명하고 있어요.')],
    builds: [build('He won a medal in the competition.', '그는 대회에서 메달을 땄어요.', ['他', '在', '比赛', '中', '得了', '奖牌', '。'], ['将军', '间接'])],
    fill: fill(['这座', null, '很古老。'], ['建筑物'], ['将军', '奖牌']),
    bubble: P('这个制度很健全。', 'Zhège zhìdù hěn jiànquán.', 'This system is very sound.', '이 제도는 아주 잘 갖춰져 있어요.'),
    dialogue: [A('你是怎么知道这件事的？', 'Nǐ shì zěnme zhīdào zhè jiàn shì de?', 'How did you find out about this?', '이 일을 어떻게 알았어요?'), B('是间接听说的。讲解员说，那座老建筑物是一位将军修建的。他们还给每人发了奖牌作纪念。', 'Shì jiànjiē tīngshuō de. Jiǎngjiěyuán shuō, nà zuò lǎo jiànzhùwù shì yí wèi jiāngjūn xiūjiàn de. Tāmen hái gěi měi rén fā le jiǎngpái zuò jìniàn.', 'I heard it indirectly. The guide said that the old building was built by a general. They also gave everyone a medal as a memento.', '간접적으로 들었어요. 해설사가 그 오래된 건물은 한 장군이 지었다고 했어요. 기념으로 모두에게 메달도 줬어요.')],
    q: g('What did the guide explain?', '해설사는 무엇을 설명했나요?'),
    speaks: [speak(['我们的制度要更健全。'], 'Wǒmen de zhìdù yào gèng jiànquán.', 'Our system must become more sound.', '우리 제도는 더 건전해져야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('间接', 'indirect', '간접적인'), N('健全', 'sound; to improve a system', '건전한'), N('建筑物', 'building; structure', '건축물'), N('将军', 'general', '장군'), N('讲解', 'to explain', '설명하다'), N('奖牌', 'medal', '메달')] }] },

  /* 112 */ { week: 112, title: g('Prize, sauce, soy sauce, tape, focus, socialize', '상품, 장, 간장, 테이프, 초점, 교제하다'), chapterTitle: '奖品',
    words: [W('奖品', 'jiǎngpǐn', 'award; prize', '상품'), W('酱', 'jiàng', 'thick sauce; paste', '장'), W('酱油', 'jiàngyóu', 'soy sauce', '간장'), W('胶带', 'jiāodài', 'adhesive tape', '테이프'), W('焦点', 'jiāodiǎn', 'focal point; focus', '초점'), W('交际', 'jiāojì', 'to socialize', '교제하다', pos.verb)],
    listen: [P('这个奖品很实用。', 'Zhège jiǎngpǐn hěn shíyòng.', 'This prize is very practical.', '이 상품은 아주 실용적이에요.'), P('请加一点酱油。', 'Qǐng jiā yìdiǎn jiàngyóu.', 'Please add a little soy sauce.', '간장을 조금 넣어 주세요.')],
    builds: [build('Please tape the box shut.', '상자를 테이프로 붙여 주세요.', ['请', '用', '胶带', '把', '箱子', '封上', '。'], ['焦点', '酱'])],
    fill: fill(['请给我一瓶', null, '。'], ['酱油'], ['胶带', '交际']),
    bubble: P('他很擅长交际。', 'Tā hěn shàncháng jiāojì.', 'He is very good at socializing.', '그는 사람들과 잘 어울려요.'),
    dialogue: [A('这次活动的焦点是什么？', 'Zhè cì huódòng de jiāodiǎn shì shénme?', 'What is the focus of this event?', '이번 행사의 초점은 무엇인가요?'), B('是交际。每位参加者都能拿到一份奖品，还有一罐自制的酱，大家可以带回家配菜，用酱油调味。', 'Shì jiāojì. Měi wèi cānjiāzhě dōu néng ná dào yí fèn jiǎngpǐn, hái yǒu yí guàn zìzhì de jiàng, dàjiā kěyǐ dài huí jiā pèi cài, yòng jiàngyóu tiáowèi.', 'It is socializing. Each participant receives a prize, and there is also a jar of homemade paste that everyone can take home to flavor dishes with soy sauce.', '교제가 초점이에요. 참가자 모두 상품을 받고, 직접 만든 장도 한 병씩 가져가서 간장과 함께 요리에 쓸 수 있어요.')],
    q: g('What is the focus of the event?', '행사의 초점은 무엇인가요?'),
    speaks: [speak(['我想和大家交际一下。'], 'Wǒ xiǎng hé dàjiā jiāojì yíxià.', 'I want to socialize with everyone.', '여러분과 어울리고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('奖品', 'award; prize', '상품'), N('酱', 'thick sauce; paste', '장'), N('酱油', 'soy sauce', '간장'), N('胶带', 'adhesive tape', '테이프'), N('焦点', 'focal point; focus', '초점'), N('交际', 'to socialize', '교제하다')] }] },

  /* 113 */ { week: 113, title: g('Anxious, glue, chat, outskirts, corner, footprint', '초조한, 풀, 담소하다, 교외, 구석, 발자국'), chapterTitle: '焦虑',
    words: [W('焦虑', 'jiāolǜ', 'anxious; worried', '초조한', pos.adj), W('胶水', 'jiāoshuǐ', 'glue', '풀'), W('交谈', 'jiāotán', 'to chat; to converse', '담소하다', pos.verb), W('郊外', 'jiāowài', 'outskirts', '교외'), W('角落', 'jiǎoluò', 'corner', '구석'), W('脚印', 'jiǎoyìn', 'footprint', '발자국')],
    listen: [P('他最近很焦虑。', 'Tā zuìjìn hěn jiāolǜ.', 'He has been very anxious lately.', '그는 요즘 아주 초조해해요.'), P('我们在郊外散步。', 'Wǒmen zài jiāowài sànbù.', 'We are taking a walk in the outskirts.', '우리는 교외에서 산책하고 있어요.')],
    builds: [build('There are footprints in the snow.', '눈 위에 발자국이 있어요.', ['雪地上', '有', '脚印', '。'], ['胶水', '角落'])],
    fill: fill(['请用', null, '把纸粘好。'], ['胶水'], ['交谈', '角落']),
    bubble: P('我们在角落里交谈。', 'Wǒmen zài jiǎoluò lǐ jiāotán.', 'We chatted in a corner.', '우리는 구석에서 이야기를 나눴어요.'),
    dialogue: [A('你为什么看起来这么焦虑？', 'Nǐ wèishénme kàn qǐlái zhème jiāolǜ?', 'Why do you look so anxious?', '왜 이렇게 초조해 보여요?'), B('我在郊外的工地上找东西，地上只有一串脚印。大家在角落里交谈，说要用胶水修补那块板子，我还是很担心。', 'Wǒ zài jiāowài de gōngdì shàng zhǎo dōngxi, dì shàng zhǐ yǒu yí chuàn jiǎoyìn. Dàjiā zài jiǎoluò lǐ jiāotán, shuō yào yòng jiāoshuǐ xiūbǔ nà kuài bǎnzi, wǒ háishi hěn dānxīn.', 'I was looking for something at a construction site on the outskirts. Only a line of footprints was on the ground. Everyone was chatting in a corner, saying they would fix the board with glue, but I am still worried.', '교외 공사장에서 뭘 찾고 있었는데 땅에는 발자국만 있었어요. 사람들은 구석에서 이야기하며 풀로 판자를 고친다고 했지만 그래도 걱정이에요.')],
    q: g('What are the others planning to use to fix the board?', '다른 사람들은 판자를 무엇으로 고치려고 하나요?'),
    speaks: [speak(['请不要焦虑。'], 'Qǐng bú yào jiāolǜ.', 'Please do not be anxious.', '초조해하지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('焦虑', 'anxious; worried', '초조한'), N('胶水', 'glue', '풀'), N('交谈', 'to chat; to converse', '담소하다'), N('郊外', 'outskirts', '교외'), N('角落', 'corner', '구석'), N('脚印', 'footprint', '발자국')] }] },

  /* 114 */ { week: 114, title: g('Relatively, lesson, result, bear fruit, one after another, sturdy', '비교적, 교훈, 결과, 열매를 맺다, 연이어, 튼튼한'), chapterTitle: '较为',
    words: [W('较为', 'jiàowéi', 'relatively; fairly', '비교적', pos.adv), W('教训', 'jiàoxùn', 'lesson learned', '교훈'), W('结', 'jié', 'to bear fruit', '열매를 맺다', pos.verb), W('结果', 'jiēguǒ', 'to bear fruit', '열매를 맺다', pos.verb), W('接连', 'jiēlián', 'one after another', '연이어', pos.adv), W('结实', 'jiēshi', 'sturdy; strong', '튼튼한', pos.adj)],
    listen: [P('这个方案较为稳妥。', 'Zhège fāng’àn jiàowéi wěntuǒ.', 'This plan is relatively safe.', '이 방안은 비교적 안정적이에요.'), P('这棵树结实了许多果子。', 'Zhè kē shù jiēshi le xǔduō guǒzi.', 'This tree bore many fruits.', '이 나무에 열매가 많이 열렸어요.')],
    builds: [build('This bag is very sturdy.', '이 가방은 아주 튼튼해요.', ['这个', '包', '很', '结实', '。'], ['教训', '接连'])],
    fill: fill(['这次失败是个', null, '。'], ['教训'], ['结果', '接连']),
    bubble: P('问题接连出现。', 'Wèntí jiēlián chūxiàn.', 'Problems kept appearing one after another.', '문제가 연이어 생겼어요.'),
    dialogue: [A('你们的果园今年怎么样？', 'Nǐmen de guǒyuán jīnnián zěnmeyàng?', 'How is your orchard this year?', '과수원은 올해 어때요?'), B('有些树较为结实，已经结果了。不过接连的大风让一部分果子掉了，这是个教训，明年要加固支架。', 'Yǒuxiē shù jiàowéi jiēshi, yǐjīng jiēguǒ le. Búguò jiēlián de dàfēng ràng yíbùfen guǒzi diào le, zhè shì ge jiàoxùn, míngnián yào jiāgù zhījià.', 'Some trees are relatively sturdy and have already borne fruit. But one strong wind after another knocked some fruit down. That is a lesson, and next year we need to reinforce the supports.', '일부 나무는 비교적 튼튼해서 벌써 열매를 맺었어요. 그런데 강풍이 연이어 불어 열매가 떨어졌어요. 이건 교훈이라서 내년에는 받침대를 보강해야 해요.')],
    q: g('What is the lesson?', '교훈은 무엇인가요?'),
    speaks: [speak(['这棵树结了很多果子。'], 'Zhè kē shù jiē le hěn duō guǒzi.', 'This tree bore a lot of fruit.', '이 나무에는 열매가 많이 열렸어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('较为', 'relatively; fairly', '비교적'), N('教训', 'lesson learned', '교훈'), N('结', 'to bear fruit', '열매를 맺다'), N('结果', 'to bear fruit', '열매를 맺다'), N('接连', 'one after another', '연이어'), N('结实', 'sturdy; strong', '튼튼한')] }] },

  /* 115 */ { week: 115, title: g('Street, outstanding, save energy, ending, as of, deadline', '거리, 뛰어난, 에너지 절약하다, 결말, ~까지, 마감하다'), chapterTitle: '街头',
    words: [W('街头', 'jiētóu', 'street', '거리'), W('杰出', 'jiéchū', 'outstanding; distinguished', '뛰어난', pos.adj), W('节能', 'jiénéng', 'to save energy', '에너지를 절약하다', pos.verb), W('结尾', 'jiéwěi', 'ending', '결말'), W('截至', 'jiézhì', 'up to; as of', '~까지'), W('截止', 'jiézhǐ', 'to end; to close at a deadline', '마감하다', pos.verb)],
    listen: [P('街头有很多人。', 'Jiētóu yǒu hěn duō rén.', 'There are many people on the street.', '거리에 사람이 아주 많아요.'), P('截止到今天，报名结束了。', 'Jiézhǐ dào jīntiān, bàomíng jiéshù le.', 'Registration closed as of today.', '오늘로 접수가 마감됐어요.')],
    builds: [build('This film has a surprising ending.', '이 영화는 결말이 놀라워요.', ['这部电影', '的', '结尾', '很', '惊人', '。'], ['杰出', '节能'])],
    fill: fill(['他是一位', null, '的科学家。'], ['杰出'], ['节能', '截止']),
    bubble: P('我们要提倡节能。', 'Wǒmen yào tíchàng jiénéng.', 'We should promote energy saving.', '에너지 절약을 장려해야 해요.'),
    dialogue: [A('截至目前，报名情况怎么样？', 'Jiézhì mùqián, bàomíng qíngkuàng zěnmeyàng?', 'What is the registration status as of now?', '지금까지 접수 현황은 어때요?'), B('街头的宣传很多，报名人数已经很高。截止日期是月底，大家都在抓紧。杰出的选手还要在结尾时上台发言。', 'Jiētóu de xuānchuán hěn duō, bàomíng rénshù yǐjīng hěn gāo. Jiézhǐ rìqī shì yuèdǐ, dàjiā dōu zài zhuājǐn. Jiéchū de xuǎnshǒu hái yào zài jiéwěi shí shàngtái fāyán.', 'There has been a lot of publicity on the street, and the number of sign-ups is already high. The deadline is the end of the month, and everyone is hurrying. Outstanding players will also speak on stage at the end.', '거리에 홍보가 많아서 신청자가 이미 많아요. 마감은 월말이라 다들 서두르고 있어요. 뛰어난 선수는 마지막에 무대에서 발언도 해요.')],
    q: g('When is the deadline?', '마감일은 언제인가요?'),
    speaks: [speak(['请随手节能。'], 'Qǐng suíshǒu jiénéng.', 'Please save energy whenever you can.', '틈날 때마다 에너지를 아껴 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('街头', 'street', '거리'), N('杰出', 'outstanding; distinguished', '뛰어난'), N('节能', 'to save energy', '에너지를 절약하다'), N('结尾', 'ending', '결말'), N('截至', 'up to; as of', '~까지'), N('截止', 'to end; to close at a deadline', '마감하다')] }] },

  /* 116 */ { week: 116, title: g('Rhythm, solve, answer, interpret, liberate, commentary', '리듬, 풀다, 답변하다, 해석하다, 해방하다, 해설하다'), chapterTitle: '节奏',
    words: [W('节奏', 'jiézòu', 'rhythm; tempo', '리듬'), W('解', 'jiě', 'to untie; to solve', '풀다', pos.verb), W('解答', 'jiědá', 'to answer; to solve', '답변하다', pos.verb), W('解读', 'jiědú', 'to interpret; to decipher', '해석하다', pos.verb), W('解放', 'jiěfàng', 'to liberate', '해방하다', pos.verb), W('解说', 'jiěshuō', 'to give a running commentary', '해설하다', pos.verb)],
    listen: [P('这首歌的节奏很快。', 'Zhè shǒu gē de jiézòu hěn kuài.', 'The rhythm of this song is very fast.', '이 노래의 리듬이 아주 빨라요.'), P('请你解答这道题。', 'Qǐng nǐ jiědá zhè dào tí.', 'Please answer this question.', '이 문제를 풀어 주세요.')],
    builds: [build('Please answer the question.', '질문에 답해 주세요.', ['请', '解答', '这个', '问题', '。'], ['解读', '解放'])],
    fill: fill(['请帮我', null, '一下这个符号。'], ['解读'], ['解放', '节奏']),
    bubble: P('这段解说很精彩。', 'Zhè duàn jiěshuō hěn jīngcǎi.', 'This commentary is excellent.', '이 해설은 아주 훌륭해요.'),
    dialogue: [A('这段比赛的解说你听了吗？', 'Zhè duàn bǐsài de jiěshuō nǐ tīng le ma?', 'Did you listen to the commentary for that match?', '그 경기 해설 들었어요?'), B('听了。解说员把比赛的节奏讲得很清楚，还解读了战术。有观众问了很多问题，解说员都一一解答了。', 'Tīng le. Jiěshuōyuán bǎ bǐsài de jiézòu jiǎng de hěn qīngchu, hái jiědú le zhànshù. Yǒu guānzhòng wèn le hěn duō wèntí, jiěshuōyuán dōu yīyī jiědá le.', 'Yes. The commentator explained the rhythm of the match very clearly and interpreted the tactics. Many viewers asked questions, and the commentator answered each one.', '들었어요. 해설자가 경기 리듬을 아주 명확하게 설명하고 전술도 해석해 줬어요. 시청자들이 질문을 많이 했는데 하나하나 답해 줬어요.')],
    q: g('What did the commentator do?', '해설자는 무엇을 했나요?'),
    speaks: [speak(['我们要解放思想。'], 'Wǒmen yào jiěfàng sīxiǎng.', 'We must liberate our thinking.', '우리는 생각을 자유롭게 해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('节奏', 'rhythm; tempo', '리듬'), N('解', 'to untie; to solve', '풀다'), N('解答', 'to answer; to solve', '답변하다'), N('解读', 'to interpret; to decipher', '해석하다'), N('解放', 'to liberate', '해방하다'), N('解说', 'to give a running commentary', '해설하다')] }] },

  /* 117 */ { week: 117, title: g('Draw on, ring, rely on, amount, gold medal, money', '참고하다, 반지, 힘입다, 금액, 금메달, 돈'), chapterTitle: '借鉴',
    words: [W('借鉴', 'jièjiàn', 'to draw on experience', '참고하다', pos.verb), W('戒指', 'jièzhi', 'ring', '반지'), W('借助', 'jièzhù', 'to draw support from', '힘입다', pos.verb), W('金额', 'jīn’é', 'amount of money', '금액'), W('金牌', 'jīnpái', 'gold medal', '금메달'), W('金钱', 'jīnqián', 'money', '돈')],
    listen: [P('我们可以借鉴别人的经验。', 'Wǒmen kěyǐ jièjiàn biérén de jīngyàn.', 'We can learn from others’ experience.', '우리는 다른 사람의 경험을 참고할 수 있어요.'), P('他得到了金牌。', 'Tā dédào le jīnpái.', 'He won a gold medal.', '그는 금메달을 땄어요.')],
    builds: [build('She is wearing a gold ring.', '그녀는 금반지를 끼고 있어요.', ['她', '戴着', '金', '戒指', '。'], ['金钱', '金额'])],
    fill: fill(['这笔', null, '很大。'], ['金额'], ['金牌', '借助']),
    bubble: P('他借助字典学习。', 'Tā jièzhù zìdiǎn xuéxí.', 'He studies with the help of a dictionary.', '그는 사전의 도움을 받아 공부해요.'),
    dialogue: [A('这个项目的资金从哪里来？', 'Zhège xiàngmù de zījīn cóng nǎlǐ lái?', 'Where does this project’s funding come from?', '이 프로젝트 자금은 어디서 나와요?'), B('我们借鉴了别的城市的做法，借助政府的支持。金额不算太大，但金钱的使用要很谨慎。大家都希望能拿到金牌那样的成绩。', 'Wǒmen jièjiàn le bié de chéngshì de zuòfǎ, jièzhù zhèngfǔ de zhīchí. Jīn’é bú suàn tài dà, dàn jīnqián de shǐyòng yào hěn jǐnshèn. Dàjiā dōu xīwàng néng ná dào jīnpái nàyàng de chéngjì.', 'We drew on what other cities did and relied on government support. The amount is not very large, but the money must be spent carefully. Everyone hopes to achieve results like a gold medal.', '다른 도시의 방식을 참고했고 정부 지원에도 힘입었어요. 금액은 크지 않지만 돈은 신중하게 써야 해요. 다들 금메달 같은 성과를 내고 싶어 해요.')],
    q: g('How is the money to be used?', '돈은 어떻게 써야 하나요?'),
    speaks: [speak(['我们要借鉴成功经验。'], 'Wǒmen yào jièjiàn chénggōng jīngyàn.', 'We should draw on successful experience.', '우리는 성공 경험을 참고해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('借鉴', 'to draw on experience', '참고하다'), N('戒指', 'ring', '반지'), N('借助', 'to draw support from', '힘입다'), N('金额', 'amount of money', '금액'), N('金牌', 'gold medal', '금메달'), N('金钱', 'money', '돈')] }] },

  /* 118 */ { week: 118, title: g('Finance, metal, gold, exhaust, furthermore, progress', '금융, 금속, 금, 다하다, 나아가, 진도'), chapterTitle: '金融',
    words: [W('金融', 'jīnróng', 'banking; finance', '금융'), W('金属', 'jīnshǔ', 'metal', '금속'), W('金子', 'jīnzi', 'gold', '금'), W('尽', 'jìn', 'to use up; to do one’s utmost', '다하다', pos.verb), W('进而', 'jìn’ér', 'and then; thereby', '나아가', pos.conj), W('进度', 'jìndù', 'rate of progress', '진도')],
    listen: [P('金融行业发展很快。', 'Jīnróng hángyè fāzhǎn hěn kuài.', 'The finance industry is developing fast.', '금융업은 아주 빠르게 발전하고 있어요.'), P('这块金属很重。', 'Zhè kuài jīnshǔ hěn zhòng.', 'This piece of metal is very heavy.', '이 금속은 아주 무거워요.')],
    builds: [build('Gold is a precious metal.', '금은 귀한 금속이에요.', ['金子', '是', '一种', '贵重', '金属', '。'], ['尽', '进度'])],
    fill: fill(['我们要', null, '全力完成任务。'], ['尽'], ['进度', '金属']),
    bubble: P('工程进度很快。', 'Gōngchéng jìndù hěn kuài.', 'The project is progressing quickly.', '공사 진도가 아주 빨라요.'),
    dialogue: [A('这次改革的进度怎么样？', 'Zhè cì gǎigé de jìndù zěnmeyàng?', 'How is the progress of this reform?', '이번 개혁 진도는 어때요?'), B('金融部门先试点，进而推广到其他行业。我们尽力保证进度。金属和金子的价格也会影响结果。', 'Jīnróng bùmén xiān shìdiǎn, jìn’ér tuīguǎng dào qítā hángyè. Wǒmen jìnlì bǎozhèng jìndù. Jīnshǔ hé jīnzi de jiàgé yě huì yǐngxiǎng jiéguǒ.', 'The finance department pilots it first and then extends it to other industries. We will do our utmost to keep the progress on schedule. The prices of metals and gold also affect the results.', '금융 부문이 먼저 시범 운영하고 나서 다른 업종으로 넓혀요. 진도를 지키도록 최선을 다할게요. 금속과 금 가격도 결과에 영향을 줘요.')],
    q: g('Which department pilots the reform first?', '개혁은 어느 부문이 먼저 시범 운영하나요?'),
    speaks: [speak(['我们要尽快推进进度。'], 'Wǒmen yào jǐnkuài tuījìn jìndù.', 'We must advance the progress as quickly as possible.', '진도를 가능한 한 빨리 밀어붙여야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('金融', 'banking; finance', '금융'), N('金属', 'metal', '금속'), N('金子', 'gold', '금'), N('尽', 'to use up; to do one’s utmost', '다하다'), N('进而', 'and then; thereby', '나아가'), N('进度', 'rate of progress', '진도')] }] },

  /* 119 */ { week: 119, title: g('Evolve, recently, nearsighted, progress, exquisite, accurate', '진화하다, 최근, 근시의, 진전, 정교한, 정확한'), chapterTitle: '进化',
    words: [W('进化', 'jìnhuà', 'to evolve', '진화하다', pos.verb), W('近来', 'jìnlái', 'recently; lately', '최근'), W('近视', 'jìnshì', 'nearsighted', '근시의', pos.adj), W('进展', 'jìnzhǎn', 'to make progress', '진전하다', pos.verb), W('精美', 'jīngměi', 'exquisite', '정교한', pos.adj), W('精确', 'jīngquè', 'accurate; precise', '정확한', pos.adj)],
    listen: [P('人类是从动物进化来的。', 'Rénlèi shì cóng dòngwù jìnhuà lái de.', 'Humans evolved from animals.', '인류는 동물에서 진화했어요.'), P('他近来近视加深了。', 'Tā jìnlái jìnshì jiāshēn le.', 'His nearsightedness has worsened recently.', '그는 최근 근시가 심해졌어요.')],
    builds: [build('This tool is very accurate.', '이 도구는 아주 정확해요.', ['这个', '工具', '很', '精确', '。'], ['精美', '近视'])],
    fill: fill(['这件工艺品非常', null, '。'], ['精美'], ['进展', '近视']),
    bubble: P('研究进展得很顺利。', 'Yánjiū jìnzhǎn de hěn shùnlì.', 'The research is progressing smoothly.', '연구가 순조롭게 진전되고 있어요.'),
    dialogue: [A('你们的实验最近有进展吗？', 'Nǐmen de shíyàn zuìjìn yǒu jìnzhǎn ma?', 'Has your experiment made any progress recently?', '실험에 최근 진전이 있어요?'), B('有的。近来我们在观察细胞进化，设备很精确，但是我有点近视，看数据要戴眼镜。精美的图表也让结果更清楚了。', 'Yǒu de. Jìnlái wǒmen zài guānchá xìbāo jìnhuà, shèbèi hěn jīngquè, dànshì wǒ yǒudiǎn jìnshì, kàn shùjù yào dài yǎnjìng. Jīngměi de túbiǎo yě ràng jiéguǒ gèng qīngchu le.', 'Yes. Lately we have been observing how cells evolve. The equipment is very accurate, but I am a bit nearsighted and need glasses to read the data. The exquisite charts also made the results clearer.', '있어요. 최근에 세포의 진화를 관찰하고 있어요. 장비는 아주 정확한데 저는 근시라서 데이터 볼 때 안경을 써야 해요. 정교한 도표 덕분에 결과가 더 분명해졌어요.')],
    q: g('What do they observe?', '그들은 무엇을 관찰하나요?'),
    speaks: [speak(['这件作品做得很精美。'], 'Zhè jiàn zuòpǐn zuò de hěn jīngměi.', 'This work is very exquisitely made.', '이 작품은 아주 정교하게 만들어졌어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('进化', 'to evolve', '진화하다'), N('近来', 'recently; lately', '최근'), N('近视', 'nearsighted', '근시의'), N('进展', 'to make progress', '진전하다'), N('精美', 'exquisite', '정교한'), N('精确', 'accurate; precise', '정확한')] }] },

  /* 120 */ { week: 120, title: g('Astonishing, do business, be proficient, meticulous, surprised, exquisite', '놀라운, 장사하다, 정통하다, 정성 들인, 놀란, 정교한'), chapterTitle: '惊人',
    words: [W('惊人', 'jīngrén', 'astonishing', '놀라운', pos.adj), W('经商', 'jīngshāng', 'to do business', '장사하다', pos.verb), W('精通', 'jīngtōng', 'to be proficient in', '정통하다', pos.verb), W('精心', 'jīngxīn', 'with great care', '정성 들인', pos.adv), W('惊讶', 'jīngyà', 'amazed; astonished', '놀란', pos.adj), W('精致', 'jīngzhì', 'exquisite; finely made', '정교한', pos.adj)],
    listen: [P('他的进步非常惊人。', 'Tā de jìnbù fēicháng jīngrén.', 'His progress is astonishing.', '그의 발전은 정말 놀라워요.'), P('她很精通外语。', 'Tā hěn jīngtōng wàiyǔ.', 'She is proficient in foreign languages.', '그녀는 외국어에 능통해요.')],
    builds: [build('She carefully packed the gift.', '그녀는 정성껏 선물을 포장했어요.', ['她', '精心', '包装', '了', '礼物', '。'], ['惊讶', '精致'])],
    fill: fill(['这只杯子很', null, '。'], ['精致'], ['惊讶', '经商']),
    bubble: P('我很惊讶他会说日语。', 'Wǒ hěn jīngyà tā huì shuō Rìyǔ.', 'I am surprised that he can speak Japanese.', '그가 일본어를 할 줄 안다니 놀랐어요.'),
    dialogue: [A('你父亲是做什么的？', 'Nǐ fùqin shì zuò shénme de?', 'What does your father do?', '아버지는 무슨 일을 하세요?'), B('他经商多年，精通市场。他做的精致的礼盒卖得很好，销量惊人。我第一次看到的时候也很惊讶，他是精心设计每一个细节的。', 'Tā jīngshāng duōnián, jīngtōng shìchǎng. Tā zuò de jīngzhì de lǐhé mài de hěn hǎo, xiāoliàng jīngrén. Wǒ dì yī cì kàndào de shíhou yě hěn jīngyà, tā shì jīngxīn shèjì měi yí ge xìjié de.', 'He has done business for many years and knows the market well. The exquisite gift boxes he makes sell very well, and the sales volume is astonishing. When I first saw them I was also surprised, because he designs every detail with great care.', '수년간 장사를 해서 시장을 잘 알아요. 그가 만드는 정교한 선물 상자가 잘 팔리고 판매량도 놀라워요. 처음 봤을 때도 놀랐는데, 모든 세부를 정성껏 디자인해요.')],
    q: g('What does the father sell?', '아버지는 무엇을 팔았나요?'),
    speaks: [speak(['他的字写得很精致。'], 'Tā de zì xiě de hěn jīngzhì.', 'His handwriting is very refined.', '그의 글씨는 아주 정교해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('惊人', 'astonishing', '놀라운'), N('经商', 'to do business', '장사하다'), N('精通', 'to be proficient in', '정통하다'), N('精心', 'with great care', '정성 들인'), N('惊讶', 'amazed; astonished', '놀란'), N('精致', 'exquisite; finely made', '정교한')] }] },
];
