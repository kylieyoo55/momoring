// HSK 3 exam prep, part D: lessons 39–50 (words 229–300 of the 300 new HSK 3 words, HSK 2.0 list).
// Same lesson shape as zh-hsk3c.ts. Sentences, glosses and translations are course-written and need native review.
import type { Build, Fill, G, Phrase, Speak, Word } from '../content';
import type { Lesson } from './zh-basics';

const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), pron: g('pronoun', '대명사'), adj: g('adjective', '형용사'),
  num: g('number', '수사'), mw: g('measure word', '양사'), adv: g('adverb', '부사'), conj: g('conjunction', '접속사'),
  prep: g('preposition', '전치사'), part: g('particle', '조사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

export const HSK3D: Lesson[] = [
  /* 39 · 为 为了 位 文化 西 习惯 */
  {
    week: 39,
    title: g('For, culture and habits', '목적, 문화, 습관'),
    chapterTitle: '为了',
    words: [
      W('为', 'wèi', 'for; on behalf of', '~을 위해', pos.prep), W('为了', 'wèile', 'in order to', '~하기 위해', pos.prep),
      W('位', 'wèi', 'polite measure word for people', '분(사람을 세는 존댓말)', pos.mw), W('文化', 'wénhuà', 'culture', '문화', pos.noun),
      W('西', 'xī', 'west', '서쪽', pos.noun), W('习惯', 'xíguàn', 'habit; to be used to', '습관, 익숙하다', pos.noun),
    ],
    listen: [
      P('我为你准备了礼物。', 'Wǒ wèi nǐ zhǔnbèi le lǐwù.', 'I prepared a gift for you.', '당신을 위해 선물을 준비했어요.'),
      P('为了学汉语，他每天练习。', 'Wèile xué Hànyǔ, tā měitiān liànxí.', 'In order to learn Chinese, he practises every day.', '중국어를 배우기 위해 그는 매일 연습해요.'),
      P('这位老师很有名。', 'Zhè wèi lǎoshī hěn yǒumíng.', 'This teacher is very famous.', '이 선생님은 아주 유명해요.'),
      P('我习惯早起。', 'Wǒ xíguàn zǎoqǐ.', 'I am used to getting up early.', '저는 일찍 일어나는 데 익숙해요.'),
    ],
    builds: [
      build('I went to the west of China for work.', '저는 일 때문에 중국 서쪽에 갔어요.', ['我', '为', '工作', '去了', '中国', '西部', '。'], ['位', '习惯']),
      build('In order to understand Chinese culture, I read books.', '중국 문화를 이해하기 위해 저는 책을 읽어요.', ['为了', '了解', '中国文化', '，', '我', '读书', '。'], ['位', '西']),
    ],
    fill: fill(['', null, '你，我每天学习汉语，', null, '学好。'], ['为了', '一定要'], ['位', '西']),
    bubble: P('我为你准备了礼物。', 'Wǒ wèi nǐ zhǔnbèi le lǐwù.', 'I prepared a gift for you.', '당신을 위해 선물을 준비했어요.'),
    dialogue: [
      A('你习惯这里的生活吗？', 'Nǐ xíguàn zhèlǐ de shēnghuó ma?', 'Are you used to life here?', '여기 생활에 익숙해요?'),
      B('习惯了。为了了解文化，我每周去一次博物馆。', 'Xíguàn le. Wèile liǎojiě wénhuà, wǒ měi zhōu qù yí cì bówùguǎn.', 'I am used to it. To learn about the culture, I go to the museum once a week.', '익숙해졌어요. 문화를 알기 위해 매주 한 번 박물관에 가요.'),
      A('这位老师是西方人，他很了解中国文化。', 'Zhè wèi lǎoshī shì xīfāng rén, tā hěn liǎojiě Zhōngguó wénhuà.', 'This teacher is from the West, and he understands Chinese culture very well.', '이 선생님은 서양 분이라서 중국 문화를 잘 알아요.'),
      B('太好了，我为你写了一封信。', 'Tài hǎo le, wǒ wèi nǐ xiě le yì fēng xìn.', 'That is great, I wrote a letter for you.', '좋아요, 당신을 위해 편지를 한 통 썼어요.'),
    ],
    q: g('Why does B go to the museum?', 'B는 왜 박물관에 가나요?'),
    speaks: [
      speak(['我为你', '准备了礼物。'], 'Wǒ wèi nǐ zhǔnbèi le lǐwù.', 'I prepared a gift for you.', '당신을 위해 선물을 준비했어요.'),
      speak(['为了学汉语，', '我每天练习。'], 'Wèile xué Hànyǔ, wǒ měitiān liànxí.', 'In order to learn Chinese, I practise every day.', '중국어를 배우기 위해 저는 매일 연습해요.'),
    ],
    notes: [{
      h: g('Purpose and habit', '목적과 습관'),
      items: [
        N('为 + person', 'for someone', '~을 위해'),
        N('为了 + purpose, …', 'in order to …', '~하기 위해'),
        N('习惯 / 习惯了', 'habit / used to it now', '습관 / 익숙해졌다'),
      ],
    }],
  },

  /* 40 · 洗手间 洗澡 夏 先 相信 香蕉 */
  {
    week: 40,
    title: g('Bathroom and summer', '화장실과 여름'),
    chapterTitle: '洗手间',
    words: [
      W('洗手间', 'xǐshǒujiān', 'restroom; washroom', '화장실', pos.noun), W('洗澡', 'xǐzǎo', 'take a bath or shower', '샤워하다', pos.verb),
      W('夏', 'xià', 'summer', '여름', pos.noun), W('先', 'xiān', 'first; before', '먼저', pos.adv),
      W('相信', 'xiāngxìn', 'believe; trust', '믿다', pos.verb), W('香蕉', 'xiāngjiāo', 'banana', '바나나', pos.noun),
    ],
    listen: [
      P('洗手间在哪儿？', 'Xǐshǒujiān zài nǎr?', 'Where is the restroom?', '화장실 어디예요?'),
      P('夏天我每天洗澡。', 'Xiàtiān wǒ měitiān xǐzǎo.', 'In summer I take a shower every day.', '여름에는 매일 샤워해요.'),
      P('你先吃香蕉吧。', 'Nǐ xiān chī xiāngjiāo ba.', 'Why don’t you eat the banana first.', '바나나 먼저 드세요.'),
      P('我相信你。', 'Wǒ xiāngxìn nǐ.', 'I believe you.', '저는 당신을 믿어요.'),
    ],
    builds: [
      build('Please go to the restroom first.', '먼저 화장실에 가세요.', ['请', '先', '去', '洗手间', '。'], ['夏', '香蕉']),
      build('I believe the banana is very sweet.', '바나나가 아주 달다고 믿어요.', ['我', '相信', '香蕉', '很甜', '。'], ['洗澡', '夏']),
    ],
    fill: fill(['这个', null, '很好吃，你可以', null, '一下。'], ['香蕉', '先尝'], ['洗澡', '夏']),
    bubble: P('洗手间在哪儿？', 'Xǐshǒujiān zài nǎr?', 'Where is the restroom?', '화장실 어디예요?'),
    dialogue: [
      A('洗手间在哪儿？我想洗澡。', 'Xǐshǒujiān zài nǎr? Wǒ xiǎng xǐzǎo.', 'Where is the restroom? I want to take a shower.', '화장실 어디예요? 샤워하고 싶어요.'),
      B('你先去一楼，夏天的浴室比较热，你要小心。', 'Nǐ xiān qù yī lóu, xiàtiān de yùshì bǐjiào rè, nǐ yào xiǎoxīn.', 'First go to the first floor. The bathroom gets hot in summer, so be careful.', '먼저 1층으로 가세요. 여름에는 욕실이 더우니 조심하세요.'),
      A('我相信这里很干净。', 'Wǒ xiāngxìn zhèlǐ hěn gānjìng.', 'I believe it is very clean here.', '여기 아주 깨끗할 거라고 믿어요.'),
      B('好的，吃完香蕉再去洗澡吧。', 'Hǎo de, chī wán xiāngjiāo zài qù xǐzǎo ba.', 'OK, eat the banana first and then go take a shower.', '좋아요, 바나나 먹고 나서 샤워하러 가세요.'),
    ],
    q: g('Where should the first person go first?', '첫 번째 사람은 먼저 어디로 가야 하나요?'),
    speaks: [
      speak(['洗手间在', '哪儿？'], 'Xǐshǒujiān zài nǎr?', 'Where is the restroom?', '화장실 어디예요?'),
      speak(['夏天我每天', '洗澡。'], 'Xiàtiān wǒ měitiān xǐzǎo.', 'In summer I take a shower every day.', '여름에는 매일 샤워해요.'),
    ],
    notes: [{
      h: g('Daily life words', '생활 단어'),
      items: [
        N('洗手间 / 厕所', 'restroom (polite) / toilet', '화장실(공손한 표현)'),
        N('先 + verb', 'do first', '먼저 ~하다'),
        N('相信 + person', 'believe / trust someone', '~을 믿다'),
      ],
    }],
  },

  /* 41 · 像 向 小心 校长 新闻 新鲜 */
  {
    week: 41,
    title: g('Resemblance and news', '닮음과 뉴스'),
    chapterTitle: '像',
    words: [
      W('像', 'xiàng', 'resemble; be like', '닮다', pos.verb), W('向', 'xiàng', 'towards', '~을 향해', pos.prep),
      W('小心', 'xiǎoxīn', 'be careful', '조심하다', pos.verb), W('校长', 'xiàozhǎng', 'school principal', '교장 선생님', pos.noun),
      W('新闻', 'xīnwén', 'news', '뉴스', pos.noun), W('新鲜', 'xīnxiān', 'fresh', '신선하다', pos.adj),
    ],
    listen: [
      P('你长得很像你妈妈。', 'Nǐ zhǎng de hěn xiàng nǐ māma.', 'You look very much like your mum.', '당신은 엄마를 아주 많이 닮았어요.'),
      P('请向左走。', 'Qǐng xiàng zuǒ zǒu.', 'Please walk towards the left.', '왼쪽으로 가세요.'),
      P('过马路要小心。', 'Guò mǎlù yào xiǎoxīn.', 'Be careful when crossing the road.', '길 건널 때 조심하세요.'),
      P('今天的新闻很有意思。', 'Jīntiān de xīnwén hěn yǒu yìsi.', "Today's news is very interesting.", '오늘 뉴스 아주 흥미로워요.'),
    ],
    builds: [
      build('The principal is very kind.', '교장 선생님은 아주 친절하세요.', ['校长', '很', '和气', '。'], ['新闻', '向']),
      build('This fruit looks very fresh.', '이 과일은 아주 신선해 보여요.', ['这个', '水果', '看起来', '很新鲜', '。'], ['小心', '像']),
    ],
    fill: fill(['他的样子', null, '他爸爸，说话时要', null, '。'], ['像', '小心'], ['向', '新闻']),
    bubble: P('你长得很像你妈妈。', 'Nǐ zhǎng de hěn xiàng nǐ māma.', 'You look very much like your mum.', '당신은 엄마를 아주 많이 닮았어요.'),
    dialogue: [
      A('你看了今天的新闻吗？', 'Nǐ kàn le jīntiān de xīnwén ma?', "Did you watch today's news?", '오늘 뉴스 봤어요?'),
      B('看了，校长说学校的水果很新鲜。', 'Kàn le, xiàozhǎng shuō xuéxiào de shuǐguǒ hěn xīnxiān.', 'Yes, the principal said the school fruit is very fresh.', '봤어요. 교장 선생님이 학교 과일이 아주 신선하다고 하셨어요.'),
      A('很好。请向前走，过马路时小心车。', 'Hěn hǎo. Qǐng xiàng qián zǒu, guò mǎlù shí xiǎoxīn chē.', 'Good. Please walk forward, and be careful of cars when crossing.', '좋아요. 앞으로 가세요. 길 건널 때 차 조심하세요.'),
      B('好，我的朋友长得像校长，我们一起去。', 'Hǎo, wǒ de péngyou zhǎng de xiàng xiàozhǎng, wǒmen yìqǐ qù.', 'OK, my friend looks like the principal, let’s go together.', '좋아요. 제 친구가 교장 선생님을 닮았어요. 같이 가요.'),
    ],
    q: g('Who looks like the principal?', '누가 교장 선생님을 닮았나요?'),
    speaks: [
      speak(['你长得很', '像你妈妈。'], 'Nǐ zhǎng de hěn xiàng nǐ māma.', 'You look very much like your mum.', '당신은 엄마를 아주 많이 닮았어요.'),
      speak(['过马路要', '小心。'], 'Guò mǎlù yào xiǎoxīn.', 'Be careful when crossing the road.', '길 건널 때 조심하세요.'),
    ],
    notes: [{
      h: g('Direction and care', '방향과 주의'),
      items: [
        N('像 + person', 'look like / resemble', '~을 닮다'),
        N('向 + direction', 'towards', '~쪽으로'),
        N('小心 + danger', 'be careful of …', '~을 조심하다'),
      ],
    }],
  },

  /* 42 · 信用卡 行李箱 熊猫 需要 选择 要求 */
  {
    week: 42,
    title: g('Travel and choices', '여행과 선택'),
    chapterTitle: '信用卡',
    words: [
      W('信用卡', 'xìnyòngkǎ', 'credit card', '신용카드', pos.noun), W('行李箱', 'xínglǐxiāng', 'suitcase', '여행가방', pos.noun),
      W('熊猫', 'xióngmāo', 'panda', '판다', pos.noun), W('需要', 'xūyào', 'need; require', '필요하다', pos.verb),
      W('选择', 'xuǎnzé', 'choose; choice', '고르다, 선택', pos.verb), W('要求', 'yāoqiú', 'request; requirement', '요구하다, 요구', pos.verb),
    ],
    listen: [
      P('我可以用信用卡付钱吗？', 'Wǒ kěyǐ yòng xìnyòngkǎ fù qián ma?', 'Can I pay with a credit card?', '신용카드로 계산해도 돼요?'),
      P('我的行李箱很重。', 'Wǒ de xínglǐxiāng hěn zhòng.', 'My suitcase is very heavy.', '제 여행가방이 아주 무거워요.'),
      P('我们去看熊猫吧。', 'Wǒmen qù kàn xióngmāo ba.', "Let's go and see the pandas.", '판다 보러 가요.'),
      P('你需要帮助吗？', 'Nǐ xūyào bāngzhù ma?', 'Do you need help?', '도움이 필요해요?'),
    ],
    builds: [
      build('Please choose the one you need.', '필요한 것을 골라 주세요.', ['请', '选择', '你', '需要', '的', '。'], ['熊猫', '行李箱']),
      build('The suitcase is too heavy, do you need help?', '여행가방이 너무 무거운데 도움이 필요해요?', ['行李箱', '太重了', '，', '你', '需要', '帮助', '吗', '？'], ['信用卡', '要求']),
    ],
    fill: fill(['请', null, '一个', null, '行李箱。'], ['选择', '大的'], ['熊猫', '要求']),
    bubble: P('我可以用信用卡付钱吗？', 'Wǒ kěyǐ yòng xìnyòngkǎ fù qián ma?', 'Can I pay with a credit card?', '신용카드로 계산해도 돼요?'),
    dialogue: [
      A('你要去哪里？需要帮忙吗？', 'Nǐ yào qù nǎlǐ? Xūyào bāngmáng ma?', 'Where are you going? Do you need help?', '어디 가세요? 도와드릴까요?'),
      B('我要去成都看熊猫，我的行李箱有点重。', 'Wǒ yào qù Chéngdū kàn xióngmāo, wǒ de xínglǐxiāng yǒudiǎn zhòng.', 'I am going to Chengdu to see pandas, and my suitcase is a bit heavy.', '청두에 판다 보러 가요. 여행가방이 좀 무거워요.'),
      A('好，你可以选择用信用卡付车费。', 'Hǎo, nǐ kěyǐ xuǎnzé yòng xìnyòngkǎ fù chēfèi.', 'OK, you can choose to pay the fare by credit card.', '좋아요, 차비는 신용카드로 내셔도 돼요.'),
      B('好的。我的要求很简单，只要一张车票。', 'Hǎo de. Wǒ de yāoqiú hěn jiǎndān, zhǐ yào yì zhāng chēpiào.', 'OK. My request is simple, I just need one ticket.', '좋아요. 제 요구는 간단해요. 표 한 장만 있으면 돼요.'),
    ],
    q: g('What does B need?', 'B는 무엇이 필요한가요?'),
    speaks: [
      speak(['我可以用', '信用卡付钱吗？'], 'Wǒ kěyǐ yòng xìnyòngkǎ fù qián ma?', 'Can I pay with a credit card?', '신용카드로 계산해도 돼요?'),
      speak(['你需要', '帮助吗？'], 'Nǐ xūyào bāngzhù ma?', 'Do you need help?', '도움이 필요해요?'),
    ],
    notes: [{
      h: g('Needs and choices', '필요와 선택'),
      items: [
        N('需要 + noun / verb', 'need', '~이 필요하다'),
        N('选择 + noun', 'choose', '~을 고르다'),
        N('要求', 'request / requirement', '요구'),
      ],
    }],
  },

  /* 43 · 爷爷 一直 一定 一共 一会儿 一样 */
  {
    week: 43,
    title: g('Grandpa and always', '할아버지와 늘, 꼭'),
    chapterTitle: '爷爷',
    words: [
      W('爷爷', 'yéye', 'paternal grandfather', '할아버지 (친가)', pos.noun), W('一直', 'yìzhí', 'all along; straight', '줄곧, 계속', pos.adv),
      W('一定', 'yídìng', 'definitely; must', '반드시, 꼭', pos.adv), W('一共', 'yígòng', 'in total', '모두, 합쳐서', pos.adv),
      W('一会儿', 'yíhuìr', 'a little while', '잠깐', pos.noun), W('一样', 'yíyàng', 'the same', '같다', pos.adj),
    ],
    listen: [
      P('爷爷一直很健康。', 'Yéye yìzhí hěn jiànkāng.', 'Grandpa has always been very healthy.', '할아버지는 줄곧 아주 건강하세요.'),
      P('明天你一定要来。', 'Míngtiān nǐ yídìng yào lái.', 'You must come tomorrow.', '내일은 꼭 와야 해요.'),
      P('一共多少钱？', 'Yígòng duōshao qián?', 'How much in total?', '모두 얼마예요?'),
      P('请等一会儿。', 'Qǐng děng yíhuìr.', 'Please wait a little while.', '잠깐만 기다려 주세요.'),
    ],
    builds: [
      build('Grandpa and I are exactly the same height.', '할아버지와 저는 키가 정확히 같아요.', ['爷爷', '和我', '一样高', '。'], ['一直', '一定']),
      build('We will definitely finish it in a while.', '우리는 잠시 후에 꼭 끝낼 거예요.', ['我们', '一会儿', '一定', '会', '完成', '。'], ['一共', '一直']),
    ],
    fill: fill(['这', null, '东西', null, '多少钱？'], ['一共', '一样'], ['一直', '一定']),
    bubble: P('爷爷一直很健康。', 'Yéye yìzhí hěn jiànkāng.', 'Grandpa has always been very healthy.', '할아버지는 줄곧 아주 건강하세요.'),
    dialogue: [
      A('爷爷今天怎么样？', 'Yéye jīntiān zěnmeyàng?', 'How is grandpa today?', '할아버지 오늘 어떠세요?'),
      B('他一直很好，他说一会儿要去散步。', 'Tā yìzhí hěn hǎo, tā shuō yíhuìr yào qù sànbù.', 'He has been fine all along. He says he wants to go for a walk in a little while.', '줄곧 잘 지내세요. 잠시 후에 산책하러 가신대요.'),
      A('那我们一定要陪他去，我们的鞋一样吗？', 'Nà wǒmen yídìng yào péi tā qù, wǒmen de xié yíyàng ma?', 'Then we must go with him. Are our shoes the same?', '그럼 꼭 같이 가야겠어요. 우리 신발 같아요?'),
      B('一样的，一共两双，我们走吧。', 'Yíyàng de, yígòng liǎng shuāng, wǒmen zǒu ba.', "Yes, the same. Two pairs in total. Let's go.", '같아요. 모두 두 켤레예요. 가요.'),
    ],
    q: g('Where will they go?', '그들은 어디에 갈 건가요?'),
    speaks: [
      speak(['爷爷一直', '很健康。'], 'Yéye yìzhí hěn jiànkāng.', 'Grandpa has always been very healthy.', '할아버지는 줄곧 아주 건강하세요.'),
      speak(['一共多少钱？'], 'Yígòng duōshao qián?', 'How much in total?', '모두 얼마예요?'),
    ],
    notes: [{
      h: g('Always, sure, together', '늘, 꼭, 모두'),
      items: [
        N('一直 + verb', 'always / continuously', '줄곧 ~하다'),
        N('一定 + verb', 'definitely / must', '꼭 ~해야 한다'),
        N('一共 / 一会儿', 'in total / a little while', '모두 / 잠깐'),
      ],
    }],
  },

  /* 44 · 以前 一般 一边 音乐 银行 饮料 */
  {
    week: 44,
    title: g('Before, music and banks', '이전, 음악, 은행'),
    chapterTitle: '以前',
    words: [
      W('以前', 'yǐqián', 'before; previously', '이전에', pos.noun), W('一般', 'yìbān', 'generally; ordinary', '보통', pos.adv),
      W('一边', 'yìbiān', 'at the same time', '~하면서', pos.adv), W('音乐', 'yīnyuè', 'music', '음악', pos.noun),
      W('银行', 'yínháng', 'bank', '은행', pos.noun), W('饮料', 'yǐnliào', 'drink; beverage', '음료', pos.noun),
    ],
    listen: [
      P('以前我住在北京。', 'Yǐqián wǒ zhù zài Běijīng.', 'I lived in Beijing before.', '예전에 저는 베이징에 살았어요.'),
      P('我一般七点起床。', 'Wǒ yìbān qī diǎn qǐchuáng.', 'I usually get up at seven.', '저는 보통 7시에 일어나요.'),
      P('他一边听音乐，一边看书。', 'Tā yìbiān tīng yīnyuè, yìbiān kàn shū.', 'He listens to music while reading.', '그는 음악을 들으면서 책을 봐요.'),
      P('银行在哪儿？', 'Yínháng zài nǎr?', 'Where is the bank?', '은행은 어디예요?'),
    ],
    builds: [
      build('I usually drink water after exercise.', '저는 보통 운동 후에 물을 마셔요.', ['我', '一般', '运动后', '喝水', '。'], ['音乐', '银行']),
      build('Before, I liked to listen to music while drinking.', '예전에 저는 음료를 마시면서 음악 듣는 걸 좋아했어요.', ['以前', '我', '喜欢', '一边', '喝饮料', '一边', '听音乐', '。'], ['银行', '一般']),
    ],
    fill: fill(['我', null, '去', null, '换钱。'], ['以前', '银行'], ['音乐', '饮料']),
    bubble: P('以前我住在北京。', 'Yǐqián wǒ zhù zài Běijīng.', 'I lived in Beijing before.', '예전에 저는 베이징에 살았어요.'),
    dialogue: [
      A('你以前喜欢什么音乐？', 'Nǐ yǐqián xǐhuan shénme yīnyuè?', 'What music did you like before?', '예전엔 어떤 음악을 좋아했어요?'),
      B('以前我喜欢古典音乐，现在一般听流行歌。', 'Yǐqián wǒ xǐhuan gǔdiǎn yīnyuè, xiànzài yìbān tīng liúxíng gē.', 'Before I liked classical music, now I usually listen to pop songs.', '예전엔 클래식을 좋아했는데, 지금은 보통 대중가요를 들어요.'),
      A('你一边听歌，一边喝饮料吗？', 'Nǐ yìbiān tīng gē, yìbiān hē yǐnliào ma?', 'Do you listen to songs while drinking?', '노래 들으면서 음료도 마셔요?'),
      B('是的，我还要去银行办事。', 'Shì de, wǒ hái yào qù yínháng bàn shì.', 'Yes, I also need to go to the bank for some business.', '네, 그리고 은행에 볼일도 보러 가야 해요.'),
    ],
    q: g('Where does B need to go?', 'B는 어디에 가야 하나요?'),
    speaks: [
      speak(['以前我住在', '北京。'], 'Yǐqián wǒ zhù zài Běijīng.', 'I lived in Beijing before.', '예전에 저는 베이징에 살았어요.'),
      speak(['他一边听音乐，', '一边看书。'], 'Tā yìbiān tīng yīnyuè, yìbiān kàn shū.', 'He listens to music while reading.', '그는 음악을 들으면서 책을 봐요.'),
    ],
    notes: [{
      h: g('Time and doing two things', '시간과 두 가지 동작'),
      items: [
        N('以前 vs 现在', 'before vs now', '이전 / 지금'),
        N('一边…，一边…', 'do two things at once', '~하면서 ~하다'),
        N('一般 + verb', 'usually', '보통 ~하다'),
      ],
    }],
  },

  /* 45 · 应该 影响 用 游戏 有名 又 */
  {
    week: 45,
    title: g('Should, games and fame', '당연함, 게임, 유명함'),
    chapterTitle: '应该',
    words: [
      W('应该', 'yīnggāi', 'should; ought to', '~해야 한다', pos.verb), W('影响', 'yǐngxiǎng', 'influence; affect', '영향(을 주다)', pos.verb),
      W('用', 'yòng', 'use', '사용하다', pos.verb), W('游戏', 'yóuxì', 'game', '게임', pos.noun),
      W('有名', 'yǒumíng', 'famous', '유명하다', pos.adj), W('又', 'yòu', 'again; also', '또, 또한', pos.adv),
    ],
    listen: [
      P('你应该早点休息。', 'Nǐ yīnggāi zǎodiǎn xiūxi.', 'You should rest earlier.', '일찍 쉬어야 해요.'),
      P('玩游戏会影响学习。', 'Wán yóuxì huì yǐngxiǎng xuéxí.', 'Playing games can affect studying.', '게임을 하면 공부에 영향을 줘요.'),
      P('这个词怎么用？', 'Zhège cí zěnme yòng?', 'How do you use this word?', '이 단어는 어떻게 써요?'),
      P('这位画家很有名。', 'Zhè wèi huàjiā hěn yǒumíng.', 'This painter is very famous.', '이 화가는 아주 유명해요.'),
    ],
    builds: [
      build('We should use this method.', '우리는 이 방법을 써야 해요.', ['我们', '应该', '用', '这个', '方法', '。'], ['游戏', '又']),
      build('He is famous and he came again.', '그는 유명하고, 또 왔어요.', ['他', '很', '有名', '，', '又', '来', '了', '。'], ['影响', '应该']),
    ],
    fill: fill(['你', null, '少玩', null, '，它会影响你的学习。'], ['应该', '游戏'], ['有名', '又']),
    bubble: P('你应该早点休息。', 'Nǐ yīnggāi zǎodiǎn xiūxi.', 'You should rest earlier.', '일찍 쉬어야 해요.'),
    dialogue: [
      A('我又没有写完作业，我应该怎么办？', 'Wǒ yòu méiyǒu xiě wán zuòyè, wǒ yīnggāi zěnme bàn?', "I haven't finished my homework again. What should I do?", '또 숙제를 다 못 했어요. 어떡하죠?'),
      B('你应该先关掉游戏，游戏会影响你的时间。', 'Nǐ yīnggāi xiān guān diào yóuxì, yóuxì huì yǐngxiǎng nǐ de shíjiān.', 'You should turn off the game first. Games affect your time.', '먼저 게임을 끄세요. 게임은 시간을 빼앗아요.'),
      A('好的。这个软件怎么用？我的老师很有名。', 'Hǎo de. Zhège ruǎnjiàn zěnme yòng? Wǒ de lǎoshī hěn yǒumíng.', 'OK. How do you use this software? My teacher is very famous.', '알겠어요. 이 프로그램은 어떻게 써요? 제 선생님은 아주 유명하세요.'),
      B('你可以用它查资料，很方便。', 'Nǐ kěyǐ yòng tā chá zīliào, hěn fāngbiàn.', 'You can use it to look up material. It is very convenient.', '자료 찾는 데 쓸 수 있어요. 아주 편해요.'),
    ],
    q: g('What should A do first?', 'A는 무엇을 먼저 해야 하나요?'),
    speaks: [
      speak(['你应该早点', '休息。'], 'Nǐ yīnggāi zǎodiǎn xiūxi.', 'You should rest earlier.', '일찍 쉬어야 해요.'),
      speak(['玩游戏会', '影响学习。'], 'Wán yóuxì huì yǐngxiǎng xuéxí.', 'Playing games can affect studying.', '게임을 하면 공부에 영향을 줘요.'),
    ],
    notes: [{
      h: g('Advice and repetition', '권유와 반복'),
      items: [
        N('应该 + verb', 'should', '~해야 한다'),
        N('又 + past action', 'again', '또 ~했다'),
        N('影响 + thing', 'affect', '~에 영향을 주다'),
      ],
    }],
  },

  /* 46 · 遇到 元 愿意 月亮 越 站 */
  {
    week: 46,
    title: g('Meeting, money and the moon', '만남, 돈, 달'),
    chapterTitle: '遇到',
    words: [
      W('遇到', 'yùdào', 'meet by chance; run into', '우연히 만나다', pos.verb), W('元', 'yuán', 'yuan (currency unit)', '위안(화폐 단위)', pos.mw),
      W('愿意', 'yuànyì', 'be willing', '기꺼이 ~하다', pos.verb), W('月亮', 'yuèliang', 'moon', '달', pos.noun),
      W('越', 'yuè', 'the more … the more …', '~할수록', pos.adv), W('站', 'zhàn', 'stand; stop (bus)', '서다, 정류장', pos.verb),
    ],
    listen: [
      P('我今天遇到了老朋友。', 'Wǒ jīntiān yùdào le lǎo péngyou.', 'I ran into an old friend today.', '오늘 오랜 친구를 우연히 만났어요.'),
      P('这本书十五元。', 'Zhè běn shū shíwǔ yuán.', 'This book is fifteen yuan.', '이 책은 15위안이에요.'),
      P('我愿意帮你。', 'Wǒ yuànyì bāng nǐ.', 'I am willing to help you.', '기꺼이 도와드릴게요.'),
      P('今天的月亮很圆。', 'Jīntiān de yuèliang hěn yuán.', 'The moon is very round tonight.', '오늘 달이 아주 둥글어요.'),
    ],
    builds: [
      build('The more I study, the more interested I become.', '공부할수록 흥미가 생겨요.', ['越', '学', '越', '有兴趣', '。'], ['站', '元']),
      build('I am willing to get off at the next stop.', '저는 다음 정류장에서 기꺼이 내릴게요.', ['我', '愿意', '在', '下一站', '下车', '。'], ['月亮', '遇到']),
    ],
    fill: fill(['我', null, '在车站', null, '朋友。'], ['遇到', '等'], ['元', '越']),
    bubble: P('我今天遇到了老朋友。', 'Wǒ jīntiān yùdào le lǎo péngyou.', 'I ran into an old friend today.', '오늘 오랜 친구를 우연히 만났어요.'),
    dialogue: [
      A('你昨晚看到月亮了吗？', 'Nǐ zuówǎn kàn dào yuèliang le ma?', 'Did you see the moon last night?', '어젯밤 달 봤어요?'),
      B('看到了，我还在站台遇到了老朋友。', 'Kàn dào le, wǒ hái zài zhàntái yùdào le lǎo péngyou.', 'Yes, and I even ran into an old friend at the platform.', '봤어요. 그리고 정류장에서 오랜 친구도 만났어요.'),
      A('他愿意一起去吃饭吗？', 'Tā yuànyì yìqǐ qù chīfàn ma?', 'Is he willing to go and eat together?', '그 친구 같이 밥 먹으러 갈 생각 있대요?'),
      B('愿意，我们越早去越好，一顿饭五十元就够了。', 'Yuànyì, wǒmen yuè zǎo qù yuè hǎo, yí dùn fàn wǔshí yuán jiù gòu le.', 'Yes. The earlier we go, the better. Fifty yuan is enough for a meal.', '네, 빨리 갈수록 좋아요. 한 끼에 50위안이면 충분해요.'),
    ],
    q: g('How much is one meal?', '한 끼에 얼마인가요?'),
    speaks: [
      speak(['我今天', '遇到了老朋友。'], 'Wǒ jīntiān yùdào le lǎo péngyou.', 'I ran into an old friend today.', '오늘 오랜 친구를 우연히 만났어요.'),
      speak(['我愿意', '帮你。'], 'Wǒ yuànyì bāng nǐ.', 'I am willing to help you.', '기꺼이 도와드릴게요.'),
    ],
    notes: [{
      h: g('Meet, money, will', '만남, 돈, 의지'),
      items: [
        N('越…越…', 'the more … the more …', '~할수록 더 ~하다'),
        N('遇到 + person', 'run into', '~을 우연히 만나다'),
        N('元 (kuài / yuán)', 'currency unit (spoken as 块 in daily life)', '위안 (일상에선 块)'),
      ],
    }],
  },

  /* 47 · 张 长 着急 照顾 照片 照相机 */
  {
    week: 47,
    title: g('Photos and care', '사진과 돌봄'),
    chapterTitle: '张',
    words: [
      W('张', 'zhāng', 'measure word for flat things', '장(넓고 평평한 것)', pos.mw), W('长', 'zhǎng', 'long; grow', '길다, 자라다', pos.adj),
      W('着急', 'zháojí', 'worried; anxious', '조급하다, 걱정하다', pos.adj), W('照顾', 'zhàogu', 'take care of', '돌보다', pos.verb),
      W('照片', 'zhàopiàn', 'photo', '사진', pos.noun), W('照相机', 'zhàoxiàngjī', 'camera', '카메라', pos.noun),
    ],
    listen: [
      P('这张照片很漂亮。', 'Zhè zhāng zhàopiàn hěn piàoliang.', 'This photo is very beautiful.', '이 사진은 아주 예뻐요.'),
      P('他的头发很长。', 'Tā de tóufa hěn cháng.', 'His hair is very long.', '그의 머리카락은 아주 길어요.'),
      P('你别着急。', 'Nǐ bié zháojí.', "Don't worry.", '조급해하지 마세요.'),
      P('我照顾我的弟弟。', 'Wǒ zhàogu wǒ de dìdi.', 'I take care of my younger brother.', '저는 제 남동생을 돌봐요.'),
    ],
    builds: [
      build('Please take a photo with this camera.', '이 카메라로 사진 한 장 찍어 주세요.', ['请', '用', '这个', '照相机', '照', '一张', '照片', '。'], ['长', '着急']),
      build('Do not worry, I will take care of him.', '걱정하지 마세요, 제가 그를 돌볼게요.', ['你', '别', '着急', '，', '我', '照顾', '他', '。'], ['照片', '长']),
    ],
    fill: fill(['这', null, '照片是我', null, '拍的。'], ['张', '用照相机'], ['长', '着急']),
    bubble: P('这张照片很漂亮。', 'Zhè zhāng zhàopiàn hěn piàoliang.', 'This photo is very beautiful.', '이 사진은 아주 예뻐요.'),
    dialogue: [
      A('你的照相机在哪儿？我想看照片。', 'Nǐ de zhàoxiàngjī zài nǎr? Wǒ xiǎng kàn zhàopiàn.', 'Where is your camera? I want to see the photos.', '카메라 어디 있어요? 사진 보고 싶어요.'),
      B('在包里。别着急，我先给你看这张。', 'Zài bāo lǐ. Bié zháojí, wǒ xiān gěi nǐ kàn zhè zhāng.', "It's in the bag. Don't worry, let me show you this one first.", '가방 안에 있어요. 조급해하지 마세요, 이 사진부터 보여 드릴게요.'),
      A('这张照片里的人头发很长，是谁？', 'Zhè zhāng zhàopiàn lǐ de rén tóufa hěn cháng, shì shéi?', 'The person in this photo has very long hair. Who is it?', '이 사진 속 사람 머리가 아주 기네요. 누구예요?'),
      B('是我的姐姐，她照顾了我很多年。', 'Shì wǒ de jiějie, tā zhàogu le wǒ hěn duō nián.', 'It is my older sister. She has taken care of me for many years.', '우리 누나예요. 저를 여러 해 돌봐 주었어요.'),
    ],
    q: g('Who has taken care of B?', 'B를 돌봐 준 사람은 누구인가요?'),
    speaks: [
      speak(['这张照片', '很漂亮。'], 'Zhè zhāng zhàopiàn hěn piàoliang.', 'This photo is very beautiful.', '이 사진은 아주 예뻐요.'),
      speak(['你别', '着急。'], 'Nǐ bié zháojí.', "Don't worry.", '조급해하지 마세요.'),
    ],
    notes: [{
      h: g('Photos and people', '사진과 사람'),
      items: [
        N('一张 + flat thing', 'a photo, a ticket, a table', '한 장 (사진, 표, 책상 등)'),
        N('别 + 着急', "don't worry", '조급해하지 마세요'),
        N('照 / 照相', 'take a photo', '사진을 찍다'),
      ],
    }],
  },

  /* 48 · 只 只 只有…才… 中间 中文 终于 */
  {
    week: 48,
    title: g('Only, middle and finally', '오직, 가운데, 드디어'),
    chapterTitle: '只',
    words: [
      W('只', 'zhǐ', 'only', '오직, 단지', pos.adv), W('只', 'zhī', 'measure word for animals and some pairs', '마리(동물)·짝(일부)', pos.mw),
      W('只有…才…', 'zhǐ yǒu … cái …', 'only when … then …', '~해야만 비로소 ~하다', pos.conj), W('中间', 'zhōngjiān', 'middle; between', '가운데, 사이', pos.noun),
      W('中文', 'zhōngwén', 'Chinese language', '중국어', pos.noun), W('终于', 'zhōngyú', 'finally', '마침내', pos.adv),
    ],
    listen: [
      P('我只有一个问题。', 'Wǒ zhǐ yǒu yí ge wèntí.', 'I have only one question.', '질문이 하나뿐이에요.'),
      P('这只猫很可爱。', 'Zhè zhī māo hěn kě’ài.', 'This cat is very cute.', '이 고양이는 아주 귀여워요.'),
      P('只有努力，才能进步。', 'Zhǐ yǒu nǔlì, cái néng jìnbù.', 'Only through effort can you improve.', '노력해야만 발전할 수 있어요.'),
      P('我终于学会了中文。', 'Wǒ zhōngyú xuéhuì le Zhōngwén.', 'I have finally learned Chinese.', '드디어 중국어를 배웠어요.'),
    ],
    builds: [
      build('Only after finishing the work can you rest.', '일을 끝내야만 쉴 수 있어요.', ['只有', '做完', '工作', '，', '才', '能', '休息', '。'], ['中间', '终于']),
      build('I finally found the middle of the bridge.', '마침내 다리 가운데를 찾았어요.', ['我', '终于', '找到了', '桥', '的', '中间', '。'], ['只', '中文']),
    ],
    fill: fill(['我', null, '有一个', null, '中文的朋友。'], ['只', '只'], ['终于', '中间']),
    bubble: P('我只有一个问题。', 'Wǒ zhǐ yǒu yí ge wèntí.', 'I have only one question.', '질문이 하나뿐이에요.'),
    dialogue: [
      A('你终于来了！你的中文怎么样？', 'Nǐ zhōngyú lái le! Nǐ de Zhōngwén zěnmeyàng?', "You're finally here! How is your Chinese?", '드디어 왔네요! 중국어는 어때요?'),
      B('我只有一个朋友会说中文，只有多练习，才能进步。', 'Wǒ zhǐ yǒu yí ge péngyou huì shuō Zhōngwén, zhǐ yǒu duō liànxí, cái néng jìnbù.', 'I only have one friend who speaks Chinese. Only with a lot of practice can I improve.', '중국어 하는 친구는 한 명뿐이에요. 많이 연습해야만 늘 수 있어요.'),
      A('那中间的那只猫是你的吗？', 'Nà zhōngjiān de nà zhī māo shì nǐ de ma?', 'Is that cat in the middle yours?', '가운데 있는 고양이는 당신 거예요?'),
      B('是的，它很可爱。', 'Shì de, tā hěn kě’ài.', 'Yes, it is very cute.', '네, 아주 귀여워요.'),
    ],
    q: g('How many Chinese-speaking friends does B have?', 'B는 중국어 하는 친구가 몇 명인가요?'),
    speaks: [
      speak(['我只有一个', '问题。'], 'Wǒ zhǐ yǒu yí ge wèntí.', 'I have only one question.', '질문이 하나뿐이에요.'),
      speak(['只有努力，', '才能进步。'], 'Zhǐ yǒu nǔlì, cái néng jìnbù.', 'Only through effort can you improve.', '노력해야만 발전할 수 있어요.'),
    ],
    notes: [{
      h: g('Only and finally', '오직과 마침내'),
      items: [
        N('只 + verb / 只有 + noun', 'only', '오직, ~만'),
        N('只有…才…', 'only when … then …', '~해야만 비로소 ~하다'),
        N('只 (zhī) + animal', 'measure word: 一只猫', '양사: 한 마리 고양이'),
      ],
    }],
  },

  /* 49 · 种 重要 周末 主要 注意 自己 */
  {
    week: 49,
    title: g('Kinds and important things', '종류와 중요한 것'),
    chapterTitle: '种',
    words: [
      W('种', 'zhǒng', 'kind; type', '종류', pos.mw), W('重要', 'zhòngyào', 'important', '중요하다', pos.adj),
      W('周末', 'zhōumò', 'weekend', '주말', pos.noun), W('主要', 'zhǔyào', 'main; major', '주요하다', pos.adj),
      W('注意', 'zhùyì', 'pay attention; be careful', '주의하다', pos.verb), W('自己', 'zìjǐ', 'oneself', '자기 자신', pos.pron),
    ],
    listen: [
      P('这是一种新的茶。', 'Zhè shì yì zhǒng xīn de chá.', 'This is a new kind of tea.', '이건 새로운 종류의 차예요.'),
      P('健康很重要。', 'Jiànkāng hěn zhòngyào.', 'Health is important.', '건강이 중요해요.'),
      P('我周末去公园。', 'Wǒ zhōumò qù gōngyuán.', 'I go to the park at the weekend.', '저는 주말에 공원에 가요.'),
      P('请注意安全。', 'Qǐng zhùyì ānquán.', 'Please pay attention to safety.', '안전에 주의하세요.'),
    ],
    builds: [
      build('Rest is the most important thing for yourself.', '쉬는 것이 자기 자신에게 가장 중요해요.', ['休息', '对', '自己', '最', '重要', '。'], ['周末', '种']),
      build('The main thing is to pay attention to yourself.', '주요한 것은 자기 자신에게 주의하는 거예요.', ['主要', '的', '是', '注意', '自己', '。'], ['种', '周末']),
    ],
    fill: fill(['这', null, '花很漂亮，周末我们一起', null, '吧。'], ['种', '去看'], ['重要', '注意']),
    bubble: P('这是一种新的茶。', 'Zhè shì yì zhǒng xīn de chá.', 'This is a new kind of tea.', '이건 새로운 종류의 차예요.'),
    dialogue: [
      A('你周末有什么计划？', 'Nǐ zhōumò yǒu shénme jìhuà?', 'What are your plans for the weekend?', '주말에 계획 있어요?'),
      B('我想学一种新的乐器，但是主要还是要注意休息。', 'Wǒ xiǎng xué yì zhǒng xīn de yuèqì, dànshì zhǔyào háishi yào zhùyì xiūxi.', 'I want to learn a new kind of instrument, but the main thing is to remember to rest.', '새로운 악기를 배우고 싶은데, 가장 중요한 건 쉬는 거예요.'),
      A('很重要。你要注意身体，不要太累。', 'Hěn zhòngyào. Nǐ yào zhùyì shēntǐ, bú yào tài lèi.', "That's very important. Take care of your body and don't overdo it.", '아주 중요하죠. 몸 조심하고 너무 무리하지 마세요.'),
      B('好，我会照顾自己的。', 'Hǎo, wǒ huì zhàogu zìjǐ de.', 'OK, I will take care of myself.', '좋아요, 제 몸은 제가 챙길게요.'),
    ],
    q: g('What is B mainly going to focus on?', 'B가 주로 신경 쓰려는 것은 무엇인가요?'),
    speaks: [
      speak(['这是一种', '新的茶。'], 'Zhè shì yì zhǒng xīn de chá.', 'This is a new kind of tea.', '이건 새로운 종류의 차예요.'),
      speak(['请注意', '安全。'], 'Qǐng zhùyì ānquán.', 'Please pay attention to safety.', '안전에 주의하세요.'),
    ],
    notes: [{
      h: g('Kinds, care and self', '종류, 주의, 자신'),
      items: [
        N('一种 + noun', 'a kind of …', '한 종류의 ~'),
        N('注意 + thing', 'pay attention to', '~에 주의하다'),
        N('照顾自己', 'take care of yourself', '자기 몸을 챙기다'),
      ],
    }],
  },

  /* 50 · 自行车 总是 嘴 最后 最近 作业 */
  {
    week: 50,
    title: g('Last lesson: bikes and homework', '마지막 레슨: 자전거와 숙제'),
    chapterTitle: '自行车',
    words: [
      W('自行车', 'zìxíngchē', 'bicycle', '자전거', pos.noun), W('总是', 'zǒngshì', 'always', '늘, 항상', pos.adv),
      W('嘴', 'zuǐ', 'mouth', '입', pos.noun), W('最后', 'zuìhòu', 'last; final', '마지막', pos.noun),
      W('最近', 'zuìjìn', 'recently', '요즘, 최근', pos.adv), W('作业', 'zuòyè', 'homework', '숙제', pos.noun),
    ],
    listen: [
      P('我的自行车坏了。', 'Wǒ de zìxíngchē huài le.', 'My bicycle is broken.', '제 자전거가 고장 났어요.'),
      P('他总是很早来。', 'Tā zǒngshì hěn zǎo lái.', 'He always comes very early.', '그는 항상 아주 일찍 와요.'),
      P('请张开嘴。', 'Qǐng zhāng kāi zuǐ.', 'Please open your mouth.', '입을 벌려 주세요.'),
      P('最近我很忙。', 'Zuìjìn wǒ hěn máng.', "I've been very busy recently.", '요즘 저는 아주 바빠요.'),
    ],
    builds: [
      build('This is the last homework of the week.', '이게 이번 주 마지막 숙제예요.', ['这是', '这周', '最后', '的', '作业', '。'], ['自行车', '嘴']),
      build('I always ride my bicycle to school recently.', '요즘 저는 늘 자전거를 타고 학교에 가요.', ['我', '最近', '总是', '骑', '自行车', '上学', '。'], ['作业', '嘴']),
    ],
    fill: fill(['我的', null, '坏了，我', null, '走路去学校。'], ['自行车', '最近总是'], ['作业', '嘴']),
    bubble: P('我的自行车坏了。', 'Wǒ de zìxíngchē huài le.', 'My bicycle is broken.', '제 자전거가 고장 났어요.'),
    dialogue: [
      A('你最近怎么没骑自行车？', 'Nǐ zuìjìn zěnme méi qí zìxíngchē?', "Why haven't you been riding your bicycle recently?", '요즘 왜 자전거를 안 타요?'),
      B('车坏了。我总是在做作业，最后还没完成。', 'Chē huài le. Wǒ zǒngshì zài zuò zuòyè, zuìhòu hái méi wánchéng.', "It broke. I'm always doing homework, and I still haven't finished the last one.", '고장 났어요. 맨날 숙제만 하는데 마지막 숙제는 아직 못 끝냈어요.'),
      A('别担心，嘴巴要多说话练习中文。', 'Bié dānxīn, zuǐba yào duō shuōhuà liànxí Zhōngwén.', 'Do not worry. Your mouth needs to practise speaking Chinese more.', '걱정 마세요. 중국어 말하기 연습을 더 해야죠.'),
      B('好，我最近会多练习的。', 'Hǎo, wǒ zuìjìn huì duō liànxí de.', 'OK, I will practise more recently.', '네, 요즘 더 많이 연습할게요.'),
    ],
    q: g('What did B fail to finish?', 'B가 끝내지 못한 것은 무엇인가요?'),
    speaks: [
      speak(['我的自行车', '坏了。'], 'Wǒ de zìxíngchē huài le.', 'My bicycle is broken.', '제 자전거가 고장 났어요.'),
      speak(['他总是很早', '来。'], 'Tā zǒngshì hěn zǎo lái.', 'He always comes very early.', '그는 항상 아주 일찍 와요.'),
    ],
    notes: [{
      h: g('Habits and endings', '습관과 마무리'),
      items: [
        N('总是 + verb', 'always', '늘 ~하다'),
        N('最近 / 最后', 'recently / last', '최근 / 마지막'),
        N('作业 (做作业)', 'homework (to do homework)', '숙제 (숙제를 하다)'),
      ],
    }],
  },
];
