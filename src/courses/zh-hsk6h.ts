// HSK 6 exam prep, part H: lessons 71–80 (HSK 3.0 Level 6, words 4021–4080 in list order).
// Hanzi and pinyin come from the HSK 6 list (给予 uses the standard reading gěiyǔ); glosses, sentences and translations are course-written and need native review.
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

export const HSK6H: Lesson[] = [
  /* 71 */ { week: 71, title: g('Disturb, dry, grateful, hurriedly, infect, impressions', '방해하다, 건조한, 감사하다, 서둘러, 감염시키다, 감상'), chapterTitle: '干扰',
    words: [W('干扰', 'gānrǎo', 'to disturb; to interfere', '방해하다', pos.verb), W('干燥', 'gānzào', 'dry; arid', '건조한', pos.adj), W('感激', 'gǎnjī', 'to be grateful; to appreciate', '감사하다', pos.verb), W('赶忙', 'gǎnmáng', 'hurriedly; in a hurry', '서둘러', pos.adv), W('感染', 'gǎnrǎn', 'to infect; to affect with an emotion', '감염시키다', pos.verb), W('感想', 'gǎnxiǎng', 'impressions; reflections', '감상')],
    listen: [P('请不要干扰他工作。', 'Qǐng bú yào gānrǎo tā gōngzuò.', 'Please do not disturb his work.', '그의 일을 방해하지 마세요.'), P('我很感激你的帮助。', 'Wǒ hěn gǎnjī nǐ de bāngzhù.', 'I am very grateful for your help.', '도와주셔서 정말 감사해요.')],
    builds: [build('I want to write down my impressions.', '제 감상을 적고 싶어요.', ['我', '想', '写下', '我的', '感想', '。'], ['干燥', '赶忙'])],
    fill: fill(['这部电影让我有很多', null, '。'], ['感想'], ['感激', '干扰']),
    bubble: P('天气很干燥，记得多喝水。', 'Tiānqì hěn gānzào, jìde duō hē shuǐ.', 'The weather is dry; remember to drink more water.', '날씨가 건조하니 물을 많이 드세요.'),
    dialogue: [A('你看完展览后有什么感想？', 'Nǐ kàn wán zhǎnlǎn hòu yǒu shénme gǎnxiǎng?', 'What are your impressions after the exhibition?', '전시회를 보고 어떤 감상이 있어요?'), B('我很感激主办方的安排。展厅有点干燥，外面的声音也常常干扰大家。不过工作人员赶忙把问题解决了，很快就恢复了秩序。', 'Wǒ hěn gǎnjī zhǔbànfāng de ānpái. Zhǎntīng yǒudiǎn gānzào, wàimiàn de shēngyīn yě chángcháng gānrǎo dàjiā. Búguò gōngzuò rényuán gǎnmáng bǎ wèntí jiějué le, hěn kuài jiù huīfù le zhìxù.', 'I am very grateful for the organizers’ arrangements. The exhibition hall is a bit dry, and outside noise often disturbs everyone. But the staff quickly solved the problem, and order was soon restored.', '주최 측의 준비에 감사해요. 전시장이 조금 건조하고 바깥 소음이 자주 방해가 됐어요. 하지만 직원들이 서둘러 문제를 해결해서 금방 질서가 잡혔어요.')],
    q: g('What is B grateful for?', 'B는 무엇에 감사하나요?'),
    speaks: [speak(['我很感激大家。'], 'Wǒ hěn gǎnjī dàjiā.', 'I am grateful to everyone.', '모두에게 감사해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('干扰', 'to disturb; to interfere', '방해하다'), N('干燥', 'dry; arid', '건조한'), N('感激', 'to be grateful; to appreciate', '감사하다'), N('赶忙', 'hurriedly; in a hurry', '서둘러'), N('感染', 'to infect; to affect with an emotion', '감염시키다'), N('感想', 'impressions; reflections', '감상')] }] },

  /* 72 */ { week: 72, title: g('Fountain pen, port, post, high-rise, superb, higher education', '만년필, 항구, 직위, 고층, 뛰어난, 고등의'), chapterTitle: '钢笔',
    words: [W('钢笔', 'gāngbǐ', 'fountain pen', '만년필'), W('港口', 'gǎngkǒu', 'port; harbor', '항구'), W('岗位', 'gǎngwèi', 'a post; a job', '직위'), W('高层', 'gāocéng', 'high-rise; high level', '고위층'), W('高超', 'gāochāo', 'superb; highly skilled', '뛰어난', pos.adj), W('高等', 'gāoděng', 'high-level; higher', '고등의', pos.adj)],
    listen: [P('这支钢笔是我爸爸的。', 'Zhè zhī gāngbǐ shì wǒ bàba de.', 'This fountain pen belongs to my dad.', '이 만년필은 아버지 거예요.'), P('他的技术很高超。', 'Tā de jìshù hěn gāochāo.', 'His skill is superb.', '그의 기술은 아주 뛰어나요.')],
    builds: [build('He has superb skill.', '그는 뛰어난 기술이 있어요.', ['他', '有', '高超', '的', '技术', '。'], ['港口', '岗位'])],
    fill: fill(['他在', null, '工作了十年。'], ['港口'], ['钢笔', '高等']),
    bubble: P('他担任高层的岗位。', 'Tā dānrèn gāocéng de gǎngwèi.', 'He holds a senior post.', '그는 고위층 직책을 맡고 있어요.'),
    dialogue: [A('你现在在哪儿工作？', 'Nǐ xiànzài zài nǎr gōngzuò?', 'Where do you work now?', '지금 어디서 일해요?'), B('我在港口的一个岗位上。我们的高层很重视高等人才，大家的技术都很高超。我常用钢笔写工作计划。', 'Wǒ zài gǎngkǒu de yí ge gǎngwèi shàng. Wǒmen de gāocéng hěn zhòngshì gāoděng réncái, dàjiā de jìshù dōu hěn gāochāo. Wǒ cháng yòng gāngbǐ xiě gōngzuò jìhuà.', 'I work at a post at the port. Our senior leaders value higher-level talent, and everyone’s skills are superb. I often use a fountain pen to write work plans.', '항구에서 일해요. 우리 고위층은 고급 인재를 중시하고 다들 기술이 뛰어나요. 저는 만년필로 업무 계획을 자주 써요.')],
    q: g('Where does B work?', 'B는 어디서 일하나요?'),
    speaks: [speak(['这支钢笔很好用。'], 'Zhè zhī gāngbǐ hěn hǎo yòng.', 'This fountain pen is very easy to use.', '이 만년필은 쓰기 아주 좋아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('钢笔', 'fountain pen', '만년필'), N('港口', 'port; harbor', '항구'), N('岗位', 'a post; a job', '직위'), N('高层', 'high-rise; high level', '고위층'), N('高超', 'superb; highly skilled', '뛰어난'), N('高等', 'high-level; higher', '고등의')] }] },

  /* 73 */ { week: 73, title: g('High-end, peak, noble, expert, high technology, plateau', '고급의, 절정, 고상한, 고수, 첨단 기술, 고원'), chapterTitle: '高端',
    words: [W('高端', 'gāoduān', 'high-end; upscale', '고급의', pos.adj), W('高峰', 'gāofēng', 'peak; summit', '절정'), W('高尚', 'gāoshàng', 'noble; lofty', '고상한', pos.adj), W('高手', 'gāoshǒu', 'expert; master', '고수'), W('高新技术', 'gāoxīn-jìshù', 'high technology', '첨단 기술'), W('高原', 'gāoyuán', 'plateau', '고원')],
    listen: [P('这是高端的产品。', 'Zhè shì gāoduān de chǎnpǐn.', 'This is a high-end product.', '이것은 고급 제품이에요.'), P('他的品德很高尚。', 'Tā de pǐndé hěn gāoshàng.', 'His character is very noble.', '그의 인품은 아주 고상해요.')],
    builds: [build('This is a high-tech product.', '이것은 첨단 기술 제품이에요.', ['这是', '一款', '高新技术', '产品', '。'], ['高原', '高峰'])],
    fill: fill(['他是这方面的', null, '。'], ['高手'], ['高峰', '高原']),
    bubble: P('我们到了高原。', 'Wǒmen dào le gāoyuán.', 'We have arrived at the plateau.', '우리는 고원에 도착했어요.'),
    dialogue: [A('你们为什么去高原？', 'Nǐmen wèishénme qù gāoyuán?', 'Why did you go to the plateau?', '왜 고원에 갔어요?'), B('我们想看看高新技术在那里怎么应用。当地的高手说，旅游高峰期人最多，所以我们选了一条高端的路线，错开了人流。', 'Wǒmen xiǎng kànkan gāoxīn-jìshù zài nàlǐ zěnme yìngyòng. Dāngdì de gāoshǒu shuō, lǚyóu gāofēng qī rén zuì duō, suǒyǐ wǒmen xuǎn le yì tiáo gāoduān de lùxiàn, cuòkāi le rénliú.', 'We wanted to see how high technology is used there. A local expert said that the tourist peak season is the most crowded, so we chose a high-end route that avoided the crowds.', '그곳에서 첨단 기술이 어떻게 쓰이는지 보고 싶었어요. 현지 고수가 관광 성수기에는 사람이 가장 많다고 해서 붐비지 않는 고급 코스를 골랐어요.')],
    q: g('What did they want to see?', '그들은 무엇을 보고 싶었나요?'),
    speaks: [speak(['他是个高尚的人。'], 'Tā shì ge gāoshàng de rén.', 'He is a noble person.', '그는 고상한 사람이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('高端', 'high-end; upscale', '고급의'), N('高峰', 'peak; summit', '절정'), N('高尚', 'noble; lofty', '고상한'), N('高手', 'expert; master', '고수'), N('高新技术', 'high technology', '첨단 기술'), N('高原', 'plateau', '고원')] }] },

  /* 74 */ { week: 74, title: g('Manuscript, draft, cut, sing, next door, revolution', '원고, 초고, 자르다, 노래하다, 옆집, 혁명'), chapterTitle: '稿件',
    words: [W('稿件', 'gǎojiàn', 'manuscript; article', '원고'), W('稿子', 'gǎozi', 'draft of a document', '초고'), W('割', 'gē', 'to cut (with a blade)', '자르다', pos.verb), W('歌唱', 'gēchàng', 'to sing', '노래하다', pos.verb), W('隔壁', 'gébì', 'next door', '옆집'), W('革命', 'gémìng', 'revolution', '혁명')],
    listen: [P('这篇稿件已经交了。', 'Zhè piān gǎojiàn yǐjīng jiāo le.', 'This manuscript has already been submitted.', '이 원고는 이미 제출했어요.'), P('隔壁的孩子在歌唱。', 'Gébì de háizi zài gēchàng.', 'The child next door is singing.', '옆집 아이가 노래하고 있어요.')],
    builds: [build('Please cut the cake into pieces.', '케이크를 조각으로 잘라 주세요.', ['请', '把', '蛋糕', '割', '成', '块', '。'], ['稿子', '革命'])],
    fill: fill(['我的', null, '还要修改一下。'], ['稿子'], ['割', '歌唱']),
    bubble: P('那是一场革命。', 'Nà shì yì chǎng gémìng.', 'That was a revolution.', '그것은 하나의 혁명이었어요.'),
    dialogue: [A('稿子写好了吗？', 'Gǎozi xiě hǎo le ma?', 'Is the draft finished?', '초고는 다 썼어요?'), B('还没有，我还在改稿件。隔壁的同事在准备歌唱比赛，声音很吵。我想先把重复的部分割掉，再写完。', 'Hái méiyǒu, wǒ hái zài gǎi gǎojiàn. Gébì de tóngshì zài zhǔnbèi gēchàng bǐsài, shēngyīn hěn chǎo. Wǒ xiǎng xiān bǎ chóngfù de bùfen gē diào, zài xiěwán.', 'Not yet; I am still revising the manuscript. Colleagues next door are preparing for a singing contest, and it is very loud. I want to cut the repeated parts first, then finish writing.', '아직이요. 원고를 고치고 있어요. 옆 자리 동료들이 노래 대회를 준비해서 시끄러워요. 중복되는 부분을 먼저 잘라 내고 마무리할 거예요.')],
    q: g('Why is B busy?', 'B는 왜 바쁜가요?'),
    speaks: [speak(['我的稿件已经发出去了。'], 'Wǒ de gǎojiàn yǐjīng fā chūqù le.', 'My manuscript has already been sent out.', '제 원고는 이미 보냈어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('稿件', 'manuscript; article', '원고'), N('稿子', 'draft of a document', '초고'), N('割', 'to cut (with a blade)', '자르다'), N('歌唱', 'to sing', '노래하다'), N('隔壁', 'next door', '옆집'), N('革命', 'revolution', '혁명')] }] },

  /* 75 */ { week: 75, title: g('Individual, give, nearby, follow, tail, public', '개인, 주다, 곁, 따르다, 미행하다, 공공의'), chapterTitle: '个体',
    words: [W('个体', 'gètǐ', 'individual', '개인'), W('给予', 'gěiyǔ', 'to give; to grant', '주다', pos.verb), W('跟前', 'gēnqián', 'right in front of someone', '곁'), W('跟随', 'gēnsuí', 'to follow', '따르다', pos.verb), W('跟踪', 'gēnzōng', 'to tail; to follow someone’s tracks', '미행하다', pos.verb), W('公', 'gōng', 'public; male (of animals)', '공공의', pos.adj)],
    listen: [P('每个个体都很重要。', 'Měi ge gètǐ dōu hěn zhòngyào.', 'Each individual is important.', '한 사람 한 사람이 다 중요해요.'), P('政府给予了支持。', 'Zhèngfǔ gěiyǔ le zhīchí.', 'The government gave its support.', '정부가 지원을 해 주었어요.')],
    builds: [build('The child follows the teacher.', '아이가 선생님을 따라가요.', ['孩子', '跟随', '老师', '。'], ['公', '跟踪'])],
    fill: fill(['请你站到我的', null, '。'], ['跟前'], ['公', '给予']),
    bubble: P('这是公共场所。', 'Zhè shì gōnggòng chǎngsuǒ.', 'This is a public place.', '이곳은 공공장소예요.'),
    dialogue: [A('你为什么要跟踪他？', 'Nǐ wèishénme yào gēnzōng tā?', 'Why are you tailing him?', '왜 그를 미행하는 거예요?'), B('我不是跟踪，是想给予他帮助。他是个体户，一直独自工作。我跟随他去了工地，想看看他需要什么。', 'Wǒ bú shì gēnzōng, shì xiǎng gěiyǔ tā bāngzhù. Tā shì gètǐhù, yìzhí dúzì gōngzuò. Wǒ gēnsuí tā qù le gōngdì, xiǎng kànkan tā xūyào shénme.', 'I am not tailing him. I want to give him help. He is a self-employed individual who has been working alone. I followed him to the site to see what he needs.', '미행하는 게 아니라 도움을 주려는 거예요. 그는 혼자 일하는 개인 사업자예요. 현장까지 따라가서 무엇이 필요한지 보려고 했어요.')],
    q: g('What does B want to give?', 'B는 무엇을 주려고 하나요?'),
    speaks: [speak(['我愿意给予帮助。'], 'Wǒ yuànyì gěiyǔ bāngzhù.', 'I am willing to give help.', '저는 기꺼이 도움을 드리고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('个体', 'individual', '개인'), N('给予', 'to give; to grant', '주다'), N('跟前', 'right in front of someone', '곁'), N('跟随', 'to follow', '따르다'), N('跟踪', 'to tail; to follow someone’s tracks', '미행하다'), N('公', 'public; male (of animals)', '공공의')] }] },

  /* 76 */ { week: 76, title: g('Palace, public security, construction site, time, notice, supply', '궁, 공안, 공사장, 시간, 공고, 공급하다'), chapterTitle: '宫',
    words: [W('宫', 'gōng', 'palace; temple', '궁전'), W('公安', 'gōng’ān', 'public security; the police', '공안'), W('工地', 'gōngdì', 'construction site', '공사장'), W('工夫', 'gōngfu', 'time; spare time; effort', '시간'), W('公告', 'gōnggào', 'announcement', '공고', pos.verb), W('供给', 'gōngjǐ', 'to supply; to provide', '공급하다', pos.verb)],
    listen: [P('我们去参观宫殿。', 'Wǒmen qù cānguān gōngdiàn.', 'We go to visit a palace.', '우리는 궁전을 구경하러 가요.'), P('工地上很危险。', 'Gōngdì shàng hěn wēixiǎn.', 'The construction site is dangerous.', '공사장은 위험해요.')],
    builds: [build('The police put up a notice.', '경찰이 공고를 붙였어요.', ['公安', '贴出', '了', '公告', '。'], ['宫', '工夫'])],
    fill: fill(['这是一座古老的', null, '。'], ['宫'], ['工地', '供给']),
    bubble: P('我没有工夫。', 'Wǒ méiyǒu gōngfu.', 'I do not have time.', '저는 시간이 없어요.'),
    dialogue: [A('这个公告是什么意思？', 'Zhège gōnggào shì shénme yìsi?', 'What does this notice mean?', '이 공고는 무슨 뜻이에요?'), B('是公安发的，工地的材料供给要暂停一段时间。你要是有工夫，可以到现场看一看。', 'Shì gōng’ān fā de, gōngdì de cáiliào gōngjǐ yào zhàntíng yí duàn shíjiān. Nǐ yàoshi yǒu gōngfu, kěyǐ dào xiànchǎng kàn yi kàn.', 'It was issued by the public security office. The supply of materials to the construction site will be suspended for a while. If you have time, you can go to the site and take a look.', '공안에서 낸 공고예요. 공사장에 자재 공급이 잠시 중단돼요. 시간이 되면 현장에 가서 직접 보셔도 돼요.')],
    q: g('What is the notice about?', '공고는 무엇에 관한 것인가요?'),
    speaks: [speak(['我们需要持续供给水。'], 'Wǒmen xūyào chíxù gōngjǐ shuǐ.', 'We need a continuous supply of water.', '우리는 물을 계속 공급받아야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('宫', 'palace; temple', '궁전'), N('公安', 'public security; the police', '공안'), N('工地', 'construction site', '공사장'), N('工夫', 'time; spare time; effort', '시간'), N('公告', 'announcement', '공고'), N('供给', 'to supply; to provide', '공급하다')] }] },

  /* 77 */ { week: 77, title: g('Attack, open, citizen, generally recognized, effect, process', '공격하다, 공개적인, 시민, 공인되다, 효능, 공정'), chapterTitle: '攻击',
    words: [W('攻击', 'gōngjī', 'to attack', '공격하다', pos.verb), W('公开', 'gōngkāi', 'open; public; to make public', '공개적인', pos.adj), W('公民', 'gōngmín', 'citizen', '시민'), W('公认', 'gōngrèn', 'to be generally accepted', '공인된', pos.verb), W('功效', 'gōngxiào', 'effectiveness', '효능'), W('工序', 'gōngxù', 'working procedure; process', '공정')],
    listen: [P('他的言论遭到攻击。', 'Tā de yánlùn zāodào gōngjī.', 'His remarks came under attack.', '그의 발언이 공격을 받았어요.'), P('这个药的功效很好。', 'Zhège yào de gōngxiào hěn hǎo.', 'This medicine is very effective.', '이 약은 효능이 아주 좋아요.')],
    builds: [build('This is an open meeting.', '이것은 공개 회의예요.', ['这是', '一场', '公开', '会议', '。'], ['工序', '公民'])],
    fill: fill(['每位', null, '都有投票的权利。'], ['公民'], ['攻击', '工序']),
    bubble: P('这道工序很复杂。', 'Zhè dào gōngxù hěn fùzá.', 'This process is very complicated.', '이 공정은 아주 복잡해요.'),
    dialogue: [A('为什么他们要攻击这个方案？', 'Wèishénme tāmen yào gōngjī zhège fāng’àn?', 'Why are they attacking this plan?', '왜 그들은 이 방안을 공격하죠?'), B('因为功效还没有被公认。我们应该公开数据，让每个公民都能看清楚这道工序的问题。', 'Yīnwèi gōngxiào hái méiyǒu bèi gōngrèn. Wǒmen yīnggāi gōngkāi shùjù, ràng měi ge gōngmín dōu néng kàn qīngchu zhè dào gōngxù de wèntí.', 'Because its effectiveness has not yet been widely accepted. We should make the data public so that every citizen can clearly see the problems in this process.', '효능이 아직 널리 인정받지 못했기 때문이에요. 데이터를 공개해서 모든 시민이 이 공정의 문제를 분명히 볼 수 있게 해야 해요.')],
    q: g('What should be done to clear up doubts?', '의혹을 풀기 위해 무엇을 해야 하나요?'),
    speaks: [speak(['我们要公开资料。'], 'Wǒmen yào gōngkāi zīliào.', 'We must make the materials public.', '우리는 자료를 공개해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('攻击', 'to attack', '공격하다'), N('公开', 'open; public; to make public', '공개적인'), N('公民', 'citizen', '시민'), N('公认', 'to be generally accepted', '공인된'), N('功效', 'effectiveness', '효능'), N('工序', 'working procedure; process', '공정')] }] },

  /* 78 */ { week: 78, title: g('Public good, supply, CE, fair, the public, princess', '공익, 공급하다, 기원후, 공정한, 대중, 공주'), chapterTitle: '公益',
    words: [W('公益', 'gōngyì', 'public good; public welfare', '공익'), W('供应', 'gōngyìng', 'to supply; to provide', '공급하다', pos.verb), W('公元', 'gōngyuán', 'CE (Common Era); AD', '기원후'), W('公正', 'gōngzhèng', 'just; fair', '공정한', pos.adj), W('公众', 'gōngzhòng', 'the public', '대중'), W('公主', 'gōngzhǔ', 'princess', '공주')],
    listen: [P('他做了很多公益活动。', 'Tā zuò le hěn duō gōngyì huódòng.', 'He has done many public welfare activities.', '그는 공익 활동을 많이 했어요.'), P('公众对此很关心。', 'Gōngzhòng duì cǐ hěn guānxīn.', 'The public cares a lot about this.', '대중은 이 일에 관심이 많아요.')],
    builds: [build('The judge must be fair.', '판사는 공정해야 해요.', ['法官', '必须', '公正', '。'], ['公主', '公元'])],
    fill: fill(['这家企业按时', null, '原料。'], ['供应'], ['公益', '公主']),
    bubble: P('公元二零二六年。', 'Gōngyuán èr líng èr liù nián.', 'The year 2026 CE.', '기원후 2026년.'),
    dialogue: [A('这次的活动为什么大家这么支持？', 'Zhè cì de huódòng wèishénme dàjiā zhème zhīchí?', 'Why is everyone supporting this event?', '이번 행사는 왜 다들 이렇게 지지하나요?'), B('因为是公益活动，组织者很公正，公众的参与也很多。大家都想把最好的资源供应给需要的人。', 'Yīnwèi shì gōngyì huódòng, zǔzhīzhě hěn gōngzhèng, gōngzhòng de cānyù yě hěn duō. Dàjiā dōu xiǎng bǎ zuì hǎo de zīyuán gōngyìng gěi xūyào de rén.', 'Because it is a public welfare event, the organizers are fair, and many members of the public take part. Everyone wants to supply the best resources to the people who need them.', '공익 행사라서 주최 측이 공정하고 대중의 참여도 많아요. 다들 가장 좋은 자원을 필요한 사람에게 제공하고 싶어 해요.')],
    q: g('What is the event?', '행사는 무엇인가요?'),
    speaks: [speak(['大家要公平对待每个人。'], 'Dàjiā yào gōngpíng duìdài měi ge rén.', 'Everyone must treat each person fairly.', '모두가 사람을 공평하게 대해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('公益', 'public good; public welfare', '공익'), N('供应', 'to supply; to provide', '공급하다'), N('公元', 'CE (Common Era); AD', '기원후'), N('公正', 'just; fair', '공정한'), N('公众', 'the public', '대중'), N('公主', 'princess', '공주')] }] },

  /* 79 */ { week: 79, title: g('Consolidate, total, ditch, structure, lonely, aunt', '공고히 하다, 합계하다, 도랑, 구조, 외로운, 고모'), chapterTitle: '巩固',
    words: [W('巩固', 'gǒnggù', 'firm; to consolidate', '공고히 하다', pos.verb), W('共计', 'gòngjì', 'to total; to sum up to', '합계하다', pos.verb), W('沟', 'gōu', 'ditch; gutter', '도랑'), W('构造', 'gòuzào', 'structure; composition', '구조'), W('孤独', 'gūdú', 'lonely; solitary', '외로운', pos.adj), W('姑姑', 'gūgu', 'paternal aunt', '고모')],
    listen: [P('我们要巩固成绩。', 'Wǒmen yào gǒnggù chéngjì.', 'We must consolidate our results.', '우리는 성과를 공고히 해야 해요.'), P('我的姑姑住在上海。', 'Wǒ de gūgu zhù zài Shànghǎi.', 'My aunt lives in Shanghai.', '제 고모는 상하이에 살아요.')],
    builds: [build('The total is one hundred yuan.', '합계는 100위안이에요.', ['共计', '一百', '元', '。'], ['沟', '姑姑'])],
    fill: fill(['他觉得很', null, '。'], ['孤独'], ['沟', '构造']),
    bubble: P('这座桥的构造很特别。', 'Zhè zuò qiáo de gòuzào hěn tèbié.', 'The structure of this bridge is very special.', '이 다리의 구조는 아주 특별해요.'),
    dialogue: [A('这个项目的结果怎么样？', 'Zhège xiàngmù de jiéguǒ zěnmeyàng?', 'How did this project turn out?', '이 프로젝트 결과는 어땠어요?'), B('我们已经巩固了基础，共计完成了三个阶段。路边还有一条沟，我们要把排水构造也改善。姑姑说，不要一个人孤独地做，要多交流。', 'Wǒmen yǐjīng gǒnggù le jīchǔ, gòngjì wánchéng le sān ge jiēduàn. Lù biān hái yǒu yì tiáo gōu, wǒmen yào bǎ páishuǐ gòuzào yě gǎishàn. Gūgu shuō, bú yào yí ge rén gūdú de zuò, yào duō jiāoliú.', 'We have consolidated the foundation and completed three stages in total. There is also a ditch by the road, and we need to improve the drainage structure. My aunt said not to work alone in isolation but to communicate more.', '기반을 공고히 다졌고 총 세 단계를 끝냈어요. 길가에 도랑이 있어서 배수 구조도 개선해야 해요. 고모는 혼자 외롭게 하지 말고 많이 소통하라고 했어요.')],
    q: g('What did they complete?', '그들은 무엇을 끝냈나요?'),
    speaks: [speak(['这条沟要清理。'], 'Zhè tiáo gōu yào qīnglǐ.', 'This ditch needs to be cleaned.', '이 도랑은 청소해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('巩固', 'firm; to consolidate', '공고히 하다'), N('共计', 'to total; to sum up to', '합계하다'), N('沟', 'ditch; gutter', '도랑'), N('构造', 'structure; composition', '구조'), N('孤独', 'lonely; solitary', '외로운'), N('姑姑', 'paternal aunt', '고모')] }] },

  /* 80 */ { week: 80, title: g('Classical, historic site, stock, ancients, stock market, bone', '고전의, 유적지, 주식, 옛사람, 주식 시장, 뼈'), chapterTitle: '古典',
    words: [W('古典', 'gǔdiǎn', 'classical', '고전의', pos.adj), W('古迹', 'gǔjì', 'historical sites', '유적지'), W('股票', 'gǔpiào', 'stock; share', '주식'), W('古人', 'gǔrén', 'the ancients', '옛사람'), W('股市', 'gǔshì', 'stock market', '주식 시장'), W('骨头', 'gǔtou', 'bone', '뼈')],
    listen: [P('这是一首古典音乐。', 'Zhè shì yì shǒu gǔdiǎn yīnyuè.', 'This is a piece of classical music.', '이것은 고전 음악이에요.'), P('股市今天涨了。', 'Gǔshì jīntiān zhǎng le.', 'The stock market rose today.', '주식 시장이 오늘 올랐어요.')],
    builds: [build('The ancients left many historic sites.', '옛사람들은 많은 유적지를 남겼어요.', ['古人', '留下', '了', '很多', '古迹', '。'], ['骨头', '股票'])],
    fill: fill(['他买了一些', null, '。'], ['股票'], ['骨头', '古典']),
    bubble: P('我的骨头有点疼。', 'Wǒ de gǔtou yǒudiǎn téng.', 'My bones hurt a little.', '뼈가 조금 아파요.'),
    dialogue: [A('你最近的投资怎么样？', 'Nǐ zuìjìn de tóuzī zěnmeyàng?', 'How have your investments been lately?', '요즘 투자는 어때요?'), B('我买了几只股票，但股市波动很大。我比较喜欢古典的投资方式，像古人那样慢慢来，不敢冒太大的险。', 'Wǒ mǎi le jǐ zhī gǔpiào, dàn gǔshì bōdòng hěn dà. Wǒ bǐjiào xǐhuan gǔdiǎn de tóuzī fāngshì, xiàng gǔrén nàyàng mànmàn lái, bù gǎn mào tài dà de xiǎn.', 'I bought a few stocks, but the stock market moves a lot. I prefer a classical way of investing: take it slowly, like the ancients did, and not take big risks.', '주식을 몇 주 샀는데 주식 시장 변동이 커요. 저는 고전적인 방식이 좋아요. 옛사람처럼 천천히 가고 큰 위험은 피해요.')],
    q: g('What is B’s investment style?', 'B의 투자 방식은 어떤가요?'),
    speaks: [speak(['我喜欢参观古迹。'], 'Wǒ xǐhuan cānguān gǔjì.', 'I like visiting historic sites.', '저는 유적지 구경을 좋아해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('古典', 'classical', '고전의'), N('古迹', 'historical sites', '유적지'), N('股票', 'stock; share', '주식'), N('古人', 'the ancients', '옛사람'), N('股市', 'stock market', '주식 시장'), N('骨头', 'bone', '뼈')] }] },
];
