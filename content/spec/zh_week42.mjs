// Chinese week 42: feelings - saying how you feel, giving reasons, anger and fear, cheering someone up, apologising.
export default {
  "week": 42,
  "qBase": 5901,
  "weekTheme": { "ko": "감정과 기분", "en": "Feelings and moods" },
  "grammar": {
    "text": {
      "ko": "因为 A, 所以 B: A이기 때문에 B예요. 觉得 + 생각: ~라고 느껴요 / 생각해요.",
      "en": "因为 A, 所以 B: because A, so B. 觉得 + thought: feel / think that."
    },
    "examples": ["zh-s42d2-1", "zh-s42d1-3"]
  },
  "days": [
    {
      "title": { "ko": "오늘 기분 어때요?", "en": "How do you feel today?" },
      "words": [
        { "h": "心情", "syl": ["xīn", "qíng"], "ko": "기분", "en": "mood", "pos": "noun" },
        { "h": "开心", "syl": ["kāi", "xīn"], "ko": "즐겁다, 기쁘다", "en": "happy", "pos": "adj" },
        { "h": "难过", "syl": ["nán", "guò"], "ko": "슬프다", "en": "sad", "pos": "adj" },
        { "h": "觉得", "syl": ["jué", "de"], "ko": "느끼다, 생각하다", "en": "feel, think", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "你/nǐ 今天/jīntiān 心情/xīnqíng 怎么样/zěnmeyàng ？/", "ko": "오늘 기분 어때요?", "en": "How are you feeling today?" },
        { "tok": "我/wǒ 今天/jīntiān 很/hěn 开心/kāixīn 。/", "ko": "오늘 기분이 좋아요.", "en": "I'm happy today." },
        { "tok": "我/wǒ 觉得/juéde 有点儿/yǒudiǎnr 难过/nánguò 。/", "ko": "좀 슬퍼요.", "en": "I feel a little sad." },
        { "tok": "你/nǐ 为什么/wèishénme 难过/nánguò ？/", "ko": "왜 슬퍼요?", "en": "Why are you sad?" }
      ]
    },
    {
      "title": { "ko": "이유 말하기", "en": "Giving a reason" },
      "words": [
        { "h": "因为", "syl": ["yīn", "wèi"], "ko": "왜냐하면, ~때문에", "en": "because", "pos": "conj" },
        { "h": "所以", "syl": ["suǒ", "yǐ"], "ko": "그래서", "en": "so", "pos": "conj" },
        { "h": "担心", "syl": ["dān", "xīn"], "ko": "걱정하다", "en": "worry", "pos": "verb" },
        { "h": "问题", "syl": ["wèn", "tí"], "ko": "문제", "en": "problem, question", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "因为/yīnwèi 明天/míngtiān 有/yǒu 考试/kǎoshì ， 所以/suǒyǐ 我/wǒ 很/hěn 担心/dānxīn 。/", "ko": "내일 시험이 있어서 걱정돼요.", "en": "I'm worried because I have an exam tomorrow." },
        { "tok": "不/bú 要/yào 担心/dānxīn 。/", "ko": "걱정하지 마세요.", "en": "Don't worry." },
        { "tok": "我/wǒ 觉得/juéde 你/nǐ 没/méi 问题/wèntí 。/", "ko": "당신은 문제없을 것 같아요.", "en": "I think you'll be fine." },
        { "tok": "因为/yīnwèi 下雨/xiàyǔ ， 所以/suǒyǐ 我/wǒ 不/bù 去/qù 。/", "ko": "비가 와서 안 가요.", "en": "It's raining, so I'm not going." }
      ]
    },
    {
      "title": { "ko": "화나고 무서울 때", "en": "Angry and scared" },
      "words": [
        { "h": "生气", "syl": ["shēng", "qì"], "ko": "화내다", "en": "get angry", "pos": "verb" },
        { "h": "害怕", "syl": ["hài", "pà"], "ko": "무서워하다", "en": "be afraid", "pos": "verb" },
        { "h": "哭", "syl": ["kū"], "ko": "울다", "en": "cry", "pos": "verb" },
        { "h": "笑", "syl": ["xiào"], "ko": "웃다", "en": "laugh, smile", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "他/tā 为什么/wèishénme 生气/shēngqì ？/", "ko": "그는 왜 화났어요?", "en": "Why is he angry?" },
        { "tok": "我/wǒ 害怕/hàipà 狗/gǒu 。/", "ko": "저는 개가 무서워요.", "en": "I'm afraid of dogs." },
        { "tok": "孩子/háizi 在/zài 哭/kū 。/", "ko": "아이가 울고 있어요.", "en": "The child is crying." },
        { "tok": "她/tā 笑/xiào 了/le 。/", "ko": "그녀가 웃었어요.", "en": "She smiled." }
      ]
    },
    {
      "title": { "ko": "힘내요!", "en": "Cheer up!" },
      "words": [
        { "h": "加油", "syl": ["jiā", "yóu"], "ko": "힘내다, 파이팅", "en": "go for it, cheer up", "pos": "verb" },
        { "h": "一定", "syl": ["yí", "dìng"], "ko": "반드시, 꼭", "en": "surely, definitely", "pos": "adv" },
        { "h": "相信", "syl": ["xiāng", "xìn"], "ko": "믿다", "en": "believe", "pos": "verb" },
        { "h": "放心", "syl": ["fàng", "xīn"], "ko": "안심하다", "en": "don't worry, rest assured", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "加油/jiāyóu ！/ 你/nǐ 一定/yídìng 可以/kěyǐ 。/", "ko": "힘내요! 당신은 꼭 할 수 있어요.", "en": "Go for it! You can surely do it." },
        { "tok": "我/wǒ 相信/xiāngxìn 你/nǐ 。/", "ko": "당신을 믿어요.", "en": "I believe in you." },
        { "tok": "放心/fàngxīn ， 没/méi 问题/wèntí 。/", "ko": "걱정 마요, 문제없어요.", "en": "Don't worry, it's no problem." },
        { "tok": "谢谢/xièxie ， 我/wǒ 会/huì 加油/jiāyóu 的/de 。/", "ko": "고마워요, 힘낼게요.", "en": "Thanks, I'll do my best." }
      ]
    },
    {
      "title": { "ko": "고마움과 사과", "en": "Thanks and apologies" },
      "words": [
        { "h": "感谢", "syl": ["gǎn", "xiè"], "ko": "감사하다", "en": "thank, be grateful", "pos": "verb" },
        { "h": "关心", "syl": ["guān", "xīn"], "ko": "관심, 걱정해 주다", "en": "care, concern", "pos": "noun" },
        { "h": "抱歉", "syl": ["bào", "qiàn"], "ko": "미안하다", "en": "sorry", "pos": "adj" },
        { "h": "原谅", "syl": ["yuán", "liàng"], "ko": "용서하다", "en": "forgive", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "感谢/gǎnxiè 你/nǐ 的/de 关心/guānxīn 。/", "ko": "걱정해 줘서 고마워요.", "en": "Thank you for your concern." },
        { "tok": "很/hěn 抱歉/bàoqiàn ， 我/wǒ 来/lái 晚/wǎn 了/le 。/", "ko": "늦어서 정말 미안해요.", "en": "I'm very sorry I'm late." },
        { "tok": "请/qǐng 原谅/yuánliàng 我/wǒ 。/", "ko": "용서해 주세요.", "en": "Please forgive me." },
        { "tok": "没关系/méiguānxi ， 我/wǒ 不/bù 生气/shēngqì 。/", "ko": "괜찮아요, 화 안 났어요.", "en": "It's OK, I'm not angry." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "42주차 정리 시험", "en": "Week 42 review test" },
    "theme": { "ko": "모의고사와 위로 대화", "en": "Mock test and a comforting chat" }
  },
  "mission": {
    "title": { "ko": "걱정하는 친구 위로하기", "en": "Comforting a worried friend" },
    "steps": [
      { "sp": "朋友", "tok": "我/wǒ 今天/jīntiān 心情/xīnqíng 不/bù 好/hǎo 。/", "ko": "오늘 기분이 안 좋아.", "en": "I'm not in a good mood today." },
      { "choose": [
        { "tok": "你/nǐ 为什么/wèishénme 难过/nánguò ？/", "ko": "왜 슬퍼?", "en": "Why are you sad?", "ok": true },
        { "tok": "我/wǒ 害怕/hàipà 狗/gǒu 。/", "ko": "나는 개가 무서워.", "en": "I'm afraid of dogs." }
      ] },
      { "sp": "朋友", "tok": "因为/yīnwèi 明天/míngtiān 有/yǒu 考试/kǎoshì 。/", "ko": "내일 시험이 있어서.", "en": "Because I have an exam tomorrow." },
      { "choose": [
        { "tok": "放心/fàngxīn ， 你/nǐ 一定/yídìng 可以/kěyǐ 。/", "ko": "걱정 마, 넌 꼭 할 수 있어.", "en": "Don't worry, you can surely do it.", "ok": true },
        { "tok": "请/qǐng 原谅/yuánliàng 我/wǒ 。/", "ko": "용서해 줘.", "en": "Please forgive me." }
      ] }
    ]
  }
};
