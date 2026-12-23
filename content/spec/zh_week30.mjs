// Chinese week 30: trains and tickets - buying a ticket, asking about times and platforms.
export default {
  "week": 30,
  "qBase": 4221,
  "weekTheme": { "ko": "기차표 사기", "en": "Buying train tickets" },
  "grammar": {
    "text": {
      "ko": "从 + 장소 + 出发: ~에서 출발해요. 几点 + 出发/到: 몇 시에 출발/도착해요?",
      "en": "从 + place + 出发: leave from ~. 几点 + 出发 / 到: what time does it leave / arrive?"
    },
    "examples": ["zh-s30d1-1", "zh-s30d2-1"]
  },
  "days": [
    {
      "title": { "ko": "표 사기", "en": "Buying a ticket" },
      "words": [
        { "h": "票", "syl": ["piào"], "ko": "표", "en": "ticket", "pos": "noun" },
        { "h": "车站", "syl": ["chē", "zhàn"], "ko": "역, 정거장", "en": "station", "pos": "noun" },
        { "h": "火车", "syl": ["huǒ", "chē"], "ko": "기차", "en": "train", "pos": "noun" },
        { "h": "从", "syl": ["cóng"], "ko": "~에서", "en": "from", "pos": "prep" }
      ],
      "sentences": [
        { "tok": "我/wǒ 要/yào 票/piào 。/", "ko": "표 한 장 주세요.", "en": "I'd like one ticket." },
        { "tok": "火车/huǒchē 票/piào 在/zài 哪儿/nǎr ？/", "ko": "기차표는 어디서 사요?", "en": "Where can I buy train tickets?" },
        { "tok": "我/wǒ 想/xiǎng 去/qù 北京/Běijīng 。/", "ko": "베이징에 가고 싶어요.", "en": "I want to go to Beijing." },
        { "tok": "车站/chēzhàn 很/hěn 远/yuǎn 吗/ma ？/", "ko": "역이 멀어요?", "en": "Is the station far?" }
      ]
    },
    {
      "title": { "ko": "출발 시간 묻기", "en": "Asking the departure time" },
      "words": [
        { "h": "出发", "syl": ["chū", "fā"], "ko": "출발하다", "en": "depart", "pos": "verb" },
        { "h": "到达", "syl": ["dào", "dá"], "ko": "도착하다", "en": "arrive", "pos": "verb" },
        { "h": "时候", "syl": ["shí", "hou"], "ko": "때", "en": "time, moment", "pos": "noun" },
        { "h": "班", "syl": ["bān"], "ko": "편, 차편", "en": "service, train", "pos": "measure" }
      ],
      "sentences": [
        { "tok": "这/zhè 班/bān 车/chē 几点/jǐdiǎn 出发/chūfā ？/", "ko": "이 열차는 몇 시에 출발해요?", "en": "What time does this train leave?" },
        { "tok": "几点/jǐdiǎn 到达/dàodá ？/", "ko": "몇 시에 도착해요?", "en": "What time does it arrive?" },
        { "tok": "从/cóng 上海/Shànghǎi 出发/chūfā 。/", "ko": "상하이에서 출발해요.", "en": "It leaves from Shanghai." },
        { "tok": "我/wǒ 什么/shénme 时候/shíhou 出发/chūfā ？/", "ko": "저는 언제 출발해요?", "en": "When do I leave?" }
      ]
    },
    {
      "title": { "ko": "좌석 고르기", "en": "Choosing a seat" },
      "words": [
        { "h": "座位", "syl": ["zuò", "wèi"], "ko": "좌석", "en": "seat", "pos": "noun" },
        { "h": "靠窗", "syl": ["kào", "chuāng"], "ko": "창가", "en": "by the window", "pos": "noun" },
        { "h": "坐", "syl": ["zuò"], "ko": "앉다, 타다", "en": "sit, take (a vehicle)", "pos": "verb" },
        { "h": "窗户", "syl": ["chuāng", "hu"], "ko": "창문", "en": "window", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 想/xiǎng 要/yào 靠窗/kàochuāng 的/de 座位/zuòwèi 。/", "ko": "창가 좌석으로 주세요.", "en": "I'd like a seat by the window." },
        { "tok": "这/zhè 是/shì 你/nǐ 的/de 座位/zuòwèi 。/", "ko": "여기가 당신 좌석이에요.", "en": "This is your seat." },
        { "tok": "我/wǒ 坐/zuò 这儿/zhèr 。/", "ko": "여기 앉을게요.", "en": "I'll sit here." },
        { "tok": "我/wǒ 开/kāi 窗户/chuānghu 吗/ma ？/", "ko": "창문을 열어도 돼요?", "en": "May I open the window?" }
      ]
    },
    {
      "title": { "ko": "승강장 찾기", "en": "Finding the platform" },
      "words": [
        { "h": "站台", "syl": ["zhàn", "tái"], "ko": "승강장", "en": "platform", "pos": "noun" },
        { "h": "上", "syl": ["shàng"], "ko": "타다, 오르다", "en": "board", "pos": "verb" },
        { "h": "下", "syl": ["xià"], "ko": "내리다", "en": "get off", "pos": "verb" },
        { "h": "迟", "syl": ["chí"], "ko": "늦다", "en": "late", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "站台/zhàntái 在/zài 哪儿/nǎr ？/", "ko": "승강장은 어디예요?", "en": "Where is the platform?" },
        { "tok": "我们/wǒmen 现在/xiànzài 上/shàng 车/chē 吗/ma ？/", "ko": "지금 타요?", "en": "Shall we board now?" },
        { "tok": "请/qǐng 在/zài 这儿/zhèr 下/xià 。/", "ko": "여기서 내려 주세요.", "en": "Please get off here." },
        { "tok": "火车/huǒchē 迟到/chídào 了/le 。/", "ko": "기차가 늦었어요.", "en": "The train is late." }
      ]
    },
    {
      "title": { "ko": "기차 안에서", "en": "On the train" },
      "words": [
        { "h": "饭店", "syl": ["fàn", "diàn"], "ko": "식당, 식당차", "en": "dining car", "pos": "noun" },
        { "h": "睡觉", "syl": ["shuì", "jiào"], "ko": "자다", "en": "sleep", "pos": "verb" },
        { "h": "累", "syl": ["lèi"], "ko": "피곤하다", "en": "tired", "pos": "adj" },
        { "h": "舒服", "syl": ["shū", "fu"], "ko": "편안하다", "en": "comfortable", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "我/wǒ 很/hěn 累/lèi 。/", "ko": "저는 피곤해요.", "en": "I am tired." },
        { "tok": "我/wǒ 想/xiǎng 睡觉/shuìjiào 。/", "ko": "저는 자고 싶어요.", "en": "I want to sleep." },
        { "tok": "座位/zuòwèi 很/hěn 舒服/shūfu 。/", "ko": "좌석이 편해요.", "en": "The seat is comfortable." },
        { "tok": "饭店/fàndiàn 在/zài 哪儿/nǎr ？/", "ko": "식당차는 어디예요?", "en": "Where is the dining car?" }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "30주차 정리 시험", "en": "Week 30 review test" },
    "theme": { "ko": "주간 모의고사와 기차 대화", "en": "Weekly mock test and a train chat" }
  },
  "mission": {
    "title": { "ko": "기차표 사러 가기", "en": "Buying a train ticket" },
    "steps": [
      { "sp": "售票员", "tok": "你/nǐ 要/yào 去/qù 哪儿/nǎr ？/", "ko": "어디 가세요?", "en": "Where are you going?" },
      { "choose": [
        { "tok": "我/wǒ 想/xiǎng 去/qù 北京/Běijīng 。/", "ko": "베이징에 가고 싶어요.", "en": "I want to go to Beijing.", "ok": true },
        { "tok": "我/wǒ 不/bù 喝/hē 水/shuǐ 。/", "ko": "저는 물을 안 마셔요.", "en": "I don't drink water." }
      ] },
      { "sp": "售票员", "tok": "几点/jǐdiǎn 出发/chūfā ？/", "ko": "몇 시에 출발하고 싶으세요?", "en": "What time would you like to leave?" },
      { "choose": [
        { "tok": "我/wǒ 什么/shénme 时候/shíhou 出发/chūfā ？/", "ko": "언제 출발해요?", "en": "When does it leave?", "ok": true },
        { "tok": "我/wǒ 很/hěn 累/lèi 。/", "ko": "저는 피곤해요.", "en": "I am tired." }
      ] },
      { "sp": "售票员", "tok": "好/hǎo 的/de ，/ 给/gěi 你/nǐ 票/piào 。/", "ko": "네, 표 드릴게요.", "en": "OK, here is your ticket." },
      { "choose": [
        { "tok": "谢谢/xièxie ！/ 我/wǒ 想/xiǎng 要/yào 靠窗/kàochuāng 的/de 座位/zuòwèi 。/", "ko": "고마워요! 창가 좌석으로 주세요.", "en": "Thank you! I'd like a seat by the window.", "ok": true },
        { "tok": "我/wǒ 很/hěn 好/hǎo 。/", "ko": "저는 잘 지내요.", "en": "I am fine." }
      ] }
    ]
  }
};
