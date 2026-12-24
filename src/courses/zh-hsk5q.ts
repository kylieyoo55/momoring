// HSK 5 exam prep, part Q: lessons 161–170 (HSK 3.0 Level 5, words 2955–3014 in list order).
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

export const HSK5Q: Lesson[] = [
  /* 161 */ { week: 161, title: g('Hand fan, injury, injure, merchant, seller, businessman', '부채, 상처, 해치다, 상인, 판매자, 사업가'), chapterTitle: '扇子',
    words: [W('扇子', 'shànzi', 'hand fan', '부채'), W('伤', 'shāng', 'injury, wound', '상처'), W('伤害', 'shānghài', 'to injure, to harm', '해치다', pos.verb), W('商家', 'shāngjiā', 'merchant, seller', '판매자'), W('商人', 'shāngrén', 'businessman', '상인'), W('商务', 'shāngwù', 'business, commerce', '상업, 비즈니스')],
    listen: [P('这把扇子很漂亮。', 'Zhè bǎ shànzi hěn piàoliang.', 'This hand fan is very pretty.', '이 부채는 아주 예뻐요.'), P('他的手受伤了。', 'Tā de shǒu shòushāng le.', 'His hand was injured.', '그의 손을 다쳤어요.')],
    builds: [build('The businessman sells fans.', '그 상인은 부채를 팔아요.', ['那个', '商人', '卖', '扇子', '。'], ['伤害', '商务'])],
    fill: fill(['请注意别', null, '到自己。'], ['伤害'], ['商人', '扇子']),
    bubble: P('这家商家很讲信用。', 'Zhè jiā shāngjiā hěn jiǎng xìnyòng.', 'This merchant is very trustworthy.', '이 판매자는 신용을 중요하게 여겨요.'),
    dialogue: [A('你为什么去商务中心？', 'Nǐ wèishénme qù shāngwù zhōngxīn?', 'Why are you going to the business center?', '왜 비즈니스 센터에 가세요?'), B('我要见一位商人，他是一家商家的负责人。我的手有点伤，怕拿不稳扇子，但不会伤害到谈判。', 'Wǒ yào jiàn yí wèi shāngrén, tā shì yì jiā shāngjiā de fùzérén. Wǒ de shǒu yǒudiǎn shāng, pà ná bù wěn shànzi, dàn bú huì shānghài dào tánpàn.', 'I am meeting a businessman who runs a merchant company. My hand is a little injured, and I am afraid I cannot hold the fan steadily, but it will not harm the negotiation.', '한 사업가를 만나러 가요. 손을 조금 다쳐서 부채를 잘 못 쥘까 걱정이지만, 협상에는 지장이 없을 거예요.')],
    q: g('Why is B worried?', 'B는 왜 걱정하나요?'),
    speaks: [speak(['请小心，别伤到手。'], 'Qǐng xiǎoxīn, bié shāng dào shǒu.', 'Please be careful not to hurt your hand.', '조심하세요, 손을 다치지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('扇子', 'hand fan', '부채'), N('伤', 'injury, wound', '상처'), N('伤害', 'to injure, to harm', '해치다'), N('商家', 'merchant, seller', '판매자'), N('商人', 'businessman', '상인'), N('商务', 'business, commerce', '상업, 비즈니스')] }] },

  /* 162 */ { week: 162, title: g('Business, enjoy, upload, rise, up and down, go up', '상업, 감상하다, 업로드하다, 오르다, 위아래, 오르다'), chapterTitle: '商业',
    words: [W('商业', 'shāngyè', 'business, trade', '상업'), W('赏', 'shǎng', 'to enjoy, to appreciate', '감상하다', pos.verb), W('上传', 'shàngchuán', 'to upload', '업로드하다', pos.verb), W('上升', 'shàngshēng', 'to rise', '오르다', pos.verb), W('上下', 'shàngxià', 'up and down', '위아래'), W('上涨', 'shàngzhǎng', 'to rise, to go up', '오르다', pos.verb)],
    listen: [P('商业发展很快。', 'Shāngyè fāzhǎn hěn kuài.', 'Business is developing very fast.', '상업이 아주 빠르게 발전하고 있어요.'), P('请把照片上传到网上。', 'Qǐng bǎ zhàopiàn shàngchuán dào wǎng shàng.', 'Please upload the photos online.', '사진을 인터넷에 올려 주세요.')],
    builds: [build('Prices are going up.', '물가가 오르고 있어요.', ['价格', '正在', '上涨', '。'], ['上升', '赏'])],
    fill: fill(['我们一起去', null, '这幅画。'], ['赏'], ['上下', '上传']),
    bubble: P('气温上升了五度。', 'Qìwēn shàngshēng le wǔ dù.', 'The temperature rose five degrees.', '기온이 5도 올랐어요.'),
    dialogue: [A('你的商业计划准备好了吗？', 'Nǐ de shāngyè jìhuà zhǔnbèi hǎo le ma?', 'Is your business plan ready?', '사업 계획은 준비됐어요?'), B('差不多了。我会把图表上传到系统，看看价格上涨后的上下变化。', 'Chàbuduō le. Wǒ huì bǎ túbiǎo shàngchuán dào xìtǒng, kànkan jiàgé shàngzhǎng hòu de shàngxià biànhuà.', 'Almost. I will upload the charts to the system and look at the up-and-down changes after prices rise.', '거의 다 됐어요. 차트를 시스템에 올리고, 가격이 오른 뒤 위아래로 어떻게 변하는지 볼게요.')],
    q: g('What will B upload?', 'B는 무엇을 올릴 건가요?'),
    speaks: [speak(['我们很赏识这个商业想法。'], 'Wǒmen hěn shǎngshí zhège shāngyè xiǎngfǎ.', 'We really appreciate this business idea.', '우리는 이 사업 아이디어를 높이 평가해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('商业', 'business, trade', '상업'), N('赏', 'to enjoy, to appreciate', '감상하다'), N('上传', 'to upload', '업로드하다'), N('上升', 'to rise', '오르다'), N('上下', 'up and down', '위아래'), N('上涨', 'to rise, to go up', '오르다')] }] },

  /* 163 */ { week: 163, title: g('Burn, barbecue, snake, unwilling to part with, willing to part with, equipment', '태우다, 바비큐, 뱀, 아까워서 버리지 못하다, 기꺼이 내놓다, 설비'), chapterTitle: '烧',
    words: [W('烧', 'shāo', 'to burn, to cook', '태우다', pos.verb), W('烧烤', 'shāokǎo', 'barbecue', '바비큐'), W('蛇', 'shé', 'snake', '뱀'), W('舍不得', 'shěbude', 'to be unwilling to part with', '아까워서 버리지 못하다', pos.verb), W('舍得', 'shěde', 'to be willing to part with', '기꺼이 내놓다', pos.verb), W('设备', 'shèbèi', 'equipment', '설비')],
    listen: [P('周末我们去吃烧烤。', 'Zhōumò wǒmen qù chī shāokǎo.', 'On the weekend we go eat barbecue.', '주말에 우리는 바비큐를 먹으러 가요.'), P('我舍不得扔掉这双鞋。', 'Wǒ shěbude rēngdiào zhè shuāng xié.', 'I hate to throw away these shoes.', '이 신발을 버리기 아까워요.')],
    builds: [build('This company has new equipment.', '이 회사는 새 설비가 있어요.', ['这家', '公司', '有', '新', '设备', '。'], ['烧烤', '蛇'])],
    fill: fill(['他很', null, '花钱，所以买得很少。'], ['舍不得'], ['舍得', '烧']),
    bubble: P('我舍得为朋友花时间。', 'Wǒ shěde wèi péngyou huā shíjiān.', 'I am willing to spend time on my friends.', '친구를 위해서라면 기꺼이 시간을 써요.'),
    dialogue: [A('我们周末去哪儿？', 'Wǒmen zhōumò qù nǎr?', 'Where are we going this weekend?', '우리 주말에 어디 갈까요?'), B('去烧烤吧！我舍不得放弃这个机会。别怕，那里的设备很安全，也没有蛇。', 'Qù shāokǎo ba! Wǒ shěbude fàngqì zhège jīhuì. Bié pà, nàlǐ de shèbèi hěn ānquán, yě méiyǒu shé.', 'Let’s go to a barbecue! I hate to give up this chance. Don’t be scared, the equipment there is very safe, and there are no snakes.', '바비큐 먹으러 가요! 이 기회를 포기하기 아까워요. 걱정 마세요. 거기 설비도 안전하고 뱀도 없어요.')],
    q: g('Why does B want to go?', 'B는 왜 가고 싶어 하나요?'),
    speaks: [speak(['我舍得花钱买好设备。'], 'Wǒ shěde huā qián mǎi hǎo shèbèi.', 'I am willing to spend money on good equipment.', '좋은 설비를 사는 데 돈을 아끼지 않아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('烧', 'to burn, to cook', '태우다'), N('烧烤', 'barbecue', '바비큐'), N('蛇', 'snake', '뱀'), N('舍不得', 'to be unwilling to part with', '아까워서 버리지 못하다'), N('舍得', 'to be willing to part with', '기꺼이 내놓다'), N('设备', 'equipment', '설비')] }] },

  /* 164 */ { week: 164, title: g('Design, establish, community, facilities, photography, set up', '디자인하다, 설립하다, 지역 사회, 시설, 촬영, 설치하다'), chapterTitle: '设计',
    words: [W('设计', 'shèjì', 'to design', '디자인하다', pos.verb), W('设立', 'shèlì', 'to set up', '설립하다', pos.verb), W('社区', 'shèqū', 'community', '지역 사회'), W('设施', 'shèshī', 'facilities', '시설'), W('摄影', 'shèyǐng', 'photography', '촬영', pos.verb), W('设置', 'shèzhì', 'to set up', '설치하다', pos.verb)],
    listen: [P('这座楼是谁设计的？', 'Zhè zuò lóu shì shéi shèjì de?', 'Who designed this building?', '이 건물은 누가 설계했어요?'), P('社区里有很多公共设施。', 'Shèqū lǐ yǒu hěn duō gōnggòng shèshī.', 'There are many public facilities in the community.', '지역에는 공공시설이 많아요.')],
    builds: [build('The company set up a new office.', '회사는 새 사무실을 설립했어요.', ['公司', '设立', '了', '一个', '新', '办公室', '。'], ['摄影', '社区'])],
    fill: fill(['这台相机适合', null, '。'], ['摄影'], ['设计', '设施']),
    bubble: P('请设置你的密码。', 'Qǐng shèzhì nǐ de mìmǎ.', 'Please set your password.', '비밀번호를 설정해 주세요.'),
    dialogue: [A('你的新房子怎么样？', 'Nǐ de xīn fángzi zěnmeyàng?', 'How is your new house?', '새 집은 어때요?'), B('很好。这个社区的设施很完善，房子也是设计师专门设计的。我还设置了一个摄影角。', 'Hěn hǎo. Zhège shèqū de shèshī hěn wánshàn, fángzi yě shì shèjìshī zhuānmén shèjì de. Wǒ hái shèzhì le yí ge shèyǐng jiǎo.', 'Very good. The facilities in this community are excellent, and the house was designed especially by a designer. I also set up a photography corner.', '아주 좋아요. 이 지역은 시설이 잘 갖춰져 있고, 집도 디자이너가 특별히 설계했어요. 사진 찍는 코너도 하나 만들었어요.')],
    q: g('What did B set up at home?', 'B는 집에 무엇을 설치했나요?'),
    speaks: [speak(['我们要设立一个新的社区中心。'], 'Wǒmen yào shèlì yí ge xīn de shèqū zhōngxīn.', 'We need to set up a new community center.', '우리는 새 지역 센터를 설립해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('设计', 'to design', '디자인하다'), N('设立', 'to set up', '설립하다'), N('社区', 'community', '지역 사회'), N('设施', 'facilities', '시설'), N('摄影', 'photography', '촬영'), N('设置', 'to set up', '설치하다')] }] },

  /* 165 */ { week: 165, title: g('Stretch, figure, depth, identity, deep, profound', '뻗다, 몸매, 깊이, 신분, 깊고 두터운, 깊은'), chapterTitle: '伸',
    words: [W('伸', 'shēn', 'to stretch', '뻗다', pos.verb), W('身材', 'shēncái', 'figure, build', '몸매'), W('深度', 'shēndù', 'depth', '깊이'), W('身份', 'shēnfèn', 'identity', '신분'), W('深厚', 'shēnhòu', 'deep', '깊고 두터운', pos.adj), W('深刻', 'shēnkè', 'profound', '깊은', pos.adj)],
    listen: [P('他伸出手和我握手。', 'Tā shēnchū shǒu hé wǒ wòshǒu.', 'He stretched out his hand to shake mine.', '그는 손을 뻗어 악수를 했어요.'), P('她的身材很好。', 'Tā de shēncái hěn hǎo.', 'Her figure is very good.', '그녀는 몸매가 아주 좋아요.')],
    builds: [build('The two friends have a deep friendship.', '두 친구는 우정이 깊어요.', ['两个', '朋友', '的', '友情', '很', '深厚', '。'], ['深刻', '身份'])],
    fill: fill(['请出示你的', null, '证件。'], ['身份'], ['身材', '深度']),
    bubble: P('这件事给我留下了深刻的印象。', 'Zhè jiàn shì gěi wǒ liúxià le shēnkè de yìnxiàng.', 'This left a deep impression on me.', '이 일은 나에게 깊은 인상을 남겼어요.'),
    dialogue: [A('你为什么这么喜欢这个城市？', 'Nǐ wèishénme zhème xǐhuan zhège chéngshì?', 'Why do you like this city so much?', '왜 이 도시를 이렇게 좋아해요?'), B('我在这里生活了很久，感情很深厚。我伸手去摸那棵老树，它给了我很深刻的感受。', 'Wǒ zài zhèlǐ shēnghuó le hěn jiǔ, gǎnqíng hěn shēnhòu. Wǒ shēnshǒu qù mō nà kē lǎo shù, tā gěi le wǒ hěn shēnkè de gǎnshòu.', 'I have lived here for a long time, so my feelings are very deep. I reached out to touch that old tree, and it gave me a very profound feeling.', '여기서 오래 살아서 정이 아주 깊어요. 저 오래된 나무에 손을 뻗어 만져 봤는데, 아주 깊은 느낌을 받았어요.')],
    q: g('What did B touch?', 'B는 무엇을 만졌나요?'),
    speaks: [speak(['我想深入了解这个问题的深度。'], 'Wǒ xiǎng shēnrù liǎojiě zhège wèntí de shēndù.', 'I want to understand the depth of this problem thoroughly.', '이 문제의 깊이를 깊이 이해하고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('伸', 'to stretch', '뻗다'), N('身材', 'figure, build', '몸매'), N('深度', 'depth', '깊이'), N('身份', 'identity', '신분'), N('深厚', 'deep', '깊고 두터운'), N('深刻', 'profound', '깊은')] }] },

  /* 166 */ { week: 166, title: g('Penetrate, far-reaching, myth, mysterious, rise, produce', '깊이 파고들다, 심원한, 신화, 신비로운, 오르다, 생산하다'), chapterTitle: '深入',
    words: [W('深入', 'shēnrù', 'to penetrate deeply', '깊이 파고들다', pos.verb), W('深远', 'shēnyuǎn', 'far-reaching', '심원한', pos.adj), W('神话', 'shénhuà', 'myth', '신화'), W('神秘', 'shénmì', 'mysterious', '신비로운', pos.adj), W('升', 'shēng', 'to rise', '오르다', pos.verb), W('生产', 'shēngchǎn', 'to produce', '생산하다', pos.verb)],
    listen: [P('我们要深入研究这个问题。', 'Wǒmen yào shēnrù yánjiū zhège wèntí.', 'We need to study this problem in depth.', '우리는 이 문제를 깊이 연구해야 해요.'), P('这个神话很有名。', 'Zhège shénhuà hěn yǒumíng.', 'This myth is very famous.', '이 신화는 아주 유명해요.')],
    builds: [build('This factory produces cars.', '이 공장은 자동차를 생산해요.', ['这家', '工厂', '生产', '汽车', '。'], ['神秘', '升'])],
    fill: fill(['这里的历史很', null, '。'], ['神秘'], ['深远', '升']),
    bubble: P('他的影响很深远。', 'Tā de yǐngxiǎng hěn shēnyuǎn.', 'His influence is far-reaching.', '그의 영향은 아주 깊고 오래가요.'),
    dialogue: [A('你为什么喜欢这本书？', 'Nǐ wèishénme xǐhuan zhè běn shū?', 'Why do you like this book?', '왜 이 책을 좋아해요?'), B('书里讲了很多神话，故事很神秘。作者深入描写了人们的生活，影响很深远。', 'Shū lǐ jiǎng le hěn duō shénhuà, gùshi hěn shénmì. Zuòzhě shēnrù miáoxiě le rénmen de shēnghuó, yǐngxiǎng hěn shēnyuǎn.', 'The book tells many myths, and the stories are very mysterious. The author describes people’s lives in depth, and the influence is far-reaching.', '책에는 많은 신화가 나오고 이야기가 아주 신비로워요. 작가가 사람들의 삶을 깊이 묘사해서 영향이 오래 가요.')],
    q: g('What does B say about the book’s author?', 'B는 작가에 대해 무엇이라고 하나요?'),
    speaks: [speak(['这家工厂的生产效率很高。'], 'Zhè jiā gōngchǎng de shēngchǎn xiàolǜ hěn gāo.', 'This factory has very high production efficiency.', '이 공장은 생산 효율이 아주 높아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('深入', 'to penetrate deeply', '깊이 파고들다'), N('深远', 'far-reaching', '심원한'), N('神话', 'myth', '신화'), N('神秘', 'mysterious', '신비로운'), N('升', 'to rise', '오르다'), N('生产', 'to produce', '생산하다')] }] },

  /* 167 */ { week: 167, title: g('Survive, vivid, upgrade, heat up, biology, zodiac', '생존하다, 생동감 있는, 업그레이드하다, 데워지다, 생물학, 띠'), chapterTitle: '生存',
    words: [W('生存', 'shēngcún', 'to survive', '생존하다', pos.verb), W('生动', 'shēngdòng', 'vivid', '생동감 있는', pos.adj), W('升级', 'shēngjí', 'to upgrade', '업그레이드하다', pos.verb), W('升温', 'shēngwēn', 'to heat up', '데워지다', pos.verb), W('生物', 'shēngwù', 'organism, biology', '생물, 생물학'), W('生肖', 'shēngxiào', 'Chinese zodiac sign', '띠')],
    listen: [P('动物在森林里生存。', 'Dòngwù zài sēnlín lǐ shēngcún.', 'Animals survive in the forest.', '동물은 숲에서 살아남아요.'), P('这个故事讲得很生动。', 'Zhège gùshi jiǎng de hěn shēngdòng.', 'This story is told very vividly.', '이 이야기는 아주 생생하게 전해져요.')],
    builds: [build('My zodiac sign is the dragon.', '내 띠는 용이에요.', ['我的', '生肖', '是', '龙', '。'], ['生物', '升级'])],
    fill: fill(['我在上课时学了', null, '的知识。'], ['生物'], ['生肖', '升温']),
    bubble: P('气候正在升温。', 'Qìhòu zhèngzài shēngwēn.', 'The climate is warming up.', '기후가 점점 더워지고 있어요.'),
    dialogue: [A('你的手机换了吗？', 'Nǐ de shǒujī huàn le ma?', 'Did you change your phone?', '휴대폰 바꿨어요?'), B('我把它升级了。生存在现代社会，不更新就跟不上，我的生肖都说我要更新。', 'Wǒ bǎ tā shēngjí le. Shēngcún zài xiàndài shèhuì, bù gēngxīn jiù gēn bu shàng, wǒ de shēngxiào dōu shuō wǒ yào gēngxīn.', 'I upgraded it. To survive in modern society, if you don’t update, you can’t keep up. Even my zodiac-sign friends say I need to update.', '업그레이드했어요. 현대 사회에서 살아남으려면 업데이트하지 않으면 따라갈 수 없어요. 띠 얘기를 하는 친구들도 제가 바꿔야 한다고 했어요.')],
    q: g('What did B do to the phone?', 'B는 휴대폰을 어떻게 했나요?'),
    speaks: [speak(['这些生物生动地展示了生存的能力。'], 'Zhèxiē shēngwù shēngdòng de zhǎnshì le shēngcún de nénglì.', 'These creatures vividly show their ability to survive.', '이 생물들은 살아남는 능력을 생동감 있게 보여 줘요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('生存', 'to survive', '생존하다'), N('生动', 'vivid', '생동감 있는'), N('升级', 'to upgrade', '업그레이드하다'), N('升温', 'to heat up', '데워지다'), N('生物', 'organism, biology', '생물, 생물학'), N('生肖', 'Chinese zodiac sign', '띠')] }] },

  /* 168 */ { week: 168, title: g('Grow, save, province, provincial capital, win, victory', '자라다, 아끼다, 성, 성도, 이기다, 승리'), chapterTitle: '生长',
    words: [W('生长', 'shēngzhǎng', 'to grow', '자라다', pos.verb), W('省', 'shěng', 'to save', '아끼다', pos.verb), W('省份', 'shěngfèn', 'province', '성'), W('省会', 'shěnghuì', 'provincial capital', '성도'), W('胜', 'shèng', 'to win', '이기다', pos.verb), W('胜利', 'shènglì', 'victory', '승리', pos.verb)],
    listen: [P('植物在阳光下生长。', 'Zhíwù zài yángguāng xià shēngzhǎng.', 'Plants grow under the sunlight.', '식물은 햇빛 아래에서 자라요.'), P('我们要省钱。', 'Wǒmen yào shěng qián.', 'We need to save money.', '우리는 돈을 아껴야 해요.')],
    builds: [build('Our team won the game.', '우리 팀이 경기에서 이겼어요.', ['我们', '队', '胜', '了', '比赛', '。'], ['省会', '胜利'])],
    fill: fill(['这个', null, '的首府是一座大城市。'], ['省会'], ['省份', '胜利']),
    bubble: P('我们取得了胜利。', 'Wǒmen qǔdé le shènglì.', 'We achieved victory.', '우리는 승리를 거두었어요.'),
    dialogue: [A('你这次去了哪个省份？', 'Nǐ zhè cì qù le nǎge shěngfèn?', 'Which province did you go to this time?', '이번에는 어느 성에 가셨어요?'), B('我去了省会，那里的树生长得很快。我们省了很多时间，最后胜利完成了任务。', 'Wǒ qù le shěnghuì, nàlǐ de shù shēngzhǎng de hěn kuài. Wǒmen shěng le hěn duō shíjiān, zuìhòu shènglì wánchéng le rènwu.', 'I went to the provincial capital, where the trees grow very fast. We saved a lot of time, and in the end we succeeded in completing the task.', '성도에 갔는데 거기 나무가 아주 빨리 자라더라고요. 시간을 많이 아꼈고, 결국 임무를 성공적으로 끝냈어요.')],
    q: g('What did B save?', 'B는 무엇을 아꼈나요?'),
    speaks: [speak(['我们要省下时间，争取胜利。'], 'Wǒmen yào shěngxià shíjiān, zhēngqǔ shènglì.', 'We need to save time and strive for victory.', '시간을 아껴서 승리를 쟁취해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('生长', 'to grow', '자라다'), N('省', 'to save', '아끼다'), N('省份', 'province', '성'), N('省会', 'provincial capital', '성도'), N('胜', 'to win', '이기다'), N('胜利', 'victory', '승리')] }] },

  /* 169 */ { week: 169, title: g('Poem, wet, break up, insomnia, poet, mistake', '시, 축축한, 실연하다, 불면증, 시인, 실수'), chapterTitle: '诗',
    words: [W('诗', 'shī', 'poem', '시'), W('湿', 'shī', 'wet', '축축한', pos.adj), W('失恋', 'shīliàn', 'to go through a breakup', '실연하다', pos.verb), W('失眠', 'shīmián', 'to suffer from insomnia', '불면증을 앓다', pos.verb), W('诗人', 'shīrén', 'poet', '시인'), W('失误', 'shīwù', 'mistake', '실수')],
    listen: [P('我喜欢读诗。', 'Wǒ xǐhuan dú shī.', 'I like reading poems.', '저는 시 읽는 걸 좋아해요.'), P('我昨晚失眠了。', 'Wǒ zuówǎn shīmián le.', 'I had insomnia last night.', '어젯밤에 잠을 못 잤어요.')],
    builds: [build('This towel is still wet.', '이 수건은 아직 축축해요.', ['这条', '毛巾', '还', '湿', '着', '。'], ['诗人', '失误'])],
    fill: fill(['他是一位著名的', null, '。'], ['诗人'], ['诗', '失误']),
    bubble: P('这次是我的失误。', 'Zhè cì shì wǒ de shīwù.', 'This time was my mistake.', '이번 건 제 실수예요.'),
    dialogue: [A('你的脸色很差，怎么了？', 'Nǐ de liǎnsè hěn chà, zěnme le?', 'You look pale. What happened?', '안색이 안 좋은데 무슨 일 있어요?'), B('我失恋后失眠了，还在雨里淋湿了，又在工作中出了失误，心情很糟。', 'Wǒ shīliàn hòu shīmián le, hái zài yǔ lǐ línshī le, yòu zài gōngzuò zhōng chū le shīwù, xīnqíng hěn zāo.', 'After a breakup I could not sleep, I got soaked in the rain, and I also made a mistake at work. I am in a very bad mood.', '실연한 뒤로 잠을 못 자고, 빗속에서 흠뻑 젖고, 일에서도 실수를 해서 기분이 아주 안 좋아요.')],
    q: g('What mistake did B make?', 'B는 어떤 실수를 했나요?'),
    speaks: [speak(['我读了一首很美的诗。'], 'Wǒ dú le yì shǒu hěn měi de shī.', 'I read a very beautiful poem.', '아주 아름다운 시를 한 편 읽었어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('诗', 'poem', '시'), N('湿', 'wet', '축축한'), N('失恋', 'to go through a breakup', '실연하다'), N('失眠', 'to suffer from insomnia', '불면증을 앓다'), N('诗人', 'poet', '시인'), N('失误', 'mistake', '실수')] }] },

  /* 170 */ { week: 170, title: g('Unemployed, time difference, often, era, put into practice, moment', '실직하다, 시차, 자주, 시대, 실천하다, 순간'), chapterTitle: '失业',
    words: [W('失业', 'shīyè', 'to lose one’s job', '실직하다', pos.verb), W('时差', 'shíchā', 'time difference', '시차'), W('时常', 'shícháng', 'often', '자주', pos.adv), W('时代', 'shídài', 'era', '시대'), W('实践', 'shíjiàn', 'to put into practice', '실천하다', pos.verb), W('时刻', 'shíkè', 'moment', '순간')],
    listen: [P('他最近失业了。', 'Tā zuìjìn shīyè le.', 'He recently lost his job.', '그는 최근에 실직했어요.'), P('我有时差，睡不着。', 'Wǒ yǒu shíchā, shuì bu zháo.', 'I have jet lag and cannot fall asleep.', '시차 때문에 잠이 안 와요.')],
    builds: [build('We often meet on weekends.', '우리는 주말에 자주 만나요.', ['我们', '周末', '时常', '见面', '。'], ['时刻', '时代'])],
    fill: fill(['这是一个新的', null, '。'], ['时代'], ['时差', '时刻']),
    bubble: P('我要时刻记住这个目标。', 'Wǒ yào shíkè jìzhù zhège mùbiāo.', 'I must keep this goal in mind at all times.', '이 목표를 항상 기억해야 해요.'),
    dialogue: [A('你在国外有什么感受？', 'Nǐ zài guówài yǒu shénme gǎnshòu?', 'What did you feel abroad?', '해외에서 어떤 느낌이었어요?'), B('时差很难适应。我时常想，在这个时代，失业的人应该实践自己的兴趣，每一刻都要珍惜。', 'Shíchā hěn nán shìyìng. Wǒ shícháng xiǎng, zài zhège shídài, shīyè de rén yīnggāi shíjiàn zìjǐ de xìngqù, měi yí kè dōu yào zhēnxī.', 'Jet lag is hard to adjust to. I often think that in this era, people who lose their jobs should put their interests into practice and cherish every moment.', '시차에 적응하기 힘들어요. 이 시대에 실직한 사람은 자기 관심사를 실천하면서 매 순간을 소중히 해야 한다고 자주 생각해요.')],
    q: g('What does B often think?', 'B는 자주 무엇을 생각하나요?'),
    speaks: [speak(['我时刻准备着实践我的计划。'], 'Wǒ shíkè zhǔnbèi zhe shíjiàn wǒ de jìhuà.', 'I am always ready to put my plan into practice.', '저는 언제나 계획을 실천할 준비가 되어 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('失业', 'to lose one’s job', '실직하다'), N('时差', 'time difference', '시차'), N('时常', 'often', '자주'), N('时代', 'era', '시대'), N('实践', 'to put into practice', '실천하다'), N('时刻', 'moment', '순간')] }] },
];
