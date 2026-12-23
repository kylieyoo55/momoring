// Chinese week 95: at the post office - letters and postcards, sending abroad, filling in forms, fragile items, collecting parcels.
export default {
  "week": 95,
  "qBase": 13321,
  "weekTheme": { "ko": "우체국과 택배", "en": "Post office and parcels" },
  "grammar": {
    "text": {
      "ko": "把 + 물건 + 寄到 + 장소: ~을 ~로 부쳐요 (把包裹寄到韩国). 동사 + 好: 다 ~해 두다 (填好了 / 包好了). 大概 + 시간: 대략 ~걸려요 (大概要一个星期).",
      "en": "把 + item + 寄到 + place: send something to… Verb + 好: get something done (填好了). 大概 + time: about how long."
    },
    "examples": ["zh-s95d2-1", "zh-s95d3-4", "zh-s95d2-3"]
  },
  "days": [
    {
      "title": { "ko": "편지와 엽서", "en": "Letters and postcards" },
      "words": [
        { "h": "信", "syl": ["xìn"], "ko": "편지", "en": "letter", "pos": "noun" },
        { "h": "信封", "syl": ["xìn", "fēng"], "ko": "편지 봉투", "en": "envelope", "pos": "noun" },
        { "h": "邮票", "syl": ["yóu", "piào"], "ko": "우표", "en": "stamp", "pos": "noun" },
        { "h": "明信片", "syl": ["míng", "xìn", "piàn"], "ko": "엽서", "en": "postcard", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "现在/xiànzài 很/hěn 少/shǎo 有/yǒu 人/rén 写/xiě 信/xìn 了/le 。/", "ko": "요즘은 편지 쓰는 사람이 드물어요.", "en": "Few people write letters these days." },
        { "tok": "请/qǐng 给/gěi 我/wǒ 一/yí 个/ge 信封/xìnfēng 。/", "ko": "편지 봉투 하나 주세요.", "en": "An envelope, please." },
        { "tok": "寄/jì 到/dào 韩国/Hánguó 要/yào 贴/tiē 多少/duōshao 钱/qián 的/de 邮票/yóupiào ？/", "ko": "한국으로 보내려면 우표를 얼마짜리 붙여야 해요?", "en": "How much postage to Korea?" },
        { "tok": "我/wǒ 在/zài 旅行/lǚxíng 的/de 时候/shíhou 给/gěi 朋友/péngyou 寄/jì 明信片/míngxìnpiàn 。/", "ko": "여행할 때 친구들에게 엽서를 부쳐요.", "en": "I send friends postcards when I travel." }
      ]
    },
    {
      "title": { "ko": "해외로 부치기", "en": "Sending abroad" },
      "words": [
        { "h": "国际", "syl": ["guó", "jì"], "ko": "국제", "en": "international", "pos": "adj" },
        { "h": "航空", "syl": ["háng", "kōng"], "ko": "항공", "en": "air (mail)", "pos": "noun" },
        { "h": "海运", "syl": ["hǎi", "yùn"], "ko": "해운, 배편", "en": "sea freight", "pos": "noun" },
        { "h": "重量", "syl": ["zhòng", "liàng"], "ko": "무게", "en": "weight", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 想/xiǎng 把/bǎ 这个/zhège 包裹/bāoguǒ 寄/jì 到/dào 韩国/Hánguó 。/", "ko": "이 소포를 한국으로 부치고 싶어요.", "en": "I'd like to send this parcel to Korea." },
        { "tok": "国际/guójì 快递/kuàidì 比较/bǐjiào 贵/guì 。/", "ko": "국제 택배는 비교적 비싸요.", "en": "International courier is fairly expensive." },
        { "tok": "航空/hángkōng 大概/dàgài 要/yào 一/yí 个/ge 星期/xīngqī ， 海运/hǎiyùn 要/yào 一/yí 个/ge 多/duō 月/yuè 。/", "ko": "항공편은 대략 일주일, 배편은 한 달 넘게 걸려요.", "en": "Airmail takes about a week; sea freight over a month." },
        { "tok": "重量/zhòngliàng 越/yuè 大/dà ， 运费/yùnfèi 越/yuè 贵/guì 。/", "ko": "무게가 무거울수록 운송비가 비싸요.", "en": "The heavier it is, the higher the postage." }
      ]
    },
    {
      "title": { "ko": "송장 쓰기", "en": "Filling in the form" },
      "words": [
        { "h": "填", "syl": ["tián"], "ko": "기입하다, 채우다", "en": "fill in", "pos": "verb" },
        { "h": "单子", "syl": ["dān", "zi"], "ko": "서류, 표", "en": "form", "pos": "noun" },
        { "h": "收件人", "syl": ["shōu", "jiàn", "rén"], "ko": "받는 사람", "en": "recipient", "pos": "noun" },
        { "h": "寄件人", "syl": ["jì", "jiàn", "rén"], "ko": "보내는 사람", "en": "sender", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "请/qǐng 先/xiān 填/tián 一下/yíxià 这/zhè 张/zhāng 单子/dānzi 。/", "ko": "먼저 이 서류를 작성해 주세요.", "en": "Please fill in this form first." },
        { "tok": "这里/zhèlǐ 写/xiě 收件人/shōujiànrén 的/de 名字/míngzi 和/hé 地址/dìzhǐ 。/", "ko": "여기에 받는 사람 이름과 주소를 써요.", "en": "Write the recipient's name and address here." },
        { "tok": "寄件人/jìjiànrén 的/de 电话号码/diànhuàhàomǎ 也/yě 要/yào 写/xiě 。/", "ko": "보내는 사람 전화번호도 써야 해요.", "en": "The sender's phone number is needed too." },
        { "tok": "单子/dānzi 填/tián 好/hǎo 了/le ， 给/gěi 你/nǐ 。/", "ko": "서류 다 작성했어요, 여기요.", "en": "The form's done — here you are." }
      ]
    },
    {
      "title": { "ko": "깨지기 쉬운 물건", "en": "Fragile items" },
      "words": [
        { "h": "易碎", "syl": ["yì", "suì"], "ko": "깨지기 쉽다", "en": "fragile", "pos": "adj" },
        { "h": "胶带", "syl": ["jiāo", "dài"], "ko": "테이프", "en": "tape", "pos": "noun" },
        { "h": "保价", "syl": ["bǎo", "jià"], "ko": "보험을 들다(가액 보장)", "en": "insure (a parcel)", "pos": "verb" },
        { "h": "邮编", "syl": ["yóu", "biān"], "ko": "우편번호", "en": "postcode", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "里面/lǐmiàn 是/shì 杯子/bēizi ， 是/shì 易碎/yìsuì 物品/wùpǐn 。/", "ko": "안에 컵이 있어서 깨지기 쉬운 물건이에요.", "en": "There are cups inside — it's fragile." },
        { "tok": "请/qǐng 用/yòng 胶带/jiāodài 包/bāo 好/hǎo 。/", "ko": "테이프로 잘 포장해 주세요.", "en": "Please seal it well with tape." },
        { "tok": "东西/dōngxi 很/hěn 贵/guì ， 最好/zuìhǎo 保价/bǎojià 。/", "ko": "물건이 비싸니 보험을 드는 게 좋아요.", "en": "It's valuable — better to insure it." },
        { "tok": "你/nǐ 知道/zhīdào 这/zhè 个/ge 地址/dìzhǐ 的/de 邮编/yóubiān 吗/ma ？/", "ko": "이 주소 우편번호 알아요?", "en": "Do you know this address's postcode?" }
      ]
    },
    {
      "title": { "ko": "택배 찾기", "en": "Collecting a parcel" },
      "words": [
        { "h": "签收", "syl": ["qiān", "shōu"], "ko": "서명하고 받다", "en": "sign for", "pos": "verb" },
        { "h": "取件", "syl": ["qǔ", "jiàn"], "ko": "택배를 찾다", "en": "collect a parcel", "pos": "verb" },
        { "h": "快递员", "syl": ["kuài", "dì", "yuán"], "ko": "택배 기사", "en": "courier", "pos": "noun" },
        { "h": "驿站", "syl": ["yì", "zhàn"], "ko": "택배 보관소", "en": "parcel station", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "快递员/kuàidìyuán 说/shuō 要/yào 本人/běnrén 签收/qiānshōu 。/", "ko": "택배 기사님이 본인이 서명하고 받아야 한대요.", "en": "The courier says it must be signed for in person." },
        { "tok": "我/wǒ 不/bú 在/zài 家/jiā ， 包裹/bāoguǒ 放/fàng 在/zài 驿站/yìzhàn 了/le 。/", "ko": "집에 없어서 소포를 택배 보관소에 맡겼어요.", "en": "I was out, so the parcel went to the parcel station." },
        { "tok": "取件/qǔjiàn 的/de 时候/shíhou 要/yào 给/gěi 他们/tāmen 看/kàn 短信/duǎnxìn 。/", "ko": "택배 찾을 때 문자를 보여 줘야 해요.", "en": "Show them the text message when collecting." },
        { "tok": "我/wǒ 下班/xiàbān 以后/yǐhòu 去/qù 驿站/yìzhàn 取件/qǔjiàn 。/", "ko": "퇴근 후에 보관소에 택배 찾으러 가요.", "en": "I'll pick up the parcel after work." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "95주차 정리 시험", "en": "Week 95 review test" },
    "theme": { "ko": "모의고사와 우체국 대화", "en": "Mock test and a post-office chat" }
  },
  "mission": {
    "title": { "ko": "한국으로 소포 부치기", "en": "Posting a parcel to Korea" },
    "steps": [
      { "sp": "工作人员", "tok": "你好/nǐhǎo ， 寄/jì 到/dào 哪儿/nǎr ？/", "ko": "안녕하세요, 어디로 보내세요?", "en": "Hello — where's it going?" },
      { "choose": [
        { "tok": "寄/jì 到/dào 韩国/Hánguó ， 里面/lǐmiàn 有/yǒu 易碎/yìsuì 的/de 东西/dōngxi 。/", "ko": "한국으로요, 안에 깨지기 쉬운 물건이 있어요.", "en": "To Korea — there are fragile things inside.", "ok": true },
        { "tok": "一定/yídìng 不要/búyào 送/sòng 钟/zhōng 。/", "ko": "시계는 절대 선물하지 마세요.", "en": "Never give a clock." }
      ] },
      { "sp": "工作人员", "tok": "航空/hángkōng 还是/háishi 海运/hǎiyùn ？/", "ko": "항공편이요, 배편이요?", "en": "Air or sea?" },
      { "choose": [
        { "tok": "航空/hángkōng ， 大概/dàgài 要/yào 几/jǐ 天/tiān ？/", "ko": "항공편이요, 대략 며칠 걸려요?", "en": "Air — roughly how many days?", "ok": true },
        { "tok": "这/zhè 是/shì 我/wǒ 的/de 一点儿/yìdiǎnr 心意/xīnyì 。/", "ko": "이건 제 작은 성의예요.", "en": "It's a small token." }
      ] }
    ]
  }
};
