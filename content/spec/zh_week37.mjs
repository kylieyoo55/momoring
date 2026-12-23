// Chinese week 37: weather and seasons - talking about the weather, clothes for the season and plans for a rainy day.
export default {
  "week": 37,
  "qBase": 5201,
  "weekTheme": { "ko": "날씨와 계절", "en": "Weather and seasons" },
  "grammar": {
    "text": {
      "ko": "很 + 형용사: 아주 ~해요. 要 + 동사: ~할 거예요 (계획). 下雨了: 비가 와요 (상황 변화 了).",
      "en": "很 + adjective: very ~. 要 + verb: going to ~ (plan). 下雨了: it is raining now (change with 了)."
    },
    "examples": ["zh-s37d2-1", "zh-s37d4-1"]
  },
  "days": [
    {
      "title": { "ko": "오늘 날씨 말하기", "en": "Talking about today's weather" },
      "words": [
        { "h": "天气", "syl": ["tiān", "qì"], "ko": "날씨", "en": "weather", "pos": "noun" },
        { "h": "热", "syl": ["rè"], "ko": "덥다", "en": "hot", "pos": "adj" },
        { "h": "冷", "syl": ["lěng"], "ko": "춥다", "en": "cold", "pos": "adj" },
        { "h": "下雨", "syl": ["xià", "yǔ"], "ko": "비가 오다", "en": "rain", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "今天/jīntiān 天气/tiānqì 很/hěn 好/hǎo 。/", "ko": "오늘 날씨가 좋아요.", "en": "The weather is nice today." },
        { "tok": "今天/jīntiān 很/hěn 热/rè 。/", "ko": "오늘 많이 더워요.", "en": "It is very hot today." },
        { "tok": "外面/wàimiàn 很/hěn 冷/lěng 。/", "ko": "밖이 많이 추워요.", "en": "It is very cold outside." },
        { "tok": "下雨/xiàyǔ 了/le 。/", "ko": "비가 와요.", "en": "It is raining." }
      ]
    },
    {
      "title": { "ko": "계절 이야기하기", "en": "Talking about the seasons" },
      "words": [
        { "h": "季节", "syl": ["jì", "jié"], "ko": "계절", "en": "season", "pos": "noun" },
        { "h": "春天", "syl": ["chūn", "tiān"], "ko": "봄", "en": "spring", "pos": "noun" },
        { "h": "夏天", "syl": ["xià", "tiān"], "ko": "여름", "en": "summer", "pos": "noun" },
        { "h": "最", "syl": ["zuì"], "ko": "가장", "en": "most", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "你/nǐ 喜欢/xǐhuan 什么/shénme 季节/jìjié ？/", "ko": "어떤 계절을 좋아해요?", "en": "Which season do you like?" },
        { "tok": "我/wǒ 最/zuì 喜欢/xǐhuan 春天/chūntiān 。/", "ko": "저는 봄을 가장 좋아해요.", "en": "I like spring the most." },
        { "tok": "夏天/xiàtiān 很/hěn 热/rè 。/", "ko": "여름은 많이 더워요.", "en": "Summer is very hot." },
        { "tok": "春天/chūntiān 的/de 天气/tiānqì 很/hěn 好/hǎo 。/", "ko": "봄 날씨는 좋아요.", "en": "The spring weather is nice." }
      ]
    },
    {
      "title": { "ko": "날씨에 맞는 옷 입기", "en": "Dressing for the weather" },
      "words": [
        { "h": "穿", "syl": ["chuān"], "ko": "입다", "en": "wear", "pos": "verb" },
        { "h": "外套", "syl": ["wài", "tào"], "ko": "겉옷, 코트", "en": "coat, jacket", "pos": "noun" },
        { "h": "雨伞", "syl": ["yǔ", "sǎn"], "ko": "우산", "en": "umbrella", "pos": "noun" },
        { "h": "带", "syl": ["dài"], "ko": "가지고 가다", "en": "bring", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "今天/jīntiān 冷/lěng ， 你/nǐ 要/yào 穿/chuān 外套/wàitào 。/", "ko": "오늘 추우니 코트를 입으세요.", "en": "It is cold today, so wear a coat." },
        { "tok": "你/nǐ 带/dài 雨伞/yǔsǎn 了/le 吗/ma ？/", "ko": "우산 챙겼어요?", "en": "Did you bring an umbrella?" },
        { "tok": "我/wǒ 没/méi 带/dài 雨伞/yǔsǎn 。/", "ko": "우산을 안 가져왔어요.", "en": "I did not bring an umbrella." },
        { "tok": "天气/tiānqì 很/hěn 热/rè ， 我/wǒ 不/bù 穿/chuān 外套/wàitào 。/", "ko": "날씨가 더워서 코트는 안 입어요.", "en": "It is hot, so I won't wear a coat." }
      ]
    },
    {
      "title": { "ko": "비 오는 날 계획", "en": "Plans for a rainy day" },
      "words": [
        { "h": "雨", "syl": ["yǔ"], "ko": "비", "en": "rain", "pos": "noun" },
        { "h": "室内", "syl": ["shì", "nèi"], "ko": "실내", "en": "indoors", "pos": "noun" },
        { "h": "回家", "syl": ["huí", "jiā"], "ko": "집에 가다", "en": "go home", "pos": "verb" },
        { "h": "等", "syl": ["děng"], "ko": "기다리다", "en": "wait", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "今天/jīntiān 下雨/xiàyǔ ， 我们/wǒmen 去/qù 室内/shìnèi 好/hǎo 吗/ma ？/", "ko": "비가 와서 실내로 갈래요?", "en": "It is raining, shall we go indoors?" },
        { "tok": "我/wǒ 要/yào 回家/huíjiā 。/", "ko": "저는 집에 갈 거예요.", "en": "I am going home." },
        { "tok": "我们/wǒmen 等/děng 一下/yíxià 。/", "ko": "조금 기다려요.", "en": "Let's wait a little." },
        { "tok": "下雨/xiàyǔ 了/le ， 你/nǐ 带/dài 伞/sǎn 了/le 吗/ma ？/", "ko": "비가 와요. 우산 챙겼어요?", "en": "It is raining. Did you bring an umbrella?" }
      ]
    },
    {
      "title": { "ko": "날씨 좋은 날 나들이", "en": "An outing on a nice day" },
      "words": [
        { "h": "晴", "syl": ["qíng"], "ko": "맑다", "en": "sunny, clear", "pos": "adj" },
        { "h": "风", "syl": ["fēng"], "ko": "바람", "en": "wind", "pos": "noun" },
        { "h": "出去", "syl": ["chū", "qu"], "ko": "나가다", "en": "go out", "pos": "verb" },
        { "h": "散步", "syl": ["sàn", "bù"], "ko": "산책하다", "en": "take a walk", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "今天/jīntiān 天/tiān 晴/qíng 了/le 。/", "ko": "오늘 날씨가 맑아요.", "en": "It is sunny today." },
        { "tok": "风/fēng 很/hěn 好/hǎo 。/", "ko": "바람이 시원해요.", "en": "The breeze is nice." },
        { "tok": "我们/wǒmen 出去/chūqu 散步/sànbù 好/hǎo 吗/ma ？/", "ko": "우리 산책하러 나갈래요?", "en": "Shall we go out for a walk?" },
        { "tok": "天气/tiānqì 这么/zhème 好/hǎo ， 我/wǒ 很/hěn 开心/kāixīn 。/", "ko": "날씨가 이렇게 좋아서 기뻐요.", "en": "The weather is so nice, I am happy." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "37주차 정리 시험", "en": "Week 37 review test" },
    "theme": { "ko": "주간 모의고사와 날씨 대화", "en": "Weekly mock test and a weather chat" }
  },
  "mission": {
    "title": { "ko": "날씨 확인하고 나들이 정하기", "en": "Checking the weather and planning an outing" },
    "steps": [
      { "sp": "朋友", "tok": "今天/jīntiān 天气/tiānqì 怎么样/zěnmeyàng ？/", "ko": "오늘 날씨 어때?", "en": "How is the weather today?" },
      { "choose": [
        { "tok": "今天/jīntiān 天/tiān 晴/qíng 了/le ， 很/hěn 好/hǎo 。/", "ko": "오늘 맑아, 좋아.", "en": "It is sunny today, it is nice.", "ok": true },
        { "tok": "我/wǒ 很/hěn 累/lèi 。/", "ko": "나 피곤해.", "en": "I am tired." }
      ] },
      { "sp": "朋友", "tok": "我们/wǒmen 出去/chūqu 散步/sànbù 好/hǎo 吗/ma ？/", "ko": "우리 산책 나갈래?", "en": "Shall we go out for a walk?" },
      { "choose": [
        { "tok": "好/hǎo 的/de 。/ 我/wǒ 要/yào 带/dài 雨伞/yǔsǎn 吗/ma ？/", "ko": "좋아. 우산도 가져갈까?", "en": "Sure. Should I bring an umbrella?", "ok": true },
        { "tok": "我/wǒ 不/bù 喝/hē 水/shuǐ 。/", "ko": "나는 물을 안 마셔.", "en": "I don't drink water." }
      ] }
    ]
  }
};
