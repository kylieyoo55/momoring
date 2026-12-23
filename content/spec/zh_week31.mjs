// Chinese week 31: health - saying where it hurts, catching a cold, taking medicine.
export default {
  "week": 31,
  "qBase": 4361,
  "weekTheme": { "ko": "몸과 건강", "en": "Body and health" },
  "grammar": {
    "text": {
      "ko": "哪儿 + 不舒服 (어디가 불편해요?), 我 + 身体部位 + 疼 (~가 아파요): 我头疼 (머리가 아파요).",
      "en": "哪儿 + 不舒服 (where do you feel unwell?), 我 + body part + 疼 (my ~ hurts): 我头疼 (my head hurts)."
    },
    "examples": ["zh-s31d1-1", "zh-s31d2-1"]
  },
  "days": [
    {
      "title": { "ko": "어디가 아파요?", "en": "Where does it hurt?" },
      "words": [
        { "h": "头", "syl": ["tóu"], "ko": "머리", "en": "head", "pos": "noun" },
        { "h": "疼", "syl": ["téng"], "ko": "아프다", "en": "hurt", "pos": "adj" },
        { "h": "肚子", "syl": ["dù", "zi"], "ko": "배", "en": "stomach", "pos": "noun" },
        { "h": "生病", "syl": ["shēng", "bìng"], "ko": "병이 나다", "en": "get sick", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "你/nǐ 哪儿/nǎr 不/bù 舒服/shūfu ？/", "ko": "어디가 불편해요?", "en": "Where do you feel unwell?" },
        { "tok": "我/wǒ 头/tóu 疼/téng 。/", "ko": "머리가 아파요.", "en": "My head hurts." },
        { "tok": "我/wǒ 肚子/dùzi 疼/téng 。/", "ko": "배가 아파요.", "en": "My stomach hurts." },
        { "tok": "我/wǒ 生病/shēngbìng 了/le 。/", "ko": "병이 났어요.", "en": "I am sick." }
      ]
    },
    {
      "title": { "ko": "감기에 걸렸어요", "en": "Caught a cold" },
      "words": [
        { "h": "感冒", "syl": ["gǎn", "mào"], "ko": "감기", "en": "cold", "pos": "noun" },
        { "h": "咳嗽", "syl": ["ké", "sou"], "ko": "기침하다", "en": "cough", "pos": "verb" },
        { "h": "发烧", "syl": ["fā", "shāo"], "ko": "열이 나다", "en": "have a fever", "pos": "verb" },
        { "h": "多", "syl": ["duō"], "ko": "많이", "en": "more, a lot", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "我/wǒ 感冒/gǎnmào 了/le 。/", "ko": "감기에 걸렸어요.", "en": "I have a cold." },
        { "tok": "我/wǒ 咳嗽/késou 。/", "ko": "기침이 나요.", "en": "I am coughing." },
        { "tok": "你/nǐ 发烧/fāshāo 了/le 吗/ma ？/", "ko": "열이 나요?", "en": "Do you have a fever?" },
        { "tok": "多/duō 休息/xiūxi 。/", "ko": "많이 쉬세요.", "en": "Rest a lot." }
      ]
    },
    {
      "title": { "ko": "약국에서", "en": "At the pharmacy" },
      "words": [
        { "h": "吃药", "syl": ["chī", "yào"], "ko": "약을 먹다", "en": "take medicine", "pos": "verb" },
        { "h": "片", "syl": ["piàn"], "ko": "알, 장 (약 세는 단위)", "en": "tablet (measure)", "pos": "measure" },
        { "h": "饭后", "syl": ["fàn", "hòu"], "ko": "식후", "en": "after meals", "pos": "time" },
        { "h": "药房", "syl": ["yào", "fáng"], "ko": "약국", "en": "pharmacy", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "请/qǐng 给/gěi 我/wǒ 药/yào 。/", "ko": "약 주세요.", "en": "Please give me some medicine." },
        { "tok": "这/zhè 个/gè 药/yào 饭后/fànhòu 吃/chī 。/", "ko": "이 약은 식후에 드세요.", "en": "Take this medicine after meals." },
        { "tok": "药房/yàofáng 在/zài 哪儿/nǎr ？/", "ko": "약국은 어디예요?", "en": "Where is the pharmacy?" },
        { "tok": "我/wǒ 吃/chī 药/yào 了/le 。/", "ko": "약을 먹었어요.", "en": "I took the medicine." }
      ]
    },
    {
      "title": { "ko": "나아지고 있어요", "en": "Getting better" },
      "words": [
        { "h": "好多了", "syl": ["hǎo", "duō", "le"], "ko": "많이 좋아졌다", "en": "much better", "pos": "phrase" },
        { "h": "担心", "syl": ["dān", "xīn"], "ko": "걱정하다", "en": "worry", "pos": "verb" },
        { "h": "病", "syl": ["bìng"], "ko": "병", "en": "illness", "pos": "noun" },
        { "h": "小心", "syl": ["xiǎo", "xīn"], "ko": "조심하다", "en": "be careful", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 好多了/hǎoduōle 。/", "ko": "많이 좋아졌어요.", "en": "I am much better." },
        { "tok": "没关系/méiguānxi 。/", "ko": "괜찮아요.", "en": "Don't worry." },
        { "tok": "你/nǐ 要/yào 小心/xiǎoxīn 。/", "ko": "조심하세요.", "en": "Please be careful." },
        { "tok": "我/wǒ 的/de 病/bìng 好/hǎo 了/le 。/", "ko": "제 병이 나았어요.", "en": "My illness is cured." }
      ]
    },
    {
      "title": { "ko": "건강 습관 만들기", "en": "Healthy habits" },
      "words": [
        { "h": "健康", "syl": ["jiàn", "kāng"], "ko": "건강하다", "en": "healthy", "pos": "adj" },
        { "h": "早睡", "syl": ["zǎo", "shuì"], "ko": "일찍 자다", "en": "go to bed early", "pos": "verb" },
        { "h": "早起", "syl": ["zǎo", "qǐ"], "ko": "일찍 일어나다", "en": "get up early", "pos": "verb" },
        { "h": "锻炼", "syl": ["duàn", "liàn"], "ko": "운동하다", "en": "exercise", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "你/nǐ 要/yào 好好/hǎohǎo 休息/xiūxi 。/", "ko": "푹 쉬세요.", "en": "Please rest well." },
        { "tok": "我/wǒ 经常/jīngcháng 锻炼/duànliàn 。/", "ko": "저는 자주 운동해요.", "en": "I often exercise." },
        { "tok": "早睡/zǎoshuì 早起/zǎoqǐ 很/hěn 好/hǎo 。/", "ko": "일찍 자고 일찍 일어나는 게 좋아요.", "en": "Going to bed and getting up early is good." },
        { "tok": "多/duō 喝/hē 水/shuǐ ，/ 好好/hǎohǎo 休息/xiūxi 。/", "ko": "물을 많이 마시고 푹 쉬세요.", "en": "Drink a lot of water and rest well." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "31주차 정리 시험", "en": "Week 31 review test" },
    "theme": { "ko": "주간 모의고사와 병원 대화", "en": "Weekly mock test and a doctor chat" }
  },
  "mission": {
    "title": { "ko": "의사에게 증상 말하기", "en": "Describing symptoms to the doctor" },
    "steps": [
      { "sp": "医生", "tok": "你/nǐ 哪儿/nǎr 不/bù 舒服/shūfu ？/", "ko": "어디가 불편하세요?", "en": "Where do you feel unwell?" },
      { "choose": [
        { "tok": "我/wǒ 头/tóu 疼/téng 。/", "ko": "머리가 아파요.", "en": "My head hurts.", "ok": true },
        { "tok": "我/wǒ 很/hěn 好/hǎo 。/", "ko": "저는 잘 지내요.", "en": "I am fine." }
      ] },
      { "sp": "医生", "tok": "发烧/fāshāo 了/le 吗/ma ？/", "ko": "열이 나요?", "en": "Do you have a fever?" },
      { "choose": [
        { "tok": "我/wǒ 发烧/fāshāo 了/le 。/", "ko": "열이 나요.", "en": "I have a fever.", "ok": true },
        { "tok": "我/wǒ 不/bù 喝/hē 水/shuǐ 。/", "ko": "저는 물을 안 마셔요.", "en": "I don't drink water." }
      ] },
      { "sp": "医生", "tok": "饭后/fànhòu 吃/chī 药/yào 。/ 多/duō 休息/xiūxi 。/", "ko": "식후에 약 드시고 많이 쉬세요.", "en": "Take the medicine after meals and rest a lot." },
      { "choose": [
        { "tok": "谢谢/xièxie 你/nǐ 。/ 我/wǒ 会/huì 小心/xiǎoxīn 的/de 。/", "ko": "감사합니다. 조심할게요.", "en": "Thank you. I will be careful.", "ok": true },
        { "tok": "我/wǒ 很/hěn 累/lèi 。/", "ko": "저는 피곤해요.", "en": "I am tired." }
      ] }
    ]
  }
};
