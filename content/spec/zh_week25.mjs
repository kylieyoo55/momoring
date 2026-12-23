// Chinese week 25: introducing yourself again: name, country, job.
export default {
  "week": 25,
  "qBase": 3501,
  "weekTheme": { "ko": "자기소개 다시 하기", "en": "Introducing yourself again" },
  "grammar": {
    "text": {
      "ko": "이름은 我叫 + 이름, 직업은 我是 + 직업으로 말해요. 나라 이름은 我是 + 나라 + 人 (~사람)입니다.",
      "en": "Say your name with 我叫 + name, and your job with 我是 + job. For a nationality use 我是 + country + 人 (a person from ~)."
    },
    "examples": ["zh-s25d1-1", "zh-s25d2-1"]
  },
  "days": [
    {
      "title": { "ko": "이름과 나라", "en": "Name and country" },
      "words": [
        { "h": "名字", "syl": ["míng", "zi"], "ko": "이름", "en": "name", "pos": "noun" },
        { "h": "国家", "syl": ["guó", "jiā"], "ko": "나라", "en": "country", "pos": "noun" },
        { "h": "叫", "syl": ["jiào"], "ko": "~라고 부르다", "en": "be called", "pos": "verb" },
        { "h": "人", "syl": ["rén"], "ko": "사람", "en": "person", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 叫/jiào 小/xiǎo 李/Lǐ 。/", "ko": "저는 샤오리라고 해요.", "en": "My name is Xiao Li." },
        { "tok": "你/nǐ 叫/jiào 什么/shénme 名字/míngzi ？/", "ko": "이름이 뭐예요?", "en": "What is your name?" },
        { "tok": "我/wǒ 是/shì 韩国人/Hánguórén 。/", "ko": "저는 한국 사람이에요.", "en": "I am Korean." },
        { "tok": "我/wǒ 的/de 国家/guójiā 很/hěn 大/dà 。/", "ko": "제 나라는 커요.", "en": "My country is big." }
      ]
    },
    {
      "title": { "ko": "직업 말하기", "en": "Talking about jobs" },
      "words": [
        { "h": "工作", "syl": ["gōng", "zuò"], "ko": "일, 일하다", "en": "work", "pos": "noun" },
        { "h": "职业", "syl": ["zhí", "yè"], "ko": "직업", "en": "job", "pos": "noun" },
        { "h": "老师", "syl": ["lǎo", "shī"], "ko": "선생님", "en": "teacher", "pos": "noun" },
        { "h": "学生", "syl": ["xué", "sheng"], "ko": "학생", "en": "student", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "你/nǐ 的/de 职业/zhíyè 是/shì 什么/shénme ？/", "ko": "직업이 뭐예요?", "en": "What is your job?" },
        { "tok": "我/wǒ 是/shì 老师/lǎoshī 。/", "ko": "저는 선생님이에요.", "en": "I am a teacher." },
        { "tok": "我/wǒ 是/shì 学生/xuésheng 。/", "ko": "저는 학생이에요.", "en": "I am a student." },
        { "tok": "我/wǒ 的/de 工作/gōngzuò 很/hěn 忙/máng 。/", "ko": "제 일은 바빠요.", "en": "My work is busy." }
      ]
    },
    {
      "title": { "ko": "어디서 일해요?", "en": "Where do you work?" },
      "words": [
        { "h": "学校", "syl": ["xué", "xiào"], "ko": "학교", "en": "school", "pos": "noun" },
        { "h": "医生", "syl": ["yī", "shēng"], "ko": "의사", "en": "doctor", "pos": "noun" },
        { "h": "在", "syl": ["zài"], "ko": "~에 있다, ~에서", "en": "at, in", "pos": "prep" },
        { "h": "这儿", "syl": ["zhè", "r"], "ko": "여기", "en": "here", "pos": "pron" }
      ],
      "sentences": [
        { "tok": "你/nǐ 在/zài 哪儿/nǎr 工作/gōngzuò ？/", "ko": "어디에서 일해요?", "en": "Where do you work?" },
        { "tok": "我/wǒ 在/zài 学校/xuéxiào 工作/gōngzuò 。/", "ko": "저는 학교에서 일해요.", "en": "I work at a school." },
        { "tok": "她/tā 是/shì 医生/yīshēng 。/", "ko": "그녀는 의사예요.", "en": "She is a doctor." },
        { "tok": "我/wǒ 在/zài 这儿/zhèr 学习/xuéxí 。/", "ko": "저는 여기서 공부해요.", "en": "I study here." }
      ]
    },
    {
      "title": { "ko": "중국어를 해요", "en": "I speak Chinese" },
      "words": [
        { "h": "会", "syl": ["huì"], "ko": "할 줄 알다", "en": "can, know how", "pos": "verb" },
        { "h": "说", "syl": ["shuō"], "ko": "말하다", "en": "speak", "pos": "verb" },
        { "h": "汉语", "syl": ["Hàn", "yǔ"], "ko": "중국어", "en": "Chinese language", "pos": "noun" },
        { "h": "点", "syl": ["diǎn"], "ko": "조금", "en": "a little", "pos": "measure" }
      ],
      "sentences": [
        { "tok": "你/nǐ 会/huì 说/shuō 汉语/Hànyǔ 吗/ma ？/", "ko": "중국어 할 줄 알아요?", "en": "Can you speak Chinese?" },
        { "tok": "我/wǒ 会/huì 说/shuō 一点/yìdiǎn 汉语/Hànyǔ 。/", "ko": "중국어를 조금 할 줄 알아요.", "en": "I can speak a little Chinese." },
        { "tok": "我/wǒ 不/bù 会/huì 说/shuō 。/", "ko": "저는 못 해요.", "en": "I can't do it." },
        { "tok": "你/nǐ 说/shuō 得/de 很/hěn 好/hǎo 。/", "ko": "잘하시네요.", "en": "You speak very well." }
      ]
    },
    {
      "title": { "ko": "가족의 직업", "en": "Family jobs" },
      "words": [
        { "h": "爸爸", "syl": ["bà", "ba"], "ko": "아빠", "en": "dad", "pos": "noun" },
        { "h": "妈妈", "syl": ["mā", "ma"], "ko": "엄마", "en": "mom", "pos": "noun" },
        { "h": "哥哥", "syl": ["gē", "ge"], "ko": "오빠, 형", "en": "older brother", "pos": "noun" },
        { "h": "喜欢", "syl": ["xǐ", "huan"], "ko": "좋아하다", "en": "like", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 爸爸/bàba 是/shì 老师/lǎoshī 。/", "ko": "우리 아빠는 선생님이에요.", "en": "My dad is a teacher." },
        { "tok": "妈妈/māma 的/de 工作/gōngzuò 很/hěn 好/hǎo 。/", "ko": "엄마의 일은 좋아요.", "en": "Mom's work is good." },
        { "tok": "哥哥/gēge 喜欢/xǐhuan 工作/gōngzuò 吗/ma ？/", "ko": "오빠는 일을 좋아해요?", "en": "Does my older brother like his work?" },
        { "tok": "我/wǒ 喜欢/xǐhuan 我/wǒ 的/de 工作/gōngzuò 。/", "ko": "저는 제 일을 좋아해요.", "en": "I like my work." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "25주차 정리 시험", "en": "Week 25 review test" },
    "theme": { "ko": "주간 모의고사와 주말 대화", "en": "Weekly mock test and a weekend chat" }
  },
  "mission": {
    "title": { "ko": "새 친구에게 자기소개하기", "en": "Introducing yourself to a new friend" },
    "steps": [
      { "sp": "朋友", "tok": "你/nǐ 叫/jiào 什么/shénme 名字/míngzi ？/", "ko": "이름이 뭐예요?", "en": "What is your name?" },
      { "choose": [
        { "tok": "我/wǒ 叫/jiào 小/xiǎo 李/Lǐ 。/", "ko": "저는 샤오리예요.", "en": "I am Xiao Li.", "ok": true },
        { "tok": "我/wǒ 很/hěn 忙/máng 。/", "ko": "저는 바빠요.", "en": "I am busy." }
      ] },
      { "sp": "朋友", "tok": "你/nǐ 是/shì 哪/nǎ 国人/guórén ？/", "ko": "어느 나라 사람이에요?", "en": "What nationality are you?" },
      { "choose": [
        { "tok": "我/wǒ 是/shì 韩国人/Hánguórén 。/", "ko": "저는 한국 사람이에요.", "en": "I am Korean.", "ok": true },
        { "tok": "我/wǒ 不/bù 喝/hē 水/shuǐ 。/", "ko": "저는 물을 안 마셔요.", "en": "I don't drink water." }
      ] },
      { "sp": "朋友", "tok": "你/nǐ 做/zuò 什么/shénme 工作/gōngzuò ？/", "ko": "무슨 일을 하세요?", "en": "What do you do for work?" },
      { "choose": [
        { "tok": "我/wǒ 是/shì 老师/lǎoshī 。/", "ko": "저는 선생님이에요.", "en": "I am a teacher.", "ok": true },
        { "tok": "我/wǒ 很/hěn 好/hǎo 。/", "ko": "저는 잘 지내요.", "en": "I am fine." }
      ] },
      { "sp": "朋友", "tok": "再见/zàijiàn ！/", "ko": "다음에 봐요!", "en": "See you!" }
    ]
  }
};
