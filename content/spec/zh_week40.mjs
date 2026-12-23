// Chinese week 40: banks and money - changing money, cards and cash, the ATM and paying at a shop.
export default {
  "week": 40,
  "qBase": 5621,
  "weekTheme": { "ko": "은행과 환전", "en": "Banks and changing money" },
  "grammar": {
    "text": {
      "ko": "能 + 동사: ~할 수 있어요 (能…吗? = ~할 수 있어요?). A 还是 B?: A예요, 아니면 B예요?",
      "en": "能 + verb: can (能…吗? = can I…?). A 还是 B?: A or B?"
    },
    "examples": ["zh-s40d2-1", "zh-s40d4-1"]
  },
  "days": [
    {
      "title": { "ko": "은행에 가요", "en": "Going to the bank" },
      "words": [
        { "h": "银行", "syl": ["yín", "háng"], "ko": "은행", "en": "bank", "pos": "noun" },
        { "h": "换", "syl": ["huàn"], "ko": "바꾸다", "en": "change, exchange", "pos": "verb" },
        { "h": "美元", "syl": ["měi", "yuán"], "ko": "달러", "en": "US dollar", "pos": "noun" },
        { "h": "开门", "syl": ["kāi", "mén"], "ko": "문을 열다", "en": "open (for business)", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "银行/yínháng 在/zài 哪儿/nǎr ？/", "ko": "은행 어디 있어요?", "en": "Where is the bank?" },
        { "tok": "我/wǒ 想/xiǎng 换/huàn 钱/qián 。/", "ko": "환전하고 싶어요.", "en": "I would like to change money." },
        { "tok": "我/wǒ 有/yǒu 一百/yìbǎi 美元/měiyuán 。/", "ko": "100달러 있어요.", "en": "I have one hundred dollars." },
        { "tok": "银行/yínháng 几点/jǐdiǎn 开门/kāimén ？/", "ko": "은행은 몇 시에 열어요?", "en": "What time does the bank open?" }
      ]
    },
    {
      "title": { "ko": "환전 창구에서", "en": "At the exchange counter" },
      "words": [
        { "h": "能", "syl": ["néng"], "ko": "~할 수 있다", "en": "can", "pos": "verb" },
        { "h": "人民币", "syl": ["rén", "mín", "bì"], "ko": "인민폐 (중국 돈)", "en": "renminbi (Chinese yuan)", "pos": "noun" },
        { "h": "韩币", "syl": ["hán", "bì"], "ko": "원화 (한국 돈)", "en": "Korean won", "pos": "noun" },
        { "h": "签名", "syl": ["qiān", "míng"], "ko": "서명하다", "en": "sign", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 能/néng 换/huàn 人民币/rénmínbì 吗/ma ？/", "ko": "인민폐로 바꿀 수 있어요?", "en": "Can I change it into renminbi?" },
        { "tok": "一百/yìbǎi 美元/měiyuán 能/néng 换/huàn 多少/duōshao 人民币/rénmínbì ？/", "ko": "100달러면 인민폐로 얼마예요?", "en": "How much renminbi do I get for one hundred dollars?" },
        { "tok": "这儿/zhèr 能/néng 换/huàn 韩币/hánbì 吗/ma ？/", "ko": "여기서 원화도 바꿀 수 있어요?", "en": "Can I change Korean won here?" },
        { "tok": "请/qǐng 在/zài 这儿/zhèr 签名/qiānmíng 。/", "ko": "여기에 서명해 주세요.", "en": "Please sign here." }
      ]
    },
    {
      "title": { "ko": "카드와 현금", "en": "Card or cash" },
      "words": [
        { "h": "现金", "syl": ["xiàn", "jīn"], "ko": "현금", "en": "cash", "pos": "noun" },
        { "h": "刷卡", "syl": ["shuā", "kǎ"], "ko": "카드로 결제하다", "en": "pay by card", "pos": "verb" },
        { "h": "可以", "syl": ["kě", "yǐ"], "ko": "~해도 된다", "en": "may, can", "pos": "verb" },
        { "h": "密码", "syl": ["mì", "mǎ"], "ko": "비밀번호", "en": "password, PIN", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "可以/kěyǐ 刷卡/shuākǎ 吗/ma ？/", "ko": "카드로 결제해도 돼요?", "en": "Can I pay by card?" },
        { "tok": "我们/wǒmen 不/bù 能/néng 刷卡/shuākǎ 。/", "ko": "저희는 카드가 안 돼요.", "en": "We can't take cards." },
        { "tok": "我/wǒ 没有/méiyǒu 现金/xiànjīn 。/", "ko": "현금이 없어요.", "en": "I don't have cash." },
        { "tok": "我/wǒ 忘/wàng 了/le 密码/mìmǎ 。/", "ko": "비밀번호를 잊어버렸어요.", "en": "I forgot my PIN." }
      ]
    },
    {
      "title": { "ko": "ATM에서 돈 찾기", "en": "Using the ATM" },
      "words": [
        { "h": "取", "syl": ["qǔ"], "ko": "찾다, 꺼내다", "en": "withdraw, take out", "pos": "verb" },
        { "h": "存", "syl": ["cún"], "ko": "맡기다, 저금하다", "en": "deposit, save", "pos": "verb" },
        { "h": "取款机", "syl": ["qǔ", "kuǎn", "jī"], "ko": "ATM, 현금인출기", "en": "ATM", "pos": "noun" },
        { "h": "还是", "syl": ["hái", "shi"], "ko": "아니면 (선택 질문)", "en": "or (in questions)", "pos": "conj" }
      ],
      "sentences": [
        { "tok": "你/nǐ 要/yào 取/qǔ 钱/qián 还是/háishi 存/cún 钱/qián ？/", "ko": "돈을 찾을 거예요, 아니면 맡길 거예요?", "en": "Do you want to withdraw or deposit?" },
        { "tok": "我/wǒ 要/yào 取/qǔ 钱/qián 。/", "ko": "돈을 찾을 거예요.", "en": "I want to withdraw money." },
        { "tok": "取款机/qǔkuǎnjī 在/zài 银行/yínháng 旁边/pángbiān 。/", "ko": "ATM은 은행 옆에 있어요.", "en": "The ATM is next to the bank." },
        { "tok": "我/wǒ 想/xiǎng 存/cún 一点儿/yìdiǎnr 钱/qián 。/", "ko": "돈을 조금 맡기고 싶어요.", "en": "I would like to deposit a little money." }
      ]
    },
    {
      "title": { "ko": "계산하고 거스름돈 받기", "en": "Paying and getting change" },
      "words": [
        { "h": "一共", "syl": ["yí", "gòng"], "ko": "모두, 합계", "en": "in total", "pos": "adv" },
        { "h": "零钱", "syl": ["líng", "qián"], "ko": "잔돈", "en": "small change", "pos": "noun" },
        { "h": "找", "syl": ["zhǎo"], "ko": "거슬러 주다", "en": "give change", "pos": "verb" },
        { "h": "收据", "syl": ["shōu", "jù"], "ko": "영수증", "en": "receipt", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "一共/yígòng 五十/wǔshí 块/kuài 。/", "ko": "모두 50위안이에요.", "en": "That's fifty yuan in total." },
        { "tok": "我/wǒ 没有/méiyǒu 零钱/língqián 。/", "ko": "잔돈이 없어요.", "en": "I don't have small change." },
        { "tok": "找/zhǎo 你/nǐ 五十/wǔshí 块/kuài 。/", "ko": "50위안 거슬러 드릴게요.", "en": "Here is fifty yuan change." },
        { "tok": "请/qǐng 给/gěi 我/wǒ 收据/shōujù 。/", "ko": "영수증 주세요.", "en": "Please give me a receipt." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "40주차 정리 시험", "en": "Week 40 review test" },
    "theme": { "ko": "모의고사와 은행 대화", "en": "Mock test and a bank chat" }
  },
  "mission": {
    "title": { "ko": "은행에서 환전하기", "en": "Changing money at the bank" },
    "steps": [
      { "sp": "银行职员", "tok": "你/nǐ 好/hǎo ， 你/nǐ 要/yào 做/zuò 什么/shénme ？/", "ko": "안녕하세요, 무엇을 도와드릴까요?", "en": "Hello, what would you like to do?" },
      { "choose": [
        { "tok": "我/wǒ 想/xiǎng 换/huàn 钱/qián 。/", "ko": "환전하고 싶어요.", "en": "I would like to change money.", "ok": true },
        { "tok": "取款机/qǔkuǎnjī 在/zài 银行/yínháng 旁边/pángbiān 。/", "ko": "ATM은 은행 옆에 있어요.", "en": "The ATM is next to the bank." }
      ] },
      { "sp": "银行职员", "tok": "你/nǐ 要/yào 换/huàn 多少/duōshao ？/", "ko": "얼마 바꾸시겠어요?", "en": "How much would you like to change?" },
      { "choose": [
        { "tok": "一百/yìbǎi 美元/měiyuán 。/", "ko": "100달러요.", "en": "One hundred dollars.", "ok": true },
        { "tok": "我/wǒ 忘/wàng 了/le 密码/mìmǎ 。/", "ko": "비밀번호를 잊어버렸어요.", "en": "I forgot my PIN." }
      ] }
    ]
  }
};
