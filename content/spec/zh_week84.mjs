// Chinese week 84: lost and found - losing things, at the police station, cards and ID, filling in a report, kind strangers.
export default {
  "week": 84,
  "qBase": 11781,
  "weekTheme": { "ko": "분실물과 경찰서", "en": "Lost and found" },
  "grammar": {
    "text": {
      "ko": "把 + 물건 + 落在 + 장소: ~을 ~에 두고 왔어요 (我把包落在出租车上了). 被 + (사람) + 동사: ~당했어요 (我的钱包被偷了). 동사 + 到: 결과를 이뤘어요 (找到了 / 没找到).",
      "en": "把 + thing + 落在 + place: left something somewhere. 被 + verb: passive (我的钱包被偷了). Verb + 到: result achieved (找到了 / 没找到)."
    },
    "examples": ["zh-s84d1-1", "zh-s84d2-3", "zh-s84d1-2"]
  },
  "days": [
    {
      "title": { "ko": "물건을 두고 왔어요", "en": "I left it behind" },
      "words": [
        { "h": "落", "syl": ["là"], "ko": "두고 오다, 빠뜨리다", "en": "leave behind", "pos": "verb" },
        { "h": "找到", "syl": ["zhǎo", "dào"], "ko": "찾아내다", "en": "find", "pos": "verb" },
        { "h": "样子", "syl": ["yàng", "zi"], "ko": "모양, 생김새", "en": "look, appearance", "pos": "noun" },
        { "h": "还给", "syl": ["huán", "gěi"], "ko": "돌려주다", "en": "give back", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 把/bǎ 包/bāo 落/là 在/zài 出租车/chūzūchē 上/shang 了/le 。/", "ko": "가방을 택시에 두고 내렸어요.", "en": "I left my bag in the taxi." },
        { "tok": "我/wǒ 找/zhǎo 了/le 很/hěn 长/cháng 时间/shíjiān ， 还/hái 没/méi 找到/zhǎodào 。/", "ko": "한참 찾았는데 아직 못 찾았어요.", "en": "I've looked for ages and still haven't found it." },
        { "tok": "你/nǐ 的/de 包/bāo 是/shì 什么/shénme 样子/yàngzi 的/de ？/", "ko": "가방이 어떻게 생겼어요?", "en": "What does your bag look like?" },
        { "tok": "司机/sījī 把/bǎ 手机/shǒujī 还给/huángěi 我/wǒ 了/le 。/", "ko": "기사님이 휴대폰을 돌려주셨어요.", "en": "The driver gave my phone back." }
      ]
    },
    {
      "title": { "ko": "경찰서에서", "en": "At the police station" },
      "words": [
        { "h": "派出所", "syl": ["pài", "chū", "suǒ"], "ko": "파출소", "en": "police station", "pos": "noun" },
        { "h": "报警", "syl": ["bào", "jǐng"], "ko": "경찰에 신고하다", "en": "report to the police", "pos": "verb" },
        { "h": "小偷", "syl": ["xiǎo", "tōu"], "ko": "도둑", "en": "thief", "pos": "noun" },
        { "h": "偷", "syl": ["tōu"], "ko": "훔치다", "en": "steal", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "附近/fùjìn 有/yǒu 派出所/pàichūsuǒ 吗/ma ？/", "ko": "근처에 파출소 있어요?", "en": "Is there a police station nearby?" },
        { "tok": "你/nǐ 应该/yīnggāi 马上/mǎshàng 报警/bàojǐng 。/", "ko": "바로 경찰에 신고해야 해요.", "en": "You should call the police right away." },
        { "tok": "我/wǒ 的/de 钱包/qiánbāo 被/bèi 小偷/xiǎotōu 偷/tōu 了/le 。/", "ko": "지갑을 도둑맞았어요.", "en": "My wallet was stolen by a thief." },
        { "tok": "地铁/dìtiě 上/shang 人/rén 多/duō ， 小心/xiǎoxīn 小偷/xiǎotōu 。/", "ko": "지하철에 사람이 많으니 소매치기 조심하세요.", "en": "The subway's crowded — watch out for pickpockets." }
      ]
    },
    {
      "title": { "ko": "카드와 신분증", "en": "Cards and ID" },
      "words": [
        { "h": "身份证", "syl": ["shēn", "fèn", "zhèng"], "ko": "신분증", "en": "ID card", "pos": "noun" },
        { "h": "银行卡", "syl": ["yín", "háng", "kǎ"], "ko": "은행 카드", "en": "bank card", "pos": "noun" },
        { "h": "挂失", "syl": ["guà", "shī"], "ko": "분실 신고하다", "en": "report a loss", "pos": "verb" },
        { "h": "补办", "syl": ["bǔ", "bàn"], "ko": "재발급하다", "en": "get a replacement", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 的/de 身份证/shēnfènzhèng 和/hé 银行卡/yínhángkǎ 都/dōu 在/zài 钱包/qiánbāo 里/lǐ 。/", "ko": "신분증이랑 은행 카드가 다 지갑 안에 있어요.", "en": "My ID and bank card were both in the wallet." },
        { "tok": "先/xiān 给/gěi 银行/yínháng 打/dǎ 电话/diànhuà 挂失/guàshī 。/", "ko": "먼저 은행에 전화해서 분실 신고하세요.", "en": "First call the bank to report the loss." },
        { "tok": "银行卡/yínhángkǎ 挂失/guàshī 以后/yǐhòu 就/jiù 不/bù 能/néng 用/yòng 了/le 。/", "ko": "분실 신고하면 그 카드는 못 써요.", "en": "Once reported lost, the card can't be used." },
        { "tok": "补办/bǔbàn 身份证/shēnfènzhèng 要/yào 多/duō 长/cháng 时间/shíjiān ？/", "ko": "신분증 재발급은 얼마나 걸려요?", "en": "How long does a replacement ID take?" }
      ]
    },
    {
      "title": { "ko": "신고서 쓰기", "en": "Filling in a report" },
      "words": [
        { "h": "证件", "syl": ["zhèng", "jiàn"], "ko": "증명서, 신분증류", "en": "documents, ID", "pos": "noun" },
        { "h": "登记", "syl": ["dēng", "jì"], "ko": "등록하다, 기록하다", "en": "register, record", "pos": "verb" },
        { "h": "详细", "syl": ["xiáng", "xì"], "ko": "자세하다", "en": "detailed", "pos": "adj" },
        { "h": "电话号码", "syl": ["diàn", "huà", "hào", "mǎ"], "ko": "전화번호", "en": "phone number", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "请/qǐng 给/gěi 我/wǒ 看/kàn 一下/yíxià 你/nǐ 的/de 证件/zhèngjiàn 。/", "ko": "신분증 좀 보여 주세요.", "en": "Please show me your ID." },
        { "tok": "警察/jǐngchá 帮/bāng 我/wǒ 登记/dēngjì 了/le 。/", "ko": "경찰이 접수해 주었어요.", "en": "The police registered it for me." },
        { "tok": "请/qǐng 你/nǐ 详细/xiángxì 说/shuō 一下/yíxià 发生/fāshēng 了/le 什么/shénme 。/", "ko": "무슨 일이 있었는지 자세히 말씀해 주세요.", "en": "Please tell me in detail what happened." },
        { "tok": "留/liú 一下/yíxià 你/nǐ 的/de 电话号码/diànhuàhàomǎ ， 找到/zhǎodào 了/le 给/gěi 你/nǐ 打/dǎ 电话/diànhuà 。/", "ko": "전화번호 남겨 주세요, 찾으면 연락드릴게요.", "en": "Leave your number — we'll call if we find it." }
      ]
    },
    {
      "title": { "ko": "고마운 사람들", "en": "Kind strangers" },
      "words": [
        { "h": "失物招领", "syl": ["shī", "wù", "zhāo", "lǐng"], "ko": "분실물 센터", "en": "lost and found", "pos": "noun" },
        { "h": "好心", "syl": ["hǎo", "xīn"], "ko": "친절하다, 선의", "en": "kind-hearted", "pos": "adj" },
        { "h": "交给", "syl": ["jiāo", "gěi"], "ko": "건네주다, 맡기다", "en": "hand over to", "pos": "verb" },
        { "h": "失主", "syl": ["shī", "zhǔ"], "ko": "분실자(주인)", "en": "owner (of a lost item)", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "你/nǐ 可以/kěyǐ 去/qù 地铁站/dìtiězhàn 的/de 失物招领/shīwùzhāolǐng 问问/wènwen 。/", "ko": "지하철역 분실물 센터에 물어보세요.", "en": "Ask at the subway station's lost and found." },
        { "tok": "一/yí 个/ge 好心/hǎoxīn 人/rén 捡/jiǎn 到/dào 了/le 我/wǒ 的/de 钱包/qiánbāo 。/", "ko": "친절한 분이 제 지갑을 주웠어요.", "en": "A kind person picked up my wallet." },
        { "tok": "他/tā 把/bǎ 钱包/qiánbāo 交给/jiāogěi 了/le 警察/jǐngchá 。/", "ko": "그분이 지갑을 경찰에게 건넸어요.", "en": "He handed the wallet to the police." },
        { "tok": "警察/jǐngchá 很/hěn 快/kuài 就/jiù 找到/zhǎodào 了/le 失主/shīzhǔ 。/", "ko": "경찰이 금방 주인을 찾았어요.", "en": "The police soon found the owner." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "84주차 정리 시험", "en": "Week 84 review test" },
    "theme": { "ko": "모의고사와 분실 신고 대화", "en": "Mock test and a lost-property chat" }
  },
  "mission": {
    "title": { "ko": "파출소에서 지갑 신고하기", "en": "Reporting a lost wallet" },
    "steps": [
      { "sp": "警察", "tok": "你好/nǐhǎo ， 发生/fāshēng 了/le 什么/shénme 事/shì ？/", "ko": "안녕하세요, 무슨 일이 있었어요?", "en": "Hello — what happened?" },
      { "choose": [
        { "tok": "我/wǒ 的/de 钱包/qiánbāo 在/zài 地铁/dìtiě 上/shang 被/bèi 偷/tōu 了/le 。/", "ko": "지하철에서 지갑을 도둑맞았어요.", "en": "My wallet was stolen on the subway.", "ok": true },
        { "tok": "补办/bǔbàn 身份证/shēnfènzhèng 很/hěn 快/kuài 。/", "ko": "신분증 재발급은 빨라요.", "en": "Replacing an ID is quick." }
      ] },
      { "sp": "警察", "tok": "钱包/qiánbāo 是/shì 什么/shénme 样子/yàngzi 的/de ？/", "ko": "지갑이 어떻게 생겼어요?", "en": "What does the wallet look like?" },
      { "choose": [
        { "tok": "黑色/hēisè 的/de ， 里面/lǐmiàn 有/yǒu 身份证/shēnfènzhèng 和/hé 银行卡/yínhángkǎ 。/", "ko": "검은색이고, 안에 신분증이랑 은행 카드가 있어요.", "en": "Black — my ID and bank card are inside.", "ok": true },
        { "tok": "附近/fùjìn 有/yǒu 派出所/pàichūsuǒ 吗/ma ？/", "ko": "근처에 파출소 있어요?", "en": "Is there a police station nearby?" }
      ] }
    ]
  }
};
