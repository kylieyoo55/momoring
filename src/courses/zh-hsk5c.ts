// HSK 5 exam prep, part C: lessons 21–30 (HSK 3.0 Level 5, words 2121–2180 in list order).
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

export const HSK5C: Lesson[] = [
  /* 21 */ { week: 21, title: g('Toward, noisy and car accident', '향하여, 시끄럽다, 교통사고'), chapterTitle: '朝',
    words: [W('朝', 'cháo', 'toward', '~을 향해', pos.prep), W('吵', 'chǎo', 'noisy; to quarrel', '시끄럽다', pos.adj), W('炒', 'chǎo', 'to stir-fry', '볶다', pos.verb), W('车祸', 'chēhuò', 'traffic accident', '교통사고'), W('车库', 'chēkù', 'garage', '차고'), W('车辆', 'chēliàng', 'vehicle', '차량')],
    listen: [P('他朝我走来。', 'Tā cháo wǒ zǒu lái.', 'He walks toward me.', '그가 저를 향해 걸어와요.'), P('车库里有很多车辆。', 'Chēkù lǐ yǒu hěn duō chēliàng.', 'There are many vehicles in the garage.', '차고에 차량이 많아요.')],
    builds: [build('There are vehicles in the garage.', '차고에 차량이 있어요.', ['车库', '里', '有', '车辆', '。'], ['车祸', '炒'])],
    fill: fill(['昨天', null, '的原因是路滑。'], ['车祸'], ['炒', '吵']),
    bubble: P('他朝我走来。', 'Tā cháo wǒ zǒu lái.', 'He walks toward me.', '그가 저를 향해 걸어와요.'),
    dialogue: [A('你昨天为什么晚到？', 'Nǐ zuótiān wèishénme wǎn dào?', 'Why were you late yesterday?', '어제 왜 늦었어요?'), B('路上出了车祸，很多车辆都停住了。别吵，我先去车库看看车。', 'Lùshang chū le chēhuò, hěn duō chēliàng dōu tíngzhù le. Bié chǎo, wǒ xiān qù chēkù kànkan chē.', 'There was a traffic accident on the road, and many vehicles stopped. Don\'t be noisy; I will go check the car in the garage first.', '길에서 교통사고가 나서 차들이 멈췄어요. 시끄럽게 하지 마세요. 먼저 차고에 가서 차를 볼게요.')],
    q: g('Why was B late?', 'B는 왜 늦었나요?'),
    speaks: [speak(['他朝我走来。'], 'Tā cháo wǒ zǒu lái.', 'He walks toward me.', '그가 저를 향해 걸어와요.')],
    notes: [{ h: g('Road and vehicles', '도로와 차량'), items: [N('车祸', 'traffic accident', '교통사고'), N('朝', 'toward', '~을 향해')] }] },

  /* 22 */ { week: 22, title: g('Carriage, owner and thorough', '객차, 차주, 철저하다'), chapterTitle: '车厢',
    words: [W('车厢', 'chēxiāng', 'train car', '객차'), W('车主', 'chēzhǔ', 'vehicle owner', '차주'), W('彻底', 'chèdǐ', 'thorough', '철저하다', pos.adj), W('沉', 'chén', 'heavy; to sink', '무겁다', pos.adj), W('沉默', 'chénmò', 'to be silent', '침묵하다', pos.verb), W('称', 'chēng', 'to weigh', '무게를 재다', pos.verb)],
    listen: [P('这节车厢是空的。', 'Zhè jiē chēxiāng shì kòng de.', 'This train car is empty.', '이 객차는 비어 있어요.'), P('他沉默了很久。', 'Tā chénmò le hěn jiǔ.', 'He was silent for a long time.', '그는 한참 동안 말이 없었어요.')],
    builds: [build('We cleaned the room thoroughly.', '우리는 방을 철저하게 청소했어요.', ['我们', '彻底', '打扫', '了', '房间', '。'], ['沉', '称'])],
    fill: fill(['请', null, '一下这个包裹的重量。'], ['称'], ['沉', '车主']),
    bubble: P('这节车厢是空的。', 'Zhè jiē chēxiāng shì kòng de.', 'This train car is empty.', '이 객차는 비어 있어요.'),
    dialogue: [A('这辆车是谁的？', 'Zhè liàng chē shì shéi de?', 'Whose car is this?', '이 차 누구 거예요?'), B('是我朋友的，车主很沉默。我们彻底检查了车厢，车很干净。', 'Shì wǒ péngyou de, chēzhǔ hěn chénmò. Wǒmen chèdǐ jiǎnchá le chēxiāng, chē hěn gānjìng.', 'It is my friend\'s. The owner is very quiet. We checked the carriage thoroughly, and the car is very clean.', '친구 차예요. 차주는 말이 적어요. 객실을 철저히 점검했더니 차가 아주 깨끗해요.')],
    q: g('How did they check the carriage?', '객차는 어떻게 점검했나요?'),
    speaks: [speak(['这节车厢是空的。'], 'Zhè jiē chēxiāng shì kòng de.', 'This train car is empty.', '이 객차는 비어 있어요.')],
    notes: [{ h: g('Heavy and thorough', '무거움과 철저함'), items: [N('称', 'to weigh', '무게를 재다'), N('彻底', 'thorough', '철저하다')] }] },

  /* 23 */ { week: 23, title: g('Call it, praise and cost', '~라고 부르다, 칭찬하다, 비용'), chapterTitle: '称',
    words: [W('称', 'chēng', 'to call; to name', '부르다', pos.verb), W('称为', 'chēngwéi', 'to be called', '~라고 불리다', pos.verb), W('称赞', 'chēngzàn', 'to praise', '칭찬하다', pos.verb), W('成本', 'chéngběn', 'cost', '원가', pos.noun), W('承担', 'chéngdān', 'to take on', '맡다, 부담하다', pos.verb), W('程度', 'chéngdù', 'degree; level', '정도')],
    listen: [P('老师称赞了他。', 'Lǎoshī chēngzàn le tā.', 'The teacher praised him.', '선생님이 그를 칭찬했어요.'), P('这个地方被称为小城。', 'Zhège dìfang chēngwéi xiǎochéng.', 'This place is called a small town.', '이곳은 작은 도시라고 불려요.')],
    builds: [build('The cost is very high.', '원가가 아주 높아요.', ['成本', '很', '高', '。'], ['承担', '程度'])],
    fill: fill(['这件事由我来', null, '。'], ['承担'], ['称赞', '程度']),
    bubble: P('老师称赞了他。', 'Lǎoshī chēngzàn le tā.', 'The teacher praised him.', '선생님이 그를 칭찬했어요.'),
    dialogue: [A('你觉得这个方案怎么样？', 'Nǐ juéde zhège fāng\'àn zěnmeyàng?', 'What do you think of this plan?', '이 방안은 어떤 것 같아요?'), B('很好，我称赞你的想法。不过成本有点高，我愿意承担一部分。', 'Hěn hǎo, wǒ chēngzàn nǐ de xiǎngfǎ. Búguò chéngběn yǒudiǎn gāo, wǒ yuànyì chéngdān yí bùfen.', 'It is very good, and I praise your idea. But the cost is a bit high, so I am willing to take on part of it.', '좋아요. 당신 생각을 칭찬하고 싶어요. 다만 원가가 조금 높아서 일부는 제가 부담할게요.')],
    q: g('What is B willing to take on?', 'B는 무엇을 부담하겠다고 했나요?'),
    speaks: [speak(['老师称赞了他。'], 'Lǎoshī chēngzàn le tā.', 'The teacher praised him.', '선생님이 그를 칭찬했어요.')],
    notes: [{ h: g('Praise and cost', '칭찬과 비용'), items: [N('称赞', 'to praise', '칭찬하다'), N('成本 / 承担', 'cost / take on', '원가 / 부담하다')] }] },

  /* 24 */ { week: 24, title: g('Ingredient, result and achievement', '성분, 결과, 성과'), chapterTitle: '成分',
    words: [W('成分', 'chéngfèn', 'ingredient', '성분'), W('成果', 'chéngguǒ', 'result', '성과'), W('成就', 'chéngjiù', 'achievement', '업적'), W('成立', 'chénglì', 'to establish', '설립하다', pos.verb), W('成年', 'chéngnián', 'to come of age', '성년이 되다', pos.verb), W('城区', 'chéngqū', 'urban district', '도심 지역')],
    listen: [P('这个产品的成分很简单。', 'Zhège chǎnpǐn de chéngfèn hěn jiǎndān.', 'The ingredients of this product are simple.', '이 제품의 성분은 간단해요.'), P('公司成立于二十年前。', 'Gōngsī chénglì yú èrshí nián qián.', 'The company was founded twenty years ago.', '회사는 20년 전에 설립되었어요.')],
    builds: [build('This is a good result of our work.', '이것은 우리 작업의 좋은 성과예요.', ['这是', '我们工作的', '很好的', '成果', '。'], ['成就', '城区'])],
    fill: fill(['他的', null, '让大家都很佩服。'], ['成就'], ['成分', '城区']),
    bubble: P('公司成立于二十年前。', 'Gōngsī chénglì yú èrshí nián qián.', 'The company was founded twenty years ago.', '회사는 20년 전에 설립되었어요.'),
    dialogue: [A('你们的研究有什么成果？', 'Nǐmen de yánjiū yǒu shénme chéngguǒ?', 'What results has your research had?', '연구 성과가 있어요?'), B('有了很好的成果。我们在城区成立了一个小组，大家都很努力。', 'Yǒu le hěn hǎo de chéngguǒ. Wǒmen zài chéngqū chénglì le yí ge xiǎozǔ, dàjiā dōu hěn nǔlì.', 'We have had very good results. We set up a small team in the urban district, and everyone works hard.', '아주 좋은 성과가 있었어요. 도심 지역에 작은 팀을 만들었고, 모두 열심히 해요.')],
    q: g('Where did B set up the team?', 'B는 팀을 어디에 만들었나요?'),
    speaks: [speak(['这个产品的成分很简单。'], 'Zhège chǎnpǐn de chéngfèn hěn jiǎndān.', 'The ingredients of this product are simple.', '이 제품의 성분은 간단해요.')],
    notes: [{ h: g('Results and founding', '성과와 설립'), items: [N('成果 / 成就', 'result / achievement', '성과 / 업적'), N('成立 / 成年', 'establish / come of age', '설립하다 / 성년이 되다')] }] },

  /* 25 */ { week: 25, title: g('Adult, admit and procedure', '성인, 인정하다, 절차'), chapterTitle: '成人',
    words: [W('成人', 'chéngrén', 'adult', '성인'), W('承认', 'chéngrèn', 'to admit', '인정하다', pos.verb), W('承受', 'chéngshòu', 'to endure', '견디다', pos.verb), W('成熟', 'chéngshú', 'mature', '성숙하다', pos.adj), W('乘务员', 'chéngwùyuán', 'flight attendant', '승무원'), W('程序', 'chéngxù', 'procedure', '절차')],
    listen: [P('他已经是成人了。', 'Tā yǐjīng shì chéngrén le.', 'He is already an adult.', '그는 이미 성인이에요.'), P('乘务员请大家坐好。', 'Chéngwùyuán qǐng dàjiā zuò hǎo.', 'The attendant asks everyone to sit down.', '승무원이 모두 자리에 앉아 달라고 해요.')],
    builds: [build('I admit that this procedure has a problem.', '이 절차에 문제가 있다는 것을 인정해요.', ['我', '承认', '这个程序', '有问题', '。'], ['承受', '成熟'])],
    fill: fill(['办理', null, '很麻烦。'], ['程序'], ['承认', '乘务员']),
    bubble: P('乘务员请大家坐好。', 'Chéngwùyuán qǐng dàjiā zuò hǎo.', 'The attendant asks everyone to sit down.', '승무원이 모두 자리에 앉아 달라고 해요.'),
    dialogue: [A('你同意他的看法吗？', 'Nǐ tóngyì tā de kànfǎ ma?', 'Do you agree with his view?', '그의 의견에 동의해요?'), B('我承认他说得对。成人也要学会承受压力，他很成熟。', 'Wǒ chéngrèn tā shuō de duì. Chéngrén yě yào xuéhuì chéngshòu yālì, tā hěn chéngshú.', 'I admit he is right. Adults also need to learn to bear pressure, and he is very mature.', '그 말이 맞다고 인정해요. 어른도 스트레스를 견디는 법을 배워야 하고, 그는 아주 성숙해요.')],
    q: g('What does B admit?', 'B는 무엇을 인정했나요?'),
    speaks: [speak(['乘务员请大家坐好。'], 'Chéngwùyuán qǐng dàjiā zuò hǎo.', 'The attendant asks everyone to sit down.', '승무원이 모두 자리에 앉아 달라고 해요.')],
    notes: [{ h: g('Adult and admit', '성인과 인정'), items: [N('承认', 'to admit', '인정하다'), N('程序', 'procedure', '절차')] }] },

  /* 26 */ { week: 26, title: g('Member, grow up and orange', '구성원, 성장하다, 오렌지'), chapterTitle: '成员',
    words: [W('成员', 'chéngyuán', 'member', '구성원'), W('成长', 'chéngzhǎng', 'to grow up', '성장하다', pos.verb), W('橙子', 'chéngzi', 'orange', '오렌지'), W('池', 'chí', 'pond', '연못'), W('持续', 'chíxù', 'to continue', '지속하다', pos.verb), W('尺子', 'chǐzi', 'ruler', '자')],
    listen: [P('他是这个团队的成员。', 'Tā shì zhège tuánduì de chéngyuán.', 'He is a member of this team.', '그는 이 팀의 구성원이에요.'), P('这个橙子很甜。', 'Zhège chéngzi hěn tián.', 'This orange is sweet.', '이 오렌지는 달아요.')],
    builds: [build('Please measure it with the ruler.', '자로 한번 재 주세요.', ['请', '用', '尺子', '量', '一下', '。'], ['池', '持续'])],
    fill: fill(['雨', null, '了三天。'], ['持续'], ['池', '成长']),
    bubble: P('这个橙子很甜。', 'Zhège chéngzi hěn tián.', 'This orange is sweet.', '이 오렌지는 달아요.'),
    dialogue: [A('公园的池子旁边有什么？', 'Gōngyuán de chí biānr yǒu shénme?', 'What is by the pond in the park?', '공원 연못 옆에는 뭐가 있어요?'), B('池边有很多橙子树。孩子们在那里玩，成员们每周都来看他们成长。', 'Chí biān yǒu hěn duō chéngzi shù. Háizimen zài nàlǐ wán, chéngyuánmen měi zhōu dōu lái kàn tāmen chéngzhǎng.', 'There are many orange trees by the pond. Children play there, and members come every week to watch them grow.', '연못가에는 오렌지나무가 많아요. 아이들이 거기서 놀고, 구성원들은 매주 와서 아이들이 자라는 걸 봐요.')],
    q: g('Where do the children play?', '아이들은 어디에서 노나요?'),
    speaks: [speak(['这个橙子很甜。'], 'Zhège chéngzi hěn tián.', 'This orange is sweet.', '이 오렌지는 달아요.')],
    notes: [{ h: g('Growth and continuity', '성장과 지속'), items: [N('成长', 'to grow up', '성장하다'), N('持续', 'to continue', '지속하다')] }] },

  /* 27 */ { week: 27, title: g('Wing, charge and enough', '날개, 충전하다, 충분하다'), chapterTitle: '翅膀',
    words: [W('翅膀', 'chìbǎng', 'wing', '날개'), W('冲', 'chōng', 'to rush; to rinse', '돌진하다, 헹구다', pos.verb), W('充电', 'chōngdiàn', 'to charge', '충전하다', pos.verb), W('充分', 'chōngfèn', 'sufficient', '충분하다', pos.adj), W('充满', 'chōngmǎn', 'to be full of', '가득 차다', pos.verb), W('充值', 'chōngzhí', 'to top up', '충전하다(금액)', pos.verb)],
    listen: [P('小鸟的翅膀很漂亮。', 'Xiǎoniǎo de chìbǎng hěn piàoliang.', 'The bird\'s wings are beautiful.', '새의 날개가 아주 예뻐요.'), P('手机没电了，请充电。', 'Shǒujī méi diàn le, qǐng chōngdiàn.', 'The phone is out of battery, please charge it.', '휴대폰 배터리가 없어요, 충전해 주세요.')],
    builds: [build('Please charge it first, then use it.', '먼저 충전하고 나서 쓰세요.', ['请', '先', '充电', '再', '用', '。'], ['充满', '充值'])],
    fill: fill(['房间里', null, '了阳光。'], ['充满'], ['充值', '充分']),
    bubble: P('手机没电了，请充电。', 'Shǒujī méi diàn le, qǐng chōngdiàn.', 'The phone is out of battery, please charge it.', '휴대폰 배터리가 없어요, 충전해 주세요.'),
    dialogue: [A('你的手机怎么了？', 'Nǐ de shǒujī zěnme le?', 'What happened to your phone?', '휴대폰이 왜요?'), B('没电了，我正在充电。我已经充分休息过了，房间里充满了阳光。', 'Méi diàn le, wǒ zhèngzài chōngdiàn. Wǒ yǐjīng chōngfèn xiūxi guo le, fángjiān lǐ chōngmǎn le yángguāng.', 'The battery is dead, so I am charging it now. I have rested enough already, and the room is full of sunlight.', '배터리가 없어서 지금 충전 중이에요. 충분히 쉬었고, 방은 햇빛으로 가득해요.')],
    q: g('What is B doing?', 'B는 무엇을 하고 있나요?'),
    speaks: [speak(['手机没电了，请充电。'], 'Shǒujī méi diàn le, qǐng chōngdiàn.', 'The phone is out of battery, please charge it.', '휴대폰 배터리가 없어요, 충전해 주세요.')],
    notes: [{ h: g('Charge and full', '충전과 가득함'), items: [N('充电 / 充值', 'charge battery / top up', '배터리 충전 / 금액 충전'), N('充满', 'to be full of', '가득 차다')] }] },

  /* 28 */ { week: 28, title: g('Sufficient, repeat and pet', '충분하다, 반복하다, 반려동물'), chapterTitle: '充足',
    words: [W('充足', 'chōngzú', 'adequate', '충분하다', pos.adj), W('重复', 'chóngfù', 'to repeat', '반복하다', pos.verb), W('虫子', 'chóngzi', 'insect', '벌레'), W('宠物', 'chǒngwù', 'pet', '반려동물'), W('抽', 'chōu', 'to take out (time)', '(시간을) 내다', pos.verb), W('丑', 'chǒu', 'ugly', '못생기다', pos.adj)],
    listen: [P('这里的阳光很充足。', 'Zhèlǐ de yángguāng hěn chōngzú.', 'There is plenty of sunlight here.', '이곳은 햇빛이 충분해요.'), P('我家有一只宠物。', 'Wǒ jiā yǒu yì zhī chǒngwù.', 'We have a pet at home.', '우리 집에는 반려동물이 있어요.')],
    builds: [build('Please don\'t repeat this mistake.', '이 실수를 반복하지 마세요.', ['请不要', '重复', '这个错误', '。'], ['虫子', '丑'])],
    fill: fill(['地上有一只', null, '。'], ['虫子'], ['宠物', '抽']),
    bubble: P('我家有一只宠物。', 'Wǒ jiā yǒu yì zhī chǒngwù.', 'We have a pet at home.', '우리 집에는 반려동물이 있어요.'),
    dialogue: [A('你周末做什么？', 'Nǐ zhōumò zuò shénme?', 'What do you do on weekends?', '주말에는 뭐 해요?'), B('我在家照顾宠物，还抽时间重复练习中文，因为我的发音还不够充足。', 'Wǒ zài jiā zhàogù chǒngwù, hái chōu shíjiān chóngfù liànxí Zhōngwén, yīnwèi wǒ de fāyīn hái bú gòu chōngzú.', 'I take care of my pet at home, and I also take time to repeat my Chinese practice, because my pronunciation is still not sufficient.', '집에서 반려동물을 돌보고, 중국어 연습도 반복하려고 시간을 냅니다. 발음이 아직 충분하지 않아서요.')],
    q: g('What does B take care of?', 'B는 무엇을 돌보나요?'),
    speaks: [speak(['请不要', '重复这个错误。'], 'Qǐng búyào chóngfù zhège cuòwù.', 'Please don\'t repeat this mistake.', '이 실수를 반복하지 마세요.')],
    notes: [{ h: g('Pets and repetition', '반려동물과 반복'), items: [N('宠物', 'pet', '반려동물'), N('重复', 'to repeat', '반복하다')] }] },

  /* 29 */ { week: 29, title: g('Smelly, beginning and publish', '냄새나다, 처음, 출판하다'), chapterTitle: '臭',
    words: [W('臭', 'chòu', 'smelly', '냄새나다', pos.adj), W('初', 'chū', 'beginning', '처음', pos.noun), W('出版', 'chūbǎn', 'to publish', '출판하다', pos.verb), W('初级', 'chūjí', 'elementary', '초급의', pos.adj), W('初期', 'chūqī', 'early stage', '초기', pos.noun), W('出色', 'chūsè', 'outstanding', '뛰어나다', pos.adj)],
    listen: [P('垃圾很臭。', 'Lājī hěn chòu.', 'The garbage smells bad.', '쓰레기 냄새가 고약해요.'), P('她的表现很出色。', 'Tā de biǎoxiàn hěn chūsè.', 'Her performance is outstanding.', '그녀의 활약이 뛰어나요.')],
    builds: [build('She published a book this year.', '그녀는 올해 책을 출판했어요.', ['她的', '书', '今年', '出版', '了', '。'], ['初级', '初期'])],
    fill: fill(['这本书是', null, '的中文课本。'], ['初级'], ['出色', '臭']),
    bubble: P('她的表现很出色。', 'Tā de biǎoxiàn hěn chūsè.', 'Her performance is outstanding.', '그녀의 활약이 뛰어나요.'),
    dialogue: [A('你的新书什么时候出版？', 'Nǐ de xīn shū shénme shíhou chūbǎn?', 'When will your new book be published?', '새 책은 언제 나와요?'), B('初期计划是今年夏天出版。这是给初级读者的，内容很出色。', 'Chūqī jìhuà shì jīnnián xiàtiān chūbǎn. Zhè shì gěi chūjí dúzhě de, nèiróng hěn chūsè.', 'The early plan is to publish it this summer. It is for elementary readers, and the content is outstanding.', '초기 계획은 올여름 출간이에요. 초급 독자용이고 내용도 아주 훌륭해요.')],
    q: g('When will the book come out?', '책은 언제 나오나요?'),
    speaks: [speak(['垃圾', '很臭。'], 'Lājī hěn chòu.', 'The garbage smells bad.', '쓰레기 냄새가 고약해요.')],
    notes: [{ h: g('Start and publish', '시작과 출판'), items: [N('初级 / 初期', 'elementary / early stage', '초급 / 초기'), N('出版', 'to publish', '출판하다')] }] },

  /* 30 */ { week: 30, title: g('Sell, attend and New Year\'s Eve', '팔다, 참석하다, 섣달그믐'), chapterTitle: '出售',
    words: [W('出售', 'chūshòu', 'to sell', '팔다', pos.verb), W('出席', 'chūxí', 'to attend', '참석하다', pos.verb), W('出自', 'chūzì', 'to come from', '~에서 나오다', pos.verb), W('除夕', 'chúxī', 'New Year\'s Eve', '섣달그믐'), W('处', 'chǔ', 'to deal with', '처리하다', pos.verb), W('处理', 'chǔlǐ', 'to handle', '처리하다', pos.verb)],
    listen: [P('这家店不出售酒。', 'Zhè jiā diàn bù chūshòu jiǔ.', 'This shop does not sell alcohol.', '이 가게는 술을 팔지 않아요.'), P('除夕那天，全家人一起吃饭。', 'Chúxī nà tiān, quánjiārén yìqǐ chīfàn.', 'On New Year\'s Eve, the whole family eats together.', '섣달그믐날에는 온 가족이 함께 밥을 먹어요.')],
    builds: [build('I can handle this matter well.', '저는 이 일을 잘 처리할 수 있어요.', ['这件事', '我', '会', '处理', '好', '。'], ['出席', '除夕'])],
    fill: fill(['请', null, '这份报告。'], ['处理'], ['出售', '出席']),
    bubble: P('除夕那天，全家人一起吃饭。', 'Chúxī nà tiān, quánjiārén yìqǐ chīfàn.', 'On New Year\'s Eve, the whole family eats together.', '섣달그믐날에는 온 가족이 함께 밥을 먹어요.'),
    dialogue: [A('明天的会议你去吗？', 'Míngtiān de huìyì nǐ qù ma?', 'Are you going to tomorrow\'s meeting?', '내일 회의 가세요?'), B('我要出席。除夕前我必须处理完手上的工作，然后回家过年。', 'Wǒ yào chūxí. Chúxī qián wǒ bìxū chǔlǐ wán shǒu shang de gōngzuò, ránhòu huí jiā guònián.', 'I will attend. Before New Year\'s Eve I must finish the work in my hands, and then go home for the New Year.', '참석할 거예요. 섣달그믐 전에 맡은 일을 끝내고, 그다음 집에 가서 설을 보낼 거예요.')],
    q: g('What must B finish before New Year\'s Eve?', 'B는 섣달그믐 전에 무엇을 끝내야 하나요?'),
    speaks: [speak(['这家店不出售酒。'], 'Zhè jiā diàn bù chūshòu jiǔ.', 'This shop does not sell alcohol.', '이 가게는 술을 팔지 않아요.')],
    notes: [{ h: g('Sell, attend, handle', '판매, 참석, 처리'), items: [N('出售 / 出席', 'sell / attend', '팔다 / 참석하다'), N('处理', 'to handle', '처리하다')] }] },
];
