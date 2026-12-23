// Chinese week 73: money - pocket money and spending, budgeting, prices and value, borrowing, investing.
export default {
  "week": 73,
  "qBase": 10241,
  "weekTheme": { "ko": "돈 관리", "en": "Managing money" },
  "grammar": {
    "text": {
      "ko": "花 + 돈/시간 + 在 + ~上: ~에 돈/시간을 써요. 값 + 得 + 형용사/동사: (값이) ~할 만해요 (值得买). 越来越 + 동사/형용사: 점점 더 ~해요 (物价越来越高).",
      "en": "花 + money + 在…上: spend on... . 值得 + verb: worth doing (值得买). 越来越: more and more (物价越来越高)."
    },
    "examples": ["zh-s73d1-2", "zh-s73d3-4", "zh-s73d3-1"]
  },
  "days": [
    {
      "title": { "ko": "용돈과 돈 쓰기", "en": "Pocket money and spending" },
      "words": [
        { "h": "零花钱", "syl": ["líng", "huā", "qián"], "ko": "용돈", "en": "pocket money", "pos": "noun" },
        { "h": "花钱", "syl": ["huā", "qián"], "ko": "돈을 쓰다", "en": "spend money", "pos": "verb" },
        { "h": "省钱", "syl": ["shěng", "qián"], "ko": "돈을 아끼다", "en": "save money", "pos": "verb" },
        { "h": "赚钱", "syl": ["zhuàn", "qián"], "ko": "돈을 벌다", "en": "earn money", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "妈妈/māma 每/měi 个/ge 星期/xīngqī 给/gěi 我/wǒ 零花钱/línghuāqián 。/", "ko": "엄마가 매주 용돈을 주세요.", "en": "Mum gives me pocket money every week." },
        { "tok": "他/tā 把/bǎ 很/hěn 多/duō 钱/qián 花/huā 在/zài 衣服/yīfu 上/shang 。/", "ko": "그는 옷에 돈을 많이 써요.", "en": "He spends a lot of money on clothes." },
        { "tok": "为了/wèile 省钱/shěngqián ， 我/wǒ 每天/měitiān 在/zài 家/jiā 做/zuò 饭/fàn 。/", "ko": "돈을 아끼려고 매일 집에서 밥을 해요.", "en": "To save money, I cook at home every day." },
        { "tok": "我/wǒ 想/xiǎng 多/duō 赚钱/zhuànqián ， 给/gěi 爸爸/bàba 妈妈/māma 买/mǎi 房子/fángzi 。/", "ko": "돈을 많이 벌어서 부모님께 집을 사 드리고 싶어요.", "en": "I want to earn more and buy my parents a home." }
      ]
    },
    {
      "title": { "ko": "계획적으로 쓰기", "en": "Spending with a plan" },
      "words": [
        { "h": "预算", "syl": ["yù", "suàn"], "ko": "예산", "en": "budget", "pos": "noun" },
        { "h": "记账", "syl": ["jì", "zhàng"], "ko": "가계부를 쓰다", "en": "keep accounts", "pos": "verb" },
        { "h": "开支", "syl": ["kāi", "zhī"], "ko": "지출", "en": "expenses", "pos": "noun" },
        { "h": "消费", "syl": ["xiāo", "fèi"], "ko": "소비하다", "en": "consume, spend", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "你/nǐ 的/de 预算/yùsuàn 是/shì 多少/duōshao ？/", "ko": "예산이 얼마예요?", "en": "What's your budget?" },
        { "tok": "我/wǒ 每天/měitiān 用/yòng 手机/shǒujī 记账/jìzhàng 。/", "ko": "매일 휴대폰으로 가계부를 써요.", "en": "I keep accounts on my phone every day." },
        { "tok": "这个/zhège 月/yuè 的/de 开支/kāizhī 太/tài 大/dà 了/le 。/", "ko": "이번 달 지출이 너무 커요.", "en": "This month's expenses are too high." },
        { "tok": "年轻人/niánqīngrén 喜欢/xǐhuan 在/zài 网上/wǎngshàng 消费/xiāofèi 。/", "ko": "젊은 사람들은 인터넷에서 소비하는 걸 좋아해요.", "en": "Young people like to spend online." }
      ]
    },
    {
      "title": { "ko": "물가와 가성비", "en": "Prices and value" },
      "words": [
        { "h": "物价", "syl": ["wù", "jià"], "ko": "물가", "en": "prices (cost of living)", "pos": "noun" },
        { "h": "涨", "syl": ["zhǎng"], "ko": "오르다", "en": "rise (prices)", "pos": "verb" },
        { "h": "划算", "syl": ["huá", "suàn"], "ko": "이득이다, 가성비 좋다", "en": "good value", "pos": "adj" },
        { "h": "值得", "syl": ["zhí", "de"], "ko": "~할 가치가 있다", "en": "be worth", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "这儿/zhèr 的/de 物价/wùjià 越来越/yuèláiyuè 高/gāo 。/", "ko": "여기 물가가 점점 높아져요.", "en": "Prices here keep going up." },
        { "tok": "水果/shuǐguǒ 又/yòu 涨/zhǎng 价/jià 了/le 。/", "ko": "과일 값이 또 올랐어요.", "en": "Fruit has gone up again." },
        { "tok": "买/mǎi 一/yī 送/sòng 一/yī ， 很/hěn 划算/huásuàn 。/", "ko": "하나 사면 하나 더, 아주 이득이에요.", "en": "Buy one get one free — great value." },
        { "tok": "这个/zhège 包/bāo 质量/zhìliàng 很/hěn 好/hǎo ， 值得/zhíde 买/mǎi 。/", "ko": "이 가방은 품질이 좋아서 살 만해요.", "en": "This bag is good quality — worth buying." }
      ]
    },
    {
      "title": { "ko": "빌리고 갚기", "en": "Borrowing and paying back" },
      "words": [
        { "h": "借钱", "syl": ["jiè", "qián"], "ko": "돈을 빌리다", "en": "borrow money", "pos": "verb" },
        { "h": "还钱", "syl": ["huán", "qián"], "ko": "돈을 갚다", "en": "pay back", "pos": "verb" },
        { "h": "欠", "syl": ["qiàn"], "ko": "빚지다", "en": "owe", "pos": "verb" },
        { "h": "信用卡", "syl": ["xìn", "yòng", "kǎ"], "ko": "신용카드", "en": "credit card", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 不/bù 喜欢/xǐhuan 跟/gēn 朋友/péngyou 借钱/jièqián 。/", "ko": "저는 친구에게 돈 빌리는 걸 안 좋아해요.", "en": "I don't like borrowing money from friends." },
        { "tok": "你/nǐ 什么/shénme 时候/shíhou 还钱/huánqián ？/", "ko": "언제 돈 갚을 거예요?", "en": "When will you pay me back?" },
        { "tok": "我/wǒ 还/hái 欠/qiàn 他/tā 一百/yìbǎi 块/kuài 。/", "ko": "아직 그에게 100위안 빚졌어요.", "en": "I still owe him 100 yuan." },
        { "tok": "信用卡/xìnyòngkǎ 很/hěn 方便/fāngbiàn ， 可是/kěshì 别/bié 花/huā 太/tài 多/duō 。/", "ko": "신용카드는 편하지만 너무 많이 쓰지 마세요.", "en": "Credit cards are handy, but don't overspend." }
      ]
    },
    {
      "title": { "ko": "재테크", "en": "Investing" },
      "words": [
        { "h": "理财", "syl": ["lǐ", "cái"], "ko": "재테크하다", "en": "manage finances", "pos": "verb" },
        { "h": "投资", "syl": ["tóu", "zī"], "ko": "투자하다", "en": "invest", "pos": "verb" },
        { "h": "股票", "syl": ["gǔ", "piào"], "ko": "주식", "en": "stocks, shares", "pos": "noun" },
        { "h": "贷款", "syl": ["dài", "kuǎn"], "ko": "대출", "en": "loan", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "年轻人/niánqīngrén 也/yě 应该/yīnggāi 学/xué 理财/lǐcái 。/", "ko": "젊은 사람도 재테크를 배워야 해요.", "en": "Young people should learn to manage money too." },
        { "tok": "投资/tóuzī 不/bù 一定/yídìng 能/néng 赚钱/zhuànqián ， 要/yào 小心/xiǎoxīn 。/", "ko": "투자한다고 꼭 돈을 버는 건 아니니 조심해야 해요.", "en": "Investing doesn't always make money — be careful." },
        { "tok": "他/tā 买/mǎi 的/de 股票/gǔpiào 涨/zhǎng 了/le 。/", "ko": "그가 산 주식이 올랐어요.", "en": "The shares he bought went up." },
        { "tok": "买/mǎi 房子/fángzi 要/yào 跟/gēn 银行/yínháng 贷款/dàikuǎn 。/", "ko": "집을 사려면 은행에서 대출을 받아야 해요.", "en": "Buying a home means getting a bank loan." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "73주차 정리 시험", "en": "Week 73 review test" },
    "theme": { "ko": "모의고사와 돈 이야기", "en": "Mock test and a money chat" }
  },
  "mission": {
    "title": { "ko": "친구에게 돈 관리 조언하기", "en": "Money advice for a friend" },
    "steps": [
      { "sp": "朋友", "tok": "这个/zhège 月/yuè 我/wǒ 又/yòu 没/méi 钱/qián 了/le ， 怎么/zěnme 办/bàn ？/", "ko": "이번 달에 또 돈이 없어, 어떡하지?", "en": "I'm broke again this month — what do I do?" },
      { "choose": [
        { "tok": "你/nǐ 应该/yīnggāi 每天/měitiān 记账/jìzhàng ， 看看/kànkan 钱/qián 花/huā 在/zài 哪儿/nǎr 了/le 。/", "ko": "매일 가계부를 써서 돈을 어디에 썼는지 봐.", "en": "Keep daily accounts and see where your money goes.", "ok": true },
        { "tok": "他/tā 买/mǎi 的/de 股票/gǔpiào 涨/zhǎng 了/le 。/", "ko": "그가 산 주식이 올랐어.", "en": "His shares went up." }
      ] },
      { "sp": "朋友", "tok": "我/wǒ 觉得/juéde 我/wǒ 买/mǎi 衣服/yīfu 花/huā 得/de 太/tài 多/duō 。/", "ko": "옷 사는 데 돈을 너무 많이 쓰는 것 같아.", "en": "I think I spend too much on clothes." },
      { "choose": [
        { "tok": "那/nà 你/nǐ 每/měi 个/ge 月/yuè 做/zuò 一/yí 个/ge 预算/yùsuàn 。/", "ko": "그럼 매달 예산을 세워 봐.", "en": "Then set a budget every month.", "ok": true },
        { "tok": "买/mǎi 一/yī 送/sòng 一/yī ， 很/hěn 划算/huásuàn 。/", "ko": "하나 사면 하나 더, 이득이야.", "en": "Buy one get one free — great deal." }
      ] }
    ]
  }
};
