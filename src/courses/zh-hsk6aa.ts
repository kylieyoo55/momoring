// HSK 6 exam prep, part AA: lessons 261–270 (HSK 3.0 Level 6, words 5161–5220 in list order).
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
export const HSK6AA: Lesson[] = [
  /* 261 */ { week: 261, title: g('In the past, unusual, benefit, smooth sailing, in one breath, discuss', '과거, 이상한, 이익, 순풍에 돛 단 듯, 단숨에, 논의하다'), chapterTitle: '以往',
    words: [W('以往', 'yǐwǎng', 'in the past', '과거'), W('异常', 'yìcháng', 'unusual', '이상한', pos.adj), W('益处', 'yìchù', 'benefit', '이익'), W('一帆风顺', 'yìfān-fēngshùn', 'smooth sailing', '순풍에 돛 단 듯'), W('一口气', 'yìkǒuqì', 'in one breath', '단숨에', pos.adv), W('议论', 'yìlùn', 'to comment on; discussion', '논의하다', pos.verb)],
    listen: [P('以往的经验很有益处。', 'Yǐwǎng de jīngyàn hěn yǒu yìchù.', 'Past experience is very beneficial.', '과거의 경험은 아주 도움이 돼요.'), P('他一口气跑完了全程。', 'Tā yìkǒuqì pǎo wán le quánchéng.', 'He ran the whole distance in one go.', '그는 단숨에 전 구간을 뛰었어요.')],
    builds: [build('Everything went smoothly this year.', '올해는 모든 일이 순조로웠어요.', ['今年', '一切', '一帆风顺', '。'], ['异常', '议论'])],
    fill: fill(['今天的气温', null, '地高。'], ['异常'], ['以往', '益处']),
    bubble: P('大家都在议论这件事。', 'Dàjiā dōu zài yìlùn zhè jiàn shì.', 'Everyone is talking about this.', '다들 이 일을 이야기하고 있어요.'),
    dialogue: [A('你觉得这个方案怎么样？', 'Nǐ juéde zhège fāng’àn zěnmeyàng?', 'What do you think of this plan?', '이 기획안 어떻게 생각해요?'), B('比以往的好，有很多益处。不过大家还在议论成本，我们再讨论一下吧。', 'Bǐ yǐwǎng de hǎo, yǒu hěn duō yìchù. Búguò dàjiā hái zài yìlùn chéngběn, wǒmen zài tǎolùn yíxià ba.', 'It is better than before, with many benefits. But everyone is still discussing the cost, so let’s talk it over again.', '예전보다 좋아요. 장점이 많아요. 다들 비용을 두고 이야기하니까 다시 얘기해 봐요.')],
    q: g('What are people discussing?', '사람들은 무엇을 논의하고 있나요?'),
    speaks: [speak(['一口气喝完。'], 'Yìkǒuqì hē wán.', 'Drink it all in one go.', '단숨에 다 마셔요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('以往', 'in the past', '과거'), N('异常', 'unusual', '이상한'), N('益处', 'benefit', '이익'), N('一帆风顺', 'smooth sailing', '순풍에 돛 단 듯'), N('一口气', 'in one breath', '단숨에'), N('议论', 'to comment on; discussion', '논의하다')] }] },

  /* 262 */ { week: 262, title: g('Identical, artist, whole body, for a while, together, easy to', '똑같은, 연예인, 온몸, 잠깐, 함께, ~하기 쉽다'), chapterTitle: '一模一样',
    words: [W('一模一样', 'yìmú-yíyàng', 'exactly the same', '똑같은', pos.adj), W('艺人', 'yìrén', 'entertainer', '연예인'), W('一身', 'yìshēn', 'whole body; a full suit of clothes', '온몸, 한 벌'), W('一时', 'yìshí', 'a short while', '잠깐'), W('一同', 'yìtóng', 'together', '함께', pos.adv), W('易于', 'yìyú', 'to be easy to', '~하기 쉽다', pos.verb)],
    listen: [P('这两个碗一模一样。', 'Zhè liǎng ge wǎn yìmú-yíyàng.', 'These two bowls are exactly the same.', '이 그릇 두 개는 똑같아요.'), P('他一身都是泥。', 'Tā yìshēn dōu shì ní.', 'He was covered in mud from head to toe.', '그는 온몸이 진흙투성이예요.')],
    builds: [build('We went together.', '우리는 함께 갔어요.', ['我们', '一同', '去', '了', '。'], ['一时', '易于'])],
    fill: fill(['这个方法', null, '学会。'], ['易于'], ['一时', '一同']),
    bubble: P('他一时想不起来。', 'Tā yìshí xiǎng bu qǐlái.', 'He cannot remember for the moment.', '그는 잠깐 기억이 안 나요.'),
    dialogue: [A('这两个包是一样的吗？', 'Zhè liǎng ge bāo shì yíyàng de ma?', 'Are these two bags the same?', '이 가방 두 개 같은 거예요?'), B('一模一样，我一时分不出来。艺人代言的那个更受欢迎。', 'Yìmú-yíyàng, wǒ yìshí fēn bu chūlái. Yìrén dàiyán de nà ge gèng shòu huānyíng.', 'They look exactly the same; I can’t tell them apart for the moment. The one endorsed by the celebrity is more popular.', '똑같아요. 잠깐은 구별이 안 돼요. 연예인이 광고한 쪽이 더 인기가 많아요.')],
    q: g('Which bag is more popular?', '어느 가방이 더 인기가 많나요?'),
    speaks: [speak(['我们一同出发吧。'], 'Wǒmen yìtóng chūfā ba.', 'Let’s set off together.', '같이 출발해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('一模一样', 'exactly the same', '똑같은'), N('艺人', 'entertainer', '연예인'), N('一身', 'whole body; a full suit of clothes', '온몸, 한 벌'), N('一时', 'a short while', '잠깐'), N('一同', 'together', '함께'), N('易于', 'to be easy to', '~하기 쉽다')] }] },

  /* 263 */ { week: 263, title: g('Inhibit, because, syllable, silver, silver medal, draw', '억제하다, ~때문에, 음절, 은, 은메달, 끌다'), chapterTitle: '抑制',
    words: [W('抑制', 'yìzhì', 'to inhibit; to keep down', '억제하다', pos.verb), W('因', 'yīn', 'because', '~때문에', pos.conj), W('音节', 'yīnjié', 'syllable', '음절'), W('银', 'yín', 'silver', '은'), W('银牌', 'yínpái', 'silver medal', '은메달'), W('引', 'yǐn', 'to draw; to pull', '끌다', pos.verb)],
    listen: [P('汉语的每个字都是一个音节。', 'Hànyǔ de měi ge zì dōu shì yí ge yīnjié.', 'Each Chinese character is one syllable.', '중국어 한 글자는 음절 하나예요.'), P('她得了银牌。', 'Tā dé le yínpái.', 'She won a silver medal.', '그녀는 은메달을 땄어요.')],
    builds: [build('He won a silver medal.', '그는 은메달을 땄어요.', ['他', '获得', '了', '银牌', '。'], ['因', '引'])],
    fill: fill(['吃药可以', null, '炎症。'], ['抑制'], ['音节', '银']),
    bubble: P('我因为下雨没去。', 'Wǒ yīnwèi xià yǔ méi qù.', 'I did not go because it rained.', '비가 와서 못 갔어요.'),
    dialogue: [A('你为什么哭？', 'Nǐ wèishénme kū?', 'Why are you crying?', '왜 울어요?'), B('因为我没拿到银牌。大家都在引导我冷静下来。', 'Yīnwèi wǒ méi nádào yínpái. Dàjiā dōu zài yǐndǎo wǒ lěngjìng xiàlái.', 'Because I did not win the silver medal. Everyone is helping me calm down.', '은메달을 못 땄거든요. 다들 제가 진정하도록 이끌어 주고 있어요.')],
    q: g('Why is B crying?', 'B는 왜 울고 있나요?'),
    speaks: [speak(['他的银牌很漂亮。'], 'Tā de yínpái hěn piàoliang.', 'His silver medal is very beautiful.', '그의 은메달은 아주 예뻐요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('抑制', 'to inhibit; to keep down', '억제하다'), N('因', 'because', '~때문에'), N('音节', 'syllable', '음절'), N('银', 'silver', '은'), N('银牌', 'silver medal', '은메달'), N('引', 'to draw; to pull', '끌다')] }] },

  /* 264 */ { week: 264, title: g('Hide, privacy, drinking water, seal, infant, hero', '숨기다, 사생활, 식수, 도장, 영아, 영웅'), chapterTitle: '隐藏',
    words: [W('隐藏', 'yǐncáng', 'to hide; to conceal', '숨기다', pos.verb), W('隐私', 'yǐnsī', 'privacy', '사생활'), W('饮用水', 'yǐnyòngshuǐ', 'drinking water', '식수'), W('印', 'yìn', 'seal; to print', '도장, 인쇄하다'), W('婴儿', 'yīng’ér', 'infant', '영아'), W('英雄', 'yīngxióng', 'hero', '영웅')],
    listen: [P('请保护我的隐私。', 'Qǐng bǎohù wǒ de yǐnsī.', 'Please protect my privacy.', '제 사생활을 지켜 주세요.'), P('这是饮用水。', 'Zhè shì yǐnyòngshuǐ.', 'This is drinking water.', '이건 식수예요.')],
    builds: [build('The baby is sleeping.', '아기가 자고 있어요.', ['婴儿', '正在', '睡觉', '。'], ['英雄', '隐藏'])],
    fill: fill(['他把真相', null, '起来了。'], ['隐藏'], ['隐私', '印']),
    bubble: P('他是我心中的英雄。', 'Tā shì wǒ xīn zhōng de yīngxióng.', 'He is my hero.', '그는 제 마음속 영웅이에요.'),
    dialogue: [A('你的护照在哪儿？', 'Nǐ de hùzhào zài nǎr?', 'Where is your passport?', '여권 어디 있어요?'), B('在包里。旅游时要注意保护隐私，别在公共场所拿出来。', 'Zài bāo lǐ. Lǚyóu shí yào zhùyì bǎohù yǐnsī, bié zài gōnggòng chǎngsuǒ ná chūlái.', 'It is in my bag. When travelling, keep your privacy safe and do not take it out in public places.', '가방 안에 있어요. 여행할 때는 사생활을 지켜야 해서 공공장소에서 꺼내지 말아요.')],
    q: g('Where is the passport?', '여권은 어디에 있나요?'),
    speaks: [speak(['请给我一杯饮用水。'], 'Qǐng gěi wǒ yì bēi yǐnyòngshuǐ.', 'Please give me a glass of drinking water.', '식수 한 잔 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('隐藏', 'to hide; to conceal', '숨기다'), N('隐私', 'privacy', '사생활'), N('饮用水', 'drinking water', '식수'), N('印', 'seal; to print', '도장, 인쇄하다'), N('婴儿', 'infant', '영아'), N('英雄', 'hero', '영웅')] }] },

  /* 265 */ { week: 265, title: g('Lead, bring in, trigger, guide, introduce, shadow', '인도하다, 끌어들이다, 야기하다, 지도하다, 도입하다, 그림자'), chapterTitle: '引导',
    words: [W('引导', 'yǐndǎo', 'to guide; to lead', '인도하다', pos.verb), W('引发', 'yǐnfā', 'to trigger', '야기하다', pos.verb), W('引入', 'yǐnrù', 'to introduce', '도입하다', pos.verb), W('影子', 'yǐngzi', 'shadow', '그림자'), W('涌现', 'yǒngxiàn', 'to emerge in large numbers', '쏟아져 나오다', pos.verb), W('勇于', 'yǒngyú', 'to dare to', '용감하게 ~하다', pos.verb)],
    listen: [P('老师引导我们思考。', 'Lǎoshī yǐndǎo wǒmen sīkǎo.', 'The teacher guides us to think.', '선생님은 우리가 생각하도록 이끌어 주세요.'), P('地上有一个小影子。', 'Dì shang yǒu yí ge xiǎo yǐngzi.', 'There is a small shadow on the ground.', '바닥에 작은 그림자가 있어요.')],
    builds: [build('We should dare to try new things.', '우리는 새로운 일에 용감하게 도전해야 해요.', ['我们', '应该', '勇于', '尝试', '新事物', '。'], ['引入', '影子'])],
    fill: fill(['这项新政策', null, '了很多讨论。'], ['引发'], ['引导', '涌现']),
    bubble: P('新的人才不断涌现。', 'Xīn de réncái búduàn yǒngxiàn.', 'New talent keeps emerging.', '새로운 인재가 끊임없이 나타나요.'),
    dialogue: [A('公司最近有什么新变化？', 'Gōngsī zuìjìn yǒu shénme xīn biànhuà?', 'What changes has the company made lately?', '회사에 요즘 새로운 변화가 있어요?'), B('引入了新的系统，还有很多年轻人涌现出来。经理鼓励我们勇于尝试。', 'Yǐnrù le xīn de xìtǒng, hái yǒu hěn duō niánqīngrén yǒngxiàn chūlái. Jīnglǐ gǔlì wǒmen yǒngyú chángshì.', 'They introduced a new system, and many young people have come forward. The manager encourages us to dare to try.', '새로운 시스템을 도입했고, 젊은 인재도 많이 나타났어요. 부장님은 우리가 과감하게 시도하라고 격려해요.')],
    q: g('What does the manager encourage?', '부장님은 무엇을 격려하나요?'),
    speaks: [speak(['请跟着我引导。'], 'Qǐng gēn zhe wǒ yǐndǎo.', 'Please follow my lead.', '저를 따라오세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('引导', 'to guide; to lead', '인도하다'), N('引发', 'to trigger', '야기하다'), N('引入', 'to introduce', '도입하다'), N('影子', 'shadow', '그림자'), N('涌现', 'to emerge in large numbers', '쏟아져 나오다'), N('勇于', 'to dare to', '용감하게 ~하다')] }] },

  /* 266 */ { week: 266, title: g('Rate, nurse, mood, emotion, sick, uniformly', '상황, 보살피다, 기분, 열매 맺다, 증세, 가진'), chapterTitle: '用餐',
    words: [W('用餐', 'yòngcān', 'to eat a meal', '식사하다', pos.verb), W('用处', 'yòngchù', 'usefulness', '쓸모'), W('用功', 'yònggōng', 'to study hard', '열심히 하다', pos.verb), W('用人', 'yòngrén', 'to employ people', '사람을 쓰다', pos.verb), W('用心', 'yòngxīn', 'attentive; careful', '정성을 들이다', pos.adj), W('优化', 'yōuhuà', 'to optimize', '최적화하다', pos.verb)],
    listen: [P('我们在家用餐。', 'Wǒmen zài jiā yòngcān.', 'We eat at home.', '우리는 집에서 식사해요.'), P('这个东西很有用处。', 'Zhège dōngxi hěn yǒu yòngchù.', 'This thing is very useful.', '이 물건은 쓸모가 많아요.')],
    builds: [build('He studies diligently.', '그는 열심히 공부해요.', ['他', '很', '用功', '。'], ['用心', '优化'])],
    fill: fill(['这个软件需要', null, '。'], ['优化'], ['用餐', '用功']),
    bubble: P('她做菜很用心。', 'Tā zuò cài hěn yòngxīn.', 'She takes great care when cooking.', '그녀는 요리를 정성껏 해요.'),
    dialogue: [A('你们在哪儿用餐？', 'Nǐmen zài nǎr yòngcān?', 'Where are you eating?', '어디서 식사해요?'), B('在公司附近。那家餐厅厨师很用心，我们每次都去。', 'Zài gōngsī fùjìn. Nà jiā cāntīng chúshī hěn yòngxīn, wǒmen měi cì dōu qù.', 'Near the office. That restaurant’s chef is very careful, so we go every time.', '회사 근처예요. 그 식당 주방장이 정성을 많이 들여서 우리는 매번 가요.')],
    q: g('Why do they go to that restaurant?', '그들은 왜 그 식당에 가나요?'),
    speaks: [speak(['我们在这儿用餐吧。'], 'Wǒmen zài zhèr yòngcān ba.', 'Let’s eat here.', '여기서 먹어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('用餐', 'to eat a meal', '식사하다'), N('用处', 'usefulness', '쓸모'), N('用功', 'to study hard', '열심히 하다'), N('用人', 'to employ people', '사람을 쓰다'), N('用心', 'attentive; careful', '정성을 들이다'), N('优化', 'to optimize', '최적화하다')] }] },

  /* 267 */ { week: 267, title: g('Optimize, priority, outstanding, origin, tourist, as if', '최적화하다, 우선하다, 뛰어난, 유래, 관광객, 마치 ~같다'), chapterTitle: '优先',
    words: [W('优先', 'yōuxiān', 'to have priority', '우선하다', pos.verb), W('优异', 'yōuyì', 'exceptional', '우수한', pos.adj), W('由来', 'yóulái', 'origin', '유래'), W('游人', 'yóurén', 'a tourist', '관광객'), W('犹如', 'yóurú', 'as if', '마치 ~와 같다', pos.verb), W('有机', 'yǒujī', 'organic', '유기농의', pos.adj)],
    listen: [P('老人和孕妇可以优先。', 'Lǎorén hé yùnfù kěyǐ yōuxiān.', 'Elderly people and pregnant women get priority.', '노인과 임산부는 우선 이용할 수 있어요.'), P('这些蔬菜是有机的。', 'Zhèxiē shūcài shì yǒujī de.', 'These vegetables are organic.', '이 채소는 유기농이에요.')],
    builds: [build('Her grades are outstanding.', '그녀의 성적은 아주 뛰어나요.', ['她', '的', '成绩', '很', '优异', '。'], ['游人', '犹如'])],
    fill: fill(['这个节日的', null, '很有意思。'], ['由来'], ['优先', '有机']),
    bubble: P('景区里游人很多。', 'Jǐngqū lǐ yóurén hěn duō.', 'There are many tourists in the scenic area.', '관광지에는 관광객이 많아요.'),
    dialogue: [A('你为什么买有机蔬菜？', 'Nǐ wèishénme mǎi yǒujī shūcài?', 'Why do you buy organic vegetables?', '왜 유기농 채소를 사요?'), B('因为健康优先。我了解过它的由来，感觉犹如回到了小时候的味道。', 'Yīnwèi jiànkāng yōuxiān. Wǒ liǎojiě guo tā de yóulái, gǎnjué yóurú huídào le xiǎoshíhou de wèidao.', 'Because health comes first. I looked into where it comes from, and it feels like the taste of my childhood.', '건강이 우선이니까요. 유래를 알아보니, 어릴 때 맛이 떠올라요.')],
    q: g('What reminds B of childhood?', 'B에게 어린 시절을 떠올리게 하는 것은 무엇인가요?'),
    speaks: [speak(['请优先考虑他。'], 'Qǐng yōuxiān kǎolǜ tā.', 'Please give him priority.', '그를 우선해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('优先', 'to have priority', '우선하다'), N('优异', 'exceptional', '우수한'), N('由来', 'origin', '유래'), N('游人', 'a tourist', '관광객'), N('犹如', 'as if', '마치 ~와 같다'), N('有机', 'organic', '유기농의')] }] },

  /* 268 */ { week: 268, title: g('Crowded, principle, raw material, raw ingredient, garden, satisfactory', '붐비는, 원리, 원자재, 원료, 정원, 원만한'), chapterTitle: '圆满',
    words: [W('拥挤', 'yōngjǐ', 'crowded', '붐비는', pos.adj), W('原理', 'yuánlǐ', 'principle', '원리'), W('原材料', 'yuáncáiliào', 'raw material', '원자재'), W('原料', 'yuánliào', 'raw ingredient', '원료'), W('园林', 'yuánlín', 'garden', '정원'), W('圆满', 'yuánmǎn', 'satisfactory; successful', '원만한, 성공적인', pos.adj)],
    listen: [P('地铁上很拥挤。', 'Dìtiě shang hěn yōngjǐ.', 'The subway is crowded.', '지하철 안이 붐벼요.'), P('这件事情圆满解决了。', 'Zhè jiàn shìqing yuánmǎn jiějué le.', 'This matter was resolved satisfactorily.', '이 일은 원만하게 해결됐어요.')],
    builds: [build('The project was successful.', '프로젝트는 성공적으로 끝났어요.', ['这个', '项目', '很', '圆满', '。'], ['拥挤', '园林'])],
    fill: fill(['地铁上很', null, '。'], ['拥挤'], ['园林', '圆满']),
    bubble: P('这个园林很美。', 'Zhège yuánlín hěn měi.', 'This garden is beautiful.', '이 정원은 아름다워요.'),
    dialogue: [A('这个方案的原理是什么？', 'Zhège fāng’àn de yuánlǐ shì shénme?', 'What is the principle behind this plan?', '이 방안의 원리가 뭐예요?'), B('原材料已经备好了，结果很圆满。', 'Yuáncáiliào yǐjīng bèi hǎo le, jiéguǒ hěn yuánmǎn.', 'The raw materials are ready, and the result was satisfactory.', '원자재는 이미 준비됐고 결과도 만족스러웠어요.')],
    q: g('Was the result satisfactory?', '결과는 만족스러웠나요?'),
    speaks: [speak(['原理很简单。'], 'Yuánlǐ hěn jiǎndān.', 'The principle is very simple.', '원리는 아주 간단해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('拥挤', 'crowded', '붐비는'), N('原理', 'principle', '원리'), N('原材料', 'raw material', '원자재'), N('原料', 'raw ingredient', '원료'), N('园林', 'garden', '정원'), N('圆满', 'satisfactory; successful', '원만한, 성공적인')] }] },
  /* 269 */ { week: 269, title: g('Dull, grease, slight, spread, inspect, glue', '흐리멍덩한, 기름때, 약간, 펴다, 검사하다, 풀'), chapterTitle: '有劲',
    words: [W('有劲', 'yǒujìn', 'strong; interesting', '힘 있는, 재미있는', pos.adj), W('有序', 'yǒuxù', 'orderly', '질서 있는', pos.adj), W('于', 'yú', 'at; in; from', '~에', pos.prep), W('余额', 'yú’é', 'balance', '잔액'), W('与其', 'yǔqí', 'rather than', '~하기보다는', pos.conj), W('羽绒服', 'yǔróngfú', 'down jacket', '패딩 점퍼')],
    listen: [P('这个节目很有劲。', 'Zhège jiémù hěn yǒujìn.', 'This show is really fun.', '이 프로그램은 아주 재미있어요.'), P('队伍排得很有序。', 'Duìwu pái de hěn yǒuxù.', 'The line is very orderly.', '줄이 아주 질서 있게 섰어요.')],
    builds: [build('It is very cold; wear a down jacket.', '많이 추우니 패딩 점퍼를 입으세요.', ['天气', '很冷', '穿', '羽绒服', '吧', '。'], ['余额', '与其'])],
    fill: fill(['这份工作', null, '稳定的收入。'], ['有序'], ['有劲', '羽绒服']),
    bubble: P('我的银行余额不多了。', 'Wǒ de yínháng yú’é bù duō le.', 'My bank balance is not much anymore.', '은행 잔액이 얼마 안 남았어요.'),
    dialogue: [A('你为什么不去旅游？', 'Nǐ wèishénme bú qù lǚyóu?', 'Why aren’t you going on a trip?', '왜 여행 안 가요?'), B('与其花钱旅游，不如先把余额存起来。现在还有一件羽绒服要买呢。', 'Yǔqí huā qián lǚyóu, bùrú xiān bǎ yú’é cún qǐlái. Xiànzài hái yǒu yí jiàn yǔróngfú yào mǎi ne.', 'Rather than spending money on travel, it is better to save my balance first. I still need to buy a down jacket.', '여행에 돈 쓰기보다 잔액을 먼저 모으는 게 낫겠어요. 패딩 점퍼도 하나 사야 해요.')],
    q: g('What does B need to buy?', 'B는 무엇을 사야 하나요?'),
    speaks: [speak(['我们做事要有序。'], 'Wǒmen zuò shì yào yǒuxù.', 'We should do things in an orderly way.', '일은 질서 있게 해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('有劲', 'strong; interesting', '힘 있는, 재미있는'), N('有序', 'orderly', '질서 있는'), N('于', 'at; in; from', '~에'), N('余额', 'balance', '잔액'), N('与其', 'rather than', '~하기보다는'), N('羽绒服', 'down jacket', '패딩 점퍼')] }] },

  /* 270 */ { week: 270, title: g('Reservation, anticipate, expectation, bathroom, desire, originally', '예약하다, 예상하다, 기대하다, 욕실, 욕망, 원래'), chapterTitle: '预定',
    words: [W('预定', 'yùdìng', 'to schedule in advance', '예약하다', pos.verb), W('预料', 'yùliào', 'to anticipate', '예상하다', pos.verb), W('预期', 'yùqī', 'to expect', '예상하다, 기대하다', pos.verb), W('浴室', 'yùshì', 'bathroom', '욕실'), W('欲望', 'yùwàng', 'desire', '욕망'), W('原本', 'yuánběn', 'originally', '원래', pos.adv)],
    listen: [P('我已经预定了房间。', 'Wǒ yǐjīng yùdìng le fángjiān.', 'I have already booked a room.', '방을 미리 예약했어요.'), P('浴室在二楼。', 'Yùshì zài èr lóu.', 'The bathroom is on the second floor.', '욕실은 2층에 있어요.')],
    builds: [build('This result was beyond what we expected.', '이 결과는 우리가 예상한 것을 넘어섰어요.', ['这个', '结果', '超出', '了', '预期', '。'], ['原本', '欲望'])],
    fill: fill(['事情的发展', null, '之外。'], ['预料'], ['预期', '浴室']),
    bubble: P('原本我想去看海。', 'Yuánběn wǒ xiǎng qù kàn hǎi.', 'I originally wanted to go see the sea.', '원래는 바다를 보러 가고 싶었어요.'),
    dialogue: [A('酒店订好了吗？', 'Jiǔdiàn dìng hǎo le ma?', 'Did you book the hotel?', '호텔 예약했어요?'), B('订好了。原本只想住一晚，但我预期会下雨，所以多订了一天。', 'Dìng hǎo le. Yuánběn zhǐ xiǎng zhù yì wǎn, dàn wǒ yùqī huì xià yǔ, suǒyǐ duō dìng le yì tiān.', 'Yes. I originally planned for one night, but I expect it to rain, so I booked one more day.', '예약했어요. 원래는 하룻밤만 묵으려고 했는데, 비가 올 것 같아서 하루 더 잡았어요.')],
    q: g('Why did B book an extra day?', 'B는 왜 하루를 더 예약했나요?'),
    speaks: [speak(['我预定了明天的票。'], 'Wǒ yùdìng le míngtiān de piào.', 'I booked tomorrow’s ticket.', '내일 표를 예약했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('预定', 'to schedule in advance', '예약하다'), N('预料', 'to anticipate', '예상하다'), N('预期', 'to expect', '예상하다, 기대하다'), N('浴室', 'bathroom', '욕실'), N('欲望', 'desire', '욕망'), N('原本', 'originally', '원래')] }] },
];
