// Hand-written source for Chinese week 7 (places and asking the way). See zh_week6.mjs for the format.
export default {
  "week": 7,
  "qBase": 1001,
  "weekTheme": {
    "ko": "장소와 길 묻기",
    "en": "Places and asking the way"
  },
  "grammar": {
    "text": {
      "ko": "있는 곳은 在 + 장소로 말해요: 我在学校 (나는 학교에 있어요). 거리는 'A 离 B 很近/很远'으로 말해요: 学校离我家很近 (학교는 우리 집에서 가까워요).",
      "en": "Say where you are with 在 + place: 我在学校 (I'm at school). Say distance with 'A 离 B 很近 / 很远': 学校离我家很近 (the school is close to my home)."
    },
    "examples": [
      "zh-s7d1-1",
      "zh-s7d5-1"
    ]
  },
  "days": [
    {
      "title": {
        "ko": "어디에 있어요?",
        "en": "Where is it?"
      },
      "words": [
        {
          "h": "学校",
          "syl": [
            "xué",
            "xiào"
          ],
          "ko": "학교",
          "en": "school",
          "pos": "noun"
        },
        {
          "h": "医院",
          "syl": [
            "yī",
            "yuàn"
          ],
          "ko": "병원",
          "en": "hospital",
          "pos": "noun"
        },
        {
          "h": "银行",
          "syl": [
            "yín",
            "háng"
          ],
          "ko": "은행",
          "en": "bank",
          "pos": "noun"
        },
        {
          "h": "饭店",
          "syl": [
            "fàn",
            "diàn"
          ],
          "ko": "식당",
          "en": "restaurant",
          "pos": "noun"
        }
      ],
      "sentences": [
        {
          "tok": "我/wǒ 在/zài 学校/xuéxiào ，/ 他/tā 在/zài 医院/yīyuàn 。/",
          "ko": "나는 학교에 있고 그는 병원에 있어요.",
          "en": "I'm at school and he's at the hospital."
        },
        {
          "tok": "他/tā 在/zài 饭店/fàndiàn 工作/gōngzuò 。/",
          "ko": "그는 식당에서 일해요.",
          "en": "He works at a restaurant."
        },
        {
          "tok": "银行/yínháng 在/zài 哪儿/nǎr ？/",
          "ko": "은행은 어디에 있어요?",
          "en": "Where is the bank?"
        }
      ]
    },
    {
      "title": {
        "ko": "위, 아래, 안, 앞",
        "en": "On, under, inside and in front"
      },
      "words": [
        {
          "h": "上",
          "syl": [
            "shàng"
          ],
          "ko": "위",
          "en": "on, above",
          "pos": "noun"
        },
        {
          "h": "下",
          "syl": [
            "xià"
          ],
          "ko": "아래",
          "en": "under, below",
          "pos": "noun"
        },
        {
          "h": "里",
          "syl": [
            "lǐ"
          ],
          "ko": "안",
          "en": "inside",
          "pos": "noun"
        },
        {
          "h": "前面",
          "syl": [
            "qián",
            "miàn"
          ],
          "ko": "앞",
          "en": "in front",
          "pos": "noun"
        }
      ],
      "sentences": [
        {
          "tok": "手机/shǒujī 在/zài 家/jiā 里/lǐ 。/",
          "ko": "휴대폰은 집 안에 있어요.",
          "en": "The phone is at home."
        },
        {
          "tok": "手机/shǒujī 在/zài 书/shū 上/shàng ，/ 书/shū 在/zài 手机/shǒujī 下/xià 。/",
          "ko": "휴대폰은 책 위에 있고, 책은 휴대폰 아래에 있어요.",
          "en": "The phone is on the book, and the book is under the phone."
        },
        {
          "tok": "学校/xuéxiào 在/zài 银行/yínháng 前面/qiánmiàn 。/",
          "ko": "학교는 은행 앞에 있어요.",
          "en": "The school is in front of the bank."
        }
      ]
    },
    {
      "title": {
        "ko": "왼쪽, 오른쪽, 쭉 가세요",
        "en": "Left, right and straight on"
      },
      "words": [
        {
          "h": "左边",
          "syl": [
            "zuǒ",
            "bian"
          ],
          "ko": "왼쪽",
          "en": "left side",
          "pos": "noun"
        },
        {
          "h": "右边",
          "syl": [
            "yòu",
            "bian"
          ],
          "ko": "오른쪽",
          "en": "right side",
          "pos": "noun"
        },
        {
          "h": "一直",
          "syl": [
            "yì",
            "zhí"
          ],
          "ko": "쭉, 곧장",
          "en": "straight on",
          "pos": "adv"
        },
        {
          "h": "走",
          "syl": [
            "zǒu"
          ],
          "ko": "가다, 걷다",
          "en": "walk, go",
          "pos": "verb"
        }
      ],
      "sentences": [
        {
          "tok": "一直/yìzhí 走/zǒu 。/",
          "ko": "쭉 가세요.",
          "en": "Go straight on."
        },
        {
          "tok": "学校/xuéxiào 在/zài 左边/zuǒbian ，/ 医院/yīyuàn 在/zài 右边/yòubian 。/",
          "ko": "학교는 왼쪽에, 병원은 오른쪽에 있어요.",
          "en": "The school is on the left and the hospital is on the right."
        },
        {
          "tok": "你/nǐ 一直/yìzhí 走/zǒu ，/ 银行/yínháng 在/zài 右边/yòubian 。/",
          "ko": "쭉 가면 은행은 오른쪽에 있어요.",
          "en": "Go straight on; the bank is on the right."
        }
      ]
    },
    {
      "title": {
        "ko": "무엇을 타고 갈까요?",
        "en": "How shall we get there?"
      },
      "words": [
        {
          "h": "去",
          "syl": [
            "qù"
          ],
          "ko": "가다",
          "en": "go",
          "pos": "verb"
        },
        {
          "h": "出租车",
          "syl": [
            "chū",
            "zū",
            "chē"
          ],
          "ko": "택시",
          "en": "taxi",
          "pos": "noun"
        },
        {
          "h": "地铁",
          "syl": [
            "dì",
            "tiě"
          ],
          "ko": "지하철",
          "en": "subway",
          "pos": "noun"
        },
        {
          "h": "坐",
          "syl": [
            "zuò"
          ],
          "ko": "(탈것을) 타다",
          "en": "take, ride (a vehicle)",
          "pos": "verb"
        }
      ],
      "sentences": [
        {
          "tok": "我/wǒ 想/xiǎng 去/qù 银行/yínháng 。/",
          "ko": "은행에 가고 싶어요.",
          "en": "I want to go to the bank."
        },
        {
          "tok": "我/wǒ 坐/zuò 出租车/chūzūchē 去/qù 。/",
          "ko": "저는 택시를 타고 가요.",
          "en": "I go by taxi."
        },
        {
          "tok": "他/tā 坐/zuò 地铁/dìtiě 回家/huíjiā 。/",
          "ko": "그는 지하철로 집에 가요.",
          "en": "He goes home by subway."
        }
      ]
    },
    {
      "title": {
        "ko": "멀어요? 가까워요?",
        "en": "Far or near?"
      },
      "words": [
        {
          "h": "远",
          "syl": [
            "yuǎn"
          ],
          "ko": "멀다",
          "en": "far",
          "pos": "adj"
        },
        {
          "h": "近",
          "syl": [
            "jìn"
          ],
          "ko": "가깝다",
          "en": "near",
          "pos": "adj"
        },
        {
          "h": "离",
          "syl": [
            "lí"
          ],
          "ko": "~에서, ~로부터",
          "en": "from (distance)",
          "pos": "prep"
        },
        {
          "h": "到",
          "syl": [
            "dào"
          ],
          "ko": "도착하다",
          "en": "arrive",
          "pos": "verb"
        }
      ],
      "sentences": [
        {
          "tok": "学校/xuéxiào 离/lí 我/wǒ 家/jiā 很/hěn 近/jìn 。/",
          "ko": "학교는 우리 집에서 가까워요.",
          "en": "The school is close to my home."
        },
        {
          "tok": "医院/yīyuàn 离/lí 学校/xuéxiào 很/hěn 远/yuǎn 。/",
          "ko": "병원은 학교에서 멀어요.",
          "en": "The hospital is far from the school."
        },
        {
          "tok": "你/nǐ 到/dào 了/le 吗/ma ？/",
          "ko": "도착했어요?",
          "en": "Have you arrived?"
        }
      ]
    }
  ],
  "day7": {
    "title": {
      "ko": "7주차 정리 시험",
      "en": "Week 7 review test"
    },
    "theme": {
      "ko": "주간 모의고사와 주말 대화",
      "en": "Weekly mock test and a weekend chat"
    }
  },
  "mission": {
    "title": {
      "ko": "길 묻고 찾아가기",
      "en": "Asking the way and getting there"
    },
    "steps": [
      {
        "sp": "路人",
        "tok": "你好/nǐ_hǎo ！/ 你/nǐ 想/xiǎng 去/qù 哪儿/nǎr ？/",
        "ko": "안녕하세요! 어디에 가고 싶으세요?",
        "en": "Hello! Where do you want to go?"
      },
      {
        "choose": [
          {
            "tok": "我/wǒ 想/xiǎng 去/qù 银行/yínháng 。/",
            "ko": "은행에 가고 싶어요.",
            "en": "I want to go to the bank.",
            "ok": true
          },
          {
            "tok": "我/wǒ 想/xiǎng 喝/hē 水/shuǐ 。/",
            "ko": "물을 마시고 싶어요.",
            "en": "I want to drink water."
          }
        ]
      },
      {
        "sp": "路人",
        "tok": "一直/yìzhí 走/zǒu ，/ 银行/yínháng 在/zài 右边/yòubian 。/",
        "ko": "쭉 가세요. 은행은 오른쪽에 있어요.",
        "en": "Go straight on. The bank is on the right."
      },
      {
        "choose": [
          {
            "tok": "银行/yínháng 远/yuǎn 吗/ma ？/",
            "ko": "은행은 멀어요?",
            "en": "Is the bank far?",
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
        "sp": "路人",
        "tok": "不/bù 远/yuǎn ，/ 很/hěn 近/jìn 。/",
        "ko": "멀지 않아요. 아주 가까워요.",
        "en": "It's not far. It's very close."
      },
      {
        "choose": [
          {
            "tok": "谢谢/xièxie ！/",
            "ko": "고맙습니다!",
            "en": "Thank you!",
            "ok": true
          },
          {
            "tok": "不客气/bú_kèqi 。/",
            "ko": "천만에요.",
            "en": "You're welcome."
          }
        ]
      },
      {
        "sp": "路人",
        "tok": "不客气/bú_kèqi ！/ 再见/zàijiàn ！/",
        "ko": "천만에요! 안녕히 가세요!",
        "en": "You're welcome! Goodbye!"
      }
    ]
  }
};
