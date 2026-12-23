// Chinese week 47: planning a trip - where to go, the schedule, museums, photos, visas.
export default {
  "week": 47,
  "qBase": 6601,
  "weekTheme": { "ko": "여행 계획", "en": "Planning a trip" },
  "grammar": {
    "text": {
      "ko": "打算 + 동사: ~할 계획이에요. 除了 A 以外, 还/也 B: A 말고도 B도 ~해요.",
      "en": "打算 + verb: plan to do. 除了 A 以外, 还/也 B: besides A, also B."
    },
    "examples": ["zh-s47d1-1", "zh-s47d5-3"]
  },
  "days": [
    {
      "title": { "ko": "어디로 갈까요?", "en": "Where shall we go?" },
      "words": [
        { "h": "打算", "syl": ["dǎ", "suàn"], "ko": "~할 계획이다", "en": "plan to", "pos": "verb" },
        { "h": "旅游", "syl": ["lǚ", "yóu"], "ko": "여행하다", "en": "travel, tour", "pos": "verb" },
        { "h": "长城", "syl": ["Cháng", "chéng"], "ko": "만리장성", "en": "the Great Wall", "pos": "name" },
        { "h": "地方", "syl": ["dì", "fang"], "ko": "곳, 장소", "en": "place", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "放假/fàngjià 的/de 时候/shíhou 你/nǐ 打算/dǎsuàn 去/qù 哪儿/nǎr ？/", "ko": "방학 때 어디 갈 계획이에요?", "en": "Where do you plan to go on holiday?" },
        { "tok": "我/wǒ 打算/dǎsuàn 去/qù 北京/Běijīng 旅游/lǚyóu 。/", "ko": "베이징으로 여행 갈 계획이에요.", "en": "I plan to travel to Beijing." },
        { "tok": "我/wǒ 想/xiǎng 去/qù 长城/Chángchéng 。/", "ko": "만리장성에 가 보고 싶어요.", "en": "I want to go to the Great Wall." },
        { "tok": "北京/Běijīng 有/yǒu 很/hěn 多/duō 有名/yǒumíng 的/de 地方/dìfang 。/", "ko": "베이징에는 유명한 곳이 많아요.", "en": "Beijing has lots of famous places." }
      ]
    },
    {
      "title": { "ko": "일정 짜기", "en": "Making a schedule" },
      "words": [
        { "h": "安排", "syl": ["ān", "pái"], "ko": "일정을 짜다, 계획", "en": "arrange, plan", "pos": "verb" },
        { "h": "景点", "syl": ["jǐng", "diǎn"], "ko": "관광지", "en": "tourist spot", "pos": "noun" },
        { "h": "门票", "syl": ["mén", "piào"], "ko": "입장권", "en": "admission ticket", "pos": "noun" },
        { "h": "好玩", "syl": ["hǎo", "wán"], "ko": "재미있다", "en": "fun", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "我们/wǒmen 安排/ānpái 一下/yíxià 。/", "ko": "우리 일정 좀 짜 봐요.", "en": "Let's plan it out." },
        { "tok": "明天/míngtiān 去/qù 哪个/nǎge 景点/jǐngdiǎn ？/", "ko": "내일은 어느 관광지에 가요?", "en": "Which sight are we going to tomorrow?" },
        { "tok": "门票/ménpiào 多少/duōshao 钱/qián ？/", "ko": "입장권은 얼마예요?", "en": "How much is the admission ticket?" },
        { "tok": "那儿/nàr 非常/fēicháng 好玩/hǎowán 。/", "ko": "거기 정말 재미있어요.", "en": "It's really fun there." }
      ]
    },
    {
      "title": { "ko": "박물관 구경", "en": "At the museum" },
      "words": [
        { "h": "博物馆", "syl": ["bó", "wù", "guǎn"], "ko": "박물관", "en": "museum", "pos": "noun" },
        { "h": "历史", "syl": ["lì", "shǐ"], "ko": "역사", "en": "history", "pos": "noun" },
        { "h": "了解", "syl": ["liǎo", "jiě"], "ko": "알다, 이해하다", "en": "understand, learn about", "pos": "verb" },
        { "h": "导游", "syl": ["dǎo", "yóu"], "ko": "가이드", "en": "tour guide", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我们/wǒmen 去/qù 参观/cānguān 博物馆/bówùguǎn 。/", "ko": "우리 박물관 구경하러 가요.", "en": "Let's visit the museum." },
        { "tok": "我/wǒ 想/xiǎng 了解/liǎojiě 中国/Zhōngguó 的/de 历史/lìshǐ 。/", "ko": "중국 역사를 알고 싶어요.", "en": "I want to learn about Chinese history." },
        { "tok": "导游/dǎoyóu 介绍/jièshào 得/de 很/hěn 好/hǎo 。/", "ko": "가이드가 설명을 잘해요.", "en": "The guide explains really well." },
        { "tok": "这个/zhège 城市/chéngshì 的/de 历史/lìshǐ 很/hěn 长/cháng 。/", "ko": "이 도시는 역사가 길어요.", "en": "This city has a long history." }
      ]
    },
    {
      "title": { "ko": "사진 찍어요", "en": "Taking photos" },
      "words": [
        { "h": "拍照", "syl": ["pāi", "zhào"], "ko": "사진을 찍다", "en": "take photos", "pos": "verb" },
        { "h": "海边", "syl": ["hǎi", "biān"], "ko": "해변", "en": "seaside, beach", "pos": "noun" },
        { "h": "爬山", "syl": ["pá", "shān"], "ko": "등산하다", "en": "climb a mountain", "pos": "verb" },
        { "h": "回来", "syl": ["huí", "lái"], "ko": "돌아오다", "en": "come back", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "这儿/zhèr 可以/kěyǐ 拍照/pāizhào 吗/ma ？/", "ko": "여기서 사진 찍어도 돼요?", "en": "Can I take photos here?" },
        { "tok": "我们/wǒmen 去/qù 海边/hǎibiān 拍照/pāizhào 。/", "ko": "해변에 가서 사진 찍어요.", "en": "Let's take photos at the beach." },
        { "tok": "明天/míngtiān 早上/zǎoshang 去/qù 爬山/páshān 。/", "ko": "내일 아침에 등산 가요.", "en": "We're climbing a mountain tomorrow morning." },
        { "tok": "你/nǐ 什么/shénme 时候/shíhou 回来/huílái ？/", "ko": "언제 돌아와요?", "en": "When are you coming back?" }
      ]
    },
    {
      "title": { "ko": "여행 준비물", "en": "Getting ready" },
      "words": [
        { "h": "签证", "syl": ["qiān", "zhèng"], "ko": "비자", "en": "visa", "pos": "noun" },
        { "h": "除了", "syl": ["chú", "le"], "ko": "~말고, ~외에", "en": "besides, except", "pos": "prep" },
        { "h": "以外", "syl": ["yǐ", "wài"], "ko": "~이외", "en": "apart from", "pos": "noun" },
        { "h": "外国", "syl": ["wài", "guó"], "ko": "외국", "en": "foreign country", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "去/qù 中国/Zhōngguó 需要/xūyào 签证/qiānzhèng 吗/ma ？/", "ko": "중국 가려면 비자가 필요해요?", "en": "Do I need a visa for China?" },
        { "tok": "我/wǒ 已经/yǐjīng 办/bàn 好/hǎo 签证/qiānzhèng 了/le 。/", "ko": "비자는 이미 받았어요.", "en": "I've already got my visa." },
        { "tok": "除了/chúle 护照/hùzhào 以外/yǐwài ， 还/hái 要/yào 带/dài 什么/shénme ？/", "ko": "여권 말고 또 뭘 챙겨야 해요?", "en": "Besides the passport, what else should I bring?" },
        { "tok": "我/wǒ 没/méi 去/qù 过/guo 外国/wàiguó 。/", "ko": "저는 외국에 가 본 적이 없어요.", "en": "I've never been abroad." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "47주차 정리 시험", "en": "Week 47 review test" },
    "theme": { "ko": "모의고사와 여행 계획 대화", "en": "Mock test and a trip-planning chat" }
  },
  "mission": {
    "title": { "ko": "친구와 여행 계획 세우기", "en": "Planning a trip with a friend" },
    "steps": [
      { "sp": "朋友", "tok": "放假/fàngjià 的/de 时候/shíhou 你/nǐ 打算/dǎsuàn 做/zuò 什么/shénme ？/", "ko": "방학 때 뭐 할 계획이야?", "en": "What are you planning for the holiday?" },
      { "choose": [
        { "tok": "我/wǒ 打算/dǎsuàn 去/qù 北京/Běijīng 旅游/lǚyóu 。/", "ko": "베이징으로 여행 갈 계획이야.", "en": "I plan to travel to Beijing.", "ok": true },
        { "tok": "门票/ménpiào 多少/duōshao 钱/qián ？/", "ko": "입장권 얼마야?", "en": "How much is the ticket?" }
      ] },
      { "sp": "朋友", "tok": "除了/chúle 长城/Chángchéng 以外/yǐwài ， 你/nǐ 还/hái 想/xiǎng 去/qù 哪儿/nǎr ？/", "ko": "만리장성 말고 또 어디 가고 싶어?", "en": "Besides the Great Wall, where else do you want to go?" },
      { "choose": [
        { "tok": "我/wǒ 还/hái 想/xiǎng 去/qù 博物馆/bówùguǎn 。/", "ko": "박물관에도 가고 싶어.", "en": "I also want to go to the museum.", "ok": true },
        { "tok": "我/wǒ 已经/yǐjīng 回来/huílái 了/le 。/", "ko": "벌써 돌아왔어.", "en": "I'm already back." }
      ] }
    ]
  }
};
