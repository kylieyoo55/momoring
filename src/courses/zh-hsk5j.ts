// HSK 5 exam prep, part J: lessons 101–103 (HSK 3.0 Level 5, words 2601–2618 in list order) and lesson 104, a review test of them.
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
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

export const HSK5J: Lesson[] = [
  /* 101 */ { week: 101, title: g('Structure, combine, conclusion', '구조, 결합하다, 결론'), chapterTitle: '结构',
    words: [W('结构', 'jiégòu', 'structure', '구조'), W('结合', 'jiéhé', 'to combine', '결합하다', pos.verb), W('结论', 'jiélùn', 'conclusion', '결론'), W('节省', 'jiéshěng', 'to save', '아끼다', pos.verb), W('届', 'jiè', 'session', '회, 기(期)', pos.mw), W('今日', 'jīnrì', 'today', '오늘', pos.noun)],
    listen: [P('这个房子的结构很稳。', 'Zhège fángzi de jiégòu hěn wěn.', 'The structure of this house is very stable.', '이 집의 구조는 아주 튼튼해요.'), P('我们的结论是可行的。', 'Wǒmen de jiélùn shì kěxíng de.', 'Our conclusion is feasible.', '우리의 결론은 실행 가능해요.')],
    builds: [build('We need to save water.', '우리는 물을 아껴야 해요.', ['我们', '要', '节省', '用水', '。'], ['结合', '届'])],
    fill: fill(['今年是第三', null, '比赛。'], ['届'], ['今日', '结构']),
    bubble: P('今日天气很好。', 'Jīnrì tiānqì hěn hǎo.', 'The weather is nice today.', '오늘 날씨가 좋아요.'),
    dialogue: [A('你的报告结论是什么？', 'Nǐ de bàogào jiélùn shì shénme?', 'What is the conclusion of your report?', '보고서 결론이 뭐예요?'), B('把理论和实践结合起来，我们得出了结论：要节省成本。', 'Bǎ lǐlùn hé shíjiàn jiéhé qǐlái, wǒmen dé chū le jiélùn: yào jiéshěng chéngběn.', 'By combining theory and practice, we reached the conclusion: we need to save costs.', '이론과 실천을 결합해서, 비용을 아껴야 한다는 결론을 얻었어요.')],
    q: g('What is the conclusion?', '결론은 무엇인가요?'),
    speaks: [speak(['今日的任务很重要。'], 'Jīnrì de rènwu hěn zhòngyào.', 'Today’s task is important.', '오늘의 과제는 중요해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('结构', 'structure', '구조'), N('结合', 'to combine', '결합하다'), N('结论', 'conclusion', '결론'), N('节省', 'to save', '아끼다'), N('届', 'session', '회, 기(期)'), N('今日', 'today', '오늘')] }] },

  /* 102 */ { week: 102, title: g('Tight, urgent, cautious', '빠듯하다, 긴급하다, 신중하다'), chapterTitle: '紧',
    words: [W('紧', 'jǐn', 'tight', '빠듯한, 팽팽한', pos.adj), W('紧急', 'jǐnjí', 'urgent', '긴급한', pos.adj), W('尽快', 'jǐnkuài', 'as soon as possible', '되도록 빨리', pos.adv), W('尽量', 'jǐnliàng', 'as much as possible', '가능한 한', pos.adv), W('紧密', 'jǐnmì', 'close', '긴밀한', pos.adj), W('谨慎', 'jǐnshèn', 'cautious', '신중한', pos.adj)],
    listen: [P('这件事很紧急，请尽快处理。', 'Zhè jiàn shì hěn jǐnjí, qǐng jǐnkuài chǔlǐ.', 'This is urgent; please handle it as soon as possible.', '이 일은 긴급하니 되도록 빨리 처리해 주세요.'), P('我们要保持紧密的联系。', 'Wǒmen yào bǎochí jǐnmì de liánxì.', 'We must keep in close contact.', '우리는 긴밀하게 연락을 유지해야 해요.')],
    builds: [build('Please come home as early as you can.', '가능한 한 일찍 집에 오세요.', ['请', '尽量', '早点', '回家', '。'], ['紧', '谨慎'])],
    fill: fill(['做决定前要', null, '考虑。'], ['谨慎'], ['紧急', '紧']),
    bubble: P('这条裤子有点紧。', 'Zhè tiáo kùzi yǒudiǎn jǐn.', 'These pants are a bit tight.', '이 바지는 조금 꽉 껴요.'),
    dialogue: [A('这件事能拖到明天吗？', 'Zhè jiàn shì néng tuō dào míngtiān ma?', 'Can this wait until tomorrow?', '이 일은 내일까지 미뤄도 될까요?'), B('不行，情况很紧急。我会尽量今天完成，谨慎起见还会再检查一次。', 'Bù xíng, qíngkuàng hěn jǐnjí. Wǒ huì jǐnliàng jīntiān wánchéng, jǐnshèn qǐjiàn hái huì zài jiǎnchá yí cì.', 'No, the situation is urgent. I will try to finish today, and to be cautious I will check it once more.', '안 돼요, 상황이 긴급해요. 가능한 한 오늘 끝내고, 신중을 기해 한 번 더 확인할게요.')],
    q: g('When will B finish?', 'B는 언제 끝내려고 하나요?'),
    speaks: [speak(['我们要尽快出发。'], 'Wǒmen yào jǐnkuài chūfā.', 'We need to set off as soon as possible.', '우리는 되도록 빨리 출발해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('紧', 'tight', '빠듯한, 팽팽한'), N('紧急', 'urgent', '긴급한'), N('尽快', 'as soon as possible', '되도록 빨리'), N('尽量', 'as much as possible', '가능한 한'), N('紧密', 'close', '긴밀한'), N('谨慎', 'cautious', '신중한')] }] },

  /* 103 */ { week: 103, title: g('Progress, import, recent', '발전하다, 수입하다, 최근'), chapterTitle: '进步',
    words: [W('进步', 'jìnbù', 'to progress', '발전하다', pos.verb), W('近代', 'jìndài', 'modern times', '근대', pos.noun), W('进口', 'jìnkǒu', 'to import', '수입하다', pos.verb), W('尽力', 'jìnlì', 'to do one’s best', '최선을 다하다', pos.verb), W('近年来', 'jìnnián lái', 'in recent years', '최근 몇 년', pos.adv), W('近期', 'jìnqī', 'recent', '최근, 가까운 시일', pos.noun)],
    listen: [P('他的成绩有了很大进步。', 'Tā de chéngjì yǒu le hěn dà jìnbù.', 'His grades have improved a lot.', '그의 성적이 크게 향상됐어요.'), P('这些水果是从国外进口的。', 'Zhèxiē shuǐguǒ shì cóng guówài jìnkǒu de.', 'These fruits are imported from abroad.', '이 과일들은 해외에서 수입한 거예요.')],
    builds: [build('I will do my best to help you.', '최선을 다해 도와드릴게요.', ['我', '会', '尽力', '帮', '你', '。'], ['进口', '近期'])],
    fill: fill(['这是', null, '的历史。'], ['近代'], ['进步', '近期']),
    bubble: P('近期有什么计划吗？', 'Jìnqī yǒu shénme jìhuà ma?', 'Do you have any plans recently?', '요즘 무슨 계획 있어요?'),
    dialogue: [A('近年来你的工作变化大吗？', 'Jìnnián lái nǐ de gōngzuò biànhuà dà ma?', 'Has your work changed much in recent years?', '최근 몇 년 사이에 일이 많이 바뀌었어요?'), B('变化很大，我的能力有进步。近期我会尽力准备新的工作。', 'Biànhuà hěn dà, wǒ de nénglì yǒu jìnbù. Jìnqī wǒ huì jìnlì zhǔnbèi xīn de gōngzuò.', 'It has changed a lot, and my abilities have improved. In the near future I will do my best to prepare for a new job.', '많이 바뀌었어요. 제 능력도 나아졌어요. 가까운 시일 안에 새 일을 준비하려고 최선을 다할 거예요.')],
    q: g('What will B prepare soon?', 'B는 곧 무엇을 준비하나요?'),
    speaks: [speak(['近代的城市变化很大。'], 'Jìndài de chéngshì biànhuà hěn dà.', 'Cities changed a lot in modern times.', '근대의 도시는 많이 변했어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('进步', 'to progress', '발전하다'), N('近代', 'modern times', '근대'), N('进口', 'to import', '수입하다'), N('尽力', 'to do one’s best', '최선을 다하다'), N('近年来', 'in recent years', '최근 몇 년'), N('近期', 'recent', '최근, 가까운 시일')] }] },

  /* 104 */ { week: 104, title: g('Review test: 101–103', '정리 시험: 101–103'), chapterTitle: '정리',
    words: [],
    listen: [P('大家要结合实际情况考虑。', 'Dàjiā yào jiéhé shíjì qíngkuàng kǎolǜ.', 'Everyone should consider it in light of the actual situation.', '모두 실제 상황을 결합해 생각해야 해요.'), P('我们要谨慎地处理这件事。', 'Wǒmen yào jǐnshèn de chǔlǐ zhè jiàn shì.', 'We should handle this matter cautiously.', '우리는 이 일을 신중하게 처리해야 해요.')],
    builds: [build('Please save as much water as possible.', '가능한 한 물을 아껴 주세요.', ['请', '尽量', '节省', '用水', '。'], ['紧', '进口']), build('We will import new machines as soon as possible.', '우리는 새 기계를 되도록 빨리 수입할 거예요.', ['我们', '会', '尽快', '进口', '新', '机器', '。'], ['结论', '近期'])],
    fill: fill(['这个报告的', null, '很清楚。'], ['结构'], ['结合', '今日']),
    bubble: P('我会尽力完成这次考试。', 'Wǒ huì jìnlì wánchéng zhè cì kǎoshì.', 'I will do my best on this exam.', '이번 시험을 최선을 다해 치를게요.'),
    dialogue: [A('这次的考试你准备得怎么样？', 'Zhè cì de kǎoshì nǐ zhǔnbèi de zěnmeyàng?', 'How prepared are you for this exam?', '이번 시험 준비는 어때요?'), B('我尽量每天复习，进步很大。近年来我也一直这样准备。', 'Wǒ jǐnliàng měitiān fùxí, jìnbù hěn dà. Jìnnián lái wǒ yě yìzhí zhèyàng zhǔnbèi.', 'I try to review every day, and I have improved a lot. I’ve been preparing this way in recent years, too.', '가능한 한 매일 복습해서 많이 나아졌어요. 최근 몇 년간도 계속 이렇게 준비해 왔어요.')],
    q: g('How does B prepare?', 'B는 어떻게 준비하나요?'),
    speaks: [speak(['我们尽快完成这次测试。'], 'Wǒmen jǐnkuài wánchéng zhè cì cèshì.', 'Let’s complete this test as soon as possible.', '이번 테스트를 최대한 빨리 끝내요.')],
    notes: [{ h: g('Review words', '정리 단어'), items: [N('结构', 'structure', '구조'), N('结合', 'to combine', '결합하다'), N('结论', 'conclusion', '결론'), N('节省', 'to save', '아끼다'), N('届', 'session', '회'), N('今日', 'today', '오늘'), N('紧', 'tight', '빠듯한'), N('紧急', 'urgent', '긴급한'), N('尽快', 'as soon as possible', '되도록 빨리'), N('尽量', 'as much as possible', '가능한 한'), N('紧密', 'close', '긴밀한'), N('谨慎', 'cautious', '신중한'), N('进步', 'to progress', '발전하다'), N('近代', 'modern times', '근대'), N('进口', 'to import', '수입하다'), N('尽力', 'to do one’s best', '최선을 다하다'), N('近年来', 'in recent years', '최근 몇 년'), N('近期', 'recent', '최근')] }] },
];
