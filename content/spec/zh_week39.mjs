// Chinese week 39: airports and flights - checking in, on the plane, arriving and meeting someone.
export default {
  "week": 39,
  "qBase": 5481,
  "weekTheme": { "ko": "공항과 비행기", "en": "Airports and flights" },
  "grammar": {
    "text": {
      "ko": "要 + 동사: ~하려고 해요 / ~해야 해요. 从 A 到 B: A에서 B까지.",
      "en": "要 + verb: be going to / need to. 从 A 到 B: from A to B."
    },
    "examples": ["zh-s39d2-1", "zh-s39d4-1"]
  },
  "days": [
    {
      "title": { "ko": "공항에 가요", "en": "Going to the airport" },
      "words": [
        { "h": "机场", "syl": ["jī", "chǎng"], "ko": "공항", "en": "airport", "pos": "noun" },
        { "h": "飞机", "syl": ["fēi", "jī"], "ko": "비행기", "en": "airplane", "pos": "noun" },
        { "h": "护照", "syl": ["hù", "zhào"], "ko": "여권", "en": "passport", "pos": "noun" },
        { "h": "行李", "syl": ["xíng", "li"], "ko": "짐", "en": "luggage", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 要/yào 去/qù 机场/jīchǎng 。/", "ko": "공항에 가야 해요.", "en": "I need to go to the airport." },
        { "tok": "你/nǐ 的/de 护照/hùzhào 在/zài 哪儿/nǎr ？/", "ko": "여권 어디 있어요?", "en": "Where is your passport?" },
        { "tok": "我/wǒ 的/de 行李/xíngli 很/hěn 多/duō 。/", "ko": "짐이 많아요.", "en": "I have a lot of luggage." },
        { "tok": "我/wǒ 坐/zuò 飞机/fēijī 去/qù 。/", "ko": "비행기 타고 가요.", "en": "I am going by plane." }
      ]
    },
    {
      "title": { "ko": "체크인 하기", "en": "Checking in" },
      "words": [
        { "h": "座位", "syl": ["zuò", "wèi"], "ko": "자리, 좌석", "en": "seat", "pos": "noun" },
        { "h": "窗户", "syl": ["chuāng", "hu"], "ko": "창문", "en": "window", "pos": "noun" },
        { "h": "旁边", "syl": ["páng", "biān"], "ko": "옆", "en": "beside", "pos": "noun" },
        { "h": "登机牌", "syl": ["dēng", "jī", "pái"], "ko": "탑승권", "en": "boarding pass", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 要/yào 窗户/chuānghu 旁边/pángbiān 的/de 座位/zuòwèi 。/", "ko": "창가 자리로 주세요.", "en": "I would like a window seat." },
        { "tok": "这/zhè 是/shì 你/nǐ 的/de 登机牌/dēngjīpái 。/", "ko": "탑승권 여기 있어요.", "en": "Here is your boarding pass." },
        { "tok": "我/wǒ 的/de 座位/zuòwèi 在/zài 哪儿/nǎr ？/", "ko": "제 자리는 어디예요?", "en": "Where is my seat?" },
        { "tok": "行李/xíngli 在/zài 这儿/zhèr 。/", "ko": "짐 여기 있어요.", "en": "The luggage is here." }
      ]
    },
    {
      "title": { "ko": "비행기 안에서", "en": "On the plane" },
      "words": [
        { "h": "饮料", "syl": ["yǐn", "liào"], "ko": "음료", "en": "drink", "pos": "noun" },
        { "h": "毯子", "syl": ["tǎn", "zi"], "ko": "담요", "en": "blanket", "pos": "noun" },
        { "h": "需要", "syl": ["xū", "yào"], "ko": "필요하다", "en": "need", "pos": "verb" },
        { "h": "有点儿", "syl": ["yǒu", "diǎn", "r"], "ko": "조금", "en": "a little", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "你/nǐ 需要/xūyào 饮料/yǐnliào 吗/ma ？/", "ko": "음료 필요하세요?", "en": "Would you like a drink?" },
        { "tok": "我/wǒ 要/yào 水/shuǐ ， 谢谢/xièxie 。/", "ko": "물 주세요, 고마워요.", "en": "Water, please. Thanks." },
        { "tok": "我/wǒ 有点儿/yǒudiǎnr 冷/lěng 。/", "ko": "조금 추워요.", "en": "I am a little cold." },
        { "tok": "请/qǐng 给/gěi 我/wǒ 一个/yíge 毯子/tǎnzi 。/", "ko": "담요 하나 주세요.", "en": "Please give me a blanket." }
      ]
    },
    {
      "title": { "ko": "도착했어요", "en": "We have arrived" },
      "words": [
        { "h": "从", "syl": ["cóng"], "ko": "~에서, ~부터", "en": "from", "pos": "prep" },
        { "h": "小时", "syl": ["xiǎo", "shí"], "ko": "시간 (60분)", "en": "hour", "pos": "noun" },
        { "h": "出口", "syl": ["chū", "kǒu"], "ko": "출구", "en": "exit", "pos": "noun" },
        { "h": "首尔", "syl": ["shǒu", "ěr"], "ko": "서울", "en": "Seoul", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "从/cóng 首尔/Shǒu'ěr 到/dào 北京/Běijīng 要/yào 两/liǎng 个/ge 小时/xiǎoshí 。/", "ko": "서울에서 베이징까지 두 시간 걸려요.", "en": "It takes two hours from Seoul to Beijing." },
        { "tok": "飞机/fēijī 到/dào 了/le 。/", "ko": "비행기가 도착했어요.", "en": "The plane has arrived." },
        { "tok": "出口/chūkǒu 在/zài 那儿/nàr 。/", "ko": "출구는 저기예요.", "en": "The exit is over there." },
        { "tok": "我/wǒ 从/cóng 首尔/Shǒu'ěr 来/lái 。/", "ko": "저는 서울에서 왔어요.", "en": "I came from Seoul." }
      ]
    },
    {
      "title": { "ko": "공항 마중", "en": "Meeting at the airport" },
      "words": [
        { "h": "接", "syl": ["jiē"], "ko": "마중하다", "en": "pick up, meet", "pos": "verb" },
        { "h": "等", "syl": ["děng"], "ko": "기다리다", "en": "wait", "pos": "verb" },
        { "h": "晚点", "syl": ["wǎn", "diǎn"], "ko": "연착하다", "en": "be delayed", "pos": "verb" },
        { "h": "路上", "syl": ["lù", "shang"], "ko": "오는 길, 가는 길", "en": "on the way", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 去/qù 机场/jīchǎng 接/jiē 你/nǐ 。/", "ko": "공항에 마중 나갈게요.", "en": "I will pick you up at the airport." },
        { "tok": "飞机/fēijī 晚点/wǎndiǎn 了/le 。/", "ko": "비행기가 연착됐어요.", "en": "The flight is delayed." },
        { "tok": "没关系/méiguānxi ， 我/wǒ 等/děng 你/nǐ 。/", "ko": "괜찮아요, 기다릴게요.", "en": "No problem, I will wait for you." },
        { "tok": "路上/lùshang 累/lèi 吗/ma ？/", "ko": "오는 길 힘들었어요?", "en": "Was the trip tiring?" }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "39주차 정리 시험", "en": "Week 39 review test" },
    "theme": { "ko": "모의고사와 공항 대화", "en": "Mock test and an airport chat" }
  },
  "mission": {
    "title": { "ko": "공항에서 체크인하기", "en": "Checking in at the airport" },
    "steps": [
      { "sp": "工作人员", "tok": "请/qǐng 给/gěi 我/wǒ 你/nǐ 的/de 护照/hùzhào 。/", "ko": "여권 주세요.", "en": "Your passport, please." },
      { "choose": [
        { "tok": "好/hǎo 的/de ， 给/gěi 你/nǐ 。/", "ko": "네, 여기요.", "en": "OK, here you are.", "ok": true },
        { "tok": "我/wǒ 不/bù 需要/xūyào 饮料/yǐnliào 。/", "ko": "음료는 필요 없어요.", "en": "I don't need a drink." }
      ] },
      { "sp": "工作人员", "tok": "你/nǐ 要/yào 窗户/chuānghu 旁边/pángbiān 的/de 座位/zuòwèi 吗/ma ？/", "ko": "창가 자리 원하세요?", "en": "Would you like a window seat?" },
      { "choose": [
        { "tok": "要/yào ， 谢谢/xièxie 。/", "ko": "네, 감사합니다.", "en": "Yes, thank you.", "ok": true },
        { "tok": "出口/chūkǒu 在/zài 那儿/nàr 。/", "ko": "출구는 저기예요.", "en": "The exit is over there." }
      ] }
    ]
  }
};
