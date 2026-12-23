// Chinese week 29: hotels - booking a room, checking in and out.
export default {
  "week": 29,
  "qBase": 4081,
  "weekTheme": { "ko": "호텔 이용하기", "en": "Using a hotel" },
  "grammar": {
    "text": {
      "ko": "想 + 동사: ~하고 싶어요. 我想预订一个房间 (방을 예약하고 싶어요). 请 + 동사: ~해 주세요.",
      "en": "想 + verb: want to ~. 我想预订一个房间 (I'd like to book a room). 请 + verb: please ~."
    },
    "examples": ["zh-s29d1-1", "zh-s29d2-1"]
  },
  "days": [
    {
      "title": { "ko": "방 예약하기", "en": "Booking a room" },
      "words": [
        { "h": "预订", "syl": ["yù", "dìng"], "ko": "예약하다", "en": "book", "pos": "verb" },
        { "h": "护照", "syl": ["hù", "zhào"], "ko": "여권", "en": "passport", "pos": "noun" },
        { "h": "钥匙", "syl": ["yào", "shi"], "ko": "열쇠", "en": "key", "pos": "noun" },
        { "h": "住", "syl": ["zhù"], "ko": "묵다, 살다", "en": "stay", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 想/xiǎng 预订/yùdìng 房间/fángjiān 。/", "ko": "방을 예약하고 싶어요.", "en": "I'd like to book a room." },
        { "tok": "请/qǐng 给/gěi 我/wǒ 看/kàn 护照/hùzhào 。/", "ko": "여권을 보여 주세요.", "en": "Please show me your passport." },
        { "tok": "这/zhè 是/shì 你/nǐ 的/de 钥匙/yàoshi 。/", "ko": "이건 당신의 열쇠예요.", "en": "This is your key." },
        { "tok": "我/wǒ 住/zhù 在/zài 这儿/zhèr 。/", "ko": "저는 여기서 묵어요.", "en": "I am staying here." }
      ]
    },
    {
      "title": { "ko": "체크인하기", "en": "Checking in" },
      "words": [
        { "h": "入住", "syl": ["rù", "zhù"], "ko": "투숙하다", "en": "check in", "pos": "verb" },
        { "h": "办", "syl": ["bàn"], "ko": "처리하다", "en": "handle", "pos": "verb" },
        { "h": "手续", "syl": ["shǒu", "xù"], "ko": "절차", "en": "procedure", "pos": "noun" },
        { "h": "楼", "syl": ["lóu"], "ko": "층, 건물", "en": "floor, building", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 要/yào 入住/rùzhù 。/", "ko": "체크인하려고 해요.", "en": "I'd like to check in." },
        { "tok": "请/qǐng 办/bàn 一下/yíxià 手续/shǒuxù 。/", "ko": "절차를 밟아 주세요.", "en": "Please complete the procedure." },
        { "tok": "房间/fángjiān 在/zài 几/jǐ 楼/lóu ？/", "ko": "방은 몇 층이에요?", "en": "Which floor is the room on?" },
        { "tok": "房间/fángjiān 在/zài 那儿/nàr 。/", "ko": "방은 저쪽에 있어요.", "en": "The room is over there." }
      ]
    },
    {
      "title": { "ko": "방 상태 말하기", "en": "Describing the room" },
      "words": [
        { "h": "安静", "syl": ["ān", "jìng"], "ko": "조용하다", "en": "quiet", "pos": "adj" },
        { "h": "有点", "syl": ["yǒu", "diǎn"], "ko": "조금, 약간", "en": "a bit", "pos": "adv" },
        { "h": "坏", "syl": ["huài"], "ko": "고장 나다", "en": "broken", "pos": "adj" },
        { "h": "修", "syl": ["xiū"], "ko": "고치다", "en": "repair", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "房间/fángjiān 很/hěn 安静/ānjìng 。/", "ko": "방이 아주 조용해요.", "en": "The room is very quiet." },
        { "tok": "房间/fángjiān 有点/yǒudiǎn 热/rè 。/", "ko": "방이 조금 더워요.", "en": "The room is a bit hot." },
        { "tok": "电视/diànshì 坏/huài 了/le 。/", "ko": "텔레비전이 고장 났어요.", "en": "The TV is broken." },
        { "tok": "请/qǐng 修/xiū 一下/yíxià 。/", "ko": "좀 고쳐 주세요.", "en": "Please fix it." }
      ]
    },
    {
      "title": { "ko": "호텔 주변 길 찾기", "en": "Finding the way around the hotel" },
      "words": [
        { "h": "地铁站", "syl": ["dì", "tiě", "zhàn"], "ko": "지하철역", "en": "subway station", "pos": "noun" },
        { "h": "远", "syl": ["yuǎn"], "ko": "멀다", "en": "far", "pos": "adj" },
        { "h": "近", "syl": ["jìn"], "ko": "가깝다", "en": "near", "pos": "adj" },
        { "h": "走路", "syl": ["zǒu", "lù"], "ko": "걷다", "en": "walk", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "地铁站/dìtiězhàn 在/zài 哪儿/nǎr ？/", "ko": "지하철역은 어디예요?", "en": "Where is the subway station?" },
        { "tok": "很/hěn 近/jìn 。/", "ko": "아주 가까워요.", "en": "It is very near." },
        { "tok": "远/yuǎn 吗/ma ？/", "ko": "멀어요?", "en": "Is it far?" },
        { "tok": "不/bù 远/yuǎn ，/ 走路/zǒulù 到/dào 。/", "ko": "안 멀어요, 걸어서 가면 돼요.", "en": "It's not far, you can get there on foot." }
      ]
    },
    {
      "title": { "ko": "체크아웃하기", "en": "Checking out" },
      "words": [
        { "h": "退房", "syl": ["tuì", "fáng"], "ko": "체크아웃하다", "en": "check out", "pos": "verb" },
        { "h": "欢迎", "syl": ["huān", "yíng"], "ko": "환영하다", "en": "welcome", "pos": "verb" },
        { "h": "再", "syl": ["zài"], "ko": "또", "en": "again", "pos": "adv" },
        { "h": "来", "syl": ["lái"], "ko": "오다", "en": "come", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 要/yào 退房/tuìfáng 。/", "ko": "체크아웃할게요.", "en": "I'd like to check out." },
        { "tok": "请/qǐng 结账/jiézhàng 。/", "ko": "계산해 주세요.", "en": "Please check me out." },
        { "tok": "谢谢/xièxie ，/ 住/zhù 得/de 很/hěn 好/hǎo 。/", "ko": "고마워요, 잘 묵었어요.", "en": "Thank you, I had a good stay." },
        { "tok": "欢迎/huānyíng 你/nǐ 再/zài 来/lái 。/", "ko": "또 오세요.", "en": "You are welcome to come again." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "29주차 정리 시험", "en": "Week 29 review test" },
    "theme": { "ko": "주간 모의고사와 호텔 대화", "en": "Weekly mock test and a hotel chat" }
  },
  "mission": {
    "title": { "ko": "호텔에서 체크인하기", "en": "Checking in at a hotel" },
    "steps": [
      { "sp": "服务员", "tok": "你好/nǐhǎo ！/ 请/qǐng 给/gěi 我/wǒ 看/kàn 护照/hùzhào 。/", "ko": "안녕하세요! 여권을 보여 주세요.", "en": "Hello! Please show me your passport." },
      { "choose": [
        { "tok": "好/hǎo 的/de 。/ 这/zhè 是/shì 我/wǒ 的/de 护照/hùzhào 。/", "ko": "네. 여기 제 여권이에요.", "en": "Yes. Here is my passport.", "ok": true },
        { "tok": "我/wǒ 很/hěn 忙/máng 。/", "ko": "저는 바빠요.", "en": "I am busy." }
      ] },
      { "sp": "服务员", "tok": "房间/fángjiān 在/zài 五/wǔ 楼/lóu 。/", "ko": "방은 5층입니다.", "en": "The room is on the fifth floor." },
      { "choose": [
        { "tok": "电视/diànshì 坏/huài 了/le 。/ 请/qǐng 修/xiū 一下/yíxià 。/", "ko": "텔레비전이 고장 났어요. 좀 고쳐 주세요.", "en": "The TV is broken. Please fix it.", "ok": true },
        { "tok": "我/wǒ 不/bù 喝/hē 水/shuǐ 。/", "ko": "저는 물을 안 마셔요.", "en": "I don't drink water." }
      ] },
      { "sp": "服务员", "tok": "再见/zàijiàn ！/ 欢迎/huānyíng 你/nǐ 再/zài 来/lái 。/", "ko": "안녕히 가세요! 또 오세요.", "en": "Goodbye! You are welcome to come again." }
    ]
  }
};
