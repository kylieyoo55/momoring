// Chinese week 51: sports - favourite sports, at the stadium, cheering, playing football, results.
export default {
  "week": 51,
  "qBase": 7161,
  "weekTheme": { "ko": "스포츠 경기", "en": "Sports and matches" },
  "grammar": {
    "text": {
      "ko": "동사 + 得 + 형용사: ~하는 게 ~해요(踢得很好). 동사 + 숫자 + 次: ~번 하다. 第 + 숫자: ~번째.",
      "en": "verb + 得 + adj: how well something is done (踢得很好). verb + number + 次: do it N times. 第 + number: ordinal (the Nth)."
    },
    "examples": ["zh-s51d4-1", "zh-s51d4-2"]
  },
  "days": [
    {
      "title": { "ko": "무슨 운동 좋아해요?", "en": "What sports do you like?" },
      "words": [
        { "h": "体育", "syl": ["tǐ", "yù"], "ko": "체육, 스포츠", "en": "sports, P.E.", "pos": "noun" },
        { "h": "篮球", "syl": ["lán", "qiú"], "ko": "농구", "en": "basketball", "pos": "noun" },
        { "h": "网球", "syl": ["wǎng", "qiú"], "ko": "테니스", "en": "tennis", "pos": "noun" },
        { "h": "羽毛球", "syl": ["yǔ", "máo", "qiú"], "ko": "배드민턴", "en": "badminton", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "你/nǐ 喜欢/xǐhuan 什么/shénme 体育/tǐyù 运动/yùndòng ？/", "ko": "어떤 운동 좋아해요?", "en": "What sports do you like?" },
        { "tok": "我/wǒ 喜欢/xǐhuan 打/dǎ 篮球/lánqiú 。/", "ko": "저는 농구하는 걸 좋아해요.", "en": "I like playing basketball." },
        { "tok": "周末/zhōumò 我们/wǒmen 去/qù 打/dǎ 网球/wǎngqiú 。/", "ko": "주말에 우리 테니스 치러 가요.", "en": "Let's play tennis this weekend." },
        { "tok": "她/tā 羽毛球/yǔmáoqiú 打/dǎ 得/de 很/hěn 好/hǎo 。/", "ko": "그녀는 배드민턴을 잘 쳐요.", "en": "She plays badminton really well." }
      ]
    },
    {
      "title": { "ko": "경기장에서", "en": "At the stadium" },
      "words": [
        { "h": "场", "syl": ["chǎng"], "ko": "경기를 세는 말", "en": "measure word for matches", "pos": "measure" },
        { "h": "队", "syl": ["duì"], "ko": "팀", "en": "team", "pos": "noun" },
        { "h": "观众", "syl": ["guān", "zhòng"], "ko": "관중", "en": "audience, spectators", "pos": "noun" },
        { "h": "球迷", "syl": ["qiú", "mí"], "ko": "축구(공놀이) 팬", "en": "sports fan", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "今天/jīntiān 晚上/wǎnshang 有/yǒu 一/yì 场/chǎng 足球/zúqiú 比赛/bǐsài 。/", "ko": "오늘 저녁에 축구 경기가 하나 있어요.", "en": "There's a football match tonight." },
        { "tok": "你/nǐ 喜欢/xǐhuan 哪个/nǎge 队/duì ？/", "ko": "어느 팀 좋아해요?", "en": "Which team do you support?" },
        { "tok": "今天/jīntiān 观众/guānzhòng 很/hěn 多/duō 。/", "ko": "오늘 관중이 많아요.", "en": "There's a big crowd today." },
        { "tok": "我/wǒ 是/shì 他们/tāmen 的/de 球迷/qiúmí 。/", "ko": "저는 그 팀 팬이에요.", "en": "I'm a fan of theirs." }
      ]
    },
    {
      "title": { "ko": "대단해요!", "en": "Amazing!" },
      "words": [
        { "h": "厉害", "syl": ["lì", "hai"], "ko": "대단하다", "en": "awesome, impressive", "pos": "adj" },
        { "h": "冠军", "syl": ["guàn", "jūn"], "ko": "우승, 챔피언", "en": "champion", "pos": "noun" },
        { "h": "运动员", "syl": ["yùn", "dòng", "yuán"], "ko": "운동선수", "en": "athlete", "pos": "noun" },
        { "h": "精彩", "syl": ["jīng", "cǎi"], "ko": "멋지다, 훌륭하다", "en": "exciting, brilliant", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "这个/zhège 运动员/yùndòngyuán 真/zhēn 厉害/lìhai ！/", "ko": "이 선수 정말 대단해요!", "en": "This athlete is amazing!" },
        { "tok": "他们/tāmen 是/shì 去年/qùnián 的/de 冠军/guànjūn 。/", "ko": "그들은 작년 우승팀이에요.", "en": "They were last year's champions." },
        { "tok": "今天/jīntiān 的/de 比赛/bǐsài 非常/fēicháng 精彩/jīngcǎi 。/", "ko": "오늘 경기 정말 멋졌어요.", "en": "Today's match was brilliant." },
        { "tok": "加油/jiāyóu ！ 加油/jiāyóu ！/", "ko": "힘내라! 힘내라!", "en": "Go! Go!" }
      ]
    },
    {
      "title": { "ko": "축구하자", "en": "Let's play football" },
      "words": [
        { "h": "踢", "syl": ["tī"], "ko": "차다", "en": "kick", "pos": "verb" },
        { "h": "次", "syl": ["cì"], "ko": "번, 회", "en": "time (occurrence)", "pos": "measure" },
        { "h": "第", "syl": ["dì"], "ko": "제~, ~번째", "en": "ordinal prefix", "pos": "prefix" },
        { "h": "规则", "syl": ["guī", "zé"], "ko": "규칙", "en": "rule", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "他/tā 足球/zúqiú 踢/tī 得/de 很/hěn 好/hǎo 。/", "ko": "그는 축구를 잘해요.", "en": "He plays football really well." },
        { "tok": "我/wǒ 一/yí 个/ge 星期/xīngqī 踢/tī 两/liǎng 次/cì 足球/zúqiú 。/", "ko": "저는 일주일에 두 번 축구해요.", "en": "I play football twice a week." },
        { "tok": "这/zhè 是/shì 我/wǒ 第一/dìyī 次/cì 踢/tī 足球/zúqiú 。/", "ko": "축구하는 건 이번이 처음이에요.", "en": "This is my first time playing football." },
        { "tok": "你/nǐ 懂/dǒng 足球/zúqiú 的/de 规则/guīzé 吗/ma ？/", "ko": "축구 규칙 알아요?", "en": "Do you know the rules of football?" }
      ]
    },
    {
      "title": { "ko": "경기 결과", "en": "The result" },
      "words": [
        { "h": "结果", "syl": ["jié", "guǒ"], "ko": "결과", "en": "result", "pos": "noun" },
        { "h": "失败", "syl": ["shī", "bài"], "ko": "실패하다", "en": "fail, lose", "pos": "verb" },
        { "h": "可惜", "syl": ["kě", "xī"], "ko": "아깝다", "en": "what a pity", "pos": "adj" },
        { "h": "激动", "syl": ["jī", "dòng"], "ko": "흥분하다, 감격하다", "en": "excited, thrilled", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "比赛/bǐsài 结果/jiéguǒ 怎么样/zěnmeyàng ？/", "ko": "경기 결과 어땠어요?", "en": "How did the match end?" },
        { "tok": "我们/wǒmen 队/duì 赢/yíng 了/le ， 大家/dàjiā 都/dōu 很/hěn 激动/jīdòng 。/", "ko": "우리 팀이 이겨서 다들 흥분했어요.", "en": "Our team won and everyone was thrilled." },
        { "tok": "太/tài 可惜/kěxī 了/le ， 我们/wǒmen 输/shū 了/le 。/", "ko": "너무 아까워요, 우리가 졌어요.", "en": "Such a pity — we lost." },
        { "tok": "失败/shībài 了/le 没/méi 关系/guānxi ， 下次/xiàcì 加油/jiāyóu 。/", "ko": "져도 괜찮아요, 다음엔 힘내요.", "en": "It's OK to lose — do better next time." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "51주차 정리 시험", "en": "Week 51 review test" },
    "theme": { "ko": "모의고사와 경기 관람 대화", "en": "Mock test and a match-day chat" }
  },
  "mission": {
    "title": { "ko": "친구와 축구 경기 보기", "en": "Watching a match with a friend" },
    "steps": [
      { "sp": "朋友", "tok": "今天/jīntiān 晚上/wǎnshang 有/yǒu 一/yì 场/chǎng 足球/zúqiú 比赛/bǐsài ， 你/nǐ 去/qù 看/kàn 吗/ma ？/", "ko": "오늘 저녁에 축구 경기 있는데 보러 갈래?", "en": "There's a football match tonight — want to go?" },
      { "choose": [
        { "tok": "去/qù ！ 我/wǒ 是/shì 他们/tāmen 的/de 球迷/qiúmí 。/", "ko": "갈래! 나 그 팀 팬이야.", "en": "Yes! I'm their fan.", "ok": true },
        { "tok": "我/wǒ 喜欢/xǐhuan 打/dǎ 羽毛球/yǔmáoqiú 。/", "ko": "나는 배드민턴 치는 거 좋아해.", "en": "I like playing badminton." }
      ] },
      { "sp": "朋友", "tok": "我们/wǒmen 队/duì 赢/yíng 了/le ！/", "ko": "우리 팀이 이겼어!", "en": "Our team won!" },
      { "choose": [
        { "tok": "太/tài 精彩/jīngcǎi 了/le ！ 他们/tāmen 真/zhēn 厉害/lìhai ！/", "ko": "진짜 멋졌어! 정말 대단해!", "en": "That was brilliant! They're amazing!", "ok": true },
        { "tok": "你/nǐ 懂/dǒng 足球/zúqiú 的/de 规则/guīzé 吗/ma ？/", "ko": "축구 규칙 알아?", "en": "Do you know football's rules?" }
      ] }
    ]
  }
};
