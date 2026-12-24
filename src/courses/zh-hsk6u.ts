// HSK 6 exam prep, part U: lessons 201–210 (HSK 3.0 Level 6, words 4801–4860 in list order).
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
export const HSK6U: Lesson[] = [
  /* 201 */ { week: 201, title: g('Vision, influence, eyesight, attempt, affairs, item', '시각, 세력, 시력, 시도하다, 업무, 사항'), chapterTitle: '视觉',
    words: [W('视觉', 'shìjué', 'sight; vision', '시각'), W('势力', 'shìlì', 'power; influence', '세력'), W('视力', 'shìlì', 'eyesight', '시력'), W('试图', 'shìtú', 'to attempt', '시도하다', pos.verb), W('事务', 'shìwù', 'affairs; work', '업무'), W('事项', 'shìxiàng', 'matter; item', '사항')],
    listen: [P('这部电影的视觉效果很棒。', 'Zhè bù diànyǐng de shìjué xiàoguǒ hěn bàng.', 'This film’s visual effects are great.', '이 영화는 시각 효과가 훌륭해요.'), P('他的视力不太好。', 'Tā de shìlì bú tài hǎo.', 'His eyesight is not very good.', '그는 시력이 별로 좋지 않아요.')],
    builds: [build('He tried to explain the problem.', '그는 문제를 설명하려고 했어요.', ['他', '试图', '解释', '这个', '问题', '。'], ['势力', '事项'])],
    fill: fill(['请注意以下', null, '。'], ['事项'], ['事务', '视觉']),
    bubble: P('她负责公司的日常事务。', 'Tā fùzé gōngsī de rìcháng shìwù.', 'She handles the company’s daily affairs.', '그녀는 회사의 일상 업무를 맡고 있어요.'),
    dialogue: [A('长时间看手机对眼睛不好吧？', 'Cháng shíjiān kàn shǒujī duì yǎnjing bù hǎo ba?', 'Looking at a phone for a long time is bad for your eyes, right?', '휴대폰을 오래 보면 눈에 안 좋죠?'), B('对，我的视力下降了。医生说了几个注意事项，我试图少看屏幕。', 'Duì, wǒ de shìlì xiàjiàng le. Yīshēng shuō le jǐ ge zhùyì shìxiàng, wǒ shìtú shǎo kàn píngmù.', 'Yes, my eyesight has dropped. The doctor gave me a few points to watch, and I am trying to look at screens less.', '맞아요. 시력이 떨어졌어요. 의사 선생님이 몇 가지 주의 사항을 알려 줘서 화면을 덜 보려고 해요.')],
    q: g('What is B trying to do?', 'B는 무엇을 하려고 하나요?'),
    speaks: [speak(['我想检查一下视力。'], 'Wǒ xiǎng jiǎnchá yíxià shìlì.', 'I would like to have my eyesight checked.', '시력 검사를 받고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('视觉', 'sight; vision', '시각'), N('势力', 'power; influence', '세력'), N('视力', 'eyesight', '시력'), N('试图', 'to attempt', '시도하다'), N('事务', 'affairs; work', '업무'), N('事项', 'matter; item', '사항')] }] },

  /* 202 */ { week: 202, title: g('Suitable, collect, acquire, charge, earnings, arm', '알맞은, 수집하다, 인수하다, 받다, 수익, 팔'), chapterTitle: '适宜',
    words: [W('适宜', 'shìyí', 'suitable', '알맞은', pos.adj), W('收藏', 'shōucáng', 'to collect; to save as a favorite', '수집하다', pos.verb), W('收购', 'shōugòu', 'to acquire; to purchase', '인수하다', pos.verb), W('收取', 'shōuqǔ', 'to receive; to charge', '받다, 징수하다', pos.verb), W('收益', 'shōuyì', 'earnings; profit', '수익'), W('手臂', 'shǒubì', 'arm', '팔')],
    listen: [P('这里的气候很适宜居住。', 'Zhèlǐ de qìhòu hěn shìyí jūzhù.', 'The climate here is good for living.', '이곳 기후는 살기에 알맞아요.'), P('我爷爷喜欢收藏邮票。', 'Wǒ yéye xǐhuan shōucáng yóupiào.', 'My grandpa likes collecting stamps.', '할아버지는 우표 수집을 좋아하세요.')],
    builds: [build('The big company acquired a small company.', '큰 회사가 작은 회사를 인수했어요.', ['大公司', '收购', '了', '一家', '小公司', '。'], ['收益', '手臂'])],
    fill: fill(['银行会', null, '一点手续费。'], ['收取'], ['收藏', '适宜']),
    bubble: P('我的手臂有点疼。', 'Wǒ de shǒubì yǒudiǎn téng.', 'My arm hurts a little.', '팔이 좀 아파요.'),
    dialogue: [A('你的店今年怎么样？', 'Nǐ de diàn jīnnián zěnmeyàng?', 'How is your shop doing this year?', '올해 가게는 어때요?'), B('收益不错。有家公司想收购我的店，不过我还在考虑。', 'Shōuyì búcuò. Yǒu jiā gōngsī xiǎng shōugòu wǒ de diàn, búguò wǒ hái zài kǎolǜ.', 'Earnings are good. A company wants to buy my shop, but I am still thinking about it.', '수익이 괜찮아요. 어떤 회사가 제 가게를 인수하고 싶어 하는데, 아직 고민 중이에요.')],
    q: g('What does a company want to do?', '어떤 회사가 무엇을 하고 싶어 하나요?'),
    speaks: [speak(['我把这篇文章收藏了。'], 'Wǒ bǎ zhè piān wénzhāng shōucáng le.', 'I saved this article.', '이 글을 저장해 뒀어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('适宜', 'suitable', '알맞은'), N('收藏', 'to collect; to save as a favorite', '수집하다'), N('收购', 'to acquire; to purchase', '인수하다'), N('收取', 'to receive; to charge', '받다, 징수하다'), N('收益', 'earnings; profit', '수익'), N('手臂', 'arm', '팔')] }] },

  /* 203 */ { week: 203, title: g('Technique, gesture, most important, life span, hit by disaster, output', '수법, 손짓, 가장 중요한, 수명, 재해를 입다, 출력하다'), chapterTitle: '手法',
    words: [W('手法', 'shǒufǎ', 'technique; trick', '수법, 기법'), W('手势', 'shǒushì', 'gesture', '손짓'), W('首要', 'shǒuyào', 'most important', '가장 중요한', pos.adj), W('寿命', 'shòumìng', 'life span', '수명'), W('受灾', 'shòuzāi', 'to be hit by a disaster', '재해를 입다', pos.verb), W('输出', 'shūchū', 'to export; to output', '출력하다, 수출하다', pos.verb)],
    listen: [P('他用手势告诉我停下。', 'Tā yòng shǒushì gàosu wǒ tíng xià.', 'He signaled me to stop with his hand.', '그는 손짓으로 멈추라고 했어요.'), P('人们的平均寿命越来越长。', 'Rénmen de píngjūn shòumìng yuè lái yuè cháng.', 'People’s average life span keeps getting longer.', '사람들의 평균 수명이 점점 길어지고 있어요.')],
    builds: [build('Safety is the most important task.', '안전이 가장 중요한 임무예요.', ['安全', '是', '首要', '任务', '。'], ['手法', '输出'])],
    fill: fill(['这位画家的', null, '很独特。'], ['手法'], ['寿命', '受灾']),
    bubble: P('洪水过后，很多村子受灾了。', 'Hóngshuǐ guò hòu, hěn duō cūnzi shòuzāi le.', 'After the flood, many villages were hit.', '홍수가 지나간 뒤 많은 마을이 피해를 입었어요.'),
    dialogue: [A('这台打印机还能用吗？', 'Zhè tái dǎyìnjī hái néng yòng ma?', 'Does this printer still work?', '이 프린터 아직 쓸 수 있어요?'), B('它的寿命快到了，输出的文件不太清楚。首要的事是买台新的。', 'Tā de shòumìng kuài dào le, shūchū de wénjiàn bú tài qīngchu. Shǒuyào de shì shì mǎi tái xīn de.', 'It is near the end of its life, and its printouts are not very clear. The most important thing is to buy a new one.', '수명이 거의 다 돼서 출력물이 잘 안 보여요. 제일 중요한 건 새 걸 사는 거예요.')],
    q: g('What is the most important thing to do?', '가장 중요한 일은 무엇인가요?'),
    speaks: [speak(['请用手势回答。'], 'Qǐng yòng shǒushì huídá.', 'Please answer with a gesture.', '손짓으로 대답해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('手法', 'technique; trick', '수법, 기법'), N('手势', 'gesture', '손짓'), N('首要', 'most important', '가장 중요한'), N('寿命', 'life span', '수명'), N('受灾', 'to be hit by a disaster', '재해를 입다'), N('输出', 'to export; to output', '출력하다, 수출하다')] }] },

  /* 204 */ { week: 204, title: g('Calligraphy and painting, books, written, transport, write, belong to', '서화, 서적, 서면의, 수송하다, 쓰다, 속하다'), chapterTitle: '书画',
    words: [W('书画', 'shūhuà', 'calligraphy and painting', '서화'), W('书籍', 'shūjí', 'books', '서적'), W('书面', 'shūmiàn', 'written; in writing', '서면의', pos.adj), W('输送', 'shūsòng', 'to transport', '수송하다', pos.verb), W('书写', 'shūxiě', 'to write', '쓰다', pos.verb), W('属', 'shǔ', 'to belong to; to be born in the year of', '속하다, ~띠이다', pos.verb)],
    listen: [P('博物馆里有很多古代书画。', 'Bówùguǎn lǐ yǒu hěn duō gǔdài shūhuà.', 'The museum has many ancient paintings and calligraphy works.', '박물관에 옛 서화가 많아요.'), P('我属龙。', 'Wǒ shǔ lóng.', 'I was born in the Year of the Dragon.', '저는 용띠예요.')],
    builds: [build('Please give a written answer.', '서면으로 답해 주세요.', ['请', '给', '一个', '书面', '回答', '。'], ['书籍', '输送'])],
    fill: fill(['图书馆有各种各样的', null, '。'], ['书籍'], ['书画', '属']),
    bubble: P('管道把水输送到城市。', 'Guǎndào bǎ shuǐ shūsòng dào chéngshì.', 'Pipes carry water to the city.', '수도관이 도시로 물을 수송해요.'),
    dialogue: [A('你书写汉字快吗？', 'Nǐ shūxiě Hànzì kuài ma?', 'Do you write Chinese characters quickly?', '한자 빨리 써요?'), B('不太快。我在学书画，老师说书写要先慢后快。', 'Bú tài kuài. Wǒ zài xué shūhuà, lǎoshī shuō shūxiě yào xiān màn hòu kuài.', 'Not very. I am learning calligraphy and painting, and my teacher says to write slowly first, then faster.', '별로 빠르지 않아요. 서화를 배우는데, 선생님이 먼저 천천히 쓰고 나중에 빨리 쓰라고 하셨어요.')],
    q: g('What is B learning?', 'B는 무엇을 배우나요?'),
    speaks: [speak(['你属什么？'], 'Nǐ shǔ shénme?', 'What is your zodiac sign?', '무슨 띠예요?')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('书画', 'calligraphy and painting', '서화'), N('书籍', 'books', '서적'), N('书面', 'written; in writing', '서면의'), N('输送', 'to transport', '수송하다'), N('书写', 'to write', '쓰다'), N('属', 'to belong to; to be born in the year of', '속하다, ~띠이다')] }] },

  /* 205 */ { week: 205, title: g('Potato chips, vertical, establish, amount, digitize, aging', '감자칩, 세로의, 세우다, 수량, 디지털화하다, 노쇠한'), chapterTitle: '薯片',
    words: [W('薯片', 'shǔpiàn', 'potato chips', '감자칩'), W('竖', 'shù', 'vertical; to set upright', '세로의, 세우다', pos.adj), W('树立', 'shùlì', 'to set up; to establish', '세우다', pos.verb), W('数目', 'shùmù', 'amount; number', '수량'), W('数字化', 'shùzìhuà', 'to digitize', '디지털화하다', pos.verb), W('衰老', 'shuāilǎo', 'old and weak; aging', '노쇠한', pos.adj)],
    listen: [P('孩子们喜欢吃薯片。', 'Háizimen xǐhuan chī shǔpiàn.', 'Kids like eating potato chips.', '아이들은 감자칩을 좋아해요.'), P('请把箱子竖着放。', 'Qǐng bǎ xiāngzi shù zhe fàng.', 'Please stand the box upright.', '상자를 세워서 놓아 주세요.')],
    builds: [build('He set a good example.', '그는 좋은 본보기를 세웠어요.', ['他', '树立', '了', '好', '榜样', '。'], ['数目', '衰老'])],
    fill: fill(['这笔钱的', null, '不小。'], ['数目'], ['薯片', '竖']),
    bubble: P('图书馆正在数字化旧书。', 'Túshūguǎn zhèngzài shùzìhuà jiù shū.', 'The library is digitizing old books.', '도서관이 옛 책을 디지털화하고 있어요.'),
    dialogue: [A('你为什么每天运动？', 'Nǐ wèishénme měi tiān yùndòng?', 'Why do you exercise every day?', '왜 매일 운동해요?'), B('运动能延缓衰老。我也想给孩子树立一个好榜样，少吃薯片。', 'Yùndòng néng yánhuǎn shuāilǎo. Wǒ yě xiǎng gěi háizi shùlì yí ge hǎo bǎngyàng, shǎo chī shǔpiàn.', 'Exercise slows aging. I also want to set a good example for my kids and eat fewer chips.', '운동은 노화를 늦춰 줘요. 아이들에게 좋은 본보기가 되고 싶어서 감자칩도 덜 먹어요.')],
    q: g('Why does B exercise?', 'B는 왜 운동하나요?'),
    speaks: [speak(['给我一包薯片。'], 'Gěi wǒ yì bāo shǔpiàn.', 'Give me a bag of chips.', '감자칩 한 봉지 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('薯片', 'potato chips', '감자칩'), N('竖', 'vertical; to set upright', '세로의, 세우다'), N('树立', 'to set up; to establish', '세우다'), N('数目', 'amount; number', '수량'), N('数字化', 'to digitize', '디지털화하다'), N('衰老', 'old and weak; aging', '노쇠한')] }] },

  /* 206 */ { week: 206, title: g('Lead, first, rice, reservoir, current, water surface', '이끌다, 앞장서서, 벼, 저수지, 물살, 수면'), chapterTitle: '率领',
    words: [W('率领', 'shuàilǐng', 'to lead; to command', '이끌다', pos.verb), W('率先', 'shuàixiān', 'first; ahead of others', '앞장서서', pos.adv), W('水稻', 'shuǐdào', 'rice (the crop)', '벼'), W('水库', 'shuǐkù', 'reservoir', '저수지'), W('水流', 'shuǐliú', 'stream; current', '물살'), W('水面', 'shuǐmiàn', 'water surface', '수면')],
    listen: [P('教练率领队员参加比赛。', 'Jiàoliàn shuàilǐng duìyuán cānjiā bǐsài.', 'The coach led the team to the competition.', '감독이 선수들을 이끌고 대회에 나갔어요.'), P('南方种了很多水稻。', 'Nánfāng zhòng le hěn duō shuǐdào.', 'Lots of rice is grown in the south.', '남쪽 지방에서는 벼를 많이 심어요.')],
    builds: [build('He was the first to finish the task.', '그가 가장 먼저 임무를 끝냈어요.', ['他', '率先', '完成', '了', '任务', '。'], ['水面', '水库'])],
    fill: fill(['这条河的', null, '很急。'], ['水流'], ['水稻', '率领']),
    bubble: P('湖的水面像镜子一样。', 'Hú de shuǐmiàn xiàng jìngzi yíyàng.', 'The lake’s surface is like a mirror.', '호수 수면이 거울 같아요.'),
    dialogue: [A('这个城市的用水从哪里来？', 'Zhège chéngshì de yòngshuǐ cóng nǎlǐ lái?', 'Where does this city’s water come from?', '이 도시 물은 어디서 와요?'), B('从山里的水库来。那里水流很稳，水面很平静。', 'Cóng shān lǐ de shuǐkù lái. Nàlǐ shuǐliú hěn wěn, shuǐmiàn hěn píngjìng.', 'From a reservoir in the mountains. The current there is steady and the surface is calm.', '산속 저수지에서 와요. 물살이 잔잔하고 수면이 고요해요.')],
    q: g('Where does the city’s water come from?', '이 도시의 물은 어디에서 오나요?'),
    speaks: [speak(['他率先站了起来。'], 'Tā shuàixiān zhàn le qǐlái.', 'He was the first to stand up.', '그가 먼저 일어섰어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('率领', 'to lead; to command', '이끌다'), N('率先', 'first; ahead of others', '앞장서서'), N('水稻', 'rice (the crop)', '벼'), N('水库', 'reservoir', '저수지'), N('水流', 'stream; current', '물살'), N('水面', 'water surface', '수면')] }] },

  /* 207 */ { week: 207, title: g('Cement, instant, line of thought, miss, death, loose', '시멘트, 순간, 사고의 흐름, 그리워하다, 사망하다, 느슨한'), chapterTitle: '水泥',
    words: [W('水泥', 'shuǐní', 'cement', '시멘트'), W('瞬间', 'shùnjiān', 'instant; in a flash', '순간'), W('思路', 'sīlù', 'line of thought', '사고의 흐름'), W('思念', 'sīniàn', 'to miss; to long for', '그리워하다', pos.verb), W('死亡', 'sǐwáng', 'to die; death', '사망하다', pos.verb), W('松', 'sōng', 'loose; to loosen', '느슨한', pos.adj)],
    listen: [P('工人在搅拌水泥。', 'Gōngrén zài jiǎobàn shuǐní.', 'The workers are mixing cement.', '인부들이 시멘트를 섞고 있어요.'), P('我很思念家乡。', 'Wǒ hěn sīniàn jiāxiāng.', 'I really miss my hometown.', '고향이 정말 그리워요.')],
    builds: [build('His line of thought is very clear.', '그의 생각은 아주 명확해요.', ['他', '的', '思路', '很', '清楚', '。'], ['瞬间', '死亡'])],
    fill: fill(['鞋带太', null, '了，系紧一点。'], ['松'], ['水泥', '思念']),
    bubble: P('那一瞬间，我明白了。', 'Nà yí shùnjiān, wǒ míngbai le.', 'In that instant, I understood.', '그 순간 깨달았어요.'),
    dialogue: [A('交通事故的死亡人数减少了吗？', 'Jiāotōng shìgù de sǐwáng rénshù jiǎnshǎo le ma?', 'Have traffic deaths decreased?', '교통사고 사망자 수가 줄었어요?'), B('减少了。很多事故就发生在一瞬间，所以开车不能放松。', 'Jiǎnshǎo le. Hěn duō shìgù jiù fāshēng zài yí shùnjiān, suǒyǐ kāichē bù néng fàngsōng.', 'Yes. Many accidents happen in an instant, so you cannot relax when driving.', '줄었어요. 사고는 순식간에 일어나니까 운전할 때는 긴장을 풀면 안 돼요.')],
    q: g('Why should drivers not relax?', '운전자는 왜 긴장을 풀면 안 되나요?'),
    speaks: [speak(['放松一下吧。'], 'Fàngsōng yíxià ba.', 'Relax a little.', '좀 쉬어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('水泥', 'cement', '시멘트'), N('瞬间', 'instant; in a flash', '순간'), N('思路', 'line of thought', '사고의 흐름'), N('思念', 'to miss; to long for', '그리워하다'), N('死亡', 'to die; death', '사망하다'), N('松', 'loose; to loosen', '느슨한')] }] },

  /* 208 */ { week: 208, title: g('Ship measure word, gather, shape, quality, forget it, count as', '척(양사), 수집하다, 빚어내다, 소양, 됐어, ~인 셈이다'), chapterTitle: '艘',
    words: [W('艘', 'sōu', 'measure word for ships', '척(양사)', pos.mw), W('搜集', 'sōují', 'to gather; to collect', '수집하다', pos.verb), W('塑造', 'sùzào', 'to shape; to portray', '빚어내다, 형상화하다', pos.verb), W('素质', 'sùzhì', 'personal qualities', '소양, 자질'), W('算了', 'suànle', 'forget it; let it go', '됐어, 관두다', pos.verb), W('算是', 'suànshì', 'to be considered; at last', '~인 셈이다', pos.adv)],
    listen: [P('港口停着三艘船。', 'Gǎngkǒu tíng zhe sān sōu chuán.', 'Three ships are docked at the port.', '항구에 배 세 척이 정박해 있어요.'), P('算了，我们明天再去吧。', 'Suànle, wǒmen míngtiān zài qù ba.', 'Forget it, let’s go tomorrow.', '됐어요. 내일 다시 가요.')],
    builds: [build('We need to gather more information.', '더 많은 자료를 모아야 해요.', ['我们', '要', '搜集', '更多', '资料', '。'], ['素质', '艘'])],
    fill: fill(['这个演员', null, '了很多经典角色。'], ['塑造'], ['算是', '搜集']),
    bubble: P('教育能提高人的素质。', 'Jiàoyù néng tígāo rén de sùzhì.', 'Education can improve people’s qualities.', '교육은 사람의 소양을 높여 줘요.'),
    dialogue: [A('你的论文写得怎么样了？', 'Nǐ de lùnwén xiě de zěnmeyàng le?', 'How is your thesis going?', '논문은 어떻게 돼 가요?'), B('资料搜集完了，算是完成了一半。剩下的部分最难。', 'Zīliào sōují wán le, suànshì wánchéng le yíbàn. Shèngxià de bùfen zuì nán.', 'I have finished gathering the material, so it is about half done. The remaining part is the hardest.', '자료 수집은 끝났으니 절반은 한 셈이에요. 남은 부분이 제일 어려워요.')],
    q: g('How much of the thesis is done?', '논문은 얼마나 끝났나요?'),
    speaks: [speak(['算了，别说了。'], 'Suànle, bié shuō le.', 'Forget it, say no more.', '됐어요, 그만 말해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('艘', 'measure word for ships', '척(양사)'), N('搜集', 'to gather; to collect', '수집하다'), N('塑造', 'to shape; to portray', '빚어내다, 형상화하다'), N('素质', 'personal qualities', '소양, 자질'), N('算了', 'forget it; let it go', '됐어, 관두다'), N('算是', 'to be considered; at last', '~인 셈이다')] }] },

  /* 209 */ { week: 209, title: g('Although, age, years, damage, harm, that which', '비록, 나이, 세월, 파손되다, 손상하다, ~하는 바'), chapterTitle: '虽',
    words: [W('虽', 'suī', 'although', '비록', pos.conj), W('岁数', 'suìshu', 'age', '나이'), W('岁月', 'suìyuè', 'years; time', '세월'), W('损坏', 'sǔnhuài', 'to damage', '파손되다', pos.verb), W('损伤', 'sǔnshāng', 'to harm; to damage', '손상하다', pos.verb), W('所', 'suǒ', 'that which (before a verb)', '~하는 바', g('particle', '조사'))],
    listen: [P('爷爷岁数大了，但身体很好。', 'Yéye suìshu dà le, dàn shēntǐ hěn hǎo.', 'Grandpa is old, but he is in good health.', '할아버지는 연세가 많으시지만 건강하세요.'), P('岁月过得真快。', 'Suìyuè guò de zhēn kuài.', 'Time really flies.', '세월이 정말 빨리 가요.')],
    builds: [build('The package was damaged on the way.', '택배가 오는 길에 파손됐어요.', ['包裹', '在', '路上', '损坏', '了', '。'], ['虽', '岁月'])],
    fill: fill(['长时间玩手机会', null, '眼睛。'], ['损伤'], ['岁数', '所']),
    bubble: P('这就是我所知道的。', 'Zhè jiù shì wǒ suǒ zhīdào de.', 'This is what I know.', '이게 제가 아는 전부예요.'),
    dialogue: [A('这台旧电脑还能修吗？', 'Zhè tái jiù diànnǎo hái néng xiū ma?', 'Can this old computer still be fixed?', '이 낡은 컴퓨터 아직 고칠 수 있어요?'), B('屏幕虽有点损坏，但还能修。它陪我度过了很多岁月。', 'Píngmù suī yǒudiǎn sǔnhuài, dàn hái néng xiū. Tā péi wǒ dùguò le hěn duō suìyuè.', 'Although the screen is a bit damaged, it can still be fixed. It has been with me for many years.', '화면이 좀 손상되긴 했지만 고칠 수 있어요. 오랜 세월을 저와 함께했거든요.')],
    q: g('What is wrong with the computer?', '컴퓨터는 어디가 문제인가요?'),
    speaks: [speak(['您多大岁数了？'], 'Nín duō dà suìshu le?', 'How old are you, sir?', '연세가 어떻게 되세요?')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('虽', 'although', '비록'), N('岁数', 'age', '나이'), N('岁月', 'years; time', '세월'), N('损坏', 'to damage', '파손되다'), N('损伤', 'to harm; to damage', '손상하다'), N('所', 'that which (before a verb)', '~하는 바')] }] },

  /* 210 */ { week: 210, title: g('Steady, tower, typhoon, billiards, outer space, solar energy', '착실한, 탑, 태풍, 당구, 우주, 태양 에너지'), chapterTitle: '踏实',
    words: [W('踏实', 'tāshi', 'steady; down-to-earth; at ease', '착실한, 안심되는', pos.adj), W('塔', 'tǎ', 'pagoda; tower', '탑'), W('台风', 'táifēng', 'typhoon', '태풍'), W('台球', 'táiqiú', 'billiards', '당구'), W('太空', 'tàikōng', 'outer space', '우주'), W('太阳能', 'tàiyángnéng', 'solar energy', '태양 에너지')],
    listen: [P('台风明天会到这里。', 'Táifēng míngtiān huì dào zhèlǐ.', 'The typhoon will arrive here tomorrow.', '태풍이 내일 이곳에 와요.'), P('山上有一座古塔。', 'Shān shang yǒu yí zuò gǔ tǎ.', 'There is an ancient pagoda on the mountain.', '산 위에 오래된 탑이 하나 있어요.')],
    builds: [build('Our house uses solar energy.', '우리 집은 태양 에너지를 써요.', ['我们', '家', '用', '太阳能', '。'], ['台球', '踏实'])],
    fill: fill(['宇航员在', null, '里生活了半年。'], ['太空'], ['台风', '塔']),
    bubble: P('他工作很踏实。', 'Tā gōngzuò hěn tāshi.', 'He works steadily and reliably.', '그는 일을 착실하게 해요.'),
    dialogue: [A('周末我们去打台球吧？', 'Zhōumò wǒmen qù dǎ táiqiú ba?', 'Shall we play billiards this weekend?', '주말에 당구 치러 갈까요?'), B('听说周末有台风，还是在家待着吧。等天气好了再去，心里踏实。', 'Tīngshuō zhōumò yǒu táifēng, háishi zài jiā dāi zhe ba. Děng tiānqì hǎo le zài qù, xīn lǐ tāshi.', 'I hear a typhoon is coming this weekend, so let’s stay home. I will feel easier if we go when the weather is good.', '주말에 태풍이 온대요. 그냥 집에 있어요. 날씨 좋아지면 가는 게 마음 편해요.')],
    q: g('Why does B want to stay home?', 'B는 왜 집에 있고 싶어 하나요?'),
    speaks: [speak(['我想去太空旅行。'], 'Wǒ xiǎng qù tàikōng lǚxíng.', 'I want to travel to space.', '우주 여행을 가고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('踏实', 'steady; down-to-earth; at ease', '착실한, 안심되는'), N('塔', 'pagoda; tower', '탑'), N('台风', 'typhoon', '태풍'), N('台球', 'billiards', '당구'), N('太空', 'outer space', '우주'), N('太阳能', 'solar energy', '태양 에너지')] }] },
];
