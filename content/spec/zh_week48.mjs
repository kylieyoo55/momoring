// Chinese week 48: doing things at once, in order, suddenly, finally - and how things change.
export default {
  "week": 48,
  "qBase": 6741,
  "weekTheme": { "ko": "순서와 변화", "en": "Order and change" },
  "grammar": {
    "text": {
      "ko": "一边 A 一边 B: A하면서 B해요. 先 A, 然后 B: 먼저 A하고 그다음 B해요. 终于: 드디어. 又: 또(이미 일어난 일의 반복).",
      "en": "一边 A 一边 B: do A while doing B. 先 A, 然后 B: first A, then B. 终于: finally. 又: again (for something that already happened)."
    },
    "examples": ["zh-s48d1-1", "zh-s48d2-1"]
  },
  "days": [
    {
      "title": { "ko": "~하면서 ~해요", "en": "Doing two things at once" },
      "words": [
        { "h": "一边", "syl": ["yì", "biān"], "ko": "~하면서", "en": "while (doing)", "pos": "adv" },
        { "h": "跳舞", "syl": ["tiào", "wǔ"], "ko": "춤추다", "en": "dance", "pos": "verb" },
        { "h": "打扫", "syl": ["dǎ", "sǎo"], "ko": "청소하다", "en": "clean", "pos": "verb" },
        { "h": "一会儿", "syl": ["yí", "huì", "r"], "ko": "잠시", "en": "a moment", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 一边/yìbiān 听/tīng 音乐/yīnyuè 一边/yìbiān 打扫/dǎsǎo 房间/fángjiān 。/", "ko": "음악을 들으면서 방을 청소해요.", "en": "I clean my room while listening to music." },
        { "tok": "她/tā 一边/yìbiān 唱歌/chànggē 一边/yìbiān 跳舞/tiàowǔ 。/", "ko": "그녀는 노래하면서 춤을 춰요.", "en": "She sings while she dances." },
        { "tok": "不要/búyào 一边/yìbiān 吃饭/chīfàn 一边/yìbiān 看/kàn 手机/shǒujī 。/", "ko": "밥 먹으면서 휴대폰 보지 마세요.", "en": "Don't look at your phone while eating." },
        { "tok": "请/qǐng 等/děng 一会儿/yíhuìr 。/", "ko": "잠시만 기다려 주세요.", "en": "Please wait a moment." }
      ]
    },
    {
      "title": { "ko": "먼저, 그다음에", "en": "First, then" },
      "words": [
        { "h": "先", "syl": ["xiān"], "ko": "먼저", "en": "first", "pos": "adv" },
        { "h": "然后", "syl": ["rán", "hòu"], "ko": "그다음에", "en": "then, after that", "pos": "conj" },
        { "h": "完", "syl": ["wán"], "ko": "다 하다, 끝내다", "en": "finish", "pos": "verb" },
        { "h": "刚才", "syl": ["gāng", "cái"], "ko": "방금", "en": "just now", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 先/xiān 洗手/xǐshǒu ， 然后/ránhòu 吃饭/chīfàn 。/", "ko": "먼저 손을 씻고 그다음에 밥을 먹어요.", "en": "First I wash my hands, then I eat." },
        { "tok": "你/nǐ 吃/chī 完/wán 了/le 吗/ma ？/", "ko": "다 먹었어요?", "en": "Are you done eating?" },
        { "tok": "我/wǒ 先/xiān 做/zuò 完/wán 作业/zuòyè 。/", "ko": "숙제부터 다 할게요.", "en": "I'll finish my homework first." },
        { "tok": "刚才/gāngcái 谁/shéi 给/gěi 我/wǒ 打/dǎ 电话/diànhuà ？/", "ko": "방금 누가 나한테 전화했어요?", "en": "Who called me just now?" }
      ]
    },
    {
      "title": { "ko": "갑자기!", "en": "Suddenly!" },
      "words": [
        { "h": "突然", "syl": ["tū", "rán"], "ko": "갑자기", "en": "suddenly", "pos": "adv" },
        { "h": "停", "syl": ["tíng"], "ko": "멈추다, 그치다", "en": "stop", "pos": "verb" },
        { "h": "发现", "syl": ["fā", "xiàn"], "ko": "발견하다, 알아차리다", "en": "discover, notice", "pos": "verb" },
        { "h": "后来", "syl": ["hòu", "lái"], "ko": "나중에, 그 뒤에", "en": "afterwards, later", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "突然/tūrán 下雨/xiàyǔ 了/le 。/", "ko": "갑자기 비가 왔어요.", "en": "It suddenly started raining." },
        { "tok": "雨/yǔ 停/tíng 了/le 。/", "ko": "비가 그쳤어요.", "en": "The rain stopped." },
        { "tok": "我/wǒ 发现/fāxiàn 钥匙/yàoshi 不/bú 见/jiàn 了/le 。/", "ko": "열쇠가 없어진 걸 알았어요.", "en": "I noticed my keys were gone." },
        { "tok": "后来/hòulái 我/wǒ 在/zài 包/bāo 里/li 找/zhǎo 到/dào 了/le 。/", "ko": "나중에 가방 안에서 찾았어요.", "en": "Later I found them in my bag." }
      ]
    },
    {
      "title": { "ko": "드디어, 또", "en": "Finally, again" },
      "words": [
        { "h": "终于", "syl": ["zhōng", "yú"], "ko": "드디어", "en": "finally", "pos": "adv" },
        { "h": "又", "syl": ["yòu"], "ko": "또", "en": "again", "pos": "adv" },
        { "h": "变", "syl": ["biàn"], "ko": "변하다", "en": "change, become", "pos": "verb" },
        { "h": "头发", "syl": ["tóu", "fa"], "ko": "머리카락", "en": "hair", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 终于/zhōngyú 做/zuò 完/wán 了/le ！/", "ko": "드디어 다 했어요!", "en": "I've finally finished!" },
        { "tok": "他/tā 又/yòu 迟到/chídào 了/le 。/", "ko": "그는 또 지각했어요.", "en": "He was late again." },
        { "tok": "天气/tiānqì 变/biàn 冷/lěng 了/le 。/", "ko": "날씨가 추워졌어요.", "en": "The weather has turned cold." },
        { "tok": "你/nǐ 的/de 头发/tóufa 变/biàn 短/duǎn 了/le 。/", "ko": "머리가 짧아졌네요.", "en": "Your hair got shorter." }
      ]
    },
    {
      "title": { "ko": "많이 변했어요", "en": "So much has changed" },
      "words": [
        { "h": "变化", "syl": ["biàn", "huà"], "ko": "변화", "en": "change", "pos": "noun" },
        { "h": "长大", "syl": ["zhǎng", "dà"], "ko": "자라다", "en": "grow up", "pos": "verb" },
        { "h": "小时候", "syl": ["xiǎo", "shí", "hou"], "ko": "어릴 때", "en": "as a child", "pos": "noun" },
        { "h": "同时", "syl": ["tóng", "shí"], "ko": "동시에", "en": "at the same time", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "这个/zhège 城市/chéngshì 的/de 变化/biànhuà 很/hěn 大/dà 。/", "ko": "이 도시는 변화가 커요.", "en": "This city has changed a lot." },
        { "tok": "孩子/háizi 长大/zhǎngdà 了/le 。/", "ko": "아이가 다 컸어요.", "en": "The child has grown up." },
        { "tok": "小时候/xiǎoshíhou 我/wǒ 很/hěn 喜欢/xǐhuan 跳舞/tiàowǔ 。/", "ko": "어릴 때 저는 춤추는 걸 아주 좋아했어요.", "en": "As a child I loved dancing." },
        { "tok": "我们/wǒmen 同时/tóngshí 到/dào 了/le 。/", "ko": "우리는 동시에 도착했어요.", "en": "We arrived at the same time." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "48주차 정리 시험", "en": "Week 48 review test" },
    "theme": { "ko": "모의고사와 근황 대화", "en": "Mock test and a catch-up chat" }
  },
  "mission": {
    "title": { "ko": "오랜만에 만난 친구", "en": "Meeting an old friend" },
    "steps": [
      { "sp": "朋友", "tok": "你/nǐ 的/de 头发/tóufa 变/biàn 短/duǎn 了/le 。/", "ko": "너 머리 짧아졌네.", "en": "Your hair is shorter." },
      { "choose": [
        { "tok": "对/duì ， 你/nǐ 也/yě 变/biàn 了/le 很/hěn 多/duō 。/", "ko": "응, 너도 많이 변했다.", "en": "Yeah, you've changed a lot too.", "ok": true },
        { "tok": "请/qǐng 等/děng 一会儿/yíhuìr 。/", "ko": "잠시만 기다려 주세요.", "en": "Please wait a moment." }
      ] },
      { "sp": "朋友", "tok": "我/wǒ 终于/zhōngyú 找/zhǎo 到/dào 工作/gōngzuò 了/le ！/", "ko": "나 드디어 일자리 구했어!", "en": "I finally found a job!" },
      { "choose": [
        { "tok": "太/tài 好/hǎo 了/le ！ 我们/wǒmen 先/xiān 去/qù 吃饭/chīfàn ， 然后/ránhòu 聊天/liáotiān 。/", "ko": "잘됐다! 먼저 밥 먹고 그다음에 얘기하자.", "en": "Great! Let's eat first, then chat.", "ok": true },
        { "tok": "雨/yǔ 停/tíng 了/le 。/", "ko": "비가 그쳤어.", "en": "The rain stopped." }
      ] }
    ]
  }
};
