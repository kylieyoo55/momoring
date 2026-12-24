// HSK 5 exam prep, part O: lessons 145–150 (HSK 3.0 Level 5, words 2859–2894 in list order).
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

export const HSK5O: Lesson[] = [
  /* 145 */ { week: 145, title: g('Sign, signature, go forward, come', '서명하다, 서명, 나아가다, 오다'), chapterTitle: '签',
    words: [W('签', 'qiān', 'to sign', '서명하다', pos.verb), W('签订', 'qiāndìng', 'to sign (a contract)', '체결하다', pos.verb), W('签名', 'qiānmíng', 'to sign one’s name', '이름을 쓰다', pos.verb), W('签字', 'qiānzì', 'to sign (a document)', '서명하다', pos.verb), W('前进', 'qiánjìn', 'to move forward', '나아가다', pos.verb), W('前来', 'qiánlái', 'to come', '오다', pos.verb)],
    listen: [P('我们今天签订了合同。', 'Wǒmen jīntiān qiāndìng le hétong.', 'We signed the contract today.', '우리는 오늘 계약을 체결했어요.'), P('请在这里签名。', 'Qǐng zài zhèlǐ qiānmíng.', 'Please sign your name here.', '여기에 이름을 써 주세요.')],
    builds: [build('Please sign this document.', '이 문서에 서명해 주세요.', ['请', '在', '这份', '文件', '上', '签字', '。'], ['签订', '前进'])],
    fill: fill(['请您在最后一页', null, '。'], ['签字'], ['前进', '前来']),
    bubble: P('我们要继续前进。', 'Wǒmen yào jìxù qiánjìn.', 'We must keep moving forward.', '우리는 계속 나아가야 해요.'),
    dialogue: [A('合同什么时候签？', 'Hétong shénme shíhou qiān?', 'When will the contract be signed?', '계약은 언제 체결해요?'), B('明天客户前来，我们一起签字。签名之后，项目就能前进了。', 'Míngtiān kèhù qiánlái, wǒmen yìqǐ qiānzì. Qiānmíng zhīhòu, xiàngmù jiù néng qiánjìn le.', 'Tomorrow the client will come, and we will sign together. After the signatures, the project can move forward.', '내일 고객이 오면 함께 서명할 거예요. 서명이 끝나면 프로젝트가 진행될 수 있어요.')],
    q: g('When will the client come?', '고객은 언제 오나요?'),
    speaks: [speak(['请在这里签名，然后我们继续前进。'], 'Qǐng zài zhèlǐ qiānmíng, ránhòu wǒmen jìxù qiánjìn.', 'Please sign here, and then we will move on.', '여기에 서명해 주시면 그다음 계속 진행하겠습니다.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('签', 'to sign', '서명하다'), N('签订', 'to sign (a contract)', '체결하다'), N('签名', 'to sign one’s name', '이름을 쓰다'), N('签字', 'to sign (a document)', '서명하다'), N('前进', 'to move forward', '나아가다'), N('前来', 'to come', '오다')] }] },

  /* 146 */ { week: 146, title: g('Future, go to, shallow, owe, wall, strong', '앞날, ~로 가다, 얕은, 빚지다, 담, 강대한'), chapterTitle: '前途',
    words: [W('前途', 'qiántú', 'future', '앞날'), W('前往', 'qiánwǎng', 'to go to', '~로 가다', pos.verb), W('浅', 'qiǎn', 'shallow', '얕은', pos.adj), W('欠', 'qiàn', 'to owe', '빚지다', pos.verb), W('墙', 'qiáng', 'wall', '담'), W('强大', 'qiángdà', 'strong, powerful', '강대한', pos.adj)],
    listen: [P('他的前途很光明。', 'Tā de qiántú hěn guāngmíng.', 'His future is very bright.', '그의 앞날은 아주 밝아요.'), P('我们明天前往北京。', 'Wǒmen míngtiān qiánwǎng Běijīng.', 'We are going to Beijing tomorrow.', '우리는 내일 베이징으로 가요.')],
    builds: [build('This river is very shallow.', '이 강은 아주 얕아요.', ['这条', '河', '很', '浅', '。'], ['墙', '强大'])],
    fill: fill(['我', null, '他三百块钱。'], ['欠'], ['墙', '浅']),
    bubble: P('他的国家越来越强大。', 'Tā de guójiā yuèlái yuè qiángdà.', 'His country is becoming stronger and stronger.', '그의 나라는 점점 강대해지고 있어요.'),
    dialogue: [A('你明天去哪里？', 'Nǐ míngtiān qù nǎlǐ?', 'Where are you going tomorrow?', '내일 어디 가요?'), B('我要前往公司。我的前途很重要，不能欠大家的时间，墙那边也有很多事要做。', 'Wǒ yào qiánwǎng gōngsī. Wǒ de qiántú hěn zhòngyào, bù néng qiàn dàjiā de shíjiān, qiáng nà biān yě yǒu hěn duō shì yào zuò.', 'I am going to the company. My future matters a lot, I cannot owe everyone my time, and there is a lot to do on the other side of the wall too.', '회사에 가요. 제 앞날이 중요해서 다들 시간을 빼앗을 수 없고, 담 너머에도 할 일이 많아요.')],
    q: g('Where is B going?', 'B는 어디에 가나요?'),
    speaks: [speak(['我的前途需要更强大的基础。'], 'Wǒ de qiántú xūyào gèng qiángdà de jīchǔ.', 'My future needs a stronger foundation.', '제 앞날에는 더 탄탄한 기반이 필요해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('前途', 'future', '앞날'), N('前往', 'to go to', '~로 가다'), N('浅', 'shallow', '얕은'), N('欠', 'to owe', '빚지다'), N('墙', 'wall', '담'), N('强大', 'strong, powerful', '강대한')] }] },

  /* 147 */ { week: 147, title: g('Emphasize, intensity, intense, grab, rescue, quietly', '강조하다, 강도, 강렬한, 빼앗다, 구조하다, 살금살금'), chapterTitle: '强调',
    words: [W('强调', 'qiángdiào', 'to emphasize', '강조하다', pos.verb), W('强度', 'qiángdù', 'intensity', '강도'), W('强烈', 'qiángliè', 'intense', '강렬한', pos.adj), W('抢', 'qiǎng', 'to grab', '빼앗다', pos.verb), W('抢救', 'qiǎngjiù', 'to rescue', '구조하다', pos.verb), W('悄悄', 'qiāoqiāo', 'quietly', '살금살금', pos.adv)],
    listen: [P('老师强调了这个重点。', 'Lǎoshī qiángdiào le zhège zhòngdiǎn.', 'The teacher emphasized this key point.', '선생님은 이 핵심을 강조하셨어요.'), P('医生在抢救病人。', 'Yīshēng zài qiǎngjiù bìngrén.', 'The doctor is rescuing the patient.', '의사가 환자를 구조하고 있어요.')],
    builds: [build('He has a strong desire to win.', '그는 이기고 싶은 욕구가 아주 강렬해요.', ['他', '想赢的', '欲望', '很', '强烈', '。'], ['抢救', '悄悄'])],
    fill: fill(['这个声音的', null, '很大。'], ['强度'], ['强烈', '抢']),
    bubble: P('她悄悄地走了。', 'Tā qiāoqiāo de zǒu le.', 'She left quietly.', '그녀는 살금살금 떠났어요.'),
    dialogue: [A('经理为什么这么生气？', 'Jīnglǐ wèishénme zhème shēngqì?', 'Why is the manager so angry?', '팀장님은 왜 이렇게 화가 나셨어요?'), B('他强调了这次任务的强度。有人想抢功劳，我悄悄去抢救了项目。', 'Tā qiángdiào le zhè cì rènwu de qiángdù. Yǒu rén xiǎng qiǎng gōngláo, wǒ qiāoqiāo qù qiǎngjiù le xiàngmù.', 'He emphasized the intensity of this task. Someone wanted to grab the credit, so I quietly went to rescue the project.', '이번 업무의 강도를 강조하셨어요. 누군가 공을 가로채려 해서, 제가 조용히 가서 프로젝트를 구했어요.')],
    q: g('What did B do quietly?', 'B는 무엇을 조용히 했나요?'),
    speaks: [speak(['我想强调一下，这次的强度很大。'], 'Wǒ xiǎng qiángdiào yíxià, zhè cì de qiángdù hěn dà.', 'I want to emphasize that the intensity this time is high.', '이번 강도가 아주 높다는 점을 강조하고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('强调', 'to emphasize', '강조하다'), N('强度', 'intensity', '강도'), N('强烈', 'intense', '강렬한'), N('抢', 'to grab', '빼앗다'), N('抢救', 'to rescue', '구조하다'), N('悄悄', 'quietly', '살금살금')] }] },

  /* 148 */ { week: 148, title: g('Cut, dear, family and friends, kind, affection', '자르다, 사랑하는, 친지, 친절한, 정'), chapterTitle: '切',
    words: [W('切', 'qiē', 'to cut', '자르다', pos.verb), W('亲', 'qīn', 'close, dear', '친한', pos.adj), W('亲爱', 'qīn’ài', 'dear', '사랑하는', pos.adj), W('亲朋好友', 'qīnpéng hǎoyǒu', 'family and friends', '친지와 친구', pos.noun), W('亲切', 'qīnqiè', 'kind, warm', '친절한', pos.adj), W('亲情', 'qīnqíng', 'family affection', '가족의 정')],
    listen: [P('请把苹果切成块。', 'Qǐng bǎ píngguǒ qiēchéng kuài.', 'Please cut the apple into pieces.', '사과를 조각으로 잘라 주세요.'), P('亲朋好友都来了。', 'Qīnpéng hǎoyǒu dōu lái le.', 'All our family and friends came.', '친지와 친구들이 모두 왔어요.')],
    builds: [build('The staff are very kind.', '직원들이 아주 친절해요.', ['工作人员', '很', '亲切', '。'], ['亲情', '切'])],
    fill: fill(['我们的', null, '很深厚。'], ['亲情'], ['切', '亲切']),
    bubble: P('亲爱的朋友们，谢谢你们。', 'Qīn’ài de péngyoumen, xièxie nǐmen.', 'Dear friends, thank you all.', '사랑하는 친구들, 고마워요.'),
    dialogue: [A('婚礼上来了很多人吧？', 'Hūnlǐ shàng lái le hěn duō rén ba?', 'Many people came to the wedding, right?', '결혼식에 사람이 많이 왔죠?'), B('是的，亲朋好友都到了。服务员很亲切，大家的亲情让我很感动。', 'Shì de, qīnpéng hǎoyǒu dōu dào le. Fúwùyuán hěn qīnqiè, dàjiā de qīnqíng ràng wǒ hěn gǎndòng.', 'Yes, all our family and friends came. The staff were very kind, and everyone’s affection moved me deeply.', '네, 친지와 친구들이 모두 왔어요. 직원들도 친절했고, 모두의 정이 저를 아주 감동시켰어요.')],
    q: g('What moved B?', 'B를 감동시킨 것은 무엇인가요?'),
    speaks: [speak(['亲爱的，我爱你。'], 'Qīn’ài de, wǒ ài nǐ.', 'Darling, I love you.', '사랑하는 사람아, 사랑해.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('切', 'to cut', '자르다'), N('亲', 'close, dear', '친한'), N('亲爱', 'dear', '사랑하는'), N('亲朋好友', 'family and friends', '친지와 친구'), N('亲切', 'kind, warm', '친절한'), N('亲情', 'family affection', '가족의 정')] }] },

  /* 149 */ { week: 149, title: g('Relative, personally, diligent, green, easy, light and heavy', '친척, 직접, 부지런한, 푸른, 쉽게, 가벼움과 무거움'), chapterTitle: '亲人',
    words: [W('亲人', 'qīnrén', 'relative', '친척'), W('亲自', 'qīnzì', 'personally', '직접', pos.adv), W('勤奋', 'qínfèn', 'diligent', '부지런한', pos.adj), W('青', 'qīng', 'green', '푸른', pos.adj), W('轻易', 'qīngyì', 'easily', '쉽게', pos.adv), W('轻重', 'qīngzhòng', 'light and heavy, importance', '경중')],
    listen: [P('他是我的亲人。', 'Tā shì wǒ de qīnrén.', 'He is my relative.', '그는 저의 친척이에요.'), P('老板亲自来看了我们。', 'Lǎobǎn qīnzì lái kàn le wǒmen.', 'The boss personally came to see us.', '사장님이 직접 우리를 보러 오셨어요.')],
    builds: [build('He is a very diligent student.', '그는 아주 부지런한 학생이에요.', ['他', '是', '一个', '很', '勤奋', '的', '学生', '。'], ['青', '轻易'])],
    fill: fill(['这件事不能', null, '做决定。'], ['轻易'], ['亲人', '青']),
    bubble: P('这件事的轻重你要分清。', 'Zhè jiàn shì de qīngzhòng nǐ yào fēnqīng.', 'You must tell the importance of this matter clearly.', '이 일의 경중을 분명히 구분해야 해요.'),
    dialogue: [A('你为什么这么努力？', 'Nǐ wèishénme zhème nǔlì?', 'Why are you working so hard?', '왜 이렇게 열심히 해요?'), B('我的亲人都希望我勤奋。我亲自做了计划，因为这件事的轻重我不能轻易交给别人。', 'Wǒ de qīnrén dōu xīwàng wǒ qínfèn. Wǒ qīnzì zuò le jìhuà, yīnwèi zhè jiàn shì de qīngzhòng wǒ bù néng qīngyì jiāo gěi biérén.', 'My family all hope I work diligently. I made the plan myself, because I cannot easily hand over something of this importance to someone else.', '가족 모두 제가 부지런하기를 바라요. 이 일의 경중을 생각하면 쉽게 남에게 맡길 수 없어서 계획도 직접 세웠어요.')],
    q: g('Why does B make the plan personally?', 'B는 왜 계획을 직접 세웠나요?'),
    speaks: [speak(['我的亲人住在青岛。'], 'Wǒ de qīnrén zhù zài Qīngdǎo.', 'My relatives live in Qingdao.', '제 친척은 칭다오에 살아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('亲人', 'relative', '친척'), N('亲自', 'personally', '직접'), N('勤奋', 'diligent', '부지런한'), N('青', 'green', '푸른'), N('轻易', 'easily', '쉽게'), N('轻重', 'light and heavy, importance', '경중')] }] },

  /* 150 */ { week: 150, title: g('Emotion, situation, mood, ask for advice, request, poor', '감정, 상황, 기분, 가르침을 청하다, 요청, 가난한'), chapterTitle: '情感',
    words: [W('情感', 'qínggǎn', 'emotion', '감정'), W('情景', 'qíngjǐng', 'scene, situation', '장면, 상황'), W('情绪', 'qíngxù', 'mood', '기분'), W('请教', 'qǐngjiào', 'to ask for advice', '가르침을 청하다', pos.verb), W('请求', 'qǐngqiú', 'to request', '요청하다', pos.verb), W('穷', 'qióng', 'poor', '가난한', pos.adj)],
    listen: [P('这首歌充满了情感。', 'Zhè shǒu gē chōngmǎn le qínggǎn.', 'This song is full of emotion.', '이 노래는 감정이 가득해요.'), P('我想向您请教一个问题。', 'Wǒ xiǎng xiàng nín qǐngjiào yí ge wèntí.', 'I’d like to ask you a question.', '선생님께 질문을 하나 여쭙고 싶어요.')],
    builds: [build('I want to ask for your advice.', '당신에게 조언을 구하고 싶어요.', ['我', '想', '向', '您', '请教', '。'], ['请求', '穷'])],
    fill: fill(['他的', null, '很稳定。'], ['情绪'], ['情感', '穷']),
    bubble: P('我的请求很简单。', 'Wǒ de qǐngqiú hěn jiǎndān.', 'My request is very simple.', '제 요청은 아주 간단해요.'),
    dialogue: [A('你今天看起来心情不错，怎么了？', 'Nǐ jīntiān kànqǐlái xīnqíng búcuò, zěnme le?', 'You seem to be in a good mood today. What happened?', '오늘 기분이 좋아 보여요. 무슨 일 있어요?'), B('我刚刚在情景中看到一位老人，我向他请教了很多，他的情感让我很感动。我请求他留下联系方式，但他很穷。', 'Wǒ gānggāng zài qíngjǐng zhōng kàndào yí wèi lǎorén, wǒ xiàng tā qǐngjiào le hěn duō, tā de qínggǎn ràng wǒ hěn gǎndòng. Wǒ qǐngqiú tā liúxià liánxì fāngshì, dàn tā hěn qióng.', 'I just saw an old man in a scene. I asked him for a lot of advice, and his emotions moved me. I asked him to leave his contact details, but he is very poor.', '방금 어떤 장면에서 한 어르신을 봤는데, 가르침을 많이 청했어요. 그분의 감정에 감동했어요. 연락처를 남겨 달라고 부탁했는데, 그분이 아주 가난하셨어요.')],
    q: g('What did B ask the old man to leave?', 'B는 노인에게 무엇을 남겨 달라고 했나요?'),
    speaks: [speak(['我请求你帮我一个忙。'], 'Wǒ qǐngqiú nǐ bāng wǒ yí ge máng.', 'I ask you to do me a favour.', '부탁이 있는데 도와주실 수 있을까요?')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('情感', 'emotion', '감정'), N('情景', 'scene, situation', '장면, 상황'), N('情绪', 'mood', '기분'), N('请教', 'to ask for advice', '가르침을 청하다'), N('请求', 'to request', '요청하다'), N('穷', 'poor', '가난한')] }] },
];
