// HSK 5 exam prep, part AA: lessons 261–267 (HSK 3.0 Level 5, words 1561–1600 of the level list, in list order).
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
export const HSK5AA: Lesson[] = [
  /* 261 */ { week: 261, title: g('Renovate, bump into, condition, state, chase, pursue', '보수하다, 부딪치다, 상황, 상태, 쫓다, 추구하다'), chapterTitle: '装修',
    words: [W('装修', 'zhuāngxiū', 'to renovate; to decorate', '보수하다', pos.verb), W('撞', 'zhuàng', 'to knock against; to bump into', '부딪치다', pos.verb), W('状况', 'zhuàngkuàng', 'condition; state', '상황'), W('状态', 'zhuàngtài', 'condition; state', '상태'), W('追', 'zhuī', 'to chase; to pursue', '쫓다', pos.verb), W('追求', 'zhuīqiú', 'to pursue (a goal); to seek; to court', '추구하다', pos.verb)],
    listen: [P('我们正在装修房子。', 'Wǒmen zhèngzài zhuāngxiū fángzi.', 'We are renovating the house.', '우리는 집을 보수하고 있어요.'), P('他追求自己的梦想。', 'Tā zhuīqiú zìjǐ de mèngxiǎng.', 'He pursues his own dream.', '그는 자신의 꿈을 추구해요.')],
    builds: [build('The car bumped into a tree.', '차가 나무에 부딪쳤어요.', ['车', '撞', '到', '树', '上', '了', '。'], ['状况', '状态'])],
    fill: fill(['这里的', null, '很好。'], ['状况'], ['追', '追求']),
    bubble: P('他的身体状态很好。', 'Tā de shēntǐ zhuàngtài hěn hǎo.', 'His physical condition is very good.', '그의 신체 상태는 아주 좋아요.'),
    dialogue: [A('你的房子装修得怎么样了？', 'Nǐ de fángzi zhuāngxiū de zěnmeyàng le?', 'How is your house renovation going?', '집 보수는 어떻게 됐어요?'), B('差不多了。我一直在追问工人的进度。我差点撞到墙上，因为状况很乱，我的状态也不太好。我还在追求一个更舒适的家。', 'Chàbuduō le. Wǒ yìzhí zài zhuīwèn gōngrén de jìndù. Wǒ chàdiǎn zhuàngdào qiáng shàng, yīnwèi zhuàngkuàng hěn luàn, wǒ de zhuàngtài yě bú tài hǎo. Wǒ hái zài zhuīqiú yí ge gèng shūshì de jiā.', 'Almost done. I have been chasing the workers for progress. I nearly bumped into a wall, because the situation was messy and I was not in a good state either. I am still pursuing a more comfortable home.', '거의 다 됐어요. 계속 기술자들에게 진행 상황을 재촉했어요. 상황이 어수선해서 벽에 부딪힐 뻔했고, 저도 상태가 좋지 않았어요. 더 편안한 집을 추구하고 있어요.')],
    q: g('What nearly happened to B?', 'B에게 거의 일어날 뻔한 일은 무엇인가요?'),
    speaks: [speak(['我们追上了他。'], 'Wǒmen zhuīshàng le tā.', 'We caught up with him.', '우리는 그를 따라잡았어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('装修', 'to renovate; to decorate', '보수하다'), N('撞', 'to knock against; to bump into', '부딪치다'), N('状况', 'condition; state', '상황'), N('状态', 'condition; state', '상태'), N('追', 'to chase; to pursue', '쫓다'), N('追求', 'to pursue (a goal); to seek; to court', '추구하다')] }] },
  /* 262 */ { week: 262, title: g('Qualification, capital, posture, consult, resource, purple', '자격, 자금, 자세, 상담하다, 자원, 보라색의'), chapterTitle: '资格',
    words: [W('资格', 'zīgé', 'qualifications; seniority', '자격'), W('资金', 'zījīn', 'capital; funds', '자금'), W('姿势', 'zīshì', 'posture; position', '자세'), W('咨询', 'zīxún', 'to consult; to seek advice', '상담하다', pos.verb), W('资源', 'zīyuán', 'resource; natural resource', '자원'), W('紫', 'zǐ', 'purple; violet', '보라색의', pos.adj)],
    listen: [P('他有参赛的资格。', 'Tā yǒu cānsài de zīgé.', 'He is qualified to take part in the competition.', '그는 대회에 참가할 자격이 있어요.'), P('这是一朵紫色的花。', 'Zhè shì yì duǒ zǐsè de huā.', 'This is a purple flower.', '이것은 보라색 꽃이에요.')],
    builds: [build('Please check your posture.', '자세를 확인해 주세요.', ['请', '检查', '你的', '姿势', '。'], ['资源', '咨询'])],
    fill: fill(['我们需要更多的', null, '来发展。'], ['资金'], ['资格', '紫']),
    bubble: P('我想咨询一下这件事。', 'Wǒ xiǎng zīxún yíxià zhè jiàn shì.', 'I want to consult about this matter.', '이 일에 대해 상담을 받고 싶어요.'),
    dialogue: [A('你为什么来咨询我？', 'Nǐ wèishénme lái zīxún wǒ?', 'Why did you come to consult me?', '왜 저에게 상담하러 왔어요?'), B('我想知道申请资格的条件。而且我的资金有限，希望能利用好资源。另外，我的姿势不太对，老师说我还需要调整。', 'Wǒ xiǎng zhīdào shēnqǐng zīgé de tiáojiàn. Érqiě wǒ de zījīn yǒuxiàn, xīwàng néng lìyòng hǎo zīyuán. Lìngwài, wǒ de zīshì bú tài duì, lǎoshī shuō wǒ hái xūyào tiáozhěng.', 'I want to know the conditions for applying and qualifying. Also, my funds are limited, so I hope to make good use of resources. In addition, my posture is not quite right, and the teacher says I still need to adjust it.', '신청 자격 조건이 궁금해서요. 게다가 자금이 한정적이라서 자원을 잘 활용하고 싶어요. 그리고 제 자세도 좀 잘못된 것 같아서 선생님께서 고쳐야 한다고 하셨어요.')],
    q: g('What does B want to know?', 'B는 무엇을 알고 싶어 하나요?'),
    speaks: [speak(['这张紫色的纸很漂亮。'], 'Zhè zhāng zǐsè de zhǐ hěn piàoliang.', 'This purple paper is very pretty.', '이 보라색 종이는 아주 예뻐요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('资格', 'qualifications; seniority', '자격'), N('资金', 'capital; funds', '자금'), N('姿势', 'posture; position', '자세'), N('咨询', 'to consult; to seek advice', '상담하다'), N('资源', 'resource; natural resource', '자원'), N('紫', 'purple; violet', '보라색의')] }] },
  /* 263 */ { week: 263, title: g('Children, since, automatically, conscious, letter, oneself', '자녀, ~부터, 자동으로, 자각하는, 글자(자모), 자기 자신'), chapterTitle: '子女',
    words: [W('子女', 'zǐnǚ', 'children; sons and daughters', '자녀'), W('自从', 'zìcóng', 'ever since; since (a time)', '~부터', pos.prep), W('自动', 'zìdòng', 'automatically; automatic; voluntarily', '자동으로', pos.adv), W('自觉', 'zìjué', 'to be aware of; conscious; self-disciplined', '자각하는', pos.adj), W('字母', 'zìmǔ', 'letter (of the alphabet)', '글자(자모)'), W('自身', 'zìshēn', 'itself; oneself', '자기 자신')],
    listen: [P('他有两个子女。', 'Tā yǒu liǎng ge zǐnǚ.', 'He has two children.', '그에게는 자녀가 둘 있어요.'), P('自从搬家以后，我很少见朋友。', 'Zìcóng bānjiā yǐhòu, wǒ hěn shǎo jiàn péngyou.', 'Since moving house, I rarely see my friends.', '이사한 뒤로는 친구들을 거의 못 만나요.')],
    builds: [build('The door opens automatically.', '문이 자동으로 열려요.', ['门', '自动', '打开', '。'], ['字母', '自身'])],
    fill: fill(['请学习英语', null, '。'], ['字母'], ['自觉', '子女']),
    bubble: P('学习要靠自觉。', 'Xuéxí yào kào zìjué.', 'Learning depends on self-discipline.', '공부는 스스로 하는 것이 중요해요.'),
    dialogue: [A('你的子女最近怎么样？', 'Nǐ de zǐnǚ zuìjìn zěnmeyàng?', 'How have your children been lately?', '아이들은 요즘 어때요?'), B('很好。自从上了学，他们学字母很自觉，作业都会自动完成。我希望他们能靠自身的努力成长。', 'Hěn hǎo. Zìcóng shàng le xué, tāmen xué zìmǔ hěn zìjué, zuòyè dōu huì zìdòng wánchéng. Wǒ xīwàng tāmen néng kào zìshēn de nǔlì chéngzhǎng.', 'Very good. Ever since they started school, they have been very self-disciplined about learning the alphabet, and they finish their homework on their own. I hope they can grow through their own efforts.', '잘 지내요. 학교에 들어간 뒤로 알파벳도 스스로 열심히 배우고, 숙제도 알아서 끝내요. 스스로 노력해서 성장했으면 좋겠어요.')],
    q: g('How does B’s child learn the alphabet?', 'B의 아이는 알파벳을 어떻게 배우나요?'),
    speaks: [speak(['我的子女很聪明。'], 'Wǒ de zǐnǚ hěn cōngmíng.', 'My children are very clever.', '제 자녀는 아주 똑똑해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('子女', 'children; sons and daughters', '자녀'), N('自从', 'ever since; since (a time)', '~부터'), N('自动', 'automatically; automatic; voluntarily', '자동으로'), N('自觉', 'to be aware of; conscious; self-disciplined', '자각하는'), N('字母', 'letter (of the alphabet)', '글자(자모)'), N('自身', 'itself; oneself', '자기 자신')] }] },
  /* 264 */ { week: 264, title: g('Freedom, integrate, headquarters, altogether, total number, overall', '자유, 종합하다, 본부, 모두, 총수, 전체'), chapterTitle: '自由',
    words: [W('自由', 'zìyóu', 'free; freedom', '자유', pos.adj), W('综合', 'zōnghé', 'to combine; to integrate; comprehensive', '종합하다', pos.verb), W('总部', 'zǒngbù', 'headquarters', '본부'), W('总共', 'zǒnggòng', 'altogether; in sum', '모두', pos.adv), W('总数', 'zǒngshù', 'total; sum', '총수'), W('总体', 'zǒngtǐ', 'the whole; overall', '전체')],
    listen: [P('每个人都应该有自由。', 'Měi ge rén dōu yīnggāi yǒu zìyóu.', 'Everyone should have freedom.', '모든 사람은 자유를 누려야 해요.'), P('总部在北京。', 'Zǒngbù zài Běijīng.', 'The headquarters is in Beijing.', '본부는 베이징에 있어요.')],
    builds: [build('There are altogether ten people.', '모두 열 명이 있어요.', ['总共', '有', '十', '个人', '。'], ['综合', '总数'])],
    fill: fill(['这个', null, '的人数很多。'], ['总数'], ['综合', '总体']),
    bubble: P('总体来说，效果很好。', 'Zǒngtǐ lái shuō, xiàoguǒ hěn hǎo.', 'Overall, the results are very good.', '전체적으로 효과가 아주 좋아요.'),
    dialogue: [A('这次的项目统计得怎么样？', 'Zhè cì de xiàngmù tǒngjì de zěnmeyàng?', 'How did the statistics for this project turn out?', '이번 프로젝트 집계는 어땠어요?'), B('总部要求我们综合各方的意见。总数已经统计出来了，总共有两百多份。总体上大家都很满意，还有一些自由表达的空间。', 'Zǒngbù yāoqiú wǒmen zōnghé gèfāng de yìjiàn. Zǒngshù yǐjīng tǒngjì chūlái le, zǒnggòng yǒu liǎngbǎi duō fèn. Zǒngtǐ shàng dàjiā dōu hěn mǎnyì, hái yǒu yìxiē zìyóu biǎodá de kōngjiān.', 'Headquarters asked us to combine opinions from all sides. The total number has already been counted, altogether over two hundred copies. Overall everyone is very satisfied, and there is also room for free expression.', '본부에서 각 측의 의견을 종합하라고 했어요. 총수는 이미 집계됐는데, 모두 200부가 넘어요. 전체적으로 다들 만족했고, 자유롭게 의견을 낼 수 있는 자리도 있었어요.')],
    q: g('How many copies were there altogether?', '모두 몇 부였나요?'),
    speaks: [speak(['总体上很好。'], 'Zǒngtǐ shàng hěn hǎo.', 'Overall it is very good.', '전체적으로 아주 좋아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('自由', 'free; freedom', '자유'), N('综合', 'to combine; to integrate; comprehensive', '종합하다'), N('总部', 'headquarters', '본부'), N('总共', 'altogether; in sum', '모두'), N('总数', 'total; sum', '총수'), N('总体', 'the whole; overall', '전체')] }] },
  /* 265 */ { week: 265, title: g('President, in short, rent, suffix for group, be enough, form', '대통령, 한마디로, 임대료, 집단을 나타내는 접미사, 충분하다, 구성하다'), chapterTitle: '总统',
    words: [W('总统', 'zǒngtǒng', 'president', '대통령'), W('总之', 'zǒngzhī', 'in a word; in short', '한마디로', pos.conj), W('租金', 'zūjīn', 'rent', '임대료'), W('族', 'zú', 'suffix for a social or ethnic group', '~족', pos.noun), W('足够', 'zúgòu', 'to be enough; to be sufficient', '충분하다', pos.verb), W('组成', 'zǔchéng', 'to form; to make up', '구성하다', pos.verb)],
    listen: [P('总统来访问了我们。', 'Zǒngtǒng lái fǎngwèn le wǒmen.', 'The president came to visit us.', '대통령이 저희를 방문했어요.'), P('房租和租金要一起交。', 'Fángzū hé zūjīn yào yìqǐ jiāo.', 'Rent and the rent fee must be paid together.', '월세와 임대료는 함께 내야 해요.')],
    builds: [build('This group is made up of students.', '이 모임은 학생들로 구성되어 있어요.', ['这个', '组', '由', '学生', '组成', '。'], ['族', '足够'])],
    fill: fill(['钱', null, '了吗？'], ['足够'], ['租金', '族']),
    bubble: P('这个家族很大。', 'Zhège jiāzú hěn dà.', 'This family is very large.', '이 가족은 아주 커요.'),
    dialogue: [A('你为什么要换房子？', 'Nǐ wèishénme yào huàn fángzi?', 'Why do you want to move to a new house?', '왜 집을 옮기려고 해요?'), B('总之，现在的租金太贵了。我的钱不太足够，而且我们这个家族都希望住得宽敞一点。总统的讲话也说要改善居住条件。', 'Zǒngzhī, xiànzài de zūjīn tài guì le. Wǒ de qián bú tài zúgòu, érqiě wǒmen zhège jiāzú dōu xīwàng zhù de kuānchang yìdiǎn. Zǒngtǒng de jiǎnghuà yě shuō yào gǎishàn jūzhù tiáojiàn.', 'In short, the rent is too expensive now. I don’t have quite enough money, and our family all hopes to live more spaciously. The president also said in his speech that living conditions should be improved.', '한마디로, 지금 임대료가 너무 비싸요. 제 돈으로는 조금 부족하고, 우리 가족은 모두 조금 더 넓게 살고 싶어 해요. 대통령도 연설에서 주거 환경을 개선하겠다고 했어요.')],
    q: g('Why does B want to move?', 'B는 왜 이사하려고 하나요?'),
    speaks: [speak(['总统很有影响力。'], 'Zǒngtǒng hěn yǒu yǐngxiǎnglì.', 'The president is very influential.', '대통령은 영향력이 아주 커요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('总统', 'president', '대통령'), N('总之', 'in a word; in short', '한마디로'), N('租金', 'rent', '임대료'), N('族', 'suffix for a social or ethnic group', '~족'), N('足够', 'to be enough; to be sufficient', '충분하다'), N('组成', 'to form; to make up', '구성하다')] }] },
  /* 266 */ { week: 266, title: g('Combination, prevent, organize, mouth, get drunk, beginning', '조합, 막다, 조직하다, 입, 취하다, 최초'), chapterTitle: '组合',
    words: [W('组合', 'zǔhé', 'to combine; combination', '조합', pos.noun), W('阻止', 'zǔzhǐ', 'to prevent; to block', '막다', pos.verb), W('组织', 'zǔzhī', 'to organize; organization', '조직하다', pos.verb), W('嘴巴', 'zuǐba', 'mouth; slap in the face', '입'), W('醉', 'zuì', 'to get drunk; to be drunk', '취하다', pos.verb), W('最初', 'zuìchū', 'the beginning; at first', '최초')],
    listen: [P('这两种颜色的组合很好看。', 'Zhè liǎng zhǒng yánsè de zǔhé hěn hǎokàn.', 'This combination of two colors looks very nice.', '이 두 색의 조합이 아주 예뻐요.'), P('请张开嘴巴。', 'Qǐng zhāng kāi zuǐba.', 'Please open your mouth.', '입을 벌려 주세요.')],
    builds: [build('He tried to stop the fight.', '그는 싸움을 막으려고 했어요.', ['他', '试图', '阻止', '这场', '争吵', '。'], ['醉', '组织'])],
    fill: fill(['我们最', null, '的想法很简单。'], ['最初'], ['醉', '嘴巴']),
    bubble: P('他醉得说不出话。', 'Tā zuì de shuō bù chū huà.', 'He is so drunk he cannot speak.', '그는 취해서 말을 못 해요.'),
    dialogue: [A('活动是怎么组织起来的？', 'Huódòng shì zěnme zǔzhī qǐlai de?', 'How was the event organized?', '행사는 어떻게 조직됐어요?'), B('最初是几个朋友一起组合起来的。有人喝醉了，嘴巴里说个不停，大家想阻止他继续喝。', 'Zuìchū shì jǐ ge péngyou yìqǐ zǔhé qǐlai de. Yǒu rén hēzuì le, zuǐba lǐ shuō gè bù tíng, dàjiā xiǎng zǔzhǐ tā jìxù hē.', 'At first, a few friends came together to put it together. Someone got drunk and kept talking nonstop, and everyone wanted to stop him from drinking more.', '처음에는 친구 몇 명이 함께 모여서 시작했어요. 누군가 술에 취해 말을 계속 쏟아 내서, 다들 그 사람이 더 마시지 못하게 말리려고 했어요.')],
    q: g('What did the friends try to stop?', '친구들은 무엇을 막으려고 했나요?'),
    speaks: [speak(['他醉了。'], 'Tā zuì le.', 'He is drunk.', '그는 취했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('组合', 'to combine; combination', '조합'), N('阻止', 'to prevent; to block', '막다'), N('组织', 'to organize; organization', '조직하다'), N('嘴巴', 'mouth; slap in the face', '입'), N('醉', 'to get drunk; to be drunk', '취하다'), N('最初', 'the beginning; at first', '최초')] }] },
  /* 267 */ { week: 267, title: g('Best, respect, comply with, make (a decision)', '최고의, 존경하다, 준수하다, 내리다'), chapterTitle: '最佳',
    words: [W('最佳', 'zuìjiā', 'best; optimal', '최고의', pos.adj), W('尊敬', 'zūnjìng', 'to respect; respected', '존경하다', pos.verb), W('遵守', 'zūnshǒu', 'to comply with; to abide by', '준수하다', pos.verb), W('作出', 'zuòchū', 'to make (a decision or effort); to come up with', '내리다', pos.verb)],
    listen: [P('这是最佳的选择。', 'Zhè shì zuìjiā de xuǎnzé.', 'This is the best choice.', '이것이 최선의 선택이에요.'), P('我很尊敬他。', 'Wǒ hěn zūnjìng tā.', 'I respect him very much.', '저는 그를 아주 존경해요.')],
    builds: [build('We must follow the rules.', '우리는 규칙을 준수해야 해요.', ['我们', '必须', '遵守', '规则', '。'], ['最佳', '作出'])],
    fill: fill(['我们', null, '了一个决定。'], ['作出'], ['尊敬', '遵守']),
    bubble: P('这是我的最佳状态。', 'Zhè shì wǒ de zuìjiā zhuàngtài.', 'This is my best condition.', '이건 제 최고 컨디션이에요.'),
    dialogue: [A('你为什么这么尊敬他？', 'Nǐ wèishénme zhème zūnjìng tā?', 'Why do you respect him so much?', '왜 그 사람을 그렇게 존경해요?'), B('他总是遵守规则，还能作出最佳的判断。这些都是我学习的榜样。', 'Tā zǒngshì zūnshǒu guīzé, hái néng zuòchū zuìjiā de pànduàn. Zhèxiē dōu shì wǒ xuéxí de bǎngyàng.', 'He always follows the rules, and he can also make the best judgments. These are all examples I learn from.', '그는 늘 규칙을 지키고, 최선의 판단을 내릴 줄도 알아요. 이 모든 점이 제가 본받고 싶은 모범이에요.')],
    q: g('What does B learn from him?', 'B는 그에게서 무엇을 배우나요?'),
    speaks: [speak(['他的表现最佳。'], 'Tā de biǎoxiàn zuìjiā.', 'His performance is the best.', '그의 활약이 최고예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('最佳', 'best; optimal', '최고의'), N('尊敬', 'to respect; respected', '존경하다'), N('遵守', 'to comply with; to abide by', '준수하다'), N('作出', 'to make (a decision or effort); to come up with', '내리다')] }] },
];
