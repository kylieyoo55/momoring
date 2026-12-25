// Chinese week 1: 3-day pronunciation & tones foundation + first greetings (zero untaught words).
export default {
  "week": 1,
  "qBase": 1,
  "weekTheme": {
    "ko": "성조와 첫 인사",
    "en": "Tones & First Greetings"
  },
  "grammar": [
    {
      "kind": "pronunciation",
      "text": {
        "ko": "성조 4개 + 경성: 같은 음절도 높낮이에 따라 뜻이 달라져요.\n1성(ˉ) 높고 평평하게: 妈 mā (엄마)\n2성(ˊ) 올라가게: 麻 má (삼)\n3성(ˇ) 낮게 내려갔다 올라가게: 马 mǎ (말)\n4성(ˋ) 위에서 아래로 짧고 강하게: 骂 mà (꾸짖다)\n경성: 가볍고 짧게: 妈妈 māma",
        "en": "4 tones + neutral tone: pitch changes meaning on the same syllable.\n1st (ˉ) high & flat: 妈 mā (mom)\n2nd (ˊ) rising: 麻 má (hemp)\n3rd (ˇ) low dipping: 马 mǎ (horse)\n4th (ˋ) sharp falling: 骂 mà (scold)\nNeutral: light & short: 妈妈 māma"
      },
      "examples": [
        "zh-s1d1-1",
        "zh-s1d1-3"
      ]
    },
    {
      "kind": "pronunciation",
      "text": {
        "ko": "기본 성모(초성)와 운모(모음):\n성모: b p m f · d t n l (p, t는 바람을 강하게!)\n운모: a o e i u ü (ü는 입술을 동그랗게 모아 '위' 소리)\n단어를 보기 전에 먼저 소리로 b/p, d/t, u/ü를 구별해 보세요.",
        "en": "Basic initials & finals:\nInitials: b p m f · d t n l (release a puff of air for p, t!)\nFinals: a o e i u ü (round your lips tightly for ü)\nTrain your ear on b/p, d/t, and u/ü before learning new words."
      },
      "examples": [
        "zh-s1d2-1",
        "zh-s1d2-2"
      ]
    },
    {
      "kind": "pronunciation",
      "text": {
        "ko": "헷갈리는 성모와 3성 변화(변조):\ng k h · j q x · zh ch sh r · z c s\n• zh/ch/sh는 혀끝을 말아 올리고, z/c/s는 혀를 편 채로 발음해요.\n• 3성 변화: 3성 + 3성이 만나면 앞 소리를 2성처럼 읽어요!\n  你好 nǐ hǎo → 실제 발음: ní hǎo",
        "en": "Tricky initials & Tone 3 sandhi:\ng k h · j q x · zh ch sh r · z c s\n• Curl your tongue back for zh/ch/sh; keep it flat for z/c/s.\n• Tone 3 sandhi: when two 3rd tones meet, the first rises like a 2nd tone!\n  你好 nǐ hǎo → pronounced: ní hǎo"
      },
      "examples": [
        "zh-s1d3-1",
        "zh-s1d3-2"
      ]
    }
  ],
  "days": [
    {
      "title": {
        "ko": "4성과 경성 익히기",
        "en": "Mastering the 4 tones & neutral tone"
      },
      "pronunciationDay": true,
      "soundBlock": "tones",
      "grammarCard": 0,
      "soundQuizzes": [
        { "type": "minimal_pair", "audio_pinyin": "mā", "options": ["mā", "má", "mǎ", "mà"], "answer": 0 },
        { "type": "minimal_pair", "audio_pinyin": "má", "options": ["mā", "má", "mǎ", "mà"], "answer": 1 },
        { "type": "minimal_pair", "audio_pinyin": "mǎ", "options": ["mā", "má", "mǎ", "mà"], "answer": 2 },
        { "type": "minimal_pair", "audio_pinyin": "mǎi", "options": ["mǎi", "mài"], "answer": 0 },
        { "type": "pick_tone", "audio": "妈", "hanzi": "妈", "syllable": "mā", "options": [1, 2, 3, 4, 5], "answer": 1 },
        { "type": "pick_tone", "audio": "麻", "hanzi": "麻", "syllable": "má", "options": [1, 2, 3, 4, 5], "answer": 2 },
        { "type": "pick_tone", "audio": "马", "hanzi": "马", "syllable": "mǎ", "options": [1, 2, 3, 4, 5], "answer": 3 },
        { "type": "pick_tone", "audio": "骂", "hanzi": "骂", "syllable": "mà", "options": [1, 2, 3, 4, 5], "answer": 4 }
      ],
      "words": [
        { "h": "妈妈", "syl": ["mā", "ma"], "ko": "엄마", "en": "mom", "pos": "noun" },
        { "h": "爸爸", "syl": ["bà", "ba"], "ko": "아빠", "en": "dad", "pos": "noun" },
        { "h": "好", "syl": ["hǎo"], "ko": "좋다", "en": "good", "pos": "adj" },
        { "h": "大", "syl": ["dà"], "ko": "크다", "en": "big", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "妈妈/māma 好/hǎo ！/", "ko": "엄마, 안녕하세요!", "en": "Hi, Mom!" },
        { "tok": "爸爸/bàba 好/hǎo ！/", "ko": "아빠, 안녕하세요!", "en": "Hi, Dad!" },
        { "tok": "好/hǎo 大/dà ！/", "ko": "정말 커요!", "en": "So big!" }
      ]
    },
    {
      "title": {
        "ko": "기본 성모와 운모",
        "en": "Basic initials & finals"
      },
      "pronunciationDay": true,
      "soundBlock": "pinyin",
      "grammarCard": 1,
      "soundQuizzes": [
        { "type": "minimal_pair", "audio_pinyin": "bā", "options": ["bā", "pā"], "answer": 0 },
        { "type": "minimal_pair", "audio_pinyin": "dà", "options": ["dà", "tà"], "answer": 0 },
        { "type": "minimal_pair", "audio_pinyin": "bù", "options": ["bù", "pù"], "answer": 0 },
        { "type": "minimal_pair", "audio_pinyin": "lǜ", "options": ["lù", "lǜ"], "answer": 1 },
        { "type": "pick_tone", "audio": "你", "hanzi": "你", "syllable": "nǐ", "options": [1, 2, 3, 4, 5], "answer": 3 },
        { "type": "pick_tone", "audio": "我", "hanzi": "我", "syllable": "wǒ", "options": [1, 2, 3, 4, 5], "answer": 3 },
        { "type": "pick_tone", "audio": "他", "hanzi": "他", "syllable": "tā", "options": [1, 2, 3, 4, 5], "answer": 1 },
        { "type": "pick_tone", "audio": "很", "hanzi": "很", "syllable": "hěn", "options": [1, 2, 3, 4, 5], "answer": 3 }
      ],
      "words": [
        { "h": "你", "syl": ["nǐ"], "ko": "너, 당신", "en": "you", "pos": "pron" },
        { "h": "我", "syl": ["wǒ"], "ko": "나, 저", "en": "I, me", "pos": "pron" },
        { "h": "他", "syl": ["tā"], "ko": "그 (남자)", "en": "he", "pos": "pron" },
        { "h": "很", "syl": ["hěn"], "ko": "매우, 아주", "en": "very", "pos": "adv" }
      ],
      "sentences": [
        { "tok": "你/nǐ 好/hǎo ！/", "ko": "안녕하세요!", "en": "Hello!" },
        { "tok": "我/wǒ 很/hěn 好/hǎo 。/", "ko": "저는 잘 지내요.", "en": "I'm fine." },
        { "tok": "他/tā 很/hěn 好/hǎo 。/", "ko": "그는 잘 지내요.", "en": "He is fine." }
      ]
    },
    {
      "title": {
        "ko": "헷갈리는 발음과 3성 변화",
        "en": "Tricky sounds & Tone 3 sandhi"
      },
      "pronunciationDay": true,
      "soundBlock": "pinyin",
      "grammarCard": 2,
      "soundQuizzes": [
        { "type": "minimal_pair", "audio_pinyin": "zài", "options": ["zài", "cài"], "answer": 0 },
        { "type": "minimal_pair", "audio_pinyin": "jī", "options": ["jī", "qī"], "answer": 0 },
        { "type": "minimal_pair", "audio_pinyin": "zhī", "options": ["zhī", "chī"], "answer": 0 },
        { "type": "minimal_pair", "audio_pinyin": "shī", "options": ["shī", "sī"], "answer": 0 },
        { "type": "pick_tone", "audio": "再", "hanzi": "再", "syllable": "zài", "options": [1, 2, 3, 4, 5], "answer": 4 },
        { "type": "pick_tone", "audio": "见", "hanzi": "见", "syllable": "jiàn", "options": [1, 2, 3, 4, 5], "answer": 4 },
        { "type": "pick_tone", "audio": "谢", "hanzi": "谢", "syllable": "xiè", "options": [1, 2, 3, 4, 5], "answer": 4 },
        { "type": "pick_tone", "audio": "吗", "hanzi": "吗", "syllable": "ma", "options": [1, 2, 3, 4, 5], "answer": 5 }
      ],
      "words": [
        { "h": "你好", "syl": ["nǐ", "hǎo"], "ko": "안녕하세요", "en": "hello", "pos": "phrase" },
        { "h": "再见", "syl": ["zài", "jiàn"], "ko": "안녕히 가세요, 또 봐요", "en": "goodbye", "pos": "phrase" },
        { "h": "谢谢", "syl": ["xiè", "xie"], "ko": "고맙습니다", "en": "thank you", "pos": "phrase" },
        { "h": "吗", "syl": ["ma"], "ko": "~요? (의문)", "en": "question particle", "pos": "particle" }
      ],
      "sentences": [
        { "tok": "你/nǐ 好/hǎo 吗/ma ？/", "ko": "잘 지내요?", "en": "How are you?" },
        { "tok": "谢谢/xièxie 你/nǐ ！/", "ko": "고마워요!", "en": "Thank you!" },
        { "tok": "你好/nǐhǎo ！/", "ko": "안녕하세요!", "en": "Hello!" },
        { "tok": "再见/zàijiàn ！/", "ko": "안녕히 가세요!", "en": "Goodbye!" }
      ]
    },
    {
      "title": {
        "ko": "고맙고 미안할 때",
        "en": "Thanks & apologies"
      },
      "words": [
        { "h": "不客气", "syl": ["bú", "kè", "qi"], "ko": "천만에요", "en": "you're welcome", "pos": "phrase" },
        { "h": "对不起", "syl": ["duì", "bu", "qǐ"], "ko": "미안합니다", "en": "sorry", "pos": "phrase" },
        { "h": "没关系", "syl": ["méi", "guān", "xi"], "ko": "괜찮아요", "en": "it's okay", "pos": "phrase" },
        { "h": "她", "syl": ["tā"], "ko": "그녀", "en": "she", "pos": "pron" }
      ],
      "sentences": [
        { "tok": "谢谢/xièxie ！/ 不客气/búkèqi 。/", "ko": "고맙습니다! 천만에요.", "en": "Thank you! You're welcome." },
        { "tok": "对不起/duìbuqǐ ！/ 没关系/méiguānxi 。/", "ko": "미안합니다! 괜찮아요.", "en": "Sorry! It's okay." },
        { "tok": "她/tā 很/hěn 好/hǎo 。/", "ko": "그녀는 잘 지내요.", "en": "She is fine." },
        { "tok": "她/tā 好/hǎo 吗/ma ？/", "ko": "그녀는 잘 지내요?", "en": "Is she well?" }
      ]
    },
    {
      "title": {
        "ko": "선생님과 아침 인사",
        "en": "Greeting teachers & mornings"
      },
      "words": [
        { "h": "们", "syl": ["men"], "ko": "~들 (복수)", "en": "plural suffix for people", "pos": "suffix" },
        { "h": "老师", "syl": ["lǎo", "shī"], "ko": "선생님", "en": "teacher", "pos": "noun" },
        { "h": "同学", "syl": ["tóng", "xué"], "ko": "학우, 반 친구", "en": "classmate", "pos": "noun" },
        { "h": "早上好", "syl": ["zǎo", "shang", "hǎo"], "ko": "좋은 아침이에요", "en": "good morning", "pos": "phrase" }
      ],
      "sentences": [
        { "tok": "老师/lǎoshī 好/hǎo ！/", "ko": "선생님, 안녕하세요!", "en": "Hello, teacher!" },
        { "tok": "同学们/tóngxuémen 好/hǎo ！/", "ko": "여러분, 안녕!", "en": "Hello, classmates!" },
        { "tok": "早上好/zǎoshanghǎo ！/", "ko": "좋은 아침이에요!", "en": "Good morning!" },
        { "tok": "你们/nǐmen 好/hǎo 吗/ma ？/", "ko": "여러분, 잘 지내요?", "en": "How are you all?" }
      ]
    }
  ],
  "day7": {
    "title": {
      "ko": "성조와 첫 인사 정리 시험",
      "en": "Tones & First Greetings review test"
    },
    "theme": {
      "ko": "성조와 첫 인사",
      "en": "Tones & First Greetings"
    }
  },
  "mission": {
    "title": {
      "ko": "교실 첫날: 선생님과 친구에게 인사하기",
      "en": "First day in class: greet the teacher and classmates"
    },
    "steps": [
      {
        "sp": "老师",
        "tok": "同学们/tóngxuémen 好/hǎo ！/",
        "ko": "여러분, 안녕!",
        "en": "Hello, everyone!"
      },
      {
        "choose": [
          {
            "tok": "再见/zàijiàn ！/",
            "ko": "안녕히 가세요!",
            "en": "Goodbye!"
          },
          {
            "tok": "老师/lǎoshī 好/hǎo ！/",
            "ko": "선생님, 안녕하세요!",
            "en": "Hello, teacher!",
            "ok": true
          },
          {
            "tok": "对不起/duìbuqǐ ！/",
            "ko": "미안합니다!",
            "en": "Sorry!"
          }
        ]
      },
      {
        "sp": "同学",
        "tok": "你/nǐ 好/hǎo 吗/ma ？/",
        "ko": "잘 지내요?",
        "en": "How are you?"
      },
      {
        "choose": [
          {
            "tok": "我/wǒ 很/hěn 好/hǎo 。/",
            "ko": "저는 잘 지내요.",
            "en": "I am good.",
            "ok": true
          },
          {
            "tok": "没关系/méiguānxi 。/",
            "ko": "괜찮아요.",
            "en": "It's okay."
          },
          {
            "tok": "不客气/búkèqi 。/",
            "ko": "천만에요.",
            "en": "You're welcome."
          }
        ]
      }
    ]
  }
};
