// Chinese week 69: flying abroad - tickets, checking bags, delays, customs and immigration, pick-ups and jet lag.
export default {
  "week": 69,
  "qBase": 9681,
  "weekTheme": { "ko": "비행기 타고 해외로", "en": "Flying abroad" },
  "grammar": {
    "text": {
      "ko": "被 + 원인 + 동사: ~ 때문에 …됐어요 (航班被延误了). 要 + 동사 + 了: 곧 ~해요 (要起飞了). 从 A 到 B: A에서 B까지.",
      "en": "被 + verb: passive (航班被延误了). 要 + verb + 了: about to... (要起飞了). 从 A 到 B: from A to B."
    },
    "examples": ["zh-s69d3-4", "zh-s69d3-2", "zh-s69d1-1"]
  },
  "days": [
    {
      "title": { "ko": "항공권 사기", "en": "Buying a plane ticket" },
      "words": [
        { "h": "机票", "syl": ["jī", "piào"], "ko": "비행기표", "en": "plane ticket", "pos": "noun" },
        { "h": "往返", "syl": ["wǎng", "fǎn"], "ko": "왕복", "en": "round trip", "pos": "noun" },
        { "h": "单程", "syl": ["dān", "chéng"], "ko": "편도", "en": "one way", "pos": "noun" },
        { "h": "转机", "syl": ["zhuǎn", "jī"], "ko": "환승하다", "en": "change planes", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "从/cóng 首尔/Shǒu'ěr 到/dào 北京/Běijīng 的/de 机票/jīpiào 多少/duōshao 钱/qián ？/", "ko": "서울에서 베이징까지 비행기표가 얼마예요?", "en": "How much is a ticket from Seoul to Beijing?" },
        { "tok": "我/wǒ 要/yào 买/mǎi 往返/wǎngfǎn 的/de 。/", "ko": "왕복으로 살게요.", "en": "I'll take a round trip." },
        { "tok": "单程/dānchéng 比/bǐ 往返/wǎngfǎn 贵/guì 。/", "ko": "편도가 왕복보다 비싸요.", "en": "One way is pricier than a return." },
        { "tok": "这个/zhège 航班/hángbān 要/yào 在/zài 上海/Shànghǎi 转机/zhuǎnjī 。/", "ko": "이 항공편은 상하이에서 환승해야 해요.", "en": "This flight changes planes in Shanghai." }
      ]
    },
    {
      "title": { "ko": "짐 부치기", "en": "Checking in bags" },
      "words": [
        { "h": "行李箱", "syl": ["xíng", "li", "xiāng"], "ko": "캐리어", "en": "suitcase", "pos": "noun" },
        { "h": "托运", "syl": ["tuō", "yùn"], "ko": "(짐을) 부치다", "en": "check in (luggage)", "pos": "verb" },
        { "h": "安检", "syl": ["ān", "jiǎn"], "ko": "보안 검색", "en": "security check", "pos": "noun" },
        { "h": "过道", "syl": ["guò", "dào"], "ko": "통로", "en": "aisle", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 的/de 行李箱/xínglixiāng 太/tài 重/zhòng 了/le 。/", "ko": "제 캐리어가 너무 무거워요.", "en": "My suitcase is too heavy." },
        { "tok": "这个/zhège 箱子/xiāngzi 要/yào 托运/tuōyùn 吗/ma ？/", "ko": "이 상자 부치실 건가요?", "en": "Are you checking this box?" },
        { "tok": "过/guò 安检/ānjiǎn 的/de 人/rén 很/hěn 多/duō ， 要/yào 排队/páiduì 。/", "ko": "보안 검색 받는 사람이 많아서 줄을 서야 해요.", "en": "Lots of people at security — we have to queue." },
        { "tok": "我/wǒ 想/xiǎng 要/yào 靠/kào 过道/guòdào 的/de 座位/zuòwèi 。/", "ko": "통로 쪽 자리로 주세요.", "en": "I'd like an aisle seat." }
      ]
    },
    {
      "title": { "ko": "비행기가 늦어요", "en": "The flight is late" },
      "words": [
        { "h": "航班", "syl": ["háng", "bān"], "ko": "항공편", "en": "flight", "pos": "noun" },
        { "h": "起飞", "syl": ["qǐ", "fēi"], "ko": "이륙하다", "en": "take off", "pos": "verb" },
        { "h": "降落", "syl": ["jiàng", "luò"], "ko": "착륙하다", "en": "land", "pos": "verb" },
        { "h": "延误", "syl": ["yán", "wù"], "ko": "지연되다", "en": "be delayed", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "你/nǐ 坐/zuò 几/jǐ 点/diǎn 的/de 航班/hángbān ？/", "ko": "몇 시 비행기 타요?", "en": "What time is your flight?" },
        { "tok": "飞机/fēijī 要/yào 起飞/qǐfēi 了/le ， 请/qǐng 关/guān 手机/shǒujī 。/", "ko": "비행기가 곧 이륙합니다, 휴대폰을 꺼 주세요.", "en": "We're about to take off — please switch off your phone." },
        { "tok": "飞机/fēijī 下午/xiàwǔ 三/sān 点/diǎn 降落/jiàngluò 。/", "ko": "비행기는 오후 3시에 착륙해요.", "en": "The plane lands at 3 pm." },
        { "tok": "因为/yīnwèi 下雪/xiàxuě ， 航班/hángbān 被/bèi 延误/yánwù 了/le 。/", "ko": "눈 때문에 항공편이 지연됐어요.", "en": "The flight was delayed because of snow." }
      ]
    },
    {
      "title": { "ko": "입국 심사", "en": "Immigration and customs" },
      "words": [
        { "h": "海关", "syl": ["hǎi", "guān"], "ko": "세관", "en": "customs", "pos": "noun" },
        { "h": "入境", "syl": ["rù", "jìng"], "ko": "입국하다", "en": "enter a country", "pos": "verb" },
        { "h": "出境", "syl": ["chū", "jìng"], "ko": "출국하다", "en": "leave a country", "pos": "verb" },
        { "h": "免税店", "syl": ["miǎn", "shuì", "diàn"], "ko": "면세점", "en": "duty-free shop", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "过/guò 海关/hǎiguān 的/de 时候/shíhou 要/yào 看/kàn 护照/hùzhào 。/", "ko": "세관을 통과할 때 여권을 봐요.", "en": "They check your passport at customs." },
        { "tok": "入境/rùjìng 的/de 人/rén 很/hěn 多/duō ， 要/yào 等/děng 很/hěn 长/cháng 时间/shíjiān 。/", "ko": "입국하는 사람이 많아서 오래 기다려야 해요.", "en": "Lots of people are entering — it's a long wait." },
        { "tok": "出境/chūjìng 以后/yǐhòu 就/jiù 可以/kěyǐ 去/qù 免税店/miǎnshuìdiàn 了/le 。/", "ko": "출국 심사 후에 면세점에 갈 수 있어요.", "en": "After passport control you can go to duty-free." },
        { "tok": "免税店/miǎnshuìdiàn 的/de 东西/dōngxi 便宜/piányi 一点儿/yìdiǎnr 。/", "ko": "면세점 물건이 좀 더 싸요.", "en": "Things in duty-free are a bit cheaper." }
      ]
    },
    {
      "title": { "ko": "마중과 시차", "en": "Pick-ups and jet lag" },
      "words": [
        { "h": "接机", "syl": ["jiē", "jī"], "ko": "공항에 마중 나가다", "en": "pick up at the airport", "pos": "verb" },
        { "h": "送机", "syl": ["sòng", "jī"], "ko": "공항에 배웅하다", "en": "see off at the airport", "pos": "verb" },
        { "h": "登机", "syl": ["dēng", "jī"], "ko": "탑승하다", "en": "board a plane", "pos": "verb" },
        { "h": "时差", "syl": ["shí", "chā"], "ko": "시차", "en": "time difference", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "明天/míngtiān 我/wǒ 去/qù 机场/jīchǎng 接机/jiējī 。/", "ko": "내일 공항에 마중 나가요.", "en": "I'm picking someone up at the airport tomorrow." },
        { "tok": "谢谢/xièxie 你/nǐ 来/lái 送机/sòngjī ！/", "ko": "공항까지 배웅 와 줘서 고마워요!", "en": "Thanks for seeing me off!" },
        { "tok": "还/hái 有/yǒu 二十/èrshí 分钟/fēnzhōng 就/jiù 登机/dēngjī 了/le 。/", "ko": "20분 뒤면 탑승이에요.", "en": "Boarding is in twenty minutes." },
        { "tok": "中国/Zhōngguó 和/hé 韩国/Hánguó 有/yǒu 一/yí 个/ge 小时/xiǎoshí 的/de 时差/shíchā 。/", "ko": "중국과 한국은 1시간 시차가 있어요.", "en": "China and Korea are one hour apart." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "69주차 정리 시험", "en": "Week 69 review test" },
    "theme": { "ko": "모의고사와 공항 대화", "en": "Mock test and an airport chat" }
  },
  "mission": {
    "title": { "ko": "공항 카운터에서", "en": "At the check-in desk" },
    "steps": [
      { "sp": "工作人员", "tok": "你/nǐ 好/hǎo ， 请/qǐng 给/gěi 我/wǒ 你/nǐ 的/de 护照/hùzhào 。/", "ko": "안녕하세요, 여권 주세요.", "en": "Hello, your passport please." },
      { "choose": [
        { "tok": "给/gěi 你/nǐ 。 我/wǒ 有/yǒu 一/yí 个/ge 行李箱/xínglixiāng 要/yào 托运/tuōyùn 。/", "ko": "여기요. 부칠 캐리어가 하나 있어요.", "en": "Here you go. I have one suitcase to check.", "ok": true },
        { "tok": "免税店/miǎnshuìdiàn 的/de 东西/dōngxi 便宜/piányi 一点儿/yìdiǎnr 。/", "ko": "면세점 물건이 좀 더 싸요.", "en": "Things in duty-free are a bit cheaper." }
      ] },
      { "sp": "工作人员", "tok": "你/nǐ 要/yào 靠窗/kàochuāng 还是/háishi 靠/kào 过道/guòdào 的/de 座位/zuòwèi ？/", "ko": "창가 자리와 통로 자리 중 어디로 하시겠어요?", "en": "Window or aisle seat?" },
      { "choose": [
        { "tok": "靠/kào 过道/guòdào 的/de ， 谢谢/xièxie 。/", "ko": "통로 쪽이요, 감사합니다.", "en": "Aisle, please.", "ok": true },
        { "tok": "明天/míngtiān 我/wǒ 去/qù 机场/jīchǎng 接机/jiējī 。/", "ko": "내일 공항에 마중 나가요.", "en": "I'm picking someone up tomorrow." }
      ] }
    ]
  }
};
