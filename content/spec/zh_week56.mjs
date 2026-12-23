// Chinese week 56: giving opinions - what I think, agreeing and disagreeing, reasons, suggestions, deciding.
export default {
  "week": 56,
  "qBase": 7861,
  "weekTheme": { "ko": "의견 말하기", "en": "Sharing opinions" },
  "grammar": {
    "text": {
      "ko": "我认为 / 我觉得 + 문장: 제 생각엔 ~해요. 首先…然后…最后: 먼저… 그다음… 마지막으로…. 不过: 그런데, 다만.",
      "en": "我认为 / 我觉得 + clause: I think... 首先…然后…最后: first... then... finally. 不过: but, however."
    },
    "examples": ["zh-s56d1-2", "zh-s56d5-3"]
  },
  "days": [
    {
      "title": { "ko": "제 생각은요", "en": "What I think" },
      "words": [
        { "h": "认为", "syl": ["rèn", "wéi"], "ko": "~라고 생각하다", "en": "think, believe", "pos": "verb" },
        { "h": "看法", "syl": ["kàn", "fǎ"], "ko": "견해, 생각", "en": "view, opinion", "pos": "noun" },
        { "h": "想法", "syl": ["xiǎng", "fǎ"], "ko": "생각, 아이디어", "en": "idea, thought", "pos": "noun" },
        { "h": "关于", "syl": ["guān", "yú"], "ko": "~에 관해", "en": "about, regarding", "pos": "prep" }
      ],
      "sentences": [
        { "tok": "你/nǐ 有/yǒu 什么/shénme 看法/kànfǎ ？/", "ko": "어떻게 생각해요?", "en": "What's your view?" },
        { "tok": "我/wǒ 认为/rènwéi 这个/zhège 办法/bànfǎ 很/hěn 好/hǎo 。/", "ko": "제 생각엔 이 방법이 좋아요.", "en": "I think this is a good way." },
        { "tok": "这/zhè 是/shì 一个/yíge 好/hǎo 想法/xiǎngfǎ 。/", "ko": "그거 좋은 생각이에요.", "en": "That's a good idea." },
        { "tok": "关于/guānyú 这个/zhège 问题/wèntí ， 我/wǒ 想/xiǎng 说/shuō 几/jǐ 句/jù 。/", "ko": "이 문제에 관해 몇 마디 하고 싶어요.", "en": "I'd like to say a few words about this." }
      ]
    },
    {
      "title": { "ko": "찬성해요, 반대해요", "en": "For or against" },
      "words": [
        { "h": "同意", "syl": ["tóng", "yì"], "ko": "동의하다", "en": "agree", "pos": "verb" },
        { "h": "反对", "syl": ["fǎn", "duì"], "ko": "반대하다", "en": "oppose", "pos": "verb" },
        { "h": "支持", "syl": ["zhī", "chí"], "ko": "지지하다", "en": "support", "pos": "verb" },
        { "h": "错", "syl": ["cuò"], "ko": "틀리다", "en": "wrong", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "我/wǒ 同意/tóngyì 你/nǐ 的/de 看法/kànfǎ 。/", "ko": "당신 생각에 동의해요.", "en": "I agree with you." },
        { "tok": "我/wǒ 反对/fǎnduì 这个/zhège 计划/jìhuà 。/", "ko": "저는 이 계획에 반대해요.", "en": "I'm against this plan." },
        { "tok": "我/wǒ 支持/zhīchí 你/nǐ ！/", "ko": "당신을 응원해요!", "en": "I'm behind you!" },
        { "tok": "对不起/duìbuqǐ ， 是/shì 我/wǒ 错/cuò 了/le 。/", "ko": "미안해요, 제가 틀렸어요.", "en": "Sorry, I was wrong." }
      ]
    },
    {
      "title": { "ko": "이유가 뭐예요?", "en": "What's the reason?" },
      "words": [
        { "h": "原因", "syl": ["yuán", "yīn"], "ko": "원인, 이유", "en": "reason, cause", "pos": "noun" },
        { "h": "理由", "syl": ["lǐ", "yóu"], "ko": "이유, 근거", "en": "reason, grounds", "pos": "noun" },
        { "h": "有道理", "syl": ["yǒu", "dào", "lǐ"], "ko": "일리가 있다", "en": "make sense", "pos": "adj" },
        { "h": "比如", "syl": ["bǐ", "rú"], "ko": "예를 들면", "en": "for example", "pos": "conj" }
      ],
      "sentences": [
        { "tok": "你/nǐ 反对/fǎnduì 的/de 原因/yuányīn 是/shì 什么/shénme ？/", "ko": "반대하는 이유가 뭐예요?", "en": "Why are you against it?" },
        { "tok": "我/wǒ 有/yǒu 两/liǎng 个/ge 理由/lǐyóu 。/", "ko": "이유가 두 가지 있어요.", "en": "I have two reasons." },
        { "tok": "你/nǐ 说/shuō 得/de 很/hěn 有道理/yǒudàolǐ 。/", "ko": "말씀이 일리가 있네요.", "en": "What you say makes sense." },
        { "tok": "我/wǒ 喜欢/xǐhuan 运动/yùndòng ， 比如/bǐrú 跑步/pǎobù 和/hé 游泳/yóuyǒng 。/", "ko": "저는 운동을 좋아해요, 예를 들면 달리기랑 수영이요.", "en": "I like sports, like running and swimming." }
      ]
    },
    {
      "title": { "ko": "제안해요", "en": "Making suggestions" },
      "words": [
        { "h": "建议", "syl": ["jiàn", "yì"], "ko": "제안, 제안하다", "en": "suggest, suggestion", "pos": "verb" },
        { "h": "主意", "syl": ["zhǔ", "yi"], "ko": "아이디어, 생각", "en": "idea", "pos": "noun" },
        { "h": "讨论", "syl": ["tǎo", "lùn"], "ko": "토론하다, 의논하다", "en": "discuss", "pos": "verb" },
        { "h": "意见", "syl": ["yì", "jiàn"], "ko": "의견", "en": "opinion, view", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 建议/jiànyì 我们/wǒmen 坐/zuò 地铁/dìtiě 去/qù 。/", "ko": "지하철 타고 가는 걸 제안해요.", "en": "I suggest we take the subway." },
        { "tok": "好/hǎo 主意/zhǔyi ！/", "ko": "좋은 생각이에요!", "en": "Good idea!" },
        { "tok": "我们/wǒmen 讨论/tǎolùn 一下/yíxià 。/", "ko": "우리 좀 의논해 봐요.", "en": "Let's discuss it." },
        { "tok": "你/nǐ 有/yǒu 什么/shénme 意见/yìjiàn ？/", "ko": "어떤 의견 있어요?", "en": "What do you think?" }
      ]
    },
    {
      "title": { "ko": "결정했어요", "en": "We've decided" },
      "words": [
        { "h": "决定", "syl": ["jué", "dìng"], "ko": "결정하다", "en": "decide", "pos": "verb" },
        { "h": "首先", "syl": ["shǒu", "xiān"], "ko": "먼저, 우선", "en": "first of all", "pos": "adv" },
        { "h": "最后", "syl": ["zuì", "hòu"], "ko": "마지막으로", "en": "finally, last", "pos": "adv" },
        { "h": "不过", "syl": ["bú", "guò"], "ko": "그런데, 다만", "en": "but, however", "pos": "conj" }
      ],
      "sentences": [
        { "tok": "你/nǐ 决定/juédìng 了/le 吗/ma ？/", "ko": "결정했어요?", "en": "Have you decided?" },
        { "tok": "我/wǒ 决定/juédìng 去/qù 中国/Zhōngguó 学习/xuéxí 。/", "ko": "중국에 가서 공부하기로 결정했어요.", "en": "I've decided to go study in China." },
        { "tok": "首先/shǒuxiān 买/mǎi 票/piào ， 然后/ránhòu 订/dìng 酒店/jiǔdiàn ， 最后/zuìhòu 准备/zhǔnbèi 行李/xíngli 。/", "ko": "먼저 표를 사고, 그다음 호텔을 예약하고, 마지막으로 짐을 챙겨요.", "en": "First buy tickets, then book a hotel, and finally pack." },
        { "tok": "这个/zhège 主意/zhǔyi 很/hěn 好/hǎo ， 不过/búguò 有/yǒu 一点儿/yìdiǎnr 贵/guì 。/", "ko": "좋은 생각인데, 다만 좀 비싸요.", "en": "Good idea, but a bit pricey." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "56주차 정리 시험", "en": "Week 56 review test" },
    "theme": { "ko": "모의고사와 회의 대화", "en": "Mock test and a meeting chat" }
  },
  "mission": {
    "title": { "ko": "팀 회의에서 의견 말하기", "en": "Speaking up in a team meeting" },
    "steps": [
      { "sp": "经理", "tok": "关于/guānyú 这个/zhège 计划/jìhuà ， 你/nǐ 有/yǒu 什么/shénme 意见/yìjiàn ？/", "ko": "이 계획에 대해 어떤 의견 있어요?", "en": "What's your opinion on this plan?" },
      { "choose": [
        { "tok": "我/wǒ 认为/rènwéi 这个/zhège 计划/jìhuà 很/hěn 好/hǎo ， 不过/búguò 有/yǒu 一点儿/yìdiǎnr 贵/guì 。/", "ko": "좋은 계획 같은데, 다만 좀 비싸요.", "en": "I think it's a good plan, but a bit expensive.", "ok": true },
        { "tok": "对不起/duìbuqǐ ， 是/shì 我/wǒ 错/cuò 了/le 。/", "ko": "미안해요, 제가 틀렸어요.", "en": "Sorry, I was wrong." }
      ] },
      { "sp": "经理", "tok": "你/nǐ 说/shuō 得/de 有道理/yǒudàolǐ 。 你/nǐ 有/yǒu 什么/shénme 建议/jiànyì ？/", "ko": "일리 있네요. 어떤 제안이 있어요?", "en": "Good point. Any suggestions?" },
      { "choose": [
        { "tok": "我/wǒ 建议/jiànyì 我们/wǒmen 先/xiān 讨论/tǎolùn 一下/yíxià 价钱/jiàqián 。/", "ko": "먼저 가격부터 의논해 보는 걸 제안해요.", "en": "I suggest we discuss the price first.", "ok": true },
        { "tok": "我/wǒ 喜欢/xǐhuan 运动/yùndòng ， 比如/bǐrú 跑步/pǎobù 。/", "ko": "저는 운동 좋아해요, 예를 들면 달리기요.", "en": "I like sports, like running." }
      ] }
    ]
  }
};
