// HSK 6 exam prep, part R: lessons 171–180 (HSK 3.0 Level 6, words 4621–4680 in list order).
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
export const HSK6R: Lesson[] = [
  /* 171 */ { week: 171, title: g('Inspire, revelation, notice, origin, atmosphere, gas', '깨우치다, 시사점, 공고, 기원, 분위기, 기체'), chapterTitle: '启发',
    words: [W('启发', 'qǐfā', 'to inspire; to enlighten', '깨우치다', pos.verb), W('启示', 'qǐshì', 'revelation; lesson', '시사점, 깨달음'), W('启事', 'qǐshì', 'notice; announcement', '공고'), W('起源', 'qǐyuán', 'origin; to originate', '기원'), W('气氛', 'qìfēn', 'atmosphere; mood', '분위기'), W('气体', 'qìtǐ', 'gas', '기체')],
    listen: [P('这本书给了我很大的启发。', 'Zhè běn shū gěi le wǒ hěn dà de qǐfā.', 'This book inspired me a lot.', '이 책은 저에게 큰 깨우침을 줬어요.'), P('门口贴了一张启事。', 'Ménkǒu tiē le yì zhāng qǐshì.', 'A notice is posted at the door.', '입구에 공고가 한 장 붙어 있어요.')],
    builds: [build('The party atmosphere is very lively.', '파티 분위기가 아주 활기차요.', ['晚会', '的', '气氛', '很', '热闹', '。'], ['气体', '起源'])],
    fill: fill(['这个节日的', null, '很早。'], ['起源'], ['启事', '气体']),
    bubble: P('这件事给我们一个启示。', 'Zhè jiàn shì gěi wǒmen yí ge qǐshì.', 'This gives us a lesson.', '이 일은 우리에게 시사점을 줘요.'),
    dialogue: [A('今天的科学课讲什么？', 'Jīntiān de kēxué kè jiǎng shénme?', 'What is today’s science class about?', '오늘 과학 수업은 뭐에 관한 거예요?'), B('讲气体和生命的起源。老师讲得很生动，课堂气氛特别好，我受到了很多启发。', 'Jiǎng qìtǐ hé shēngmìng de qǐyuán. Lǎoshī jiǎng de hěn shēngdòng, kètáng qìfēn tèbié hǎo, wǒ shòudào le hěn duō qǐfā.', 'Gases and the origin of life. The teacher explained it vividly, the class atmosphere was great, and I learned a lot.', '기체와 생명의 기원이요. 선생님이 생생하게 설명해 주셔서 수업 분위기가 아주 좋았고, 많이 깨달았어요.')],
    q: g('What was the class atmosphere like?', '수업 분위기는 어땠나요?'),
    speaks: [speak(['这里的气氛很好。'], 'Zhèlǐ de qìfēn hěn hǎo.', 'The atmosphere here is nice.', '여기 분위기가 좋아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('启发', 'to inspire; to enlighten', '깨우치다'), N('启示', 'revelation; lesson', '시사점, 깨달음'), N('启事', 'notice; announcement', '공고'), N('起源', 'origin; to originate', '기원'), N('气氛', 'atmosphere; mood', '분위기'), N('气体', 'gas', '기체')] }] },

  /* 172 */ { week: 172, title: g('Smell, poise, appropriate, just right, exactly, lead by the hand', '냄새, 기품, 적절한, 마침, 바로, 이끌다'), chapterTitle: '气味',
    words: [W('气味', 'qìwèi', 'smell; odor', '냄새'), W('气质', 'qìzhì', 'temperament; poise', '기품'), W('恰当', 'qiàdàng', 'appropriate', '적절한', pos.adj), W('恰好', 'qiàhǎo', 'just right; by coincidence', '마침', pos.adv), W('恰恰', 'qiàqià', 'exactly; just', '바로, 꼭', pos.adv), W('牵', 'qiān', 'to lead by the hand', '이끌다, 잡아끌다', pos.verb)],
    listen: [P('厨房里有一股奇怪的气味。', 'Chúfáng lǐ yǒu yì gǔ qíguài de qìwèi.', 'There is a strange smell in the kitchen.', '부엌에서 이상한 냄새가 나요.'), P('她的气质很好。', 'Tā de qìzhì hěn hǎo.', 'She has a lot of poise.', '그녀는 기품이 있어요.')],
    builds: [build('I happened to be at home.', '마침 저는 집에 있었어요.', ['我', '恰好', '在', '家', '。'], ['恰当', '气味'])],
    fill: fill(['这个词用得不太', null, '。'], ['恰当'], ['恰恰', '气质']),
    bubble: P('妈妈牵着孩子过马路。', 'Māma qiān zhe háizi guò mǎlù.', 'The mother leads the child across the road by the hand.', '엄마가 아이 손을 잡고 길을 건너요.'),
    dialogue: [A('你觉得他说得对吗？', 'Nǐ juéde tā shuō de duì ma?', 'Do you think he is right?', '그 사람 말이 맞는 것 같아요?'), B('恰恰相反。他的例子不恰当，结论也错了。不过他恰好提醒了我一件事。', 'Qiàqià xiāngfǎn. Tā de lìzi bù qiàdàng, jiélùn yě cuò le. Búguò tā qiàhǎo tíxǐng le wǒ yí jiàn shì.', 'Quite the opposite. His example is not appropriate, and his conclusion is wrong. But he happened to remind me of something.', '정반대예요. 예가 적절하지 않고 결론도 틀렸어요. 그래도 마침 한 가지를 일깨워 줬어요.')],
    q: g('What does B think of his example?', 'B는 그의 예를 어떻게 생각하나요?'),
    speaks: [speak(['这种气味很好闻。'], 'Zhè zhǒng qìwèi hěn hǎowén.', 'This smell is pleasant.', '이 냄새는 좋아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('气味', 'smell; odor', '냄새'), N('气质', 'temperament; poise', '기품'), N('恰当', 'appropriate', '적절한'), N('恰好', 'just right; by coincidence', '마침'), N('恰恰', 'exactly; just', '바로, 꼭'), N('牵', 'to lead by the hand', '이끌다, 잡아끌다')] }] },

  /* 173 */ { week: 173, title: g('Every household, modest, prospects, potential, early stage, precondition', '집집마다, 겸손한, 전망, 잠재력, 초기, 전제'), chapterTitle: '千家万户',
    words: [W('千家万户', 'qiānjiā-wànhù', 'every household', '집집마다'), W('谦虚', 'qiānxū', 'modest', '겸손한', pos.adj), W('前景', 'qiánjǐng', 'prospects; outlook', '전망'), W('潜力', 'qiánlì', 'potential', '잠재력'), W('前期', 'qiánqī', 'early stage', '초기'), W('前提', 'qiántí', 'precondition', '전제')],
    listen: [P('他是个很谦虚的人。', 'Tā shì ge hěn qiānxū de rén.', 'He is a very modest person.', '그는 아주 겸손한 사람이에요.'), P('这个行业的前景很好。', 'Zhège hángyè de qiánjǐng hěn hǎo.', 'This industry has good prospects.', '이 업계는 전망이 좋아요.')],
    builds: [build('This child has great potential.', '이 아이는 잠재력이 커요.', ['这个', '孩子', '很', '有', '潜力', '。'], ['前期', '谦虚'])],
    fill: fill(['健康是工作的', null, '。'], ['前提'], ['前景', '潜力']),
    bubble: P('网络已经进入千家万户。', 'Wǎngluò yǐjīng jìnrù qiānjiā-wànhù.', 'The internet has reached every household.', '인터넷은 이미 집집마다 들어갔어요.'),
    dialogue: [A('新项目进展得怎么样？', 'Xīn xiàngmù jìnzhǎn de zěnmeyàng?', 'How is the new project going?', '새 프로젝트는 어떻게 진행되고 있어요?'), B('前期准备做完了。市场前景不错，前提是我们要按时完成。', 'Qiánqī zhǔnbèi zuò wán le. Shìchǎng qiánjǐng búcuò, qiántí shì wǒmen yào ànshí wánchéng.', 'The early preparation is done. The market outlook is good, provided we finish on time.', '초기 준비는 끝났어요. 시장 전망이 좋은데, 제때 끝내는 게 전제예요.')],
    q: g('What is the precondition B mentions?', 'B가 말한 전제는 무엇인가요?'),
    speaks: [speak(['谢谢，您太谦虚了。'], 'Xièxie, nín tài qiānxū le.', 'Thank you, you are too modest.', '감사해요. 너무 겸손하세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('千家万户', 'every household', '집집마다'), N('谦虚', 'modest', '겸손한'), N('前景', 'prospects; outlook', '전망'), N('潜力', 'potential', '잠재력'), N('前期', 'early stage', '초기'), N('前提', 'precondition', '전제')] }] },

  /* 174 */ { week: 174, title: g('The former, gun, wall, strengthen, sturdy, force', '전자, 총, 벽, 강화하다, 튼튼한, 강요하다'), chapterTitle: '前者',
    words: [W('前者', 'qiánzhě', 'the former', '전자'), W('枪', 'qiāng', 'gun', '총'), W('墙壁', 'qiángbì', 'wall', '벽'), W('强化', 'qiánghuà', 'to strengthen', '강화하다', pos.verb), W('强壮', 'qiángzhuàng', 'strong; sturdy', '튼튼한', pos.adj), W('强迫', 'qiǎngpò', 'to force', '강요하다', pos.verb)],
    listen: [P('墙壁上挂着一幅画。', 'Qiángbì shang guà zhe yì fú huà.', 'A painting hangs on the wall.', '벽에 그림이 한 폭 걸려 있어요.'), P('他的身体很强壮。', 'Tā de shēntǐ hěn qiángzhuàng.', 'He is very strong.', '그는 몸이 아주 튼튼해요.')],
    builds: [build('Do not force him to eat.', '그에게 억지로 먹게 하지 마세요.', ['不要', '强迫', '他', '吃饭', '。'], ['枪', '前者'])],
    fill: fill(['我们要', null, '安全管理。'], ['强化'], ['强壮', '墙壁']),
    bubble: P('警察手里拿着枪。', 'Jǐngchá shǒu lǐ ná zhe qiāng.', 'The police officer is holding a gun.', '경찰이 손에 총을 들고 있어요.'),
    dialogue: [A('苹果和香蕉，你选哪个？', 'Píngguǒ hé xiāngjiāo, nǐ xuǎn nǎ ge?', 'Apples or bananas, which do you choose?', '사과랑 바나나 중에 뭘 골라요?'), B('我选前者。医生说多吃水果能让身体强壮，但他不强迫我吃不喜欢的东西。', 'Wǒ xuǎn qiánzhě. Yīshēng shuō duō chī shuǐguǒ néng ràng shēntǐ qiángzhuàng, dàn tā bù qiǎngpò wǒ chī bù xǐhuan de dōngxi.', 'I choose the former. The doctor says eating more fruit makes you strong, but he does not force me to eat things I dislike.', '전자요. 의사 선생님이 과일을 많이 먹으면 몸이 튼튼해진다고 했지만, 싫어하는 건 억지로 먹으라고 하지 않아요.')],
    q: g('Which fruit does B choose?', 'B는 어떤 과일을 고르나요?'),
    speaks: [speak(['墙壁刚刷过。'], 'Qiángbì gāng shuā guo.', 'The wall was just painted.', '벽을 방금 칠했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('前者', 'the former', '전자'), N('枪', 'gun', '총'), N('墙壁', 'wall', '벽'), N('强化', 'to strengthen', '강화하다'), N('强壮', 'strong; sturdy', '튼튼한'), N('强迫', 'to force', '강요하다')] }] },

  /* 175 */ { week: 175, title: g('Look, bridge, ingenious, practical, close, relatives', '보다, 교량, 교묘한, 실질적인, 친밀한, 친족'), chapterTitle: '瞧',
    words: [W('瞧', 'qiáo', 'to look at', '보다', pos.verb), W('桥梁', 'qiáoliáng', 'bridge; link', '교량, 다리'), W('巧妙', 'qiǎomiào', 'ingenious; clever', '교묘한', pos.adj), W('切实', 'qièshí', 'practical; earnest', '실질적인', pos.adj), W('亲密', 'qīnmì', 'intimate; close', '친밀한', pos.adj), W('亲属', 'qīnshǔ', 'relatives', '친족')],
    listen: [P('你瞧，下雪了！', 'Nǐ qiáo, xià xuě le!', 'Look, it is snowing!', '저것 봐요, 눈이 와요!'), P('他们是亲密的朋友。', 'Tāmen shì qīnmì de péngyou.', 'They are close friends.', '그들은 친한 친구예요.')],
    builds: [build('This plan is very clever.', '이 방법은 아주 교묘해요.', ['这个', '办法', '很', '巧妙', '。'], ['亲属', '瞧'])],
    fill: fill(['我们要采取', null, '的措施。'], ['切实'], ['亲密', '桥梁']),
    bubble: P('语言是沟通的桥梁。', 'Yǔyán shì gōutōng de qiáoliáng.', 'Language is a bridge for communication.', '언어는 소통의 다리예요.'),
    dialogue: [A('参加婚礼的都是谁？', 'Cānjiā hūnlǐ de dōu shì shéi?', 'Who is coming to the wedding?', '결혼식에 누가 와요?'), B('主要是亲属和亲密的朋友。你瞧，那位就是我舅舅。', 'Zhǔyào shì qīnshǔ hé qīnmì de péngyou. Nǐ qiáo, nà wèi jiù shì wǒ jiùjiu.', 'Mostly relatives and close friends. Look, that is my uncle.', '주로 친척이랑 친한 친구들이에요. 저기 보세요, 저분이 우리 외삼촌이에요.')],
    q: g('Who is coming to the wedding?', '결혼식에는 누가 오나요?'),
    speaks: [speak(['快来瞧瞧！'], 'Kuài lái qiáoqiao!', 'Come and have a look!', '빨리 와서 봐요!')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('瞧', 'to look at', '보다'), N('桥梁', 'bridge; link', '교량, 다리'), N('巧妙', 'ingenious; clever', '교묘한'), N('切实', 'practical; earnest', '실질적인'), N('亲密', 'intimate; close', '친밀한'), N('亲属', 'relatives', '친족')] }] },

  /* 176 */ { week: 176, title: g('Hardworking, clear, early morning, youth, adolescence, light', '부지런한, 맑은, 이른 아침, 청춘, 사춘기, 담백한'), chapterTitle: '勤劳',
    words: [W('勤劳', 'qínláo', 'hardworking', '부지런한', pos.adj), W('清', 'qīng', 'clear; clean', '맑은', pos.adj), W('清晨', 'qīngchén', 'early morning', '이른 아침'), W('青春', 'qīngchūn', 'youth', '청춘'), W('青春期', 'qīngchūnqī', 'adolescence', '사춘기'), W('清淡', 'qīngdàn', 'light (food)', '담백한', pos.adj)],
    listen: [P('农民们都很勤劳。', 'Nóngmínmen dōu hěn qínláo.', 'The farmers are all hardworking.', '농부들은 모두 부지런해요.'), P('清晨的空气很新鲜。', 'Qīngchén de kōngqì hěn xīnxiān.', 'The early morning air is fresh.', '이른 아침 공기는 아주 상쾌해요.')],
    builds: [build('I like to eat light food.', '저는 담백한 음식을 좋아해요.', ['我', '喜欢', '吃', '清淡', '的', '菜', '。'], ['青春', '勤劳'])],
    fill: fill(['孩子到了', null, '，脾气变了。'], ['青春期'], ['清晨', '青春']),
    bubble: P('这里的河水很清。', 'Zhèlǐ de héshuǐ hěn qīng.', 'The river water here is clear.', '이곳 강물은 아주 맑아요.'),
    dialogue: [A('你每天几点起床？', 'Nǐ měi tiān jǐ diǎn qǐchuáng?', 'What time do you get up every day?', '매일 몇 시에 일어나요?'), B('清晨五点。我妈妈很勤劳，每天早起做饭，菜都很清淡。', 'Qīngchén wǔ diǎn. Wǒ māma hěn qínláo, měi tiān zǎo qǐ zuò fàn, cài dōu hěn qīngdàn.', 'At five in the morning. My mother is very hardworking; she gets up early every day to cook, and the food is always light.', '새벽 다섯 시요. 우리 엄마는 아주 부지런해서 매일 일찍 일어나 밥을 하세요. 음식이 다 담백해요.')],
    q: g('What is B’s mother like?', 'B의 엄마는 어떤 분인가요?'),
    speaks: [speak(['青春只有一次。'], 'Qīngchūn zhǐ yǒu yí cì.', 'Youth comes only once.', '청춘은 한 번뿐이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('勤劳', 'hardworking', '부지런한'), N('清', 'clear; clean', '맑은'), N('清晨', 'early morning', '이른 아침'), N('青春', 'youth', '청춘'), N('青春期', 'adolescence', '사춘기'), N('清淡', 'light (food)', '담백한')] }] },

  /* 177 */ { week: 177, title: g('Clean, tidy up, sweep, listen closely, wash, distinct', '청결한, 정리하다, 청소하다, 경청하다, 세척하다, 뚜렷한'), chapterTitle: '清洁',
    words: [W('清洁', 'qīngjié', 'clean', '청결한', pos.adj), W('清理', 'qīnglǐ', 'to tidy up; to clear', '정리하다', pos.verb), W('清扫', 'qīngsǎo', 'to sweep clean', '청소하다', pos.verb), W('倾听', 'qīngtīng', 'to listen attentively', '경청하다', pos.verb), W('清洗', 'qīngxǐ', 'to wash; to clean', '세척하다', pos.verb), W('清晰', 'qīngxī', 'clear; distinct', '뚜렷한', pos.adj)],
    listen: [P('医院要保持清洁。', 'Yīyuàn yào bǎochí qīngjié.', 'A hospital must be kept clean.', '병원은 청결을 유지해야 해요.'), P('他的声音很清晰。', 'Tā de shēngyīn hěn qīngxī.', 'His voice is very clear.', '그의 목소리는 아주 또렷해요.')],
    builds: [build('Please wash the vegetables first.', '채소를 먼저 씻어 주세요.', ['请', '先', '清洗', '蔬菜', '。'], ['倾听', '清扫'])],
    fill: fill(['好的老师会认真', null, '学生的想法。'], ['倾听'], ['清理', '清洁']),
    bubble: P('我们周末一起清扫房间。', 'Wǒmen zhōumò yìqǐ qīngsǎo fángjiān.', 'We clean the room together on weekends.', '우리는 주말에 같이 방을 청소해요.'),
    dialogue: [A('仓库好乱，怎么办？', 'Cāngkù hǎo luàn, zěnme bàn?', 'The storeroom is a mess. What should we do?', '창고가 너무 엉망이에요. 어떡해요?'), B('我们先清理旧东西，再清扫地面，最后把架子清洗一下。', 'Wǒmen xiān qīnglǐ jiù dōngxi, zài qīngsǎo dìmiàn, zuìhòu bǎ jiàzi qīngxǐ yíxià.', 'First we clear out the old things, then sweep the floor, and finally wash the shelves.', '먼저 오래된 물건을 정리하고, 바닥을 쓸고, 마지막으로 선반을 닦아요.')],
    q: g('What will they do last?', '마지막으로 무엇을 하나요?'),
    speaks: [speak(['谢谢你耐心倾听。'], 'Xièxie nǐ nàixīn qīngtīng.', 'Thank you for listening patiently.', '참을성 있게 들어 줘서 고마워요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('清洁', 'clean', '청결한'), N('清理', 'to tidy up; to clear', '정리하다'), N('清扫', 'to sweep clean', '청소하다'), N('倾听', 'to listen attentively', '경청하다'), N('清洗', 'to wash; to clean', '세척하다'), N('清晰', 'clear; distinct', '뚜렷한')] }] },

  /* 178 */ { week: 178, title: g('Tendency, sober, plot, sunny, situation, seek', '경향, 정신이 맑은, 줄거리, 화창한, 상황, 구하다'), chapterTitle: '倾向',
    words: [W('倾向', 'qīngxiàng', 'tendency; to lean toward', '경향', pos.verb), W('清醒', 'qīngxǐng', 'clear-headed; sober', '정신이 맑은', pos.adj), W('情节', 'qíngjié', 'plot', '줄거리'), W('晴朗', 'qínglǎng', 'sunny and cloudless', '화창한', pos.adj), W('情形', 'qíngxing', 'situation', '상황'), W('求', 'qiú', 'to seek; to ask for', '구하다, 부탁하다', pos.verb)],
    listen: [P('今天天气晴朗。', 'Jīntiān tiānqì qínglǎng.', 'It is sunny and clear today.', '오늘은 날씨가 화창해요.'), P('这部电影的情节很简单。', 'Zhè bù diànyǐng de qíngjié hěn jiǎndān.', 'This film’s plot is simple.', '이 영화는 줄거리가 단순해요.')],
    builds: [build('I tend to agree with you.', '저는 당신 의견에 동의하는 편이에요.', ['我', '倾向', '于', '同意', '你', '。'], ['清醒', '情节'])],
    fill: fill(['喝了咖啡，我变得很', null, '。'], ['清醒'], ['晴朗', '情形']),
    bubble: P('我求你帮我一个忙。', 'Wǒ qiú nǐ bāng wǒ yí ge máng.', 'I beg you to do me a favor.', '부탁 하나만 들어 주세요.'),
    dialogue: [A('当时的情形是怎样的？', 'Dāngshí de qíngxing shì zěnyàng de?', 'What was the situation at the time?', '그때 상황이 어땠어요?'), B('那天天气晴朗，他很清醒，可是突然向我求救。', 'Nà tiān tiānqì qínglǎng, tā hěn qīngxǐng, kěshì tūrán xiàng wǒ qiújiù.', 'It was sunny that day and he was clear-headed, but he suddenly called to me for help.', '그날은 날씨가 화창했고 그도 정신이 또렷했는데, 갑자기 저에게 도움을 청했어요.')],
    q: g('What was the weather like that day?', '그날 날씨는 어땠나요?'),
    speaks: [speak(['我想保持清醒。'], 'Wǒ xiǎng bǎochí qīngxǐng.', 'I want to stay clear-headed.', '정신을 맑게 유지하고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('倾向', 'tendency; to lean toward', '경향'), N('清醒', 'clear-headed; sober', '정신이 맑은'), N('情节', 'plot', '줄거리'), N('晴朗', 'sunny and cloudless', '화창한'), N('情形', 'situation', '상황'), N('求', 'to seek; to ask for', '구하다, 부탁하다')] }] },

  /* 179 */ { week: 179, title: g('Propose, call for help, job hunt, ask for help, distinguish, channel', '청혼하다, 구조를 청하다, 구직하다, 도움을 청하다, 구분하다, 경로'), chapterTitle: '求婚',
    words: [W('求婚', 'qiúhūn', 'to propose marriage', '청혼하다', pos.verb), W('求救', 'qiújiù', 'to call for help', '구조를 청하다', pos.verb), W('求职', 'qiúzhí', 'to seek a job', '구직하다', pos.verb), W('求助', 'qiúzhù', 'to ask for help', '도움을 청하다', pos.verb), W('区分', 'qūfēn', 'to distinguish', '구분하다', pos.verb), W('渠道', 'qúdào', 'channel', '경로, 채널')],
    listen: [P('他昨天向女朋友求婚了。', 'Tā zuótiān xiàng nǚpéngyou qiúhūn le.', 'He proposed to his girlfriend yesterday.', '그는 어제 여자 친구에게 청혼했어요.'), P('落水的人大声求救。', 'Luò shuǐ de rén dàshēng qiújiù.', 'The person in the water shouted for help.', '물에 빠진 사람이 큰 소리로 살려 달라고 했어요.')],
    builds: [build('Many graduates are looking for jobs.', '많은 졸업생이 구직 중이에요.', ['很多', '毕业生', '正在', '求职', '。'], ['区分', '求婚'])],
    fill: fill(['你能', null, '这两个词吗？'], ['区分'], ['渠道', '求助']),
    bubble: P('遇到困难可以向老师求助。', 'Yùdào kùnnan kěyǐ xiàng lǎoshī qiúzhù.', 'When you have trouble, you can ask the teacher for help.', '어려움이 있으면 선생님께 도움을 청하면 돼요.'),
    dialogue: [A('你是通过什么渠道找到工作的？', 'Nǐ shì tōngguò shénme qúdào zhǎodào gōngzuò de?', 'Through which channel did you find your job?', '어떤 경로로 일자리를 찾았어요?'), B('我在求职网站上投了简历，也向朋友求助过。', 'Wǒ zài qiúzhí wǎngzhàn shang tóu le jiǎnlì, yě xiàng péngyou qiúzhù guo.', 'I sent my résumé on a job-hunting site and also asked friends for help.', '구직 사이트에 이력서를 냈고, 친구들에게도 도움을 청했어요.')],
    q: g('How did B find the job?', 'B는 어떻게 일자리를 찾았나요?'),
    speaks: [speak(['他向我求婚了。'], 'Tā xiàng wǒ qiúhūn le.', 'He proposed to me.', '그가 저에게 청혼했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('求婚', 'to propose marriage', '청혼하다'), N('求救', 'to call for help', '구조를 청하다'), N('求职', 'to seek a job', '구직하다'), N('求助', 'to ask for help', '도움을 청하다'), N('区分', 'to distinguish', '구분하다'), N('渠道', 'channel', '경로, 채널')] }] },

  /* 180 */ { week: 180, title: g('Tune, marry (a wife), replace, fun, circle, whole way', '곡, 장가들다, 대체하다, 재미, 원, 전 구간'), chapterTitle: '曲',
    words: [W('曲', 'qǔ', 'song; tune', '곡'), W('娶', 'qǔ', 'to marry (a woman)', '장가들다', pos.verb), W('取代', 'qǔdài', 'to replace', '대체하다', pos.verb), W('趣味', 'qùwèi', 'fun; interest', '재미'), W('圈', 'quān', 'circle; ring', '원, 바퀴'), W('全程', 'quánchéng', 'the whole way', '전 구간')],
    listen: [P('这首曲子很好听。', 'Zhè shǒu qǔzi hěn hǎotīng.', 'This tune is lovely.', '이 곡은 정말 듣기 좋아요.'), P('他娶了一位老师。', 'Tā qǔ le yí wèi lǎoshī.', 'He married a teacher.', '그는 선생님과 결혼했어요.')],
    builds: [build('Machines cannot replace people.', '기계는 사람을 대신할 수 없어요.', ['机器', '不能', '取代', '人', '。'], ['趣味', '圈'])],
    fill: fill(['我们绕着操场跑了三', null, '。'], ['圈'], ['全程', '曲']),
    bubble: P('这本书很有趣味。', 'Zhè běn shū hěn yǒu qùwèi.', 'This book is a lot of fun.', '이 책은 아주 재미있어요.'),
    dialogue: [A('马拉松你跑完了吗？', 'Mǎlāsōng nǐ pǎo wán le ma?', 'Did you finish the marathon?', '마라톤 완주했어요?'), B('跑完了全程！路上还听了几首曲子，一点也不无聊。', 'Pǎo wán le quánchéng! Lù shang hái tīng le jǐ shǒu qǔzi, yìdiǎn yě bù wúliáo.', 'I ran the whole way! I listened to a few tunes on the way, so it was not boring at all.', '전 구간을 다 뛰었어요! 가는 동안 노래도 몇 곡 들어서 하나도 지루하지 않았어요.')],
    q: g('Did B finish the marathon?', 'B는 마라톤을 완주했나요?'),
    speaks: [speak(['我们再跑一圈吧。'], 'Wǒmen zài pǎo yì quān ba.', 'Let’s run one more lap.', '한 바퀴 더 뛰어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('曲', 'song; tune', '곡'), N('娶', 'to marry (a woman)', '장가들다'), N('取代', 'to replace', '대체하다'), N('趣味', 'fun; interest', '재미'), N('圈', 'circle; ring', '원, 바퀴'), N('全程', 'the whole way', '전 구간')] }] },
];
