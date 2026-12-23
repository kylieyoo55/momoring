// Chinese week 83: at the hotel - checking in, hotel services, room problems, luggage and leaving, choosing a room.
export default {
  "week": 83,
  "qBase": 11641,
  "weekTheme": { "ko": "호텔에서", "en": "At the hotel" },
  "grammar": {
    "text": {
      "ko": "能不能 + 동사?: ~해 주실 수 있어요? (能不能换一个房间?). 동사 + 一下: 가볍게 한번 ~하다 (帮我看一下). 给 + 사람 + 동사: ~에게 ~해 주다 (给我送两条毛巾).",
      "en": "能不能 + verb?: could you…? (能不能换一个房间?). Verb + 一下: do briefly (帮我看一下). 给 + person + verb: do for someone (给我送两条毛巾)."
    },
    "examples": ["zh-s83d3-3", "zh-s83d4-2", "zh-s83d2-2"]
  },
  "days": [
    {
      "title": { "ko": "체크인하기", "en": "Checking in" },
      "words": [
        { "h": "前台", "syl": ["qián", "tái"], "ko": "프런트", "en": "front desk", "pos": "noun" },
        { "h": "房卡", "syl": ["fáng", "kǎ"], "ko": "객실 카드키", "en": "room key card", "pos": "noun" },
        { "h": "单人间", "syl": ["dān", "rén", "jiān"], "ko": "싱글룸", "en": "single room", "pos": "noun" },
        { "h": "双人间", "syl": ["shuāng", "rén", "jiān"], "ko": "트윈룸, 2인실", "en": "twin/double room", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "你好/nǐhǎo ， 我/wǒ 在/zài 网上/wǎngshang 预订/yùdìng 了/le 房间/fángjiān 。/", "ko": "안녕하세요, 인터넷으로 방을 예약했어요.", "en": "Hello, I booked a room online." },
        { "tok": "请/qǐng 到/dào 前台/qiántái 办/bàn 入住/rùzhù 。/", "ko": "프런트에서 체크인하세요.", "en": "Please check in at the front desk." },
        { "tok": "这/zhè 是/shì 你/nǐ 的/de 房卡/fángkǎ ， 房间/fángjiān 在/zài 八/bā 楼/lóu 。/", "ko": "카드키 여기 있습니다, 방은 8층이에요.", "en": "Here's your key card — the room's on the 8th floor." },
        { "tok": "我/wǒ 要/yào 一/yí 个/ge 单人间/dānrénjiān ， 不/bú 要/yào 双人间/shuāngrénjiān 。/", "ko": "싱글룸으로 주세요, 2인실 말고요.", "en": "A single room please, not a twin." }
      ]
    },
    {
      "title": { "ko": "호텔 서비스", "en": "Hotel services" },
      "words": [
        { "h": "早餐", "syl": ["zǎo", "cān"], "ko": "조식", "en": "breakfast", "pos": "noun" },
        { "h": "毛巾", "syl": ["máo", "jīn"], "ko": "수건", "en": "towel", "pos": "noun" },
        { "h": "热水", "syl": ["rè", "shuǐ"], "ko": "뜨거운 물", "en": "hot water", "pos": "noun" },
        { "h": "收费", "syl": ["shōu", "fèi"], "ko": "요금을 받다, 유료", "en": "charge a fee", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "早餐/zǎocān 几/jǐ 点/diǎn 开始/kāishǐ ？/", "ko": "조식은 몇 시에 시작해요?", "en": "What time does breakfast start?" },
        { "tok": "能/néng 给/gěi 我/wǒ 送/sòng 两/liǎng 条/tiáo 毛巾/máojīn 吗/ma ？/", "ko": "수건 두 장 갖다주실 수 있어요?", "en": "Could you bring me two towels?" },
        { "tok": "房间/fángjiān 里/lǐ 没有/méiyǒu 热水/rèshuǐ 。/", "ko": "방에 뜨거운 물이 안 나와요.", "en": "There's no hot water in the room." },
        { "tok": "无线网/wúxiànwǎng 收费/shōufèi 吗/ma ？/", "ko": "와이파이는 유료예요?", "en": "Is the Wi-Fi charged?" }
      ]
    },
    {
      "title": { "ko": "방에 문제가 있어요", "en": "A problem with the room" },
      "words": [
        { "h": "枕头", "syl": ["zhěn", "tou"], "ko": "베개", "en": "pillow", "pos": "noun" },
        { "h": "牙刷", "syl": ["yá", "shuā"], "ko": "칫솔", "en": "toothbrush", "pos": "noun" },
        { "h": "隔壁", "syl": ["gé", "bì"], "ko": "옆방, 이웃", "en": "next door", "pos": "noun" },
        { "h": "楼层", "syl": ["lóu", "céng"], "ko": "층", "en": "floor (of a building)", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "这个/zhège 枕头/zhěntou 太/tài 高/gāo 了/le ， 能/néng 换/huàn 一/yí 个/ge 吗/ma ？/", "ko": "베개가 너무 높아요, 바꿔 주실 수 있어요?", "en": "This pillow is too high — could I swap it?" },
        { "tok": "房间/fángjiān 里/lǐ 没有/méiyǒu 牙刷/yáshuā 。/", "ko": "방에 칫솔이 없어요.", "en": "There's no toothbrush in the room." },
        { "tok": "隔壁/gébì 太/tài 吵/chǎo 了/le ， 能/néng 不/bu 能/néng 换/huàn 一/yí 个/ge 房间/fángjiān ？/", "ko": "옆방이 너무 시끄러워요, 방을 바꿔 주실 수 있어요?", "en": "Next door's too noisy — could I change rooms?" },
        { "tok": "我/wǒ 想/xiǎng 要/yào 高/gāo 一点儿/yìdiǎnr 的/de 楼层/lóucéng 。/", "ko": "좀 더 높은 층으로 하고 싶어요.", "en": "I'd like a higher floor." }
      ]
    },
    {
      "title": { "ko": "짐 맡기고 떠나기", "en": "Leaving bags and checking out" },
      "words": [
        { "h": "寄存", "syl": ["jì", "cún"], "ko": "맡기다, 보관하다", "en": "leave (in storage)", "pos": "verb" },
        { "h": "叫车", "syl": ["jiào", "chē"], "ko": "차를 부르다", "en": "call a car/taxi", "pos": "verb" },
        { "h": "发票", "syl": ["fā", "piào"], "ko": "영수증(세금계산서)", "en": "official receipt", "pos": "noun" },
        { "h": "续住", "syl": ["xù", "zhù"], "ko": "숙박을 연장하다", "en": "extend a stay", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "退房/tuìfáng 以后/yǐhòu 可以/kěyǐ 寄存/jìcún 行李/xíngli 吗/ma ？/", "ko": "체크아웃 후에 짐 맡길 수 있어요?", "en": "Can I leave my bags after checking out?" },
        { "tok": "请/qǐng 帮/bāng 我/wǒ 叫车/jiàochē ， 我/wǒ 去/qù 机场/jīchǎng 。/", "ko": "차 좀 불러 주세요, 공항 가요.", "en": "Please call me a car — I'm going to the airport." },
        { "tok": "麻烦/máfan 你/nǐ 给/gěi 我/wǒ 开/kāi 一/yì 张/zhāng 发票/fāpiào 。/", "ko": "영수증 한 장 발행해 주세요.", "en": "Could you issue me a receipt, please?" },
        { "tok": "我/wǒ 想/xiǎng 续住/xùzhù 一/yí 个/ge 晚上/wǎnshang 。/", "ko": "하룻밤 더 묵고 싶어요.", "en": "I'd like to stay one more night." }
      ]
    },
    {
      "title": { "ko": "어떤 방으로 할까?", "en": "Which room?" },
      "words": [
        { "h": "标准间", "syl": ["biāo", "zhǔn", "jiān"], "ko": "스탠다드룸", "en": "standard room", "pos": "noun" },
        { "h": "海景", "syl": ["hǎi", "jǐng"], "ko": "바다 전망", "en": "sea view", "pos": "noun" },
        { "h": "景色", "syl": ["jǐng", "sè"], "ko": "경치", "en": "view, scenery", "pos": "noun" },
        { "h": "客满", "syl": ["kè", "mǎn"], "ko": "만실, 빈방 없음", "en": "fully booked", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "标准间/biāozhǔnjiān 一/yí 个/ge 晚上/wǎnshang 多少/duōshao 钱/qián ？/", "ko": "스탠다드룸은 하룻밤에 얼마예요?", "en": "How much is a standard room per night?" },
        { "tok": "海景/hǎijǐng 房/fáng 贵/guì 一点儿/yìdiǎnr ， 不过/búguò 景色/jǐngsè 很/hěn 美/měi 。/", "ko": "바다 전망 방은 좀 비싸지만 경치가 아름다워요.", "en": "Sea-view rooms cost more, but the view is lovely." },
        { "tok": "从/cóng 窗户/chuānghu 看/kàn 出去/chūqu ， 景色/jǐngsè 特别/tèbié 好/hǎo 。/", "ko": "창밖으로 보면 경치가 정말 좋아요.", "en": "The view from the window is wonderful." },
        { "tok": "对不起/duìbuqǐ ， 今天/jīntiān 晚上/wǎnshang 已经/yǐjīng 客满/kèmǎn 了/le 。/", "ko": "죄송합니다, 오늘 밤은 이미 만실이에요.", "en": "Sorry, we're fully booked tonight." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "83주차 정리 시험", "en": "Week 83 review test" },
    "theme": { "ko": "모의고사와 호텔 대화", "en": "Mock test and a hotel chat" }
  },
  "mission": {
    "title": { "ko": "프런트에 전화하기", "en": "Calling the front desk" },
    "steps": [
      { "sp": "服务员", "tok": "你好/nǐhǎo ， 这里/zhèlǐ 是/shì 前台/qiántái ， 有/yǒu 什么/shénme 需要/xūyào ？/", "ko": "안녕하세요, 프런트입니다. 무엇이 필요하세요?", "en": "Hello, front desk — what do you need?" },
      { "choose": [
        { "tok": "房间/fángjiān 里/lǐ 没有/méiyǒu 热水/rèshuǐ ， 能/néng 帮/bāng 我/wǒ 看/kàn 一下/yíxià 吗/ma ？/", "ko": "방에 뜨거운 물이 안 나와요, 좀 봐 주실 수 있어요?", "en": "There's no hot water — could you take a look?", "ok": true },
        { "tok": "从/cóng 窗户/chuānghu 看/kàn 出去/chūqu ， 景色/jǐngsè 很/hěn 好/hǎo 。/", "ko": "창밖 경치가 좋아요.", "en": "The view from the window is nice." }
      ] },
      { "sp": "服务员", "tok": "好/hǎo 的/de ， 马上/mǎshàng 给/gěi 你/nǐ 换/huàn 一/yí 个/ge 房间/fángjiān 。/", "ko": "알겠습니다, 바로 방을 바꿔 드릴게요.", "en": "Certainly — we'll move you to another room right away." },
      { "choose": [
        { "tok": "太/tài 好/hǎo 了/le ， 谢谢/xièxie ！/", "ko": "잘됐네요, 감사합니다!", "en": "Great, thank you!", "ok": true },
        { "tok": "早餐/zǎocān 几/jǐ 点/diǎn 开始/kāishǐ ？/", "ko": "조식은 몇 시에 시작해요?", "en": "What time does breakfast start?" }
      ] }
    ]
  }
};
