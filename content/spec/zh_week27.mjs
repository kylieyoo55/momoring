// Chinese week 27 (HSK 2 starts): phone calls, messages and making plans by phone.
export default {
  "week": 27,
  "qBase": 3801,
  "weekTheme": { "ko": "전화와 메시지", "en": "Phone calls and messages" },
  "grammar": {
    "text": {
      "ko": "给 + 사람 + 동사: ~에게 ~해 주다. 我给你打电话 (너에게 전화할게요).",
      "en": "给 + person + verb: do something for someone. 我给你打电话 (I'll call you)."
    },
    "examples": ["zh-s27d1-1", "zh-s27d2-1"]
  },
  "days": [
    {
      "title": { "ko": "전화 걸기", "en": "Making a call" },
      "words": [
        { "h": "电话", "syl": ["diàn", "huà"], "ko": "전화", "en": "phone call", "pos": "noun" },
        { "h": "打", "syl": ["dǎ"], "ko": "(전화를) 걸다", "en": "make (a call)", "pos": "verb" },
        { "h": "号码", "syl": ["hào", "mǎ"], "ko": "번호", "en": "number", "pos": "noun" },
        { "h": "喂", "syl": ["wéi"], "ko": "여보세요", "en": "hello (on the phone)", "pos": "interj" }
      ],
      "sentences": [
        { "tok": "我/wǒ 给/gěi 你/nǐ 打/dǎ 电话/diànhuà 。/", "ko": "너에게 전화할게요.", "en": "I'll call you." },
        { "tok": "你/nǐ 的/de 电话/diànhuà 号码/hàomǎ 是/shì 多少/duōshao ？/", "ko": "전화번호가 뭐예요?", "en": "What is your phone number?" },
        { "tok": "喂/wéi ！/ 你/nǐ 好/hǎo 。/", "ko": "여보세요! 안녕하세요.", "en": "Hello! Hi." },
        { "tok": "请/qǐng 等/děng 一下/yíxià 。/", "ko": "잠깐만 기다려 주세요.", "en": "Please wait a moment." }
      ]
    },
    {
      "title": { "ko": "메시지 보내기", "en": "Sending messages" },
      "words": [
        { "h": "短信", "syl": ["duǎn", "xìn"], "ko": "문자 메시지", "en": "text message", "pos": "noun" },
        { "h": "发", "syl": ["fā"], "ko": "보내다", "en": "send", "pos": "verb" },
        { "h": "回", "syl": ["huí"], "ko": "답하다, 돌아가다", "en": "reply", "pos": "verb" },
        { "h": "马上", "syl": ["mǎ", "shàng"], "ko": "곧", "en": "right away", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "我/wǒ 给/gěi 你/nǐ 发/fā 短信/duǎnxìn 。/", "ko": "너에게 문자를 보낼게요.", "en": "I'll send you a text." },
        { "tok": "你/nǐ 回/huí 我/wǒ 吗/ma ？/", "ko": "나에게 답해 줄래요?", "en": "Will you reply to me?" },
        { "tok": "好/hǎo 的/de ，/ 我/wǒ 马上/mǎshàng 回/huí 。/", "ko": "좋아요, 곧 답할게요.", "en": "OK, I'll reply right away." },
        { "tok": "我/wǒ 等/děng 你/nǐ 的/de 短信/duǎnxìn 。/", "ko": "당신의 문자를 기다릴게요.", "en": "I'll wait for your text." }
      ]
    },
    {
      "title": { "ko": "약속 정하기", "en": "Setting a time" },
      "words": [
        { "h": "约", "syl": ["yuē"], "ko": "약속하다", "en": "make an appointment", "pos": "verb" },
        { "h": "见面", "syl": ["jiàn", "miàn"], "ko": "만나다", "en": "meet", "pos": "verb" },
        { "h": "迟到", "syl": ["chí", "dào"], "ko": "지각하다", "en": "be late", "pos": "verb" },
        { "h": "下午", "syl": ["xià", "wǔ"], "ko": "오후", "en": "afternoon", "pos": "time" }
      ],
      "sentences": [
        { "tok": "我们/wǒmen 约/yuē 几点/jǐdiǎn 见面/jiànmiàn ？/", "ko": "몇 시에 만날까요?", "en": "What time shall we meet?" },
        { "tok": "我/wǒ 约/yuē 你/nǐ 明天/míngtiān 。/", "ko": "내일 약속해요.", "en": "Let's meet tomorrow." },
        { "tok": "好/hǎo ，/ 下午/xiàwǔ 见/jiàn 。/", "ko": "좋아요, 오후에 봐요.", "en": "OK, see you in the afternoon." },
        { "tok": "对不起/duìbuqǐ ，/ 我/wǒ 迟到/chídào 了/le 。/", "ko": "미안해요, 제가 늦었어요.", "en": "Sorry, I am late." }
      ]
    },
    {
      "title": { "ko": "지금 어디예요?", "en": "Where are you now?" },
      "words": [
        { "h": "到", "syl": ["dào"], "ko": "도착하다", "en": "arrive", "pos": "verb" },
        { "h": "路上", "syl": ["lù", "shang"], "ko": "길 위, 가는 길", "en": "on the way", "pos": "noun" },
        { "h": "堵车", "syl": ["dǔ", "chē"], "ko": "차가 막히다", "en": "be stuck in traffic", "pos": "verb" },
        { "h": "晚", "syl": ["wǎn"], "ko": "늦다", "en": "late", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "你/nǐ 到/dào 了/le 吗/ma ？/", "ko": "도착했어요?", "en": "Have you arrived?" },
        { "tok": "我/wǒ 在/zài 路上/lùshang 。/", "ko": "저는 가는 길이에요.", "en": "I am on the way." },
        { "tok": "今天/jīntiān 堵车/dǔchē 很/hěn 晚/wǎn 。/", "ko": "오늘은 차가 막혀서 늦어요.", "en": "Today the traffic is bad, so I am late." },
        { "tok": "对不起/duìbuqǐ ，/ 我/wǒ 晚/wǎn 了/le 。/", "ko": "미안해요, 제가 늦었어요.", "en": "Sorry, I am late." }
      ]
    },
    {
      "title": { "ko": "약속 바꾸기", "en": "Changing the plan" },
      "words": [
        { "h": "改", "syl": ["gǎi"], "ko": "바꾸다", "en": "change", "pos": "verb" },
        { "h": "没关系", "syl": ["méi", "guān", "xi"], "ko": "괜찮아요", "en": "that's OK", "pos": "phrase" },
        { "h": "下次", "syl": ["xià", "cì"], "ko": "다음 번", "en": "next time", "pos": "time" },
        { "h": "再", "syl": ["zài"], "ko": "다시", "en": "again", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "没关系/méiguānxi 。/", "ko": "괜찮아요.", "en": "That's OK." },
        { "tok": "我们/wǒmen 改/gǎi 时间/shíjiān 。/", "ko": "시간을 바꿔요.", "en": "Let's change the time." },
        { "tok": "下次/xiàcì 见/jiàn 。/", "ko": "다음에 봐요.", "en": "See you next time." },
        { "tok": "再/zài 见/jiàn ！/", "ko": "다시 만나요!", "en": "See you again!" }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "27주차 정리 시험", "en": "Week 27 review test" },
    "theme": { "ko": "주간 모의고사와 전화 대화", "en": "Weekly mock test and a phone chat" }
  },
  "mission": {
    "title": { "ko": "전화로 약속 잡기", "en": "Making plans by phone" },
    "steps": [
      { "sp": "朋友", "tok": "喂/wéi ！/ 你/nǐ 好/hǎo 。/", "ko": "여보세요! 안녕하세요.", "en": "Hello! Hi." },
      { "choose": [
        { "tok": "喂/wéi ！/ 你/nǐ 好/hǎo 。/", "ko": "여보세요! 안녕하세요.", "en": "Hello! Hi.", "ok": true },
        { "tok": "我/wǒ 很/hěn 忙/máng 。/", "ko": "저는 바빠요.", "en": "I am busy." }
      ] },
      { "sp": "朋友", "tok": "我们/wǒmen 约/yuē 几点/jǐdiǎn 见面/jiànmiàn ？/", "ko": "우리 몇 시에 만날까요?", "en": "What time shall we meet?" },
      { "choose": [
        { "tok": "下午/xiàwǔ 见/jiàn 。/", "ko": "오후에 봐요.", "en": "See you in the afternoon.", "ok": true },
        { "tok": "我/wǒ 不/bù 喝/hē 水/shuǐ 。/", "ko": "저는 물을 안 마셔요.", "en": "I don't drink water." }
      ] },
      { "sp": "朋友", "tok": "你/nǐ 到/dào 了/le 吗/ma ？/", "ko": "도착했어요?", "en": "Have you arrived?" },
      { "choose": [
        { "tok": "我/wǒ 在/zài 路上/lùshang 。/", "ko": "저는 가는 길이에요.", "en": "I am on the way.", "ok": true },
        { "tok": "我/wǒ 很/hěn 好/hǎo 。/", "ko": "저는 잘 지내요.", "en": "I am fine." }
      ] },
      { "sp": "朋友", "tok": "再见/zàijiàn ！/", "ko": "다시 만나요!", "en": "See you!" }
    ]
  }
};
