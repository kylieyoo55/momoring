// Chinese week 80: meetings and presentations - running a meeting, preparing slides, reporting progress, proposals, wrapping up.
export default {
  "week": 80,
  "qBase": 11221,
  "weekTheme": { "ko": "회의와 발표", "en": "Meetings and presentations" },
  "grammar": {
    "text": {
      "ko": "首先…然后…最后: 먼저…그다음…마지막으로. 对 + 대상 + 提出 + 의견: ~에 대해 의견을 내요. 동사 + 得 + 很 + 형용사: ~하게 …했어요 (讲得很清楚).",
      "en": "首先…然后…最后: first… then… finally. 对…提出意见: raise points about... . Verb + 得 + adj: did it ... (讲得很清楚)."
    },
    "examples": ["zh-s80d5-1", "zh-s80d4-1", "zh-s80d2-4"]
  },
  "days": [
    {
      "title": { "ko": "회의 진행하기", "en": "Running a meeting" },
      "words": [
        { "h": "主持", "syl": ["zhǔ", "chí"], "ko": "진행하다, 사회를 보다", "en": "chair, host", "pos": "verb" },
        { "h": "发言", "syl": ["fā", "yán"], "ko": "발언하다", "en": "speak (at a meeting)", "pos": "verb" },
        { "h": "记录", "syl": ["jì", "lù"], "ko": "기록하다", "en": "take minutes, record", "pos": "verb" },
        { "h": "举手", "syl": ["jǔ", "shǒu"], "ko": "손을 들다", "en": "raise one's hand", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "今天/jīntiān 的/de 会议/huìyì 由/yóu 张/Zhāng 经理/jīnglǐ 主持/zhǔchí 。/", "ko": "오늘 회의는 장 매니저가 진행해요.", "en": "Manager Zhang is chairing today's meeting." },
        { "tok": "下面/xiàmiàn 请/qǐng 小/xiǎo 李/Lǐ 发言/fāyán 。/", "ko": "다음은 샤오리가 발언해 주세요.", "en": "Next, Xiao Li, please." },
        { "tok": "开会/kāihuì 的/de 时候/shíhou 请/qǐng 你/nǐ 记录/jìlù 一下/yíxià 。/", "ko": "회의할 때 기록 좀 해 주세요.", "en": "Please take minutes during the meeting." },
        { "tok": "有/yǒu 问题/wèntí 的/de 人/rén 请/qǐng 举手/jǔshǒu 。/", "ko": "질문 있는 분은 손을 들어 주세요.", "en": "Raise your hand if you have a question." }
      ]
    },
    {
      "title": { "ko": "발표 준비", "en": "Preparing a presentation" },
      "words": [
        { "h": "演讲", "syl": ["yǎn", "jiǎng"], "ko": "연설, 발표", "en": "speech, talk", "pos": "noun" },
        { "h": "资料", "syl": ["zī", "liào"], "ko": "자료", "en": "materials, data", "pos": "noun" },
        { "h": "幻灯片", "syl": ["huàn", "dēng", "piàn"], "ko": "슬라이드", "en": "slides", "pos": "noun" },
        { "h": "屏幕", "syl": ["píng", "mù"], "ko": "화면, 스크린", "en": "screen", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "明天/míngtiān 我/wǒ 要/yào 用/yòng 中文/Zhōngwén 做/zuò 演讲/yǎnjiǎng 。/", "ko": "내일 중국어로 발표를 해야 해요.", "en": "Tomorrow I'm giving a talk in Chinese." },
        { "tok": "我/wǒ 在/zài 图书馆/túshūguǎn 找/zhǎo 资料/zīliào 。/", "ko": "도서관에서 자료를 찾고 있어요.", "en": "I'm looking for materials in the library." },
        { "tok": "幻灯片/huàndēngpiàn 不/bú 要/yào 写/xiě 太/tài 多/duō 字/zì 。/", "ko": "슬라이드에 글자를 너무 많이 쓰지 마세요.", "en": "Don't put too many words on the slides." },
        { "tok": "屏幕/píngmù 上/shang 的/de 字/zì 太/tài 小/xiǎo 了/le ， 看/kàn 不/bu 清楚/qīngchu 。/", "ko": "화면 글씨가 너무 작아서 잘 안 보여요.", "en": "The text on screen is too small to read." }
      ]
    },
    {
      "title": { "ko": "진행 상황 보고", "en": "Reporting progress" },
      "words": [
        { "h": "汇报", "syl": ["huì", "bào"], "ko": "보고하다", "en": "report (to a superior)", "pos": "verb" },
        { "h": "图表", "syl": ["tú", "biǎo"], "ko": "도표, 그래프", "en": "chart", "pos": "noun" },
        { "h": "进度", "syl": ["jìn", "dù"], "ko": "진도, 진행 상황", "en": "progress", "pos": "noun" },
        { "h": "效果", "syl": ["xiào", "guǒ"], "ko": "효과", "en": "effect, result", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 来/lái 汇报/huìbào 一下/yíxià 这/zhè 个/ge 月/yuè 的/de 工作/gōngzuò 。/", "ko": "이번 달 업무를 보고드리겠습니다.", "en": "Let me report on this month's work." },
        { "tok": "大家/dàjiā 看/kàn 这个/zhège 图表/túbiǎo 。/", "ko": "모두 이 도표를 봐 주세요.", "en": "Everyone, look at this chart." },
        { "tok": "项目/xiàngmù 的/de 进度/jìndù 比/bǐ 计划/jìhuà 慢/màn 一点儿/yìdiǎnr 。/", "ko": "프로젝트 진도가 계획보다 조금 늦어요.", "en": "The project is a little behind schedule." },
        { "tok": "新/xīn 方法/fāngfǎ 的/de 效果/xiàoguǒ 很/hěn 好/hǎo 。/", "ko": "새 방법의 효과가 아주 좋아요.", "en": "The new method works really well." }
      ]
    },
    {
      "title": { "ko": "의견 내기", "en": "Making proposals" },
      "words": [
        { "h": "提出", "syl": ["tí", "chū"], "ko": "제시하다, 내놓다", "en": "put forward", "pos": "verb" },
        { "h": "观点", "syl": ["guān", "diǎn"], "ko": "관점, 견해", "en": "viewpoint", "pos": "noun" },
        { "h": "方案", "syl": ["fāng", "àn"], "ko": "방안, 계획안", "en": "plan, proposal", "pos": "noun" },
        { "h": "批评", "syl": ["pī", "píng"], "ko": "비판하다, 지적하다", "en": "criticise", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "他/tā 对/duì 这个/zhège 计划/jìhuà 提出/tíchū 了/le 很/hěn 多/duō 意见/yìjiàn 。/", "ko": "그는 이 계획에 대해 의견을 많이 냈어요.", "en": "He raised lots of points about this plan." },
        { "tok": "我/wǒ 同意/tóngyì 你/nǐ 的/de 观点/guāndiǎn 。/", "ko": "당신 관점에 동의해요.", "en": "I agree with your view." },
        { "tok": "我们/wǒmen 有/yǒu 两/liǎng 个/ge 方案/fāng'àn ， 你/nǐ 觉得/juéde 哪个/nǎge 好/hǎo ？/", "ko": "방안이 두 개 있는데 어느 게 나아요?", "en": "We have two proposals — which do you prefer?" },
        { "tok": "经理/jīnglǐ 批评/pīpíng 了/le 他/tā ， 因为/yīnwèi 他/tā 又/yòu 迟到/chídào 了/le 。/", "ko": "그가 또 지각해서 매니저가 지적했어요.", "en": "The manager criticised him for being late again." }
      ]
    },
    {
      "title": { "ko": "회의 마무리", "en": "Wrapping up" },
      "words": [
        { "h": "总结", "syl": ["zǒng", "jié"], "ko": "정리하다, 총결산", "en": "sum up", "pos": "verb" },
        { "h": "结论", "syl": ["jié", "lùn"], "ko": "결론", "en": "conclusion", "pos": "noun" },
        { "h": "顺利", "syl": ["shùn", "lì"], "ko": "순조롭다", "en": "smooth, successful", "pos": "adj" },
        { "h": "自信", "syl": ["zì", "xìn"], "ko": "자신감 있다", "en": "confident", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "首先/shǒuxiān 介绍/jièshào 问题/wèntí ， 然后/ránhòu 说/shuō 方案/fāng'àn ， 最后/zuìhòu 总结/zǒngjié 。/", "ko": "먼저 문제를 소개하고, 그다음 방안을 말하고, 마지막으로 정리해요.", "en": "First the problem, then the plan, and finally a summary." },
        { "tok": "开/kāi 了/le 两/liǎng 个/ge 小时/xiǎoshí ， 还是/háishi 没有/méiyǒu 结论/jiélùn 。/", "ko": "두 시간 회의했는데도 결론이 안 났어요.", "en": "Two hours of meeting and still no conclusion." },
        { "tok": "祝/zhù 你/nǐ 明天/míngtiān 的/de 演讲/yǎnjiǎng 一切/yíqiè 顺利/shùnlì ！/", "ko": "내일 발표 다 잘되길 바라요!", "en": "Good luck with your talk tomorrow!" },
        { "tok": "他/tā 讲/jiǎng 得/de 很/hěn 清楚/qīngchu ， 也/yě 很/hěn 自信/zìxìn 。/", "ko": "그는 아주 명확하고 자신감 있게 말했어요.", "en": "He spoke clearly and confidently." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "80주차 정리 시험", "en": "Week 80 review test" },
    "theme": { "ko": "모의고사와 회의 대화", "en": "Mock test and a meeting chat" }
  },
  "mission": {
    "title": { "ko": "회의에서 보고하기", "en": "Reporting at a meeting" },
    "steps": [
      { "sp": "经理", "tok": "小/xiǎo 李/Lǐ ， 请/qǐng 你/nǐ 汇报/huìbào 一下/yíxià 项目/xiàngmù 的/de 进度/jìndù 。/", "ko": "샤오리, 프로젝트 진행 상황을 보고해 주세요.", "en": "Xiao Li, please report on the project's progress." },
      { "choose": [
        { "tok": "好/hǎo 的/de 。 请/qǐng 大家/dàjiā 看/kàn 屏幕/píngmù 上/shang 的/de 图表/túbiǎo 。/", "ko": "네. 모두 화면의 도표를 봐 주세요.", "en": "Sure. Please look at the chart on the screen.", "ok": true },
        { "tok": "有/yǒu 问题/wèntí 的/de 人/rén 请/qǐng 举手/jǔshǒu 。/", "ko": "질문 있는 분 손 드세요.", "en": "Raise your hand if you have questions." }
      ] },
      { "sp": "经理", "tok": "进度/jìndù 有点儿/yǒudiǎnr 慢/màn ， 你/nǐ 有/yǒu 什么/shénme 方案/fāng'àn ？/", "ko": "진도가 좀 늦네요, 어떤 방안이 있어요?", "en": "We're a bit behind — what's your plan?" },
      { "choose": [
        { "tok": "我/wǒ 建议/jiànyì 下/xià 个/ge 星期/xīngqī 多/duō 加/jiā 两/liǎng 个/ge 人/rén 。/", "ko": "다음 주에 두 명을 더 투입하는 걸 제안해요.", "en": "I suggest adding two more people next week.", "ok": true },
        { "tok": "祝/zhù 你/nǐ 一切/yíqiè 顺利/shùnlì ！/", "ko": "다 잘되길 바라요!", "en": "Good luck with everything!" }
      ] }
    ]
  }
};
