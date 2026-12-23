// Chinese week 82: films and dramas - the cinema, genres, binge-watching, story and characters, giving reviews.
export default {
  "week": 82,
  "qBase": 11501,
  "weekTheme": { "ko": "영화와 드라마", "en": "Films and dramas" },
  "grammar": {
    "text": {
      "ko": "동사 + 完: 다 ~하다 (看完了 / 还没看完). 让 + 사람 + 감정: ~를 ~하게 만들다 (这个结局让我哭了). 看了 + 수량: 몇 편/몇 회 봤어요 (我看了十集).",
      "en": "Verb + 完: finish doing (看完了 / 还没看完). 让 + person + feeling: make someone feel (这个结局让我哭了). 看了 + amount: watched N episodes."
    },
    "examples": ["zh-s82d3-2", "zh-s82d5-1", "zh-s82d3-3"]
  },
  "days": [
    {
      "title": { "ko": "영화관 가기", "en": "Going to the cinema" },
      "words": [
        { "h": "电影院", "syl": ["diàn", "yǐng", "yuàn"], "ko": "영화관", "en": "cinema", "pos": "noun" },
        { "h": "上映", "syl": ["shàng", "yìng"], "ko": "상영하다, 개봉하다", "en": "be showing, open", "pos": "verb" },
        { "h": "明星", "syl": ["míng", "xīng"], "ko": "스타, 연예인", "en": "star, celebrity", "pos": "noun" },
        { "h": "演", "syl": ["yǎn"], "ko": "연기하다, 출연하다", "en": "act, play", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "周末/zhōumò 我们/wǒmen 去/qù 电影院/diànyǐngyuàn 看/kàn 电影/diànyǐng 。/", "ko": "주말에 우리 영화관에 영화 보러 가요.", "en": "Let's go to the cinema at the weekend." },
        { "tok": "这个/zhège 电影/diànyǐng 下/xià 个/ge 月/yuè 上映/shàngyìng 。/", "ko": "이 영화는 다음 달에 개봉해요.", "en": "This film opens next month." },
        { "tok": "她/tā 是/shì 中国/Zhōngguó 很/hěn 有名/yǒumíng 的/de 明星/míngxīng 。/", "ko": "그녀는 중국에서 아주 유명한 스타예요.", "en": "She's a very famous star in China." },
        { "tok": "这个/zhège 电影/diànyǐng 是/shì 谁/shéi 演/yǎn 的/de ？/", "ko": "이 영화는 누가 출연했어요?", "en": "Who's in this film?" }
      ]
    },
    {
      "title": { "ko": "어떤 장르 좋아해요?", "en": "Which genre do you like?" },
      "words": [
        { "h": "爱情片", "syl": ["ài", "qíng", "piàn"], "ko": "로맨스 영화", "en": "romance film", "pos": "noun" },
        { "h": "喜剧", "syl": ["xǐ", "jù"], "ko": "코미디", "en": "comedy", "pos": "noun" },
        { "h": "恐怖", "syl": ["kǒng", "bù"], "ko": "무섭다, 공포", "en": "scary, horror", "pos": "adj" },
        { "h": "动画片", "syl": ["dòng", "huà", "piàn"], "ko": "애니메이션", "en": "cartoon, animation", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 女朋友/nǚpéngyou 最/zuì 喜欢/xǐhuan 看/kàn 爱情片/àiqíngpiàn 。/", "ko": "제 여자친구는 로맨스 영화를 제일 좋아해요.", "en": "My girlfriend loves romance films most." },
        { "tok": "累/lèi 的/de 时候/shíhou 我/wǒ 喜欢/xǐhuan 看/kàn 喜剧/xǐjù 。/", "ko": "피곤할 때 저는 코미디를 즐겨 봐요.", "en": "When I'm tired I like watching comedies." },
        { "tok": "我/wǒ 害怕/hàipà 一/yí 个/ge 人/rén 看/kàn 恐怖/kǒngbù 电影/diànyǐng 。/", "ko": "저는 혼자 공포 영화 보는 게 무서워요.", "en": "I'm scared to watch horror films alone." },
        { "tok": "孩子/háizi 们/men 都/dōu 爱/ài 看/kàn 动画片/dònghuàpiàn 。/", "ko": "아이들은 모두 애니메이션을 좋아해요.", "en": "Kids all love cartoons." }
      ]
    },
    {
      "title": { "ko": "드라마 정주행", "en": "Binge-watching a drama" },
      "words": [
        { "h": "电视剧", "syl": ["diàn", "shì", "jù"], "ko": "드라마", "en": "TV drama", "pos": "noun" },
        { "h": "集", "syl": ["jí"], "ko": "회, 편 (드라마 회차)", "en": "episode (measure word)", "pos": "measure" },
        { "h": "追剧", "syl": ["zhuī", "jù"], "ko": "드라마를 몰아 보다", "en": "binge-watch dramas", "pos": "verb" },
        { "h": "结局", "syl": ["jié", "jú"], "ko": "결말", "en": "ending", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "最近/zuìjìn 有/yǒu 什么/shénme 好看/hǎokàn 的/de 电视剧/diànshìjù ？/", "ko": "요즘 재미있는 드라마 뭐 있어요?", "en": "Any good dramas lately?" },
        { "tok": "这个/zhège 电视剧/diànshìjù 我/wǒ 还/hái 没/méi 看完/kànwán 。/", "ko": "이 드라마 아직 다 못 봤어요.", "en": "I haven't finished this drama yet." },
        { "tok": "昨天/zuótiān 晚上/wǎnshang 我/wǒ 看/kàn 了/le 十/shí 集/jí 。/", "ko": "어젯밤에 열 편 봤어요.", "en": "I watched ten episodes last night." },
        { "tok": "别/bié 跟/gēn 我/wǒ 说/shuō 结局/jiéjú ！/", "ko": "결말 말하지 마!", "en": "Don't tell me the ending!" }
      ]
    },
    {
      "title": { "ko": "줄거리와 인물", "en": "Story and characters" },
      "words": [
        { "h": "剧情", "syl": ["jù", "qíng"], "ko": "줄거리", "en": "plot", "pos": "noun" },
        { "h": "主角", "syl": ["zhǔ", "jué"], "ko": "주인공", "en": "lead role", "pos": "noun" },
        { "h": "角色", "syl": ["jué", "sè"], "ko": "배역, 역할", "en": "role, character", "pos": "noun" },
        { "h": "字幕", "syl": ["zì", "mù"], "ko": "자막", "en": "subtitles", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "这个/zhège 电影/diànyǐng 的/de 剧情/jùqíng 很/hěn 简单/jiǎndān 。/", "ko": "이 영화는 줄거리가 간단해요.", "en": "This film's plot is simple." },
        { "tok": "男/nán 主角/zhǔjué 是/shì 一/yí 个/ge 医生/yīshēng 。/", "ko": "남자 주인공은 의사예요.", "en": "The male lead is a doctor." },
        { "tok": "你/nǐ 最/zuì 喜欢/xǐhuan 哪个/nǎge 角色/juésè ？/", "ko": "어느 캐릭터가 제일 좋아요?", "en": "Which character do you like most?" },
        { "tok": "我/wǒ 看/kàn 中文/Zhōngwén 电影/diànyǐng 要/yào 看/kàn 字幕/zìmù 。/", "ko": "저는 중국어 영화를 볼 때 자막을 봐야 해요.", "en": "I need subtitles for Chinese films." }
      ]
    },
    {
      "title": { "ko": "감상 말하기", "en": "Saying what you thought" },
      "words": [
        { "h": "感人", "syl": ["gǎn", "rén"], "ko": "감동적이다", "en": "moving", "pos": "adj" },
        { "h": "好笑", "syl": ["hǎo", "xiào"], "ko": "웃기다", "en": "funny", "pos": "adj" },
        { "h": "有趣", "syl": ["yǒu", "qù"], "ko": "재미있다, 흥미롭다", "en": "interesting, fun", "pos": "adj" },
        { "h": "难看", "syl": ["nán", "kàn"], "ko": "재미없다, 보기 싫다", "en": "bad (to watch), ugly", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "这个/zhège 结局/jiéjú 太/tài 感人/gǎnrén 了/le ， 让/ràng 我/wǒ 哭/kū 了/le 。/", "ko": "결말이 너무 감동적이어서 울었어요.", "en": "The ending was so moving it made me cry." },
        { "tok": "这个/zhège 喜剧/xǐjù 特别/tèbié 好笑/hǎoxiào 。/", "ko": "이 코미디는 정말 웃겨요.", "en": "This comedy is really funny." },
        { "tok": "故事/gùshi 很/hěn 有趣/yǒuqù ， 我/wǒ 推荐/tuījiàn 你/nǐ 看/kàn 。/", "ko": "이야기가 재미있어서 추천해요.", "en": "The story's fun — I recommend it." },
        { "tok": "那个/nàge 电影/diànyǐng 很/hěn 难看/nánkàn ， 别/bié 去/qù 看/kàn 了/le 。/", "ko": "그 영화 별로예요, 보러 가지 마세요.", "en": "That film's bad — don't bother." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "82주차 정리 시험", "en": "Week 82 review test" },
    "theme": { "ko": "모의고사와 영화 대화", "en": "Mock test and a film chat" }
  },
  "mission": {
    "title": { "ko": "친구와 볼 영화 정하기", "en": "Choosing a film with a friend" },
    "steps": [
      { "sp": "朋友", "tok": "今天/jīntiān 晚上/wǎnshang 去/qù 看/kàn 电影/diànyǐng ， 你/nǐ 想/xiǎng 看/kàn 什么/shénme ？/", "ko": "오늘 저녁에 영화 보러 가자, 뭐 보고 싶어?", "en": "Let's see a film tonight — what do you want to see?" },
      { "choose": [
        { "tok": "我/wǒ 想/xiǎng 看/kàn 喜剧/xǐjù ， 最近/zuìjìn 压力/yālì 太/tài 大/dà 了/le 。/", "ko": "코미디 보고 싶어, 요즘 스트레스가 너무 많아.", "en": "A comedy — I'm so stressed lately.", "ok": true },
        { "tok": "我/wǒ 看/kàn 中文/Zhōngwén 电影/diànyǐng 要/yào 看/kàn 字幕/zìmù 。/", "ko": "난 중국어 영화 볼 때 자막 봐야 해.", "en": "I need subtitles for Chinese films." }
      ] },
      { "sp": "朋友", "tok": "好/hǎo ， 这个/zhège 喜剧/xǐjù 是/shì 昨天/zuótiān 上映/shàngyìng 的/de 。/", "ko": "좋아, 이 코미디 어제 개봉했어.", "en": "OK — this comedy opened yesterday." },
      { "choose": [
        { "tok": "太/tài 好/hǎo 了/le ！ 我/wǒ 现在/xiànzài 就/jiù 买/mǎi 票/piào 。/", "ko": "잘됐다! 지금 바로 표 살게.", "en": "Great! I'll buy tickets now.", "ok": true },
        { "tok": "孩子/háizi 们/men 都/dōu 爱/ài 看/kàn 动画片/dònghuàpiàn 。/", "ko": "아이들은 다 애니메이션 좋아해.", "en": "Kids all love cartoons." }
      ] }
    ]
  }
};
