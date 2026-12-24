// HSK 7–9 exam prep, part V: lessons 211–212 (HSK 3.0 Levels 7–9, words 6661–6673 in list order).
// Hanzi and pinyin come from the HSK 7–9 list; glosses, sentences and translations are course-written and need native review.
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
export const HSK79V: Lesson[] = [
  /* 211 */ { week: 211, title: g('Go along with, resurrect, attach, rich and strong, affiliated, recover', '맞장구치다, 부활하다, 덧붙이다, 부강하다, 부속의, 회복하다'), chapterTitle: '附和',
    words: [W('附和', 'fùhè', 'to go along with', '맞장구치다', pos.verb), W('复活', 'fùhuó', 'to resurrect', '부활하다', pos.verb), W('附加', 'fùjiā', 'to attach', '덧붙이다', pos.verb), W('富强', 'fùqiáng', 'rich and strong', '부강하다', pos.adj), W('附属', 'fùshǔ', 'affiliated', '부속의', pos.adj), W('复苏', 'fùsū', 'to recover', '회복하다', pos.verb)],
    listen: [P('他从不随便附和别人。', 'Tā cóng bù suíbiàn fùhè biérén.', 'He never blindly goes along with others.', '그는 남의 말에 함부로 맞장구치지 않아요.'), P('经济正在逐渐复苏。', 'Jīngjì zhèngzài zhújiàn fùsū.', 'The economy is gradually recovering.', '경제가 점차 회복되고 있어요.')],
    builds: [build('We need to add extra features to the product.', '우리는 제품에 추가 기능을 덧붙여야 해요.', ['我们', '需要', '给', '产品', '附加', '功能', '。'], ['富强', '附属'])],
    fill: fill(['这所学校是大学的', null, '机构。'], ['附属'], ['复活', '复苏']),
    bubble: P('国家的目标是富强。', 'Guójiā de mùbiāo shì fùqiáng.', 'The goal of the country is to become rich and strong.', '나라의 목표는 부강해지는 것이에요.'),
    dialogue: [A('你为什么不同意大家的建议，却还跟着附和？', 'Nǐ wèishénme bù tóngyì dàjiā de jiànyì, què hái gēnzhe fùhè?', 'Why do you go along with everyone when you don’t agree with their suggestions?', '왜 다들 제안에 동의하지 않으면서도 맞장구를 쳐요?'), B('我只是想让经济复苏。我们附加了一些条件，让附属的公司也能稳定下来，最终实现富强。', 'Wǒ zhǐshì xiǎng ràng jīngjì fùsū. Wǒmen fùjiā le yìxiē tiáojiàn, ràng fùshǔ de gōngsī yě néng wěndìng xiàlái, zuìzhōng shíxiàn fùqiáng.', 'I just want the economy to recover. We added some conditions so that the affiliated companies can also stabilize, and in the end achieve a strong country.', '저는 경제가 회복되기를 바랄 뿐이에요. 몇 가지 조건을 덧붙여서 부속 회사들도 안정되게 하고, 결국 나라가 부강해지도록 하려고요.')],
    q: g('What did B add to the conditions?', 'B는 조건에 무엇을 덧붙였나요?'),
    speaks: [speak(['这个传统正在复活。'], 'Zhège chuántǒng zhèngzài fùhuó.', 'This tradition is coming back to life.', '이 전통이 되살아나고 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('附和', 'to go along with', '맞장구치다'), N('复活', 'to resurrect', '부활하다'), N('附加', 'to attach', '덧붙이다'), N('富强', 'rich and strong', '부강하다'), N('附属', 'affiliated', '부속의'), N('复苏', 'to recover', '회복하다')] }] },
  /* 212 */ { week: 212, title: g('Wealthy man, diarrhea, revive, recover from illness, shoulder a heavy load, abundant', '부자, 설사, 부흥하다, 회복되다, 짐을 지다, 풍족하다'), chapterTitle: '富翁',
    words: [W('富翁', 'fùwēng', 'rich man', '부자', pos.noun), W('腹泻', 'fùxiè', 'to have diarrhea', '설사하다', pos.verb), W('复兴', 'fùxīng', 'to revive', '부흥하다', pos.verb), W('复原', 'fùyuán', 'to recover', '회복되다', pos.verb), W('负重', 'fùzhòng', 'to bear a heavy load', '짐을 지다', pos.verb), W('富足', 'fùzú', 'rich; abundant', '풍족하다', pos.adj), W('副作用', 'fùzuòyòng', 'side effect', '부작용', pos.noun)],
    listen: [P('他一夜之间变成了富翁。', 'Tā yí yè zhī jiān biàn chéng le fùwēng.', 'He became a rich man overnight.', '그는 하룻밤 사이에 부자가 됐어요.'), P('这种药可能会引起腹泻。', 'Zhè zhǒng yào kěnéng huì yǐnqǐ fùxiè.', 'This medicine may cause diarrhea.', '이 약은 설사를 일으킬 수 있어요.')],
    builds: [build('He is slowly recovering from the injury.', '그는 부상에서 천천히 회복하고 있어요.', ['他', '正在', '慢慢', '复原', '。'], ['负重', '富足'])],
    fill: fill(['这种药的', null, '是恶心。'], ['副作用'], ['富足', '腹泻']),
    bubble: P('我们的生活比以前富足了。', 'Wǒmen de shēnghuó bǐ yǐqián fùzú le.', 'Our life is more abundant than before.', '우리 생활은 예전보다 풍족해졌어요.'),
    dialogue: [A('你的身体恢复得怎么样？', 'Nǐ de shēntǐ huīfù de zěnmeyàng?', 'How is your body recovering?', '몸은 어떻게 회복되고 있어요?'), B('还在复原中。前几天我腹泻得很厉害，医生说是药的副作用。我不想负重太久，希望国家能复兴得更富足。', 'Hái zài fùyuán zhōng. Qián jǐ tiān wǒ fùxiè de hěn lìhai, yīshēng shuō shì yào de fùzuòyòng. Wǒ bù xiǎng fùzhòng tài jiǔ, xīwàng guójiā néng fùxīng de gèng fùzú.', 'I am still recovering. A few days ago I had severe diarrhea, and the doctor said it was a side effect of the medicine. I do not want to carry heavy burdens for too long, and I hope the country can revive and become more prosperous.', '아직 회복 중이에요. 며칠 전엔 설사가 심했는데, 의사는 약의 부작용이라고 했어요. 너무 오래 무거운 짐을 지고 싶지 않고, 나라가 부흥해 더 풍족해지기를 바라요.')],
    q: g('What caused B’s diarrhea?', 'B의 설사는 무엇 때문이었나요?'),
    speaks: [speak(['他身体复原得很快。'], 'Tā shēntǐ fùyuán de hěn kuài.', 'His body recovered very quickly.', '그의 몸은 아주 빠르게 회복됐어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('富翁', 'rich man', '부자'), N('腹泻', 'diarrhea', '설사하다'), N('复兴', 'to revive', '부흥하다'), N('复原', 'to recover', '회복되다'), N('负重', 'to carry a heavy load', '짐을 지다'), N('富足', 'abundant', '풍족하다')] }] },
];
