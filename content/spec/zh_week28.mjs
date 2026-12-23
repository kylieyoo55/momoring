// Chinese week 28: clothes, colours, sizes and prices at a shop.
export default {
  "week": 28,
  "qBase": 3941,
  "weekTheme": { "ko": "옷과 색깔", "en": "Clothes and colours" },
  "grammar": {
    "text": {
      "ko": "是 + 색깔 + 的: ~색이에요. 这件衣服是红色的 (이 옷은 빨간색이에요). 比较 + 형용사: 비교적 ~해요.",
      "en": "是 + colour + 的: it is ~ coloured. 这件衣服是红色的 (This piece of clothing is red). 比较 + adjective: rather ~."
    },
    "examples": ["zh-s28d1-1", "zh-s28d2-1"]
  },
  "days": [
    {
      "title": { "ko": "색깔 말하기", "en": "Naming colours" },
      "words": [
        { "h": "颜色", "syl": ["yán", "sè"], "ko": "색깔", "en": "colour", "pos": "noun" },
        { "h": "红色", "syl": ["hóng", "sè"], "ko": "빨간색", "en": "red", "pos": "noun" },
        { "h": "白色", "syl": ["bái", "sè"], "ko": "흰색", "en": "white", "pos": "noun" },
        { "h": "黑色", "syl": ["hēi", "sè"], "ko": "검은색", "en": "black", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "你/nǐ 喜欢/xǐhuan 什么/shénme 颜色/yánsè ？/", "ko": "무슨 색을 좋아해요?", "en": "What colour do you like?" },
        { "tok": "我/wǒ 喜欢/xǐhuan 红色/hóngsè 。/", "ko": "저는 빨간색을 좋아해요.", "en": "I like red." },
        { "tok": "这/zhè 件/jiàn 衣服/yīfu 是/shì 白色/báisè 的/de 。/", "ko": "이 옷은 흰색이에요.", "en": "This piece of clothing is white." },
        { "tok": "黑色/hēisè 的/de 很/hěn 好看/hǎokàn 。/", "ko": "검은색이 아주 예뻐요.", "en": "The black one is very nice." }
      ]
    },
    {
      "title": { "ko": "옷 입어 보기", "en": "Trying clothes on" },
      "words": [
        { "h": "漂亮", "syl": ["piào", "liang"], "ko": "예쁘다", "en": "pretty", "pos": "adj" },
        { "h": "试", "syl": ["shì"], "ko": "입어 보다", "en": "try on", "pos": "verb" },
        { "h": "合适", "syl": ["hé", "shì"], "ko": "알맞다", "en": "suitable", "pos": "adj" },
        { "h": "穿", "syl": ["chuān"], "ko": "입다", "en": "wear", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "这/zhè 件/jiàn 衣服/yīfu 很/hěn 漂亮/piàoliang 。/", "ko": "이 옷은 아주 예뻐요.", "en": "This piece of clothing is very pretty." },
        { "tok": "我/wǒ 试/shì 一下/yíxià 吗/ma ？/", "ko": "입어 봐도 돼요?", "en": "May I try it on?" },
        { "tok": "这/zhè 件/jiàn 很/hěn 合适/héshì 。/", "ko": "이건 잘 맞아요.", "en": "This one fits well." },
        { "tok": "我/wǒ 穿/chuān 这/zhè 件/jiàn 。/", "ko": "이걸 입을게요.", "en": "I'll wear this one." }
      ]
    },
    {
      "title": { "ko": "사이즈 말하기", "en": "Talking about size" },
      "words": [
        { "h": "小", "syl": ["xiǎo"], "ko": "작다", "en": "small", "pos": "adj" },
        { "h": "长", "syl": ["cháng"], "ko": "길다", "en": "long", "pos": "adj" },
        { "h": "短", "syl": ["duǎn"], "ko": "짧다", "en": "short", "pos": "adj" },
        { "h": "一点", "syl": ["yì", "diǎn"], "ko": "조금", "en": "a little", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "有/yǒu 大/dà 一点/yìdiǎn 的/de 吗/ma ？/", "ko": "조금 큰 것 있어요?", "en": "Do you have a slightly bigger one?" },
        { "tok": "这/zhè 件/jiàn 太/tài 小/xiǎo 了/le 。/", "ko": "이건 너무 작아요.", "en": "This one is too small." },
        { "tok": "这/zhè 件/jiàn 太/tài 长/cháng 。/", "ko": "이건 너무 길어요.", "en": "This one is too long." },
        { "tok": "有/yǒu 短/duǎn 一点/yìdiǎn 的/de 吗/ma ？/", "ko": "조금 짧은 것 있어요?", "en": "Do you have a slightly shorter one?" }
      ]
    },
    {
      "title": { "ko": "가격 흥정하기", "en": "Asking about the price" },
      "words": [
        { "h": "打折", "syl": ["dǎ", "zhé"], "ko": "할인하다", "en": "give a discount", "pos": "verb" },
        { "h": "比较", "syl": ["bǐ", "jiào"], "ko": "비교적", "en": "rather", "pos": "adv" },
        { "h": "贵", "syl": ["guì"], "ko": "비싸다", "en": "expensive", "pos": "adj" },
        { "h": "便宜", "syl": ["pián", "yi"], "ko": "싸다", "en": "cheap", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "这/zhè 件/jiàn 打折/dǎzhé 吗/ma ？/", "ko": "이건 할인하나요?", "en": "Is this one on sale?" },
        { "tok": "这/zhè 个/gè 比较/bǐjiào 贵/guì 。/", "ko": "이건 비교적 비싸요.", "en": "This one is rather expensive." },
        { "tok": "太/tài 贵/guì 了/le ，/ 便宜/piányi 一点/yìdiǎn 好/hǎo 吗/ma ？/", "ko": "너무 비싸요, 조금 싸게 해 주실래요?", "en": "It's too expensive, can you make it a little cheaper?" },
        { "tok": "那/nà 个/gè 比较/bǐjiào 便宜/piányi 。/", "ko": "저건 비교적 싸요.", "en": "That one is rather cheap." }
      ]
    },
    {
      "title": { "ko": "선물 고르기", "en": "Choosing a gift" },
      "words": [
        { "h": "礼物", "syl": ["lǐ", "wù"], "ko": "선물", "en": "gift", "pos": "noun" },
        { "h": "送", "syl": ["sòng"], "ko": "선물하다, 보내다", "en": "give (as a gift)", "pos": "verb" },
        { "h": "生日", "syl": ["shēng", "rì"], "ko": "생일", "en": "birthday", "pos": "noun" },
        { "h": "快乐", "syl": ["kuài", "lè"], "ko": "즐겁다", "en": "happy", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "这/zhè 是/shì 送/sòng 你/nǐ 的/de 礼物/lǐwù 。/", "ko": "이건 당신에게 드리는 선물이에요.", "en": "This is a gift for you." },
        { "tok": "生日/shēngrì 快乐/kuàilè ！/", "ko": "생일 축하해요!", "en": "Happy birthday!" },
        { "tok": "你/nǐ 喜欢/xǐhuan 吗/ma ？/", "ko": "마음에 드세요?", "en": "Do you like it?" },
        { "tok": "谢谢/xièxie 你/nǐ 的/de 礼物/lǐwù 。/", "ko": "선물 고마워요.", "en": "Thank you for the gift." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "28주차 정리 시험", "en": "Week 28 review test" },
    "theme": { "ko": "주간 모의고사와 쇼핑 대화", "en": "Weekly mock test and a shopping chat" }
  },
  "mission": {
    "title": { "ko": "옷 가게에서 고르기", "en": "Choosing clothes in a shop" },
    "steps": [
      { "sp": "店员", "tok": "你/nǐ 喜欢/xǐhuan 什么/shénme 颜色/yánsè ？/", "ko": "어떤 색을 좋아하세요?", "en": "What colour do you like?" },
      { "choose": [
        { "tok": "我/wǒ 喜欢/xǐhuan 红色/hóngsè 。/", "ko": "저는 빨간색이 좋아요.", "en": "I like red.", "ok": true },
        { "tok": "我/wǒ 不/bù 喝/hē 水/shuǐ 。/", "ko": "저는 물을 안 마셔요.", "en": "I don't drink water." }
      ] },
      { "sp": "店员", "tok": "这/zhè 件/jiàn 很/hěn 漂亮/piàoliang 。/", "ko": "이 옷 정말 예뻐요.", "en": "This one is very pretty." },
      { "choose": [
        { "tok": "我/wǒ 想/xiǎng 试/shì 一下/yíxià 。/", "ko": "입어 보고 싶어요.", "en": "I want to try it on.", "ok": true },
        { "tok": "我/wǒ 很/hěn 忙/máng 。/", "ko": "저는 바빠요.", "en": "I am busy." }
      ] },
      { "sp": "店员", "tok": "这/zhè 件/jiàn 打折/dǎzhé 。/", "ko": "이건 할인이에요.", "en": "This one is on sale." },
      { "choose": [
        { "tok": "便宜/piányi 一点/yìdiǎn 好/hǎo 吗/ma ？/", "ko": "조금 싸게 해 주실래요?", "en": "Can it be a little cheaper?", "ok": true },
        { "tok": "我/wǒ 很/hěn 好/hǎo 。/", "ko": "저는 잘 지내요.", "en": "I am fine." }
      ] },
      { "sp": "店员", "tok": "谢谢/xièxie ！/ 再见/zàijiàn ！/", "ko": "감사합니다! 안녕히 가세요!", "en": "Thank you! Goodbye!" }
    ]
  }
};
