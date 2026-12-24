// HSK 6 exam prep, part O: lessons 141–150 (HSK 3.0 Level 6, words 4441–4500 in list order).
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

export const HSK6O: Lesson[] = [
  /* 141 */ { week: 141, title: g('Exception, interest, United Nations, go online, associate, link', '예외, 이자, 유엔, 인터넷에 연결하다, 연상하다, 연결하다'), chapterTitle: '例外',
    words: [W('例外', 'lìwài', 'exception', '예외'), W('利息', 'lìxī', 'interest', '이자'), W('联合国', 'Liánhéguó', 'United Nations', '유엔'), W('联网', 'liánwǎng', 'to go online', '인터넷에 연결하다', pos.verb), W('联想', 'liánxiǎng', 'to associate', '연상하다', pos.verb), W('链接', 'liànjiē', 'to link; link', '연결하다', pos.verb)],
    listen: [P('这次是个例外。', 'Zhè cì shì ge lìwài.', 'This time is an exception.', '이번만은 예외예요.'), P('联合国召开了会议。', 'Liánhéguó zhàokāi le huìyì.', 'The United Nations held a meeting.', '유엔이 회의를 열었어요.')],
    builds: [build('Please connect the device to the internet.', '기기를 인터넷에 연결해 주세요.', ['请', '把', '设备', '联网', '。'], ['例外', '利息'])],
    fill: fill(['银行按月计算', null, '。'], ['利息'], ['例外', '联网']),
    bubble: P('这个词让我联想到家乡。', 'Zhège cí ràng wǒ liánxiǎng dào jiāxiāng.', 'This word makes me think of my hometown.', '이 단어를 보니 고향이 떠올라요.'),
    dialogue: [A('你为什么还没联网？', 'Nǐ wèishénme hái méi liánwǎng?', 'Why are you still not online?', '왜 아직 인터넷에 연결하지 않았어요?'), B('没有例外，只是网速慢。我把链接发给大家，联合国的资料也在上面。存款的利息也要算清楚。', 'Méiyǒu lìwài, zhǐshì wǎngsù màn. Wǒ bǎ liànjiē fā gěi dàjiā, Liánhéguó de zīliào yě zài shàngmiàn. Cúnkuǎn de lìxī yě yào suàn qīngchu.', 'There is no exception; the internet is just slow. I will send the link to everyone, and the United Nations materials are on there as well. The interest on deposits also needs to be calculated clearly.', '예외는 없고 인터넷이 느릴 뿐이에요. 링크를 모두에게 보낼게요. 유엔 자료도 거기 있어요. 예금 이자도 분명히 계산해야 해요.')],
    q: g('What will B send everyone?', 'B는 모두에게 무엇을 보내나요?'),
    speaks: [speak(['请帮我联网。'], 'Qǐng bāng wǒ liánwǎng.', 'Please help me get online.', '인터넷 연결을 도와주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('例外', 'exception', '예외'), N('利息', 'interest', '이자'), N('联合国', 'United Nations', '유엔'), N('联网', 'to go online', '인터넷에 연결하다'), N('联想', 'to associate', '연상하다'), N('链接', 'to link; link', '연결하다')] }] },

  /* 142 */ { week: 142, title: g('Both shores, two poles, air-dry, material, expect, drench', '양안, 양극, 말리다, 재료, 예상하다, 흠뻑 적시다'), chapterTitle: '两岸',
    words: [W('两岸', 'liǎng’àn', 'both shores', '양안'), W('两极', 'liǎngjí', 'two poles', '양극'), W('晾', 'liàng', 'to air-dry', '말리다', pos.verb), W('料', 'liào', 'material', '재료'), W('料', 'liào', 'to expect', '예상하다', pos.verb), W('淋', 'lín', 'to drench', '흠뻑 적시다', pos.verb)],
    listen: [P('两岸的风景很美。', 'Liǎng’àn de fēngjǐng hěn měi.', 'The scenery on both shores is beautiful.', '양안의 풍경이 아주 아름다워요.'), P('衣服晾在阳台上。', 'Yīfu liàng zài yángtái shàng.', 'The clothes are drying on the balcony.', '옷이 베란다에 널려 있어요.')],
    builds: [build('The clothes are hanging out to dry.', '옷을 널어 말리고 있어요.', ['衣服', '正在', '晾', '着', '。'], ['料', '淋'])],
    fill: fill(['这种', null, '很便宜。'], ['材料'], ['料', '晾']),
    bubble: P('我没料到会下这么大的雨。', 'Wǒ méi liào dào huì xià zhème dà de yǔ.', 'I did not expect such heavy rain.', '이렇게 많이 올 줄은 몰랐어요.'),
    dialogue: [A('你们的食材准备好了吗？', 'Nǐmen de shícái zhǔnbèi hǎo le ma?', 'Did you prepare the ingredients?', '재료는 준비됐어요?'), B('差不多了。两岸的供货商都送来了。我没料到昨天下雨，衣服都淋湿了，只能晾在屋里。两极的气候差别很大，要注意。', 'Chàbuduō le. Liǎng’àn de gōnghuòshāng dōu sòng lái le. Wǒ méi liào dào zuótiān xià yǔ, yīfu dōu lín shī le, zhǐ néng liàng zài wū lǐ. Liǎngjí de qìhòu chābié hěn dà, yào zhùyì.', 'Almost done. Suppliers from both shores have all delivered. I did not expect it to rain yesterday, and the clothes got soaked, so I could only dry them indoors. The climate at the two poles differs a lot, so be careful.', '거의 다 됐어요. 양안의 공급업체가 모두 보내 왔어요. 어제 비가 올 줄 몰라서 옷이 다 젖어 실내에 말려야 했어요. 양극은 기후 차이가 커서 주의해야 해요.')],
    q: g('Why were the clothes dried indoors?', '옷은 왜 실내에서 말렸나요?'),
    speaks: [speak(['这些材料要先晾干。'], 'Zhèxiē cáiliào yào xiān liànggān.', 'These materials must be air-dried first.', '이 재료들은 먼저 말려야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('两岸', 'both shores', '양안'), N('两极', 'two poles', '양극'), N('晾', 'to air-dry', '말리다'), N('料', 'material', '재료'), N('料', 'to expect', '예상하다'), N('淋', 'to drench', '흠뻑 적시다')] }] },

  /* 143 */ { week: 143, title: g('Early morning, workflow, flow, browser, traffic, flow into', '새벽, 절차, 흐르다, 브라우저, 트래픽, 유입되다'), chapterTitle: '凌晨',
    words: [W('凌晨', 'língchén', 'in the wee hours', '새벽'), W('流程', 'liúchéng', 'process; workflow', '절차'), W('流动', 'liúdòng', 'to flow; to circulate', '흐르다', pos.verb), W('浏览器', 'liúlǎnqì', 'browser', '브라우저'), W('流量', 'liúliàng', 'traffic volume', '트래픽'), W('流入', 'liúrù', 'to flow into', '유입되다', pos.verb)],
    listen: [P('他凌晨就出发了。', 'Tā língchén jiù chūfā le.', 'He set off early in the morning.', '그는 새벽에 이미 출발했어요.'), P('河水在流动。', 'Héshuǐ zài liúdòng.', 'The river water is flowing.', '강물이 흐르고 있어요.')],
    builds: [build('The workflow has been simplified.', '업무 절차가 간소화되었어요.', ['工作', '流程', '已经', '简化', '了', '。'], ['流量', '浏览器'])],
    fill: fill(['请打开', null, '看看网页。'], ['浏览器'], ['流量', '流入']),
    bubble: P('网站的访问流量很高。', 'Wǎngzhàn de fǎngwèn liúliàng hěn gāo.', 'The website has very high traffic.', '사이트 방문 트래픽이 아주 많아요.'),
    dialogue: [A('系统是什么时候出的问题？', 'Xìtǒng shì shénme shíhou chū de wèntí?', 'When did the system go wrong?', '시스템에 언제 문제가 생겼어요?'), B('凌晨三点，流量突然暴增。问题出在流程的第二步，数据从别的系统流入了我们这里。大家用浏览器查看时都很慢。', 'Língchén sān diǎn, liúliàng tūrán bàozēng. Wèntí chū zài liúchéng de dì èr bù, shùjù cóng bié de xìtǒng liúrù le wǒmen zhèlǐ. Dàjiā yòng liúlǎnqì chákàn shí dōu hěn màn.', 'At three in the morning, traffic suddenly surged. The problem came from the second step of the workflow, where data flowed into our system from another one. Everyone’s browser was very slow when they checked.', '새벽 3시에 트래픽이 갑자기 몰렸어요. 문제는 절차 두 번째 단계에서 생겼어요. 다른 시스템에서 데이터가 우리 쪽으로 흘러 들어왔어요. 다들 브라우저로 확인하는데 아주 느렸어요.')],
    q: g('When did the traffic surge?', '트래픽은 언제 급증했나요?'),
    speaks: [speak(['请检查一下流程。'], 'Qǐng jiǎnchá yíxià liúchéng.', 'Please check the workflow.', '절차를 한번 점검해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('凌晨', 'in the wee hours', '새벽'), N('流程', 'process; workflow', '절차'), N('流动', 'to flow; to circulate', '흐르다'), N('浏览器', 'browser', '브라우저'), N('流量', 'traffic volume', '트래픽'), N('流入', 'to flow into', '유입되다')] }] },

  /* 144 */ { week: 144, title: g('Circulate, hallway, reveal, loophole, show, distance', '유통하다, 복도, 드러내다, 허점, 드러내다, 여정'), chapterTitle: '流通',
    words: [W('流通', 'liútōng', 'to circulate', '유통하다', pos.verb), W('楼道', 'lóudào', 'hallway', '복도'), W('露', 'lòu', 'to show', '드러내다', pos.verb), W('漏洞', 'lòudòng', 'loophole', '허점'), W('露', 'lù', 'to reveal', '드러나다', pos.verb), W('路程', 'lùchéng', 'distance traveled', '여정')],
    listen: [P('这种钱可以在市场上流通。', 'Zhè zhǒng qián kěyǐ zài shìchǎng shàng liútōng.', 'This money can circulate in the market.', '이 돈은 시장에서 유통될 수 있어요.'), P('楼道里很安静。', 'Lóudào lǐ hěn ānjìng.', 'The hallway is very quiet.', '복도는 아주 조용해요.')],
    builds: [build('There is a loophole in the rules.', '규정에 허점이 있어요.', ['规则', '里', '有', '一个', '漏洞', '。'], ['露', '路程'])],
    fill: fill(['这段', null, '很长，要走很久。'], ['路程'], ['楼道', '露']),
    bubble: P('他终于露出了笑容。', 'Tā zhōngyú lùchū le xiàoróng.', 'He finally showed a smile.', '그는 마침내 미소를 드러냈어요.'),
    dialogue: [A('这个系统的漏洞找到了吗？', 'Zhège xìtǒng de lòudòng zhǎodào le ma?', 'Have you found the loophole in this system?', '이 시스템의 허점은 찾았어요?'), B('找到了。楼道的监控有一个漏洞，别人从那里露出了信息。这段路程我们要把数据流通的每一段都看一遍。', 'Zhǎodào le. Lóudào de jiānkòng yǒu yí ge lòudòng, biérén cóng nàlǐ lùchū le xìnxī. Zhè duàn lùchéng wǒmen yào bǎ shùjù liútōng de měi yí duàn dōu kàn yí biàn.', 'Yes, we found it. The hallway surveillance has a loophole, and someone leaked information through it. For this whole journey, we must check every stage of data circulation again.', '찾았어요. 복도 감시 장치에 허점이 있어서 누군가 그곳으로 정보를 빼냈어요. 이 과정에서 데이터가 유통되는 모든 단계를 다시 봐야 해요.')],
    q: g('Where was the loophole?', '허점은 어디에 있었나요?'),
    speaks: [speak(['请不要露出秘密。'], 'Qǐng bú yào lòuchū mìmì.', 'Please do not reveal the secret.', '비밀을 드러내지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('流通', 'to circulate', '유통하다'), N('楼道', 'hallway', '복도'), N('露', 'to show', '드러내다'), N('漏洞', 'loophole', '허점'), N('露', 'to reveal', '드러나다'), N('路程', 'distance traveled', '여정')] }] },

  /* 145 */ { week: 145, title: g('Road conditions, road surface, record video, hire, record, journey', '도로 상황, 노면, 녹화하다, 채용하다, 녹음·녹화하다, 여정'), chapterTitle: '路况',
    words: [W('路况', 'lùkuàng', 'road conditions', '도로 상황'), W('路面', 'lùmiàn', 'road surface', '노면'), W('录像', 'lùxiàng', 'to record video', '녹화하다', pos.verb), W('录用', 'lùyòng', 'to hire', '채용하다', pos.verb), W('录制', 'lùzhì', 'to record', '녹화·녹음하다', pos.verb), W('旅程', 'lǚchéng', 'journey', '여정')],
    listen: [P('今天路况很好。', 'Jīntiān lùkuàng hěn hǎo.', 'Road conditions are good today.', '오늘 도로 상황이 아주 좋아요.'), P('这段路面很平。', 'Zhè duàn lùmiàn hěn píng.', 'This road surface is very smooth.', '이 노면은 아주 평탄해요.')],
    builds: [build('We recorded the video yesterday.', '우리는 어제 영상을 녹화했어요.', ['我们', '昨天', '录像', '了', '。'], ['录用', '旅程'])],
    fill: fill(['这是一段', null, '的旅程。'], ['难忘'], ['录制', '路面']),
    bubble: P('公司录用了三名新员工。', 'Gōngsī lùyòng le sān míng xīn yuángōng.', 'The company hired three new employees.', '회사는 신입 사원 세 명을 채용했어요.'),
    dialogue: [A('这次的旅程路况怎么样？', 'Zhè cì de lǚchéng lùkuàng zěnmeyàng?', 'How were the road conditions on this trip?', '이번 여정의 도로 상황은 어땠어요?'), B('路面有些湿滑，我们一路录像，把整个旅程都录制下来了。公司也因此录用了一位熟悉路况的司机。', 'Lùmiàn yǒuxiē shīhuá, wǒmen yílù lùxiàng, bǎ zhěnggè lǚchéng dōu lùzhì xiàlái le. Gōngsī yě yīncǐ lùyòng le yí wèi shúxī lùkuàng de sījī.', 'The road surface was a bit slippery. We filmed the whole way and recorded the entire journey. The company also hired a driver who knows the road conditions well.', '노면이 조금 미끄러웠어요. 길 내내 영상을 찍어서 여정 전체를 녹화했어요. 회사도 도로 상황을 잘 아는 운전기사를 채용했어요.')],
    q: g('Why did the company hire a driver?', '회사는 왜 운전기사를 채용했나요?'),
    speaks: [speak(['请录制一段视频。'], 'Qǐng lùzhì yí duàn shìpín.', 'Please record a short video.', '짧은 영상을 찍어 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('路况', 'road conditions', '도로 상황'), N('路面', 'road surface', '노면'), N('录像', 'to record video', '녹화하다'), N('录用', 'to hire', '채용하다'), N('录制', 'to record', '녹화·녹음하다'), N('旅程', 'journey', '여정')] }] },

  /* 146 */ { week: 146, title: g('Journey, fulfill, rate, green, wheel, ship', '여행길, 이행하다, 비율, 녹화하다, 바퀴, 선박'), chapterTitle: '旅途',
    words: [W('旅途', 'lǚtú', 'journey', '여행길'), W('履行', 'lǚxíng', 'to fulfill', '이행하다', pos.verb), W('率', 'lǜ', 'rate; ratio', '비율'), W('绿化', 'lǜhuà', 'to make green with plants', '녹화하다', pos.verb), W('轮', 'lún', 'wheel; round', '바퀴'), W('轮船', 'lúnchuán', 'ship', '선박')],
    listen: [P('旅途很愉快。', 'Lǚtú hěn yúkuài.', 'The journey was very pleasant.', '여행길이 아주 즐거웠어요.'), P('这艘轮船很大。', 'Zhè sōu lúnchuán hěn dà.', 'This ship is very big.', '이 배는 아주 커요.')],
    builds: [build('They must fulfill their promise.', '그들은 약속을 이행해야 해요.', ['他们', '必须', '履行', '承诺', '。'], ['绿化', '轮船'])],
    fill: fill(['这个城市正在', null, '街道。'], ['绿化'], ['履行', '轮']),
    bubble: P('出生率比去年高了一点。', 'Chūshēnglǜ bǐ qùnián gāo le yìdiǎn.', 'The birth rate is a bit higher than last year.', '출생률이 작년보다 조금 높아졌어요.'),
    dialogue: [A('你们的旅途顺利吗？', 'Nǐmen de lǚtú shùnlì ma?', 'Was your journey smooth?', '여행길은 순조로웠어요?'), B('挺顺利的。我们坐轮船过的河，司机也很履行承诺，按时送到了。沿途的绿化也很好，空气比例高，人也轻松。', 'Tǐng shùnlì de. Wǒmen zuò lúnchuán guò de hé, sījī yě hěn lǚxíng chéngnuò, ànshí sòngdào le. Yánlù de lǜhuà yě hěn hǎo, kōngqì bǐlì gāo, rén yě qīngsōng.', 'It was quite smooth. We crossed the river by ship, and the driver kept his promise and delivered us on time. The greenery along the way was also very good, the air was clean, and people felt relaxed.', '꽤 순조로웠어요. 배를 타고 강을 건넜고, 기사님도 약속을 지켜 제시간에 도착했어요. 길가 녹지도 좋았고 공기도 맑아서 다들 편안했어요.')],
    q: g('How did they cross the river?', '그들은 강을 어떻게 건넜나요?'),
    speaks: [speak(['我们要履行责任。'], 'Wǒmen yào lǚxíng zérèn.', 'We must fulfill our responsibilities.', '우리는 책임을 다해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('旅途', 'journey', '여행길'), N('履行', 'to fulfill', '이행하다'), N('率', 'rate; ratio', '비율'), N('绿化', 'to make green with plants', '녹화하다'), N('轮', 'wheel; round', '바퀴'), N('轮船', 'ship', '선박')] }] },

  /* 147 */ { week: 147, title: g('Take turns, wheelchair, wheel, forum, land, fall behind', '교대로 하다, 휠체어, 바퀴, 포럼, 착륙하다, 뒤처지다'), chapterTitle: '轮流',
    words: [W('轮流', 'lúnliú', 'to take turns', '교대로 하다', pos.verb), W('轮椅', 'lúnyǐ', 'wheelchair', '휠체어'), W('轮子', 'lúnzi', 'wheel', '바퀴'), W('论坛', 'lùntán', 'forum', '포럼'), W('落地', 'luòdì', 'to land', '착륙하다', pos.verb), W('落后', 'luòhòu', 'to fall behind', '뒤처지다', pos.verb)],
    listen: [P('我们轮流打扫教室。', 'Wǒmen lúnliú dǎsǎo jiàoshì.', 'We take turns cleaning the classroom.', '우리는 교대로 교실을 청소해요.'), P('这辆车的轮子坏了。', 'Zhè liàng chē de lúnzi huài le.', 'The wheel of this car is broken.', '이 차의 바퀴가 망가졌어요.')],
    builds: [build('The plane landed safely.', '비행기가 안전하게 착륙했어요.', ['飞机', '安全', '落地', '了', '。'], ['轮椅', '落后'])],
    fill: fill(['他坐着', null, '参加了比赛。'], ['轮椅'], ['轮子', '论坛']),
    bubble: P('我们不能落后于别人。', 'Wǒmen bù néng luòhòu yú biérén.', 'We cannot fall behind others.', '우리는 남보다 뒤처지면 안 돼요.'),
    dialogue: [A('论坛上大家怎么发言？', 'Lùntán shàng dàjiā zěnme fāyán?', 'How do people speak at the forum?', '포럼에서 다들 어떻게 발언해요?'), B('轮流发言。有位朋友坐着轮椅，他的轮子坏了，但他还是准时参加。没有人落后，大家都很尊重他。', 'Lúnliú fāyán. Yǒu wèi péngyou zuò zhe lúnyǐ, tā de lúnzi huài le, dàn tā háishi zhǔnshí cānjiā. Méiyǒu rén luòhòu, dàjiā dōu hěn zūnzhòng tā.', 'We speak in turns. A friend in a wheelchair came on time even though his wheel was broken. Nobody fell behind, and everyone respects him.', '차례대로 발언해요. 휠체어를 타는 친구가 있는데 바퀴가 고장 났어도 제시간에 참석했어요. 아무도 뒤처지지 않았고 다들 그를 존중해요.')],
    q: g('What broke?', '무엇이 고장 났나요?'),
    speaks: [speak(['请轮流发言。'], 'Qǐng lúnliú fāyán.', 'Please speak in turns.', '차례대로 발언해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('轮流', 'to take turns', '교대로 하다'), N('轮椅', 'wheelchair', '휠체어'), N('轮子', 'wheel', '바퀴'), N('论坛', 'forum', '포럼'), N('落地', 'to land', '착륙하다'), N('落后', 'to fall behind', '뒤처지다')] }] },

  /* 148 */ { week: 148, title: g('Careless, dock, ant, particle, bury, stride', '대충하는, 부두, 개미, 어기사, 묻다, 내딛다'), chapterTitle: '马虎',
    words: [W('马虎', 'mǎhu', 'careless; sloppy', '대충하는', pos.adj), W('码头', 'mǎtóu', 'dock', '부두'), W('蚂蚁', 'mǎyǐ', 'ant', '개미'), W('嘛', 'ma', 'particle showing obviousness', '어기사', pos.interj), W('埋', 'mái', 'to bury', '묻다', pos.verb), W('迈', 'mài', 'to stride', '내딛다', pos.verb)],
    listen: [P('别马虎，要认真检查。', 'Bié mǎhu, yào rènzhēn jiǎnchá.', 'Don’t be careless; check carefully.', '대충하지 말고 꼼꼼히 확인하세요.'), P('码头上有很多船。', 'Mǎtóu shàng yǒu hěn duō chuán.', 'There are many boats at the dock.', '부두에는 배가 많아요.')],
    builds: [build('Ants are very small.', '개미는 아주 작아요.', ['蚂蚁', '很', '小', '嘛', '。'], ['码头', '埋'])],
    fill: fill(['我们要', null, '一步步向前。'], ['迈'], ['埋', '马虎']),
    bubble: P('这件事你别马虎，知道吗？', 'Zhè jiàn shì nǐ bié mǎhu, zhīdào ma?', 'Don’t be careless about this, okay?', '이 일은 대충하지 마, 알겠지?'),
    dialogue: [A('你们装卸货物的速度怎么样？', 'Nǐmen zhuāngxiè huòwù de sùdù zěnmeyàng?', 'How fast are you loading and unloading the goods?', '화물을 싣고 내리는 속도는 어때요?'), B('码头的工人很认真，不能马虎。有些箱子里像蚂蚁一样的虫子还得清理，我们要把坏的埋掉，然后迈步继续。这点我们很清楚嘛。', 'Mǎtóu de gōngrén hěn rènzhēn, bù néng mǎhu. Yǒuxiē xiāngzi lǐ xiàng mǎyǐ yíyàng de chóngzi hái děi qīnglǐ, wǒmen yào bǎ huài de mái diào, ránhòu mài bù jìxù. Zhè diǎn wǒmen hěn qīngchu ma.', 'The dock workers are very careful and cannot be sloppy. Some boxes have bugs like ants that must be cleared out, so we bury the damaged ones and then move on. We are very clear about this, of course.', '부두 노동자들은 아주 성실해서 대충할 수 없어요. 일부 상자에는 개미 같은 벌레가 있어서 치워야 하고, 손상된 것은 묻고 다음으로 나아가요. 우리는 이 점을 잘 알고 있어요.')],
    q: g('What do they bury?', '무엇을 묻나요?'),
    speaks: [speak(['我们不要马虎。'], 'Wǒmen bú yào mǎhu.', 'We must not be careless.', '우리는 대충하면 안 돼요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('马虎', 'careless; sloppy', '대충하는'), N('码头', 'dock', '부두'), N('蚂蚁', 'ant', '개미'), N('嘛', 'particle showing obviousness', '어기사'), N('埋', 'to bury', '묻다'), N('迈', 'to stride', '내딛다')] }] },

  /* 149 */ { week: 149, title: g('Microphone, endless, comic, blind person, brave, take risks', '마이크, 긴, 만화, 시각장애인, 무릅쓰다, 모험하다'), chapterTitle: '麦克风',
    words: [W('麦克风', 'màikèfēng', 'microphone', '마이크'), W('漫长', 'màncháng', 'very long; endless', '긴', pos.adj), W('漫画', 'mànhuà', 'comic; cartoon', '만화'), W('盲人', 'mángrén', 'blind person', '시각장애인'), W('冒', 'mào', 'to brave', '무릅쓰다', pos.verb), W('冒险', 'màoxiǎn', 'to take risks', '모험하다', pos.verb)],
    listen: [P('请对着麦克风说话。', 'Qǐng duìzhe màikèfēng shuōhuà.', 'Please speak into the microphone.', '마이크에 대고 말씀해 주세요.'), P('这段路很漫长。', 'Zhè duàn lù hěn màncháng.', 'This road is very long.', '이 길은 아주 멀고 길어요.')],
    builds: [build('He is reading a comic book.', '그는 만화책을 읽고 있어요.', ['他', '正在', '看', '漫画书', '。'], ['盲人', '冒险'])],
    fill: fill(['他是一位', null, '，但很乐观。'], ['盲人'], ['漫画', '冒险']),
    bubble: P('我不想冒险。', 'Wǒ bù xiǎng màoxiǎn.', 'I do not want to take risks.', '모험은 하고 싶지 않아요.'),
    dialogue: [A('你为什么愿意接这个节目？', 'Nǐ wèishénme yuànyì jiē zhège jiémù?', 'Why are you willing to take this show?', '왜 이 프로그램을 맡기로 했어요?'), B('我想帮盲人朋友讲述漫长的人生故事。我不怕冒险，只是要对着麦克风讲清楚。以前我也画过漫画，所以我很有信心。', 'Wǒ xiǎng bāng mángrén péngyou jiǎngshù màncháng de rénshēng gùshi. Wǒ bú pà màoxiǎn, zhǐshì yào duìzhe màikèfēng jiǎng qīngchu. Yǐqián wǒ yě huà guo mànhuà, suǒyǐ wǒ hěn yǒu xìnxīn.', 'I want to help my blind friends tell long life stories. I am not afraid to take risks; I just need to speak clearly into the microphone. I used to draw comics too, so I am very confident.', '시각장애인 친구들을 위해 긴 인생 이야기를 들려주고 싶어요. 모험은 두렵지 않고 마이크에 대고 분명히 말하면 돼요. 예전에 만화도 그려서 자신이 있어요.')],
    q: g('Who does B want to help?', 'B는 누구를 돕고 싶어 하나요?'),
    speaks: [speak(['我愿意冒险尝试。'], 'Wǒ yuànyì màoxiǎn chángshì.', 'I am willing to take a risk and try.', '위험을 무릅쓰고 시도해 보고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('麦克风', 'microphone', '마이크'), N('漫长', 'very long; endless', '긴'), N('漫画', 'comic; cartoon', '만화'), N('盲人', 'blind person', '시각장애인'), N('冒', 'to brave', '무릅쓰다'), N('冒险', 'to take risks', '모험하다')] }] },

  /* 150 */ { week: 150, title: g('Trade, coal, plum blossom, eyebrow, beautiful, make up for', '무역, 석탄, 매화, 눈썹, 아름다운, 메우다'), chapterTitle: '贸易',
    words: [W('贸易', 'màoyì', 'trade', '무역'), W('煤', 'méi', 'coal', '석탄'), W('梅花', 'méihuā', 'plum blossom', '매화'), W('眉毛', 'méimao', 'eyebrow', '눈썹'), W('美观', 'měiguān', 'beautiful', '아름다운', pos.adj), W('弥补', 'míbǔ', 'to make up for', '메우다', pos.verb)],
    listen: [P('两国的贸易越来越多。', 'Liǎng guó de màoyì yuè lái yuè duō.', 'Trade between the two countries keeps growing.', '두 나라의 무역이 점점 늘어나요.'), P('院子里开满了梅花。', 'Yuànzi lǐ kāi mǎn le méihuā.', 'The yard is full of plum blossoms.', '마당에 매화가 가득 피었어요.')],
    builds: [build('This building looks beautiful.', '이 건물은 보기에 아름다워요.', ['这座', '建筑', '看起来', '很', '美观', '。'], ['煤', '弥补'])],
    fill: fill(['她画了', null, '很细。'], ['眉毛'], ['梅花', '煤']),
    bubble: P('我们要弥补这个错误。', 'Wǒmen yào míbǔ zhège cuòwù.', 'We must make up for this mistake.', '우리는 이 실수를 메워야 해요.'),
    dialogue: [A('这次贸易合作怎么样？', 'Zhè cì màoyì hézuò zěnmeyàng?', 'How is this trade cooperation going?', '이번 무역 협력은 어때요?'), B('很顺利，但煤的运输出过问题。我们正在弥补损失。包装也很美观，像梅花一样好看，客户很满意，连眉毛都要笑开了。', 'Hěn shùnlì, dàn méi de yùnshū chū guo wèntí. Wǒmen zhèngzài míbǔ sǔnshī. Bāozhuāng yě hěn měiguān, xiàng méihuā yíyàng hǎokàn, kèhù hěn mǎnyì, lián méimao dōu yào xiào kāi le.', 'Very smoothly, but there were problems with coal transport. We are making up for the losses. The packaging is also beautiful, pretty like plum blossoms, and the customers are very satisfied, so satisfied that their eyebrows are lifted with smiles.', '순조로워요. 다만 석탄 운송에 문제가 있었는데 손실을 메우고 있어요. 포장도 매화처럼 아름답고 고객들도 아주 만족해요. 눈썹이 다 올라갈 만큼 웃고 있어요.')],
    q: g('What had problems?', '무엇에 문제가 있었나요?'),
    speaks: [speak(['我们要弥补损失。'], 'Wǒmen yào míbǔ sǔnshī.', 'We must make up for the losses.', '우리는 손실을 메워야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('贸易', 'trade', '무역'), N('煤', 'coal', '석탄'), N('梅花', 'plum blossom', '매화'), N('眉毛', 'eyebrow', '눈썹'), N('美观', 'beautiful', '아름다운'), N('弥补', 'to make up for', '메우다')] }] },
];
