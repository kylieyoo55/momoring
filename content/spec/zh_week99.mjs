// Chinese week 99: shopping and after-sales - paying in cash or card, change and receipts, warranties, repairs, returns and exchanges.
export default {
  "week": 99,
  "qBase": 13881,
  "weekTheme": { "ko": "구매 후 A/S", "en": "After-sales and repairs" },
  "grammar": {
    "text": {
      "ko": "把 + 물건 + 修好/换掉: ~을 고치다/바꾸다 (把它修好). 是否…: ~인지 여부 (是否包修?). 除非…，否则…: ~가 아니면 ~하지 않아요 (除非坏了，否则不能退).",
      "en": "把 + item + 修好/换掉: fix/replace. 是否…: whether. 除非…，否则…: unless… otherwise…"
    },
    "examples": ["zh-s99d2-2", "zh-s99d4-1", "zh-s99d3-3"]
  },
  "days": [
    {
      "title": { "ko": "계산할 때", "en": "At the till" },
      "words": [
        { "h": "现金", "syl": ["xiàn", "jīn"], "ko": "현금", "en": "cash", "pos": "noun" },
        { "h": "找零", "syl": ["zhǎo", "líng"], "ko": "거스름돈", "en": "change (money back)", "pos": "noun" },
        { "h": "收银员", "syl": ["shōu", "yín", "yuán"], "ko": "계산원", "en": "cashier", "pos": "noun" },
        { "h": "积分", "syl": ["jī", "fēn"], "ko": "포인트", "en": "points", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "请/qǐng 问/wèn 可以/kěyǐ 用/yòng 现金/xiànjīn 吗/ma ？/", "ko": "현금 결제 되나요?", "en": "Can I pay in cash?" },
        { "tok": "收银员/shōuyínyuán 找/zhǎo 我/wǒ 十/shí 块/kuài 钱/qián 的/de 零钱/língqián 。/", "ko": "계산원이 10위안 거스름돈을 줬어요.", "en": "The cashier gave me ten yuan change." },
        { "tok": "我/wǒ 的/de 积分/jīfēn 可以/kěyǐ 用/yòng 来/lái 付钱/fùqián 吗/ma ？/", "ko": "제 포인트로 돈을 깎을 수 있어요?", "en": "Can I use my points to pay?" },
        { "tok": "能/néng 给/gěi 我/wǒ 开/kāi 发票/fāpiào 吗/ma ？/", "ko": "영수증 발행해 주실 수 있어요?", "en": "Could you give me a receipt?" }
      ]
    },
    {
      "title": { "ko": "보증서", "en": "Warranties" },
      "words": [
        { "h": "保修", "syl": ["bǎo", "xiū"], "ko": "보증 수리", "en": "warranty repair", "pos": "verb" },
        { "h": "说明书", "syl": ["shuō", "míng", "shū"], "ko": "설명서", "en": "manual", "pos": "noun" },
        { "h": "更换", "syl": ["gēng", "huàn"], "ko": "교체하다", "en": "replace", "pos": "verb" },
        { "h": "质量", "syl": ["zhì", "liàng"], "ko": "품질", "en": "quality", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "这/zhè 台/tái 电脑/diànnǎo 包修/bāoxiū 吗/ma ？/", "ko": "이 컴퓨터 보증 수리 되나요?", "en": "Does this computer come with a warranty?" },
        { "tok": "说明书/shuōmíngshū 在/zài 盒子/hézi 里/lǐ 。/", "ko": "설명서는 상자 안에 있어요.", "en": "The manual is in the box." },
        { "tok": "这/zhè 个/ge 东西/dōngxi 的/de 质量/zhìliàng 很/hěn 好/hǎo 。/", "ko": "이 물건은 품질이 좋아요.", "en": "This item is good quality." },
        { "tok": "坏/huài 了/le 可以/kěyǐ 更换/gēnghuàn 新/xīn 的/de 。/", "ko": "고장 나면 새것으로 교체할 수 있어요.", "en": "If it breaks, you can have a new one." }
      ]
    },
    {
      "title": { "ko": "고장 신고", "en": "Reporting a fault" },
      "words": [
        { "h": "故障", "syl": ["gù", "zhàng"], "ko": "고장", "en": "fault, breakdown", "pos": "noun" },
        { "h": "维修", "syl": ["wéi", "xiū"], "ko": "정비·수리하다", "en": "repair (service)", "pos": "verb" },
        { "h": "修理", "syl": ["xiū", "lǐ"], "ko": "수리하다", "en": "fix", "pos": "verb" },
        { "h": "电话", "syl": ["diàn", "huà"], "ko": "전화", "en": "phone call", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 的/de 手机/shǒujī 出/chū 故障/gùzhàng 了/le 。/", "ko": "제 휴대폰에 고장이 났어요.", "en": "My phone has developed a fault." },
        { "tok": "这/zhè 个/ge 空调/kōngtiáo 需要/xūyào 维修/wéixiū 。/", "ko": "이 에어컨은 수리가 필요해요.", "en": "This air conditioner needs repair." },
        { "tok": "师傅/shīfu 说/shuō 今天/jīntiān 能/néng 修理/xiūlǐ 好/hǎo 。/", "ko": "기사님이 오늘 고칠 수 있대요.", "en": "The technician says he can fix it today." },
        { "tok": "请/qǐng 帮/bāng 我/wǒ 把/bǎ 这个/zhège 修好/xiūhǎo 。/", "ko": "고쳐 주세요.", "en": "Please get it fixed for me." }
      ]
    },
    {
      "title": { "ko": "환불과 교환", "en": "Returns and exchanges" },
      "words": [
        { "h": "退货", "syl": ["tuì", "huò"], "ko": "반품하다", "en": "return goods", "pos": "verb" },
        { "h": "换货", "syl": ["huàn", "huò"], "ko": "교환하다", "en": "exchange goods", "pos": "verb" },
        { "h": "购物车", "syl": ["gòu", "wù", "chē"], "ko": "장바구니", "en": "shopping cart", "pos": "noun" },
        { "h": "礼品卡", "syl": ["lǐ", "pǐn", "kǎ"], "ko": "기프트 카드", "en": "gift card", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "这个/zhège 东西/dōngxi 不/bù 好用/hǎoyòng ， 我/wǒ 想/xiǎng 退货/tuìhuò 。/", "ko": "이건 잘 안 써져서 반품하고 싶어요.", "en": "This doesn't work well — I'd like to return it." },
        { "tok": "能/néng 换货/huànhuò 吗/ma ？ 换/huàn 一/yí 个/ge 大/dà 的/de 。/", "ko": "교환 되나요? 큰 걸로 바꿔 주세요.", "en": "Can I exchange it? I'd like a bigger one." },
        { "tok": "我/wǒ 把/bǎ 东西/dōngxi 放进/fàngjìn 购物车/gòuwùchē 了/le 。/", "ko": "물건을 장바구니에 넣었어요.", "en": "I've put the items in the shopping cart." },
        { "tok": "除非/chúfēi 坏/huài 了/le ， 不然/bùrán 不/bù 能/néng 退货/tuìhuò 。/", "ko": "고장 난 게 아니면 반품할 수 없어요.", "en": "Unless it's broken, you can't return it." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "99주차 정리 시험", "en": "Week 99 review test" },
    "theme": { "ko": "모의고사와 A/S 대화", "en": "Mock test and an after-sales chat" }
  },
  "mission": {
    "title": { "ko": "고장 난 물건 수리 맡기기", "en": "Taking a broken item in for repair" },
    "steps": [
      { "sp": "店员", "tok": "你好/nǐhǎo ， 有/yǒu 什么/shénme 问题/wèntí ？/", "ko": "안녕하세요, 무슨 문제 있으세요?", "en": "Hello — what's the problem?" },
      { "choose": [
        { "tok": "我/wǒ 的/de 手机/shǒujī 出/chū 故障/gùzhàng 了/le ， 能/néng 维修/wéixiū 吗/ma ？/", "ko": "휴대폰에 고장이 났는데 수리 되나요?", "en": "My phone's developed a fault — can you repair it?", "ok": true },
        { "tok": "我/wǒ 想/xiǎng 去/qù 西安/Xī'ān 。/", "ko": "시안에 가고 싶어요.", "en": "I want to go to Xi'an.", "ok": false } ] },
      { "sp": "店员", "tok": "还/hái 在/zài 保修/bǎoxiū 期/qī 内/nèi 吗/ma ？/", "ko": "아직 보증 기간 안이에요?", "en": "Is it still within the warranty period?" },
      { "choose": [
        { "tok": "在/zài 的/de ， 请/qǐng 帮/bāng 我/wǒ 修理/xiūlǐ 好/hǎo 。/", "ko": "네, 보증 기간이에요. 고쳐 주세요.", "en": "Yes, it is — please get it fixed.", "ok": true },
        { "tok": "这个/zhège 东西/dōngxi 很/hěn 便宜/piányi 。/", "ko": "이건 아주 싸요.", "en": "This is very cheap.", "ok": false } ] }
    ]
  }
};
