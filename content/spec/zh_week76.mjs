// Chinese week 76: extreme weather - forecasts and freezing, storms, typhoons, earthquakes and floods, heat and cold.
export default {
  "week": 76,
  "qBase": 10661,
  "weekTheme": { "ko": "날씨와 자연재해", "en": "Wild weather and disasters" },
  "grammar": {
    "text": {
      "ko": "听说: ~라고 해요 (听说明天有台风). 동사 + 起 + 목적어 + 来: ~하기 시작해요 (刮起风来了). 小心别 + 동사: ~하지 않게 조심해요 (小心别着凉).",
      "en": "听说: I hear that... (听说明天有台风). Verb + 起 + object + 来: start to... (刮起风来了). 小心别 + verb: careful not to... (小心别着凉)."
    },
    "examples": ["zh-s76d3-1", "zh-s76d2-1", "zh-s76d5-4"]
  },
  "days": [
    {
      "title": { "ko": "일기예보", "en": "The forecast" },
      "words": [
        { "h": "天气预报", "syl": ["tiān", "qì", "yù", "bào"], "ko": "일기예보", "en": "weather forecast", "pos": "noun" },
        { "h": "气温", "syl": ["qì", "wēn"], "ko": "기온", "en": "temperature", "pos": "noun" },
        { "h": "零下", "syl": ["líng", "xià"], "ko": "영하", "en": "below zero", "pos": "noun" },
        { "h": "结冰", "syl": ["jié", "bīng"], "ko": "얼다", "en": "freeze", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "天气预报/tiānqìyùbào 说/shuō 明天/míngtiān 下雪/xiàxuě 。/", "ko": "일기예보에서 내일 눈이 온대요.", "en": "The forecast says it'll snow tomorrow." },
        { "tok": "今天/jīntiān 气温/qìwēn 是/shì 多少/duōshao 度/dù ？/", "ko": "오늘 기온이 몇 도예요?", "en": "What's the temperature today?" },
        { "tok": "北京/Běijīng 的/de 冬天/dōngtiān 常常/chángcháng 零下/língxià 十/shí 度/dù 。/", "ko": "베이징 겨울은 자주 영하 10도예요.", "en": "Beijing winters are often minus ten." },
        { "tok": "太/tài 冷/lěng 了/le ， 湖/hú 上/shang 结冰/jiébīng 了/le 。/", "ko": "너무 추워서 호수가 얼었어요.", "en": "It's so cold the lake has frozen." }
      ]
    },
    {
      "title": { "ko": "천둥 번개", "en": "Thunder and lightning" },
      "words": [
        { "h": "刮风", "syl": ["guā", "fēng"], "ko": "바람이 불다", "en": "be windy", "pos": "verb" },
        { "h": "打雷", "syl": ["dǎ", "léi"], "ko": "천둥 치다", "en": "thunder", "pos": "verb" },
        { "h": "闪电", "syl": ["shǎn", "diàn"], "ko": "번개", "en": "lightning", "pos": "noun" },
        { "h": "暴雨", "syl": ["bào", "yǔ"], "ko": "폭우", "en": "rainstorm", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "外面/wàimiàn 刮/guā 起/qǐ 风/fēng 来/lái 了/le 。/", "ko": "밖에 바람이 불기 시작했어요.", "en": "It's started getting windy outside." },
        { "tok": "打雷/dǎléi 了/le ， 孩子/háizi 很/hěn 害怕/hàipà 。/", "ko": "천둥이 쳐서 아이가 무서워해요.", "en": "It's thundering, and the child is scared." },
        { "tok": "你/nǐ 看/kàn ， 天上/tiānshang 有/yǒu 闪电/shǎndiàn ！/", "ko": "봐, 하늘에 번개가 쳐!", "en": "Look, lightning in the sky!" },
        { "tok": "下/xià 暴雨/bàoyǔ 的/de 时候/shíhou 别/bié 出门/chūmén 。/", "ko": "폭우가 올 때는 외출하지 마세요.", "en": "Don't go out in a rainstorm." }
      ]
    },
    {
      "title": { "ko": "태풍이 와요", "en": "A typhoon is coming" },
      "words": [
        { "h": "台风", "syl": ["tái", "fēng"], "ko": "태풍", "en": "typhoon", "pos": "noun" },
        { "h": "停课", "syl": ["tíng", "kè"], "ko": "휴교하다", "en": "cancel classes", "pos": "verb" },
        { "h": "危险", "syl": ["wēi", "xiǎn"], "ko": "위험하다", "en": "dangerous", "pos": "adj" },
        { "h": "躲", "syl": ["duǒ"], "ko": "피하다, 숨다", "en": "hide, shelter", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "听说/tīngshuō 明天/míngtiān 有/yǒu 台风/táifēng 。/", "ko": "내일 태풍이 온대요.", "en": "I hear there's a typhoon tomorrow." },
        { "tok": "因为/yīnwèi 台风/táifēng ， 学校/xuéxiào 停课/tíngkè 了/le 。/", "ko": "태풍 때문에 학교가 휴교했어요.", "en": "School's cancelled because of the typhoon." },
        { "tok": "台风/táifēng 天/tiān 出门/chūmén 很/hěn 危险/wēixiǎn 。/", "ko": "태풍 부는 날 외출하면 위험해요.", "en": "Going out in a typhoon is dangerous." },
        { "tok": "下雨/xiàyǔ 了/le ， 我们/wǒmen 先/xiān 去/qù 商店/shāngdiàn 里/li 躲/duǒ 一下/yíxià 。/", "ko": "비가 오니까 먼저 가게 안에서 좀 피해요.", "en": "It's raining — let's shelter in the shop for a bit." }
      ]
    },
    {
      "title": { "ko": "지진과 홍수", "en": "Earthquakes and floods" },
      "words": [
        { "h": "地震", "syl": ["dì", "zhèn"], "ko": "지진", "en": "earthquake", "pos": "noun" },
        { "h": "洪水", "syl": ["hóng", "shuǐ"], "ko": "홍수", "en": "flood", "pos": "noun" },
        { "h": "受伤", "syl": ["shòu", "shāng"], "ko": "다치다", "en": "get hurt", "pos": "verb" },
        { "h": "救", "syl": ["jiù"], "ko": "구하다", "en": "rescue, save", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "昨天/zuótiān 晚上/wǎnshang 有/yǒu 一/yí 次/cì 小/xiǎo 地震/dìzhèn 。/", "ko": "어젯밤에 작은 지진이 한 번 있었어요.", "en": "There was a small earthquake last night." },
        { "tok": "这个/zhège 地方/dìfang 发生/fāshēng 了/le 洪水/hóngshuǐ 。/", "ko": "이 지역에 홍수가 났어요.", "en": "This area has been flooded." },
        { "tok": "还好/háihǎo ， 没有/méiyǒu 人/rén 受伤/shòushāng 。/", "ko": "다행히 다친 사람은 없어요.", "en": "Luckily, nobody was hurt." },
        { "tok": "警察/jǐngchá 救/jiù 了/le 很/hěn 多/duō 人/rén 。/", "ko": "경찰이 많은 사람을 구했어요.", "en": "The police rescued many people." }
      ]
    },
    {
      "title": { "ko": "더위와 추위", "en": "Heat and cold" },
      "words": [
        { "h": "炎热", "syl": ["yán", "rè"], "ko": "무덥다", "en": "scorching", "pos": "adj" },
        { "h": "寒冷", "syl": ["hán", "lěng"], "ko": "춥다, 한랭하다", "en": "freezing cold", "pos": "adj" },
        { "h": "中暑", "syl": ["zhòng", "shǔ"], "ko": "더위 먹다", "en": "get heatstroke", "pos": "verb" },
        { "h": "着凉", "syl": ["zháo", "liáng"], "ko": "감기 들다, 한기 들다", "en": "catch a chill", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "这儿/zhèr 的/de 夏天/xiàtiān 非常/fēicháng 炎热/yánrè 。/", "ko": "여기 여름은 아주 무더워요.", "en": "Summers here are scorching." },
        { "tok": "北方/běifāng 的/de 冬天/dōngtiān 很/hěn 寒冷/hánlěng 。/", "ko": "북쪽 지방의 겨울은 아주 추워요.", "en": "Northern winters are freezing." },
        { "tok": "天气/tiānqì 太/tài 热/rè ， 多/duō 喝/hē 水/shuǐ ， 别/bié 中暑/zhòngshǔ 。/", "ko": "날씨가 너무 더우니 물 많이 마시고 더위 먹지 마세요.", "en": "It's so hot — drink lots of water and avoid heatstroke." },
        { "tok": "晚上/wǎnshang 冷/lěng ， 小心/xiǎoxīn 别/bié 着凉/zháoliáng 。/", "ko": "밤엔 추우니 감기 들지 않게 조심해요.", "en": "It's cold at night — careful not to catch a chill." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "76주차 정리 시험", "en": "Week 76 review test" },
    "theme": { "ko": "모의고사와 날씨 대화", "en": "Mock test and a weather chat" }
  },
  "mission": {
    "title": { "ko": "태풍 오는 날 연락하기", "en": "Checking in during a typhoon" },
    "steps": [
      { "sp": "妈妈", "tok": "听说/tīngshuō 你/nǐ 那儿/nàr 有/yǒu 台风/táifēng ， 你/nǐ 没事/méishì 吗/ma ？/", "ko": "거기 태풍 온다던데, 괜찮아?", "en": "I hear there's a typhoon there — are you OK?" },
      { "choose": [
        { "tok": "我/wǒ 没事/méishì ， 学校/xuéxiào 停课/tíngkè 了/le ， 我/wǒ 在/zài 宿舍/sùshè 里/li 。/", "ko": "괜찮아, 학교가 휴교해서 기숙사에 있어.", "en": "I'm fine — classes are off and I'm in my dorm.", "ok": true },
        { "tok": "湖/hú 上/shang 结冰/jiébīng 了/le 。/", "ko": "호수가 얼었어.", "en": "The lake's frozen." }
      ] },
      { "sp": "妈妈", "tok": "外面/wàimiàn 很/hěn 危险/wēixiǎn ， 你/nǐ 别/bié 出门/chūmén 。/", "ko": "밖은 위험하니 나가지 마.", "en": "It's dangerous out there — don't go out." },
      { "choose": [
        { "tok": "放心/fàngxīn ， 我/wǒ 买/mǎi 了/le 很/hěn 多/duō 吃/chī 的/de ， 不/bú 出去/chūqù 。/", "ko": "걱정 마, 먹을 거 많이 사 놔서 안 나가.", "en": "Don't worry — I stocked up on food, I'm staying in.", "ok": true },
        { "tok": "这儿/zhèr 的/de 夏天/xiàtiān 非常/fēicháng 炎热/yánrè 。/", "ko": "여기 여름은 엄청 더워.", "en": "Summers here are scorching." }
      ] }
    ]
  }
};
