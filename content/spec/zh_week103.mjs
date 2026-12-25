// Chinese week 103: phones and apps - mobile data and top-ups, scanning codes to pay, app updates and storage, login problems, signal and restarts.
export default {
  "week": 103,
  "qBase": 14441,
  "weekTheme": { "ko": "휴대폰과 앱", "en": "Phones and apps" },
  "grammar": {
    "text": {
      "ko": "동사 + 一下: 한번 ~해 봐요 (重启一下). 还没/已经 + 동사 + 了: 아직 ~안 했어요 / 이미 ~했어요. 需要 + 동사: ~해야 해요 (需要更新).",
      "en": "Verb + 一下: try doing… briefly (重启一下). 还没/已经 + verb + 了: not yet / already. 需要 + verb: need to…"
    },
    "examples": ["zh-s103d1-2", "zh-s103d3-2", "zh-s103d4-3"]
  },
  "days": [
    {
      "title": { "ko": "요금제와 충전", "en": "Data plans and top-ups" },
      "words": [
        { "h": "流量", "syl": ["liú", "liàng"], "ko": "데이터", "en": "mobile data", "pos": "noun" },
        { "h": "套餐", "syl": ["tào", "cān"], "ko": "요금제", "en": "plan, package", "pos": "noun" },
        { "h": "充值", "syl": ["chōng", "zhí"], "ko": "충전하다", "en": "top up", "pos": "verb" },
        { "h": "欠费", "syl": ["qiàn", "fèi"], "ko": "요금 미납", "en": "owe money on an account", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 的/de 流量/liúliàng 不/bù 够/gòu 了/le 。/", "ko": "데이터가 부족해요.", "en": "I've run out of mobile data." },
        { "tok": "这个/zhège 套餐/tàocān 每/měi 个/ge 月/yuè 有/yǒu 十/shí 个/ge G/G 的/de 流量/liúliàng 。/", "ko": "이 요금제는 매달 10GB 데이터가 있어요.", "en": "This plan includes 10 GB of data each month." },
        { "tok": "可以/kěyǐ 给/gěi 手机/shǒujī 充值/chōngzhí 吗/ma ？/", "ko": "휴대폰 충전할 수 있어요?", "en": "Can I top up my phone?" },
        { "tok": "别/bié 欠费/qiànfèi ， 不然/bùrán 会/huì 停机/tíngjī 。/", "ko": "요금 밀리지 마세요, 아니면 정지돼요.", "en": "Don't fall behind on payment or the service will be cut off." }
      ]
    },
    {
      "title": { "ko": "스캔해서 결제", "en": "Scan to pay" },
      "words": [
        { "h": "支付宝", "syl": ["zhī", "fù", "bǎo"], "ko": "알리페이", "en": "Alipay", "pos": "noun" },
        { "h": "扫码", "syl": ["sǎo", "mǎ"], "ko": "코드를 스캔하다", "en": "scan a code", "pos": "verb" },
        { "h": "付款码", "syl": ["fù", "kuǎn", "mǎ"], "ko": "결제 코드", "en": "payment code", "pos": "noun" },
        { "h": "购买", "syl": ["gòu", "mǎi"], "ko": "구매하다", "en": "buy, purchase", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 们/men 用/yòng 支付宝/zhīfùbǎo 扫码/sǎomǎ 付款/fùkuǎn 。/", "ko": "알리페이로 코드 스캔해서 결제하죠.", "en": "Let's pay by scanning with Alipay." },
        { "tok": "请/qǐng 把/bǎ 付款码/fùkuǎnmǎ 给/gěi 我/wǒ 看/kàn 一下/yíxià 。/", "ko": "결제 코드 좀 보여 주세요.", "en": "Please show me your payment code." },
        { "tok": "网上/wǎngshàng 购买/gòumǎi 的/de 东西/dōngxi 很/hěn 方便/fāngbiàn 。/", "ko": "인터넷으로 물건을 사는 건 편해요.", "en": "Buying things online is convenient." },
        { "tok": "扫/sǎo 二维码/èrwéimǎ 就/jiù 能/néng 看/kàn 到/dào 菜单/càidān 。/", "ko": "QR코드를 스캔하면 메뉴가 보여요.", "en": "Scan the QR code and you'll see the menu." }
      ]
    },
    {
      "title": { "ko": "앱 업데이트", "en": "Updating apps" },
      "words": [
        { "h": "更新", "syl": ["gēng", "xīn"], "ko": "업데이트하다", "en": "update", "pos": "verb" },
        { "h": "下载", "syl": ["xià", "zǎi"], "ko": "다운로드하다", "en": "download", "pos": "verb" },
        { "h": "安装", "syl": ["ān", "zhuāng"], "ko": "설치하다", "en": "install", "pos": "verb" },
        { "h": "存储空间", "syl": ["cún", "chǔ", "kōng", "jiān"], "ko": "저장 공간", "en": "storage space", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "这个/zhège 应用/yìngyòng 需要/xūyào 更新/gēngxīn 。/", "ko": "이 앱은 업데이트가 필요해요.", "en": "This app needs an update." },
        { "tok": "下载/xiàzǎi 以后/yǐhòu 再/zài 安装/ānzhuāng 。/", "ko": "다운로드한 뒤에 설치하세요.", "en": "Install it after downloading." },
        { "tok": "手机/shǒujī 的/de 存储空间/cúnchǔkōngjiān 不/bù 够/gòu 了/le 。/", "ko": "휴대폰 저장 공간이 부족해요.", "en": "My phone's storage is nearly full." },
        { "tok": "我/wǒ 还没/hái_méi 更新/gēngxīn ， 等/děng 一下/yíxià 。/", "ko": "아직 업데이트 안 했어요, 잠깐만요.", "en": "I haven't updated yet — hang on a moment." }
      ]
    },
    {
      "title": { "ko": "앱이 안 돼요", "en": "The app isn't working" },
      "words": [
        { "h": "闪退", "syl": ["shǎn", "tuì"], "ko": "갑자기 꺼지다", "en": "crash, close suddenly", "pos": "verb" },
        { "h": "重启", "syl": ["chóng", "qǐ"], "ko": "재시작하다", "en": "restart", "pos": "verb" },
        { "h": "信号差", "syl": ["xìn", "hào", "chà"], "ko": "신호가 약하다", "en": "weak signal", "pos": "adj" },
        { "h": "验证码", "syl": ["yàn", "zhèng", "mǎ"], "ko": "인증번호", "en": "verification code", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "这个/zhège 应用/yìngyòng 老/lǎo 闪退/shǎntuì ， 我/wǒ 很/hěn 烦/fán 。/", "ko": "이 앱이 자꾸 꺼져서 짜증 나요.", "en": "This app keeps crashing — it's so annoying." },
        { "tok": "你/nǐ 试试/shìshi 重启/chóngqǐ 一下/yíxià 。/", "ko": "재시작 한번 해 보세요.", "en": "Try restarting it." },
        { "tok": "信号差/xìnhàochà 的/de 时候/shíhou ， 网站/wǎngzhàn 打不开/dǎbukāi 。/", "ko": "신호가 약하면 사이트가 안 열려요.", "en": "With a weak signal, websites won't open." },
        { "tok": "短信/duǎnxìn 里/lǐ 的/de 验证码/yànzhèngmǎ 你/nǐ 收到/shōudào 了/le 吗/ma ？/", "ko": "문자로 온 인증번호 받았어요?", "en": "Did you get the verification code in the text?" }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "103주차 정리 시험", "en": "Week 103 review test" },
    "theme": { "ko": "모의고사와 휴대폰 대화", "en": "Mock test and a phone chat" }
  },
  "mission": {
    "title": { "ko": "친구에게 앱 문제 도와주기", "en": "Helping a friend with an app problem" },
    "steps": [
      { "sp": "朋友", "tok": "我/wǒ 的/de 应用/yìngyòng 老/lǎo 闪退/shǎntuì ， 怎么/zěnme 办/bàn ？/", "ko": "내 앱이 자꾸 꺼지는데 어떡하지?", "en": "My app keeps crashing — what do I do?" },
      { "choose": [
        { "tok": "你/nǐ 先/xiān 重启/chóngqǐ 一下/yíxià ， 再/zài 更新/gēngxīn 试试/shìshi 。/", "ko": "먼저 재시작해 보고, 업데이트도 해 봐.", "en": "Restart it first, then try updating.", "ok": true },
        { "tok": "我/wǒ 不/bù 会/huì 唱/chàng 歌/gē 。/", "ko": "나는 노래 못 불러.", "en": "I can't sing.", "ok": false } ] },
      { "sp": "朋友", "tok": "还/hái 是/shì 不/bù 行/xíng ， 我/wǒ 的/de 流量/liúliàng 也/yě 快/kuài 没/méi 了/le 。/", "ko": "그래도 안 되고, 데이터도 거의 없어.", "en": "It still doesn't work, and my data's nearly gone too." },
      { "choose": [
        { "tok": "那/nà 你/nǐ 先/xiān 充值/chōngzhí 一下/yíxià 套餐/tàocān ， 信号差/xìnhàochà 也/yě 可能/kěnéng 是/shì 原因/yuányīn 。/", "ko": "그럼 요금제 충전 먼저 하고, 신호가 약한 것도 원인일 수 있어.", "en": "Then top up your plan first — weak signal might be the cause too.", "ok": true },
        { "tok": "中国/Zhōngguó 有/yǒu 四/sì 个/ge 声调/shēngdiào 。/", "ko": "중국어엔 성조가 네 개 있어.", "en": "Chinese has four tones.", "ok": false } ] }
    ]
  }
};
