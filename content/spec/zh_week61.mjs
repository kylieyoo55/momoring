// Chinese week 61: Chinese festivals - Spring Festival eve, New Year greetings, family, fireworks, Mid-Autumn.
export default {
  "week": 61,
  "qBase": 8561,
  "weekTheme": { "ko": "중국 명절", "en": "Chinese festivals" },
  "grammar": {
    "text": {
      "ko": "祝 + 사람 + 바람: ~하길 바라요(祝你新年快乐). 동사 + 着: ~해 있어요, ~한 채로(门上挂着灯笼). 每 + 시간 + 都: ~마다 늘.",
      "en": "祝 + person + wish: wishing someone... (祝你新年快乐). verb + 着: an ongoing state (门上挂着灯笼). 每 + time + 都: every... always."
    },
    "examples": ["zh-s61d2-4", "zh-s61d4-3"]
  },
  "days": [
    {
      "title": { "ko": "설날 전날 밤", "en": "New Year's Eve" },
      "words": [
        { "h": "春节", "syl": ["Chūn", "jié"], "ko": "설날(춘절)", "en": "Spring Festival", "pos": "noun" },
        { "h": "过年", "syl": ["guò", "nián"], "ko": "설을 쇠다", "en": "celebrate New Year", "pos": "verb" },
        { "h": "除夕", "syl": ["chú", "xī"], "ko": "섣달그믐", "en": "New Year's Eve", "pos": "noun" },
        { "h": "年夜饭", "syl": ["nián", "yè", "fàn"], "ko": "그믐날 저녁 식사", "en": "New Year's Eve dinner", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "春节/Chūnjié 是/shì 中国/Zhōngguó 最/zuì 重要/zhòngyào 的/de 节日/jiérì 。/", "ko": "춘절은 중국에서 가장 중요한 명절이에요.", "en": "Spring Festival is China's most important holiday." },
        { "tok": "你/nǐ 回/huí 家/jiā 过年/guònián 吗/ma ？/", "ko": "설 쇠러 집에 가요?", "en": "Are you going home for New Year?" },
        { "tok": "除夕/chúxī 晚上/wǎnshang 我们/wǒmen 一起/yìqǐ 包/bāo 饺子/jiǎozi 。/", "ko": "섣달그믐 밤에 같이 만두를 빚어요.", "en": "On New Year's Eve we make dumplings together." },
        { "tok": "每/měi 年/nián 我们/wǒmen 都/dōu 在/zài 奶奶/nǎinai 家/jiā 吃/chī 年夜饭/niányèfàn 。/", "ko": "매년 할머니 댁에서 그믐 저녁을 먹어요.", "en": "Every year we have New Year's Eve dinner at Grandma's." }
      ]
    },
    {
      "title": { "ko": "새해 인사", "en": "New Year greetings" },
      "words": [
        { "h": "拜年", "syl": ["bài", "nián"], "ko": "세배하다", "en": "pay a New Year visit", "pos": "verb" },
        { "h": "恭喜", "syl": ["gōng", "xǐ"], "ko": "축하하다", "en": "congratulations", "pos": "verb" },
        { "h": "红包", "syl": ["hóng", "bāo"], "ko": "세뱃돈 봉투", "en": "red envelope", "pos": "noun" },
        { "h": "祝福", "syl": ["zhù", "fú"], "ko": "축복, 덕담", "en": "blessing, good wishes", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "春节/Chūnjié 早上/zǎoshang 我们/wǒmen 去/qù 给/gěi 爷爷/yéye 拜年/bàinián 。/", "ko": "설날 아침에 할아버지께 세배하러 가요.", "en": "On New Year's morning we visit Grandpa to wish him well." },
        { "tok": "恭喜/gōngxǐ 恭喜/gōngxǐ ！/", "ko": "축하합니다!", "en": "Congratulations!" },
        { "tok": "奶奶/nǎinai 给/gěi 了/le 我/wǒ 一个/yíge 大/dà 红包/hóngbāo 。/", "ko": "할머니가 큰 세뱃돈 봉투를 주셨어요.", "en": "Grandma gave me a big red envelope." },
        { "tok": "祝/zhù 你/nǐ 新年/xīnnián 快乐/kuàilè ， 身体/shēntǐ 健康/jiànkāng ！/", "ko": "새해 복 많이 받고 건강하세요!", "en": "Happy New Year and good health!" }
      ]
    },
    {
      "title": { "ko": "온 가족이 모여요", "en": "The family gathers" },
      "words": [
        { "h": "亲戚", "syl": ["qīn", "qi"], "ko": "친척", "en": "relatives", "pos": "noun" },
        { "h": "长辈", "syl": ["zhǎng", "bèi"], "ko": "어른, 윗사람", "en": "elders", "pos": "noun" },
        { "h": "团圆", "syl": ["tuán", "yuán"], "ko": "한자리에 모이다", "en": "family reunion", "pos": "verb" },
        { "h": "传统", "syl": ["chuán", "tǒng"], "ko": "전통", "en": "tradition", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "过年/guònián 的/de 时候/shíhou 亲戚/qīnqi 都/dōu 来/lái 了/le 。/", "ko": "설에 친척들이 다 왔어요.", "en": "All the relatives came for New Year." },
        { "tok": "见到/jiàndào 长辈/zhǎngbèi 要/yào 有/yǒu 礼貌/lǐmào 。/", "ko": "어른을 만나면 예의를 지켜야 해요.", "en": "Be polite when you meet your elders." },
        { "tok": "春节/Chūnjié 是/shì 团圆/tuányuán 的/de 节日/jiérì 。/", "ko": "춘절은 가족이 모이는 명절이에요.", "en": "Spring Festival is a time for family reunions." },
        { "tok": "吃/chī 饺子/jiǎozi 是/shì 中国/Zhōngguó 的/de 传统/chuántǒng 。/", "ko": "만두를 먹는 건 중국 전통이에요.", "en": "Eating dumplings is a Chinese tradition." }
      ]
    },
    {
      "title": { "ko": "불꽃놀이", "en": "Fireworks" },
      "words": [
        { "h": "烟花", "syl": ["yān", "huā"], "ko": "불꽃놀이", "en": "fireworks", "pos": "noun" },
        { "h": "鞭炮", "syl": ["biān", "pào"], "ko": "폭죽", "en": "firecrackers", "pos": "noun" },
        { "h": "灯笼", "syl": ["dēng", "long"], "ko": "등롱", "en": "lantern", "pos": "noun" },
        { "h": "庆祝", "syl": ["qìng", "zhù"], "ko": "경축하다", "en": "celebrate", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "晚上/wǎnshang 我们/wǒmen 去/qù 看/kàn 烟花/yānhuā 。/", "ko": "저녁에 불꽃놀이 보러 가요.", "en": "Let's watch the fireworks tonight." },
        { "tok": "现在/xiànzài 很/hěn 多/duō 城市/chéngshì 不/bù 能/néng 放/fàng 鞭炮/biānpào 。/", "ko": "요즘은 많은 도시에서 폭죽을 못 터뜨려요.", "en": "Many cities now ban firecrackers." },
        { "tok": "门/mén 上/shang 挂/guà 着/zhe 红/hóng 灯笼/dēnglong 。/", "ko": "문에 빨간 등롱이 걸려 있어요.", "en": "Red lanterns hang on the door." },
        { "tok": "大家/dàjiā 一起/yìqǐ 庆祝/qìngzhù 新年/xīnnián 。/", "ko": "다 같이 새해를 축하해요.", "en": "Everyone celebrates the New Year together." }
      ]
    },
    {
      "title": { "ko": "추석과 단오", "en": "Mid-Autumn and Dragon Boat" },
      "words": [
        { "h": "中秋节", "syl": ["Zhōng", "qiū", "jié"], "ko": "중추절(추석)", "en": "Mid-Autumn Festival", "pos": "noun" },
        { "h": "月饼", "syl": ["yuè", "bing"], "ko": "월병", "en": "mooncake", "pos": "noun" },
        { "h": "月亮", "syl": ["yuè", "liang"], "ko": "달", "en": "moon", "pos": "noun" },
        { "h": "端午节", "syl": ["Duān", "wǔ", "jié"], "ko": "단오절", "en": "Dragon Boat Festival", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "中秋节/Zhōngqiūjié 我们/wǒmen 吃/chī 月饼/yuèbing 。/", "ko": "중추절에는 월병을 먹어요.", "en": "We eat mooncakes at Mid-Autumn." },
        { "tok": "今天/jīntiān 的/de 月亮/yuèliang 又/yòu 大/dà 又/yòu 圆/yuán 。/", "ko": "오늘 달이 크고 둥글어요.", "en": "Tonight's moon is big and round." },
        { "tok": "韩国/Hánguó 也/yě 过/guò 中秋节/Zhōngqiūjié 吗/ma ？/", "ko": "한국도 추석을 쇠나요?", "en": "Does Korea celebrate Mid-Autumn too?" },
        { "tok": "端午节/Duānwǔjié 有/yǒu 很/hěn 多/duō 传统/chuántǒng 活动/huódòng 。/", "ko": "단오절에는 전통 행사가 많아요.", "en": "The Dragon Boat Festival has many traditional events." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "61주차 정리 시험", "en": "Week 61 review test" },
    "theme": { "ko": "모의고사와 설날 대화", "en": "Mock test and a New Year chat" }
  },
  "mission": {
    "title": { "ko": "중국 친구 집에서 설 쇠기", "en": "New Year at a Chinese friend's home" },
    "steps": [
      { "sp": "阿姨", "tok": "欢迎/huānyíng ！ 今天/jīntiān 是/shì 除夕/chúxī ， 一起/yìqǐ 吃/chī 年夜饭/niányèfàn 。/", "ko": "어서 와요! 오늘은 섣달그믐이니 같이 저녁 먹어요.", "en": "Welcome! It's New Year's Eve — join us for dinner." },
      { "choose": [
        { "tok": "谢谢/xièxie 阿姨/āyí ！ 祝/zhù 你/nǐ 新年/xīnnián 快乐/kuàilè ！/", "ko": "감사해요! 새해 복 많이 받으세요!", "en": "Thank you! Happy New Year!", "ok": true },
        { "tok": "今天/jīntiān 的/de 月亮/yuèliang 又/yòu 大/dà 又/yòu 圆/yuán 。/", "ko": "오늘 달이 크고 둥글어요.", "en": "The moon is big and round tonight." }
      ] },
      { "sp": "阿姨", "tok": "你/nǐ 会/huì 包/bāo 饺子/jiǎozi 吗/ma ？/", "ko": "만두 빚을 줄 알아요?", "en": "Can you make dumplings?" },
      { "choose": [
        { "tok": "不/bú 太/tài 会/huì ， 你/nǐ 能/néng 教/jiāo 我/wǒ 吗/ma ？/", "ko": "잘 못해요, 가르쳐 주실래요?", "en": "Not really — could you teach me?", "ok": true },
        { "tok": "现在/xiànzài 很/hěn 多/duō 城市/chéngshì 不/bù 能/néng 放/fàng 鞭炮/biānpào 。/", "ko": "요즘 많은 도시에서 폭죽 금지예요.", "en": "Many cities ban firecrackers now." }
      ] }
    ]
  }
};
