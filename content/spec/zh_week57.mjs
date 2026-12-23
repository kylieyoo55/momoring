// Chinese week 57: appointments and schedules - free time, moving plans, reminders, apologising for lateness, time words.
export default {
  "week": 57,
  "qBase": 8001,
  "weekTheme": { "ko": "약속과 일정", "en": "Appointments and schedules" },
  "grammar": {
    "text": {
      "ko": "동사 + 到 + 시간: ~까지/~로 미루다·바꾸다(推迟到下周). 把 + 약속 + 改到 + 시간: 약속을 ~로 바꿔요. 跟 + 사람 + 道歉: ~에게 사과하다.",
      "en": "verb + 到 + time: move something to a time (推迟到下周). 把 + plan + 改到 + time: reschedule to... 跟 + person + 道歉: apologise to someone."
    },
    "examples": ["zh-s57d2-1", "zh-s57d2-2"]
  },
  "days": [
    {
      "title": { "ko": "시간 있어요?", "en": "Are you free?" },
      "words": [
        { "h": "有空", "syl": ["yǒu", "kòng"], "ko": "시간이 있다", "en": "be free", "pos": "verb" },
        { "h": "约会", "syl": ["yuē", "huì"], "ko": "데이트, 약속", "en": "date, appointment", "pos": "noun" },
        { "h": "地点", "syl": ["dì", "diǎn"], "ko": "장소", "en": "place, location", "pos": "noun" },
        { "h": "改天", "syl": ["gǎi", "tiān"], "ko": "다른 날에", "en": "another day", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "你/nǐ 明天/míngtiān 有空/yǒukòng 吗/ma ？/", "ko": "내일 시간 있어요?", "en": "Are you free tomorrow?" },
        { "tok": "我/wǒ 今天/jīntiān 晚上/wǎnshang 有/yǒu 约会/yuēhuì 。/", "ko": "오늘 저녁에 약속 있어요.", "en": "I have a date tonight." },
        { "tok": "见面/jiànmiàn 的/de 地点/dìdiǎn 在/zài 哪儿/nǎr ？/", "ko": "만날 장소가 어디예요?", "en": "Where are we meeting?" },
        { "tok": "今天/jīntiān 太/tài 忙/máng 了/le ， 我们/wǒmen 改天/gǎitiān 见/jiàn 。/", "ko": "오늘은 너무 바빠서 다른 날 만나요.", "en": "Too busy today — let's meet another day." }
      ]
    },
    {
      "title": { "ko": "일정 바꾸기", "en": "Changing plans" },
      "words": [
        { "h": "推迟", "syl": ["tuī", "chí"], "ko": "미루다, 연기하다", "en": "postpone", "pos": "verb" },
        { "h": "提前", "syl": ["tí", "qián"], "ko": "앞당기다, 미리", "en": "move up, in advance", "pos": "verb" },
        { "h": "取消", "syl": ["qǔ", "xiāo"], "ko": "취소하다", "en": "cancel", "pos": "verb" },
        { "h": "准时", "syl": ["zhǔn", "shí"], "ko": "정시에", "en": "on time", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "会议/huìyì 推迟/tuīchí 到/dào 下午/xiàwǔ 三/sān 点/diǎn 。/", "ko": "회의가 오후 세 시로 미뤄졌어요.", "en": "The meeting's been pushed to 3pm." },
        { "tok": "我们/wǒmen 把/bǎ 时间/shíjiān 提前/tíqián 一/yí 个/ge 小时/xiǎoshí ， 好/hǎo 吗/ma ？/", "ko": "시간을 한 시간 앞당길까요?", "en": "Shall we move it up an hour?" },
        { "tok": "下雨/xiàyǔ 了/le ， 比赛/bǐsài 取消/qǔxiāo 了/le 。/", "ko": "비가 와서 경기가 취소됐어요.", "en": "It rained, so the match was cancelled." },
        { "tok": "明天/míngtiān 请/qǐng 准时/zhǔnshí 到/dào 。/", "ko": "내일 정시에 와 주세요.", "en": "Please be on time tomorrow." }
      ]
    },
    {
      "title": { "ko": "잊지 않게", "en": "So I don't forget" },
      "words": [
        { "h": "提醒", "syl": ["tí", "xǐng"], "ko": "일깨우다, 알려 주다", "en": "remind", "pos": "verb" },
        { "h": "闹钟", "syl": ["nào", "zhōng"], "ko": "알람 시계", "en": "alarm clock", "pos": "noun" },
        { "h": "叫醒", "syl": ["jiào", "xǐng"], "ko": "깨우다", "en": "wake someone up", "pos": "verb" },
        { "h": "日历", "syl": ["rì", "lì"], "ko": "달력", "en": "calendar", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "请/qǐng 提醒/tíxǐng 我/wǒ 明天/míngtiān 开会/kāihuì 。/", "ko": "내일 회의 있다고 알려 주세요.", "en": "Please remind me about tomorrow's meeting." },
        { "tok": "我/wǒ 的/de 闹钟/nàozhōng 坏/huài 了/le 。/", "ko": "알람 시계가 고장 났어요.", "en": "My alarm clock is broken." },
        { "tok": "明天/míngtiān 早上/zǎoshang 六/liù 点/diǎn 叫醒/jiàoxǐng 我/wǒ 。/", "ko": "내일 아침 여섯 시에 깨워 주세요.", "en": "Wake me at six tomorrow morning." },
        { "tok": "我/wǒ 把/bǎ 约会/yuēhuì 写/xiě 在/zài 日历/rìlì 上/shang 了/le 。/", "ko": "약속을 달력에 적어 놨어요.", "en": "I wrote the date on the calendar." }
      ]
    },
    {
      "title": { "ko": "늦어서 미안해요", "en": "Sorry I'm late" },
      "words": [
        { "h": "道歉", "syl": ["dào", "qiàn"], "ko": "사과하다", "en": "apologise", "pos": "verb" },
        { "h": "解释", "syl": ["jiě", "shì"], "ko": "설명하다, 해명하다", "en": "explain", "pos": "verb" },
        { "h": "误会", "syl": ["wù", "huì"], "ko": "오해", "en": "misunderstanding", "pos": "noun" },
        { "h": "抓紧", "syl": ["zhuā", "jǐn"], "ko": "서두르다, 다잡다", "en": "make the most of, hurry", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 要/yào 跟/gēn 你/nǐ 道歉/dàoqiàn ， 我/wǒ 迟到/chídào 了/le 。/", "ko": "사과할게요, 제가 늦었어요.", "en": "I owe you an apology — I was late." },
        { "tok": "你/nǐ 听/tīng 我/wǒ 解释/jiěshì 。/", "ko": "제 설명 좀 들어 봐요.", "en": "Let me explain." },
        { "tok": "这/zhè 是/shì 一个/yíge 误会/wùhuì 。/", "ko": "이건 오해예요.", "en": "It's a misunderstanding." },
        { "tok": "我们/wǒmen 抓紧/zhuājǐn 时间/shíjiān 。/", "ko": "우리 서둘러요.", "en": "Let's make good use of the time." }
      ]
    },
    {
      "title": { "ko": "시간 표현", "en": "Talking about time" },
      "words": [
        { "h": "下周", "syl": ["xià", "zhōu"], "ko": "다음 주", "en": "next week", "pos": "noun" },
        { "h": "月底", "syl": ["yuè", "dǐ"], "ko": "월말", "en": "end of the month", "pos": "noun" },
        { "h": "年底", "syl": ["nián", "dǐ"], "ko": "연말", "en": "end of the year", "pos": "noun" },
        { "h": "第二天", "syl": ["dì", "èr", "tiān"], "ko": "다음 날", "en": "the next day", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我们/wǒmen 下周/xiàzhōu 见/jiàn 。/", "ko": "다음 주에 봐요.", "en": "See you next week." },
        { "tok": "这个/zhège 工作/gōngzuò 月底/yuèdǐ 以前/yǐqián 要/yào 完成/wánchéng 。/", "ko": "이 일은 월말 전에 끝내야 해요.", "en": "This must be done before the end of the month." },
        { "tok": "年底/niándǐ 我/wǒ 打算/dǎsuàn 回/huí 国/guó 。/", "ko": "연말에 귀국할 계획이에요.", "en": "I plan to go home at the end of the year." },
        { "tok": "我/wǒ 第二天/dì'èrtiān 就/jiù 好/hǎo 了/le 。/", "ko": "다음 날 바로 나았어요.", "en": "I was better the very next day." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "57주차 정리 시험", "en": "Week 57 review test" },
    "theme": { "ko": "모의고사와 약속 변경 대화", "en": "Mock test and a rescheduling chat" }
  },
  "mission": {
    "title": { "ko": "약속 시간 바꾸기", "en": "Moving an appointment" },
    "steps": [
      { "sp": "朋友", "tok": "我们/wǒmen 明天/míngtiān 下午/xiàwǔ 两/liǎng 点/diǎn 见/jiàn ， 对/duì 吗/ma ？/", "ko": "우리 내일 오후 두 시에 보는 거 맞지?", "en": "We're meeting at 2pm tomorrow, right?" },
      { "choose": [
        { "tok": "对不起/duìbuqǐ ， 我/wǒ 明天/míngtiān 要/yào 开会/kāihuì ， 能/néng 推迟/tuīchí 到/dào 五/wǔ 点/diǎn 吗/ma ？/", "ko": "미안, 내일 회의가 있어서 다섯 시로 미룰 수 있어?", "en": "Sorry, I have a meeting — can we push it to five?", "ok": true },
        { "tok": "我/wǒ 的/de 闹钟/nàozhōng 坏/huài 了/le 。/", "ko": "내 알람 시계 고장 났어.", "en": "My alarm clock is broken." }
      ] },
      { "sp": "朋友", "tok": "没/méi 问题/wèntí 。 地点/dìdiǎn 不/bú 变/biàn 。/", "ko": "문제없어. 장소는 그대로야.", "en": "No problem. Same place." },
      { "choose": [
        { "tok": "好/hǎo ， 我/wǒ 一定/yídìng 准时/zhǔnshí 到/dào 。/", "ko": "좋아, 꼭 제시간에 갈게.", "en": "OK, I'll definitely be on time.", "ok": true },
        { "tok": "下雨/xiàyǔ 了/le ， 比赛/bǐsài 取消/qǔxiāo 了/le 。/", "ko": "비 와서 경기 취소됐어.", "en": "The match was rained off." }
      ] }
    ]
  }
};
