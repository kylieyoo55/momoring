// Hand-written source for Chinese week 9 (hobbies and talking about likes). See zh_week6.mjs for the format.
export default {
  week: 9,
  qBase: 1201, // quiz ids zh-q1201 …
  weekTheme: { ko: '취미 이야기', en: 'Talking about hobbies' },
  grammar: {
    text: {
      ko: '좋아하는 일은 喜欢 + 동사로 말해요: 我喜欢看书 (나는 책 읽기를 좋아해요). 이유는 因为 (~때문에)로 말하고, 所以 (그래서)로 이어요.',
      en: 'Say what you like with 喜欢 + verb: 我喜欢看书 (I like reading books). Give a reason with 因为 (because) and continue with 所以 (so).',
    },
    examples: ['zh-s9d1-4', 'zh-s9d4-3'],
  },
  days: [
    {
      title: { ko: '좋아하는 것', en: 'Things I like' },
      words: [
        { h: '喜欢', syl: ['xǐ', 'huan'], ko: '좋아하다', en: 'like', pos: 'verb' },
        { h: '看', syl: ['kàn'], ko: '보다, 읽다', en: 'look at, read', pos: 'verb' },
        { h: '听', syl: ['tīng'], ko: '듣다', en: 'listen', pos: 'verb' },
        { h: '音乐', syl: ['yīn', 'yuè'], ko: '음악', en: 'music', pos: 'noun' },
      ],
      sentences: [
        { tok: '我/wǒ 喜欢/xǐhuan 音乐/yīnyuè 。/', ko: '저는 음악을 좋아해요.', en: 'I like music.' },
        { tok: '你/nǐ 喜欢/xǐhuan 什么/shénme ？/', ko: '당신은 무엇을 좋아해요?', en: 'What do you like?' },
        { tok: '我/wǒ 每天/měitiān 听/tīng 音乐/yīnyuè 。/', ko: '저는 매일 음악을 들어요.', en: 'I listen to music every day.' },
        { tok: '我/wǒ 喜欢/xǐhuan 看/kàn 书/shū 。/', ko: '저는 책 읽기를 좋아해요.', en: 'I like reading books.' },
      ],
    },
    {
      title: { ko: '운동과 게임', en: 'Sports and games' },
      words: [
        { h: '运动', syl: ['yùn', 'dòng'], ko: '운동, 운동하다', en: 'sport, exercise', pos: 'noun' },
        { h: '跑步', syl: ['pǎo', 'bù'], ko: '달리기', en: 'running', pos: 'verb' },
        { h: '游戏', syl: ['yóu', 'xì'], ko: '게임', en: 'game', pos: 'noun' },
        { h: '玩', syl: ['wán'], ko: '놀다', en: 'play', pos: 'verb' },
      ],
      sentences: [
        { tok: '我/wǒ 喜欢/xǐhuan 运动/yùndòng 。/', ko: '저는 운동을 좋아해요.', en: 'I like sports.' },
        { tok: '周末/zhōumò 我/wǒ 跑步/pǎobù 。/', ko: '주말에 저는 달리기를 해요.', en: 'I go running on weekends.' },
        { tok: '他/tā 喜欢/xǐhuan 玩/wán 游戏/yóuxì 。/', ko: '그는 게임하는 것을 좋아해요.', en: 'He likes playing games.' },
        { tok: '你/nǐ 会/huì 玩/wán 游戏/yóuxì 吗/ma ？/', ko: '게임 할 줄 알아요?', en: 'Can you play games?' },
      ],
    },
    {
      title: { ko: '노래와 텔레비전', en: 'Singing and TV' },
      words: [
        { h: '电视', syl: ['diàn', 'shì'], ko: '텔레비전', en: 'TV', pos: 'noun' },
        { h: '和', syl: ['hé'], ko: '~와, ~과', en: 'and, with', pos: 'conj' },
        { h: '没有', syl: ['méi', 'yǒu'], ko: '없다, 않았다', en: 'do not have, did not', pos: 'verb' },
        { h: '唱歌', syl: ['chàng', 'gē'], ko: '노래하다', en: 'sing', pos: 'verb' },
      ],
      sentences: [
        { tok: '我/wǒ 和/hé 朋友/péngyou 一起/yìqǐ 看/kàn 电视/diànshì 。/', ko: '저는 친구와 함께 텔레비전을 봐요.', en: 'I watch TV with my friend.' },
        { tok: '我/wǒ 没有/méiyǒu 时间/shíjiān 看/kàn 电视/diànshì 。/', ko: '저는 텔레비전 볼 시간이 없어요.', en: "I don't have time to watch TV." },
        { tok: '他/tā 喜欢/xǐhuan 唱歌/chànggē 。/', ko: '그는 노래하는 것을 좋아해요.', en: 'He likes singing.' },
      ],
    },
    {
      title: { ko: '왜 좋아해요?', en: 'Why do you like it?' },
      words: [
        { h: '为什么', syl: ['wèi', 'shén', 'me'], ko: '왜, 어째서', en: 'why', pos: 'adv' },
        { h: '因为', syl: ['yīn', 'wèi'], ko: '~때문에', en: 'because', pos: 'conj' },
        { h: '所以', syl: ['suǒ', 'yǐ'], ko: '그래서', en: 'so, therefore', pos: 'conj' },
        { h: '但是', syl: ['dàn', 'shì'], ko: '하지만', en: 'but', pos: 'conj' },
      ],
      sentences: [
        { tok: '你/nǐ 为什么/wèishénme 喜欢/xǐhuan 音乐/yīnyuè ？/', ko: '왜 음악을 좋아해요?', en: 'Why do you like music?' },
        { tok: '我/wǒ 喜欢/xǐhuan 运动/yùndòng ，/ 但是/dànshì 不/bù 喜欢/xǐhuan 跑步/pǎobù 。/', ko: '저는 운동을 좋아하지만 달리기는 좋아하지 않아요.', en: 'I like sports, but I do not like running.' },
        { tok: '因为/yīnwèi 我/wǒ 有/yǒu 时间/shíjiān ，/ 所以/suǒyǐ 我/wǒ 去/qù 运动/yùndòng 。/', ko: '시간이 있어서 운동하러 가요.', en: 'Because I have time, I go and exercise.' },
      ],
    },
    {
      title: { ko: '같이 해요', en: 'Let us do it together' },
      words: [
        { h: '能', syl: ['néng'], ko: '~할 수 있다', en: 'can, be able to', pos: 'verb' },
        { h: '读', syl: ['dú'], ko: '읽다', en: 'read', pos: 'verb' },
        { h: '跟', syl: ['gēn'], ko: '~와 함께', en: 'with', pos: 'prep' },
        { h: '写', syl: ['xiě'], ko: '쓰다', en: 'write', pos: 'verb' },
      ],
      sentences: [
        { tok: '你/nǐ 能/néng 说/shuō 汉语/hànyǔ 吗/ma ？/', ko: '중국어를 할 수 있어요?', en: 'Can you speak Chinese?' },
        { tok: '我/wǒ 喜欢/xǐhuan 读/dú 书/shū 。/', ko: '저는 책 읽기를 좋아해요.', en: 'I like reading books.' },
        { tok: '我/wǒ 跟/gēn 朋友/péngyou 去/qù 运动/yùndòng 。/', ko: '저는 친구와 함께 운동하러 가요.', en: 'I go exercising with my friend.' },
        { tok: '你/nǐ 会/huì 写/xiě 吗/ma ？/', ko: '쓸 줄 알아요?', en: 'Can you write?' },
      ],
    },
    {
      title: { ko: '맛있어요, 재미있어요', en: 'Tasty and fun' },
      words: [
        { h: '快', syl: ['kuài'], ko: '빠르다, 서두르다', en: 'fast, quick', pos: 'adj' },
        { h: '好看', syl: ['hǎo', 'kàn'], ko: '보기 좋다, 재미있다', en: 'good-looking, nice to watch', pos: 'adj' },
        { h: '漂亮', syl: ['piào', 'liang'], ko: '예쁘다', en: 'pretty, beautiful', pos: 'adj' },
        { h: '好吃', syl: ['hǎo', 'chī'], ko: '맛있다', en: 'tasty', pos: 'adj' },
      ],
      sentences: [
        { tok: '你/nǐ 快/kuài 点/diǎn ！/', ko: '빨리요!', en: 'Hurry up!' },
        { tok: '电影/diànyǐng 很/hěn 好看/hǎokàn 。/', ko: '영화가 재미있어요.', en: 'The movie is fun to watch.' },
        { tok: '你/nǐ 很/hěn 漂亮/piàoliang 。/', ko: '당신은 예뻐요.', en: 'You are pretty.' },
        { tok: '苹果/píngguǒ 很/hěn 好吃/hǎochī 。/', ko: '사과가 맛있어요.', en: 'The apple is tasty.' },
      ],
    },
    {
      title: { ko: '취미 이야기하기', en: 'Talking about hobbies' },
      words: [
        { h: '音乐会', syl: ['yīn', 'yuè', 'huì'], ko: '음악회', en: 'concert', pos: 'noun' },
        { h: '一起', syl: ['yì', 'qǐ'], ko: '함께', en: 'together', pos: 'adv' },
        { h: '好玩', syl: ['hǎo', 'wán'], ko: '재미있다, 놀기 좋다', en: 'fun to play', pos: 'adj' },
        { h: '放松', syl: ['fàng', 'sōng'], ko: '쉬다, 긴장을 풀다', en: 'relax', pos: 'verb' },
      ],
      sentences: [
        { tok: '周末/zhōumò 我们/wǒmen 一起/yìqǐ 去/qù 听/tīng 音乐会/yīnyuèhuì ！/', ko: '주말에 우리 같이 음악회 가요!', en: "Let's go to a concert together on the weekend!" },
        { tok: '这个/zhège 游戏/yóuxì 很/hěn 好玩/hǎowán 。/', ko: '이 게임은 재미있어요.', en: 'This game is fun.' },
        { tok: '听/tīng 音乐/yīnyuè 很/hěn 放松/fàngsōng 。/', ko: '음악을 들으면 마음이 편해요.', en: 'Listening to music is relaxing.' },
      ],
    },
  ],
  day7: {
    title: { ko: '9주차 정리 시험', en: 'Week 9 review test' },
    theme: { ko: '주간 모의고사와 주말 대화', en: 'Weekly mock test and a weekend chat' },
  },
  mission: {
    title: { ko: '취미 이야기하기', en: 'Talking about hobbies' },
    steps: [
      { sp: '朋友', tok: '你/nǐ 喜欢/xǐhuan 什么/shénme ？/', ko: '무엇을 좋아해요?', en: 'What do you like?' },
      { choose: [
        { tok: '我/wǒ 喜欢/xǐhuan 音乐/yīnyuè 。/', ko: '저는 음악을 좋아해요.', en: 'I like music.', ok: true },
        { tok: '我/wǒ 去/qù 学校/xuéxiào 。/', ko: '저는 학교에 가요.', en: 'I go to school.' },
      ] },
      { sp: '朋友', tok: '你/nǐ 为什么/wèishénme 喜欢/xǐhuan 音乐/yīnyuè ？/', ko: '왜 음악을 좋아해요?', en: 'Why do you like music?' },
      { choose: [
        { tok: '因为/yīnwèi 我/wǒ 每天/měitiān 听/tīng 。/', ko: '매일 듣기 때문이에요.', en: 'Because I listen every day.', ok: true },
        { tok: '我/wǒ 七/qī 点/diǎn 起床/qǐchuáng 。/', ko: '저는 7시에 일어나요.', en: 'I get up at 7.' },
      ] },
      { sp: '朋友', tok: '好/hǎo ，/ 周末/zhōumò 我们/wǒmen 一起/yìqǐ 听/tīng 音乐/yīnyuè ！/', ko: '좋아요, 주말에 같이 음악 들어요!', en: "OK, let's listen to music together on the weekend!" },
      { choose: [
        { tok: '好/hǎo 的/de ！/', ko: '좋아요!', en: 'Sounds good!', ok: true },
        { tok: '我/wǒ 不/bù 会/huì 唱歌/chànggē 。/', ko: '저는 노래를 못해요.', en: "I can't sing." },
      ] },
      { sp: '朋友', tok: '再见/zàijiàn ！/', ko: '안녕히 가세요!', en: 'Goodbye!' },
    ],
  },
};
