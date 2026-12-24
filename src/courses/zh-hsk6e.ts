// HSK 6 exam prep, part E: lessons 41–50 (HSK 3.0 Level 6, words 3841–3900 in list order).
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

export const HSK6E: Lesson[] = [
  /* 41 */ { week: 41, title: g('Thunder, create, war, minister, shocked, earth', '천둥치다, 만들다, 전쟁하다, 대신, 깜짝 놀라다, 대지'), chapterTitle: '打雷',
    words: [W('打雷', 'dǎléi', 'to thunder', '천둥치다', pos.verb), W('打造', 'dǎzào', 'to create; to build', '만들다', pos.verb), W('打仗', 'dǎzhàng', 'to fight a battle', '전쟁하다', pos.verb), W('大臣', 'dàchén', 'minister; court official', '대신'), W('大吃一惊', 'dàchī-yìjīng', 'to be greatly startled', '깜짝 놀라다'), W('大地', 'dàdì', 'the earth; the land', '대지')],
    listen: [P('外面打雷了。', 'Wàimiàn dǎléi le.', 'It is thundering outside.', '밖에서 천둥이 쳐요.'), P('这座城市是他一手打造的。', 'Zhè zuò chéngshì shì tā yìshǒu dǎzào de.', 'He built this city single-handedly.', '이 도시는 그가 혼자 힘으로 만들었어요.')],
    builds: [build('The thunder shocked everyone.', '천둥소리에 모두 깜짝 놀랐어요.', ['打雷', '让大家', '大吃一惊', '。'], ['大地', '打仗'])],
    fill: fill(['这一声雷，震得', null, '都在晃。'], ['大地'], ['打仗', '大臣']),
    bubble: P('大地在震动。', 'Dàdì zài zhèndòng.', 'The earth is shaking.', '땅이 흔들리고 있어요.'),
    dialogue: [A('昨晚你们那边怎么样？', 'Zuówǎn nǐmen nàbian zěnmeyàng?', 'How was it over there last night?', '어젯밤 그쪽은 어땠어요?'), B('下大雨，还打雷，大家都大吃一惊。我们以前没打过仗，但是那一夜，大地都在晃，大家非常紧张。', 'Xià dà yǔ, hái dǎléi, dàjiā dōu dàchī-yìjīng. Wǒmen yǐqián méi dǎ guo zhàng, dànshì nà yí yè, dàdì dōu zài huàng, dàjiā fēicháng jǐnzhāng.', 'It poured and thundered, and everyone was shocked. We have never fought a war before, but that night the ground was shaking, and everyone was very nervous.', '비가 많이 오고 천둥도 쳐서 다들 깜짝 놀랐어요. 전쟁을 치른 적은 없지만 그 밤에는 땅이 흔들려서 모두 많이 긴장했어요.')],
    q: g('What happened last night?', '어젯밤 무슨 일이 있었나요?'),
    speaks: [speak(['这支队伍是大臣打造的。'], 'Zhè zhī duìwu shì dàchén dǎzào de.', 'This team was built by a minister.', '이 조직은 대신이 만들었어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('打雷', 'to thunder', '천둥치다'), N('打造', 'to create; to build', '만들다'), N('打仗', 'to fight a battle', '전쟁하다'), N('大臣', 'minister; court official', '대신'), N('大吃一惊', 'to be greatly startled', '깜짝 놀라다'), N('大地', 'the earth; the land', '대지')] }] },

  /* 42 */ { week: 42, title: g('Mostly, generous, substantially, everybody, ambassador, master', '대부분, 관대한, 대폭, 여러분, 대사, 거장'), chapterTitle: '大都',
    words: [W('大都', 'dàdū', 'mostly; for the most part', '대부분', pos.adv), W('大方', 'dàfang', 'generous; natural and at ease', '관대한', pos.adj), W('大幅', 'dàfú', 'substantially', '대폭', pos.adv), W('大伙儿', 'dàhuǒr', 'everybody', '여러분', pos.pron), W('大使', 'dàshǐ', 'ambassador', '대사'), W('大师', 'dàshī', 'great master', '거장')],
    listen: [P('他很大方，愿意帮助别人。', 'Tā hěn dàfang, yuànyì bāngzhù biérén.', 'He is generous and willing to help others.', '그는 관대해서 남을 기꺼이 도와요.'), P('大使在会上讲了话。', 'Dàshǐ zài huì shàng jiǎng le huà.', 'The ambassador spoke at the meeting.', '대사가 회의에서 연설했어요.')],
    builds: [build('This master is very generous.', '이 거장은 아주 관대해요.', ['这位', '大师', '很', '大方', '。'], ['大幅', '大使'])],
    fill: fill(['这个活动的收入', null, '增加了。'], ['大幅'], ['大方', '大伙儿']),
    bubble: P('大伙儿一起加油！', 'Dàhuǒr yìqǐ jiāyóu!', 'Everyone, let’s cheer together!', '여러분, 다 같이 힘냅시다!'),
    dialogue: [A('这次交流会的主要嘉宾是谁？', 'Zhè cì jiāoliúhuì de zhǔyào jiābīn shì shéi?', 'Who are the main guests at this exchange meeting?', '이번 교류회의 주요 손님은 누구예요?'), B('大都是学者，还有一位大使和一位大师。大伙儿都很大方，愿意分享经验。我们的收入也大幅提升了。', 'Dàdū shì xuézhě, hái yǒu yí wèi dàshǐ hé yí wèi dàshī. Dàhuǒr dōu hěn dàfang, yuànyì fēnxiǎng jīngyàn. Wǒmen de shōurù yě dàfú tíshēng le.', 'Mostly scholars, plus one ambassador and one master. Everyone is generous and willing to share experience. Our income has also risen substantially.', '대부분 학자이고 대사 한 분과 거장 한 분도 계세요. 다들 관대해서 경험을 나누려고 해요. 저희 수입도 크게 늘었어요.')],
    q: g('Who are most of the guests?', '대부분의 손님은 누구인가요?'),
    speaks: [speak(['大家都很大方，请放心。'], 'Dàjiā dōu hěn dàfang, qǐng fàngxīn.', 'Everyone is generous, so please rest assured.', '다들 너그러우니 안심하세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('大都', 'mostly; for the most part', '대부분'), N('大方', 'generous; natural and at ease', '관대한'), N('大幅', 'substantially', '대폭'), N('大伙儿', 'everybody', '여러분'), N('大使', 'ambassador', '대사'), N('大师', 'great master', '거장')] }] },

  /* 43 */ { week: 43, title: g('Oceania, roughly, dazed, treat, cost, loan', '오세아니아, 대략, 멍한, 대우하다, 대가, 대출'), chapterTitle: '大洋洲',
    words: [W('大洋洲', 'Dàyángzhōu', 'Oceania', '오세아니아'), W('大致', 'dàzhì', 'general; roughly', '대략', pos.adj), W('呆', 'dāi', 'dazed; foolish', '멍한', pos.adj), W('待', 'dài', 'to treat; to wait for', '대우하다', pos.verb), W('代价', 'dàijià', 'price; cost', '대가'), W('贷款', 'dàikuǎn', 'loan', '대출')],
    listen: [P('大洋洲有很多美丽的岛屿。', 'Dàyángzhōu yǒu hěn duō měilì de dǎoyǔ.', 'Oceania has many beautiful islands.', '오세아니아에는 아름다운 섬이 많아요.'), P('他听到消息后呆住了。', 'Tā tīngdào xiāoxi hòu dāi zhù le.', 'He was stunned after hearing the news.', '그는 그 소식을 듣고 멍해졌어요.')],
    builds: [build('He treats every guest with respect.', '그는 모든 손님을 정중하게 대해요.', ['他', '待', '每位', '客人', '很', '有礼貌', '。'], ['大致', '贷款'])],
    fill: fill(['这笔', null, '的利息很低。'], ['贷款'], ['代价', '呆']),
    bubble: P('这样做的代价很大。', 'Zhèyàng zuò de dàijià hěn dà.', 'The cost of doing this is very high.', '이렇게 하는 대가가 아주 커요.'),
    dialogue: [A('你们的旅行计划定了吗？', 'Nǐmen de lǚxíng jìhuà dìng le ma?', 'Have you finalized your travel plan?', '여행 계획은 정하셨어요?'), B('大致定了，去大洋洲。我想先申请贷款，不过利息有点高。别呆在家里，我们要想清楚代价。', 'Dàzhì dìng le, qù Dàyángzhōu. Wǒ xiǎng xiān shēnqǐng dàikuǎn, búguò lìxī yǒudiǎn gāo. Bié dāi zài jiālǐ, wǒmen yào xiǎng qīngchu dàijià.', 'Roughly settled: we are going to Oceania. I want to apply for a loan first, but the interest is a bit high. Don’t just stay at home; we need to think clearly about the cost.', '대략 정했어요. 오세아니아로 가요. 먼저 대출을 신청하려는데 이자가 조금 높아요. 집에만 있지 말고 대가를 잘 따져 봐요.')],
    q: g('What is B worried about?', 'B는 무엇을 걱정하나요?'),
    speaks: [speak(['他待人非常热情。'], 'Tā dài rén fēicháng rèqíng.', 'He treats people very warmly.', '그는 사람을 아주 따뜻하게 대해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('大洋洲', 'Oceania', '오세아니아'), N('大致', 'general; roughly', '대략'), N('呆', 'dazed; foolish', '멍한'), N('待', 'to treat; to wait for', '대우하다'), N('代价', 'price; cost', '대가'), N('贷款', 'loan', '대출')] }] },

  /* 44 */ { week: 44, title: g('Lead, simple, monotonous, delay, worry, protein', '이끌다, 단순한, 단조로운, 지연시키다, 걱정하다, 단백질'), chapterTitle: '带领',
    words: [W('带领', 'dàilǐng', 'to lead; to guide', '이끌다', pos.verb), W('代理', 'dàilǐ', 'to act for; agent', '대리하다', pos.verb), W('单纯', 'dānchún', 'simple; pure', '단순한', pos.adj), W('单调', 'dāndiào', 'monotonous', '단조로운', pos.adj), W('耽误', 'dānwu', 'to delay; to hold up', '지연시키다', pos.verb), W('担忧', 'dānyōu', 'to worry', '걱정하다', pos.verb)],
    listen: [P('他带领大家完成了任务。', 'Tā dàilǐng dàjiā wánchéng le rènwu.', 'He led everyone to complete the task.', '그는 모두를 이끌어 임무를 완수했어요.'), P('工作太单调，让人很累。', 'Gōngzuò tài dāndiào, ràng rén hěn lèi.', 'The work is too monotonous and tiring.', '일이 너무 단조로워서 피곤해요.')],
    builds: [build('Don’t worry, I will not delay the work.', '걱정 마세요, 제가 일을 지연시키지는 않을게요.', ['你', '别担忧', '，', '我', '不会', '耽误', '工作', '。'], ['代理', '单纯'])],
    fill: fill(['他是我们的', null, '，负责对接客户。'], ['代理'], ['带领', '担忧']),
    bubble: P('他的想法很单纯。', 'Tā de xiǎngfǎ hěn dānchún.', 'His thinking is very simple.', '그의 생각은 아주 단순해요.'),
    dialogue: [A('你们的新项目怎么样？', 'Nǐmen de xīn xiàngmù zěnmeyàng?', 'How is your new project going?', '새 프로젝트는 어때요?'), B('是我带领团队做的。虽然过程有点单调，但是没有耽误进度。大家不用担忧，蛋白质类的产品也按时上市了。', 'Shì wǒ dàilǐng tuánduì zuò de. Suīrán guòchéng yǒudiǎn dāndiào, dànshì méiyǒu dānwu jìndù. Dàjiā bú yòng dānyōu, dànbáizhì lèi de chǎnpǐn yě ànshí shàngshì le.', 'I led the team on it. Although the process was a bit monotonous, it did not delay the schedule. Everyone need not worry; the protein products also hit the market on time.', '제가 팀을 이끌었어요. 과정은 조금 단조로웠지만 진도는 늦지 않았어요. 걱정하지 마세요. 단백질 제품도 제때 출시됐어요.')],
    q: g('Did the project fall behind schedule?', '프로젝트는 일정이 늦어졌나요?'),
    speaks: [speak(['我们要带领大家完成目标。'], 'Wǒmen yào dàilǐng dàjiā wánchéng mùbiāo.', 'We must lead everyone to reach the goal.', '우리는 모두를 이끌어 목표를 이뤄야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('带领', 'to lead; to guide', '이끌다'), N('代理', 'to act for; agent', '대리하다'), N('单纯', 'simple; pure', '단순한'), N('单调', 'monotonous', '단조로운'), N('耽误', 'to delay; to hold up', '지연시키다'), N('担忧', 'to worry', '걱정하다')] }] },

  /* 45 */ { week: 45, title: g('Protein, born, on the spot, originally, contemporary, nowadays', '단백질, 탄생하다, 현장에서, 당초, 현대의, 오늘날'), chapterTitle: '蛋白质',
    words: [W('蛋白质', 'dànbáizhì', 'protein', '단백질'), W('诞生', 'dànshēng', 'to be born; to come into being', '탄생하다', pos.verb), W('当场', 'dāngchǎng', 'on the spot', '현장에서', pos.adv), W('当初', 'dāngchū', 'originally; at that time', '당초', pos.noun), W('当代', 'dāngdài', 'the present age', '현대의', pos.noun), W('当今', 'dāngjīn', 'nowadays', '오늘날', pos.noun)],
    listen: [P('这个新产品诞生在去年。', 'Zhège xīn chǎnpǐn dànshēng zài qùnián.', 'This new product was born last year.', '이 신제품은 작년에 탄생했어요.'), P('当今社会变化很快。', 'Dāngjīn shèhuì biànhuà hěn kuài.', 'Society changes very fast nowadays.', '오늘날 사회는 변화가 아주 빨라요.')],
    builds: [build('This food is rich in protein.', '이 음식은 단백질이 풍부해요.', ['这种食物', '富含', '蛋白质', '。'], ['当场', '当代'])],
    fill: fill(['他', null, '就说出了答案。'], ['当场'], ['诞生', '当初']),
    bubble: P('当初我们只是想做一个小项目。', 'Dāngchū wǒmen zhǐshì xiǎng zuò yí ge xiǎo xiàngmù.', 'Originally we just wanted to do a small project.', '처음에는 우리가 작은 프로젝트만 하려고 했어요.'),
    dialogue: [A('这个产品是怎么诞生的？', 'Zhège chǎnpǐn shì zěnme dànshēng de?', 'How was this product born?', '이 제품은 어떻게 탄생했어요?'), B('当初只是个小想法。当代人越来越重视健康，所以我们加入了蛋白质配方。当场试吃的人都很满意，当今市场也很看好它。', 'Dāngchū zhǐshì ge xiǎo xiǎngfǎ. Dāngdài rén yuèlái yuè zhòngshì jiànkāng, suǒyǐ wǒmen jiārù le dànbáizhì pèifāng. Dāngchǎng shìchī de rén dōu hěn mǎnyì, dāngjīn shìchǎng yě hěn kànzhòng tā.', 'Originally it was just a small idea. People today care more and more about health, so we added a protein formula. Everyone who tasted it on the spot was satisfied, and the market today also looks favorably on it.', '처음에는 작은 아이디어였어요. 요즘 사람들은 건강을 점점 더 중시해서 단백질 배합을 넣었어요. 그 자리에서 시식한 사람들은 모두 만족했고 오늘날 시장에서도 좋게 보고 있어요.')],
    q: g('Why did they add protein?', '왜 단백질을 넣었나요?'),
    speaks: [speak(['我当场就决定了。'], 'Wǒ dāngchǎng jiù juédìng le.', 'I decided on the spot.', '저는 그 자리에서 바로 결정했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('蛋白质', 'protein', '단백질'), N('诞生', 'to be born; to come into being', '탄생하다'), N('当场', 'on the spot', '현장에서'), N('当初', 'originally; at that time', '당초'), N('当代', 'the present age', '현대의'), N('当今', 'nowadays', '오늘날')] }] },

  /* 46 */ { week: 46, title: g('Face to face, present moment, elected, file, that day, island', '얼굴을 마주하고, 현재, 당선되다, 서류철, 그날, 섬'), chapterTitle: '当面',
    words: [W('当面', 'dāngmiàn', 'face to face; in person', '얼굴을 마주하고', pos.adv), W('当下', 'dāngxià', 'the present moment', '현재', pos.noun), W('当选', 'dāngxuǎn', 'to be elected', '당선되다', pos.verb), W('档案', 'dàng’àn', 'file; record', '서류철'), W('当天', 'dàngtiān', 'that day', '그날', pos.noun), W('岛', 'dǎo', 'island', '섬')],
    listen: [P('有话要当面说。', 'Yǒu huà yào dāngmiàn shuō.', 'If you have something to say, say it face to face.', '할 말은 얼굴을 보고 하세요.'), P('他当选了班长。', 'Tā dāngxuǎn le bānzhǎng.', 'He was elected class leader.', '그는 반장으로 뽑혔어요.')],
    builds: [build('The island is beautiful.', '이 섬은 아름다워요.', ['这座', '岛', '很', '美', '。'], ['档案', '当天'])],
    fill: fill(['请把资料放进', null, '里。'], ['档案'], ['当天', '当选']),
    bubble: P('当下最重要的是保护好大家。', 'Dāngxià zuì zhòngyào de shì bǎohù hǎo dàjiā.', 'What matters most right now is protecting everyone.', '지금 가장 중요한 것은 모두를 지키는 거예요.'),
    dialogue: [A('你什么时候把档案交给我们？', 'Nǐ shénme shíhou bǎ dàng’àn jiāo gěi wǒmen?', 'When will you hand the files over to us?', '서류는 언제 저희에게 주실 거예요?'), B('当天就交。我们之前在岛上开会，当面讨论了一次。选举结果也出来了，我当选了负责人，当下我要先整理档案。', 'Dàngtiān jiù jiāo. Wǒmen zhīqián zài dǎo shàng kāihuì, dāngmiàn tǎolùn le yí cì. Xuǎnjǔ jiéguǒ yě chūlái le, wǒ dāngxuǎn le fùzérén, dāngxià wǒ yào xiān zhěnglǐ dàng’àn.', 'I will hand them over that same day. We held a meeting on the island earlier and discussed it face to face. The election results are also out, and I was elected the person in charge. Right now I need to organize the files first.', '그날 바로 드릴게요. 전에 섬에서 회의를 하며 직접 한 번 논의했어요. 선거 결과도 나왔고 제가 책임자로 당선됐어요. 지금은 먼저 서류를 정리해야 해요.')],
    q: g('What role was B elected to?', 'B는 어떤 역할로 당선됐나요?'),
    speaks: [speak(['我想当面感谢你。'], 'Wǒ xiǎng dāngmiàn gǎnxiè nǐ.', 'I want to thank you in person.', '직접 만나서 감사 인사를 드리고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('当面', 'face to face; in person', '얼굴을 마주하고'), N('当下', 'the present moment', '현재'), N('当选', 'to be elected', '당선되다'), N('档案', 'file; record', '서류철'), N('当天', 'that day', '그날'), N('岛', 'island', '섬')] }] },

  /* 47 */ { week: 47, title: g('Go bankrupt, change buses, mentor, morality, actually, enough', '파산하다, 갈아타다, 지도교수, 도덕, 오히려, 충분하다'), chapterTitle: '倒闭',
    words: [W('倒闭', 'dǎobì', 'to go bankrupt', '파산하다', pos.verb), W('倒车', 'dǎochē', 'to change buses or trains', '갈아타다', pos.verb), W('导师', 'dǎoshī', 'mentor; academic advisor', '지도교수'), W('道德', 'dàodé', 'morality; ethics', '도덕'), W('倒是', 'dàoshì', 'actually; on the contrary', '오히려', pos.adv), W('得了', 'déle', 'enough; that’s enough', '충분하다', pos.verb)],
    listen: [P('这家公司倒闭了。', 'Zhè jiā gōngsī dǎobì le.', 'This company went bankrupt.', '이 회사는 파산했어요.'), P('我的导师很严格。', 'Wǒ de dǎoshī hěn yángé.', 'My mentor is very strict.', '제 지도교수님은 아주 엄격하세요.')],
    builds: [build('Morality matters more than money.', '도덕은 돈보다 중요해요.', ['道德', '比', '钱', '更', '重要', '。'], ['倒车', '倒是'])],
    fill: fill(['你这样做，', null, '不太合适。'], ['倒是'], ['倒闭', '导师']),
    bubble: P('够了，得了。', 'Gòu le, déle.', 'That’s enough.', '됐어, 그만해.'),
    dialogue: [A('你的论文怎么样了？', 'Nǐ de lùnwén zěnmeyàng le?', 'How is your thesis going?', '논문은 어떻게 됐어요?'), B('导师说这个结论很好，我倒是觉得还要再改。要是我们的研究经费倒闭了，就得倒车换别的项目。做研究要守道德，这一点不能省。', 'Dǎoshī shuō zhège jiélùn hěn hǎo, wǒ dàoshì juéde háiyào zài gǎi. Yàoshi wǒmen de yánjiū jīngfèi dǎobì le, jiù děi dǎochē huàn biéde xiàngmù. Zuò yánjiū yào shǒu dàodé, zhè yìdiǎn bù néng shěng.', 'My mentor says the conclusion is good, but I actually think it needs more revision. If our research funding collapsed, we would have to switch to another project. Doing research requires keeping ethical standards, and that point cannot be skipped.', '지도교수님은 결론이 좋다고 하시는데 저는 오히려 더 고쳐야 한다고 생각해요. 연구비가 끊기면 다른 프로젝트로 옮겨 가야 해요. 연구는 도덕을 지켜야 하고 이 점은 생략할 수 없어요.')],
    q: g('What does B think the conclusion needs?', 'B는 결론에 무엇이 필요하다고 생각하나요?'),
    speaks: [speak(['这些就够了，得了。'], 'Zhèxiē jiù gòu le, déle.', 'This is enough, that’s it.', '이 정도면 충분해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('倒闭', 'to go bankrupt', '파산하다'), N('倒车', 'to change buses or trains', '갈아타다'), N('导师', 'mentor; academic advisor', '지도교수'), N('道德', 'morality; ethics', '도덕'), N('倒是', 'actually; on the contrary', '오히려'), N('得了', 'enough; that’s enough', '충분하다')] }] },

  /* 48 */ { week: 48, title: g('Be able to, learn of, lantern, grade, drip, low-carbon', '~할 수 있게 되다, 알게 되다, 등불, 등급, 방울, 저탄소의'), chapterTitle: '得以',
    words: [W('得以', 'déyǐ', 'to be able to; to be allowed to', '~할 수 있게 되다', pos.verb), W('得知', 'dézhī', 'to learn of; to find out', '알게 되다', pos.verb), W('灯笼', 'dēnglong', 'lantern', '등불'), W('等级', 'děngjí', 'grade; rank', '등급'), W('滴', 'dī', 'to drip; measure word for drops', '방울', pos.mw), W('低碳', 'dītàn', 'low-carbon', '저탄소의', pos.adj)],
    listen: [P('我们得以顺利完成了任务。', 'Wǒmen déyǐ shùnlì wánchéng le rènwu.', 'We were able to complete the task smoothly.', '우리는 임무를 순조롭게 끝낼 수 있었어요.'), P('我今天得知了这个消息。', 'Wǒ jīntiān dézhī le zhège xiāoxi.', 'I learned this news today.', '저는 오늘 이 소식을 알게 됐어요.')],
    builds: [build('The lantern is beautiful at night.', '등불은 밤에 아름다워요.', ['灯笼', '在夜里', '很', '漂亮', '。'], ['滴', '低碳'])],
    fill: fill(['这一', null, '水，要珍惜。'], ['滴'], ['等级', '低碳']),
    bubble: P('我们要推广低碳生活。', 'Wǒmen yào tuīguǎng dītàn shēnghuó.', 'We should promote a low-carbon lifestyle.', '우리는 저탄소 생활을 널리 알려야 해요.'),
    dialogue: [A('你是什么时候得知结果的？', 'Nǐ shì shénme shíhou dézhī jiéguǒ de?', 'When did you learn the result?', '결과는 언제 아셨어요?'), B('昨天才得知，我们得以拿到了更高的等级。挂着的灯笼很好看，我们也在推广低碳的做法，每一滴水都很珍贵。', 'Zuótiān cái dézhī, wǒmen déyǐ nádào le gèng gāo de děngjí. Guàzhe de dēnglong hěn hǎokàn, wǒmen yě zài tuīguǎng dītàn de zuòfǎ, měi yì dī shuǐ dōu hěn zhēnguì.', 'I only found out yesterday. We were able to get a higher grade. The hanging lanterns look nice, and we are also promoting low-carbon practices, since every drop of water is precious.', '어제서야 알게 됐어요. 덕분에 더 높은 등급을 받을 수 있었어요. 걸려 있는 등불이 예쁘고 저희도 저탄소 방식을 널리 알리고 있어요. 물 한 방울도 소중하니까요.')],
    q: g('What grade did they receive?', '그들은 어떤 등급을 받았나요?'),
    speaks: [speak(['我们得以按计划开始。'], 'Wǒmen déyǐ àn jìhuà kāishǐ.', 'We were able to start as planned.', '우리는 계획대로 시작할 수 있었어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('得以', 'to be able to; to be allowed to', '~할 수 있게 되다'), N('得知', 'to learn of; to find out', '알게 되다'), N('灯笼', 'lantern', '등불'), N('等级', 'grade; rank', '등급'), N('滴', 'to drip; measure word for drops', '방울'), N('低碳', 'low-carbon', '저탄소의')] }] },

  /* 49 */ { week: 49, title: g('Arrive, resist, authentic, place, topography, region', '도착하다, 저항하다, 정통의, 곳, 지형, 지역'), chapterTitle: '抵达',
    words: [W('抵达', 'dǐdá', 'to arrive; to reach', '도착하다', pos.verb), W('抵抗', 'dǐkàng', 'to resist; to fight off', '저항하다', pos.verb), W('地道', 'dìdao', 'authentic; genuine', '정통의', pos.adj), W('地方', 'dìfāng', 'place; region', '곳, 지역'), W('地形', 'dìxíng', 'topography; terrain', '지형'), W('地域', 'dìyù', 'region; area', '지역')],
    listen: [P('我们抵达了目的地。', 'Wǒmen dǐdá le mùdìdì.', 'We have arrived at the destination.', '우리는 목적지에 도착했어요.'), P('这里的地形很复杂。', 'Zhèli de dìxíng hěn fùzá.', 'The terrain here is very complicated.', '이곳의 지형은 아주 복잡해요.')],
    builds: [build('We will resist the pressure together.', '우리는 함께 압박에 저항할 거예요.', ['我们', '一起', '抵抗', '压力', '。'], ['地道', '地域'])],
    fill: fill(['这家餐厅的菜很', null, '。'], ['地道'], ['地形', '抵抗']),
    bubble: P('这个地方很美。', 'Zhège dìfāng hěn měi.', 'This place is very beautiful.', '이곳은 아주 아름다워요.'),
    dialogue: [A('你们什么时候抵达那个地域？', 'Nǐmen shénme shíhou dǐdá nàge dìyù?', 'When will you reach that region?', '그 지역에는 언제 도착하세요?'), B('明天中午。那一带的地形很复杂，大家要一起抵抗天气的变化。当地的饭菜很地道，你一定要尝尝。', 'Míngtiān zhōngwǔ. Nà yídài de dìxíng hěn fùzá, dàjiā yào yìqǐ dǐkàng tiānqì de biànhuà. Dāngdì de fàncài hěn dìdao, nǐ yídìng yào chángchang.', 'Tomorrow noon. The terrain in that area is complicated, so everyone has to face the weather changes together. The local food is very authentic, so you must try it.', '내일 정오요. 그 일대는 지형이 복잡해서 다 같이 날씨 변화에 맞서야 해요. 현지 음식이 아주 정통이니 꼭 드셔 보세요.')],
    q: g('When will they arrive?', '그들은 언제 도착하나요?'),
    speaks: [speak(['请告诉我你抵达的时间。'], 'Qǐng gàosu wǒ nǐ dǐdá de shíjiān.', 'Please tell me the time you arrive.', '도착하는 시간을 알려 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('抵达', 'to arrive; to reach', '도착하다'), N('抵抗', 'to resist; to fight off', '저항하다'), N('地道', 'authentic; genuine', '정통의'), N('地方', 'place; region', '곳, 지역'), N('地形', 'topography; terrain', '지형'), N('地域', 'region; area', '지역')] }] },

  /* 50 */ { week: 50, title: g('Geology, click, ceremony, ignite, typical, rice cooker', '지질, 클릭하다, 의식, 점화하다, 전형적인, 전기밥솥'), chapterTitle: '地质',
    words: [W('地质', 'dìzhì', 'geology', '지질'), W('点击', 'diǎnjī', 'to click; to tap', '클릭하다', pos.verb), W('典礼', 'diǎnlǐ', 'ceremony', '의식'), W('点燃', 'diǎnrán', 'to light; to ignite', '점화하다', pos.verb), W('典型', 'diǎnxíng', 'typical; typical example', '전형적인', pos.adj), W('电饭锅', 'diànfànguō', 'electric rice cooker', '전기밥솥')],
    listen: [P('请点击这个按钮。', 'Qǐng diǎnjī zhège ànniǔ.', 'Please click this button.', '이 버튼을 클릭해 주세요.'), P('开幕典礼下午开始。', 'Kāimù diǎnlǐ xiàwǔ kāishǐ.', 'The opening ceremony starts in the afternoon.', '개막식은 오후에 시작해요.')],
    builds: [build('Please click here to sign in.', '로그인하려면 여기를 클릭하세요.', ['请', '在这里', '点击', '登录', '。'], ['典礼', '典型'])],
    fill: fill(['这是一种', null, '的山区地质。'], ['典型'], ['点燃', '电饭锅']),
    bubble: P('他点燃了蜡烛。', 'Tā diǎnrán le làzhú.', 'He lit the candle.', '그는 촛불을 켰어요.'),
    dialogue: [A('明天的典礼准备好了吗？', 'Míngtiān de diǎnlǐ zhǔnbèi hǎo le ma?', 'Is tomorrow’s ceremony ready?', '내일 의식은 준비가 다 됐어요?'), B('差不多了。地质专家会讲话，我们还要点燃一支火炬。厨房的电饭锅也要检查，典型的做法是提前准备好。', 'Chàbuduō le. Dìzhì zhuānjiā huì jiǎnghuà, wǒmen hái yào diǎnrán yì zhī huǒjù. Chúfáng de diànfànguō yě yào jiǎnchá, diǎnxíng de zuòfǎ shì tíqián zhǔnbèi hǎo.', 'Almost ready. A geology expert will speak, and we still need to light a torch. The rice cooker in the kitchen also needs checking; the typical approach is to prepare everything in advance.', '거의 다 됐어요. 지질 전문가가 연설하시고 횃불도 붙여야 해요. 주방의 전기밥솥도 점검해야 해요. 보통은 미리 준비해 두는 게 일반적이에요.')],
    q: g('What will be lit at the ceremony?', '의식에서 무엇에 불을 붙이나요?'),
    speaks: [speak(['请点击下一步。'], 'Qǐng diǎnjī xià yí bù.', 'Please click the next step.', '다음 단계를 클릭해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('地质', 'geology', '지질'), N('点击', 'to click; to tap', '클릭하다'), N('典礼', 'ceremony', '의식'), N('点燃', 'to light; to ignite', '점화하다'), N('典型', 'typical; typical example', '전형적인'), N('电饭锅', 'electric rice cooker', '전기밥솥')] }] },
];
