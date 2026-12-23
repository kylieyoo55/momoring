// Chinese week 64: seeing the doctor - symptoms, the check-up, allergies, hospital stays, getting better.
export default {
  "week": 64,
  "qBase": 8981,
  "weekTheme": { "ko": "병원 진료", "en": "At the doctor's" },
  "grammar": {
    "text": {
      "ko": "동사 + 了 + 기간 + 了: ~한 지 ~ 됐어요(疼了三天了). 从 + 때 + 开始: ~부터. 是不是: ~인 거죠?",
      "en": "verb + 了 + duration + 了: it's been going on for... (疼了三天了). 从 + time + 开始: starting from. 是不是: isn't it? / is it that...?"
    },
    "examples": ["zh-s64d1-1", "zh-s64d1-4"]
  },
  "days": [
    {
      "title": { "ko": "어디가 아파요?", "en": "What's wrong?" },
      "words": [
        { "h": "症状", "syl": ["zhèng", "zhuàng"], "ko": "증상", "en": "symptom", "pos": "noun" },
        { "h": "嗓子", "syl": ["sǎng", "zi"], "ko": "목(구멍)", "en": "throat", "pos": "noun" },
        { "h": "拉肚子", "syl": ["lā", "dù", "zi"], "ko": "설사하다", "en": "have diarrhoea", "pos": "verb" },
        { "h": "头疼", "syl": ["tóu", "téng"], "ko": "머리가 아프다", "en": "headache", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 嗓子/sǎngzi 疼/téng 了/le 三/sān 天/tiān 了/le 。/", "ko": "목이 아픈 지 사흘 됐어요.", "en": "My throat has hurt for three days." },
        { "tok": "你/nǐ 有/yǒu 什么/shénme 症状/zhèngzhuàng ？/", "ko": "어떤 증상이 있어요?", "en": "What are your symptoms?" },
        { "tok": "我/wǒ 头疼/tóuténg ， 还/hái 有/yǒu 一点儿/yìdiǎnr 发烧/fāshāo 。/", "ko": "머리가 아프고 열도 조금 있어요.", "en": "I've got a headache and a slight fever." },
        { "tok": "从/cóng 昨天/zuótiān 晚上/wǎnshang 开始/kāishǐ ， 我/wǒ 一直/yìzhí 拉肚子/lādùzi 。/", "ko": "어젯밤부터 계속 설사를 해요.", "en": "I've had diarrhoea since last night." }
      ]
    },
    {
      "title": { "ko": "진찰 받기", "en": "The check-up" },
      "words": [
        { "h": "量", "syl": ["liáng"], "ko": "재다", "en": "measure", "pos": "verb" },
        { "h": "体温", "syl": ["tǐ", "wēn"], "ko": "체온", "en": "body temperature", "pos": "noun" },
        { "h": "血压", "syl": ["xuè", "yā"], "ko": "혈압", "en": "blood pressure", "pos": "noun" },
        { "h": "打针", "syl": ["dǎ", "zhēn"], "ko": "주사를 맞다", "en": "have an injection", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "先/xiān 量/liáng 一下/yíxià 体温/tǐwēn 。/", "ko": "먼저 체온 좀 잴게요.", "en": "Let's take your temperature first." },
        { "tok": "你/nǐ 的/de 血压/xuèyā 有/yǒu 一点儿/yìdiǎnr 高/gāo 。/", "ko": "혈압이 조금 높아요.", "en": "Your blood pressure is a bit high." },
        { "tok": "要/yào 打针/dǎzhēn 吗/ma ？ 我/wǒ 怕/pà 打针/dǎzhēn 。/", "ko": "주사 맞아야 해요? 주사 무서워요.", "en": "Do I need a jab? I'm scared of needles." },
        { "tok": "你/nǐ 是/shì 不/bu 是/shì 感冒/gǎnmào 了/le ？/", "ko": "감기 걸린 거 아니에요?", "en": "Have you caught a cold?" }
      ]
    },
    {
      "title": { "ko": "알레르기", "en": "Allergies" },
      "words": [
        { "h": "过敏", "syl": ["guò", "mǐn"], "ko": "알레르기가 있다", "en": "be allergic", "pos": "verb" },
        { "h": "严重", "syl": ["yán", "zhòng"], "ko": "심각하다", "en": "serious", "pos": "adj" },
        { "h": "处方", "syl": ["chǔ", "fāng"], "ko": "처방전", "en": "prescription", "pos": "noun" },
        { "h": "药店", "syl": ["yào", "diàn"], "ko": "약국", "en": "pharmacy", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 对/duì 牛奶/niúnǎi 过敏/guòmǐn 。/", "ko": "저는 우유 알레르기가 있어요.", "en": "I'm allergic to milk." },
        { "tok": "不/bú 太/tài 严重/yánzhòng ， 别/bié 担心/dānxīn 。/", "ko": "그렇게 심각하지 않으니 걱정 마세요.", "en": "It's not serious, don't worry." },
        { "tok": "这/zhè 是/shì 你/nǐ 的/de 处方/chǔfāng 。/", "ko": "이게 처방전이에요.", "en": "Here's your prescription." },
        { "tok": "你/nǐ 带/dài 处方/chǔfāng 去/qù 药店/yàodiàn 买/mǎi 药/yào 。/", "ko": "처방전 가지고 약국에 가서 약 사세요.", "en": "Take the prescription to the pharmacy." }
      ]
    },
    {
      "title": { "ko": "입원했어요", "en": "In hospital" },
      "words": [
        { "h": "住院", "syl": ["zhù", "yuàn"], "ko": "입원하다", "en": "be in hospital", "pos": "verb" },
        { "h": "出院", "syl": ["chū", "yuàn"], "ko": "퇴원하다", "en": "leave hospital", "pos": "verb" },
        { "h": "手术", "syl": ["shǒu", "shù"], "ko": "수술", "en": "operation", "pos": "noun" },
        { "h": "护士", "syl": ["hù", "shi"], "ko": "간호사", "en": "nurse", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 奶奶/nǎinai 住院/zhùyuàn 了/le 。/", "ko": "할머니가 입원하셨어요.", "en": "My grandma is in hospital." },
        { "tok": "她/tā 明天/míngtiān 做/zuò 手术/shǒushù 。/", "ko": "할머니는 내일 수술해요.", "en": "She has an operation tomorrow." },
        { "tok": "护士/hùshi 对/duì 病人/bìngrén 很/hěn 好/hǎo 。/", "ko": "간호사가 환자들에게 아주 잘해요.", "en": "The nurses are very good to the patients." },
        { "tok": "她/tā 下/xià 个/ge 星期/xīngqī 就/jiù 能/néng 出院/chūyuàn 。/", "ko": "다음 주면 퇴원할 수 있어요.", "en": "She can go home next week." }
      ]
    },
    {
      "title": { "ko": "다 나았어요", "en": "Getting better" },
      "words": [
        { "h": "病人", "syl": ["bìng", "rén"], "ko": "환자", "en": "patient", "pos": "noun" },
        { "h": "恢复", "syl": ["huī", "fù"], "ko": "회복하다", "en": "recover", "pos": "verb" },
        { "h": "好转", "syl": ["hǎo", "zhuǎn"], "ko": "좋아지다", "en": "improve", "pos": "verb" },
        { "h": "看望", "syl": ["kàn", "wàng"], "ko": "문병하다, 찾아뵙다", "en": "visit (someone ill)", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我们/wǒmen 去/qù 医院/yīyuàn 看望/kànwàng 奶奶/nǎinai 。/", "ko": "할머니 문병하러 병원에 가요.", "en": "Let's visit Grandma in hospital." },
        { "tok": "她/tā 的/de 病/bìng 好转/hǎozhuǎn 了/le 。/", "ko": "할머니 병이 좋아졌어요.", "en": "Her illness has improved." },
        { "tok": "手术/shǒushù 以后/yǐhòu 他/tā 恢复/huīfù 得/de 很/hěn 好/hǎo 。/", "ko": "수술 후에 그는 회복이 잘 됐어요.", "en": "He recovered well after the operation." },
        { "tok": "病人/bìngrén 要/yào 多/duō 休息/xiūxi 。/", "ko": "환자는 많이 쉬어야 해요.", "en": "Patients need plenty of rest." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "64주차 정리 시험", "en": "Week 64 review test" },
    "theme": { "ko": "모의고사와 진료 대화", "en": "Mock test and a doctor's visit" }
  },
  "mission": {
    "title": { "ko": "의사에게 증상 말하기", "en": "Telling the doctor your symptoms" },
    "steps": [
      { "sp": "医生", "tok": "你/nǐ 哪儿/nǎr 不/bù 舒服/shūfu ？/", "ko": "어디가 불편해요?", "en": "What seems to be the problem?" },
      { "choose": [
        { "tok": "我/wǒ 嗓子/sǎngzi 疼/téng ， 疼/téng 了/le 三/sān 天/tiān 了/le 。/", "ko": "목이 아파요, 아픈 지 사흘 됐어요.", "en": "My throat hurts — for three days now.", "ok": true },
        { "tok": "我们/wǒmen 去/qù 医院/yīyuàn 看望/kànwàng 奶奶/nǎinai 。/", "ko": "할머니 문병 가요.", "en": "Let's visit Grandma." }
      ] },
      { "sp": "医生", "tok": "先/xiān 量/liáng 一下/yíxià 体温/tǐwēn 。 你/nǐ 对/duì 什么/shénme 药/yào 过敏/guòmǐn 吗/ma ？/", "ko": "먼저 체온 잴게요. 알레르기 있는 약 있어요?", "en": "Let me take your temperature. Any drug allergies?" },
      { "choose": [
        { "tok": "没有/méiyǒu ， 我/wǒ 不/bú 过敏/guòmǐn 。/", "ko": "없어요, 알레르기 없어요.", "en": "No, I'm not allergic to anything.", "ok": true },
        { "tok": "她/tā 下/xià 个/ge 星期/xīngqī 就/jiù 能/néng 出院/chūyuàn 。/", "ko": "다음 주면 퇴원해요.", "en": "She'll be out next week." }
      ] }
    ]
  }
};
