// Chinese week 32: the subway - riding, changing lines, topping up a card, finding the exit.
export default {
  "week": 32,
  "qBase": 4501,
  "weekTheme": { "ko": "지하철 타기", "en": "Riding the subway" },
  "grammar": {
    "text": {
      "ko": "坐 + 교통수단 + 去 + 장소: ~을 타고 ~에 가요. 往 + 방향 + 走: ~쪽으로 가요.",
      "en": "坐 + vehicle + 去 + place: go to ~ by ... . 往 + direction + 走: walk toward ~."
    },
    "examples": ["zh-s32d1-1", "zh-s32d4-1"]
  },
  "days": [
    {
      "title": { "ko": "지하철 타기", "en": "Taking the subway" },
      "words": [
        { "h": "地铁", "syl": ["dì", "tiě"], "ko": "지하철", "en": "subway", "pos": "noun" },
        { "h": "线", "syl": ["xiàn"], "ko": "노선", "en": "line", "pos": "noun" },
        { "h": "号", "syl": ["hào"], "ko": "번 (번호)", "en": "number", "pos": "measure" },
        { "h": "下一站", "syl": ["xià", "yí", "zhàn"], "ko": "다음 역", "en": "next station", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 坐/zuò 地铁/dìtiě 去/qù 学校/xuéxiào 。/", "ko": "지하철을 타고 학교에 가요.", "en": "I go to school by subway." },
        { "tok": "这/zhè 是/shì 几/jǐ 号线/hàoxiàn ？/", "ko": "몇 호선이에요?", "en": "Which line is this?" },
        { "tok": "下一站/xiàyízhàn 是/shì 哪儿/nǎr ？/", "ko": "다음 역은 어디예요?", "en": "What is the next station?" },
        { "tok": "地铁站/dìtiězhàn 在/zài 哪儿/nǎr ？/", "ko": "지하철역은 어디예요?", "en": "Where is the subway station?" }
      ]
    },
    {
      "title": { "ko": "갈아타기", "en": "Changing lines" },
      "words": [
        { "h": "换", "syl": ["huàn"], "ko": "갈아타다, 바꾸다", "en": "change (line, etc.)", "pos": "verb" },
        { "h": "方向", "syl": ["fāng", "xiàng"], "ko": "방향", "en": "direction", "pos": "noun" },
        { "h": "对", "syl": ["duì"], "ko": "맞다", "en": "right, correct", "pos": "adj" },
        { "h": "北京", "syl": ["Běi", "jīng"], "ko": "베이징", "en": "Beijing", "pos": "proper noun" }
      ],
      "sentences": [
        { "tok": "在/zài 这儿/zhèr 换/huàn 车/chē 。/", "ko": "여기서 갈아타요.", "en": "Change trains here." },
        { "tok": "去/qù 北京/Běijīng 要/yào 换/huàn 车/chē 吗/ma ？/", "ko": "베이징에 가려면 갈아타야 해요?", "en": "Do I need to change to go to Beijing?" },
        { "tok": "这/zhè 个/gè 方向/fāngxiàng 对/duì 吗/ma ？/", "ko": "이 방향이 맞아요?", "en": "Is this direction right?" },
        { "tok": "对/duì ，/ 是/shì 这儿/zhèr 。/", "ko": "맞아요, 여기예요.", "en": "Yes, it's here." }
      ]
    },
    {
      "title": { "ko": "교통카드 충전하기", "en": "Topping up a card" },
      "words": [
        { "h": "卡", "syl": ["kǎ"], "ko": "카드", "en": "card", "pos": "noun" },
        { "h": "充", "syl": ["chōng"], "ko": "충전하다", "en": "top up", "pos": "verb" },
        { "h": "够", "syl": ["gòu"], "ko": "충분하다", "en": "enough", "pos": "adj" },
        { "h": "没", "syl": ["méi"], "ko": "없다", "en": "not have", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 的/de 卡/kǎ 没/méi 钱/qián 了/le 。/", "ko": "카드에 돈이 없어요.", "en": "My card has no money left." },
        { "tok": "请/qǐng 给/gěi 我/wǒ 充/chōng 钱/qián 。/", "ko": "충전해 주세요.", "en": "Please top it up." },
        { "tok": "钱/qián 够/gòu 吗/ma ？/", "ko": "돈이 충분해요?", "en": "Is the money enough?" },
        { "tok": "请/qǐng 在/zài 这儿/zhèr 刷卡/shuākǎ 。/", "ko": "여기서 카드를 찍으세요.", "en": "Please tap your card here." }
      ]
    },
    {
      "title": { "ko": "출구 찾기", "en": "Finding the exit" },
      "words": [
        { "h": "出口", "syl": ["chū", "kǒu"], "ko": "출구", "en": "exit", "pos": "noun" },
        { "h": "左", "syl": ["zuǒ"], "ko": "왼쪽", "en": "left", "pos": "noun" },
        { "h": "右", "syl": ["yòu"], "ko": "오른쪽", "en": "right", "pos": "noun" },
        { "h": "往", "syl": ["wǎng"], "ko": "~쪽으로", "en": "toward", "pos": "prep" }
      ],
      "sentences": [
        { "tok": "出口/chūkǒu 在/zài 哪儿/nǎr ？/", "ko": "출구는 어디예요?", "en": "Where is the exit?" },
        { "tok": "往/wǎng 左/zuǒ 走/zǒu 。/", "ko": "왼쪽으로 가세요.", "en": "Walk to the left." },
        { "tok": "往/wǎng 右/yòu 走/zǒu ，/ 前面/qiánmiàn 有/yǒu 银行/yínháng 。/", "ko": "오른쪽으로 가면 앞에 은행이 있어요.", "en": "Go right, there is a bank ahead." },
        { "tok": "请/qǐng 说/shuō 慢/màn 一点/yìdiǎn 。/", "ko": "조금 천천히 말해 주세요.", "en": "Please speak a little slower." }
      ]
    },
    {
      "title": { "ko": "지하철 안에서", "en": "Inside the subway" },
      "words": [
        { "h": "让", "syl": ["ràng"], "ko": "비키다, 양보하다", "en": "let (someone pass)", "pos": "verb" },
        { "h": "下车", "syl": ["xià", "chē"], "ko": "내리다", "en": "get off", "pos": "verb" },
        { "h": "慢", "syl": ["màn"], "ko": "느리다", "en": "slow", "pos": "adj" },
        { "h": "前面", "syl": ["qián", "miàn"], "ko": "앞쪽", "en": "in front", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "地铁/dìtiě 上/shàng 人/rén 很/hěn 多/duō 。/", "ko": "지하철에 사람이 많아요.", "en": "There are many people on the subway." },
        { "tok": "请/qǐng 让/ràng 一下/yíxià 。/", "ko": "좀 비켜 주세요.", "en": "Excuse me, please let me pass." },
        { "tok": "对不起/duìbuqǐ ，/ 我/wǒ 下/xià 车/chē 。/", "ko": "실례합니다, 내릴게요.", "en": "Excuse me, I'm getting off." },
        { "tok": "我/wǒ 在/zài 下一站/xiàyízhàn 下车/xiàchē 。/", "ko": "저는 다음 역에서 내려요.", "en": "I get off at the next station." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "32주차 정리 시험", "en": "Week 32 review test" },
    "theme": { "ko": "주간 모의고사와 길 묻기 대화", "en": "Weekly mock test and an asking-the-way chat" }
  },
  "mission": {
    "title": { "ko": "지하철역에서 길 묻기", "en": "Asking the way at the subway station" },
    "steps": [
      { "sp": "路人", "tok": "你/nǐ 要/yào 去/qù 哪儿/nǎr ？/", "ko": "어디 가세요?", "en": "Where are you going?" },
      { "choose": [
        { "tok": "我/wǒ 想/xiǎng 去/qù 北京/Běijīng 。/", "ko": "베이징에 가고 싶어요.", "en": "I want to go to Beijing.", "ok": true },
        { "tok": "我/wǒ 不/bù 喝/hē 水/shuǐ 。/", "ko": "저는 물을 안 마셔요.", "en": "I don't drink water." }
      ] },
      { "sp": "路人", "tok": "在/zài 这儿/zhèr 换/huàn 车/chē 。/", "ko": "여기서 갈아타세요.", "en": "Change trains here." },
      { "choose": [
        { "tok": "出口/chūkǒu 在/zài 哪儿/nǎr ？/", "ko": "출구는 어디예요?", "en": "Where is the exit?", "ok": true },
        { "tok": "我/wǒ 很/hěn 累/lèi 。/", "ko": "저는 피곤해요.", "en": "I am tired." }
      ] },
      { "sp": "路人", "tok": "往/wǎng 右/yòu 走/zǒu 。/", "ko": "오른쪽으로 가세요.", "en": "Walk to the right." },
      { "choose": [
        { "tok": "谢谢/xièxie 你/nǐ 。/ 请/qǐng 说/shuō 慢/màn 一点/yìdiǎn 。/", "ko": "감사합니다. 조금 천천히 말해 주세요.", "en": "Thank you. Please speak a little slower.", "ok": true },
        { "tok": "我/wǒ 很/hěn 好/hǎo 。/", "ko": "저는 잘 지내요.", "en": "I am fine." }
      ] }
    ]
  }
};
