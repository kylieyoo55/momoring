// HSK 5 exam prep, part W: lessons 231–240 (HSK 3.0 Level 5, words 3375–3434 in list order).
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

export const HSK5W: Lesson[] = [
  /* 231 */ { week: 231, title: g('Food and drink, print, should, welcome, greet, nutrition', '음식, 인쇄하다, 마땅히 ~해야 한다, 맞이하다, 영접하다, 영양'), chapterTitle: '饮食',
    words: [W('饮食', 'yǐnshí', 'food and drink', '음식'), W('印刷', 'yìnshuā', 'to print', '인쇄하다', pos.verb), W('应当', 'yīngdāng', 'should', '마땅히 ~해야 한다', pos.verb), W('迎', 'yíng', 'to welcome', '맞이하다', pos.verb), W('迎接', 'yíngjiē', 'to greet', '영접하다', pos.verb), W('营养', 'yíngyǎng', 'nutrition', '영양')],
    listen: [P('我们的饮食很健康。', 'Wǒmen de yǐnshí hěn jiànkāng.', 'Our diet is very healthy.', '우리의 식생활은 아주 건강해요.'), P('我们去机场迎接朋友。', 'Wǒmen qù jīchǎng yíngjiē péngyou.', 'We go to the airport to greet our friend.', '우리는 친구를 맞으러 공항에 가요.')],
    builds: [build('You should drink more water.', '물을 더 마셔야 해요.', ['你', '应当', '多', '喝', '水', '。'], ['印刷', '营养'])],
    fill: fill(['这份菜谱很有', null, '。'], ['营养'], ['饮食', '迎接']),
    bubble: P('欢迎你的到来！', 'Huānyíng nǐ de dàolái!', 'Welcome!', '환영합니다!'),
    dialogue: [A('你今天吃什么？', 'Nǐ jīntiān chī shénme?', 'What are you eating today?', '오늘 뭐 먹어요?'), B('我注意饮食，应当多吃蔬菜。今天要迎接客人，我想做一顿有营养的饭。', 'Wǒ zhùyì yǐnshí, yīngdāng duō chī shūcài. Jīntiān yào yíngjiē kèrén, wǒ xiǎng zuò yí dùn yǒu yíngyǎng de fàn.', 'I pay attention to my diet, and I should eat more vegetables. Today we will welcome guests, so I want to cook a nutritious meal.', '식단에 신경 쓰고 채소를 더 먹어야 해요. 오늘 손님을 맞이하니까 영양가 있는 밥을 하려고요.')],
    q: g('Why does B want to cook a nutritious meal?', 'B는 왜 영양가 있는 밥을 하려고 하나요?'),
    speaks: [speak(['我们在门口迎接客人。'], 'Wǒmen zài ménkǒu yíngjiē kèrén.', 'We greet the guests at the door.', '우리는 문 앞에서 손님을 맞아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('饮食', 'food and drink', '음식'), N('印刷', 'to print', '인쇄하다'), N('应当', 'should', '마땅히 ~해야 한다'), N('迎', 'to welcome', '맞이하다'), N('迎接', 'to greet', '영접하다'), N('营养', 'nutrition', '영양')] }] },

  /* 232 */ { week: 232, title: g('Do business, film, film and TV, hard, cope with, hardware', '영업하다, 영화, 영상물, 단단한, 대응하다, 하드웨어'), chapterTitle: '营业',
    words: [W('营业', 'yíngyè', 'to do business', '영업하다', pos.verb), W('影片', 'yǐngpiàn', 'film', '영화'), W('影视', 'yǐngshì', 'film and TV', '영상물'), W('硬', 'yìng', 'hard', '단단한', pos.adj), W('应对', 'yìngduì', 'to cope with', '대응하다', pos.verb), W('硬件', 'yìngjiàn', 'hardware', '하드웨어')],
    listen: [P('这家店每天营业到十点。', 'Zhè jiā diàn měitiān yíngyè dào shí diǎn.', 'This shop is open until ten every day.', '이 가게는 매일 10시까지 영업해요.'), P('这部影片很感人。', 'Zhè bù yǐngpiàn hěn gǎnrén.', 'This film is very moving.', '이 영화는 아주 감동적이에요.')],
    builds: [build('This bed is too hard.', '이 침대는 너무 딱딱해요.', ['这张', '床', '太', '硬', '了', '。'], ['硬件', '应对'])],
    fill: fill(['我们要学会', null, '突发情况。'], ['应对'], ['营业', '硬件']),
    bubble: P('这家商店周末正常营业。', 'Zhè jiā shāngdiàn zhōumò zhèngcháng yíngyè.', 'This store operates normally on weekends.', '이 상점은 주말에도 정상 영업해요.'),
    dialogue: [A('你们公司的新产品准备好了吗？', 'Nǐmen gōngsī de xīn chǎnpǐn zhǔnbèi hǎo le ma?', 'Is your company’s new product ready?', '새 제품 준비는 다 됐어요?'), B('硬件已经做好了，影视部门还在拍宣传影片。我们营业以前要先应对客户的问题。', 'Yìngjiàn yǐjīng zuò hǎo le, yǐngshì bùmén hái zài pāi xuānchuán yǐngpiàn. Wǒmen yíngyè yǐqián yào xiān yìngduì kèhù de wèntí.', 'The hardware is already finished, and the film and TV department is still shooting promotional videos. Before we open for business, we need to deal with customer questions first.', '하드웨어는 이미 완성됐고, 영상 부서는 홍보 영상을 아직 찍고 있어요. 영업을 시작하기 전에 고객 문의에 먼저 대응해야 해요.')],
    q: g('What is the film and TV department doing?', '영상 부서는 무엇을 하고 있나요?'),
    speaks: [speak(['这个硬件很硬，可以应对很多情况。'], 'Zhège yìngjiàn hěn yìng, kěyǐ yìngduì hěn duō qíngkuàng.', 'This hardware is sturdy and can handle many situations.', '이 하드웨어는 튼튼해서 많은 상황에 대응할 수 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('营业', 'to do business', '영업하다'), N('影片', 'film', '영화'), N('影视', 'film and TV', '영상물'), N('硬', 'hard', '단단한'), N('应对', 'to cope with', '대응하다'), N('硬件', 'hardware', '하드웨어')] }] },

  /* 233 */ { week: 233, title: g('Apply, embrace, possess, courage, usage, user', '응용하다, 포옹하다, 보유하다, 용기, 용법, 사용자'), chapterTitle: '应用',
    words: [W('应用', 'yìngyòng', 'to apply', '응용하다', pos.verb), W('拥抱', 'yōngbào', 'to embrace', '포옹하다', pos.verb), W('拥有', 'yōngyǒu', 'to possess', '보유하다', pos.verb), W('勇气', 'yǒngqì', 'courage', '용기'), W('用法', 'yòngfǎ', 'usage', '용법'), W('用户', 'yònghù', 'user', '사용자')],
    listen: [P('这个软件应用很广。', 'Zhège ruǎnjiàn yìngyòng hěn guǎng.', 'This software is widely applied.', '이 소프트웨어는 널리 응용돼요.'), P('他拥有很多经验。', 'Tā yōngyǒu hěn duō jīngyàn.', 'He has a lot of experience.', '그는 경험이 많아요.')],
    builds: [build('He has the courage to speak up.', '그는 용기 있게 말할 수 있어요.', ['他', '有', '勇气', '说出', '来', '。'], ['拥抱', '用法'])],
    fill: fill(['这款应用的', null, '很简单，谁都能学会。'], ['用法'], ['用户', '拥有']),
    bubble: P('她给了我一个温暖的拥抱。', 'Tā gěi le wǒ yí ge wēnnuǎn de yōngbào.', 'She gave me a warm hug.', '그녀가 따뜻하게 안아 줬어요.'),
    dialogue: [A('你们的用户反馈怎么样？', 'Nǐmen de yònghù fǎnkuì zěnmeyàng?', 'How is the user feedback?', '사용자 반응은 어때요?'), B('大家都说应用很好用。有位用户很有勇气地跟我说，他拥有很多设备，还想学用法。我们相拥而笑。', 'Dàjiā dōu shuō yìngyòng hěn hǎo yòng. Yǒu wèi yònghù hěn yǒu yǒngqì de gēn wǒ shuō, tā yōngyǒu hěn duō shèbèi, hái xiǎng xué yòngfǎ. Wǒmen xiāng yōng ér xiào.', 'Everyone says the app is easy to use. One user bravely told me he owns a lot of devices and wants to learn how to use them. We laughed and embraced each other.', '다들 앱이 쓰기 좋다고 해요. 한 사용자가 용기를 내서 기기를 많이 가지고 있는데 사용법을 배우고 싶다고 말했어요. 우리는 웃으며 서로 안았어요.')],
    q: g('What does the user want to learn?', '그 사용자는 무엇을 배우고 싶어 하나요?'),
    speaks: [speak(['我们应用这些用法。'], 'Wǒmen yìngyòng zhèxiē yòngfǎ.', 'We apply these usages.', '우리는 이 용법들을 응용해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('应用', 'to apply', '응용하다'), N('拥抱', 'to embrace', '포옹하다'), N('拥有', 'to possess', '보유하다'), N('勇气', 'courage', '용기'), N('用法', 'usage', '용법'), N('用户', 'user', '사용자')] }] },

  /* 234 */ { week: 234, title: g('Vigorously, supplies, purpose, discount, long-standing, fine', '힘껏, 용품, 용도, 할인하다, 유구한, 우수한'), chapterTitle: '用力',
    words: [W('用力', 'yònglì', 'to exert oneself', '힘껏 쓰다', pos.verb), W('用品', 'yòngpǐn', 'supplies', '용품'), W('用途', 'yòngtú', 'use', '용도'), W('优惠', 'yōuhuì', 'discounted', '할인하다', pos.adj), W('悠久', 'yōujiǔ', 'long-standing', '유구한', pos.adj), W('优良', 'yōuliáng', 'fine', '우수한', pos.adj)],
    listen: [P('请不要用力拉门。', 'Qǐng bú yào yònglì lā mén.', 'Please do not pull the door too hard.', '문을 세게 당기지 마세요.'), P('这里的文化悠久。', 'Zhèlǐ de wénhuà yōujiǔ.', 'The culture here has a long history.', '이곳의 문화는 역사가 깊어요.')],
    builds: [build('This store offers a special discount.', '이 가게는 특별 할인을 제공해요.', ['这家', '店', '有', '特别', '优惠', '。'], ['用品', '优良'])],
    fill: fill(['请使用正确的', null, '，避免浪费。'], ['用途'], ['用品', '优惠']),
    bubble: P('这是优良的产品。', 'Zhè shì yōuliáng de chǎnpǐn.', 'This is a fine product.', '이것은 우수한 제품이에요.'),
    dialogue: [A('你买的这些学习用品怎么样？', 'Nǐ mǎi de zhèxiē xuéxí yòngpǐn zěnmeyàng?', 'How are the study supplies you bought?', '산 학용품은 어때요?'), B('很优良。它们有优惠价，用途也多。我买的时候用力比较了一下，店家也有悠久的信誉。', 'Hěn yōuliáng. Tāmen yǒu yōuhuì jià, yòngtú yě duō. Wǒ mǎi de shíhou yònglì bǐjiào le yíxià, diànjiā yě yǒu yōujiǔ de xìnyù.', 'They are very good. They have a discount price, and they have many uses. When I bought them, I compared them carefully, and the store has a long-standing reputation.', '아주 좋아요. 할인 가격이고 쓰임도 많아요. 살 때 꼼꼼히 비교했고, 가게도 오래된 신뢰가 있어요.')],
    q: g('What does B say about the store?', 'B는 가게에 대해 무엇이라고 하나요?'),
    speaks: [speak(['这类用品的用途很广。'], 'Zhè lèi yòngpǐn de yòngtú hěn guǎng.', 'These supplies have a wide range of uses.', '이런 용품은 쓰임이 아주 다양해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('用力', 'to exert oneself', '힘껏 쓰다'), N('用品', 'supplies', '용품'), N('用途', 'use', '용도'), N('优惠', 'discounted', '할인하다'), N('悠久', 'long-standing', '유구한'), N('优良', 'fine', '우수한')] }] },

  /* 235 */ { week: 235, title: g('Beautiful, advantage, high-quality, thus, mail, post office', '아름다운, 장점, 고품질의, 이로 인해, 우편으로 보내다, 우체국'), chapterTitle: '优美',
    words: [W('优美', 'yōuměi', 'beautiful', '아름다운', pos.adj), W('优势', 'yōushì', 'advantage', '장점'), W('优质', 'yōuzhì', 'high-quality', '고품질의', pos.adj), W('由此', 'yóu cǐ', 'from this', '이로 인해', pos.adv), W('邮寄', 'yóujì', 'to mail', '우편으로 보내다', pos.verb), W('邮局', 'yóujú', 'post office', '우체국')],
    listen: [P('这首歌的旋律很优美。', 'Zhè shǒu gē de xuánlǜ hěn yōuměi.', 'The melody of this song is very beautiful.', '이 노래의 선율은 아주 아름다워요.'), P('我去邮局寄信。', 'Wǒ qù yóujú jì xìn.', 'I go to the post office to mail a letter.', '우체국에 가서 편지를 부쳐요.')],
    builds: [build('Our product has a clear advantage.', '우리 제품에는 뚜렷한 장점이 있어요.', ['我们', '的产品', '有', '明显的', '优势', '。'], ['优质', '邮寄'])],
    fill: fill(['这里的水果是', null, '的。'], ['优质'], ['优美', '邮局']),
    bubble: P('由此可见，这个方法有效。', 'Yóu cǐ kějiàn, zhège fāngfǎ yǒuxiào.', 'From this, it is clear that this method works.', '이로써 이 방법이 효과적임을 알 수 있어요.'),
    dialogue: [A('你要把礼物寄到哪里？', 'Nǐ yào bǎ lǐwù jì dào nǎlǐ?', 'Where are you sending the gift?', '선물을 어디로 보내요?'), B('我打算去邮局邮寄，由此把礼物送到国外。我选的是优质包装，因为它的优美外观也是一种优势。', 'Wǒ dǎsuàn qù yóujú yóujì, yóu cǐ bǎ lǐwù sòng dào guówài. Wǒ xuǎn de shì yōuzhì bāozhuāng, yīnwèi tā de yōuměi wàiguān yě shì yí zhǒng yōushì.', 'I plan to go to the post office to mail it, so the gift can be sent abroad. I chose high-quality packaging, because its beautiful appearance is also an advantage.', '우체국에 가서 우편으로 보낼 생각이에요. 그래서 선물이 해외로 갈 수 있어요. 고품질 포장을 골랐는데, 아름다운 외관도 장점이거든요.')],
    q: g('Where will B mail the gift?', 'B는 선물을 어디로 부치려고 하나요?'),
    speaks: [speak(['我想去邮局邮寄这封信。'], 'Wǒ xiǎng qù yóujú yóujì zhè fēng xìn.', 'I want to go to the post office to mail this letter.', '이 편지를 부치러 우체국에 가고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('优美', 'beautiful', '아름다운'), N('优势', 'advantage', '장점'), N('优质', 'high-quality', '고품질의'), N('由此', 'from this', '이로 인해'), N('邮寄', 'to mail', '우편으로 보내다'), N('邮局', 'post office', '우체국')] }] },

  /* 236 */ { week: 236, title: g('Tour, stamp, fried dough stick, hesitate, harmful, powerful', '유람하다, 우표, 유탸오, 망설이다, 해로운, 힘이 있는'), chapterTitle: '游览',
    words: [W('游览', 'yóulǎn', 'to tour', '유람하다', pos.verb), W('邮票', 'yóupiào', 'stamp', '우표'), W('油条', 'yóutiáo', 'fried dough stick', '유탸오'), W('犹豫', 'yóuyù', 'to hesitate', '망설이다', pos.adj), W('有害', 'yǒuhài', 'harmful', '해로운', pos.adj), W('有力', 'yǒulì', 'powerful', '힘이 있는', pos.adj)],
    listen: [P('我们去西湖游览。', 'Wǒmen qù Xīhú yóulǎn.', 'We go to tour West Lake.', '우리는 서호를 유람하러 가요.'), P('这张邮票很漂亮。', 'Zhè zhāng yóupiào hěn piàoliang.', 'This stamp is very pretty.', '이 우표는 아주 예뻐요.')],
    builds: [build('This smoke is harmful to health.', '이 연기는 건강에 해로워요.', ['这种', '烟', '对', '健康', '有害', '。'], ['犹豫', '有力'])],
    fill: fill(['他很', null, '，不知道该不该去。'], ['犹豫'], ['有害', '游览']),
    bubble: P('他的回答很有力。', 'Tā de huídá hěn yǒulì.', 'His answer was very forceful.', '그의 대답은 아주 힘이 있었어요.'),
    dialogue: [A('你们这次去哪里游览？', 'Nǐmen zhè cì qù nǎlǐ yóulǎn?', 'Where are you touring this time?', '이번에는 어디로 여행 가요?'), B('我们想去古镇游览，但有人犹豫，因为听说油条店周围的空气有害。我觉得理由不够有力。', 'Wǒmen xiǎng qù gǔzhèn yóulǎn, dàn yǒu rén yóuyù, yīnwèi tīngshuō yóutiáo diàn zhōuwéi de kōngqì yǒuhài. Wǒ juéde lǐyóu bú gòu yǒulì.', 'We want to tour an old town, but someone is hesitating, because they heard the air around the fried dough stick shops is harmful. I feel the reason is not strong enough.', '고성을 둘러보려고 하는데 누군가 망설여요. 유탸오 가게 주변 공기가 해롭다고 들어서래요. 저는 그 이유가 충분히 설득력 있다고 생각하지 않아요.')],
    q: g('Why is someone hesitating?', '누군가 왜 망설이나요?'),
    speaks: [speak(['我们去游览，顺便买邮票。'], 'Wǒmen qù yóulǎn, shùnbiàn mǎi yóupiào.', 'We go sightseeing and buy stamps on the way.', '우리는 구경하러 가면서 우표도 사요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('游览', 'to tour', '유람하다'), N('邮票', 'stamp', '우표'), N('油条', 'fried dough stick', '유탸오'), N('犹豫', 'to hesitate', '망설이다'), N('有害', 'harmful', '해로운'), N('有力', 'powerful', '힘이 있는')] }] },

  /* 237 */ { week: 237, title: g('Favourable, limited, beneficial, help to, kindergarten, entertainment', '유리한, 제한된, 유익한, ~에 도움이 되다, 유치원, 오락'), chapterTitle: '有利',
    words: [W('有利', 'yǒulì', 'favorable', '유리한', pos.adj), W('有限', 'yǒuxiàn', 'limited', '제한된', pos.adj), W('有益', 'yǒuyì', 'beneficial', '유익한', pos.adj), W('有助于', 'yǒuzhùyú', 'to help', '~에 도움이 되다', pos.verb), W('幼儿园', 'yòu’éryuán', 'kindergarten', '유치원'), W('娱乐', 'yúlè', 'entertainment', '오락', pos.noun)],
    listen: [P('这个条件对我们很有利。', 'Zhège tiáojiàn duì wǒmen hěn yǒulì.', 'This condition is very favorable for us.', '이 조건은 우리에게 아주 유리해요.'), P('我的孩子在幼儿园上学。', 'Wǒ de háizi zài yòu’éryuán shàngxué.', 'My child goes to kindergarten.', '제 아이는 유치원에 다녀요.')],
    builds: [build('Reading is beneficial to children.', '독서는 아이들에게 유익해요.', ['阅读', '对', '孩子', '有益', '。'], ['有限', '娱乐'])],
    fill: fill(['运动', null, '身体健康。'], ['有助于'], ['有限', '娱乐']),
    bubble: P('我们的时间有限。', 'Wǒmen de shíjiān yǒuxiàn.', 'Our time is limited.', '우리 시간은 한정되어 있어요.'),
    dialogue: [A('你的孩子在幼儿园怎么样？', 'Nǐ de háizi zài yòu’éryuán zěnmeyàng?', 'How is your child at kindergarten?', '아이는 유치원에서 어때요?'), B('很好。老师说有益的游戏有助于成长，我们给他的娱乐时间有限，这对他比较有利。', 'Hěn hǎo. Lǎoshī shuō yǒuyì de yóuxì yǒuzhùyú chéngzhǎng, wǒmen gěi tā de yúlè shíjiān yǒuxiàn, zhè duì tā bǐjiào yǒulì.', 'Very well. The teacher says beneficial games help growth. We give him limited time for entertainment, and that is quite favorable for him.', '잘 지내요. 선생님이 유익한 놀이는 성장에 도움이 된다고 하셨어요. 오락 시간은 제한해서 주는데, 아이에게 더 좋은 것 같아요.')],
    q: g('What does the teacher say helps growth?', '선생님은 무엇이 성장에 도움이 된다고 하나요?'),
    speaks: [speak(['这样做对孩子有益。'], 'Zhèyàng zuò duì háizi yǒuyì.', 'Doing this is beneficial to children.', '이렇게 하는 것이 아이들에게 유익해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('有利', 'favorable', '유리한'), N('有限', 'limited', '제한된'), N('有益', 'beneficial', '유익한'), N('有助于', 'to help', '~에 도움이 되다'), N('幼儿园', 'kindergarten', '유치원'), N('娱乐', 'entertainment', '오락')] }] },

  /* 238 */ { week: 238, title: g('Tone, rainwater, Chinese language, pronunciation, forecast, predict', '어조, 빗물, 국어, 발음, 예보, 예측하다'), chapterTitle: '语气',
    words: [W('语气', 'yǔqì', 'tone', '어조'), W('雨水', 'yǔshuǐ', 'rainwater', '빗물'), W('语文', 'yǔwén', 'Chinese language', '국어'), W('语音', 'yǔyīn', 'pronunciation', '발음'), W('预报', 'yùbào', 'forecast', '예보'), W('预测', 'yùcè', 'to predict', '예측하다', pos.verb)],
    listen: [P('他说话的语气很温和。', 'Tā shuōhuà de yǔqì hěn wēnhé.', 'His tone of voice is very gentle.', '그의 말투는 아주 온화해요.'), P('天气预报说明天下雨。', 'Tiānqì yùbào shuō míngtiān xià yǔ.', 'The weather forecast says it will rain tomorrow.', '일기예보에서 내일 비가 온다고 해요.')],
    builds: [build('Please check the weather forecast.', '일기예보를 확인해 주세요.', ['请', '看一下', '天气', '预报', '。'], ['预测', '雨水'])],
    fill: fill(['这个', null, '很标准，适合学习。'], ['语音'], ['语气', '语文']),
    bubble: P('我们预测明年会增长。', 'Wǒmen yùcè míngnián huì zēngzhǎng.', 'We predict growth next year.', '우리는 내년에 성장할 것으로 예측해요.'),
    dialogue: [A('你的语文成绩怎么样？', 'Nǐ de yǔwén chéngjì zěnmeyàng?', 'How are your Chinese language grades?', '국어 성적은 어때요?'), B('我的语音进步了，但语气还要练。雨水季节，我会根据天气预报来预测安排。', 'Wǒ de yǔyīn jìnbù le, dàn yǔqì hái yào liàn. Yǔshuǐ jìjié, wǒ huì gēnjù tiānqì yùbào lái yùcè ānpái.', 'My pronunciation has improved, but I still need to practice my tone. In the rainy season, I plan based on the weather forecast.', '발음은 나아졌지만 어조는 더 연습해야 해요. 장마철에는 일기예보를 보고 일정을 예측해서 짜요.')],
    q: g('What does B still need to practice?', 'B는 무엇을 더 연습해야 하나요?'),
    speaks: [speak(['我的语音和语气都要练习。'], 'Wǒ de yǔyīn hé yǔqì dōu yào liànxí.', 'I need to practice both my pronunciation and tone.', '발음과 어조 모두 연습해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('语气', 'tone', '어조'), N('雨水', 'rainwater', '빗물'), N('语文', 'Chinese language', '국어'), N('语音', 'pronunciation', '발음'), N('预报', 'forecast', '예보'), N('预测', 'to predict', '예측하다')] }] },

  /* 239 */ { week: 239, title: g('Book in advance, prevent, expect, corn, reserve, former', '예약하다, 예방하다, 예상하다, 옥수수, 예약하다, 원래의'), chapterTitle: '预订',
    words: [W('预订', 'yùdìng', 'to book ahead', '예약하다', pos.verb), W('预防', 'yùfáng', 'to prevent', '예방하다', pos.verb), W('预计', 'yùjì', 'to expect', '예상하다', pos.verb), W('玉米', 'yùmǐ', 'corn', '옥수수'), W('预约', 'yùyuē', 'to make an appointment', '예약하다', pos.verb), W('原', 'yuán', 'former', '원래의', pos.adj)],
    listen: [P('我想预订一张票。', 'Wǒ xiǎng yùdìng yì zhāng piào.', 'I want to book a ticket.', '표 한 장을 예약하고 싶어요.'), P('我们要预防感冒。', 'Wǒmen yào yùfáng gǎnmào.', 'We need to prevent colds.', '우리는 감기를 예방해야 해요.')],
    builds: [build('I want to make an appointment with the doctor.', '의사 선생님과 진료 예약을 하고 싶어요.', ['我', '想', '跟', '医生', '预约', '。'], ['预计', '玉米'])],
    fill: fill(['这种工作', null, '完成需要三天。'], ['预计'], ['预防', '原']),
    bubble: P('他很快就预约好了。', 'Tā hěn kuài jiù yùyuē hǎo le.', 'He quickly got his appointment booked.', '그는 금방 예약을 마쳤어요.'),
    dialogue: [A('你为什么要提前预订？', 'Nǐ wèishénme yào tíqián yùdìng?', 'Why do you need to book in advance?', '왜 미리 예약해야 해요?'), B('我预约了医生，为了预防感染。原来的计划有变化，我预计下个月能吃上新鲜的玉米。', 'Wǒ yùyuē le yīshēng, wèile yùfáng gǎnrǎn. Yuánlái de jìhuà yǒu biànhuà, wǒ yùjì xià ge yuè néng chī shàng xīnxiān de yùmǐ.', 'I booked an appointment with the doctor to prevent infection. The original plan has changed, and I expect to be able to eat fresh corn next month.', '감염을 막으려고 의사 진료를 예약했어요. 원래 계획이 바뀌었는데, 다음 달에는 신선한 옥수수를 먹을 수 있을 것 같아요.')],
    q: g('Why did B book an appointment?', 'B는 왜 진료를 예약했나요?'),
    speaks: [speak(['我想预订这个房间。'], 'Wǒ xiǎng yùdìng zhège fángjiān.', 'I want to book this room.', '이 방을 예약하고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('预订', 'to book ahead', '예약하다'), N('预防', 'to prevent', '예방하다'), N('预计', 'to expect', '예상하다'), N('玉米', 'corn', '옥수수'), N('预约', 'to make an appointment', '예약하다'), N('原', 'former', '원래의')] }] },

  /* 240 */ { week: 240, title: g('Round, original, New Year’s Day, employee, principle, wish', '둥근, 원래 있던, 새해 첫날, 직원, 원칙, 바라다'), chapterTitle: '圆',
    words: [W('圆', 'yuán', 'round', '둥근', pos.adj), W('原有', 'yuányǒu', 'original', '원래 있던', pos.adj), W('元旦', 'Yuándàn', 'New Year’s Day', '새해 첫날'), W('员工', 'yuángōng', 'employee', '직원'), W('原则', 'yuánzé', 'principle', '원칙'), W('愿', 'yuàn', 'to wish', '바라다', pos.verb)],
    listen: [P('月亮很圆。', 'Yuèliang hěn yuán.', 'The moon is very round.', '달이 아주 둥글어요.'), P('元旦我们放假。', 'Yuándàn wǒmen fàngjià.', 'We have a holiday on New Year’s Day.', '새해 첫날에 우리는 쉬어요.')],
    builds: [build('Our employees follow the principle of honesty.', '우리 직원들은 정직이라는 원칙을 따라요.', ['我们', '的员工', '遵守', '诚实', '的原则', '。'], ['原有', '愿'])],
    fill: fill(['我', null, '大家新年快乐！'], ['愿'], ['圆', '员工']),
    bubble: P('原有的规则要保留。', 'Yuányǒu de guīzé yào bǎoliú.', 'The original rules should be kept.', '원래 있던 규칙은 유지해야 해요.'),
    dialogue: [A('元旦你打算怎么过？', 'Yuándàn nǐ dǎsuàn zěnme guò?', 'How are you planning to spend New Year’s Day?', '새해 첫날 어떻게 보낼 거예요?'), B('我们公司的员工都会放假。我愿大家都能休息，也希望原有的团队原则不变。圆满的一年就是这样。', 'Wǒmen gōngsī de yuángōng dōu huì fàngjià. Wǒ yuàn dàjiā dōu néng xiūxi, yě xīwàng yuányǒu de tuánduì yuánzé bú biàn. Yuánmǎn de yì nián jiù shì zhèyàng.', 'All the employees at our company will take the day off. I hope everyone can rest, and I also hope our original team principles stay the same. A complete year is like that.', '우리 회사 직원들은 모두 쉬어요. 모두가 쉴 수 있기를 바라고, 원래 있던 팀의 원칙도 바뀌지 않기를 바라요. 원만한 한 해는 그런 거예요.')],
    q: g('What does B hope for?', 'B는 무엇을 바라나요?'),
    speaks: [speak(['我愿意遵守这个原则。'], 'Wǒ yuànyì zūnshǒu zhège yuánzé.', 'I am willing to follow this principle.', '저는 이 원칙을 기꺼이 지키겠어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('圆', 'round', '둥근'), N('原有', 'original', '원래 있던'), N('元旦', 'New Year’s Day', '새해 첫날'), N('员工', 'employee', '직원'), N('原则', 'principle', '원칙'), N('愿', 'to wish', '바라다')] }] },
];
