// Chinese week 98: work schedules and meetings - planning the week, postponing and cancelling, meeting etiquette, reports and approvals, asking for leave.
export default {
  "week": 98,
  "qBase": 13741,
  "weekTheme": { "ko": "업무 일정과 회의", "en": "Work schedules and meetings" },
  "grammar": {
    "text": {
      "ko": "把 + 일 + 推迟/提前/取消: ~을 미루다/앞당기다/취소하다 (把会议推迟一天). 来得及/来不及: 시간에 대는지 여부 (来得及吗?). 如果…就…: 만약 ~하면 ~해요.",
      "en": "把 + task + 推迟/提前/取消: postpone/bring forward/cancel. 来得及/来不及: can/can't make it in time. 如果…就…: if… then…"
    },
    "examples": ["zh-s98d2-2", "zh-s98d1-2", "zh-s98d4-3"]
  },
  "days": [
    {
      "title": { "ko": "이번 주 일정", "en": "This week's schedule" },
      "words": [
        { "h": "安排", "syl": ["ān", "pái"], "ko": "배정하다, 계획하다", "en": "arrange", "pos": "verb" },
        { "h": "有空", "syl": ["yǒu", "kòng"], "ko": "시간이 있다", "en": "be free", "pos": "verb" },
        { "h": "忙", "syl": ["máng"], "ko": "바쁘다", "en": "busy", "pos": "adj" },
        { "h": "准时", "syl": ["zhǔn", "shí"], "ko": "정시에", "en": "on time", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "这个/zhège 星期/xīngqī 的/de 日程/rìchéng 你/nǐ 安排/ānpái 好/hǎo 了/le 吗/ma ？/", "ko": "이번 주 일정 다 짰어요?", "en": "Have you sorted out this week's schedule?" },
        { "tok": "我/wǒ 周三/zhōusān 有空/yǒukòng ， 我们/wǒmen 再/zài 谈/tán 。/", "ko": "수요일에 시간 되니까 그때 다시 얘기해요.", "en": "I'm free on Wednesday — let's talk then." },
        { "tok": "最近/zuìjìn 很/hěn 忙/máng ， 没/méi 有/yǒu 时间/shíjiān 吃饭/chīfàn 。/", "ko": "요즘 너무 바빠서 밥 먹을 시간도 없어요.", "en": "I've been so busy I don't even have time to eat." },
        { "tok": "开会/kāihuì 要/yào 准时/zhǔnshí 到/dào 。/", "ko": "회의에는 정시에 도착해야 해요.", "en": "Be on time for meetings." }
      ]
    },
    {
      "title": { "ko": "일정 변경", "en": "Changing plans" },
      "words": [
        { "h": "推迟", "syl": ["tuī", "chí"], "ko": "미루다", "en": "postpone", "pos": "verb" },
        { "h": "提前", "syl": ["tí", "qián"], "ko": "앞당기다", "en": "bring forward", "pos": "verb" },
        { "h": "取消", "syl": ["qǔ", "xiāo"], "ko": "취소하다", "en": "cancel", "pos": "verb" },
        { "h": "改天", "syl": ["gǎi", "tiān"], "ko": "다른 날로", "en": "another day", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "会议/huìyì 推迟/tuīchí 到/dào 下午/xiàwǔ 三/sān 点/diǎn 。/", "ko": "회의는 오후 3시로 미뤄졌어요.", "en": "The meeting has been pushed back to 3 p.m." },
        { "tok": "客户/kèhù 说/shuō 可以/kěyǐ 把/bǎ 时间/shíjiān 提前/tíqián 。/", "ko": "고객이 시간을 앞당길 수 있다고 해요.", "en": "The client says we can bring the time forward." },
        { "tok": "今天/jīntiān 的/de 课/kè 取消/qǔxiāo 了/le ， 改天/gǎitiān 再/zài 上/shàng 。/", "ko": "오늘 수업은 취소됐고, 다른 날에 다시 해요.", "en": "Today's class is cancelled — we'll do it another day." },
        { "tok": "如果/rúguǒ 你/nǐ 不/bù 方便/fāngbiàn ， 我们/wǒmen 可以/kěyǐ 改期/gǎiqī 。/", "ko": "불편하시면 날짜를 바꿀 수 있어요.", "en": "If it's inconvenient, we can reschedule." }
      ]
    },
    {
      "title": { "ko": "회의에서", "en": "In the meeting" },
      "words": [
        { "h": "讨论", "syl": ["tǎo", "lùn"], "ko": "토론하다", "en": "discuss", "pos": "verb" },
        { "h": "意见", "syl": ["yì", "jiàn"], "ko": "의견", "en": "opinion", "pos": "noun" },
        { "h": "同意", "syl": ["tóng", "yì"], "ko": "동의하다", "en": "agree", "pos": "verb" },
        { "h": "反对", "syl": ["fǎn", "duì"], "ko": "반대하다", "en": "oppose", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "大家/dàjiā 一起/yìqǐ 讨论/tǎolùn 一下/yíxià 这个/zhège 项目/xiàngmù 。/", "ko": "다 같이 이 프로젝트를 한번 얘기해 봅시다.", "en": "Let's all discuss this project." },
        { "tok": "你/nǐ 有/yǒu 什么/shénme 意见/yìjiàn ？/", "ko": "의견 있으세요?", "en": "Do you have any opinions?" },
        { "tok": "我/wǒ 同意/tóngyì 你/nǐ 的/de 想法/xiǎngfǎ ， 但是/dànshì 我/wǒ 有/yǒu 一/yì 个/ge 问题/wèntí 。/", "ko": "당신 생각에 동의하지만, 질문이 하나 있어요.", "en": "I agree with your idea, but I have one question." },
        { "tok": "我/wǒ 反对/fǎnduì 这/zhè 个/ge 决定/juédìng 。/", "ko": "저는 이 결정에 반대합니다.", "en": "I oppose this decision." }
      ]
    },
    {
      "title": { "ko": "보고와 결재", "en": "Reports and approval" },
      "words": [
        { "h": "报告", "syl": ["bào", "gào"], "ko": "보고서, 보고하다", "en": "report", "pos": "noun" },
        { "h": "批准", "syl": ["pī", "zhǔn"], "ko": "승인하다", "en": "approve", "pos": "verb" },
        { "h": "签字", "syl": ["qiān", "zì"], "ko": "서명하다", "en": "sign", "pos": "verb" },
        { "h": "文件", "syl": ["wén", "jiàn"], "ko": "서류, 문서", "en": "document", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "明天/míngtiān 要/yào 交/jiāo 报告/bàogào 给/gěi 经理/jīnglǐ 。/", "ko": "내일 보고서를 팀장님께 제출해야 해요.", "en": "I need to hand my report to the manager tomorrow." },
        { "tok": "这个/zhège 文件/wénjiàn 需要/xūyào 经理/jīnglǐ 签字/qiānzì 。/", "ko": "이 서류는 팀장님 서명이 필요해요.", "en": "This document needs the manager's signature." },
        { "tok": "老板/lǎobǎn 批准/pīzhǔn 了/le 我们/wǒmen 的/de 计划/jìhuà 。/", "ko": "사장님이 우리 계획을 승인하셨어요.", "en": "The boss approved our plan." },
        { "tok": "请/qǐng 把/bǎ 复印/fùyìn 件/jiàn 给/gěi 我/wǒ 一/yí 份/fèn 。/", "ko": "복사본 한 부 주세요.", "en": "Please give me a copy." }
      ]
    },
    {
      "title": { "ko": "휴가 내기", "en": "Asking for leave" },
      "words": [
        { "h": "请假", "syl": ["qǐng", "jià"], "ko": "휴가를 신청하다", "en": "ask for leave", "pos": "verb" },
        { "h": "出差", "syl": ["chū", "chāi"], "ko": "출장 가다", "en": "go on a business trip", "pos": "verb" },
        { "h": "升职", "syl": ["shēng", "zhí"], "ko": "승진하다", "en": "get promoted", "pos": "verb" },
        { "h": "来得及", "syl": ["lái", "de", "jí"], "ko": "시간에 댈 수 있다", "en": "in time", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "下/xià 周/zhōu 我/wǒ 想/xiǎng 请假/qǐngjià 三/sān 天/tiān 。/", "ko": "다음 주에 사흘 휴가를 내고 싶어요.", "en": "I'd like to take three days off next week." },
        { "tok": "下/xià 个/ge 月/yuè 我/wǒ 要/yào 去/qù 上海/Shànghǎi 出差/chūchāi 。/", "ko": "다음 달에 상하이로 출장을 가요.", "en": "I'm going on a business trip to Shanghai next month." },
        { "tok": "你/nǐ 的/de 报告/bàogào 来得及/láidejí 写/xiě 完/wán 吗/ma ？/", "ko": "보고서 제시간에 다 쓸 수 있어요?", "en": "Can you finish the report in time?" },
        { "tok": "他/tā 工作/gōngzuò 很/hěn 努力/nǔlì ， 去年/qùnián 升职/shēngzhí 了/le 。/", "ko": "그는 열심히 일해서 작년에 승진했어요.", "en": "He works hard and was promoted last year." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "98주차 정리 시험", "en": "Week 98 review test" },
    "theme": { "ko": "모의고사와 회의 대화", "en": "Mock test and a meeting chat" }
  },
  "mission": {
    "title": { "ko": "회의 시간 바꾸기", "en": "Changing a meeting time" },
    "steps": [
      { "sp": "同事", "tok": "明天/míngtiān 的/de 会议/huìyì 能/néng 不/bù 能/néng 推迟/tuīchí ？/", "ko": "내일 회의 미룰 수 있어요?", "en": "Could we postpone tomorrow's meeting?" },
      { "choose": [
        { "tok": "可以/kěyǐ ， 改到/gǎidào 后天/hòutiān ， 你/nǐ 方便/fāngbiàn 吗/ma ？/", "ko": "좋아요, 모레로 바꿀까요? 괜찮아요?", "en": "Sure — shall we move it to the day after tomorrow?", "ok": true },
        { "tok": "我/wǒ 喜欢/xǐhuan 吃/chī 辣/là 的/de 。/", "ko": "저는 매운 거 좋아해요.", "en": "I like spicy food.", "ok": false } ] },
      { "sp": "同事", "tok": "后天/hòutiān 我/wǒ 有空/yǒukòng 。 但是/dànshì 报告/bàogào 来得及/láidejí 吗/ma ？/", "ko": "모레는 시간 돼요. 근데 보고서 시간 맞출 수 있어요?", "en": "I'm free the day after. But can we finish the report in time?" },
      { "choose": [
        { "tok": "来得及/láidejí ， 我/wǒ 今天/jīntiān 就/jiù 写/xiě 完/wán 。/", "ko": "맞출 수 있어요, 오늘 바로 다 쓸게요.", "en": "Yes — I'll finish writing it today.", "ok": true },
        { "tok": "我/wǒ 反对/fǎnduì 这/zhè 个/ge 决定/juédìng 。 我/wǒ 想/xiǎng 去/qù 长城/Chángchéng 。/", "ko": "저는 이 결정에 반대하고, 만리장성에 가고 싶어요.", "en": "I oppose this decision — and I want to go to the Great Wall.", "ok": false } ] }
    ]
  }
};
