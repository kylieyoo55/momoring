// Chinese week 97: banks and savings - opening an account, interest and deposits, bills and transfers, paying by phone, insurance and risk.
export default {
  "week": 97,
  "qBase": 13601,
  "weekTheme": { "ko": "은행과 저축", "en": "Banks and savings" },
  "grammar": {
    "text": {
      "ko": "把 + 돈 + 存进 + 계좌: ~을 ~에 넣다 (把钱存进银行). 除了…以外，还…: ~말고도 ~도 (除了工资以外，还有利息). 只有…才…: ~해야만 ~할 수 있다 (只有带身份证才能开户).",
      "en": "把 + money + 存进 + account: put money into… 除了…以外，还…: apart from… also… 只有…才…: only if… then…"
    },
    "examples": ["zh-s97d1-2", "zh-s97d2-3", "zh-s97d4-3"]
  },
  "days": [
    {
      "title": { "ko": "계좌 개설", "en": "Opening an account" },
      "words": [
        { "h": "存款", "syl": ["cún", "kuǎn"], "ko": "예금", "en": "deposit, savings", "pos": "noun" },
        { "h": "利息", "syl": ["lì", "xī"], "ko": "이자", "en": "interest", "pos": "noun" },
        { "h": "风险", "syl": ["fēng", "xiǎn"], "ko": "위험, 리스크", "en": "risk", "pos": "noun" },
        { "h": "工资卡", "syl": ["gōng", "zī", "kǎ"], "ko": "급여 통장 카드", "en": "salary card", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 想/xiǎng 去/qù 银行/yínháng 开/kāi 一/yì 个/ge 账户/zhànghù 。/", "ko": "은행에 가서 계좌를 개설하고 싶어요.", "en": "I want to open an account at the bank." },
        { "tok": "只有/zhǐyǒu 带/dài 身份证/shēnfènzhèng 才/cái 能/néng 开户/kāihù 。/", "ko": "신분증을 가져가야만 계좌를 열 수 있어요.", "en": "You can only open an account with your ID." },
        { "tok": "我/wǒ 的/de 工资/gōngzī 直接/zhíjiē 打/dǎ 到/dào 工资卡/gōngzīkǎ 上/shang 。/", "ko": "월급은 급여 통장 카드로 바로 들어와요.", "en": "My salary goes straight into my salary card." },
        { "tok": "存款/cúnkuǎn 放/fàng 在/zài 银行/yínháng 比较/bǐjiào 安全/ānquán 。/", "ko": "예금은 은행에 두는 게 비교적 안전해요.", "en": "Keeping savings in a bank is fairly safe." }
      ]
    },
    {
      "title": { "ko": "이자 받기", "en": "Earning interest" },
      "words": [
        { "h": "除了", "syl": ["chú", "le"], "ko": "~말고도", "en": "apart from", "pos": "prep" },
        { "h": "支付", "syl": ["zhī", "fù"], "ko": "지불하다", "en": "pay", "pos": "verb" },
        { "h": "转账", "syl": ["zhuǎn", "zhàng"], "ko": "송금하다", "en": "transfer money", "pos": "verb" },
        { "h": "账单", "syl": ["zhàng", "dān"], "ko": "청구서, 명세서", "en": "bill, statement", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "除了/chúle 工资/gōngzī 以外/yǐwài ， 我/wǒ 还/hái 有/yǒu 利息/lìxī 收入/shōurù 。/", "ko": "월급 말고도 이자 수입이 있어요.", "en": "Apart from my salary, I also get interest income." },
        { "tok": "我/wǒ 给/gěi 朋友/péngyou 转账/zhuǎnzhàng 了/le 五百/wǔbǎi 块/kuài 。/", "ko": "친구에게 500위안을 송금했어요.", "en": "I transferred 500 yuan to my friend." },
        { "tok": "这个/zhège 月/yuè 的/de 账单/zhàngdān 我/wǒ 已经/yǐjīng 支付/zhīfù 了/le 。/", "ko": "이번 달 청구서는 이미 결제했어요.", "en": "I've already paid this month's bill." },
        { "tok": "把/bǎ 钱/qián 存进/cúnjìn 银行/yínháng ， 可以/kěyǐ 慢慢/mànmàn 赚/zhuàn 利息/lìxī 。/", "ko": "돈을 은행에 넣어 두면 천천히 이자를 벌 수 있어요.", "en": "Put money in the bank and it earns interest slowly." }
      ]
    },
    {
      "title": { "ko": "온라인 결제", "en": "Paying online" },
      "words": [
        { "h": "付款", "syl": ["fù", "kuǎn"], "ko": "결제하다", "en": "make a payment", "pos": "verb" },
        { "h": "账户", "syl": ["zhàng", "hù"], "ko": "계좌", "en": "account", "pos": "noun" },
        { "h": "信用", "syl": ["xìn", "yòng"], "ko": "신용", "en": "credit", "pos": "noun" },
        { "h": "保险", "syl": ["bǎo", "xiǎn"], "ko": "보험", "en": "insurance", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "网上/wǎngshàng 付款/fùkuǎn 很/hěn 方便/fāngbiàn 。/", "ko": "온라인 결제는 아주 편해요.", "en": "Paying online is very convenient." },
        { "tok": "这/zhè 个/ge 账户/zhànghù 是/shì 我/wǒ 本人/běnrén 的/de 。/", "ko": "이 계좌는 제 명의예요.", "en": "This account is in my own name." },
        { "tok": "信用/xìnyòng 好/hǎo 的/de 人/rén 更/gèng 容易/róngyì 贷款/dàikuǎn 。/", "ko": "신용이 좋은 사람은 대출이 더 쉬워요.", "en": "People with good credit find loans easier." },
        { "tok": "我/wǒ 买/mǎi 了/le 一/yí 份/fèn 健康/jiànkāng 保险/bǎoxiǎn 。/", "ko": "건강보험에 하나 들었어요.", "en": "I bought a health insurance policy." }
      ]
    },
    {
      "title": { "ko": "투자와 위험", "en": "Investing and risk" },
      "words": [
        { "h": "收益", "syl": ["shōu", "yì"], "ko": "수익", "en": "return, profit", "pos": "noun" },
        { "h": "亏", "syl": ["kuī"], "ko": "손해 보다", "en": "lose money", "pos": "verb" },
        { "h": "财富", "syl": ["cái", "fù"], "ko": "재산", "en": "wealth", "pos": "noun" },
        { "h": "富有", "syl": ["fù", "yǒu"], "ko": "부유하다", "en": "rich", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "投资/tóuzī 有/yǒu 收益/shōuyì ， 也/yě 有/yǒu 风险/fēngxiǎn 。/", "ko": "투자는 수익도 있지만 위험도 있어요.", "en": "Investing brings returns, but also risk." },
        { "tok": "这个/zhège 股票/gǔpiào 亏/kuī 了/le 很多/hěnduō 钱/qián 。/", "ko": "이 펀드로 돈을 꽤 잃었어요.", "en": "I lost quite a lot of money in this fund." },
        { "tok": "努力/nǔlì 工作/gōngzuò 才/cái 能/néng 积累/jīlěi 财富/cáifù 。/", "ko": "열심히 일해야 재산을 모을 수 있어요.", "en": "Only by working hard can you build wealth." },
        { "tok": "他/tā 很/hěn 富有/fùyǒu ， 但是/dànshì 很/hěn 节约/jiéyuē 。/", "ko": "그는 부자지만 검소해요.", "en": "He's rich, but very down-to-earth." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "97주차 정리 시험", "en": "Week 97 review test" },
    "theme": { "ko": "모의고사와 은행 대화", "en": "Mock test and a bank chat" }
  },
  "mission": {
    "title": { "ko": "은행에서 계좌 개설하기", "en": "Opening an account at the bank" },
    "steps": [
      { "sp": "银行职员", "tok": "你好/nǐhǎo ， 请问/qǐngwèn 要/yào 办/bàn 什么/shénme 业务/yèwù ？/", "ko": "안녕하세요, 어떤 업무를 보시겠어요?", "en": "Hello, what business can I help with?" },
      { "choose": [
        { "tok": "我/wǒ 想/xiǎng 开/kāi 一/yì 个/ge 账户/zhànghù ， 存/cún 一点儿/yìdiǎnr 钱/qián 。/", "ko": "계좌를 개설하고 돈을 좀 넣고 싶어요.", "en": "I'd like to open an account and deposit some money.", "ok": true },
        { "tok": "这/zhè 个/ge 故宫/Gùgōng 很/hěn 大/dà 。/", "ko": "자금성은 아주 넓어요.", "en": "The Forbidden City is huge." }
      ] },
      { "sp": "银行职员", "tok": "好/hǎo 的/de ， 请/qǐng 出示/chūshì 身份证/shēnfènzhèng 。/", "ko": "네, 신분증 보여 주세요.", "en": "OK, please show your ID." },
      { "choose": [
        { "tok": "这/zhè 是/shì 我/wǒ 的/de 身份证/shēnfènzhèng ， 还/hái 要/yào 填/tián 什么/shénme ？/", "ko": "여기 신분증이요, 그럼 뭘 더 쓰나요?", "en": "Here's my ID — what else do I need to fill in?", "ok": true },
        { "tok": "我/wǒ 不/bú 敢/gǎn 一/yí 个/ge 人/rén 去/qù 银行/yínháng 。/", "ko": "혼자 공포 영화는 못 봐요.", "en": "I don't dare watch horror films alone." }
      ] }
    ]
  }
};
