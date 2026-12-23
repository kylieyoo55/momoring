// Chinese week 67: around the neighbourhood - neighbours and noise, the barber, the market, lost and found, local places.
export default {
  "week": 67,
  "qBase": 9401,
  "weekTheme": { "ko": "우리 동네 생활", "en": "Neighbourhood life" },
  "grammar": {
    "text": {
      "ko": "동사 + 一下: 좀 ~해 주세요 (剪一下). 把 + 물건 + 동사 + 결과: ~을 …해요 (把钱包还给他). 동사 + 给 + 사람: ~에게 …해 줘요.",
      "en": "Verb + 一下: do a bit / please... (剪一下). 把 + thing + verb + result (把钱包还给他). Verb + 给 + person: ...to someone."
    },
    "examples": ["zh-s67d2-2", "zh-s67d4-4", "zh-s67d5-1"]
  },
  "days": [
    {
      "title": { "ko": "위층 이웃", "en": "The neighbours upstairs" },
      "words": [
        { "h": "楼上", "syl": ["lóu", "shàng"], "ko": "위층", "en": "upstairs", "pos": "noun" },
        { "h": "楼下", "syl": ["lóu", "xià"], "ko": "아래층", "en": "downstairs", "pos": "noun" },
        { "h": "吵", "syl": ["chǎo"], "ko": "시끄럽다", "en": "noisy", "pos": "adj" },
        { "h": "打招呼", "syl": ["dǎ", "zhāo", "hu"], "ko": "인사하다", "en": "say hello, greet", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "楼上/lóushàng 的/de 邻居/línjū 晚上/wǎnshang 很/hěn 吵/chǎo 。/", "ko": "위층 이웃이 밤에 시끄러워요.", "en": "The neighbours upstairs are noisy at night." },
        { "tok": "楼下/lóuxià 住/zhù 着/zhe 一/yí 个/ge 老/lǎo 奶奶/nǎinai 。/", "ko": "아래층에 할머니 한 분이 사세요.", "en": "An old lady lives downstairs." },
        { "tok": "太/tài 吵/chǎo 了/le ， 我/wǒ 睡/shuì 不/bu 着/zháo 。/", "ko": "너무 시끄러워서 잠이 안 와요.", "en": "It's too noisy — I can't sleep." },
        { "tok": "我/wǒ 每天/měitiān 跟/gēn 邻居/línjū 打招呼/dǎzhāohu 。/", "ko": "저는 매일 이웃과 인사해요.", "en": "I say hello to my neighbours every day." }
      ]
    },
    {
      "title": { "ko": "미용실에서", "en": "At the hair salon" },
      "words": [
        { "h": "理发店", "syl": ["lǐ", "fà", "diàn"], "ko": "미용실, 이발소", "en": "hair salon", "pos": "noun" },
        { "h": "剪", "syl": ["jiǎn"], "ko": "자르다", "en": "cut", "pos": "verb" },
        { "h": "洗头", "syl": ["xǐ", "tóu"], "ko": "머리를 감다", "en": "wash hair", "pos": "verb" },
        { "h": "镜子", "syl": ["jìng", "zi"], "ko": "거울", "en": "mirror", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 家/jiā 楼下/lóuxià 有/yǒu 一/yí 家/jiā 理发店/lǐfàdiàn 。/", "ko": "우리 집 아래층에 미용실이 하나 있어요.", "en": "There's a hair salon downstairs from me." },
        { "tok": "头发/tóufa 太/tài 长/cháng 了/le ， 帮/bāng 我/wǒ 剪/jiǎn 一下/yíxià 。/", "ko": "머리가 너무 길어요, 좀 잘라 주세요.", "en": "My hair's too long — please give it a cut." },
        { "tok": "先/xiān 洗头/xǐtóu ， 然后/ránhòu 剪/jiǎn 。/", "ko": "먼저 머리 감고, 그다음에 잘라요.", "en": "Wash first, then cut." },
        { "tok": "你/nǐ 看看/kànkan 镜子/jìngzi ， 满意/mǎnyì 吗/ma ？/", "ko": "거울 좀 보세요, 마음에 드세요?", "en": "Have a look in the mirror — happy with it?" }
      ]
    },
    {
      "title": { "ko": "시장 보기", "en": "At the market" },
      "words": [
        { "h": "菜市场", "syl": ["cài", "shì", "chǎng"], "ko": "재래시장", "en": "wet market", "pos": "noun" },
        { "h": "新鲜", "syl": ["xīn", "xiān"], "ko": "신선하다", "en": "fresh", "pos": "adj" },
        { "h": "斤", "syl": ["jīn"], "ko": "근(500g)", "en": "jin (500 g)", "pos": "measure" },
        { "h": "便利店", "syl": ["biàn", "lì", "diàn"], "ko": "편의점", "en": "convenience store", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "妈妈/māma 每天/měitiān 早上/zǎoshang 去/qù 菜市场/càishìchǎng 。/", "ko": "엄마는 매일 아침 시장에 가요.", "en": "Mum goes to the market every morning." },
        { "tok": "这儿/zhèr 的/de 蔬菜/shūcài 很/hěn 新鲜/xīnxiān 。/", "ko": "여기 채소는 신선해요.", "en": "The vegetables here are fresh." },
        { "tok": "鸡蛋/jīdàn 多少/duōshao 钱/qián 一/yì 斤/jīn ？/", "ko": "달걀 한 근에 얼마예요?", "en": "How much is a jin of eggs?" },
        { "tok": "便利店/biànlìdiàn 二十四/èrshísì 小时/xiǎoshí 都/dōu 开/kāi 。/", "ko": "편의점은 24시간 열어요.", "en": "The convenience store is open 24 hours." }
      ]
    },
    {
      "title": { "ko": "지갑을 주웠어요", "en": "I found a wallet" },
      "words": [
        { "h": "丢", "syl": ["diū"], "ko": "잃어버리다", "en": "lose", "pos": "verb" },
        { "h": "捡", "syl": ["jiǎn"], "ko": "줍다", "en": "pick up, find", "pos": "verb" },
        { "h": "钱包", "syl": ["qián", "bāo"], "ko": "지갑", "en": "wallet", "pos": "noun" },
        { "h": "还", "syl": ["huán"], "ko": "돌려주다", "en": "give back, return", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 的/de 手机/shǒujī 丢/diū 了/le ， 怎么/zěnme 办/bàn ？/", "ko": "휴대폰을 잃어버렸어요, 어떡하죠?", "en": "I've lost my phone — what do I do?" },
        { "tok": "我/wǒ 在/zài 路上/lùshang 捡/jiǎn 到/dào 一/yí 个/ge 钱包/qiánbāo 。/", "ko": "길에서 지갑을 하나 주웠어요.", "en": "I found a wallet on the street." },
        { "tok": "钱包/qiánbāo 里/li 有/yǒu 很/hěn 多/duō 钱/qián 。/", "ko": "지갑 안에 돈이 많이 있어요.", "en": "There's lots of money in the wallet." },
        { "tok": "我/wǒ 把/bǎ 钱包/qiánbāo 还/huán 给/gěi 他/tā 了/le 。/", "ko": "지갑을 그에게 돌려줬어요.", "en": "I gave the wallet back to him." }
      ]
    },
    {
      "title": { "ko": "동네 곳곳", "en": "Around the area" },
      "words": [
        { "h": "邮局", "syl": ["yóu", "jú"], "ko": "우체국", "en": "post office", "pos": "noun" },
        { "h": "健身房", "syl": ["jiàn", "shēn", "fáng"], "ko": "헬스장", "en": "gym", "pos": "noun" },
        { "h": "广场", "syl": ["guǎng", "chǎng"], "ko": "광장", "en": "square, plaza", "pos": "noun" },
        { "h": "洗衣店", "syl": ["xǐ", "yī", "diàn"], "ko": "세탁소", "en": "laundry", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 去/qù 邮局/yóujú 寄/jì 给/gěi 妈妈/māma 一/yí 个/ge 包裹/bāoguǒ 。/", "ko": "우체국에 가서 엄마에게 소포를 보내요.", "en": "I'm going to the post office to send Mum a parcel." },
        { "tok": "下班/xiàbān 以后/yǐhòu 我/wǒ 去/qù 健身房/jiànshēnfáng 。/", "ko": "퇴근하고 헬스장에 가요.", "en": "I go to the gym after work." },
        { "tok": "晚上/wǎnshang 广场/guǎngchǎng 上/shang 有/yǒu 很/hěn 多/duō 人/rén 跳舞/tiàowǔ 。/", "ko": "저녁에 광장에서 많은 사람이 춤을 춰요.", "en": "In the evening lots of people dance in the square." },
        { "tok": "这/zhè 件/jiàn 衣服/yīfu 要/yào 送/sòng 到/dào 洗衣店/xǐyīdiàn 。/", "ko": "이 옷은 세탁소에 맡겨야 해요.", "en": "This needs to go to the laundry." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "67주차 정리 시험", "en": "Week 67 review test" },
    "theme": { "ko": "모의고사와 동네 이야기", "en": "Mock test and a neighbourhood chat" }
  },
  "mission": {
    "title": { "ko": "미용실에서 머리 자르기", "en": "Getting a haircut" },
    "steps": [
      { "sp": "师傅", "tok": "你/nǐ 好/hǎo ， 今天/jīntiān 想/xiǎng 怎么/zěnme 剪/jiǎn ？/", "ko": "안녕하세요, 오늘 어떻게 잘라 드릴까요?", "en": "Hi, how would you like it cut today?" },
      { "choose": [
        { "tok": "剪/jiǎn 短/duǎn 一点儿/yìdiǎnr ， 不/bú 要/yào 太/tài 短/duǎn 。/", "ko": "조금 짧게요, 너무 짧지 않게요.", "en": "A bit shorter, but not too short.", "ok": true },
        { "tok": "鸡蛋/jīdàn 多少/duōshao 钱/qián 一/yì 斤/jīn ？/", "ko": "달걀 한 근에 얼마예요?", "en": "How much is a jin of eggs?" }
      ] },
      { "sp": "师傅", "tok": "好/hǎo 了/le ， 你/nǐ 看看/kànkan 镜子/jìngzi 。/", "ko": "다 됐어요, 거울 보세요.", "en": "All done — have a look in the mirror." },
      { "choose": [
        { "tok": "很/hěn 好/hǎo ， 我/wǒ 很/hěn 满意/mǎnyì ， 谢谢/xièxie ！/", "ko": "좋아요, 아주 마음에 들어요, 감사해요!", "en": "Great, I love it — thanks!", "ok": true },
        { "tok": "我/wǒ 的/de 手机/shǒujī 丢/diū 了/le 。/", "ko": "휴대폰을 잃어버렸어요.", "en": "I've lost my phone." }
      ] }
    ]
  }
};
