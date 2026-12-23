// Chinese week 68: eating out - booking, the menu, describing taste, at the table, paying and taking food home.
export default {
  "week": 68,
  "qBase": 9541,
  "weekTheme": { "ko": "맛집에서", "en": "Eating out" },
  "grammar": {
    "text": {
      "ko": "有点儿 + 형용사: 좀 ~해요(불만). 형용사 + 一点儿: 좀 더 ~하게 (淡一点儿). 不要 + 동사/명사: ~ 넣지 마세요.",
      "en": "有点儿 + adj: a bit too... (complaint). adj + 一点儿: a little more... (淡一点儿). 不要 + noun/verb: don't..."
    },
    "examples": ["zh-s68d3-3", "zh-s68d3-4", "zh-s68d2-4"]
  },
  "days": [
    {
      "title": { "ko": "자리 예약하기", "en": "Booking a table" },
      "words": [
        { "h": "订座", "syl": ["dìng", "zuò"], "ko": "자리를 예약하다", "en": "book a table", "pos": "verb" },
        { "h": "包间", "syl": ["bāo", "jiān"], "ko": "룸, 독실", "en": "private room", "pos": "noun" },
        { "h": "位子", "syl": ["wèi", "zi"], "ko": "자리", "en": "seat", "pos": "noun" },
        { "h": "服务员", "syl": ["fú", "wù", "yuán"], "ko": "종업원", "en": "waiter", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 想/xiǎng 订座/dìngzuò ， 明天/míngtiān 晚上/wǎnshang 六/liù 点/diǎn 。/", "ko": "내일 저녁 6시에 자리를 예약하고 싶어요.", "en": "I'd like to book a table for 6 tomorrow evening." },
        { "tok": "我们/wǒmen 十/shí 个/ge 人/rén ， 有/yǒu 包间/bāojiān 吗/ma ？/", "ko": "저희 열 명인데 룸 있어요?", "en": "There are ten of us — do you have a private room?" },
        { "tok": "对不起/duìbuqǐ ， 现在/xiànzài 没有/méiyǒu 位子/wèizi 了/le 。/", "ko": "죄송해요, 지금은 자리가 없어요.", "en": "Sorry, there are no seats right now." },
        { "tok": "服务员/fúwùyuán ， 请/qǐng 给/gěi 我/wǒ 一/yì 杯/bēi 水/shuǐ 。/", "ko": "저기요, 물 한 잔 주세요.", "en": "Excuse me, a glass of water please." }
      ]
    },
    {
      "title": { "ko": "메뉴 고르기", "en": "Choosing from the menu" },
      "words": [
        { "h": "菜单", "syl": ["cài", "dān"], "ko": "메뉴", "en": "menu", "pos": "noun" },
        { "h": "推荐", "syl": ["tuī", "jiàn"], "ko": "추천하다", "en": "recommend", "pos": "verb" },
        { "h": "招牌菜", "syl": ["zhāo", "pái", "cài"], "ko": "대표 메뉴", "en": "signature dish", "pos": "noun" },
        { "h": "口味", "syl": ["kǒu", "wèi"], "ko": "입맛, 맛", "en": "taste, flavour", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "请/qǐng 给/gěi 我们/wǒmen 看看/kànkan 菜单/càidān 。/", "ko": "메뉴 좀 보여 주세요.", "en": "Could we see the menu, please?" },
        { "tok": "你/nǐ 可以/kěyǐ 给/gěi 我们/wǒmen 推荐/tuījiàn 一下/yíxià 吗/ma ？/", "ko": "추천 좀 해 주실 수 있어요?", "en": "Could you recommend something?" },
        { "tok": "这/zhè 是/shì 我们/wǒmen 店/diàn 的/de 招牌菜/zhāopáicài 。/", "ko": "이게 저희 가게 대표 메뉴예요.", "en": "This is our signature dish." },
        { "tok": "我/wǒ 的/de 口味/kǒuwèi 比较/bǐjiào 淡/dàn ， 不/bú 要/yào 太/tài 辣/là 。/", "ko": "저는 입맛이 싱거운 편이라 너무 맵지 않게 해 주세요.", "en": "I like mild food — not too spicy." }
      ]
    },
    {
      "title": { "ko": "맛 표현하기", "en": "Describing taste" },
      "words": [
        { "h": "酸", "syl": ["suān"], "ko": "시다", "en": "sour", "pos": "adj" },
        { "h": "香", "syl": ["xiāng"], "ko": "향긋하다, 맛있는 냄새", "en": "fragrant, smells good", "pos": "adj" },
        { "h": "油腻", "syl": ["yóu", "nì"], "ko": "느끼하다", "en": "greasy", "pos": "adj" },
        { "h": "清淡", "syl": ["qīng", "dàn"], "ko": "담백하다", "en": "light, mild", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "这个/zhège 菜/cài 有点儿/yǒudiǎnr 酸/suān 。/", "ko": "이 요리는 좀 시어요.", "en": "This dish is a bit sour." },
        { "tok": "好/hǎo 香/xiāng ！ 是/shì 什么/shénme 菜/cài ？/", "ko": "냄새 좋다! 무슨 요리예요?", "en": "Smells great! What dish is that?" },
        { "tok": "这个/zhège 菜/cài 有点儿/yǒudiǎnr 油腻/yóunì 。/", "ko": "이 요리는 좀 느끼해요.", "en": "This dish is a bit greasy." },
        { "tok": "我/wǒ 想/xiǎng 吃/chī 清淡/qīngdàn 一点儿/yìdiǎnr 的/de 。/", "ko": "좀 담백한 걸 먹고 싶어요.", "en": "I'd like something a bit lighter." }
      ]
    },
    {
      "title": { "ko": "식탁 위에서", "en": "At the table" },
      "words": [
        { "h": "筷子", "syl": ["kuài", "zi"], "ko": "젓가락", "en": "chopsticks", "pos": "noun" },
        { "h": "勺子", "syl": ["sháo", "zi"], "ko": "숟가락", "en": "spoon", "pos": "noun" },
        { "h": "盘子", "syl": ["pán", "zi"], "ko": "접시", "en": "plate", "pos": "noun" },
        { "h": "凉", "syl": ["liáng"], "ko": "차갑다, 식다", "en": "cold, cool", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "你/nǐ 会/huì 用/yòng 筷子/kuàizi 吗/ma ？/", "ko": "젓가락 쓸 줄 알아요?", "en": "Can you use chopsticks?" },
        { "tok": "吃/chī 这个/zhège 要/yào 用/yòng 勺子/sháozi 。/", "ko": "이건 숟가락으로 먹어야 해요.", "en": "You need a spoon for this." },
        { "tok": "服务员/fúwùyuán ， 再/zài 给/gěi 我们/wǒmen 一/yí 个/ge 盘子/pánzi 。/", "ko": "저기요, 접시 하나 더 주세요.", "en": "Excuse me, one more plate please." },
        { "tok": "菜/cài 凉/liáng 了/le ， 可以/kěyǐ 热/rè 一下/yíxià 吗/ma ？/", "ko": "음식이 식었는데 좀 데워 주실 수 있어요?", "en": "The food's gone cold — could you heat it up?" }
      ]
    },
    {
      "title": { "ko": "계산하고 포장하기", "en": "Paying and taking it home" },
      "words": [
        { "h": "买单", "syl": ["mǎi", "dān"], "ko": "계산하다", "en": "pay the bill", "pos": "verb" },
        { "h": "打包", "syl": ["dǎ", "bāo"], "ko": "포장하다", "en": "pack to go", "pos": "verb" },
        { "h": "啤酒", "syl": ["pí", "jiǔ"], "ko": "맥주", "en": "beer", "pos": "noun" },
        { "h": "果汁", "syl": ["guǒ", "zhī"], "ko": "주스", "en": "juice", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "服务员/fúwùyuán ， 买单/mǎidān ！/", "ko": "저기요, 계산할게요!", "en": "Excuse me, the bill please!" },
        { "tok": "菜/cài 没/méi 吃/chī 完/wán ， 帮/bāng 我/wǒ 打包/dǎbāo 。/", "ko": "음식을 다 못 먹었는데 포장해 주세요.", "en": "We didn't finish — please pack it up." },
        { "tok": "他/tā 喜欢/xǐhuan 喝/hē 冰/bīng 啤酒/píjiǔ 。/", "ko": "그는 차가운 맥주를 좋아해요.", "en": "He likes ice-cold beer." },
        { "tok": "我/wǒ 不/bù 喝/hē 酒/jiǔ ， 给/gěi 我/wǒ 一/yì 杯/bēi 果汁/guǒzhī 。/", "ko": "저는 술 안 마셔요, 주스 한 잔 주세요.", "en": "I don't drink — a glass of juice for me." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "68주차 정리 시험", "en": "Week 68 review test" },
    "theme": { "ko": "모의고사와 식당 대화", "en": "Mock test and a restaurant chat" }
  },
  "mission": {
    "title": { "ko": "식당에서 주문하고 계산하기", "en": "Ordering and paying" },
    "steps": [
      { "sp": "服务员", "tok": "你们/nǐmen 想/xiǎng 吃/chī 点儿/diǎnr 什么/shénme ？/", "ko": "뭐 드시겠어요?", "en": "What would you like to eat?" },
      { "choose": [
        { "tok": "你们/nǐmen 的/de 招牌菜/zhāopáicài 是/shì 什么/shénme ？/", "ko": "여기 대표 메뉴가 뭐예요?", "en": "What's your signature dish?", "ok": true },
        { "tok": "吃/chī 这个/zhège 要/yào 用/yòng 勺子/sháozi 。/", "ko": "이건 숟가락으로 먹어야 해요.", "en": "You need a spoon for this." }
      ] },
      { "sp": "服务员", "tok": "我/wǒ 推荐/tuījiàn 这个/zhège 鱼/yú ， 有点儿/yǒudiǎnr 辣/là 。/", "ko": "이 생선 요리 추천해요, 좀 매워요.", "en": "I recommend this fish — it's a bit spicy." },
      { "choose": [
        { "tok": "好/hǎo ， 可以/kěyǐ 做/zuò 得/de 清淡/qīngdàn 一点儿/yìdiǎnr 吗/ma ？/", "ko": "좋아요, 좀 담백하게 해 주실 수 있어요?", "en": "OK — could you make it a bit milder?", "ok": true },
        { "tok": "他/tā 喜欢/xǐhuan 喝/hē 冰/bīng 啤酒/píjiǔ 。/", "ko": "그는 차가운 맥주를 좋아해요.", "en": "He likes ice-cold beer." }
      ] }
    ]
  }
};
