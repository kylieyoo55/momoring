// Chinese week 85: taking photos - asking for a photo, cameras, good shots, editing, keeping memories.
export default {
  "week": 85,
  "qBase": 11921,
  "weekTheme": { "ko": "사진 찍기", "en": "Taking photos" },
  "grammar": {
    "text": {
      "ko": "동사 + 得 + 평가: ~하게 했어요 (拍得真好). 再 + 동사 + 一张: 한 장 더 ~해요 (再拍一张). 把 + 사진 + 동사: 사진을 ~해요 (把这张删了).",
      "en": "Verb + 得 + comment (拍得真好). 再 + verb + 一张: one more (再拍一张). 把 + photo + verb (把这张删了)."
    },
    "examples": ["zh-s85d3-4", "zh-s85d1-4", "zh-s85d5-2"]
  },
  "days": [
    {
      "title": { "ko": "사진 좀 찍어 주세요", "en": "Could you take a photo?" },
      "words": [
        { "h": "照相", "syl": ["zhào", "xiàng"], "ko": "사진을 찍다", "en": "take a photo", "pos": "verb" },
        { "h": "合影", "syl": ["hé", "yǐng"], "ko": "함께 사진 찍다, 단체 사진", "en": "group photo", "pos": "verb" },
        { "h": "留念", "syl": ["liú", "niàn"], "ko": "기념으로 남기다", "en": "keep as a souvenir", "pos": "verb" },
        { "h": "笑一笑", "syl": ["xiào", "yi", "xiào"], "ko": "웃어 보세요", "en": "smile!", "pos": "phrase" }
      ],
      "sentences": [
        { "tok": "不好意思/bùhǎoyìsi ， 能/néng 帮/bāng 我们/wǒmen 照相/zhàoxiàng 吗/ma ？/", "ko": "실례지만 사진 좀 찍어 주실 수 있어요?", "en": "Excuse me, could you take our photo?" },
        { "tok": "我们/wǒmen 一起/yìqǐ 合影/héyǐng 留念/liúniàn 。/", "ko": "다 같이 기념사진 찍어요.", "en": "Let's take a group photo to remember this." },
        { "tok": "来/lái ， 大家/dàjiā 笑一笑/xiàoyixiào ！/", "ko": "자, 다들 웃어 보세요!", "en": "OK everyone, smile!" },
        { "tok": "我/wǒ 没/méi 笑/xiào ， 请/qǐng 再/zài 拍/pāi 一/yì 张/zhāng 。/", "ko": "저 안 웃었어요, 한 장 더 찍어 주세요.", "en": "I wasn't smiling — one more, please." }
      ]
    },
    {
      "title": { "ko": "카메라 이야기", "en": "All about cameras" },
      "words": [
        { "h": "镜头", "syl": ["jìng", "tóu"], "ko": "렌즈, (카메라) 화면", "en": "lens, shot", "pos": "noun" },
        { "h": "闪光灯", "syl": ["shǎn", "guāng", "dēng"], "ko": "플래시", "en": "flash", "pos": "noun" },
        { "h": "像素", "syl": ["xiàng", "sù"], "ko": "화소", "en": "pixels", "pos": "noun" },
        { "h": "录像", "syl": ["lù", "xiàng"], "ko": "동영상을 찍다", "en": "record video", "pos": "verb" }
      ],
      "sentences": [
        { "tok": "这个/zhège 相机/xiàngjī 的/de 镜头/jìngtóu 很/hěn 贵/guì 。/", "ko": "이 카메라 렌즈는 아주 비싸요.", "en": "This camera's lens is very expensive." },
        { "tok": "博物馆/bówùguǎn 里/lǐ 不/bù 能/néng 用/yòng 闪光灯/shǎnguāngdēng 。/", "ko": "박물관 안에서는 플래시를 쓰면 안 돼요.", "en": "No flash inside the museum." },
        { "tok": "新/xīn 手机/shǒujī 的/de 像素/xiàngsù 特别/tèbié 高/gāo 。/", "ko": "새 휴대폰은 화소가 아주 높아요.", "en": "The new phone has a very high pixel count." },
        { "tok": "演出/yǎnchū 的/de 时候/shíhou 可以/kěyǐ 录像/lùxiàng 吗/ma ？/", "ko": "공연 중에 동영상 찍어도 돼요?", "en": "Can I film during the show?" }
      ]
    },
    {
      "title": { "ko": "잘 찍는 법", "en": "How to take a good shot" },
      "words": [
        { "h": "角度", "syl": ["jiǎo", "dù"], "ko": "각도", "en": "angle", "pos": "noun" },
        { "h": "光线", "syl": ["guāng", "xiàn"], "ko": "빛, 조명", "en": "light", "pos": "noun" },
        { "h": "背景", "syl": ["bèi", "jǐng"], "ko": "배경", "en": "background", "pos": "noun" },
        { "h": "姿势", "syl": ["zī", "shì"], "ko": "자세, 포즈", "en": "pose", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "换/huàn 一/yí 个/ge 角度/jiǎodù 拍/pāi 更/gèng 好看/hǎokàn 。/", "ko": "각도를 바꿔서 찍으면 더 예뻐요.", "en": "A different angle looks better." },
        { "tok": "早上/zǎoshang 的/de 光线/guāngxiàn 最/zuì 好/hǎo 。/", "ko": "아침 빛이 제일 좋아요.", "en": "Morning light is the best." },
        { "tok": "背景/bèijǐng 里/lǐ 人/rén 太/tài 多/duō 了/le 。/", "ko": "배경에 사람이 너무 많아요.", "en": "There are too many people in the background." },
        { "tok": "你/nǐ 的/de 姿势/zīshì 很/hěn 自然/zìrán ， 拍/pāi 得/de 真/zhēn 好/hǎo ！/", "ko": "포즈가 자연스러워서 정말 잘 나왔어요!", "en": "Your pose is natural — it came out great!" }
      ]
    },
    {
      "title": { "ko": "사진 보정하기", "en": "Editing photos" },
      "words": [
        { "h": "美颜", "syl": ["měi", "yán"], "ko": "뷰티 보정", "en": "beauty filter", "pos": "noun" },
        { "h": "修图", "syl": ["xiū", "tú"], "ko": "사진을 보정하다", "en": "edit photos", "pos": "verb" },
        { "h": "滤镜", "syl": ["lǜ", "jìng"], "ko": "필터", "en": "filter", "pos": "noun" },
        { "h": "模糊", "syl": ["mó", "hu"], "ko": "흐릿하다", "en": "blurry", "pos": "adj" }
      ],
      "sentences": [
        { "tok": "她/tā 拍照/pāizhào 一定/yídìng 要/yào 开/kāi 美颜/měiyán 。/", "ko": "그녀는 사진 찍을 때 꼭 뷰티 보정을 켜요.", "en": "She always turns on the beauty filter." },
        { "tok": "我/wǒ 修图/xiūtú 修/xiū 了/le 一/yí 个/ge 小时/xiǎoshí 。/", "ko": "사진 보정을 한 시간이나 했어요.", "en": "I spent an hour editing photos." },
        { "tok": "加/jiā 一/yí 个/ge 滤镜/lǜjìng ， 颜色/yánsè 更/gèng 好看/hǎokàn 。/", "ko": "필터를 하나 넣으면 색이 더 예뻐요.", "en": "Add a filter and the colours look nicer." },
        { "tok": "这/zhè 张/zhāng 照片/zhàopiàn 有点儿/yǒudiǎnr 模糊/móhu 。/", "ko": "이 사진은 좀 흐릿해요.", "en": "This photo is a bit blurry." }
      ]
    },
    {
      "title": { "ko": "추억 정리하기", "en": "Keeping memories" },
      "words": [
        { "h": "相册", "syl": ["xiàng", "cè"], "ko": "앨범", "en": "photo album", "pos": "noun" },
        { "h": "删", "syl": ["shān"], "ko": "지우다", "en": "delete", "pos": "verb" },
        { "h": "洗照片", "syl": ["xǐ", "zhào", "piàn"], "ko": "사진을 인화하다", "en": "print photos", "pos": "verb" },
        { "h": "纪念", "syl": ["jì", "niàn"], "ko": "기념(하다)", "en": "memento; commemorate", "pos": "noun" }
      ],
      "sentences": [
        { "tok": "手机/shǒujī 相册/xiàngcè 里/lǐ 有/yǒu 很/hěn 多/duō 照片/zhàopiàn 。/", "ko": "휴대폰 앨범에 사진이 아주 많아요.", "en": "My phone album has a huge number of photos." },
        { "tok": "这/zhè 张/zhāng 不/bù 好看/hǎokàn ， 我/wǒ 把/bǎ 这/zhè 张/zhāng 删/shān 了/le 。/", "ko": "이건 별로라서 지웠어요.", "en": "This one was bad, so I deleted it." },
        { "tok": "我/wǒ 想/xiǎng 把/bǎ 旅行/lǚxíng 的/de 照片/zhàopiàn 洗/xǐ 出来/chūlai 。/", "ko": "여행 사진을 인화하고 싶어요.", "en": "I want to print the travel photos." },
        { "tok": "这/zhè 张/zhāng 照片/zhàopiàn 是/shì 毕业/bìyè 的/de 纪念/jìniàn 。/", "ko": "이 사진은 졸업 기념이에요.", "en": "This photo is a graduation keepsake." }
      ]
    }
  ],
  "day7": {
    "title": { "ko": "85주차 정리 시험", "en": "Week 85 review test" },
    "theme": { "ko": "모의고사와 사진 대화", "en": "Mock test and a photo chat" }
  },
  "mission": {
    "title": { "ko": "관광지에서 사진 부탁하기", "en": "Asking for a photo at a sight" },
    "steps": [
      { "sp": "游客", "tok": "你好/nǐhǎo ， 要/yào 我/wǒ 帮/bāng 你们/nǐmen 照相/zhàoxiàng 吗/ma ？/", "ko": "안녕하세요, 사진 찍어 드릴까요?", "en": "Hi — shall I take a photo of you?" },
      { "choose": [
        { "tok": "太/tài 好/hǎo 了/le ， 谢谢/xièxie ！ 背景/bèijǐng 要/yào 有/yǒu 山/shān 。/", "ko": "좋아요, 감사합니다! 배경에 산이 나오게 해 주세요.", "en": "Great, thanks! Please get the mountain in.", "ok": true },
        { "tok": "这/zhè 张/zhāng 照片/zhàopiàn 有点儿/yǒudiǎnr 模糊/móhu 。/", "ko": "이 사진은 좀 흐릿해요.", "en": "This photo's a bit blurry." }
      ] },
      { "sp": "游客", "tok": "好/hǎo ， 一/yī 、 二/èr 、 三/sān ， 笑一笑/xiàoyixiào ！ 你们/nǐmen 看看/kànkan 。/", "ko": "자, 하나 둘 셋, 웃으세요! 확인해 보세요.", "en": "OK — one, two, three, smile! Have a look." },
      { "choose": [
        { "tok": "拍/pāi 得/de 真/zhēn 好/hǎo ！ 非常/fēicháng 感谢/gǎnxiè 。/", "ko": "정말 잘 찍으셨네요! 정말 감사해요.", "en": "Lovely shot! Thank you so much.", "ok": true },
        { "tok": "博物馆/bówùguǎn 里/lǐ 不/bù 能/néng 用/yòng 闪光灯/shǎnguāngdēng 。/", "ko": "박물관에선 플래시 쓰면 안 돼요.", "en": "No flash in the museum." }
      ] }
    ]
  }
};
