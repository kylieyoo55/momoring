// Chinese week 60: finding a flat - renting, viewing, furniture, the deposit, the neighbourhood.
export default {
  "week": 60,
  "qBase": 8421,
  "weekTheme": { "ko": "집 구하기", "en": "Finding a flat" },
  "grammar": {
    "text": {
      "ko": "离 + 장소 + 远/近: ~에서 멀어요/가까워요. 동사 + 得 + 起 / 不起: ~할 여유가 있어요/없어요(租得起). 又 A 又 B: A하면서 B해요.",
      "en": "离 + place + 远/近: far from / near. verb + 得起 / 不起: can / can't afford to (租得起). 又 A 又 B: both A and B."
    },
    "examples": ["zh-s60d5-2", "zh-s60d1-3"]
  },
  "days": [
    {
      "title": { "ko": "집을 구해요", "en": "Looking for a place" },
      "words": [
        { "h": "租", "syl": ["zū"], "ko": "빌리다, 임대하다", "en": "rent", "pos": "verb" },
        { "h": "房租", "syl": ["fáng", "zū"], "ko": "집세, 월세", "en": "rent (money)", "pos": "noun" },
        { "h": "房东", "syl": ["fáng", "dōng"], "ko": "집주인", "en": "landlord", "pos": "noun" },
        { "h": "合租", "syl": ["hé", "zū"], "ko": "함께 세 들다", "en": "share a flat", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 想/xiǎng 租/zū 一/yí 套/tào 房子/fángzi 。/", "ko": "집을 하나 빌리고 싶어요.", "en": "I want to rent a flat." },
        { "tok": "房租/fángzū 一/yí 个/ge 月/yuè 多少/duōshao 钱/qián ？/", "ko": "월세가 한 달에 얼마예요?", "en": "How much is the rent a month?" },
        { "tok": "太/tài 贵/guì 了/le ， 我/wǒ 租/zū 不/bu 起/qǐ 。/", "ko": "너무 비싸서 빌릴 여유가 없어요.", "en": "Too expensive, I can't afford it." },
        { "tok": "我/wǒ 跟/gēn 朋友/péngyou 合租/hézū 。/", "ko": "친구랑 같이 세 들어 살아요.", "en": "I share a flat with a friend." }
      ]
    },
    {
      "title": { "ko": "집 보러 가기", "en": "Viewing the flat" },
      "words": [
        { "h": "面积", "syl": ["miàn", "jī"], "ko": "면적", "en": "floor area", "pos": "noun" },
        { "h": "平方米", "syl": ["píng", "fāng", "mǐ"], "ko": "제곱미터", "en": "square metre", "pos": "measure" },
        { "h": "阳台", "syl": ["yáng", "tái"], "ko": "베란다", "en": "balcony", "pos": "noun" },
        { "h": "装修", "syl": ["zhuāng", "xiū"], "ko": "인테리어, 리모델링", "en": "decorate, renovation", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "房子/fángzi 的/de 面积/miànjī 是/shì 多少/duōshao ？/", "ko": "집 면적이 얼마예요?", "en": "How big is the flat?" },
        { "tok": "大概/dàgài 五十/wǔshí 平方米/píngfāngmǐ 。/", "ko": "대략 50제곱미터예요.", "en": "About fifty square metres." },
        { "tok": "阳台/yángtái 很/hěn 大/dà ， 可以/kěyǐ 在/zài 那儿/nàr 喝/hē 茶/chá 。/", "ko": "베란다가 커서 거기서 차를 마실 수 있어요.", "en": "The balcony's big enough to have tea out there." },
        { "tok": "这/zhè 套/tào 房子/fángzi 刚/gāng 装修/zhuāngxiū 好/hǎo 。/", "ko": "이 집은 막 인테리어를 끝냈어요.", "en": "This flat was just done up." }
      ]
    },
    {
      "title": { "ko": "가구", "en": "Furniture" },
      "words": [
        { "h": "家具", "syl": ["jiā", "jù"], "ko": "가구", "en": "furniture", "pos": "noun" },
        { "h": "沙发", "syl": ["shā", "fā"], "ko": "소파", "en": "sofa", "pos": "noun" },
        { "h": "衣柜", "syl": ["yī", "guì"], "ko": "옷장", "en": "wardrobe", "pos": "noun" },
        { "h": "书架", "syl": ["shū", "jià"], "ko": "책장", "en": "bookshelf", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "房子/fángzi 里/li 有/yǒu 家具/jiājù 吗/ma ？/", "ko": "집에 가구가 있어요?", "en": "Is the flat furnished?" },
        { "tok": "客厅/kètīng 里/li 有/yǒu 一个/yíge 大/dà 沙发/shāfā 。/", "ko": "거실에 큰 소파가 있어요.", "en": "There's a big sofa in the living room." },
        { "tok": "卧室/wòshì 的/de 衣柜/yīguì 有/yǒu 一点儿/yìdiǎnr 小/xiǎo 。/", "ko": "침실 옷장이 좀 작아요.", "en": "The bedroom wardrobe is a bit small." },
        { "tok": "我/wǒ 想/xiǎng 买/mǎi 一个/yíge 书架/shūjià 。/", "ko": "책장을 하나 사고 싶어요.", "en": "I want to buy a bookshelf." }
      ]
    },
    {
      "title": { "ko": "계약하기", "en": "Signing the lease" },
      "words": [
        { "h": "押金", "syl": ["yā", "jīn"], "ko": "보증금", "en": "deposit", "pos": "noun" },
        { "h": "交", "syl": ["jiāo"], "ko": "내다, 제출하다", "en": "pay, hand in", "pos": "verb" },
        { "h": "水电费", "syl": ["shuǐ", "diàn", "fèi"], "ko": "수도·전기 요금", "en": "water and electricity bills", "pos": "noun" },
        { "h": "空", "syl": ["kōng"], "ko": "비다", "en": "empty", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "押金/yājīn 是/shì 一/yí 个/ge 月/yuè 的/de 房租/fángzū 。/", "ko": "보증금은 한 달 치 월세예요.", "en": "The deposit is one month's rent." },
        { "tok": "房租/fángzū 每/měi 个/ge 月/yuè 一/yī 号/hào 交/jiāo 。/", "ko": "월세는 매달 1일에 내요.", "en": "Rent is due on the 1st of each month." },
        { "tok": "房租/fángzū 里/li 有/yǒu 水电费/shuǐdiànfèi 吗/ma ？/", "ko": "수도·전기 요금이 월세에 포함돼요?", "en": "Are bills included in the rent?" },
        { "tok": "这个/zhège 房间/fángjiān 还/hái 是/shì 空/kōng 的/de 。/", "ko": "이 방은 아직 비어 있어요.", "en": "This room is still empty." }
      ]
    },
    {
      "title": { "ko": "동네 살펴보기", "en": "The neighbourhood" },
      "words": [
        { "h": "附近", "syl": ["fù", "jìn"], "ko": "근처", "en": "nearby", "pos": "noun" },
        { "h": "交通", "syl": ["jiāo", "tōng"], "ko": "교통", "en": "transport", "pos": "noun" },
        { "h": "超市", "syl": ["chāo", "shì"], "ko": "슈퍼마켓", "en": "supermarket", "pos": "noun" },
        { "h": "小区", "syl": ["xiǎo", "qū"], "ko": "아파트 단지", "en": "housing estate", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "附近/fùjìn 有/yǒu 超市/chāoshì 吗/ma ？/", "ko": "근처에 슈퍼마켓 있어요?", "en": "Is there a supermarket nearby?" },
        { "tok": "这儿/zhèr 离/lí 地铁站/dìtiězhàn 很/hěn 近/jìn ， 交通/jiāotōng 很/hěn 方便/fāngbiàn 。/", "ko": "여기는 지하철역이 가까워서 교통이 편해요.", "en": "It's close to the subway — very handy for transport." },
        { "tok": "这个/zhège 小区/xiǎoqū 又/yòu 安静/ānjìng 又/yòu 干净/gānjìng 。/", "ko": "이 단지는 조용하고 깨끗해요.", "en": "This estate is quiet and clean." },
        { "tok": "小区/xiǎoqū 里/li 有/yǒu 一个/yíge 小/xiǎo 公园/gōngyuán 。/", "ko": "단지 안에 작은 공원이 있어요.", "en": "There's a little park in the estate." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "60주차 정리 시험", "en": "Week 60 review test" },
    "theme": { "ko": "모의고사와 집주인 대화", "en": "Mock test and a landlord chat" }
  },
  "mission": {
    "title": { "ko": "집주인과 집 보기", "en": "Viewing a flat with the landlord" },
    "steps": [
      { "sp": "房东", "tok": "你好/nǐhǎo ， 这/zhè 就/jiù 是/shì 房子/fángzi ， 你/nǐ 看/kàn 看/kan 。/", "ko": "안녕하세요, 이 집이에요, 둘러보세요.", "en": "Hello, here's the flat — have a look." },
      { "choose": [
        { "tok": "房子/fángzi 很/hěn 好/hǎo 。 房租/fángzū 一/yí 个/ge 月/yuè 多少/duōshao 钱/qián ？/", "ko": "집 좋네요. 월세가 한 달에 얼마예요?", "en": "Nice place. How much is the rent?", "ok": true },
        { "tok": "我/wǒ 想/xiǎng 买/mǎi 一个/yíge 书架/shūjià 。/", "ko": "책장 하나 사고 싶어요.", "en": "I want a bookshelf." }
      ] },
      { "sp": "房东", "tok": "房租/fángzū 不/bú 贵/guì ， 押金/yājīn 是/shì 一/yí 个/ge 月/yuè 的/de 房租/fángzū 。/", "ko": "월세는 안 비싸요, 보증금은 한 달 치 월세예요.", "en": "The rent isn't high; the deposit is a month's rent." },
      { "choose": [
        { "tok": "房租/fángzū 里/li 有/yǒu 水电费/shuǐdiànfèi 吗/ma ？/", "ko": "수도·전기 요금이 월세에 포함돼요?", "en": "Are bills included?", "ok": true },
        { "tok": "阳台/yángtái 很/hěn 大/dà ， 可以/kěyǐ 在/zài 那儿/nàr 喝/hē 茶/chá 。/", "ko": "베란다 커서 거기서 차 마시면 좋겠어요.", "en": "Big balcony — nice for tea." }
      ] }
    ]
  }
};
