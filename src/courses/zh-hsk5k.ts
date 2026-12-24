// HSK 5 exam prep, part K: lessons 105–114 (HSK 3.0 Level 5, words 2619–2678 in list order).
// Hanzi and pinyin come from the HSK 5 list; glosses, sentences and translations are course-written and need native review.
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

export const HSK5K: Lesson[] = [
  /* 105 */ { week: 105, title: g('Recently, further, classic', '최근, 한층 더, 고전'), chapterTitle: '近日',
    words: [W('近日', 'jìnrì', 'recently', '최근'), W('进一步', 'jìnyíbù', 'further', '한층 더', pos.adv), W('经典', 'jīngdiǎn', 'classic', '고전'), W('精力', 'jīnglì', 'energy', '에너지, 정력'), W('精神', 'jīngshen', 'vigor', '활력, 기운'), W('惊喜', 'jīngxǐ', 'pleasant surprise', '기쁜 놀라움', pos.adj)],
    listen: [P('近日天气变化很大。', 'Jìnrì tiānqì biànhuà hěn dà.', 'The weather has changed a lot recently.', '최근 날씨가 많이 변했어요.'), P('这本书是一部经典。', 'Zhè běn shū shì yí bù jīngdiǎn.', 'This book is a classic.', '이 책은 고전이에요.')],
    builds: [build('He has a lot of energy.', '그는 에너지가 많아요.', ['他', '有', '很多', '精力', '。'], ['惊喜', '进一步'])],
    fill: fill(['这次活动带来了很大的', null, '。'], ['惊喜'], ['经典', '精神']),
    bubble: P('我们要进一步讨论这个问题。', 'Wǒmen yào jìnyíbù tǎolùn zhège wèntí.', 'We need to discuss this problem further.', '이 문제를 한층 더 논의해야 해요.'),
    dialogue: [A('你最近怎么样？看起来精神很好。', 'Nǐ zuìjìn zěnmeyàng? Kànqǐlái jīngshen hěn hǎo.', 'How have you been? You look very energetic.', '요즘 어때요? 아주 활기차 보여요.'), B('近日我精力充沛，还在读一本经典小说。', 'Jìnrì wǒ jīnglì chōngpèi, hái zài dú yì běn jīngdiǎn xiǎoshuō.', 'Recently I have had plenty of energy, and I am still reading a classic novel.', '요즘 기력이 넘쳐요. 아직 고전 소설을 읽고 있어요.')],
    q: g('What is B reading?', 'B는 무엇을 읽고 있나요?'),
    speaks: [speak(['这个消息让我很惊喜。'], 'Zhège xiāoxi ràng wǒ hěn jīngxǐ.', 'This news pleasantly surprised me.', '이 소식에 기쁘게 놀랐어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('近日', 'recently', '최근'), N('进一步', 'further', '한층 더'), N('经典', 'classic', '고전'), N('精力', 'energy', '에너지, 정력'), N('精神', 'vigor', '활력, 기운'), N('惊喜', 'pleasant surprise', '기쁜 놀라움')] }] },

  /* 106 */ { week: 106, title: g('Run, quiet, rescue', '경영하다, 조용한, 구하다'), chapterTitle: '经营',
    words: [W('经营', 'jīngyíng', 'to run', '경영하다', pos.verb), W('静', 'jìng', 'quiet', '조용한', pos.adj), W('酒吧', 'jiǔbā', 'bar', '술집'), W('久远', 'jiǔyuǎn', 'long ago', '아주 오래된', pos.adj), W('救', 'jiù', 'to save', '구하다', pos.verb), W('救护车', 'jiùhùchē', 'ambulance', '구급차')],
    listen: [P('他在这条街上经营一家小店。', 'Tā zài zhè tiáo jiē shàng jīngyíng yì jiā xiǎo diàn.', 'He runs a small shop on this street.', '그는 이 거리에서 작은 가게를 운영해요.'), P('救护车很快就来了。', 'Jiùhùchē hěn kuài jiù lái le.', 'The ambulance came quickly.', '구급차가 금방 왔어요.')],
    builds: [build('It is quiet at night.', '밤에는 조용해요.', ['夜里', '很', '静', '。'], ['酒吧', '救'])],
    fill: fill(['医生正在', null, '病人。'], ['救'], ['经营', '静']),
    bubble: P('这家酒吧的音乐很好听。', 'Zhè jiā jiǔbā de yīnyuè hěn hǎotīng.', 'This bar’s music is very nice.', '이 술집 음악은 아주 좋아요.'),
    dialogue: [A('你的店经营得怎么样？', 'Nǐ de diàn jīngyíng de zěnmeyàng?', 'How is your shop doing?', '가게 운영은 어때요?'), B('还不错。晚上很静，周末酒吧街的人很多，我们都很忙。', 'Hái búcuò. Wǎnshang hěn jìng, zhōumò jiǔbājiē de rén hěn duō, wǒmen dōu hěn máng.', 'Not bad. It is quiet at night, but the bar street is busy on weekends, and we are all busy.', '괜찮아요. 밤에는 조용하고, 주말에는 술집 거리에 사람이 많아서 다들 바빠요.')],
    q: g('When is it quiet?', '언제 조용한가요?'),
    speaks: [speak(['请尽快叫救护车。'], 'Qǐng jǐnkuài jiào jiùhùchē.', 'Please call an ambulance quickly.', '빨리 구급차를 불러 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('经营', 'to run', '경영하다'), N('静', 'quiet', '조용한'), N('酒吧', 'bar', '술집'), N('久远', 'long ago', '아주 오래된'), N('救', 'to save', '구하다'), N('救护车', 'ambulance', '구급차')] }] },

  /* 107 */ { week: 107, title: g('Employment, residents, tangerine', '취업, 주민, 귤'), chapterTitle: '就业',
    words: [W('就业', 'jiùyè', 'to find work', '취업하다', pos.verb), W('居民', 'jūmín', 'resident', '주민'), W('居然', 'jūrán', 'unexpectedly', '뜻밖에도', pos.adv), W('居住', 'jūzhù', 'to reside', '거주하다', pos.verb), W('橘子', 'júzi', 'tangerine', '귤'), W('据', 'jù', 'according to', '~에 따르면', pos.prep)],
    listen: [P('这个城市的就业机会很多。', 'Zhège chéngshì de jiùyè jīhuì hěn duō.', 'This city has many job opportunities.', '이 도시는 취업 기회가 많아요.'), P('居民们都很热情。', 'Jūmínmen dōu hěn rèqíng.', 'The residents are all very warm.', '주민들이 모두 아주 친절해요.')],
    builds: [build('The tangerines here are very sweet.', '여기 귤은 아주 달아요.', ['这里', '的', '橘子', '很', '甜', '。'], ['居住', '据'])],
    fill: fill(['他一直在这里', null, '。'], ['居住'], ['居然', '据']),
    bubble: P('他居然一个人完成了全部工作。', 'Tā jūrán yí ge rén wánchéng le quánbù gōngzuò.', 'He unexpectedly finished all the work alone.', '그는 뜻밖에도 혼자서 모든 일을 끝냈어요.'),
    dialogue: [A('你听说了吗？据说那家公司又在招人。', 'Nǐ tīngshuō le ma? Jùshuō nà jiā gōngsī yòu zài zhāo rén.', 'Did you hear? They say that company is hiring again.', '들었어요? 그 회사가 또 사람을 뽑는대요.'), B('真的吗？我要去看看，这次就业的机会应该不少。', 'Zhēn de ma? Wǒ yào qù kànkan, zhè cì jiùyè de jīhuì yīnggāi bù shǎo.', 'Really? I’ll go take a look; there should be quite a few job chances this time.', '정말요? 가 봐야겠어요. 이번엔 취업 기회가 꽤 많을 거예요.')],
    q: g('Why does B want to go?', 'B는 왜 가 보려고 하나요?'),
    speaks: [speak(['居民区很安静。'], 'Jūmínqū hěn ānjìng.', 'The residential area is very quiet.', '주거 지역은 아주 조용해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('就业', 'to find work', '취업하다'), N('居民', 'resident', '주민'), N('居然', 'unexpectedly', '뜻밖에도'), N('居住', 'to reside', '거주하다'), N('橘子', 'tangerine', '귤'), N('据', 'according to', '~에 따르면')] }] },

  /* 108 */ { week: 108, title: g('Distance, possess, huge', '거리, 갖추다, 거대한'), chapterTitle: '距',
    words: [W('距', 'jù', 'to be apart from', '떨어져 있다', pos.verb), W('具备', 'jùbèi', 'to possess', '갖추다', pos.verb), W('剧场', 'jùchǎng', 'theater', '극장'), W('巨大', 'jùdà', 'huge', '거대한', pos.adj), W('据说', 'jùshuō', 'it is said', '듣자 하니', pos.verb), W('具体', 'jùtǐ', 'specific', '구체적인', pos.adj)],
    listen: [P('学校距离这里很近。', 'Xuéxiào jùlí zhèlǐ hěn jìn.', 'The school is very close to here.', '학교는 여기에서 아주 가까워요.'), P('这个剧场可以坐一千人。', 'Zhège jùchǎng kěyǐ zuò yìqiān rén.', 'This theater can seat a thousand people.', '이 극장은 천 명이 앉을 수 있어요.')],
    builds: [build('He possesses very strong ability.', '그는 아주 강한 능력을 갖추고 있어요.', ['他', '具备', '很强', '的', '能力', '。'], ['巨大', '具体'])],
    fill: fill(['请说出', null, '的时间。'], ['具体'], ['据说', '巨大']),
    bubble: P('这座山巨大无比。', 'Zhè zuò shān jùdà wúbǐ.', 'This mountain is enormous.', '이 산은 엄청나게 커요.'),
    dialogue: [A('据说这家剧场下个月开业。', 'Jùshuō zhè jiā jùchǎng xià ge yuè kāiyè.', 'They say this theater opens next month.', '이 극장이 다음 달에 문을 연대요.'), B('具体是哪天？离我家的距离不远，我想去看看。', 'Jùtǐ shì nǎ tiān? Lí wǒ jiā de jùlí bù yuǎn, wǒ xiǎng qù kànkan.', 'Which day exactly? It is not far from my home, so I want to go take a look.', '정확히 언제예요? 우리 집에서 멀지 않으니 가 보고 싶어요.')],
    q: g('Why does B want to go?', 'B는 왜 가 보고 싶어 하나요?'),
    speaks: [speak(['我们的距离越来越远。'], 'Wǒmen de jùlí yuè lái yuè yuǎn.', 'The distance between us is getting farther.', '우리 사이의 거리가 점점 멀어지고 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('距', 'to be apart from', '떨어져 있다'), N('具备', 'to possess', '갖추다'), N('剧场', 'theater', '극장'), N('巨大', 'huge', '거대한'), N('据说', 'it is said', '듣자 하니'), N('具体', 'specific', '구체적인')] }] },

  /* 109 */ { week: 109, title: g('Possess, donate, finals', '가지다, 기부하다, 결승'), chapterTitle: '具有',
    words: [W('具有', 'jùyǒu', 'to have', '가지다', pos.verb), W('捐', 'juān', 'to donate', '기부하다', pos.verb), W('绝对', 'juéduì', 'absolutely', '절대로', pos.adv), W('决赛', 'juésài', 'finals', '결승전'), W('角色', 'juésè', 'role', '역할'), W('决心', 'juéxīn', 'determination', '결심')],
    listen: [P('这个方案具有很大的潜力。', 'Zhège fāng’àn jùyǒu hěn dà de qiánlì.', 'This plan has great potential.', '이 방안은 큰 잠재력을 가지고 있어요.'), P('他决定捐出一半的钱。', 'Tā juédìng juānchū yíbàn de qián.', 'He decided to donate half of his money.', '그는 돈의 절반을 기부하기로 했어요.')],
    builds: [build('I will absolutely not give up.', '저는 절대로 포기하지 않을 거예요.', ['我', '绝对', '不会', '放弃', '。'], ['决心', '角色'])],
    fill: fill(['我们队进入了', null, '。'], ['决赛'], ['角色', '决心']),
    bubble: P('他在剧里演一个重要角色。', 'Tā zài jù lǐ yǎn yí ge zhòngyào juésè.', 'He plays an important role in the play.', '그는 연극에서 중요한 역할을 맡았어요.'),
    dialogue: [A('你为什么要参加这次比赛？', 'Nǐ wèishénme yào cānjiā zhè cì bǐsài?', 'Why do you want to join this competition?', '왜 이번 대회에 참가하려고 해요?'), B('我很有决心，想进决赛。赢了的话，我会捐出奖金。', 'Wǒ hěn yǒu juéxīn, xiǎng jìn juésài. Yíng le dehuà, wǒ huì juānchū jiǎngjīn.', 'I am very determined to reach the finals. If I win, I will donate the prize money.', '결심이 확고해요. 결승에 가고 싶어요. 이기면 상금을 기부할 거예요.')],
    q: g('What will B do if he wins?', 'B는 이기면 무엇을 하겠다고 했나요?'),
    speaks: [speak(['她在电影里的角色很感人。'], 'Tā zài diànyǐng lǐ de juésè hěn gǎnrén.', 'Her role in the movie is very moving.', '영화 속 그녀의 역할은 아주 감동적이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('具有', 'to have', '가지다'), N('捐', 'to donate', '기부하다'), N('绝对', 'absolutely', '절대로'), N('决赛', 'finals', '결승전'), N('角色', 'role', '역할'), N('决心', 'determination', '결심')] }] },

  /* 110 */ { week: 110, title: g('Develop, open, ceremony', '개발하다, 개방하다, 개막식'), chapterTitle: '开发',
    words: [W('开发', 'kāifā', 'to develop', '개발하다', pos.verb), W('开放', 'kāifàng', 'to open up', '개방하다', pos.verb), W('开幕', 'kāimù', 'to open', '개막하다', pos.verb), W('开幕式', 'kāimùshì', 'opening ceremony', '개막식'), W('开水', 'kāishuǐ', 'boiled water', '끓인 물'), W('开通', 'kāitōng', 'to launch', '개통하다', pos.verb)],
    listen: [P('这个地区正在开发。', 'Zhège dìqū zhèngzài kāifā.', 'This area is being developed.', '이 지역은 개발 중이에요.'), P('开幕式明天上午十点开始。', 'Kāimùshì míngtiān shàngwǔ shí diǎn kāishǐ.', 'The opening ceremony starts at ten tomorrow morning.', '개막식은 내일 오전 10시에 시작해요.')],
    builds: [build('Please drink some boiled water first.', '먼저 끓인 물을 좀 드세요.', ['请', '先', '喝', '点', '开水', '。'], ['开通', '开放'])],
    fill: fill(['音乐节明天', null, '。'], ['开幕'], ['开发', '开水']),
    bubble: P('我们的城市正在对外开放。', 'Wǒmen de chéngshì zhèngzài duìwài kāifàng.', 'Our city is opening up to the outside.', '우리 도시는 대외적으로 개방하고 있어요.'),
    dialogue: [A('新的地铁线什么时候开通？', 'Xīn de dìtiě xiàn shénme shíhou kāitōng?', 'When will the new subway line open?', '새 지하철 노선은 언제 개통돼요?'), B('下个月开通。我们还计划开发一个新的应用，和开幕式同一天上线。', 'Xià ge yuè kāitōng. Wǒmen hái jìhuà kāifā yí ge xīn de yìngyòng, hé kāimùshì tóng yì tiān shàngxiàn.', 'It opens next month. We also plan to develop a new app and launch it on the same day as the opening ceremony.', '다음 달에 개통해요. 개막식과 같은 날 새 앱도 개발해서 출시할 계획이에요.')],
    q: g('When will the subway open?', '지하철은 언제 개통되나요?'),
    speaks: [speak(['开水要放凉一点。'], 'Kāishuǐ yào fàng liáng yìdiǎn.', 'Let the boiled water cool a bit.', '끓인 물은 좀 식혀 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('开发', 'to develop', '개발하다'), N('开放', 'to open up', '개방하다'), N('开幕', 'to open', '개막하다'), N('开幕式', 'opening ceremony', '개막식'), N('开水', 'boiled water', '끓인 물'), N('开通', 'to launch', '개통하다')] }] },

  /* 111 */ { week: 111, title: g('Open business, launch, visit', '개업하다, 전개하다, 찾아뵙다'), chapterTitle: '开业',
    words: [W('开业', 'kāiyè', 'to open for business', '개업하다', pos.verb), W('开展', 'kāizhǎn', 'to launch', '전개하다', pos.verb), W('看', 'kān', 'to look after', '지키다, 돌보다', pos.verb), W('看望', 'kànwàng', 'to visit', '찾아뵙다', pos.verb), W('看作', 'kànzuò', 'to regard as', '~으로 보다', pos.verb), W('靠', 'kào', 'to lean on', '기대다', pos.verb)],
    listen: [P('这家店下周开业。', 'Zhè jiā diàn xià zhōu kāiyè.', 'This shop opens next week.', '이 가게는 다음 주에 개업해요.'), P('我们要开展一个新活动。', 'Wǒmen yào kāizhǎn yí ge xīn huódòng.', 'We will launch a new activity.', '우리는 새 활동을 전개할 거예요.')],
    builds: [build('He goes to the hospital to visit a friend.', '그는 친구를 찾아가려고 병원에 가요.', ['他', '去', '医院', '看望', '朋友', '。'], ['看作', '靠'])],
    fill: fill(['请把孩子', null, '好。'], ['看'], ['靠', '看望']),
    bubble: P('我可以靠你帮忙吗？', 'Wǒ kěyǐ kào nǐ bāngmáng ma?', 'Can I count on you to help?', '당신에게 도움을 청해도 될까요?'),
    dialogue: [A('你的新店什么时候开业？', 'Nǐ de xīn diàn shénme shíhou kāiyè?', 'When does your new shop open?', '새 가게는 언제 개업해요?'), B('下个月。到时候我们会开展促销，欢迎朋友来看望。', 'Xià ge yuè. Dào shíhou wǒmen huì kāizhǎn cùxiāo, huānyíng péngyou lái kànwàng.', 'Next month. Then we will run promotions, and friends are welcome to come visit.', '다음 달이요. 그때 판촉 행사를 할 거예요. 친구들도 찾아와 주세요.')],
    q: g('When does B’s shop open?', 'B의 가게는 언제 여나요?'),
    speaks: [speak(['我把这个朋友看作家人。'], 'Wǒ bǎ zhège péngyou kànzuò jiārén.', 'I regard this friend as family.', '저는 이 친구를 가족처럼 여겨요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('开业', 'to open for business', '개업하다'), N('开展', 'to launch', '전개하다'), N('看', 'to look after', '지키다, 돌보다'), N('看望', 'to visit', '찾아뵙다'), N('看作', 'to regard as', '~으로 보다'), N('靠', 'to lean on', '기대다')] }] },

  /* 112 */ { week: 112, title: g('Approach, grain, reliable', '가까이 가다, 알, 믿을 만한'), chapterTitle: '靠近',
    words: [W('靠近', 'kàojìn', 'to approach', '가까이 가다', pos.verb), W('颗', 'kē', 'for small round things', '알, 톨', pos.mw), W('科研', 'kēyán', 'scientific research', '과학 연구', pos.verb), W('可见', 'kějiàn', 'so', '이로 보아', pos.conj), W('可靠', 'kěkào', 'reliable', '믿을 만한', pos.adj), W('可怕', 'kěpà', 'scary', '무서운', pos.adj)],
    listen: [P('请不要靠近危险的地方。', 'Qǐng bú yào kàojìn wēixiǎn de dìfang.', 'Please do not go near dangerous places.', '위험한 곳에 가까이 가지 마세요.'), P('他是一个很可靠的人。', 'Tā shì yí ge hěn kěkào de rén.', 'He is a very reliable person.', '그는 아주 믿을 만한 사람이에요.')],
    builds: [build('There is a big tree here.', '여기에 큰 나무가 한 그루 있어요.', ['这里', '有', '一颗', '大树', '。'], ['可怕', '科研'])],
    fill: fill(['这个朋友很', null, '。'], ['可靠'], ['可怕', '靠近']),
    bubble: P('这部电影很可怕。', 'Zhè bù diànyǐng hěn kěpà.', 'This movie is scary.', '이 영화는 무서워요.'),
    dialogue: [A('你的研究做得怎么样？', 'Nǐ de yánjiū zuò de zěnmeyàng?', 'How is your research going?', '연구는 어떻게 되어 가요?'), B('我在做科研。可见这个方法很可靠，结果也很稳定。', 'Wǒ zài zuò kēyán. Kějiàn zhège fāngfǎ hěn kěkào, jiéguǒ yě hěn wěndìng.', 'I am doing scientific research. So this method is reliable, and the results are stable too.', '과학 연구를 하고 있어요. 이로 보아 이 방법은 믿을 만하고, 결과도 안정적이에요.')],
    q: g('What does B say about the method?', 'B는 이 방법에 대해 무엇이라고 하나요?'),
    speaks: [speak(['请不要靠近窗口。'], 'Qǐng bú yào kàojìn chuāngkǒu.', 'Please do not approach the window.', '창문 가까이 가지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('靠近', 'to approach', '가까이 가다'), N('颗', 'for small round things', '알, 톨'), N('科研', 'scientific research', '과학 연구'), N('可见', 'so', '이로 보아'), N('可靠', 'reliable', '믿을 만한'), N('可怕', 'scary', '무서운')] }] },

  /* 113 */ { week: 113, title: g('Overcome, objective, space', '극복하다, 객관적인, 공간'), chapterTitle: '克服',
    words: [W('克服', 'kèfú', 'to overcome', '극복하다', pos.verb), W('客服', 'kèfú', 'customer service', '고객 서비스'), W('客观', 'kèguān', 'objective', '객관적인', pos.adj), W('客户', 'kèhù', 'customer', '고객'), W('空间', 'kōngjiān', 'space', '공간'), W('空中', 'kōngzhōng', 'in the air', '공중', pos.noun)],
    listen: [P('我们终于克服了困难。', 'Wǒmen zhōngyú kèfú le kùnnan.', 'We finally overcame the difficulties.', '우리는 마침내 어려움을 극복했어요.'), P('这个房间的空间很大。', 'Zhège fángjiān de kōngjiān hěn dà.', 'This room has a lot of space.', '이 방은 공간이 넓어요.')],
    builds: [build('The needs of customers are important.', '고객의 요구는 중요해요.', ['客户', '的', '需求', '很', '重要', '。'], ['客服', '空中'])],
    fill: fill(['请联系', null, '解决问题。'], ['客服'], ['客观', '空间']),
    bubble: P('请看客观的数据。', 'Qǐng kàn kèguān de shùjù.', 'Please look at the objective data.', '객관적인 데이터를 보세요.'),
    dialogue: [A('你的客户满意吗？', 'Nǐ de kèhù mǎnyì ma?', 'Are your clients satisfied?', '고객들은 만족하나요?'), B('大部分满意。客观地说，还需要克服一些问题，客服会注意的。', 'Dà bùfen mǎnyì. Kèguān de shuō, hái xūyào kèfú yìxiē wèntí, kèfú huì zhùyì de.', 'Most are satisfied. Objectively speaking, we still need to overcome some issues, and customer service will pay attention to them.', '대부분 만족해요. 객관적으로 말하면 아직 극복해야 할 문제가 있고, 고객 서비스팀이 신경 쓸 거예요.')],
    q: g('What must they overcome?', '그들은 무엇을 극복해야 하나요?'),
    speaks: [speak(['空中有很多鸟。'], 'Kōngzhōng yǒu hěn duō niǎo.', 'There are many birds in the sky.', '하늘에 새가 많아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('克服', 'to overcome', '극복하다'), N('客服', 'customer service', '고객 서비스'), N('客观', 'objective', '객관적인'), N('客户', 'customer', '고객'), N('空间', 'space', '공간'), N('空中', 'in the air', '공중')] }] },

  /* 114 */ { week: 114, title: g('Control, pocket, width', '통제하다, 주머니, 폭'), chapterTitle: '控制',
    words: [W('控制', 'kòngzhì', 'to control', '통제하다', pos.verb), W('口袋', 'kǒudai', 'pocket', '주머니'), W('口味', 'kǒuwèi', 'taste', '입맛, 맛'), W('库', 'kù', 'warehouse', '창고'), W('宽', 'kuān', 'wide', '넓은', pos.adj), W('宽度', 'kuāndù', 'width', '폭', pos.noun)],
    listen: [P('请控制好自己的情绪。', 'Qǐng kòngzhì hǎo zìjǐ de qíngxù.', 'Please control your emotions.', '감정을 잘 조절하세요.'), P('手机在口袋里。', 'Shǒujī zài kǒudai lǐ.', 'The phone is in my pocket.', '휴대폰은 주머니 안에 있어요.')],
    builds: [build('This road is very wide.', '이 길은 아주 넓어요.', ['这条', '路', '很', '宽', '。'], ['库', '宽度'])],
    fill: fill(['请测量门的', null, '。'], ['宽度'], ['口味', '口袋']),
    bubble: P('这家店的口味很特别。', 'Zhè jiā diàn de kǒuwèi hěn tèbié.', 'This shop’s flavor is very special.', '이 가게 맛은 아주 특별해요.'),
    dialogue: [A('你的钱包呢？', 'Nǐ de qiánbāo ne?', 'Where is your wallet?', '지갑은 어디 있어요?'), B('在口袋里。我还要控制仓库的库存，别让它不够。', 'Zài kǒudai lǐ. Wǒ hái yào kòngzhì cāngkù de kùcún, bié ràng tā bú gòu.', 'It is in my pocket. I also need to control the warehouse stock so it does not run short.', '주머니 안에 있어요. 창고 재고도 관리해서 부족하지 않게 해야 해요.')],
    q: g('What does B need to control?', 'B는 무엇을 관리해야 하나요?'),
    speaks: [speak(['这个库的空间很宽。'], 'Zhège kù de kōngjiān hěn kuān.', 'This warehouse has a lot of space.', '이 창고는 공간이 넓어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('控制', 'to control', '통제하다'), N('口袋', 'pocket', '주머니'), N('口味', 'taste', '입맛, 맛'), N('库', 'warehouse', '창고'), N('宽', 'wide', '넓은'), N('宽度', 'width', '폭')] }] },
];
