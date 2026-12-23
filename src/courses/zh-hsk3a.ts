// HSK 3 exam prep, part A: lessons 1–25 (words 1–150 of the 300 new HSK 3 words, HSK 2.0 list).
// Same lesson shape as zh-hsk2.ts. Sentences and translations are course-written and need native review.
import type { Build, Fill, G, Phrase, Speak, Word } from '../content';
import type { Lesson } from './zh-basics';

const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), pron: g('pronoun', '대명사'), adj: g('adjective', '형용사'),
  num: g('number', '수사'), part: g('particle', '조사'), mw: g('measure word', '양사'), q: g('question word', '의문사'),
  phrase: g('phrase', '표현'), adv: g('adverb', '부사'), prep: g('preposition', '전치사'), conj: g('conjunction', '접속사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

export const HSK3A: Lesson[] = [
  /* 1 · 啊 阿姨 矮 爱好 安静 把 */
  {
    week: 1,
    title: g('Hobbies and people', '취미와 사람'),
    chapterTitle: '爱好',
    words: [
      W('啊', 'a', 'modal particle (approval)', '아 (감탄·확인)', pos.part), W('阿姨', 'ā yí', 'aunt; auntie', '이모, 아주머니', pos.noun),
      W('矮', 'ǎi', 'short (height)', '키가 작다', pos.adj), W('爱好', 'ài hào', 'hobby', '취미', pos.noun),
      W('安静', 'ānjìng', 'quiet; calm', '조용하다', pos.adj), W('把', 'bǎ', 'object marker (put …)', '~을 (목적어 앞에)', pos.prep),
    ],
    listen: [
      P('啊，原来是你！', 'A, yuánlái shì nǐ!', 'Oh, it’s you!', '아, 당신이었군요!'),
      P('我的爱好是画画。', 'Wǒ de àihào shì huàhuà.', 'My hobby is drawing.', '제 취미는 그림 그리기예요.'),
      P('图书馆很安静。', 'Túshūguǎn hěn ānjìng.', 'The library is very quiet.', '도서관은 아주 조용해요.'),
      P('请把门关上。', 'Qǐng bǎ mén guān shang.', 'Please close the door.', '문 좀 닫아 주세요.'),
    ],
    builds: [
      build('My aunt is quite short.', '이모는 키가 작은 편이에요.', ['我', '阿姨', '比较', '矮', '。'], ['爱好', '安静']),
      build('Please put the bag on the desk.', '가방을 책상 위에 놓아 주세요.', ['请', '把', '包', '放', '在', '桌子', '上', '。'], ['矮', '安静']),
    ],
    fill: fill(['我的', null, '是跑步，房间很', null, '。'], ['爱好', '安静'], ['阿姨', '把']),
    bubble: P('我的爱好是画画。', 'Wǒ de àihào shì huàhuà.', 'My hobby is drawing.', '제 취미는 그림 그리기예요.'),
    dialogue: [
      A('你有什么爱好？', 'Nǐ yǒu shénme àihào?', 'What are your hobbies?', '취미가 뭐예요?'),
      B('我喜欢画画，也喜欢安静的地方。', 'Wǒ xǐhuan huàhuà, yě xǐhuan ānjìng de dìfang.', 'I like drawing, and I also like quiet places.', '그림 그리기를 좋아하고, 조용한 곳도 좋아해요.'),
      A('啊，那你可以去我阿姨的店。', 'A, nà nǐ kěyǐ qù wǒ āyí de diàn.', 'Oh, then you can go to my aunt’s shop.', '아, 그럼 저희 이모 가게에 가 보세요.'),
      B('好，谢谢你！', 'Hǎo, xièxie nǐ!', 'OK, thank you!', '좋아요, 고마워요!'),
    ],
    q: g('What is B’s hobby?', 'B의 취미는 무엇인가요?'),
    speaks: [
      speak(['我的爱好是', '画画。'], 'Wǒ de àihào shì huàhuà.', 'My hobby is drawing.', '제 취미는 그림 그리기예요.'),
      speak(['图书馆很', '安静。'], 'Túshūguǎn hěn ānjìng.', 'The library is very quiet.', '도서관은 아주 조용해요.'),
    ],
    notes: [{
      h: g('Hobbies and placing objects', '취미와 把 구문'),
      items: [
        N('爱好 + 是 + activity', 'My hobby is …', '제 취미는 …이에요'),
        N('把 + object + verb', 'put/handle the object: 把门关上', '~을 ~하다: 把门关上'),
        N('啊', 'a softer, friendly interjection', '말끝을 부드럽게 하는 감탄사'),
      ],
    }],
  },

  /* 2 · 搬 班 办法 办公室 半 帮忙 */
  {
    week: 2,
    title: g('Work and help', '일과 도움'),
    chapterTitle: '办公室',
    words: [
      W('搬', 'bān', 'move (house, objects)', '옮기다, 이사하다', pos.verb), W('班', 'bān', 'class; shift; team', '반, 근무', pos.noun),
      W('办法', 'bàn fǎ', 'method; way', '방법', pos.noun), W('办公室', 'bàngōngshì', 'office', '사무실', pos.noun),
      W('半', 'bàn', 'half', '반, 절반', pos.num), W('帮忙', 'bāng máng', 'help (out)', '돕다', pos.verb),
    ],
    listen: [
      P('我们明天搬家。', 'Wǒmen míngtiān bānjiā.', 'We are moving house tomorrow.', '우리는 내일 이사해요.'),
      P('我在办公室工作。', 'Wǒ zài bàngōngshì gōngzuò.', 'I work in the office.', '저는 사무실에서 일해요.'),
      P('现在是三点半。', 'Xiànzài shì sān diǎn bàn.', 'It is half past three.', '지금은 3시 반이에요.'),
      P('你能帮忙吗？', 'Nǐ néng bāngmáng ma?', 'Can you help?', '도와주실래요?'),
    ],
    builds: [
      build('Can you help me move the boxes?', '상자 옮기는 것 좀 도와줄래요?', ['你', '能', '帮忙', '搬', '箱子', '吗', '？'], ['办法', '班']),
      build('The office is on the second floor.', '사무실은 2층에 있어요.', ['办公室', '在', '二', '楼', '。'], ['班', '半']),
    ],
    fill: fill(['我想一个', null, '，我们下午', null, '点开会。'], ['办法', '半'], ['班', '帮忙']),
    bubble: P('我们明天搬家。', 'Wǒmen míngtiān bānjiā.', 'We are moving house tomorrow.', '우리는 내일 이사해요.'),
    dialogue: [
      A('你明天有空吗？我要搬家。', 'Nǐ míngtiān yǒu kòng ma? Wǒ yào bānjiā.', 'Are you free tomorrow? I am moving house.', '내일 시간 있어요? 이사해야 하거든요.'),
      B('有，我去帮忙。几点？', 'Yǒu, wǒ qù bāngmáng. Jǐ diǎn?', 'Yes, I’ll come help. What time?', '네, 도우러 갈게요. 몇 시예요?'),
      A('下午两点半，在我的办公室楼下。', 'Xiàwǔ liǎng diǎn bàn, zài wǒ de bàngōngshì lóuxià.', 'At 2:30 in the afternoon, downstairs from my office.', '오후 2시 반, 제 사무실 아래층에서요.'),
      B('好的，我们班的同学也可以来。', 'Hǎo de, wǒmen bān de tóngxué yě kěyǐ lái.', 'OK, my classmates can come too.', '좋아요, 우리 반 친구들도 올 수 있어요.'),
    ],
    q: g('What time is the moving help?', '이사 도우러 가는 시간은 언제인가요?'),
    speaks: [
      speak(['你能', '帮忙吗？'], 'Nǐ néng bāngmáng ma?', 'Can you help?', '도와주실래요?'),
      speak(['现在是', '三点半。'], 'Xiànzài shì sān diǎn bàn.', 'It is half past three now.', '지금은 3시 반이에요.'),
    ],
    notes: [{
      h: g('Help and time', '도움과 시간'),
      items: [
        N('能 + 帮忙 / 吗？', 'Can you help?', '도와줄 수 있어요?'),
        N('点 + 半', 'half past: 三点半', '~시 반: 三点半'),
        N('办公室 / 班 / 办法', 'office / class / method', '사무실 / 반 / 방법'),
      ],
    }],
  },

  /* 3 · 包 饱 北方 被 鼻子 比较 */
  {
    week: 3,
    title: g('Food and the body', '음식과 몸'),
    chapterTitle: '鼻子',
    words: [
      W('包', 'bāo', 'bag; to wrap; dumpling', '가방, 싸다', pos.noun), W('饱', 'bǎo', 'full (after eating)', '배부르다', pos.adj),
      W('北方', 'běifāng', 'north', '북쪽, 북방', pos.noun), W('被', 'bèi', 'by (passive marker)', '~에 의해', pos.prep),
      W('鼻子', 'bízi', 'nose', '코', pos.noun), W('比较', 'bǐjiào', 'fairly; relatively', '비교적', pos.adv),
    ],
    listen: [
      P('我包了很多饺子。', 'Wǒ bāo le hěn duō jiǎozi.', 'I wrapped a lot of dumplings.', '저는 만두를 많이 빚었어요.'),
      P('我吃饱了。', 'Wǒ chī bǎo le.', 'I am full.', '배불리 먹었어요.'),
      P('北方很冷。', 'Běifāng hěn lěng.', 'The north is very cold.', '북쪽은 아주 추워요.'),
      P('我的鼻子很痒。', 'Wǒ de bízi hěn yǎng.', 'My nose itches.', '코가 간지러워요.'),
    ],
    builds: [
      build('This bag is relatively heavy.', '이 가방은 비교적 무거워요.', ['这个', '包', '比较', '重', '。'], ['饱', '被']),
      build('The cake was eaten by the child.', '케이크는 아이가 먹었어요.', ['蛋糕', '被', '孩子', '吃', '了', '。'], ['北方', '鼻子']),
    ],
    fill: fill(['我吃', null, '了，现在不想吃', null, '。'], ['饱', '东西'], ['北方', '被']),
    bubble: P('我吃饱了。', 'Wǒ chī bǎo le.', 'I am full.', '배불리 먹었어요.'),
    dialogue: [
      A('你饱了吗？还要吃吗？', 'Nǐ bǎo le ma? Hái yào chī ma?', 'Are you full? Do you want more?', '배부르세요? 더 드실래요?'),
      B('我吃饱了，这些饺子是你包的吗？', 'Wǒ chī bǎo le, zhèxiē jiǎozi shì nǐ bāo de ma?', 'I am full. Did you wrap these dumplings?', '배불러요, 이 만두 직접 빚으셨어요?'),
      A('是的，北方人比较会包饺子。', 'Shì de, běifāng rén bǐjiào huì bāo jiǎozi.', 'Yes, people from the north are quite good at making dumplings.', '네, 북쪽 사람들은 만두를 잘 빚는 편이에요.'),
      B('真好吃，我的鼻子都闻到香味了！', 'Zhēn hǎochī, wǒ de bízi dōu wéndào xiāngwèi le!', 'So delicious, my nose can already smell the fragrance!', '정말 맛있어요, 코로 향이 느껴져요!'),
    ],
    q: g('Who made the dumplings?', '만두는 누가 빚었나요?'),
    speaks: [
      speak(['我吃饱了。'], 'Wǒ chī bǎo le.', 'I am full.', '배불리 먹었어요.'),
      speak(['北方很冷。'], 'Běifāng hěn lěng.', 'The north is very cold.', '북쪽은 아주 추워요.'),
    ],
    notes: [{
      h: g('Passive and comparison', '피동문과 비교 표현'),
      items: [
        N('被 + 人 + verb', 'passive: 蛋糕被孩子吃了', '~에 의해 ~당하다: 蛋糕被孩子吃了'),
        N('比较 + adj', 'fairly / relatively: 比较重', '비교적 ~하다: 比较重'),
        N('verb + 饱 / 好', 'result of an action: 吃饱', '결과 표현: 吃饱'),
      ],
    }],
  },

  /* 4 · 比赛 笔记本 必须 变化 别人 冰箱 */
  {
    week: 4,
    title: g('Competitions and changes', '경기와 변화'),
    chapterTitle: '比赛',
    words: [
      W('比赛', 'bǐsài', 'competition; match', '경기, 시합', pos.noun), W('笔记本', 'bǐjìběn', 'notebook', '노트', pos.noun),
      W('必须', 'bìxū', 'must; have to', '반드시 ~해야 한다', pos.adv), W('变化', 'biànhuà', 'change', '변화', pos.noun),
      W('别人', 'biéren', 'others; other people', '다른 사람', pos.pron), W('冰箱', 'bīngxiāng', 'refrigerator', '냉장고', pos.noun),
    ],
    listen: [
      P('明天有一场比赛。', 'Míngtiān yǒu yì chǎng bǐsài.', 'There is a match tomorrow.', '내일 경기가 있어요.'),
      P('笔记本在桌子上。', 'Bǐjìběn zài zhuōzi shang.', 'The notebook is on the table.', '노트는 탁자 위에 있어요.'),
      P('你必须早点睡。', 'Nǐ bìxū zǎo diǎn shuì.', 'You must go to bed early.', '일찍 자야 해요.'),
      P('冰箱里没有牛奶了。', 'Bīngxiāng lǐ méiyǒu niúnǎi le.', 'There is no milk left in the fridge.', '냉장고에 우유가 없어요.'),
    ],
    builds: [
      build('We must not disturb others.', '우리는 다른 사람을 방해하면 안 돼요.', ['我们', '必须', '不', '打扰', '别人', '。'], ['比赛', '冰箱']),
      build('The notebook changed a lot.', '노트가 많이 변했어요.', ['笔记本', '变化', '很大', '。'], ['比赛', '别人']),
    ],
    fill: fill(['明天的', null, '很重要，我们', null, '早点睡。'], ['比赛', '必须'], ['冰箱', '别人']),
    bubble: P('明天有一场比赛。', 'Míngtiān yǒu yì chǎng bǐsài.', 'There is a match tomorrow.', '내일 경기가 있어요.'),
    dialogue: [
      A('明天的比赛你准备好了吗？', 'Míngtiān de bǐsài nǐ zhǔnbèi hǎo le ma?', 'Are you ready for tomorrow’s match?', '내일 경기 준비 됐어요?'),
      B('还没有，我必须买一个新笔记本。', 'Hái méiyǒu, wǒ bìxū mǎi yí ge xīn bǐjìběn.', 'Not yet, I must buy a new notebook.', '아직이요, 새 노트를 사야 해요.'),
      A('冰箱里有饮料，你先喝一点。', 'Bīngxiāng lǐ yǒu yǐnliào, nǐ xiān hē yìdiǎn.', 'There are drinks in the fridge, have some first.', '냉장고에 음료가 있으니 먼저 좀 마셔요.'),
      B('谢谢，别人都说我的变化很大。', 'Xièxie, biéren dōu shuō wǒ de biànhuà hěn dà.', 'Thanks, everyone says I have changed a lot.', '고마워요, 다들 제가 많이 변했다고 해요.'),
    ],
    q: g('What must B buy?', 'B는 무엇을 사야 하나요?'),
    speaks: [
      speak(['明天有一场', '比赛。'], 'Míngtiān yǒu yì chǎng bǐsài.', 'There is a match tomorrow.', '내일 경기가 있어요.'),
      speak(['你必须', '早点睡。'], 'Nǐ bìxū zǎo diǎn shuì.', 'You must go to bed early.', '일찍 자야 해요.'),
    ],
    notes: [{
      h: g('Must and change', '필요와 변화'),
      items: [
        N('必须 + verb', 'must / have to', '반드시 ~해야 한다'),
        N('别人', 'other people', '다른 사람'),
        N('变化 + 很大', 'changed a lot', '많이 변했다'),
      ],
    }],
  },

  /* 5 · 不但…而且… 菜单 参加 草 层 差 */
  {
    week: 5,
    title: g('Menus and events', '메뉴와 행사'),
    chapterTitle: '菜单',
    words: [
      W('不但…而且…', 'bú dàn… ér qiě…', 'not only … but also …', '~뿐만 아니라 ~도', pos.conj), W('菜单', 'càidān', 'menu', '메뉴판', pos.noun),
      W('参加', 'cānjiā', 'take part in; join', '참가하다', pos.verb), W('草', 'cǎo', 'grass', '풀, 잔디', pos.noun),
      W('层', 'céng', 'layer; floor', '층', pos.mw), W('差', 'chà', 'poor; lacking; differ', '모자라다, 나쁘다', pos.adj),
    ],
    listen: [
      P('这家店不但好吃，而且便宜。', 'Zhè jiā diàn búdàn hǎochī, érqiě piányi.', 'This shop is not only tasty but also cheap.', '이 가게는 맛있을 뿐만 아니라 싸요.'),
      P('请给我看一下菜单。', 'Qǐng gěi wǒ kàn yíxià càidān.', 'Please show me the menu.', '메뉴판 좀 보여 주세요.'),
      P('我参加了比赛。', 'Wǒ cānjiā le bǐsài.', 'I took part in the competition.', '저는 경기에 참가했어요.'),
      P('我住在三层。', 'Wǒ zhù zài sān céng.', 'I live on the third floor.', '저는 3층에 살아요.'),
    ],
    builds: [
      build('He is not only smart but also kind.', '그는 똑똑할 뿐만 아니라 친절해요.', ['他', '不但', '聪明', '而且', '友好', '。'], ['草', '差']),
      build('Please take part in the activity.', '활동에 참가해 주세요.', ['请', '参加', '这个', '活动', '。'], ['层', '草']),
    ],
    fill: fill(['请给我', null, '，我想', null, '这个活动。'], ['菜单', '参加'], ['草', '层']),
    bubble: P('这家店不但好吃，而且便宜。', 'Zhè jiā diàn búdàn hǎochī, érqiě piányi.', 'This shop is not only tasty but also cheap.', '이 가게는 맛있을 뿐만 아니라 싸요.'),
    dialogue: [
      A('这家餐厅怎么样？', 'Zhè jiā cāntīng zěnmeyàng?', 'How is this restaurant?', '이 식당 어때요?'),
      B('不但菜好吃，而且服务很好。', 'Búdàn cài hǎochī, érqiě fúwù hěn hǎo.', 'Not only is the food good, but the service is also great.', '음식만 맛있는 게 아니라 서비스도 좋아요.'),
      A('那请给我菜单，我想参加他们的周末活动。', 'Nà qǐng gěi wǒ càidān, wǒ xiǎng cānjiā tāmen de zhōumò huódòng.', 'Then please give me the menu, I want to join their weekend event.', '그럼 메뉴판 좀 주세요, 주말 행사에 참가하고 싶어요.'),
      B('好的，这里在二层，草地那边。', 'Hǎo de, zhèlǐ zài èr céng, cǎodì nàbiān.', 'OK, it is on the second floor, over by the grass area.', '네, 여기는 2층이고, 잔디밭 쪽이에요.'),
    ],
    q: g('Where is the event?', '행사는 어디에서 하나요?'),
    speaks: [
      speak(['这家店不但好吃，', '而且便宜。'], 'Zhè jiā diàn búdàn hǎochī, érqiě piányi.', 'This shop is not only tasty but also cheap.', '이 가게는 맛있을 뿐만 아니라 싸요.'),
      speak(['我参加了', '比赛。'], 'Wǒ cānjiā le bǐsài.', 'I took part in the competition.', '저는 경기에 참가했어요.'),
    ],
    notes: [{
      h: g('Not only … but also', '~뿐만 아니라 ~도'),
      items: [
        N('不但…而且…', 'not only … but also …', '~뿐만 아니라 ~도'),
        N('参加 + event', 'take part in an event', '행사에 참가하다'),
        N('差', 'poor / lacking (差 vs 好)', '나쁘다 / 모자라다'),
      ],
    }],
  },

  /* 6 · 超市 衬衫 城市 成绩 迟到 除了 */
  {
    week: 6,
    title: g('Town and school results', '도시와 성적'),
    chapterTitle: '城市',
    words: [
      W('超市', 'chāoshì', 'supermarket', '마트', pos.noun), W('衬衫', 'chènshān', 'shirt', '셔츠', pos.noun),
      W('城市', 'chéngshì', 'city', '도시', pos.noun), W('成绩', 'chéngjì', 'grade; result', '성적', pos.noun),
      W('迟到', 'chídào', 'be late', '지각하다', pos.verb), W('除了', 'chú le', 'besides; except', '~외에', pos.prep),
    ],
    listen: [
      P('超市在哪儿？', 'Chāoshì zài nǎr?', 'Where is the supermarket?', '마트는 어디예요?'),
      P('这件衬衫很好看。', 'Zhè jiàn chènshān hěn hǎokàn.', 'This shirt looks nice.', '이 셔츠 예뻐요.'),
      P('我的成绩很好。', 'Wǒ de chéngjì hěn hǎo.', 'My grades are good.', '제 성적은 좋아요.'),
      P('除了你，大家都来了。', 'Chú le nǐ, dàjiā dōu lái le.', 'Everyone came except you.', '당신을 빼고 모두 왔어요.'),
    ],
    builds: [
      build('Except for today, I am never late.', '오늘을 제외하고는 저는 지각한 적이 없어요.', ['除了', '今天', '，', '我', '从不', '迟到', '。'], ['超市', '城市']),
      build('This city has a big supermarket.', '이 도시에는 큰 마트가 있어요.', ['这个', '城市', '有', '一个', '大', '超市', '。'], ['衬衫', '成绩']),
    ],
    fill: fill(['我', null, '买了一件', null, '。'], ['去了', '衬衫'], ['迟到', '城市']),
    bubble: P('除了你，大家都来了。', 'Chú le nǐ, dàjiā dōu lái le.', 'Everyone came except you.', '당신을 빼고 모두 왔어요.'),
    dialogue: [
      A('你的成绩怎么样？', 'Nǐ de chéngjì zěnmeyàng?', 'How are your grades?', '성적 어때요?'),
      B('除了数学，其他都还可以。', 'Chú le shùxué, qítā dōu hái kěyǐ.', 'Apart from maths, everything else is OK.', '수학을 빼고는 다 괜찮아요.'),
      A('你今天又迟到了吗？', 'Nǐ jīntiān yòu chídào le ma?', 'Were you late again today?', '오늘도 또 지각했어요?'),
      B('没有，我去超市买了一件衬衫。', 'Méiyǒu, wǒ qù chāoshì mǎi le yí jiàn chènshān.', 'No, I went to the supermarket and bought a shirt.', '아니요, 마트에 가서 셔츠를 한 벌 샀어요.'),
    ],
    q: g('Why was B not late today?', 'B는 오늘 왜 지각하지 않았나요?'),
    speaks: [
      speak(['除了你，', '大家都来了。'], 'Chú le nǐ, dàjiā dōu lái le.', 'Everyone came except you.', '당신을 빼고 모두 왔어요.'),
      speak(['我的', '成绩很好。'], 'Wǒ de chéngjì hěn hǎo.', 'My grades are good.', '제 성적은 좋아요.'),
    ],
    notes: [{
      h: g('Except and results', '제외 표현과 성적'),
      items: [
        N('除了…，都…', 'except …, all …', '~을 빼고 모두 ~'),
        N('迟到 / 早到', 'late / early arrival', '지각하다 / 일찍 도착하다'),
        N('超市 / 城市', 'supermarket / city', '마트 / 도시'),
      ],
    }],
  },

  /* 7 · 船 春 词典 聪明 打扫 打算 */
  {
    week: 7,
    title: g('Seasons and study', '계절과 공부'),
    chapterTitle: '春天',
    words: [
      W('船', 'chuán', 'boat; ship', '배', pos.noun), W('春', 'chūn', 'spring', '봄', pos.noun),
      W('词典', 'cídiǎn', 'dictionary', '사전', pos.noun), W('聪明', 'cōngming', 'clever; smart', '똑똑하다', pos.adj),
      W('打扫', 'dǎsǎo', 'clean; sweep', '청소하다', pos.verb), W('打算', 'dǎsuàn', 'plan; intend', '~할 계획이다', pos.verb),
    ],
    listen: [
      P('春天很暖和。', 'Chūntiān hěn nuǎnhuo.', 'Spring is very warm.', '봄은 아주 따뜻해요.'),
      P('这本词典很好。', 'Zhè běn cídiǎn hěn hǎo.', 'This dictionary is very good.', '이 사전은 아주 좋아요.'),
      P('他很聪明。', 'Tā hěn cōngming.', 'He is very clever.', '그는 아주 똑똑해요.'),
      P('我打算打扫房间。', 'Wǒ dǎsuàn dǎsǎo fángjiān.', 'I plan to clean the room.', '방 청소를 하려고 해요.'),
    ],
    builds: [
      build('What do you plan to do this spring?', '올봄에 무엇을 할 계획이에요?', ['这个', '春天', '你', '打算', '做', '什么', '？'], ['船', '词典']),
      build('The boat on the river is very big.', '강 위의 배는 아주 커요.', ['河上', '的', '船', '很大', '。'], ['春', '聪明']),
    ],
    fill: fill(['他很', null, '，他的', null, '很多。'], ['聪明', '词典'], ['春', '船']),
    bubble: P('我打算打扫房间。', 'Wǒ dǎsuàn dǎsǎo fángjiān.', 'I plan to clean the room.', '방 청소를 하려고 해요.'),
    dialogue: [
      A('春天你打算做什么？', 'Chūntiān nǐ dǎsuàn zuò shénme?', 'What do you plan to do in spring?', '봄에 뭐 할 계획이에요?'),
      B('我打算打扫房间，然后去河边坐船。', 'Wǒ dǎsuàn dǎsǎo fángjiān, ránhòu qù hébiān zuò chuán.', 'I plan to clean my room, then go to the riverside and ride a boat.', '방 청소를 하고, 강가에 가서 배를 탈 생각이에요.'),
      A('你很聪明，词典都不用吗？', 'Nǐ hěn cōngming, cídiǎn dōu bú yòng ma?', 'You are clever, don’t you use a dictionary at all?', '똑똑하시네요, 사전은 전혀 안 써요?'),
      B('用，我的词典在书架上。', 'Yòng, wǒ de cídiǎn zài shūjià shang.', 'I do, my dictionary is on the bookshelf.', '써요, 제 사전은 책장에 있어요.'),
    ],
    q: g('What will B do by the river?', 'B는 강가에서 무엇을 할 건가요?'),
    speaks: [
      speak(['春天很', '暖和。'], 'Chūntiān hěn nuǎnhuo.', 'Spring is very warm.', '봄은 아주 따뜻해요.'),
      speak(['我打算', '打扫房间。'], 'Wǒ dǎsuàn dǎsǎo fángjiān.', 'I plan to clean the room.', '방 청소를 하려고 해요.'),
    ],
    notes: [{
      h: g('Plans', '계획 말하기'),
      items: [
        N('打算 + verb', 'plan to do: 打算去', '~할 계획이다: 打算去'),
        N('春 / 夏 / 秋 / 冬', 'the four seasons', '봄 / 여름 / 가을 / 겨울'),
        N('然后', 'and then', '그리고 나서'),
      ],
    }],
  },

  /* 8 · 带 担心 蛋糕 当然 地 灯 */
  {
    week: 8,
    title: g('Bringing and worrying', '가져가기와 걱정'),
    chapterTitle: '蛋糕',
    words: [
      W('带', 'dài', 'bring; take; carry', '가지고 가다', pos.verb), W('担心', 'dān xīn', 'worry', '걱정하다', pos.verb),
      W('蛋糕', 'dàngāo', 'cake', '케이크', pos.noun), W('当然', 'dāngrán', 'of course', '당연히', pos.adv),
      W('地', 'de', 'adverbial particle (-ly)', '~하게 (부사 표지)', pos.part), W('灯', 'dēng', 'lamp; light', '등, 전등', pos.noun),
    ],
    listen: [
      P('请带伞。', 'Qǐng dài sǎn.', 'Please bring an umbrella.', '우산 가져가세요.'),
      P('妈妈很担心我。', 'Māma hěn dānxīn wǒ.', 'Mum worries about me a lot.', '엄마는 저를 많이 걱정해요.'),
      P('这个蛋糕很好吃。', 'Zhège dàngāo hěn hǎochī.', 'This cake is delicious.', '이 케이크는 맛있어요.'),
      P('当然可以！', 'Dāngrán kěyǐ!', 'Of course you can!', '당연히 돼요!'),
    ],
    builds: [
      build('Of course I will bring the cake.', '당연히 케이크를 가져갈게요.', ['我', '当然', '带', '蛋糕', '。'], ['担心', '灯']),
      build('Please turn on the lamp slowly.', '천천히 등을 켜 주세요.', ['请', '慢慢地', '打开', '灯', '。'], ['带', '蛋糕']),
    ],
    fill: fill(['你别', null, '，我', null, '带伞。'], ['担心', '会'], ['蛋糕', '灯']),
    bubble: P('请带伞。', 'Qǐng dài sǎn.', 'Please bring an umbrella.', '우산 가져가세요.'),
    dialogue: [
      A('明天去你家可以吗？我带蛋糕去。', 'Míngtiān qù nǐ jiā kěyǐ ma? Wǒ dài dàngāo qù.', 'Can I come to your house tomorrow? I’ll bring a cake.', '내일 집에 가도 돼요? 케이크 가져갈게요.'),
      B('当然可以！天气不好，你要带伞。', 'Dāngrán kěyǐ! Tiānqì bù hǎo, nǐ yào dài sǎn.', 'Of course! The weather is bad, you should bring an umbrella.', '당연히 되죠! 날씨가 안 좋으니 우산 가져오세요.'),
      A('好，你别担心，我会小心地走。', 'Hǎo, nǐ bié dānxīn, wǒ huì xiǎoxīn de zǒu.', 'OK, don’t worry, I will walk carefully.', '좋아요, 걱정 마세요, 조심해서 갈게요.'),
      B('好，灯我会先打开。', 'Hǎo, dēng wǒ huì xiān dǎkāi.', 'OK, I will turn the lights on first.', '좋아요, 등은 제가 먼저 켜 둘게요.'),
    ],
    q: g('What will A bring?', 'A는 무엇을 가져갈 건가요?'),
    speaks: [
      speak(['请带', '伞。'], 'Qǐng dài sǎn.', 'Please bring an umbrella.', '우산 가져가세요.'),
      speak(['当然', '可以！'], 'Dāngrán kěyǐ!', 'Of course you can!', '당연히 돼요!'),
    ],
    notes: [{
      h: g('Adverb -ly and worry', '-하게 표현과 걱정'),
      items: [
        N('adj + 地 + verb', 'manner: 小心地走', '~하게 ~하다: 小心地走'),
        N('别担心', 'do not worry', '걱정하지 마세요'),
        N('带 + thing', 'bring a thing: 带伞', '~을 가져가다: 带伞'),
      ],
    }],
  },

  /* 9 · 地方 地铁 地图 电梯 电子邮件 东 */
  {
    week: 9,
    title: g('Getting around the city', '도시 이동'),
    chapterTitle: '地铁',
    words: [
      W('地方', 'dìfang', 'place; area', '곳, 장소', pos.noun), W('地铁', 'dìtiě', 'subway', '지하철', pos.noun),
      W('地图', 'dìtú', 'map', '지도', pos.noun), W('电梯', 'diàntī', 'elevator', '엘리베이터', pos.noun),
      W('电子邮件', 'diànzǐ yóujiàn', 'email', '이메일', pos.noun), W('东', 'dōng', 'east', '동쪽', pos.noun),
    ],
    listen: [
      P('这个地方很美。', 'Zhège dìfang hěn měi.', 'This place is very beautiful.', '이곳은 아주 아름다워요.'),
      P('我们坐地铁去。', 'Wǒmen zuò dìtiě qù.', 'Let’s take the subway.', '우리 지하철 타고 가요.'),
      P('请看一下地图。', 'Qǐng kàn yíxià dìtú.', 'Please look at the map.', '지도 좀 봐 주세요.'),
      P('我给你发电子邮件。', 'Wǒ gěi nǐ fā diànzǐ yóujiàn.', 'I will send you an email.', '이메일 보내 드릴게요.'),
    ],
    builds: [
      build('Take the elevator to the fifth floor.', '엘리베이터를 타고 5층으로 가세요.', ['坐', '电梯', '到', '五', '楼', '。'], ['地铁', '东']),
      build('The station is to the east of the park.', '역은 공원 동쪽에 있어요.', ['车站', '在', '公园', '的', '东边', '。'], ['地图', '电子邮件']),
    ],
    fill: fill(['请看', null, '，我们坐', null, '去。'], ['地图', '地铁'], ['电梯', '东']),
    bubble: P('我们坐地铁去。', 'Wǒmen zuò dìtiě qù.', 'Let’s take the subway.', '우리 지하철 타고 가요.'),
    dialogue: [
      A('去那个地方怎么走？', 'Qù nàge dìfang zěnme zǒu?', 'How do I get to that place?', '그곳에 어떻게 가요?'),
      B('你可以坐地铁，地图上很清楚。', 'Nǐ kěyǐ zuò dìtiě, dìtú shang hěn qīngchu.', 'You can take the subway, it is clear on the map.', '지하철을 타면 돼요, 지도에 잘 나와 있어요.'),
      A('地铁站在哪儿？', 'Dìtiě zhàn zài nǎr?', 'Where is the subway station?', '지하철역은 어디예요?'),
      B('在电梯的东边，我给你发电子邮件。', 'Zài diàntī de dōngbian, wǒ gěi nǐ fā diànzǐ yóujiàn.', 'It is to the east of the elevator. I will email you.', '엘리베이터 동쪽에 있어요. 이메일로 보내 드릴게요.'),
    ],
    q: g('How does B say to get there?', 'B는 그곳에 어떻게 가라고 했나요?'),
    speaks: [
      speak(['我们坐', '地铁去。'], 'Wǒmen zuò dìtiě qù.', 'Let’s take the subway.', '우리 지하철 타고 가요.'),
      speak(['请看一下', '地图。'], 'Qǐng kàn yíxià dìtú.', 'Please look at the map.', '지도 좀 봐 주세요.'),
    ],
    notes: [{
      h: g('Getting around', '이동 표현'),
      items: [
        N('坐 + 交通工具', 'take a vehicle: 坐地铁', '~을 타다: 坐地铁'),
        N('方位 + 边', 'direction side: 东边', '방향 쪽: 东边'),
        N('地方 vs 地图 vs 地铁', 'place / map / subway', '장소 / 지도 / 지하철'),
      ],
    }],
  },

  /* 10 · 冬 动物 短 段 锻炼 多么 */
  {
    week: 10,
    title: g('Winter and exercise', '겨울과 운동'),
    chapterTitle: '锻炼',
    words: [
      W('冬', 'dōng', 'winter', '겨울', pos.noun), W('动物', 'dòngwù', 'animal', '동물', pos.noun),
      W('短', 'duǎn', 'short (length)', '짧다', pos.adj), W('段', 'duàn', 'section; period', '구간, 시기', pos.mw),
      W('锻炼', 'duànliàn', 'exercise; train', '운동하다, 단련하다', pos.verb), W('多么', 'duōme', 'how; so (exclamation)', '얼마나', pos.adv),
    ],
    listen: [
      P('冬天很冷。', 'Dōngtiān hěn lěng.', 'Winter is very cold.', '겨울은 아주 추워요.'),
      P('动物园里有熊猫。', 'Dòngwùyuán lǐ yǒu xióngmāo.', 'There are pandas in the zoo.', '동물원에 판다가 있어요.'),
      P('我每天锻炼一段时间。', 'Wǒ měitiān duànliàn yí duàn shíjiān.', 'I exercise for a while every day.', '저는 매일 잠깐 운동해요.'),
      P('这里的风景多么美啊！', 'Zhèlǐ de fēngjǐng duōme měi a!', 'How beautiful the scenery here is!', '여기 풍경은 얼마나 아름다운지!'),
    ],
    builds: [
      build('My hair is quite short this winter.', '이번 겨울 제 머리는 꽤 짧아요.', ['我', '的', '头发', '这个', '冬天', '很短', '。'], ['段', '锻炼']),
      build('How tall that tree is!', '저 나무는 얼마나 큰지!', ['那棵', '树', '多么', '高', '啊', '！'], ['动物', '冬']),
    ],
    fill: fill(['我', null, '去跑步，', null, '身体。'], ['每天', '锻炼'], ['冬', '动物']),
    bubble: P('我每天锻炼一段时间。', 'Wǒ měitiān duànliàn yí duàn shíjiān.', 'I exercise for a while every day.', '저는 매일 잠깐 운동해요.'),
    dialogue: [
      A('冬天你还锻炼吗？', 'Dōngtiān nǐ hái duànliàn ma?', 'Do you still exercise in winter?', '겨울에도 운동해요?'),
      B('锻炼，我每天跑一段路。', 'Duànliàn, wǒ měitiān pǎo yí duàn lù.', 'Yes, I run a stretch of road every day.', '네, 매일 길을 조금 뛰어요.'),
      A('多么努力啊！动物园也很好玩。', 'Duōme nǔlì a! Dòngwùyuán yě hěn hǎowán.', 'So hardworking! The zoo is fun too.', '정말 열심히 하시네요! 동물원도 재밌어요.'),
      B('是，但是冬天的路很短。', 'Shì, dànshì dōngtiān de lù hěn duǎn.', 'Yes, but in winter the days are short.', '네, 하지만 겨울에는 낮이 짧아요.'),
    ],
    q: g('How does B exercise?', 'B는 어떻게 운동하나요?'),
    speaks: [
      speak(['冬天很', '冷。'], 'Dōngtiān hěn lěng.', 'Winter is very cold.', '겨울은 아주 추워요.'),
      speak(['我每天', '锻炼一段时间。'], 'Wǒ měitiān duànliàn yí duàn shíjiān.', 'I exercise for a while every day.', '저는 매일 잠깐 운동해요.'),
    ],
    notes: [{
      h: g('Exclamations', '감탄 표현'),
      items: [
        N('多么 + adj + 啊！', 'How … !', '얼마나 ~한지!'),
        N('锻炼 + 身体', 'exercise the body', '몸을 단련하다'),
        N('冬 / 夏 / 春 / 秋', 'seasons', '겨울 / 여름 / 봄 / 가을'),
      ],
    }],
  },
];
