// Chinese week 59: driving and traffic - driving, directions, the motorway, accidents, rush hour.
export default {
  "week": 59,
  "qBase": 8281,
  "weekTheme": { "ko": "운전과 교통", "en": "Driving and traffic" },
  "grammar": {
    "text": {
      "ko": "一 A 就 B: A하자마자 B해요(一到路口就左转). 别 + 동사 + 了: 그만 ~해요. 동사 + 得 + 太 + 형용사 + 了: 너무 ~하게 해요(开得太快了).",
      "en": "一 A 就 B: as soon as A, B (一到路口就左转). 别 + verb + 了: stop doing it. verb + 得 + 太 + adj + 了: doing it too ~ (开得太快了)."
    },
    "examples": ["zh-s59d2-2", "zh-s59d3-3"]
  },
  "days": [
    {
      "title": { "ko": "운전해요", "en": "Driving" },
      "words": [
        { "h": "开车", "syl": ["kāi", "chē"], "ko": "운전하다", "en": "drive", "pos": "verb" },
        { "h": "司机", "syl": ["sī", "jī"], "ko": "운전기사", "en": "driver", "pos": "noun" },
        { "h": "驾照", "syl": ["jià", "zhào"], "ko": "운전면허증", "en": "driving licence", "pos": "noun" },
        { "h": "停车", "syl": ["tíng", "chē"], "ko": "주차하다, 차를 세우다", "en": "park, stop the car", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "你/nǐ 会/huì 开车/kāichē 吗/ma ？/", "ko": "운전할 줄 알아요?", "en": "Can you drive?" },
        { "tok": "我/wǒ 去年/qùnián 有/yǒu 了/le 驾照/jiàzhào 。/", "ko": "작년에 운전면허를 땄어요.", "en": "I got my licence last year." },
        { "tok": "司机/sījī ， 请/qǐng 在/zài 前面/qiánmiàn 停车/tíngchē 。/", "ko": "기사님, 앞에서 세워 주세요.", "en": "Driver, please stop up ahead." },
        { "tok": "这儿/zhèr 不/bù 能/néng 停车/tíngchē 。/", "ko": "여기는 주차하면 안 돼요.", "en": "You can't park here." }
      ]
    },
    {
      "title": { "ko": "길 안내", "en": "Directions" },
      "words": [
        { "h": "导航", "syl": ["dǎo", "háng"], "ko": "내비게이션", "en": "navigation, sat-nav", "pos": "noun" },
        { "h": "左转", "syl": ["zuǒ", "zhuǎn"], "ko": "좌회전하다", "en": "turn left", "pos": "verb" },
        { "h": "右转", "syl": ["yòu", "zhuǎn"], "ko": "우회전하다", "en": "turn right", "pos": "verb" },
        { "h": "红绿灯", "syl": ["hóng", "lǜ", "dēng"], "ko": "신호등", "en": "traffic lights", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 用/yòng 手机/shǒujī 导航/dǎoháng 。/", "ko": "휴대폰 내비를 써요.", "en": "I use my phone for navigation." },
        { "tok": "一/yí 到/dào 红绿灯/hónglǜdēng 就/jiù 左转/zuǒzhuǎn 。/", "ko": "신호등에 도착하자마자 좌회전하세요.", "en": "Turn left as soon as you reach the lights." },
        { "tok": "前面/qiánmiàn 右转/yòuzhuǎn 。/", "ko": "앞에서 우회전해요.", "en": "Turn right up ahead." },
        { "tok": "红/hóng 灯/dēng 停/tíng ， 绿/lǜ 灯/dēng 走/zǒu 。/", "ko": "빨간불엔 멈추고 초록불엔 가요.", "en": "Stop on red, go on green." }
      ]
    },
    {
      "title": { "ko": "고속도로에서", "en": "On the motorway" },
      "words": [
        { "h": "高速", "syl": ["gāo", "sù"], "ko": "고속도로", "en": "motorway, highway", "pos": "noun" },
        { "h": "公路", "syl": ["gōng", "lù"], "ko": "도로", "en": "road, highway", "pos": "noun" },
        { "h": "速度", "syl": ["sù", "dù"], "ko": "속도", "en": "speed", "pos": "noun" },
        { "h": "加油站", "syl": ["jiā", "yóu", "zhàn"], "ko": "주유소", "en": "petrol station", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我们/wǒmen 走/zǒu 高速/gāosù ， 比较/bǐjiào 快/kuài 。/", "ko": "고속도로로 가요, 더 빨라요.", "en": "Let's take the motorway, it's faster." },
        { "tok": "公路/gōnglù 上/shang 车/chē 很/hěn 多/duō 。/", "ko": "도로에 차가 많아요.", "en": "There are lots of cars on the road." },
        { "tok": "你/nǐ 开/kāi 得/de 太/tài 快/kuài 了/le ， 速度/sùdù 慢/màn 一点儿/yìdiǎnr 。/", "ko": "너무 빨리 달려요, 속도 좀 줄여요.", "en": "You're driving too fast — slow down." },
        { "tok": "前面/qiánmiàn 有/yǒu 一个/yíge 加油站/jiāyóuzhàn 。/", "ko": "앞에 주유소가 있어요.", "en": "There's a petrol station ahead." }
      ]
    },
    {
      "title": { "ko": "사고가 났어요", "en": "An accident" },
      "words": [
        { "h": "撞", "syl": ["zhuàng"], "ko": "부딪치다", "en": "crash into, bump", "pos": "verb" },
        { "h": "事故", "syl": ["shì", "gù"], "ko": "사고", "en": "accident", "pos": "noun" },
        { "h": "警察", "syl": ["jǐng", "chá"], "ko": "경찰", "en": "police", "pos": "noun" },
        { "h": "罚款", "syl": ["fá", "kuǎn"], "ko": "벌금(을 물리다)", "en": "fine", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "前面/qiánmiàn 出/chū 事故/shìgù 了/le 。/", "ko": "앞에 사고가 났어요.", "en": "There's been an accident ahead." },
        { "tok": "我/wǒ 的/de 车/chē 被/bèi 撞/zhuàng 了/le 。/", "ko": "제 차가 부딪혔어요.", "en": "My car got hit." },
        { "tok": "快/kuài 给/gěi 警察/jǐngchá 打/dǎ 电话/diànhuà ！/", "ko": "빨리 경찰에 전화해요!", "en": "Call the police, quick!" },
        { "tok": "开/kāi 得/de 太/tài 快/kuài 会/huì 被/bèi 罚款/fákuǎn 。/", "ko": "너무 빨리 달리면 벌금을 물어요.", "en": "Speeding gets you fined." }
      ]
    },
    {
      "title": { "ko": "출퇴근 길", "en": "Rush hour" },
      "words": [
        { "h": "高峰", "syl": ["gāo", "fēng"], "ko": "러시아워, 절정", "en": "peak, rush hour", "pos": "noun" },
        { "h": "挤", "syl": ["jǐ"], "ko": "붐비다", "en": "crowded", "pos": "adj" },
        { "h": "打车", "syl": ["dǎ", "chē"], "ko": "택시를 잡다", "en": "take a taxi", "pos": "verb" },
        { "h": "排队", "syl": ["pái", "duì"], "ko": "줄을 서다", "en": "queue up", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "早上/zǎoshang 八/bā 点/diǎn 是/shì 高峰/gāofēng 。/", "ko": "아침 여덟 시는 러시아워예요.", "en": "8am is rush hour." },
        { "tok": "地铁/dìtiě 太/tài 挤/jǐ 了/le 。/", "ko": "지하철이 너무 붐벼요.", "en": "The subway is so crowded." },
        { "tok": "下雨/xiàyǔ 了/le ， 我们/wǒmen 打车/dǎchē 。/", "ko": "비가 오니까 택시 타요.", "en": "It's raining — let's get a taxi." },
        { "tok": "请/qǐng 排队/páiduì 上/shàng 车/chē 。/", "ko": "줄 서서 타세요.", "en": "Please queue to board." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "59주차 정리 시험", "en": "Week 59 review test" },
    "theme": { "ko": "모의고사와 택시 대화", "en": "Mock test and a taxi chat" }
  },
  "mission": {
    "title": { "ko": "택시 기사님께 길 안내하기", "en": "Directing a taxi driver" },
    "steps": [
      { "sp": "司机", "tok": "你好/nǐhǎo ， 去/qù 哪儿/nǎr ？/", "ko": "안녕하세요, 어디 가세요?", "en": "Hello, where to?" },
      { "choose": [
        { "tok": "去/qù 北京/Běijīng 大学/dàxué 。 不/bù 着急/zháojí ， 慢/màn 一点儿/yìdiǎnr 开/kāi 。/", "ko": "베이징대학교요. 급하지 않으니 천천히 가 주세요.", "en": "Peking University. No rush, drive slowly.", "ok": true },
        { "tok": "我/wǒ 去年/qùnián 有/yǒu 了/le 驾照/jiàzhào 。/", "ko": "작년에 면허 땄어요.", "en": "I got my licence last year." }
      ] },
      { "sp": "司机", "tok": "前面/qiánmiàn 是/shì 红绿灯/hónglǜdēng ， 怎么/zěnme 走/zǒu ？/", "ko": "앞이 신호등인데 어떻게 가요?", "en": "Lights ahead — which way?" },
      { "choose": [
        { "tok": "过/guò 了/le 红绿灯/hónglǜdēng 右转/yòuzhuǎn ， 在/zài 门口/ménkǒu 停车/tíngchē 。/", "ko": "신호등 지나서 우회전하고 정문 앞에 세워 주세요.", "en": "Turn right after the lights and stop at the gate.", "ok": true },
        { "tok": "地铁/dìtiě 太/tài 挤/jǐ 了/le 。/", "ko": "지하철이 너무 붐벼요.", "en": "The subway's too crowded." }
      ] }
    ]
  }
};
