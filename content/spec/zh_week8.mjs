// Hand-written source for Chinese week 8 (time, days and making plans). See zh_week6.mjs for the format.
export default {
  "week": 8,
  "qBase": 1101,
  "weekTheme": {
    "ko": "시간과 약속",
    "en": "Time and making plans"
  },
  "grammar": {
    "text": {
      "ko": "시각은 숫자 + 点(시) + 分(분) 또는 半(반)으로 말해요: 十点十分 (10시 10분), 十点半 (10시 반). 몇 시인지 물을 때는 几点을 써요.",
      "en": "Tell the time with number + 点 (o'clock) + 分 (minutes) or 半 (half past): 十点十分 (10:10), 十点半 (10:30). To ask the time, use 几点."
    },
    "examples": [
      "zh-s8d1-1",
      "zh-s8d1-2"
    ]
  },
  "days": [
    {
      "title": {
        "ko": "지금 몇 시예요?",
        "en": "What time is it now?"
      },
      "words": [
        {
          "h": "几",
          "syl": [
            "jǐ"
          ],
          "ko": "몇",
          "en": "how many, what",
          "pos": "pron"
        },
        {
          "h": "分",
          "syl": [
            "fēn"
          ],
          "ko": "분",
          "en": "minute",
          "pos": "noun"
        },
        {
          "h": "半",
          "syl": [
            "bàn"
          ],
          "ko": "반, 절반",
          "en": "half",
          "pos": "num"
        },
        {
          "h": "时候",
          "syl": [
            "shí",
            "hou"
          ],
          "ko": "때, 시간",
          "en": "time, moment",
          "pos": "noun"
        }
      ],
      "sentences": [
        {
          "tok": "现在/xiànzài 几/jǐ 点/diǎn ？/",
          "ko": "지금 몇 시예요?",
          "en": "What time is it now?"
        },
        {
          "tok": "现在/xiànzài 十/shí 点/diǎn 十/shí 分/fēn 。/",
          "ko": "지금 10시 10분이에요.",
          "en": "It's 10:10 now."
        },
        {
          "tok": "我/wǒ 十/shí 点/diǎn 半/bàn 睡觉/shuìjiào 。/",
          "ko": "나는 10시 반에 자요.",
          "en": "I go to sleep at 10:30."
        }
      ]
    },
    {
      "title": {
        "ko": "오늘은 무슨 요일?",
        "en": "What day is today?"
      },
      "words": [
        {
          "h": "星期",
          "syl": [
            "xīng",
            "qī"
          ],
          "ko": "요일, 주",
          "en": "weekday, week",
          "pos": "noun"
        },
        {
          "h": "有",
          "syl": [
            "yǒu"
          ],
          "ko": "있다, 가지고 있다",
          "en": "have, there is",
          "pos": "verb"
        },
        {
          "h": "天",
          "syl": [
            "tiān"
          ],
          "ko": "날, 하루",
          "en": "day",
          "pos": "noun"
        },
        {
          "h": "都",
          "syl": [
            "dōu"
          ],
          "ko": "모두, 다",
          "en": "all, both",
          "pos": "adv"
        }
      ],
      "sentences": [
        {
          "tok": "今天/jīntiān 星期/xīngqī 几/jǐ ？/",
          "ko": "오늘 무슨 요일이에요?",
          "en": "What day of the week is today?"
        },
        {
          "tok": "明天/míngtiān 是/shì 星期/xīngqī 一/yī 。/",
          "ko": "내일은 월요일이에요.",
          "en": "Tomorrow is Monday."
        },
        {
          "tok": "我/wǒ 明天/míngtiān 很/hěn 忙/máng 。/",
          "ko": "저는 내일 바빠요.",
          "en": "I am busy tomorrow."
        }
      ]
    },
    {
      "title": {
        "ko": "아침, 점심, 저녁",
        "en": "Morning, noon and evening"
      },
      "words": [
        {
          "h": "上午",
          "syl": [
            "shàng",
            "wǔ"
          ],
          "ko": "오전",
          "en": "morning, before noon",
          "pos": "noun"
        },
        {
          "h": "饭",
          "syl": [
            "fàn"
          ],
          "ko": "밥, 음식",
          "en": "rice, meal",
          "pos": "noun"
        },
        {
          "h": "吃饭",
          "syl": [
            "chī",
            "fàn"
          ],
          "ko": "밥을 먹다",
          "en": "eat a meal",
          "pos": "verb"
        },
        {
          "h": "中午",
          "syl": [
            "zhōng",
            "wǔ"
          ],
          "ko": "점심, 정오",
          "en": "noon",
          "pos": "noun"
        }
      ],
      "sentences": [
        {
          "tok": "我/wǒ 上午/shàngwǔ 喝/hē 水/shuǐ 。/",
          "ko": "저는 오전에 물을 마셔요.",
          "en": "I drink water in the morning."
        },
        {
          "tok": "中午/zhōngwǔ 我/wǒ 吃饭/chīfàn 。/",
          "ko": "점심에 밥을 먹어요.",
          "en": "I eat lunch at noon."
        },
        {
          "tok": "晚上/wǎnshang 你/nǐ 吃/chī 饭/fàn 吗/ma ？/",
          "ko": "저녁에 밥 먹어요?",
          "en": "Do you eat dinner in the evening?"
        }
      ]
    },
    {
      "title": {
        "ko": "출근하고 퇴근해요",
        "en": "Going to work and coming home"
      },
      "words": [
        {
          "h": "上班",
          "syl": [
            "shàng",
            "bān"
          ],
          "ko": "출근하다",
          "en": "go to work",
          "pos": "verb"
        },
        {
          "h": "下班",
          "syl": [
            "xià",
            "bān"
          ],
          "ko": "퇴근하다",
          "en": "finish work",
          "pos": "verb"
        },
        {
          "h": "每天",
          "syl": [
            "měi",
            "tiān"
          ],
          "ko": "매일",
          "en": "every day",
          "pos": "adv"
        },
        {
          "h": "起床",
          "syl": [
            "qǐ",
            "chuáng"
          ],
          "ko": "일어나다",
          "en": "get up",
          "pos": "verb"
        }
      ],
      "sentences": [
        {
          "tok": "我/wǒ 每天/měitiān 七/qī 点/diǎn 上班/shàngbān 。/",
          "ko": "나는 매일 7시에 출근해요.",
          "en": "I go to work at 7 every day."
        },
        {
          "tok": "晚上/wǎnshang 七/qī 点/diǎn 下班/xiàbān 。/",
          "ko": "저녁 7시에 퇴근해요.",
          "en": "I finish work at 7 in the evening."
        },
        {
          "tok": "你/nǐ 每天/měitiān 几/jǐ 点/diǎn 起床/qǐchuáng ？/",
          "ko": "당신은 매일 몇 시에 일어나요?",
          "en": "What time do you get up every day?"
        }
      ]
    },
    {
      "title": {
        "ko": "영화는 몇 시에 시작해요?",
        "en": "What time does the movie start?"
      },
      "words": [
        {
          "h": "电影",
          "syl": [
            "diàn",
            "yǐng"
          ],
          "ko": "영화",
          "en": "movie",
          "pos": "noun"
        },
        {
          "h": "开始",
          "syl": [
            "kāi",
            "shǐ"
          ],
          "ko": "시작하다",
          "en": "begin, start",
          "pos": "verb"
        },
        {
          "h": "结束",
          "syl": [
            "jié",
            "shù"
          ],
          "ko": "끝나다",
          "en": "end, finish",
          "pos": "verb"
        },
        {
          "h": "等",
          "syl": [
            "děng"
          ],
          "ko": "기다리다",
          "en": "wait",
          "pos": "verb"
        }
      ],
      "sentences": [
        {
          "tok": "电影/diànyǐng 几/jǐ 点/diǎn 开始/kāishǐ ？/",
          "ko": "영화는 몇 시에 시작해요?",
          "en": "What time does the movie start?"
        },
        {
          "tok": "电影/diànyǐng 十/shí 点/diǎn 结束/jiéshù 。/",
          "ko": "영화는 10시에 끝나요.",
          "en": "The movie ends at 10."
        },
        {
          "tok": "等/děng 一下/yíxià 。/",
          "ko": "잠깐만 기다려 주세요.",
          "en": "Please wait a moment."
        }
      ]
    }
  ],
  "day7": {
    "title": {
      "ko": "8주차 정리 시험",
      "en": "Week 8 review test"
    },
    "theme": {
      "ko": "주간 모의고사와 주말 대화",
      "en": "Weekly mock test and a weekend chat"
    }
  },
  "mission": {
    "title": {
      "ko": "약속 잡기",
      "en": "Making a plan"
    },
    "steps": [
      {
        "sp": "朋友",
        "tok": "你/nǐ 明天/míngtiān 忙/máng 吗/ma ？/",
        "ko": "내일 바빠요?",
        "en": "Are you busy tomorrow?"
      },
      {
        "choose": [
          {
            "tok": "有/yǒu 。/ 我们/wǒmen 一起/yìqǐ 吃饭/chīfàn 好/hǎo 吗/ma ？/",
            "ko": "있어요. 같이 밥 먹을까요?",
            "en": "Yes. Shall we eat together?",
            "ok": true
          },
          {
            "tok": "我/wǒ 是/shì 学生/xuésheng 。/",
            "ko": "저는 학생이에요.",
            "en": "I'm a student."
          }
        ]
      },
      {
        "sp": "朋友",
        "tok": "好/hǎo 的/de 。/ 十/shí 点/diǎn 半/bàn 见面/jiànmiàn ，/ 好/hǎo 吗/ma ？/",
        "ko": "좋아요. 10시 반에 만나요, 괜찮아요?",
        "en": "Great. Shall we meet at 10:30?"
      },
      {
        "choose": [
          {
            "tok": "好/hǎo 。/ 十/shí 点/diǎn 半/bàn 见面/jiànmiàn 。/",
            "ko": "좋아요. 10시 반에 만나요.",
            "en": "OK. We'll meet at 10:30.",
            "ok": true
          },
          {
            "tok": "我/wǒ 七/qī 点/diǎn 起床/qǐchuáng 。/",
            "ko": "저는 7시에 일어나요.",
            "en": "I get up at 7."
          }
        ]
      },
      {
        "sp": "朋友",
        "tok": "好/hǎo ，/ 明天/míngtiān 见面/jiànmiàn ！/",
        "ko": "좋아요, 내일 봐요!",
        "en": "Great, see you tomorrow!"
      },
      {
        "choose": [
          {
            "tok": "谢谢/xièxie ！/",
            "ko": "고마워요!",
            "en": "Thanks!",
            "ok": true
          },
          {
            "tok": "我/wǒ 很/hěn 忙/máng 。/",
            "ko": "저는 아주 바빠요.",
            "en": "I'm very busy."
          }
        ]
      },
      {
        "sp": "朋友",
        "tok": "再见/zàijiàn ！/",
        "ko": "안녕히 가세요!",
        "en": "Goodbye!"
      }
    ]
  }
};
