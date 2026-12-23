// Chinese week 70: social media - accounts, Moments and likes, following, video calls, sharing and saving.
export default {
  "week": 70,
  "qBase": 9821,
  "weekTheme": { "ko": "SNS 생활", "en": "Life on social media" },
  "grammar": {
    "text": {
      "ko": "给 + 사람 + 동사: ~에게 …해 줘요 (给我点赞). 동사 + 过: ~해 본 적 있어요 (你注册过吗). 把 + 물건 + 删除/保存: ~을 지워요/저장해요.",
      "en": "给 + person + verb: do for someone (给我点赞). Verb + 过: have ever... (你注册过吗). 把 + thing + 删除/保存: delete/save it."
    },
    "examples": ["zh-s70d2-2", "zh-s70d1-2", "zh-s70d5-4"]
  },
  "days": [
    {
      "title": { "ko": "계정 만들기", "en": "Making an account" },
      "words": [
        { "h": "账号", "syl": ["zhàng", "hào"], "ko": "계정, 아이디", "en": "account", "pos": "noun" },
        { "h": "注册", "syl": ["zhù", "cè"], "ko": "가입하다", "en": "sign up, register", "pos": "verb" },
        { "h": "登录", "syl": ["dēng", "lù"], "ko": "로그인하다", "en": "log in", "pos": "verb" },
        { "h": "保存", "syl": ["bǎo", "cún"], "ko": "저장하다", "en": "save", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "你/nǐ 有/yǒu 微信/Wēixìn 账号/zhànghào 吗/ma ？/", "ko": "위챗 계정 있어요?", "en": "Do you have a WeChat account?" },
        { "tok": "这个/zhège 网站/wǎngzhàn 你/nǐ 注册/zhùcè 过/guo 吗/ma ？/", "ko": "이 사이트 가입해 본 적 있어요?", "en": "Have you ever signed up for this site?" },
        { "tok": "我/wǒ 忘/wàng 了/le 密码/mìmǎ ， 登录/dēnglù 不/bu 了/liǎo 。/", "ko": "비밀번호를 잊어서 로그인을 못 해요.", "en": "I forgot my password and can't log in." },
        { "tok": "别/bié 忘/wàng 了/le 保存/bǎocún 照片/zhàopiàn 。/", "ko": "사진 저장하는 거 잊지 마세요.", "en": "Don't forget to save the photos." }
      ]
    },
    {
      "title": { "ko": "친구들 소식", "en": "Friends' updates" },
      "words": [
        { "h": "朋友圈", "syl": ["péng", "you", "quān"], "ko": "모멘트(위챗 피드)", "en": "WeChat Moments", "pos": "noun" },
        { "h": "点赞", "syl": ["diǎn", "zàn"], "ko": "좋아요를 누르다", "en": "like (a post)", "pos": "verb" },
        { "h": "评论", "syl": ["píng", "lùn"], "ko": "댓글, 댓글을 달다", "en": "comment", "pos": "noun" },
        { "h": "回复", "syl": ["huí", "fù"], "ko": "답장하다", "en": "reply", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 在/zài 朋友圈/péngyouquān 发/fā 了/le 旅游/lǚyóu 的/de 照片/zhàopiàn 。/", "ko": "모멘트에 여행 사진을 올렸어요.", "en": "I posted travel photos on Moments." },
        { "tok": "快/kuài 给/gěi 我/wǒ 点赞/diǎnzàn ！/", "ko": "빨리 좋아요 눌러 줘!", "en": "Quick, give me a like!" },
        { "tok": "很/hěn 多/duō 朋友/péngyou 给/gěi 我/wǒ 写/xiě 了/le 评论/pínglùn 。/", "ko": "많은 친구가 댓글을 달아 줬어요.", "en": "Lots of friends left me comments." },
        { "tok": "对不起/duìbuqǐ ， 我/wǒ 现在/xiànzài 才/cái 回复/huífù 你/nǐ 。/", "ko": "미안해요, 이제야 답장해요.", "en": "Sorry, I'm only just replying now." }
      ]
    },
    {
      "title": { "ko": "팔로우하기", "en": "Following people" },
      "words": [
        { "h": "关注", "syl": ["guān", "zhù"], "ko": "팔로우하다, 관심을 갖다", "en": "follow", "pos": "verb" },
        { "h": "粉丝", "syl": ["fěn", "sī"], "ko": "팬, 팔로워", "en": "fans, followers", "pos": "noun" },
        { "h": "网红", "syl": ["wǎng", "hóng"], "ko": "인플루언서", "en": "influencer", "pos": "noun" },
        { "h": "自拍", "syl": ["zì", "pāi"], "ko": "셀카를 찍다", "en": "take a selfie", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "我/wǒ 关注/guānzhù 了/le 一/yí 个/ge 做/zuò 饭/fàn 的/de 账号/zhànghào 。/", "ko": "요리하는 계정을 팔로우했어요.", "en": "I followed a cooking account." },
        { "tok": "她/tā 的/de 粉丝/fěnsī 非常/fēicháng 多/duō 。/", "ko": "그녀는 팔로워가 아주 많아요.", "en": "She has loads of followers." },
        { "tok": "他/tā 想/xiǎng 当/dāng 网红/wǎnghóng 。/", "ko": "그는 인플루언서가 되고 싶어 해요.", "en": "He wants to be an influencer." },
        { "tok": "我们/wǒmen 一起/yìqǐ 自拍/zìpāi ， 好/hǎo 吗/ma ？/", "ko": "우리 같이 셀카 찍을래요?", "en": "Shall we take a selfie together?" }
      ]
    },
    {
      "title": { "ko": "영상통화", "en": "Video calls" },
      "words": [
        { "h": "视频通话", "syl": ["shì", "pín", "tōng", "huà"], "ko": "영상통화", "en": "video call", "pos": "noun" },
        { "h": "表情", "syl": ["biǎo", "qíng"], "ko": "이모티콘, 표정", "en": "emoji, expression", "pos": "noun" },
        { "h": "无线网", "syl": ["wú", "xiàn", "wǎng"], "ko": "와이파이", "en": "Wi-Fi", "pos": "noun" },
        { "h": "电池", "syl": ["diàn", "chí"], "ko": "배터리", "en": "battery", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "每/měi 个/ge 周末/zhōumò 我/wǒ 跟/gēn 妈妈/māma 视频通话/shìpíntōnghuà 。/", "ko": "매주 주말에 엄마랑 영상통화해요.", "en": "I video-call Mum every weekend." },
        { "tok": "他/tā 发/fā 了/le 一/yí 个/ge 很/hěn 可爱/kě'ài 的/de 表情/biǎoqíng 。/", "ko": "그가 아주 귀여운 이모티콘을 보냈어요.", "en": "He sent a really cute emoji." },
        { "tok": "这儿/zhèr 有/yǒu 无线网/wúxiànwǎng 吗/ma ？/", "ko": "여기 와이파이 있어요?", "en": "Is there Wi-Fi here?" },
        { "tok": "手机/shǒujī 电池/diànchí 不/bú 太/tài 好/hǎo 了/le 。/", "ko": "휴대폰 배터리가 별로 안 좋아졌어요.", "en": "My phone battery isn't great anymore." }
      ]
    },
    {
      "title": { "ko": "공유하고 저장하기", "en": "Sharing and saving" },
      "words": [
        { "h": "链接", "syl": ["liàn", "jiē"], "ko": "링크", "en": "link", "pos": "noun" },
        { "h": "收藏", "syl": ["shōu", "cáng"], "ko": "즐겨찾기하다, 모으다", "en": "save to favourites", "pos": "verb" },
        { "h": "删除", "syl": ["shān", "chú"], "ko": "삭제하다", "en": "delete", "pos": "verb" },
        { "h": "帖子", "syl": ["tiě", "zi"], "ko": "게시물", "en": "post", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "我/wǒ 把/bǎ 链接/liànjiē 发/fā 给/gěi 你/nǐ 。/", "ko": "링크 보내 줄게요.", "en": "I'll send you the link." },
        { "tok": "这个/zhège 视频/shìpín 很/hěn 有用/yǒuyòng ， 我/wǒ 收藏/shōucáng 了/le 。/", "ko": "이 영상 유용해서 저장해 뒀어요.", "en": "This video is useful — I saved it." },
        { "tok": "这/zhè 张/zhāng 照片/zhàopiàn 不/bù 好看/hǎokàn ， 我/wǒ 要/yào 删除/shānchú 。/", "ko": "이 사진 별로라서 지울래요.", "en": "This photo isn't nice — I'll delete it." },
        { "tok": "他/tā 把/bǎ 那/nà 个/ge 帖子/tiězi 删除/shānchú 了/le 。/", "ko": "그는 그 게시물을 삭제했어요.", "en": "He deleted that post." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "70주차 정리 시험", "en": "Week 70 review test" },
    "theme": { "ko": "모의고사와 SNS 대화", "en": "Mock test and a social-media chat" }
  },
  "mission": {
    "title": { "ko": "친구와 SNS 이야기하기", "en": "Chatting about social media" },
    "steps": [
      { "sp": "朋友", "tok": "你/nǐ 看/kàn 我/wǒ 的/de 朋友圈/péngyouquān 了/le 吗/ma ？/", "ko": "내 모멘트 봤어?", "en": "Did you see my Moments?" },
      { "choose": [
        { "tok": "看/kàn 了/le ， 照片/zhàopiàn 很/hěn 漂亮/piàoliang ， 我/wǒ 给/gěi 你/nǐ 点赞/diǎnzàn 了/le 。/", "ko": "봤어, 사진 예쁘더라, 좋아요 눌렀어.", "en": "Yes — lovely photos, I liked it.", "ok": true },
        { "tok": "这儿/zhèr 有/yǒu 无线网/wúxiànwǎng 吗/ma ？/", "ko": "여기 와이파이 있어?", "en": "Is there Wi-Fi here?" }
      ] },
      { "sp": "朋友", "tok": "谢谢/xièxie ！ 你/nǐ 也/yě 关注/guānzhù 一下/yíxià 我/wǒ 的/de 新/xīn 账号/zhànghào 。/", "ko": "고마워! 내 새 계정도 팔로우해 줘.", "en": "Thanks! Follow my new account too." },
      { "choose": [
        { "tok": "好/hǎo ， 你/nǐ 把/bǎ 链接/liànjiē 发/fā 给/gěi 我/wǒ 。/", "ko": "좋아, 링크 보내 줘.", "en": "Sure — send me the link.", "ok": true },
        { "tok": "手机/shǒujī 电池/diànchí 不/bú 太/tài 好/hǎo 了/le 。/", "ko": "휴대폰 배터리가 안 좋아졌어.", "en": "My battery isn't great anymore." }
      ] }
    ]
  }
};
