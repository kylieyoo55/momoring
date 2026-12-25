// Chinese week 102: getting around - asking the way, following directions, buying train tickets, transfers and stations, taxis.
export default {
  "week": 102,
  "qBase": 14301,
  "weekTheme": { "ko": "길 찾기와 교통", "en": "Finding the way and getting around" },
  "grammar": {
    "text": {
      "ko": "从…到…: ~에서 ~까지 (从这儿到车站). 往 + 방향 + 走: ~쪽으로 가요 (往前走). 동사 + 完: 다 ~하다 (买完票). 一直 + 동사: 계속 ~하다.",
      "en": "从…到…: from… to… 往 + direction + 走: walk towards… 动词 + 完: finish doing… 一直 + verb: keep on…"
    },
    "examples": ["zh-s102d2-1", "zh-s102d2-3", "zh-s102d3-2"]
  },
  "days": [
    {
      "title": { "ko": "길 묻기", "en": "Asking the way" },
      "words": [
        { "h": "问路", "syl": ["wèn", "lù"], "ko": "길을 묻다", "en": "ask the way", "pos": "verb" },
        { "h": "指路", "syl": ["zhǐ", "lù"], "ko": "길을 가르쳐 주다", "en": "give directions", "pos": "verb" },
        { "h": "迷路", "syl": ["mí", "lù"], "ko": "길을 잃다", "en": "get lost", "pos": "verb" },
        { "h": "人行道", "syl": ["rén", "xíng", "dào"], "ko": "인도", "en": "pavement", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "不好意思/bùhǎoyìsi ， 我/wǒ 想/xiǎng 问路/wènlù 。/", "ko": "실례합니다, 길 좀 묻고 싶어요.", "en": "Excuse me, I'd like to ask the way." },
        { "tok": "我/wǒ 迷路/mílù 了/le ， 你/nǐ 能/néng 指路/zhǐlù 吗/ma ？/", "ko": "길을 잃었어요, 길 좀 알려 주실래요?", "en": "I'm lost — can you give me directions?" },
        { "tok": "走/zǒu 人行道/rénxíngdào ， 比较/bǐjiào 安全/ānquán 。/", "ko": "인도로 걸으면 비교적 안전해요.", "en": "Walking on the pavement is safer." },
        { "tok": "你/nǐ 从/cóng 这儿/zhèr 直走/zhízǒu 。/", "ko": "여기서 쭉 직진하세요.", "en": "Go straight on from here." }
      ]
    },
    {
      "title": { "ko": "방향 따라가기", "en": "Following directions" },
      "words": [
        { "h": "往", "syl": ["wǎng"], "ko": "~쪽으로", "en": "towards", "pos": "prep" },
        { "h": "一直", "syl": ["yì", "zhí"], "ko": "계속", "en": "straight on, always", "pos": "adv" },
        { "h": "天桥", "syl": ["tiān", "qiáo"], "ko": "육교", "en": "footbridge", "pos": "noun" },
        { "h": "地下通道", "syl": ["dì", "xià", "tōng", "dào"], "ko": "지하 통로", "en": "underpass", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "往/wǎng 前/qián 走/zǒu ， 然后/ránhòu 左转/zuǒzhuǎn 。/", "ko": "앞으로 가다가 왼쪽으로 도세요.", "en": "Go forward, then turn left." },
        { "tok": "从/cóng 这儿/zhèr 到/dào 车站/chēzhàn 大概/dàgài 十/shí 分钟/fēnzhōng 。/", "ko": "여기서 역까지 대략 10분이에요.", "en": "From here to the station is about ten minutes." },
        { "tok": "过/guò 天桥/tiānqiáo 以后/yǐhòu 就/jiù 看见/kànjiàn 了/le 。/", "ko": "육교를 건너면 바로 보여요.", "en": "You'll see it once you cross the footbridge." },
        { "tok": "一直/yìzhí 走/zǒu ， 到/dào 红绿灯/hónglǜdēng 右转/yòuzhuǎn 。/", "ko": "쭉 가다가 신호등에서 우회전하세요.", "en": "Keep going straight, then turn right at the traffic lights." }
      ]
    },
    {
      "title": { "ko": "기차표 사기", "en": "Buying a train ticket" },
      "words": [
        { "h": "售票处", "syl": ["shòu", "piào", "chù"], "ko": "매표소", "en": "ticket office", "pos": "noun" },
        { "h": "车票", "syl": ["chē", "piào"], "ko": "차표", "en": "ticket", "pos": "noun" },
        { "h": "高铁", "syl": ["gāo", "tiě"], "ko": "고속철도", "en": "high-speed rail", "pos": "noun" },
        { "h": "检票口", "syl": ["jiǎn", "piào", "kǒu"], "ko": "개찰구", "en": "ticket gate", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 想/xiǎng 去/qù 买/mǎi 一/yì 张/zhāng 去/qù 上海/Shànghǎi 的/de 车票/chēpiào 。/", "ko": "상하이 가는 기차표 한 장 사고 싶어요.", "en": "I'd like a ticket to Shanghai." },
        { "tok": "售票处/shòupiàochù 在/zài 一楼/yīlóu 。/", "ko": "매표소는 1층에 있어요.", "en": "The ticket office is on the ground floor." },
        { "tok": "坐/zuò 高铁/gāotiě 去/qù 北京/Běijīng 只/zhǐ 要/yào 四/sì 个/ge 小时/xiǎoshí 。/", "ko": "고속철로 베이징까지 4시간밖에 안 걸려요.", "en": "The high-speed train to Beijing takes only four hours." },
        { "tok": "请/qǐng 从/cóng 检票口/jiǎnpiàokǒu 进/jìn 站/zhàn 。/", "ko": "개찰구로 들어가 주세요.", "en": "Please go through the ticket gate to enter the platform." }
      ]
    },
    {
      "title": { "ko": "환승과 택시", "en": "Transfers and taxis" },
      "words": [
        { "h": "换乘", "syl": ["huàn", "chéng"], "ko": "환승하다", "en": "transfer (vehicle)", "pos": "verb" },
        { "h": "终点站", "syl": ["zhōng", "diǎn", "zhàn"], "ko": "종점", "en": "terminus", "pos": "noun" },
        { "h": "始发站", "syl": ["shǐ", "fā", "zhàn"], "ko": "기점, 출발역", "en": "starting station", "pos": "noun" },
        { "h": "包车", "syl": ["bāo", "chē"], "ko": "전세 차량", "en": "hire a car", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "在/zài 中山/Zhōngshān 站/zhàn 换乘/huànchéng 二/èr 号线/hàoxiàn 。/", "ko": "중산역에서 2호선으로 갈아타세요.", "en": "Change to Line 2 at Zhongshan station." },
        { "tok": "这/zhè 班/bān 车/chē 的/de 终点站/zhōngdiǎnzhàn 是/shì 机场/jīchǎng 。/", "ko": "이 차의 종점은 공항이에요.", "en": "This bus's terminus is the airport." },
        { "tok": "我/wǒ 们/men 从/cóng 始发站/shǐfāzhàn 上车/shàngchē 。/", "ko": "우리 기점에서 타요.", "en": "Let's board at the starting station." },
        { "tok": "去/qù 景点/jǐngdiǎn 可以/kěyǐ 包车/bāochē ， 很/hěn 方便/fāngbiàn 。/", "ko": "관광지에 갈 때는 전세 차를 쓰면 편해요.", "en": "You can hire a car to the sights — very convenient." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "102주차 정리 시험", "en": "Week 102 review test" },
    "theme": { "ko": "모의고사와 길 찾기 대화", "en": "Mock test and a directions chat" }
  },
  "mission": {
    "title": { "ko": "길을 물어 기차역 찾기", "en": "Finding the station by asking" },
    "steps": [
      { "sp": "路人", "tok": "你好/nǐhǎo ， 需要/xūyào 帮忙/bāngmáng 吗/ma ？/", "ko": "안녕하세요, 도와드릴까요?", "en": "Hello — do you need help?" },
      { "choose": [
        { "tok": "我/wǒ 迷路/mílù 了/le ， 请/qǐng 问/wèn 高铁站/gāotiězhàn 怎么/zěnme 走/zǒu ？/", "ko": "길을 잃었어요, 고속철 역은 어떻게 가요?", "en": "I'm lost — how do I get to the high-speed rail station?", "ok": true },
        { "tok": "我/wǒ 不/bù 喜欢/xǐhuan 吃/chī 辣/là 的/de 。/", "ko": "저는 매운 거 싫어해요.", "en": "I don't like spicy food.", "ok": false } ] },
      { "sp": "路人", "tok": "你/nǐ 从/cóng 这儿/zhèr 往/wǎng 前/qián 走/zǒu ， 过/guò 天桥/tiānqiáo 以后/yǐhòu 左转/zuǒzhuǎn 。/", "ko": "여기서 앞으로 가서 육교를 건너고 좌회전하세요.", "en": "Go forward from here, cross the footbridge, then turn left." },
      { "choose": [
        { "tok": "从/cóng 这儿/zhèr 到/dào 那里/nàlǐ 大概/dàgài 要/yào 多长时间/duōcháng_shíjiān ？/", "ko": "여기서 거기까지 대략 얼마나 걸려요?", "en": "About how long from here to there?", "ok": true },
        { "tok": "这/zhè 件/jiàn 衣服/yīfu 很/hěn 好看/hǎokàn 。/", "ko": "이 옷 예쁘네요.", "en": "This clothing looks nice.", "ok": false } ] }
    ]
  }
};
