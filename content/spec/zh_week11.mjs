// Hand-written source for Chinese week 11 (food, tastes and ordering). See zh_week6.mjs for the format.
export default {
  "week": 11,
  "qBase": 1401,
  "weekTheme": {
    "ko": "음식과 주문",
    "en": "Food and ordering"
  },
  "grammar": {
    "text": {
      "ko": "먹고 싶은 것은 我要 + 음식으로 말해요: 我要一杯水 (물 한 잔 주세요). 음식 맛은 太 + 형용사 + 了 (너무 ~해요)로 말해요: 太咸了 (너무 짜요).",
      "en": "Order with 我要 + item: 我要一杯水 (I would like a glass of water). Say a taste is too much with 太 + adjective + 了: 太咸了 (too salty)."
    },
    "examples": [
      "zh-s11d2-3",
      "zh-s11d3-2"
    ]
  },
  "days": [
    {
      "title": {
        "ko": "밥과 반찬",
        "en": "Rice and side dishes"
      },
      "words": [
        {
          "h": "米饭",
          "syl": [
            "mǐ",
            "fàn"
          ],
          "ko": "쌀밥",
          "en": "cooked rice",
          "pos": "noun"
        },
        {
          "h": "鸡蛋",
          "syl": [
            "jī",
            "dàn"
          ],
          "ko": "달걀",
          "en": "egg",
          "pos": "noun"
        },
        {
          "h": "鱼",
          "syl": [
            "yú"
          ],
          "ko": "생선",
          "en": "fish",
          "pos": "noun"
        },
        {
          "h": "肉",
          "syl": [
            "ròu"
          ],
          "ko": "고기",
          "en": "meat",
          "pos": "noun"
        }
      ],
      "sentences": [
        {
          "tok": "我/wǒ 喜欢/xǐhuan 吃/chī 米饭/mǐfàn 。/",
          "ko": "저는 밥을 좋아해요.",
          "en": "I like eating rice."
        },
        {
          "tok": "鸡蛋/jīdàn 很/hěn 好吃/hǎochī 。/",
          "ko": "달걀이 맛있어요.",
          "en": "The eggs are tasty."
        },
        {
          "tok": "你/nǐ 喜欢/xǐhuan 吃/chī 鱼/yú 吗/ma ？/",
          "ko": "생선 좋아해요?",
          "en": "Do you like fish?"
        },
        {
          "tok": "我/wǒ 不/bù 吃/chī 肉/ròu 。/",
          "ko": "저는 고기를 안 먹어요.",
          "en": "I don't eat meat."
        }
      ]
    },
    {
      "title": {
        "ko": "식당에서 주문해요",
        "en": "Ordering at a restaurant"
      },
      "words": [
        {
          "h": "点菜",
          "syl": [
            "diǎn",
            "cài"
          ],
          "ko": "요리를 주문하다",
          "en": "order dishes",
          "pos": "verb"
        },
        {
          "h": "菜",
          "syl": [
            "cài"
          ],
          "ko": "요리, 채소",
          "en": "dish, vegetable",
          "pos": "noun"
        },
        {
          "h": "饿",
          "syl": [
            "è"
          ],
          "ko": "배고프다",
          "en": "hungry",
          "pos": "adj"
        },
        {
          "h": "渴",
          "syl": [
            "kě"
          ],
          "ko": "목마르다",
          "en": "thirsty",
          "pos": "adj"
        }
      ],
      "sentences": [
        {
          "tok": "我们/wǒmen 点/diǎn 菜/cài 。/",
          "ko": "우리 요리를 시켜요.",
          "en": "Let's order the food."
        },
        {
          "tok": "我/wǒ 饿/è 了/le 。/",
          "ko": "배가 고파요.",
          "en": "I'm hungry."
        },
        {
          "tok": "我/wǒ 渴/kě 了/le ，/ 我要/wǒyào 一/yī 杯/bēi 水/shuǐ 。/",
          "ko": "목이 말라요. 물 한 잔 주세요.",
          "en": "I'm thirsty. I'd like a glass of water."
        },
        {
          "tok": "这个/zhège 菜/cài 贵/guì 吗/ma ？/",
          "ko": "이 요리는 비싸요?",
          "en": "Is this dish expensive?"
        }
      ]
    },
    {
      "title": {
        "ko": "맛이 어때요?",
        "en": "How does it taste?"
      },
      "words": [
        {
          "h": "辣",
          "syl": [
            "là"
          ],
          "ko": "맵다",
          "en": "spicy",
          "pos": "adj"
        },
        {
          "h": "甜",
          "syl": [
            "tián"
          ],
          "ko": "달다",
          "en": "sweet",
          "pos": "adj"
        },
        {
          "h": "咸",
          "syl": [
            "xián"
          ],
          "ko": "짜다",
          "en": "salty",
          "pos": "adj"
        },
        {
          "h": "苦",
          "syl": [
            "kǔ"
          ],
          "ko": "쓰다",
          "en": "bitter",
          "pos": "adj"
        }
      ],
      "sentences": [
        {
          "tok": "这个/zhège 菜/cài 很/hěn 辣/là 。/",
          "ko": "이 요리는 매워요.",
          "en": "This dish is spicy."
        },
        {
          "tok": "苹果/píngguǒ 很/hěn 甜/tián 。/",
          "ko": "사과가 달아요.",
          "en": "The apple is sweet."
        },
        {
          "tok": "太/tài 咸/xián 了/le 。/",
          "ko": "너무 짜요.",
          "en": "It's too salty."
        },
        {
          "tok": "咖啡/kāfēi 很/hěn 苦/kǔ 。/",
          "ko": "커피가 써요.",
          "en": "The coffee is bitter."
        }
      ]
    },
    {
      "title": {
        "ko": "계산해 주세요",
        "en": "Can I pay, please?"
      },
      "words": [
        {
          "h": "多少",
          "syl": [
            "duō",
            "shao"
          ],
          "ko": "얼마, 몇",
          "en": "how much, how many",
          "pos": "pron"
        },
        {
          "h": "付",
          "syl": [
            "fù"
          ],
          "ko": "지불하다",
          "en": "pay",
          "pos": "verb"
        },
        {
          "h": "结账",
          "syl": [
            "jié",
            "zhàng"
          ],
          "ko": "계산하다",
          "en": "settle the bill",
          "pos": "verb"
        },
        {
          "h": "刷卡",
          "syl": [
            "shuā",
            "kǎ"
          ],
          "ko": "카드로 결제하다",
          "en": "pay by card",
          "pos": "verb"
        }
      ],
      "sentences": [
        {
          "tok": "多少/duōshao 钱/qián ？/",
          "ko": "얼마예요?",
          "en": "How much is it?"
        },
        {
          "tok": "请/qǐng 结账/jiézhàng 。/",
          "ko": "계산해 주세요.",
          "en": "Please settle the bill."
        },
        {
          "tok": "我/wǒ 来/lái 付/fù 。/",
          "ko": "제가 낼게요.",
          "en": "I'll pay."
        },
        {
          "tok": "我/wǒ 刷卡/shuākǎ 。/",
          "ko": "카드로 결제할게요.",
          "en": "I'll pay by card."
        }
      ]
    },
    {
      "title": {
        "ko": "평소에는",
        "en": "Usually, before, lately"
      },
      "words": [
        {
          "h": "经常",
          "syl": [
            "jīng",
            "cháng"
          ],
          "ko": "자주, 늘",
          "en": "often",
          "pos": "adv"
        },
        {
          "h": "以前",
          "syl": [
            "yǐ",
            "qián"
          ],
          "ko": "예전에",
          "en": "before, in the past",
          "pos": "noun"
        },
        {
          "h": "最近",
          "syl": [
            "zuì",
            "jìn"
          ],
          "ko": "요즘, 최근",
          "en": "recently",
          "pos": "noun"
        },
        {
          "h": "有时候",
          "syl": [
            "yǒu",
            "shí",
            "hou"
          ],
          "ko": "가끔, 때때로",
          "en": "sometimes",
          "pos": "adv"
        }
      ],
      "sentences": [
        {
          "tok": "我/wǒ 经常/jīngcháng 吃/chī 米饭/mǐfàn 。/",
          "ko": "저는 자주 밥을 먹어요.",
          "en": "I often eat rice."
        },
        {
          "tok": "以前/yǐqián 我/wǒ 不/bù 喜欢/xǐhuan 吃/chī 鱼/yú 。/",
          "ko": "예전에는 생선을 안 좋아했어요.",
          "en": "I did not like fish before."
        },
        {
          "tok": "最近/zuìjìn 我/wǒ 很/hěn 忙/máng 。/",
          "ko": "요즘 저는 바빠요.",
          "en": "I'm busy lately."
        },
        {
          "tok": "有时候/yǒushíhou 我/wǒ 喝/hē 咖啡/kāfēi 。/",
          "ko": "가끔 커피를 마셔요.",
          "en": "Sometimes I drink coffee."
        }
      ]
    }
  ],
  "day7": {
    "title": {
      "ko": "11주차 정리 시험",
      "en": "Week 11 review test"
    },
    "theme": {
      "ko": "주간 모의고사와 주말 대화",
      "en": "Weekly mock test and a weekend chat"
    }
  },
  "mission": {
    "title": {
      "ko": "식당에서 주문하기",
      "en": "Ordering at a restaurant"
    },
    "steps": [
      {
        "sp": "服务员",
        "tok": "你们/nǐmen 要/yào 点/diǎn 什么/shénme ？/",
        "ko": "무엇으로 드릴까요?",
        "en": "What would you like to order?"
      },
      {
        "choose": [
          {
            "tok": "我要/wǒyào 一/yī 个/gè 菜/cài ，/ 米饭/mǐfàn 也/yě 要/yào 。/",
            "ko": "요리 하나랑 밥 주세요.",
            "en": "One dish and some rice, please.",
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
        "sp": "服务员",
        "tok": "好/hǎo 的/de 。/ 要/yào 喝/hē 什么/shénme ？/",
        "ko": "네. 무엇을 드시겠어요?",
        "en": "OK. What would you like to drink?"
      },
      {
        "choose": [
          {
            "tok": "我/wǒ 渴/kě 了/le ，/ 我要/wǒyào 一/yī 杯/bēi 水/shuǐ 。/",
            "ko": "목말라요. 물 한 잔 주세요.",
            "en": "I'm thirsty. A glass of water, please.",
            "ok": true
          },
          {
            "tok": "我/wǒ 很/hěn 好/hǎo 。/",
            "ko": "저는 잘 있어요.",
            "en": "I am fine."
          }
        ]
      },
      {
        "sp": "服务员",
        "tok": "这个/zhège 菜/cài 很/hěn 辣/là ，/ 你/nǐ 吃/chī 吗/ma ？/",
        "ko": "이 요리는 매운데 드실 수 있어요?",
        "en": "This dish is spicy. Can you eat it?"
      },
      {
        "choose": [
          {
            "tok": "不/bù 太/tài 辣/là ，/ 我/wǒ 吃/chī 。/",
            "ko": "많이 맵지 않아서 먹어요.",
            "en": "It is not too spicy, so I will eat it.",
            "ok": true
          },
          {
            "tok": "我/wǒ 不/bù 吃/chī 肉/ròu 。/",
            "ko": "저는 고기를 안 먹어요.",
            "en": "I don't eat meat."
          }
        ]
      },
      {
        "sp": "服务员",
        "tok": "请/qǐng 等/děng 一下/yíxià 。/ 一共/yígòng 十/shí 块/kuài 。/",
        "ko": "잠시만 기다리세요. 모두 50위안입니다.",
        "en": "Please wait. That is 50 yuan in total."
      },
      {
        "choose": [
          {
            "tok": "好/hǎo 的/de ，/ 我/wǒ 刷卡/shuākǎ 。/",
            "ko": "네, 카드로 할게요.",
            "en": "OK, I will pay by card.",
            "ok": true
          },
          {
            "tok": "我/wǒ 今天/jīntiān 很/hěn 忙/máng 。/",
            "ko": "오늘 저는 바빠요.",
            "en": "I'm busy today."
          }
        ]
      },
      {
        "sp": "服务员",
        "tok": "谢谢/xièxie ！/ 再见/zàijiàn ！/",
        "ko": "감사합니다! 안녕히 가세요!",
        "en": "Thank you! Take care!"
      }
    ]
  }
};
