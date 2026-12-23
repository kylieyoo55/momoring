// Chinese week 43: phones and the internet - a dead battery, what are you doing, adding someone on WeChat, slow internet, sending photos.
export default {
  "week": 43,
  "qBase": 6041,
  "weekTheme": { "ko": "인터넷과 휴대폰", "en": "Phones and the internet" },
  "grammar": {
    "text": {
      "ko": "正在 + 동사: 지금 ~하는 중이에요. 会 + 동사: (배워서) ~할 줄 알아요.",
      "en": "正在 + verb: be doing right now. 会 + verb: know how to (a learned skill)."
    },
    "examples": ["zh-s43d2-1", "zh-s43d4-3"]
  },
  "days": [
    {
      "title": { "ko": "배터리가 없어요", "en": "My battery is dead" },
      "words": [
        { "h": "没电", "syl": ["méi", "diàn"], "ko": "배터리가 없다", "en": "out of battery", "pos": "verb" },
        { "h": "关机", "syl": ["guān", "jī"], "ko": "전원이 꺼지다", "en": "switch off", "pos": "verb" },
        { "h": "充电", "syl": ["chōng", "diàn"], "ko": "충전하다", "en": "charge", "pos": "verb" },
        { "h": "充电器", "syl": ["chōng", "diàn", "qì"], "ko": "충전기", "en": "charger", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 的/de 手机/shǒujī 没电/méidiàn 了/le 。/", "ko": "휴대폰 배터리가 없어요.", "en": "My phone is out of battery." },
        { "tok": "手机/shǒujī 关机/guānjī 了/le 。/", "ko": "휴대폰이 꺼졌어요.", "en": "The phone has switched off." },
        { "tok": "我/wǒ 能/néng 借/jiè 你/nǐ 的/de 充电器/chōngdiànqì 吗/ma ？/", "ko": "충전기 좀 빌릴 수 있어요?", "en": "Can I borrow your charger?" },
        { "tok": "我/wǒ 要/yào 充电/chōngdiàn 。/", "ko": "충전해야 해요.", "en": "I need to charge it." }
      ]
    },
    {
      "title": { "ko": "지금 뭐 해요?", "en": "What are you doing now?" },
      "words": [
        { "h": "正在", "syl": ["zhèng", "zài"], "ko": "지금 ~하는 중", "en": "be doing (right now)", "pos": "adv" },
        { "h": "上网", "syl": ["shàng", "wǎng"], "ko": "인터넷을 하다", "en": "go online", "pos": "verb" },
        { "h": "聊天", "syl": ["liáo", "tiān"], "ko": "수다 떨다, 채팅하다", "en": "chat", "pos": "verb" },
        { "h": "视频", "syl": ["shì", "pín"], "ko": "동영상", "en": "video", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "你/nǐ 正在/zhèngzài 做/zuò 什么/shénme ？/", "ko": "지금 뭐 하고 있어요?", "en": "What are you doing right now?" },
        { "tok": "我/wǒ 正在/zhèngzài 上网/shàngwǎng 。/", "ko": "인터넷 하고 있어요.", "en": "I'm online right now." },
        { "tok": "我/wǒ 在/zài 和/hé 朋友/péngyou 聊天/liáotiān 。/", "ko": "친구랑 채팅하고 있어요.", "en": "I'm chatting with a friend." },
        { "tok": "我/wǒ 喜欢/xǐhuan 看/kàn 视频/shìpín 。/", "ko": "동영상 보는 걸 좋아해요.", "en": "I like watching videos." }
      ]
    },
    {
      "title": { "ko": "위챗 친구 추가", "en": "Adding someone on WeChat" },
      "words": [
        { "h": "微信", "syl": ["wēi", "xìn"], "ko": "위챗 (메신저)", "en": "WeChat", "pos": "noun" },
        { "h": "扫", "syl": ["sǎo"], "ko": "스캔하다", "en": "scan", "pos": "verb" },
        { "h": "二维码", "syl": ["èr", "wéi", "mǎ"], "ko": "QR코드", "en": "QR code", "pos": "noun" },
        { "h": "消息", "syl": ["xiāo", "xi"], "ko": "메시지, 소식", "en": "message", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "你/nǐ 有/yǒu 微信/wēixìn 吗/ma ？/", "ko": "위챗 있어요?", "en": "Do you have WeChat?" },
        { "tok": "我/wǒ 扫/sǎo 你/nǐ 的/de 二维码/èrwéimǎ 。/", "ko": "당신 QR코드를 스캔할게요.", "en": "I'll scan your QR code." },
        { "tok": "我/wǒ 给/gěi 你/nǐ 发/fā 消息/xiāoxi 。/", "ko": "메시지 보낼게요.", "en": "I'll send you a message." },
        { "tok": "我们/wǒmen 加/jiā 微信/wēixìn ， 好/hǎo 吗/ma ？/", "ko": "우리 위챗 친구 할래요?", "en": "Shall we add each other on WeChat?" }
      ]
    },
    {
      "title": { "ko": "인터넷이 느려요", "en": "The internet is slow" },
      "words": [
        { "h": "网速", "syl": ["wǎng", "sù"], "ko": "인터넷 속도", "en": "internet speed", "pos": "noun" },
        { "h": "信号", "syl": ["xìn", "hào"], "ko": "신호", "en": "signal", "pos": "noun" },
        { "h": "下载", "syl": ["xià", "zài"], "ko": "다운로드하다", "en": "download", "pos": "verb" },
        { "h": "软件", "syl": ["ruǎn", "jiàn"], "ko": "앱, 소프트웨어", "en": "app, software", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "这儿/zhèr 的/de 网速/wǎngsù 很/hěn 慢/màn 。/", "ko": "여기 인터넷이 느려요.", "en": "The internet is slow here." },
        { "tok": "这儿/zhèr 没有/méiyǒu 信号/xìnhào 。/", "ko": "여기는 신호가 없어요.", "en": "There's no signal here." },
        { "tok": "你/nǐ 会/huì 下载/xiàzài 这个/zhège 软件/ruǎnjiàn 吗/ma ？/", "ko": "이 앱 다운로드할 줄 알아요?", "en": "Do you know how to download this app?" },
        { "tok": "我/wǒ 会/huì ， 我/wǒ 帮/bāng 你/nǐ 。/", "ko": "할 줄 알아요, 도와줄게요.", "en": "I know how, I'll help you." }
      ]
    },
    {
      "title": { "ko": "사진과 메일 보내기", "en": "Sending photos and email" },
      "words": [
        { "h": "收到", "syl": ["shōu", "dào"], "ko": "받다", "en": "receive", "pos": "verb" },
        { "h": "邮件", "syl": ["yóu", "jiàn"], "ko": "이메일", "en": "email", "pos": "noun" },
        { "h": "地址", "syl": ["dì", "zhǐ"], "ko": "주소", "en": "address", "pos": "noun" },
        { "h": "打开", "syl": ["dǎ", "kāi"], "ko": "열다", "en": "open", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 给/gěi 你/nǐ 发/fā 照片/zhàopiàn 。/", "ko": "사진 보낼게요.", "en": "I'll send you the photos." },
        { "tok": "你/nǐ 收到/shōudào 了/le 吗/ma ？/", "ko": "받았어요?", "en": "Did you get it?" },
        { "tok": "你/nǐ 的/de 邮件/yóujiàn 地址/dìzhǐ 是/shì 什么/shénme ？/", "ko": "이메일 주소가 뭐예요?", "en": "What is your email address?" },
        { "tok": "请/qǐng 打开/dǎkāi 邮件/yóujiàn 。/", "ko": "이메일을 열어 보세요.", "en": "Please open the email." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "43주차 정리 시험", "en": "Week 43 review test" },
    "theme": { "ko": "모의고사와 메신저 대화", "en": "Mock test and a messaging chat" }
  },
  "mission": {
    "title": { "ko": "위챗 친구 추가하기", "en": "Adding a friend on WeChat" },
    "steps": [
      { "sp": "朋友", "tok": "你/nǐ 有/yǒu 微信/wēixìn 吗/ma ？/", "ko": "위챗 있어?", "en": "Do you have WeChat?" },
      { "choose": [
        { "tok": "有/yǒu ， 我/wǒ 扫/sǎo 你/nǐ 的/de 二维码/èrwéimǎ 。/", "ko": "있어, 네 QR코드 스캔할게.", "en": "Yes, I'll scan your QR code.", "ok": true },
        { "tok": "这儿/zhèr 的/de 网速/wǎngsù 很/hěn 慢/màn 。/", "ko": "여기 인터넷이 느려.", "en": "The internet is slow here." }
      ] },
      { "sp": "朋友", "tok": "我/wǒ 给/gěi 你/nǐ 发/fā 消息/xiāoxi 了/le 。/", "ko": "메시지 보냈어.", "en": "I sent you a message." },
      { "choose": [
        { "tok": "收到/shōudào 了/le ， 谢谢/xièxie 。/", "ko": "받았어, 고마워.", "en": "Got it, thanks.", "ok": true },
        { "tok": "我/wǒ 喜欢/xǐhuan 看/kàn 视频/shìpín 。/", "ko": "나는 동영상 보는 걸 좋아해.", "en": "I like watching videos." }
      ] }
    ]
  }
};
