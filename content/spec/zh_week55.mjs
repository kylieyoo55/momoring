// Chinese week 55: shopping online - ordering, parcels, discounts, returns, reviews.
export default {
  "week": 55,
  "qBase": 7721,
  "weekTheme": { "ko": "온라인 쇼핑", "en": "Shopping online" },
  "grammar": {
    "text": {
      "ko": "是 + 언제/어디서/어떻게 + 동사 + 的: 이미 한 일을 강조해요(我是在网上买的). 给 + 사람 + 동사: ~에게 ~해 주다.",
      "en": "是 + when/where/how + verb + 的: stresses details of something already done (我是在网上买的). 给 + person + verb: do something for someone."
    },
    "examples": ["zh-s55d1-2", "zh-s55d2-3"]
  },
  "days": [
    {
      "title": { "ko": "인터넷으로 사요", "en": "Buying online" },
      "words": [
        { "h": "网上", "syl": ["wǎng", "shàng"], "ko": "인터넷에서", "en": "online", "pos": "noun" },
        { "h": "购物", "syl": ["gòu", "wù"], "ko": "쇼핑하다", "en": "shop", "pos": "verb" },
        { "h": "订单", "syl": ["dìng", "dān"], "ko": "주문서, 주문", "en": "order", "pos": "noun" },
        { "h": "付款", "syl": ["fù", "kuǎn"], "ko": "결제하다", "en": "pay", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 喜欢/xǐhuan 在/zài 网上/wǎngshàng 购物/gòuwù 。/", "ko": "저는 인터넷 쇼핑을 좋아해요.", "en": "I like shopping online." },
        { "tok": "这/zhè 件/jiàn 衣服/yīfu 是/shì 在/zài 网上/wǎngshàng 买/mǎi 的/de 。/", "ko": "이 옷은 인터넷에서 산 거예요.", "en": "I bought this top online." },
        { "tok": "我/wǒ 的/de 订单/dìngdān 还/hái 没/méi 到/dào 。/", "ko": "제 주문이 아직 안 왔어요.", "en": "My order hasn't arrived yet." },
        { "tok": "可以/kěyǐ 用/yòng 微信/Wēixìn 付款/fùkuǎn 吗/ma ？/", "ko": "위챗으로 결제할 수 있어요?", "en": "Can I pay with WeChat?" }
      ]
    },
    {
      "title": { "ko": "택배 왔어요", "en": "A parcel has come" },
      "words": [
        { "h": "快递", "syl": ["kuài", "dì"], "ko": "택배", "en": "express delivery", "pos": "noun" },
        { "h": "包裹", "syl": ["bāo", "guǒ"], "ko": "소포", "en": "parcel", "pos": "noun" },
        { "h": "寄", "syl": ["jì"], "ko": "부치다, 보내다", "en": "send (by post)", "pos": "verb" },
        { "h": "盒子", "syl": ["hé", "zi"], "ko": "상자", "en": "box", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "你/nǐ 的/de 快递/kuàidì 到/dào 了/le 。/", "ko": "택배 왔어요.", "en": "Your delivery is here." },
        { "tok": "这个/zhège 包裹/bāoguǒ 是/shì 谁/shéi 寄/jì 的/de ？/", "ko": "이 소포는 누가 보낸 거예요?", "en": "Who sent this parcel?" },
        { "tok": "妈妈/māma 给/gěi 我/wǒ 寄/jì 了/le 很/hěn 多/duō 吃/chī 的/de 。/", "ko": "엄마가 먹을 걸 잔뜩 보내 주셨어요.", "en": "Mum sent me lots of food." },
        { "tok": "盒子/hézi 里/li 是/shì 什么/shénme ？/", "ko": "상자 안에 뭐가 있어요?", "en": "What's in the box?" }
      ]
    },
    {
      "title": { "ko": "할인 받기", "en": "Getting a deal" },
      "words": [
        { "h": "优惠", "syl": ["yōu", "huì"], "ko": "할인, 혜택", "en": "discount, deal", "pos": "noun" },
        { "h": "运费", "syl": ["yùn", "fèi"], "ko": "배송비", "en": "shipping fee", "pos": "noun" },
        { "h": "价钱", "syl": ["jià", "qián"], "ko": "가격", "en": "price", "pos": "noun" },
        { "h": "品牌", "syl": ["pǐn", "pái"], "ko": "브랜드", "en": "brand", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "今天/jīntiān 有/yǒu 优惠/yōuhuì 吗/ma ？/", "ko": "오늘 할인 있어요?", "en": "Any deals today?" },
        { "tok": "运费/yùnfèi 是/shì 免费/miǎnfèi 的/de 。/", "ko": "배송비는 무료예요.", "en": "Shipping is free." },
        { "tok": "网上/wǎngshàng 的/de 价钱/jiàqián 比较/bǐjiào 便宜/piányi 。/", "ko": "인터넷 가격이 비교적 싸요.", "en": "Prices online are cheaper." },
        { "tok": "这个/zhège 品牌/pǐnpái 很/hěn 有名/yǒumíng 。/", "ko": "이 브랜드는 유명해요.", "en": "This brand is famous." }
      ]
    },
    {
      "title": { "ko": "반품하기", "en": "Returns" },
      "words": [
        { "h": "退货", "syl": ["tuì", "huò"], "ko": "반품하다", "en": "return goods", "pos": "verb" },
        { "h": "换货", "syl": ["huàn", "huò"], "ko": "교환하다", "en": "exchange goods", "pos": "verb" },
        { "h": "尺寸", "syl": ["chǐ", "cùn"], "ko": "사이즈", "en": "size", "pos": "noun" },
        { "h": "联系", "syl": ["lián", "xì"], "ko": "연락하다", "en": "contact", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "衣服/yīfu 的/de 尺寸/chǐcùn 不/bù 合适/héshì 。/", "ko": "옷 사이즈가 안 맞아요.", "en": "The size doesn't fit." },
        { "tok": "我/wǒ 想/xiǎng 换货/huànhuò ， 换/huàn 一个/yíge 大/dà 号/hào 的/de 。/", "ko": "큰 사이즈로 교환하고 싶어요.", "en": "I'd like to exchange it for a bigger size." },
        { "tok": "东西/dōngxi 坏/huài 了/le ， 我/wǒ 要/yào 退货/tuìhuò 。/", "ko": "물건이 망가져서 반품할래요.", "en": "It's broken, I want to return it." },
        { "tok": "我/wǒ 怎么/zěnme 联系/liánxì 你们/nǐmen ？/", "ko": "어떻게 연락하면 돼요?", "en": "How can I contact you?" }
      ]
    },
    {
      "title": { "ko": "후기 남기기", "en": "Leaving a review" },
      "words": [
        { "h": "评价", "syl": ["píng", "jià"], "ko": "평가, 후기", "en": "review, rating", "pos": "noun" },
        { "h": "客服", "syl": ["kè", "fú"], "ko": "고객 센터", "en": "customer service", "pos": "noun" },
        { "h": "商品", "syl": ["shāng", "pǐn"], "ko": "상품", "en": "goods, product", "pos": "noun" },
        { "h": "假", "syl": ["jiǎ"], "ko": "가짜이다", "en": "fake", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "买/mǎi 以前/yǐqián 先/xiān 看/kàn 评价/píngjià 。/", "ko": "사기 전에 먼저 후기를 봐요.", "en": "Read the reviews before you buy." },
        { "tok": "这个/zhège 商品/shāngpǐn 的/de 评价/píngjià 很/hěn 好/hǎo 。/", "ko": "이 상품은 후기가 좋아요.", "en": "This product has good reviews." },
        { "tok": "有/yǒu 问题/wèntí 可以/kěyǐ 问/wèn 客服/kèfú 。/", "ko": "문제가 있으면 고객 센터에 물어보세요.", "en": "Ask customer service if there's a problem." },
        { "tok": "这/zhè 是/shì 真/zhēn 的/de 还是/háishi 假/jiǎ 的/de ？/", "ko": "이거 진짜예요, 가짜예요?", "en": "Is this real or fake?" }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "55주차 정리 시험", "en": "Week 55 review test" },
    "theme": { "ko": "모의고사와 고객 센터 대화", "en": "Mock test and a customer-service chat" }
  },
  "mission": {
    "title": { "ko": "고객 센터에 교환 요청하기", "en": "Asking customer service for an exchange" },
    "steps": [
      { "sp": "客服", "tok": "你好/nǐhǎo ， 有/yǒu 什么/shénme 可以/kěyǐ 帮/bāng 你/nǐ ？/", "ko": "안녕하세요, 무엇을 도와드릴까요?", "en": "Hello, how can I help?" },
      { "choose": [
        { "tok": "衣服/yīfu 的/de 尺寸/chǐcùn 不/bù 合适/héshì ， 我/wǒ 想/xiǎng 换货/huànhuò 。/", "ko": "옷 사이즈가 안 맞아서 교환하고 싶어요.", "en": "The size doesn't fit; I'd like an exchange.", "ok": true },
        { "tok": "这个/zhège 品牌/pǐnpái 很/hěn 有名/yǒumíng 。/", "ko": "이 브랜드 유명해요.", "en": "This brand is famous." }
      ] },
      { "sp": "客服", "tok": "好/hǎo 的/de ， 请/qǐng 把/bǎ 衣服/yīfu 寄/jì 回来/huílái 。 运费/yùnfèi 是/shì 免费/miǎnfèi 的/de 。/", "ko": "네, 옷을 다시 보내 주세요. 배송비는 무료예요.", "en": "OK, please send it back. Shipping is free." },
      { "choose": [
        { "tok": "太/tài 好/hǎo 了/le ， 谢谢/xièxie ！/", "ko": "잘됐네요, 감사해요!", "en": "Great, thank you!", "ok": true },
        { "tok": "盒子/hézi 里/li 是/shì 什么/shénme ？/", "ko": "상자 안에 뭐가 있어요?", "en": "What's in the box?" }
      ] }
    ]
  }
};
