// Chinese week 87: food delivery - ordering takeaway, special requests, the rider, coupons and refunds, reviews.
export default {
  "week": 87,
  "qBase": 12201,
  "weekTheme": { "ko": "배달 음식", "en": "Food delivery" },
  "grammar": {
    "text": {
      "ko": "동사 + 错: 잘못 ~했어요 (送错了 / 点错了). 要是…就…: 만약 ~하면 ~해요 (要是太晚了，就点外卖). 满 A 减 B: A 이상이면 B 할인 (满一百减二十).",
      "en": "Verb + 错: do wrongly (送错了). 要是…就…: if… then… (要是太晚了，就点外卖). 满A减B: spend A, get B off."
    },
    "examples": ["zh-s87d3-4", "zh-s87d1-2", "zh-s87d4-2"]
  },
  "days": [
    {
      "title": { "ko": "배달 시키기", "en": "Ordering takeaway" },
      "words": [
        { "h": "外卖", "syl": ["wài", "mài"], "ko": "배달 음식", "en": "takeaway, delivery food", "pos": "noun" },
        { "h": "点外卖", "syl": ["diǎn", "wài", "mài"], "ko": "배달을 시키다", "en": "order takeaway", "pos": "verb" },
        { "h": "平台", "syl": ["píng", "tái"], "ko": "플랫폼, 앱", "en": "platform", "pos": "noun" },
        { "h": "商家", "syl": ["shāng", "jiā"], "ko": "가게, 판매자", "en": "seller, shop", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "今天/jīntiān 太/tài 累/lèi 了/le ， 我们/wǒmen 吃/chī 外卖/wàimài 。/", "ko": "오늘 너무 피곤하니까 배달 음식 먹자.", "en": "I'm so tired — let's get takeaway." },
        { "tok": "要是/yàoshi 下班/xiàbān 太/tài 晚/wǎn ， 我/wǒ 就/jiù 点外卖/diǎnwàimài 。/", "ko": "퇴근이 너무 늦으면 배달을 시켜요.", "en": "If I finish work late, I order takeaway." },
        { "tok": "中国/Zhōngguó 有/yǒu 很/hěn 多/duō 外卖/wàimài 平台/píngtái 。/", "ko": "중국에는 배달 앱이 많아요.", "en": "China has lots of delivery platforms." },
        { "tok": "这/zhè 家/jiā 商家/shāngjiā 的/de 评价/píngjià 很/hěn 好/hǎo 。/", "ko": "이 가게는 평점이 아주 좋아요.", "en": "This shop has great reviews." }
      ]
    },
    {
      "title": { "ko": "요청사항 쓰기", "en": "Special requests" },
      "words": [
        { "h": "备注", "syl": ["bèi", "zhù"], "ko": "요청사항, 메모", "en": "note, remark", "pos": "noun" },
        { "h": "少放", "syl": ["shǎo", "fàng"], "ko": "조금만 넣다", "en": "put in less", "pos": "verb" },
        { "h": "多放", "syl": ["duō", "fàng"], "ko": "많이 넣다", "en": "put in more", "pos": "verb" },
        { "h": "餐具", "syl": ["cān", "jù"], "ko": "수저, 식기", "en": "cutlery", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "你/nǐ 可以/kěyǐ 在/zài 备注/bèizhù 里/lǐ 写/xiě 要求/yāoqiú 。/", "ko": "요청사항 칸에 원하는 걸 쓸 수 있어요.", "en": "You can write requests in the notes." },
        { "tok": "我/wǒ 不/bù 能/néng 吃/chī 辣/là ， 请/qǐng 少放/shǎofàng 一点儿/yìdiǎnr 辣/là 。/", "ko": "매운 걸 못 먹으니 덜 맵게 해 주세요.", "en": "I can't eat spicy food — less spicy, please." },
        { "tok": "请/qǐng 多放/duōfàng 一点儿/yìdiǎnr 香菜/xiāngcài 。/", "ko": "고수를 좀 많이 넣어 주세요.", "en": "Extra coriander, please." },
        { "tok": "在/zài 家/jiā 吃/chī ， 不/bú 要/yào 餐具/cānjù 。/", "ko": "집에서 먹으니까 수저는 필요 없어요.", "en": "Eating at home — no cutlery needed." }
      ]
    },
    {
      "title": { "ko": "배달 기사님", "en": "The delivery rider" },
      "words": [
        { "h": "骑手", "syl": ["qí", "shǒu"], "ko": "배달 기사", "en": "delivery rider", "pos": "noun" },
        { "h": "送餐", "syl": ["sòng", "cān"], "ko": "음식을 배달하다", "en": "deliver food", "pos": "verb" },
        { "h": "配送", "syl": ["pèi", "sòng"], "ko": "배송하다", "en": "deliver", "pos": "verb" },
        { "h": "洒", "syl": ["sǎ"], "ko": "엎지르다, 쏟다", "en": "spill", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "骑手/qíshǒu 说/shuō 十/shí 分钟/fēnzhōng 以后/yǐhòu 到/dào 。/", "ko": "배달 기사님이 10분 뒤에 도착한대요.", "en": "The rider says he'll arrive in ten minutes." },
        { "tok": "下雨/xiàyǔ 天/tiān 送餐/sòngcān 很/hěn 辛苦/xīnkǔ 。/", "ko": "비 오는 날 배달은 정말 고생스러워요.", "en": "Delivering in the rain is hard work." },
        { "tok": "这/zhè 家/jiā 店/diàn 配送/pèisòng 很/hěn 快/kuài 。/", "ko": "이 가게는 배달이 빨라요.", "en": "This shop delivers fast." },
        { "tok": "饮料/yǐnliào 洒/sǎ 了/le ， 而且/érqiě 送/sòng 错/cuò 了/le 地址/dìzhǐ 。/", "ko": "음료가 쏟아졌고, 게다가 주소도 잘못 왔어요.", "en": "The drink spilled, and it went to the wrong address." }
      ]
    },
    {
      "title": { "ko": "할인과 환불", "en": "Discounts and refunds" },
      "words": [
        { "h": "优惠券", "syl": ["yōu", "huì", "quàn"], "ko": "할인 쿠폰", "en": "coupon", "pos": "noun" },
        { "h": "满减", "syl": ["mǎn", "jiǎn"], "ko": "금액별 할인", "en": "spend-and-save discount", "pos": "noun" },
        { "h": "退款", "syl": ["tuì", "kuǎn"], "ko": "환불(하다)", "en": "refund", "pos": "verb" },
        { "h": "漏", "syl": ["lòu"], "ko": "빠뜨리다, 새다", "en": "leave out; leak", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "用/yòng 优惠券/yōuhuìquàn 可以/kěyǐ 便宜/piányi 十/shí 块/kuài 。/", "ko": "쿠폰을 쓰면 10위안 싸져요.", "en": "The coupon saves ten yuan." },
        { "tok": "今天/jīntiān 有/yǒu 满减/mǎnjiǎn ， 满/mǎn 一百/yìbǎi 减/jiǎn 二十/èrshí 。/", "ko": "오늘은 100위안 이상 사면 20위안 할인해요.", "en": "Today: spend 100, get 20 off." },
        { "tok": "菜/cài 没/méi 送到/sòngdào ， 我/wǒ 要/yào 申请/shēnqǐng 退款/tuìkuǎn 。/", "ko": "음식이 안 와서 환불 신청하려고요.", "en": "The food never came — I'm asking for a refund." },
        { "tok": "商家/shāngjiā 漏/lòu 了/le 一/yí 个/ge 菜/cài 。/", "ko": "가게에서 요리 하나를 빠뜨렸어요.", "en": "The shop left out one dish." }
      ]
    },
    {
      "title": { "ko": "후기 남기기", "en": "Leaving a review" },
      "words": [
        { "h": "好评", "syl": ["hǎo", "píng"], "ko": "좋은 후기", "en": "good review", "pos": "noun" },
        { "h": "差评", "syl": ["chà", "píng"], "ko": "나쁜 후기", "en": "bad review", "pos": "noun" },
        { "h": "剩菜", "syl": ["shèng", "cài"], "ko": "남은 음식", "en": "leftovers", "pos": "noun" },
        { "h": "包装", "syl": ["bāo", "zhuāng"], "ko": "포장", "en": "packaging", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "菜/cài 很/hěn 好吃/hǎochī ， 我/wǒ 给/gěi 了/le 好评/hǎopíng 。/", "ko": "음식이 맛있어서 좋은 후기를 남겼어요.", "en": "The food was tasty, so I left a good review." },
        { "tok": "送/sòng 了/le 两/liǎng 个/ge 小时/xiǎoshí ， 我/wǒ 想/xiǎng 给/gěi 差评/chàpíng 。/", "ko": "배달이 두 시간 걸려서 나쁜 후기를 남기고 싶어요.", "en": "It took two hours — I want to leave a bad review." },
        { "tok": "点/diǎn 得/de 太/tài 多/duō 了/le ， 剩菜/shèngcài 明天/míngtiān 再/zài 吃/chī 。/", "ko": "너무 많이 시켰어요, 남은 건 내일 먹어요.", "en": "We ordered too much — leftovers tomorrow." },
        { "tok": "这/zhè 家/jiā 的/de 包装/bāozhuāng 很/hěn 好/hǎo ， 一点儿/yìdiǎnr 也/yě 没/méi 洒/sǎ 。/", "ko": "이 집은 포장이 좋아서 하나도 안 쏟아졌어요.", "en": "Great packaging — nothing spilled." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "87주차 정리 시험", "en": "Week 87 review test" },
    "theme": { "ko": "모의고사와 배달 대화", "en": "Mock test and a delivery chat" }
  },
  "mission": {
    "title": { "ko": "배달 기사님과 통화하기", "en": "Calling the rider" },
    "steps": [
      { "sp": "骑手", "tok": "你好/nǐhǎo ， 你/nǐ 的/de 外卖/wàimài 到/dào 了/le ， 我/wǒ 在/zài 楼下/lóuxià 。/", "ko": "안녕하세요, 배달 왔어요, 아래층에 있어요.", "en": "Hi, your food's here — I'm downstairs." },
      { "choose": [
        { "tok": "好/hǎo 的/de ， 我/wǒ 马上/mǎshàng 下去/xiàqu 。/", "ko": "네, 바로 내려갈게요.", "en": "OK, I'll come down right away.", "ok": true },
        { "tok": "我/wǒ 要/yào 一/yí 个/ge 单人间/dānrénjiān 。/", "ko": "싱글룸 하나 주세요.", "en": "A single room, please." }
      ] },
      { "sp": "骑手", "tok": "不好意思/bùhǎoyìsi ， 下雨/xiàyǔ ， 来/lái 晚/wǎn 了/le 。/", "ko": "죄송해요, 비가 와서 늦었어요.", "en": "Sorry — it's raining, so I'm late." },
      { "choose": [
        { "tok": "没/méi 关系/guānxi ， 你/nǐ 辛苦/xīnkǔ 了/le ！/", "ko": "괜찮아요, 수고하셨어요!", "en": "No problem — thanks for your hard work!", "ok": true },
        { "tok": "我/wǒ 想/xiǎng 给/gěi 你/nǐ 照相/zhàoxiàng 。/", "ko": "사진 찍어 드리고 싶어요.", "en": "I'd like to take your photo." }
      ] }
    ]
  }
};
