// HSK 6 exam prep, part A: lessons 1–10 (HSK 3.0 Level 6, words 3601–3660 in list order).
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

export const HSK6A: Lesson[] = [
  /* 1 */ { week: 1, title: g('Bank, case, massage, hint, expensive, in vain', '강가, 사례, 마사지, 암시, 비싼, 헛되이'), chapterTitle: '岸',
    words: [W('岸', 'àn', 'bank; shore', '해안, 강가'), W('案例', 'ànlì', 'case; example', '사례'), W('按摩', 'ànmó', 'to massage', '마사지하다', pos.verb), W('暗示', 'ànshì', 'to hint; to suggest', '암시하다', pos.verb), W('昂贵', 'ángguì', 'expensive; costly', '값비싼', pos.adj), W('白白', 'báibái', 'in vain; for nothing', '헛되이', pos.adv)],
    listen: [P('我们在岸上等你。', 'Wǒmen zài àn shàng děng nǐ.', 'We will wait for you on the shore.', '우리는 해안에서 너를 기다릴게.'), P('这个案例很有代表性。', 'Zhège ànlì hěn yǒu dàibiǎoxìng.', 'This case is quite representative.', '이 사례는 매우 대표적이에요.')],
    builds: [build('This massage is expensive.', '이 마사지는 비싸요.', ['这种', '按摩', '很', '昂贵', '。'], ['暗示', '岸'])],
    fill: fill(['他讲了一个', null, '。'], ['案例'], ['岸', '暗示']),
    bubble: P('他的话暗示了什么？', 'Tā de huà ànshì le shénme?', 'What did his words hint at?', '그의 말은 무엇을 암시했나요?'),
    dialogue: [A('你的按摩怎么样？', 'Nǐ de ànmó zěnmeyàng?', 'How was your massage?', '마사지는 어땠어요?'), B('很舒服，但是有点昂贵。我是不是白白花了钱？不，我觉得很值得。', 'Hěn shūfu, dànshì yǒudiǎn ángguì. Wǒ shì bu shì báibái huā le qián? Bù, wǒ juéde hěn zhídé.', 'It felt great, but it was a bit expensive. Did I waste my money? No, I think it was worth it.', '아주 편했지만 조금 비쌌어요. 헛돈을 쓴 걸까요? 아니요, 가치가 있었다고 생각해요.')],
    q: g('What does B think about the massage?', 'B는 마사지에 대해 어떻게 생각하나요?'),
    speaks: [speak(['这次按摩很值得。'], 'Zhè cì ànmó hěn zhídé.', 'This massage was worth it.', '이번 마사지는 가치가 있었어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('岸', 'bank; shore', '해안, 강가'), N('案例', 'case; example', '사례'), N('按摩', 'to massage', '마사지하다'), N('暗示', 'to hint; to suggest', '암시하다'), N('昂贵', 'expensive; costly', '값비싼'), N('白白', 'in vain; for nothing', '헛되이')] }] },

  /* 2 */ { week: 2, title: g('White-collar worker, place, arrange, percentage point, department store, break free', '화이트칼라, 놓다, 진열하다, 퍼센트 포인트, 잡화, 벗어나다'), chapterTitle: '白领',
    words: [W('白领', 'báilǐng', 'white-collar worker', '화이트칼라 직장인'), W('摆', 'bǎi', 'to put; to arrange', '놓다, 배열하다', pos.verb), W('摆放', 'bǎifàng', 'to set up; to arrange', '진열하다', pos.verb), W('百分点', 'bǎifēndiǎn', 'percentage point', '퍼센트 포인트'), W('百货', 'bǎihuò', 'general merchandise', '잡화'), W('摆脱', 'bǎituō', 'to break free from', '벗어나다', pos.verb)],
    listen: [P('桌子上摆着几束花。', 'Zhuōzi shàng bǎi zhe jǐ shù huā.', 'Several bunches of flowers are set on the table.', '탁자 위에 꽃 몇 다발이 놓여 있어요.'), P('他想摆脱这种压力。', 'Tā xiǎng bǎituō zhè zhǒng yālì.', 'He wants to break free from this pressure.', '그는 이런 압박에서 벗어나고 싶어 해요.')],
    builds: [build('He wants to break free from the pressure.', '그는 압박에서 벗어나고 싶어 해요.', ['他', '想', '摆脱', '压力', '。'], ['摆放', '百货'])],
    fill: fill(['商场一楼是', null, '。'], ['百货'], ['白领', '摆放']),
    bubble: P('商品摆放得很整齐。', 'Shāngpǐn bǎifàng de hěn zhěngqí.', 'The goods are arranged very neatly.', '상품이 아주 깔끔하게 진열되어 있어요.'),
    dialogue: [A('你们的销售额增长了多少？', 'Nǐmen de xiāoshòu’é zēngzhǎng le duōshao?', 'How much did your sales grow?', '매출이 얼마나 늘었어요?'), B('增长了三个百分点。白领的网购多了，我们的百货部也要重新摆放商品。', 'Zēngzhǎng le sān ge bǎifēndiǎn. Báilǐng de wǎnggòu duō le, wǒmen de bǎihuòbù yě yào chóngxīn bǎifàng shāngpǐn.', 'It grew by three percentage points. White-collar online shopping increased, so our general merchandise section also needs to rearrange the goods.', '3퍼센트 포인트 늘었어요. 화이트칼라의 온라인 쇼핑이 늘어서 잡화 코너도 상품을 다시 진열해야 해요.')],
    q: g('Why must they rearrange the goods?', '왜 상품을 다시 진열해야 하나요?'),
    speaks: [speak(['我们要摆脱旧的做法。'], 'Wǒmen yào bǎituō jiù de zuòfǎ.', 'We must break away from the old way of doing things.', '우리는 옛날 방식에서 벗어나야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('白领', 'white-collar worker', '화이트칼라 직장인'), N('摆', 'to put; to arrange', '놓다, 배열하다'), N('摆放', 'to set up; to arrange', '진열하다'), N('百分点', 'percentage point', '퍼센트 포인트'), N('百货', 'general merchandise', '잡화'), N('摆脱', 'to break free from', '벗어나다')] }] },

  /* 3 */ { week: 3, title: g('Lose, visit, New Year greetings, edition, version, accompany', '지다, 방문하다, 세배하다, 판, 버전, 동반하다'), chapterTitle: '败',
    words: [W('败', 'bài', 'to lose; to be defeated', '지다', pos.verb), W('拜访', 'bàifǎng', 'to call on; to pay a visit', '방문하다', pos.verb), W('拜年', 'bàinián', 'to exchange New Year greetings', '세배하다', pos.verb), W('版', 'bǎn', 'edition; version', '판, 쇄'), W('版本', 'bǎnběn', 'version; edition', '버전, 판본'), W('伴随', 'bànsuí', 'to accompany; to follow', '동반하다', pos.verb)],
    listen: [P('我们这次败了。', 'Wǒmen zhè cì bài le.', 'We lost this time.', '이번에 우리가 졌어요.'), P('春节我去拜访老师。', 'Chūnjié wǒ qù bàifǎng lǎoshī.', 'During the Spring Festival I will visit my teacher.', '설날에 선생님을 찾아뵐 거예요.')],
    builds: [build('We went to visit the teacher.', '우리는 선생님을 찾아뵈러 갔어요.', ['我们', '去', '拜访', '老师', '。'], ['拜年', '版本'])],
    fill: fill(['这个软件的新', null, '已经发布了。'], ['版本'], ['版', '败']),
    bubble: P('大家一起拜年，很热闹。', 'Dàjiā yìqǐ bàinián, hěn rènao.', 'Everyone exchanged New Year greetings together, very lively.', '다 같이 세배하고 인사하니 아주 떠들썩해요.'),
    dialogue: [A('春节你打算做什么？', 'Chūnjié nǐ dǎsuàn zuò shénme?', 'What are you planning to do for the Spring Festival?', '설에 뭐 하실 거예요?'), B('我要去拜访朋友，然后拜年。这次家人会伴随我一起去。', 'Wǒ yào qù bàifǎng péngyou, ránhòu bàinián. Zhè cì jiārén huì bànsuí wǒ yìqǐ qù.', 'I am going to visit friends and exchange New Year greetings. This time my family will go along with me.', '친구를 찾아가 세배 인사를 할 거예요. 이번에는 가족이 함께 가요.')],
    q: g('Who is going with B?', 'B와 함께 가는 사람은 누구인가요?'),
    speaks: [speak(['祝您新年快乐，身体健康。'], 'Zhù nín xīnnián kuàilè, shēntǐ jiànkāng.', 'Wishing you a happy new year and good health.', '새해 복 많이 받으시고 건강하세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('败', 'to lose; to be defeated', '지다'), N('拜访', 'to call on; to pay a visit', '방문하다'), N('拜年', 'to exchange New Year greetings', '세배하다'), N('版', 'edition; version', '판, 쇄'), N('版本', 'version; edition', '버전, 판본'), N('伴随', 'to accompany; to follow', '동반하다')] }] },

  /* 4 */ { week: 4, title: g('Play a role, role model, baseball, keep safe, health care, keep warm', '역할을 맡다, 본보기, 야구, 보관하다, 건강 관리, 보온하다'), chapterTitle: '扮演',
    words: [W('扮演', 'bànyǎn', 'to act; to play the role of', '역할을 맡다', pos.verb), W('榜样', 'bǎngyàng', 'example; model', '본보기'), W('棒球', 'bàngqiú', 'baseball', '야구'), W('保管', 'bǎoguǎn', 'to keep safe; to take care of', '보관하다', pos.verb), W('保健', 'bǎojiàn', 'health care', '건강 관리', pos.verb), W('保暖', 'bǎonuǎn', 'to keep warm', '보온하다', pos.verb)],
    listen: [P('他在剧中扮演老师。', 'Tā zài jù zhōng bànyǎn lǎoshī.', 'He plays a teacher in the play.', '그는 극에서 선생님 역할을 해요.'), P('他是我们的好榜样。', 'Tā shì wǒmen de hǎo bǎngyàng.', 'He is a good role model for us.', '그는 우리의 좋은 본보기예요.')],
    builds: [build('He is a good role model for us.', '그는 우리에게 좋은 본보기예요.', ['他', '是', '我们', '的', '好', '榜样', '。'], ['保暖', '扮演'])],
    fill: fill(['这个孩子很喜欢', null, '。'], ['棒球'], ['保管', '榜样']),
    bubble: P('请帮我保管这把钥匙。', 'Qǐng bāng wǒ bǎoguǎn zhè bǎ yàoshi.', 'Please keep this key safe for me.', '이 열쇠를 좀 보관해 주세요.'),
    dialogue: [A('你最近身体怎么样？', 'Nǐ zuìjìn shēntǐ zěnmeyàng?', 'How have you been lately?', '요즘 몸은 어때요?'), B('我开始做保健运动，天冷了还要注意保暖。我的教练是我的榜样。', 'Wǒ kāishǐ zuò bǎojiàn yùndòng, tiān lěng le hái yào zhùyì bǎonuǎn. Wǒ de jiàoliàn shì wǒ de bǎngyàng.', 'I started health exercises, and since it is cold I have to keep warm. My coach is my role model.', '건강 운동을 시작했고, 날씨가 추워서 보온에도 신경 써요. 제 코치님이 제 본보기예요.')],
    q: g('What is B doing for health?', 'B는 건강을 위해 무엇을 하고 있나요?'),
    speaks: [speak(['请保管好你的护照。'], 'Qǐng bǎoguǎn hǎo nǐ de hùzhào.', 'Please keep your passport safe.', '여권을 잘 보관해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('扮演', 'to act; to play the role of', '역할을 맡다'), N('榜样', 'example; model', '본보기'), N('棒球', 'baseball', '야구'), N('保管', 'to keep safe; to take care of', '보관하다'), N('保健', 'health care', '건강 관리'), N('保暖', 'to keep warm', '보온하다')] }] },

  /* 5 */ { week: 5, title: g('Warranty, safeguard, explode, break out, newspapers, violence', '보증 수리, 보장하다, 터지다, 발발하다, 신문과 잡지, 폭력'), chapterTitle: '保修',
    words: [W('保修', 'bǎoxiū', 'to provide a warranty', '보증 수리하다', pos.verb), W('保障', 'bǎozhàng', 'to ensure; to guarantee', '보장하다', pos.verb), W('爆', 'bào', 'to explode; to burst', '터지다', pos.verb), W('爆发', 'bàofā', 'to break out; to erupt', '발발하다', pos.verb), W('报刊', 'bàokān', 'newspapers and periodicals', '신문과 잡지'), W('暴力', 'bàolì', 'violence; force', '폭력')],
    listen: [P('这台电脑还在保修期内。', 'Zhè tái diànnǎo hái zài bǎoxiū qī nèi.', 'This computer is still under warranty.', '이 컴퓨터는 아직 보증 기간 안이에요.'), P('这里爆发了一场冲突。', 'Zhèli bàofā le yì chǎng chōngtū.', 'A conflict broke out here.', '이곳에서 충돌이 일어났어요.')],
    builds: [build('This law protects our rights.', '이 법은 우리의 권리를 보장해요.', ['这部法律', '保障', '我们的', '权利', '。'], ['暴力', '报刊'])],
    fill: fill(['他在', null, '上看到了这条新闻。'], ['报刊'], ['暴力', '爆']),
    bubble: P('我们反对任何暴力。', 'Wǒmen fǎnduì rènhé bàolì.', 'We oppose any violence.', '우리는 어떤 폭력도 반대해요.'),
    dialogue: [A('电视坏了，还能修吗？', 'Diànshì huài le, hái néng xiū ma?', 'The TV is broken. Can it still be fixed?', 'TV가 고장 났는데 아직 고칠 수 있어요?'), B('还在保修期内，可以免费修。这个保修政策能保障你的利益，你放心。', 'Hái zài bǎoxiū qī nèi, kěyǐ miǎnfèi xiū. Zhège bǎoxiū zhèngcè néng bǎozhàng nǐ de lìyì, nǐ fàngxīn.', 'It is still under warranty, so it can be repaired for free. This warranty policy protects your interests, so please rest assured.', '아직 보증 기간이라 무료로 고칠 수 있어요. 이 보증 정책이 고객님의 이익을 지켜 주니 안심하세요.')],
    q: g('Is the repair free?', '수리는 무료인가요?'),
    speaks: [speak(['我们要防止暴力事件。'], 'Wǒmen yào fángzhǐ bàolì shìjiàn.', 'We must prevent violent incidents.', '우리는 폭력 사건을 막아야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('保修', 'to provide a warranty', '보증 수리하다'), N('保障', 'to ensure; to guarantee', '보장하다'), N('爆', 'to explode; to burst', '터지다'), N('爆发', 'to break out; to erupt', '발발하다'), N('报刊', 'newspapers and periodicals', '신문과 잡지'), N('暴力', 'violence; force', '폭력')] }] },

  /* 6 */ { week: 6, title: g('Expose, newspaper office, explosion, pessimistic, tragedy, sad', '드러나다, 신문사, 폭발, 비관적인, 비극, 슬픈'), chapterTitle: '暴露',
    words: [W('暴露', 'bàolù', 'to expose; to reveal', '드러내다', pos.verb), W('报社', 'bàoshè', 'newspaper office', '신문사'), W('爆炸', 'bàozhà', 'to explode; to blow up', '폭발하다', pos.verb), W('悲观', 'bēiguān', 'pessimistic', '비관적인', pos.adj), W('悲剧', 'bēijù', 'tragedy', '비극'), W('悲伤', 'bēishāng', 'sad; sorrowful', '슬픈', pos.adj)],
    listen: [P('他的缺点暴露了。', 'Tā de quēdiǎn bàolù le.', 'His weaknesses were exposed.', '그의 단점이 드러났어요.'), P('这是一场悲剧。', 'Zhè shì yì chǎng bēijù.', 'This is a tragedy.', '이것은 비극이에요.')],
    builds: [build('He is too pessimistic about the future.', '그는 미래에 대해 너무 비관적이에요.', ['他', '对未来', '太', '悲观', '了', '。'], ['爆炸', '报社'])],
    fill: fill(['那家', null, '的记者写了这篇文章。'], ['报社'], ['爆炸', '悲伤']),
    bubble: P('听到这个消息，她很悲伤。', 'Tīngdào zhège xiāoxi, tā hěn bēishāng.', 'Hearing this news, she was very sad.', '이 소식을 듣고 그녀는 매우 슬펐어요.'),
    dialogue: [A('你看了昨天的新闻吗？', 'Nǐ kàn le zuótiān de xīnwén ma?', 'Did you see yesterday’s news?', '어제 뉴스 보셨어요?'), B('看了，一家工厂发生了爆炸，真是悲剧。事情暴露后，报社都在追踪。我不想太悲观，但心里很悲伤。', 'Kàn le, yì jiā gōngchǎng fāshēng le bàozhà, zhēn shi bēijù. Shìqing bàolù hòu, bàoshè dōu zài zhuīzōng. Wǒ bù xiǎng tài bēiguān, dàn xīnlǐ hěn bēishāng.', 'Yes, a factory exploded. It was truly a tragedy. After the facts came out, newspaper offices have all been following up. I do not want to be too pessimistic, but I feel very sad.', '네, 공장에서 폭발이 있었어요. 정말 비극이에요. 사실이 드러난 뒤 신문사들이 모두 추적하고 있어요. 너무 비관하고 싶지는 않지만 마음이 아파요.')],
    q: g('What happened at the factory?', '공장에서 무슨 일이 있었나요?'),
    speaks: [speak(['请不要太悲观。'], 'Qǐng bù yào tài bēiguān.', 'Please do not be too pessimistic.', '너무 비관하지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('暴露', 'to expose; to reveal', '드러내다'), N('报社', 'newspaper office', '신문사'), N('爆炸', 'to explode; to blow up', '폭발하다'), N('悲观', 'pessimistic', '비관적인'), N('悲剧', 'tragedy', '비극'), N('悲伤', 'sad; sorrowful', '슬픈')] }] },

  /* 7 */ { week: 7, title: g('North Pole, North America, passive, forced, vest, spare', '북극, 북미, 수동적인, 어쩔 수 없이, 조끼, 여분의'), chapterTitle: '北极',
    words: [W('北极', 'běijí', 'the North Pole; the Arctic', '북극'), W('北美洲', 'Běiměizhōu', 'North America', '북미'), W('被动', 'bèidòng', 'passive', '수동적인', pos.adj), W('被迫', 'bèipò', 'to be compelled; to be forced', '어쩔 수 없이 ~하다', pos.verb), W('背心', 'bèixīn', 'vest; tank top', '조끼, 나시'), W('备用', 'bèiyòng', 'to keep in reserve; spare', '여분의', pos.verb)],
    listen: [P('北极的气温很低。', 'Běijí de qìwēn hěn dī.', 'The temperature at the North Pole is very low.', '북극의 기온은 매우 낮아요.'), P('他被迫离开了公司。', 'Tā bèipò líkāi le gōngsī.', 'He was forced to leave the company.', '그는 어쩔 수 없이 회사를 떠났어요.')],
    builds: [build('She was passive in the meeting.', '그녀는 회의에서 소극적이었어요.', ['她', '在会上', '很', '被动', '。'], ['北极', '备用'])],
    fill: fill(['我们准备了一个', null, '电源。'], ['备用'], ['背心', '北美洲']),
    bubble: P('背心在夏天很舒服。', 'Bèixīn zài xiàtiān hěn shūfu.', 'A tank top is very comfortable in summer.', '나시는 여름에 아주 편해요.'),
    dialogue: [A('你要去北美洲出差吗？', 'Nǐ yào qù Běiměizhōu chūchāi ma?', 'Are you going on a business trip to North America?', '북미로 출장 가세요?'), B('是的，公司被迫安排了这次行程。我会带一件背心和备用的衣服，北极那边可能很冷。', 'Shì de, gōngsī bèipò ānpái le zhè cì xíngchéng. Wǒ huì dài yí jiàn bèixīn hé bèiyòng de yīfu, Běijí nàbian kěnéng hěn lěng.', 'Yes, the company was forced to arrange this trip. I will bring a vest and spare clothes, because it may be very cold near the North Pole.', '네, 회사가 어쩔 수 없이 이번 일정을 잡았어요. 조끼와 여분의 옷을 챙길 거예요. 북극 쪽은 아주 추울지도 몰라요.')],
    q: g('What will B bring?', 'B는 무엇을 가져갈 건가요?'),
    speaks: [speak(['请把备用钥匙放在这里。'], 'Qǐng bǎ bèiyòng yàoshi fàng zài zhèli.', 'Please put the spare key here.', '여분의 열쇠는 여기에 놓아 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('北极', 'the North Pole; the Arctic', '북극'), N('北美洲', 'North America', '북미'), N('被动', 'passive', '수동적인'), N('被迫', 'to be compelled; to be forced', '어쩔 수 없이 ~하다'), N('背心', 'vest; tank top', '조끼, 나시'), N('备用', 'to keep in reserve; spare', '여분의')] }] },

  /* 8 */ { week: 8, title: g('Multiply, run, instinct, itself, native land, force', '배가되다, 달리다, 본능, 그 자체, 본토, 강요하다'), chapterTitle: '倍增',
    words: [W('倍增', 'bèizēng', 'to double; to multiply', '배가되다', pos.verb), W('奔跑', 'bēnpǎo', 'to run', '달리다', pos.verb), W('本能', 'běnnéng', 'instinct; instinctive', '본능'), W('本身', 'běnshēn', 'itself; oneself', '그 자체', pos.pron), W('本土', 'běntǔ', 'native land; home territory', '본토, 고향'), W('逼', 'bī', 'to compel; to pressure', '강요하다', pos.verb)],
    listen: [P('这个城市的人口倍增了。', 'Zhège chéngshì de rénkǒu bèizēng le.', 'The population of this city has doubled.', '이 도시의 인구가 두 배로 늘었어요.'), P('孩子们在草地上奔跑。', 'Háizimen zài cǎodì shàng bēnpǎo.', 'The children are running on the grass.', '아이들이 잔디밭에서 뛰어다녀요.')],
    builds: [build('Running is an instinct for children.', '달리기는 아이들의 본능이에요.', ['跑', '是', '孩子', '的', '本能', '。'], ['逼', '本土'])],
    fill: fill(['这家店的顾客数量', null, '了。'], ['倍增'], ['本土', '逼']),
    bubble: P('他一直被逼着做决定。', 'Tā yìzhí bèi bī zhe zuò juédìng.', 'He has been pressured into making decisions all along.', '그는 계속 결정을 강요당해 왔어요.'),
    dialogue: [A('你为什么想回本土工作？', 'Nǐ wèishénme xiǎng huí běntǔ gōngzuò?', 'Why do you want to go back home to work?', '왜 고향에 가서 일하고 싶어요?'), B('那里本身机会就多，而且家人也在那里。我不是被逼的，这是我的本能选择。', 'Nàlǐ běnshēn jīhuì jiù duō, érqiě jiārén yě zài nàlǐ. Wǒ bú shì bèi bī de, zhè shì wǒ de běnnéng xuǎnzé.', 'The place itself has plenty of opportunities, and my family is there too. I am not being pushed; it is my instinctive choice.', '그곳은 그 자체로 기회가 많고 가족도 있어요. 떠밀려서 가는 게 아니라 제가 본능적으로 고른 거예요.')],
    q: g('Why does B want to go back?', 'B는 왜 돌아가고 싶어 하나요?'),
    speaks: [speak(['我们不要被逼着做决定。'], 'Wǒmen bú yào bèi bī zhe zuò juédìng.', 'We should not be pressured into making decisions.', '우리는 떠밀려서 결정하지 말아야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('倍增', 'to double; to multiply', '배가되다'), N('奔跑', 'to run', '달리다'), N('本能', 'instinct; instinctive', '본능'), N('本身', 'itself; oneself', '그 자체'), N('本土', 'native land; home territory', '본토, 고향'), N('逼', 'to compel; to pressure', '강요하다')] }] },

  /* 9 */ { week: 9, title: g('For example, proportion, close, avoid, required, compile', '예를 들면, 비중, 닫다, 피하다, 필수의, 편찬하다'), chapterTitle: '比方',
    words: [W('比方', 'bǐfang', 'to use an analogy; for example', '예를 들면', pos.verb), W('比重', 'bǐzhòng', 'proportion; specific gravity', '비중'), W('闭', 'bì', 'to close; to shut', '닫다', pos.verb), W('避', 'bì', 'to escape; to avoid', '피하다', pos.verb), W('必修', 'bìxiū', 'required; compulsory', '필수의', pos.adj), W('编', 'biān', 'to weave; to compile', '엮다, 편찬하다', pos.verb)],
    listen: [P('比方说，学习要有耐心。', 'Bǐfang shuō, xuéxí yào yǒu nàixīn.', 'For example, learning requires patience.', '예를 들면, 공부에는 인내심이 필요해요.'), P('这门课是必修课。', 'Zhè mén kè shì bìxiūkè.', 'This course is a required course.', '이 과목은 필수 과목이에요.')],
    builds: [build('English is a required course.', '영어는 필수 과목이에요.', ['英语', '是', '必修', '课', '。'], ['闭', '避'])],
    fill: fill(['这个项目中，技术的', null, '很高。'], ['比重'], ['避', '必修']),
    bubble: P('他想避开这个问题。', 'Tā xiǎng bìkāi zhège wèntí.', 'He wants to avoid this problem.', '그는 이 문제를 피하고 싶어 해요.'),
    dialogue: [A('你们这门课为什么要编写新教材？', 'Nǐmen zhè mén kè wèishénme yào biānxiě xīn jiàocái?', 'Why does your course need to write new textbooks?', '이 수업은 왜 새 교재를 만들어야 해요?'), B('比方说，旧教材的内容太旧了。这门课是必修的，我们要闭门讨论、避开错误。技术的比重也要增加。', 'Bǐfang shuō, jiù jiàocái de nèiróng tài jiù le. Zhè mén kè shì bìxiū de, wǒmen yào bì mén tǎolùn, bìkāi cuòwù. Jìshù de bǐzhòng yě yào zēngjiā.', 'For example, the content of the old textbook is too old. This course is required, so we have to close the door to discuss and avoid mistakes. The share of technology should also increase.', '예를 들어, 옛 교재는 내용이 너무 낡았어요. 이 수업은 필수라서 문을 닫고 토론하며 실수를 피해야 해요. 기술의 비중도 늘려야 해요.')],
    q: g('What are they writing?', '그들은 무엇을 만들고 있나요?'),
    speaks: [speak(['我们要避免重复的错误。'], 'Wǒmen yào bìmiǎn chóngfù de cuòwù.', 'We must avoid repeating mistakes.', '우리는 같은 실수를 되풀이하지 말아야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('比方', 'to use an analogy; for example', '예를 들면'), N('比重', 'proportion; specific gravity', '비중'), N('闭', 'to close; to shut', '닫다'), N('避', 'to escape; to avoid', '피하다'), N('必修', 'required; compulsory', '필수의'), N('编', 'to weave; to compile', '엮다, 편찬하다')] }] },

  /* 10 */ { week: 10, title: g('Editor, write, everywhere, convenient, go bad, soldier', '편집자, 집필하다, 도처에, 편리한, 변질되다, 병사'), chapterTitle: '编辑',
    words: [W('编辑', 'biānjí', 'to edit; editor', '편집하다, 편집자'), W('编写', 'biānxiě', 'to write; to compile', '집필하다', pos.verb), W('遍地', 'biàndì', 'everywhere; all over the place', '도처에', pos.adv), W('便捷', 'biànjié', 'convenient and fast', '편리한', pos.adj), W('变质', 'biànzhì', 'to go bad; to deteriorate', '변질되다', pos.verb), W('兵', 'bīng', 'soldier; troops', '병사')],
    listen: [P('他是这本杂志的编辑。', 'Tā shì zhè běn zázhì de biānjí.', 'He is the editor of this magazine.', '그는 이 잡지의 편집자예요.'), P('这里的交通非常便捷。', 'Zhèli de jiāotōng fēicháng biànjié.', 'Transportation here is very convenient.', '이곳은 교통이 매우 편리해요.')],
    builds: [build('The milk has gone bad.', '우유가 상했어요.', ['牛奶', '已经', '变质', '了', '。'], ['兵', '遍地'])],
    fill: fill(['城市里', null, '都是餐馆。'], ['遍地'], ['兵', '便捷']),
    bubble: P('这位老兵很勇敢。', 'Zhè wèi lǎobīng hěn yǒnggǎn.', 'This veteran soldier is very brave.', '이 노병은 아주 용감해요.'),
    dialogue: [A('这篇文章是谁编写的？', 'Zhè piān wénzhāng shì shéi biānxiě de?', 'Who wrote this article?', '이 글은 누가 썼어요?'), B('是我们的编辑部编写的。网上的信息遍地都是，我们要做便捷、可靠的内容。食品如果变质，就不能卖了。', 'Shì wǒmen de biānjíbù biānxiě de. Wǎngshàng de xìnxī biàndì dōu shì, wǒmen yào zuò biànjié, kěkào de nèiróng. Shípǐn rúguǒ biànzhì, jiù bù néng mài le.', 'Our editorial team wrote it. Information is everywhere online, so we want to make content that is convenient and reliable. If food goes bad, it cannot be sold.', '우리 편집부가 썼어요. 온라인에는 정보가 넘쳐나서 편리하고 믿을 수 있는 콘텐츠를 만들고 싶어요. 식품이 상하면 팔 수 없어요.')],
    q: g('What kind of content do they want?', '그들은 어떤 콘텐츠를 원하나요?'),
    speaks: [speak(['这个软件很便捷。'], 'Zhège ruǎnjiàn hěn biànjié.', 'This software is very convenient.', '이 소프트웨어는 아주 편리해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('编辑', 'to edit; editor', '편집하다, 편집자'), N('编写', 'to write; to compile', '집필하다'), N('遍地', 'everywhere; all over the place', '도처에'), N('便捷', 'convenient and fast', '편리한'), N('变质', 'to go bad; to deteriorate', '변질되다'), N('兵', 'soldier; troops', '병사')] }] },
];
