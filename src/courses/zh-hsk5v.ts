// HSK 5 exam prep, part V: lessons 221–230 (HSK 3.0 Level 5, words 3315–3374 in list order).
// Hanzi and pinyin come from the HSK 5 list; glosses, sentences and translations are course-written and need native review.
import type { Build, Fill, G, Phrase, Speak, Word } from '../content';
import type { Lesson } from './zh-basics';

const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), adj: g('adjective', '형용사'), adv: g('adverb', '부사'),
  conj: g('conjunction', '접속사'), prep: g('preposition', '전치사'), mw: g('measure word', '양사'), pron: g('pronoun', '대명사'),
  interj: g('interjection', '감탄사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });

export const HSK5V: Lesson[] = [
  /* 221 */ { week: 221, title: g('Ice cream bar, inquire, seek, train, rapid, ah', '아이스크림, 문의하다, 찾다, 훈련하다, 신속한, 아'), chapterTitle: '雪糕',
    words: [W('雪糕', 'xuěgāo', 'ice cream bar', '아이스크림'), W('询问', 'xúnwèn', 'to inquire', '문의하다', pos.verb), W('寻找', 'xúnzhǎo', 'to seek', '찾다', pos.verb), W('训练', 'xùnliàn', 'to train', '훈련하다', pos.verb), W('迅速', 'xùnsù', 'rapid', '신속한', pos.adj), W('呀', 'yā', 'ah', '아(놀람)', pos.interj)],
    listen: [P('我想吃一根雪糕。', 'Wǒ xiǎng chī yì gēn xuěgāo.', 'I want to eat an ice cream bar.', '아이스크림 하나 먹고 싶어요.'), P('他迅速跑到了车站。', 'Tā xùnsù pǎo dào le chēzhàn.', 'He quickly ran to the station.', '그는 재빨리 역까지 뛰어갔어요.')],
    builds: [build('Please inquire at the front desk.', '안내 데스크에 문의해 주세요.', ['请', '到', '服务台', '询问', '。'], ['寻找', '训练'])],
    fill: fill(['我在', null, '钥匙。'], ['寻找'], ['询问', '训练']),
    bubble: P('呀，你来得真早！', 'Yā, nǐ lái de zhēn zǎo!', 'Oh, you came really early!', '아, 정말 일찍 왔네요!'),
    dialogue: [A('你在找什么？', 'Nǐ zài zhǎo shénme?', 'What are you looking for?', '뭘 찾고 있어요?'), B('我在寻找一根雪糕的包装纸，可是我想先询问一下店员。他们训练得很好，回答很迅速。', 'Wǒ zài xúnzhǎo yì gēn xuěgāo de bāozhuāng zhǐ, kěshì wǒ xiǎng xiān xúnwèn yíxià diànyuán. Tāmen xùnliàn de hěn hǎo, huídá hěn xùnsù.', 'I am looking for the wrapper of an ice cream bar, but I want to ask the clerk first. They are well trained, and they answer very quickly.', '아이스크림 포장지를 찾고 있는데, 먼저 점원에게 문의해 보려고요. 교육을 잘 받아서 대답도 아주 빨라요.')],
    q: g('What is B looking for?', 'B는 무엇을 찾고 있나요?'),
    speaks: [speak(['呀，这个雪糕真好吃！'], 'Yā, zhège xuěgāo zhēn hǎochī!', 'Oh, this ice cream is really delicious!', '아, 이 아이스크림 정말 맛있다!')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('雪糕', 'ice cream bar', '아이스크림'), N('询问', 'to inquire', '문의하다'), N('寻找', 'to seek', '찾다'), N('训练', 'to train', '훈련하다'), N('迅速', 'rapid', '신속한'), N('呀', 'ah', '아(놀람)')] }] },

  /* 222 */ { week: 222, title: g('Security deposit, red envelope money, duck, teeth, along, prolong', '보증금, 세뱃돈, 오리, 이, 따라서, 연장하다'), chapterTitle: '押金',
    words: [W('押金', 'yājīn', 'security deposit', '보증금'), W('压岁钱', 'yāsuìqián', 'New Year money for children', '세뱃돈'), W('鸭子', 'yāzi', 'duck', '오리'), W('牙齿', 'yáchǐ', 'teeth', '이'), W('沿', 'yán', 'along', '따라', pos.prep), W('延长', 'yáncháng', 'to prolong', '연장하다', pos.verb)],
    listen: [P('房租要交押金。', 'Fángzū yào jiāo yājīn.', 'You need to pay a deposit for the rent.', '월세에는 보증금을 내야 해요.'), P('我沿着河边散步。', 'Wǒ yánzhe hé biān sànbù.', 'I walk along the riverside.', '강가를 따라 산책해요.')],
    builds: [build('The duck is swimming in the lake.', '오리가 호수에서 헤엄치고 있어요.', ['鸭子', '在', '湖里', '游泳', '。'], ['牙齿', '延长'])],
    fill: fill(['春节时长辈会给孩子', null, '。'], ['压岁钱'], ['押金', '牙齿']),
    bubble: P('请延长使用时间。', 'Qǐng yáncháng shǐyòng shíjiān.', 'Please extend the usage time.', '사용 시간을 연장해 주세요.'),
    dialogue: [A('你的新房子怎么样？', 'Nǐ de xīn fángzi zěnmeyàng?', 'How is your new house?', '새 집은 어때요?'), B('很好。我交了押金，房东说可以延长租期。我沿路看到很多人在喂鸭子，孩子们的牙齿都很干净。', 'Hěn hǎo. Wǒ jiāo le yājīn, fángdōng shuō kěyǐ yáncháng zūqī. Wǒ yán lù kàndào hěn duō rén zài wèi yāzi, háizimen de yáchǐ dōu hěn gānjìng.', 'It is very good. I paid the deposit, and the landlord said I can extend the lease. Along the road I saw many people feeding ducks, and the children’s teeth were all very clean.', '좋아요. 보증금을 냈고 집주인이 계약 기간 연장도 가능하다고 했어요. 길을 따라가다 보니 오리에게 먹이를 주는 사람이 많았고, 아이들 이도 다 깨끗했어요.')],
    q: g('What did B pay?', 'B는 무엇을 냈나요?'),
    speaks: [speak(['我的鸭子沿着河边走了。'], 'Wǒ de yāzi yánzhe hé biān zǒu le.', 'My duck walked along the riverside.', '내 오리가 강가를 따라 걸어갔어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('押金', 'security deposit', '보증금'), N('压岁钱', 'New Year money for children', '세뱃돈'), N('鸭子', 'duck', '오리'), N('牙齿', 'teeth', '이'), N('沿', 'along', '따라'), N('延长', 'to prolong', '연장하다')] }] },

  /* 223 */ { week: 223, title: g('Serious, research and develop, develop (a product), eye, speech, tears', '엄숙한, 연구개발하다, 개발하다, 눈, 연설하다, 눈물'), chapterTitle: '严肃',
    words: [W('严肃', 'yánsù', 'serious', '엄숙한', pos.adj), W('研发', 'yánfā', 'to research and develop', '연구개발하다', pos.verb), W('研制', 'yánzhì', 'to develop a product', '개발하다', pos.verb), W('眼', 'yǎn', 'eye', '눈', pos.noun), W('演讲', 'yǎnjiǎng', 'to give a speech', '연설하다', pos.verb), W('眼泪', 'yǎnlèi', 'tears', '눈물')],
    listen: [P('老师的表情很严肃。', 'Lǎoshī de biǎoqíng hěn yánsù.', 'The teacher’s expression is very serious.', '선생님 표정이 아주 엄숙해요.'), P('他在大会上做演讲。', 'Tā zài dàhuì shàng zuò yǎnjiǎng.', 'He gave a speech at the conference.', '그는 총회에서 연설을 했어요.')],
    builds: [build('Our company is researching new technology.', '우리 회사는 새로운 기술을 연구개발하고 있어요.', ['我们', '公司', '正在', '研发', '新技术', '。'], ['研制', '眼泪'])],
    fill: fill(['她说着说着，', null, '就流了下来。'], ['眼泪'], ['眼', '演讲']),
    bubble: P('他的眼睛很亮。', 'Tā de yǎnjing hěn liàng.', 'His eyes are very bright.', '그의 눈이 아주 반짝여요.'),
    dialogue: [A('你们团队最近在做什么？', 'Nǐmen tuánduì zuìjìn zài zuò shénme?', 'What is your team working on lately?', '팀은 요즘 무엇을 하고 있어요?'), B('我们在研制一款新设备，研发工作很严肃。上周我做了演讲，有人感动得流了眼泪。', 'Wǒmen zài yánzhì yì kuǎn xīn shèbèi, yánfā gōngzuò hěn yánsù. Shàng zhōu wǒ zuò le yǎnjiǎng, yǒu rén gǎndòng de liú le yǎnlèi.', 'We are developing a new device, and the research work is very serious. Last week I gave a speech, and someone was so moved that they cried.', '새 장비를 개발하고 있어요. 연구개발 작업은 아주 엄숙하게 진행하고 있어요. 지난주에 제가 연설을 했는데, 감동해서 눈물을 흘린 사람도 있었어요.')],
    q: g('What did B do last week?', 'B는 지난주에 무엇을 했나요?'),
    speaks: [speak(['他的演讲让我的眼泪流了下来。'], 'Tā de yǎnjiǎng ràng wǒ de yǎnlèi liú le xiàlái.', 'His speech made my tears fall.', '그의 연설에 눈물이 흘러내렸어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('严肃', 'serious', '엄숙한'), N('研发', 'to research and develop', '연구개발하다'), N('研制', 'to develop a product', '개발하다'), N('眼', 'eye', '눈'), N('演讲', 'to give a speech', '연설하다'), N('眼泪', 'tears', '눈물')] }] },

  /* 224 */ { week: 224, title: g('Balcony, style, waist, shake, bite, otherwise', '베란다, 양식, 허리, 흔들다, 물다, 그렇지 않으면'), chapterTitle: '阳台',
    words: [W('阳台', 'yángtái', 'balcony', '베란다'), W('样式', 'yàngshì', 'style', '양식'), W('腰', 'yāo', 'waist', '허리'), W('摇', 'yáo', 'to shake', '흔들다', pos.verb), W('咬', 'yǎo', 'to bite', '물다', pos.verb), W('要不', 'yàobù', 'otherwise', '그렇지 않으면', pos.conj)],
    listen: [P('阳台上有很多花。', 'Yángtái shàng yǒu hěn duō huā.', 'There are many flowers on the balcony.', '베란다에 꽃이 많아요.'), P('他腰很痛。', 'Tā yāo hěn tòng.', 'His lower back hurts.', '그는 허리가 아파요.')],
    builds: [build('The style of this house is very unique.', '이 집의 양식은 아주 독특해요.', ['这栋', '房子', '的', '样式', '很', '独特', '。'], ['摇', '咬'])],
    fill: fill(['快走吧，', null, '就要迟到了。'], ['要不'], ['咬', '摇']),
    bubble: P('风一吹，树叶就摇起来。', 'Fēng yì chuī, shùyè jiù yáo qǐlái.', 'When the wind blows, the leaves start to sway.', '바람이 불면 나뭇잎이 흔들려요.'),
    dialogue: [A('你的阳台布置得真好看！', 'Nǐ de yángtái bùzhì de zhēn hǎokàn!', 'Your balcony looks really nice!', '베란다 꾸민 게 정말 예뻐요!'), B('谢谢。我挑了新样式的椅子，坐久了腰会痛，要不我就在阳台摇椅上躺着。小猫还会咬我的花。', 'Xièxie. Wǒ tiāo le xīn yàngshì de yǐzi, zuò jiǔ le yāo huì tòng, yàobù wǒ jiù zài yángtái yáoyǐ shàng tǎngzhe. Xiǎo māo hái huì yǎo wǒ de huā.', 'Thank you. I picked a chair in a new style, because sitting for a long time makes my back hurt. Otherwise, I lie in the rocking chair on the balcony. The kitten also likes to bite my flowers.', '고마워요. 새 모양 의자를 골랐어요. 오래 앉아 있으면 허리가 아파서요. 그렇지 않으면 베란다 흔들의자에 누워 있어요. 고양이가 제 꽃을 물기도 해요.')],
    q: g('What does the kitten do?', '고양이는 무엇을 하나요?'),
    speaks: [speak(['请把椅子摇一摇。'], 'Qǐng bǎ yǐzi yáo yi yáo.', 'Please rock the chair a bit.', '의자를 조금 흔들어 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('阳台', 'balcony', '베란다'), N('样式', 'style', '양식'), N('腰', 'waist', '허리'), N('摇', 'to shake', '흔들다'), N('咬', 'to bite', '물다'), N('要不', 'otherwise', '그렇지 않으면')] }] },

  /* 225 */ { week: 225, title: g('If it weren’t for, medicine, medication, night, night market, business', '~이 아니었다면, 약품, 약물, 야간, 야시장, 업무'), chapterTitle: '要不是',
    words: [W('要不是', 'yàobúshì', 'if it weren’t for', '~이 아니었다면', pos.conj), W('药品', 'yàopǐn', 'medicine', '약품'), W('药物', 'yàowù', 'medication', '약물'), W('夜间', 'yèjiān', 'nighttime', '야간'), W('夜市', 'yèshì', 'night market', '야시장'), W('业务', 'yèwù', 'business', '업무')],
    listen: [P('要不是你提醒我，我就忘了。', 'Yàobúshì nǐ tíxǐng wǒ, wǒ jiù wàng le.', 'If it weren’t for your reminder, I would have forgotten.', '당신이 알려 주지 않았다면 잊어버렸을 거예요.'), P('夜市的东西很便宜。', 'Yèshì de dōngxi hěn piányi.', 'Things at the night market are cheap.', '야시장 물건은 아주 싸요.')],
    builds: [build('This business is growing quickly.', '이 업무는 빠르게 성장하고 있어요.', ['这项', '业务', '发展', '得很快', '。'], ['药品', '夜间'])],
    fill: fill(['请按时服用这种', null, '。'], ['药物'], ['药品', '夜市']),
    bubble: P('夜间不要开车。', 'Yèjiān bú yào kāichē.', 'Do not drive at night.', '야간에는 운전하지 마세요.'),
    dialogue: [A('你昨晚怎么没来？', 'Nǐ zuówǎn zěnme méi lái?', 'Why didn’t you come last night?', '어젯밤에 왜 안 왔어요?'), B('要不是我忙业务，我早就去夜市了。我还得去药店买药品，夜间的路很难走。', 'Yàobúshì wǒ máng yèwù, wǒ zǎo jiù qù yèshì le. Wǒ hái děi qù yàodiàn mǎi yàopǐn, yèjiān de lù hěn nán zǒu.', 'If I had not been busy with work, I would have gone to the night market long ago. I also had to go to the pharmacy to buy medicine, and the roads at night are hard to walk on.', '업무 때문에 바빴던 게 아니었다면 진작 야시장에 갔을 거예요. 약국에 가서 약도 사야 했는데, 밤길은 걷기 힘들었어요.')],
    q: g('Why didn’t B go to the night market?', 'B는 왜 야시장에 가지 못했나요?'),
    speaks: [speak(['要不是下雨，我们就去夜市。'], 'Yàobúshì xià yǔ, wǒmen jiù qù yèshì.', 'If it weren’t raining, we would go to the night market.', '비만 오지 않았다면 우리는 야시장에 갔을 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('要不是', 'if it weren’t for', '~이 아니었다면'), N('药品', 'medicine', '약품'), N('药物', 'medication', '약물'), N('夜间', 'nighttime', '야간'), N('夜市', 'night market', '야시장'), N('业务', 'business', '업무')] }] },

  /* 226 */ { week: 226, title: g('Amateur, basis, rely on, medical, still, medical science', '아마추어의, 근거, 의지하다, 의료, 여전히, 의학'), chapterTitle: '业余',
    words: [W('业余', 'yèyú', 'amateur', '아마추어의', pos.adj), W('依据', 'yījù', 'basis', '근거'), W('依靠', 'yīkào', 'to rely on', '의지하다', pos.verb), W('医疗', 'yīliáo', 'medical care', '의료'), W('依然', 'yīrán', 'still', '여전히', pos.adv), W('医学', 'yīxué', 'medical science', '의학')],
    listen: [P('他是业余画家。', 'Tā shì yèyú huàjiā.', 'He is an amateur painter.', '그는 아마추어 화가예요.'), P('我们依据数据做决定。', 'Wǒmen yījù shùjù zuò juédìng.', 'We make decisions based on data.', '우리는 데이터에 근거해 결정해요.')],
    builds: [build('Our team still relies on the old system.', '우리 팀은 여전히 예전 시스템에 의존해요.', ['我们', '团队', '依然', '依靠', '旧', '系统', '。'], ['医疗', '业余'])],
    fill: fill(['他学的是', null, '，将来想当医生。'], ['医学'], ['医疗', '依据']),
    bubble: P('农村的医疗条件还需要改善。', 'Nóngcūn de yīliáo tiáojiàn hái xūyào gǎishàn.', 'Medical conditions in rural areas still need improving.', '농촌의 의료 여건은 아직 개선이 필요해요.'),
    dialogue: [A('你的业余爱好是什么？', 'Nǐ de yèyú àihào shì shénme?', 'What is your hobby?', '취미는 뭐예요?'), B('我业余学医学，依据书本和网络资料，还参加了一些医疗志愿活动。我依然觉得自己需要努力，也依靠老师指导。', 'Wǒ yèyú xué yīxué, yījù shūběn hé wǎngluò zīliào, hái cānjiā le yìxiē yīliáo zhìyuàn huódòng. Wǒ yīrán juéde zìjǐ xūyào nǔlì, yě yīkào lǎoshī zhǐdǎo.', 'I study medical science in my spare time, based on books and online materials, and I have also taken part in some medical volunteer activities. I still feel I need to work harder, and I rely on my teacher’s guidance.', '여가 시간에 의학을 공부하고 있어요. 책과 인터넷 자료를 근거로 하고, 의료 봉사 활동도 몇 번 했어요. 여전히 더 노력해야 한다고 느껴서 선생님의 지도에 의지하고 있어요.')],
    q: g('What does B rely on?', 'B는 무엇에 의지하나요?'),
    speaks: [speak(['我依然依靠老师的建议。'], 'Wǒ yīrán yīkào lǎoshī de jiànyì.', 'I still rely on my teacher’s advice.', '저는 여전히 선생님의 조언에 의지해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('业余', 'amateur', '아마추어의'), N('依据', 'basis', '근거'), N('依靠', 'to rely on', '의지하다'), N('医疗', 'medical care', '의료'), N('依然', 'still', '여전히'), N('医学', 'medical science', '의학')] }] },

  /* 227 */ { week: 227, title: g('Move, disposable, generation, once, move, regret', '옮기다, 일회용의, 세대, 일단 ~하면, 이동하다, 아쉬움'), chapterTitle: '移',
    words: [W('移', 'yí', 'to move', '옮기다', pos.verb), W('一次性', 'yícìxìng', 'disposable', '일회용의', pos.adj), W('一代', 'yídài', 'generation', '세대'), W('一旦', 'yídàn', 'once', '일단 ~하면', pos.adv), W('移动', 'yídòng', 'to move', '이동하다', pos.verb), W('遗憾', 'yíhàn', 'regret', '아쉬움', pos.noun)],
    listen: [P('请把桌子移到窗边。', 'Qǐng bǎ zhuōzi yí dào chuāng biān.', 'Please move the table to the window.', '탁자를 창가로 옮겨 주세요.'), P('这是一次性杯子。', 'Zhè shì yícìxìng bēizi.', 'These are disposable cups.', '이건 일회용 컵이에요.')],
    builds: [build('This is a regret for me.', '이것은 저에게 아쉬움이에요.', ['这', '对我', '来说', '是', '一种', '遗憾', '。'], ['移动', '一代'])],
    fill: fill(['我们', null, '决定，就不能轻易改变。'], ['一旦'], ['一代', '移动']),
    bubble: P('他的手机可以随时移动。', 'Tā de shǒujī kěyǐ suíshí yídòng.', 'His phone can be moved at any time.', '그의 휴대폰은 언제든지 옮길 수 있어요.'),
    dialogue: [A('你为什么要移到别的城市？', 'Nǐ wèishénme yào yí dào biéde chéngshì?', 'Why are you moving to another city?', '왜 다른 도시로 옮기려고 해요?'), B('一旦工作稳定了，我就移居。我家这一代都在这里，我觉得有点遗憾。我会用一次性物品整理行李。', 'Yídàn gōngzuò wěndìng le, wǒ jiù yíjū. Wǒ jiā zhè yí dài dōu zài zhèlǐ, wǒ juéde yǒudiǎn yíhàn. Wǒ huì yòng yícìxìng wùpǐn zhěnglǐ xínglǐ.', 'Once my job is stable, I will move. Our family’s generation has all been here, so I feel a bit of regret. I will use disposable items to pack my luggage.', '일이 안정되면 이사할 거예요. 우리 집안 세대는 모두 여기에 있어서 조금 아쉬워요. 일회용품으로 짐을 쌀 거예요.')],
    q: g('Why does B feel regret?', 'B는 왜 아쉬워하나요?'),
    speaks: [speak(['我们一旦决定，就要移动。'], 'Wǒmen yídàn juédìng, jiù yào yídòng.', 'Once we decide, we need to move.', '일단 결정하면 움직여야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('移', 'to move', '옮기다'), N('一次性', 'disposable', '일회용의'), N('一代', 'generation', '세대'), N('一旦', 'once', '일단 ~하면'), N('移动', 'to move', '이동하다'), N('遗憾', 'regret', '아쉬움')] }] },

  /* 228 */ { week: 228, title: g('Unexpected, along the way, have a safe journey, questions, unanimous, and', '뜻밖의, 여정 내내, 잘 다녀오세요, 의문, 일치하는, 그리고'), chapterTitle: '意外',
    words: [W('一路', 'yílù', 'the whole journey', '여정 내내', pos.noun), W('一路顺风', 'yílù-shùnfēng', 'have a safe journey', '잘 다녀오세요'), W('疑问', 'yíwèn', 'question', '의문'), W('一致', 'yízhì', 'unanimous', '일치하는', pos.adj), W('乙', 'yǐ', 'second in order', '을(乙)', pos.noun), W('以及', 'yǐjí', 'as well as', '그리고', pos.conj)],
    listen: [P('一路上很平安。', 'Yílù shàng hěn píng’ān.', 'The whole journey was very safe.', '여행 내내 무사했어요.'), P('我有一个疑问。', 'Wǒ yǒu yí ge yíwèn.', 'I have a question.', '저는 한 가지 의문이 있어요.')],
    builds: [build('Our opinions are unanimous.', '우리의 의견은 일치해요.', ['我们', '的', '意见', '很', '一致', '。'], ['疑问', '以及'])],
    fill: fill(['甲', null, '双方都同意这个条款。'], ['乙'], ['一致', '以及']),
    bubble: P('一路顺风，注意安全！', 'Yílù-shùnfēng, zhùyì ānquán!', 'Have a safe journey, take care!', '잘 다녀오세요, 조심하세요!'),
    dialogue: [A('你出发前还有什么疑问吗？', 'Nǐ chūfā qián hái yǒu shénme yíwèn?', 'Do you have any questions before you leave?', '출발 전에 또 궁금한 게 있어요?'), B('没有。我和朋友的意见很一致，大家的计划以及行程都确认好了。我们会一路顺风的。', 'Méiyǒu. Wǒ hé péngyou de yìjiàn hěn yízhì, dàjiā de jìhuà yǐjí xíngchéng dōu quèrèn hǎo le. Wǒmen huì yílù-shùnfēng de.', 'No. My friends and I are completely in agreement. Everyone’s plan as well as the itinerary have been confirmed. We will have a safe journey.', '없어요. 친구들과 의견이 완전히 일치해요. 모두의 계획과 일정도 확인했어요. 무사히 잘 다녀올 거예요.')],
    q: g('What have they confirmed?', '그들은 무엇을 확인했나요?'),
    speaks: [speak(['祝你一路顺风。'], 'Zhù nǐ yílù-shùnfēng.', 'Wishing you a safe journey.', '무사히 다녀오세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('一路', 'the whole journey', '여정 내내'), N('一路顺风', 'have a safe journey', '잘 다녀오세요'), N('疑问', 'question', '의문'), N('一致', 'unanimous', '일치하는'), N('乙', 'second in order', '을(乙)'), N('以及', 'as well as', '그리고')] }] },

  /* 229 */ { week: 229, title: g('Realize, unexpected, mean, obligation, meaning, cause', '의식하다, 뜻밖의, 의미하다, 의무, 의의, 원인'), chapterTitle: '意识',
    words: [W('意识', 'yìshí', 'to realize', '의식하다', pos.verb), W('意外', 'yìwài', 'unexpected', '뜻밖의', pos.adj), W('意味着', 'yìwèizhe', 'to mean', '의미하다', pos.verb), W('义务', 'yìwù', 'obligation', '의무'), W('意义', 'yìyì', 'meaning', '의의'), W('因而', 'yīn’ér', 'therefore', '따라서', pos.conj)],
    listen: [P('我意识到自己错了。', 'Wǒ yìshí dào zìjǐ cuò le.', 'I realized I was wrong.', '제가 잘못했다는 걸 깨달았어요.'), P('这是一个意外的结果。', 'Zhè shì yí ge yìwài de jiéguǒ.', 'This is an unexpected result.', '이건 뜻밖의 결과예요.')],
    builds: [build('This achievement means a lot to us.', '이 성과는 우리에게 큰 의미가 있어요.', ['这个', '成绩', '对', '我们', '很有', '意义', '。'], ['意外', '义务'])],
    fill: fill(['这次的结果很', null, '，大家都没想到。'], ['意外'], ['义务', '意义']),
    bubble: P('每个人都有义务遵守规则。', 'Měi ge rén dōu yǒu yìwù zūnshǒu guīzé.', 'Everyone has the obligation to follow the rules.', '모든 사람은 규칙을 지킬 의무가 있어요.'),
    dialogue: [A('你为什么突然决定支持他？', 'Nǐ wèishénme tūrán juédìng zhīchí tā?', 'Why did you suddenly decide to support him?', '왜 갑자기 그를 지지하기로 했어요?'), B('我意识到这件事的意义很大，意味着我们有义务帮助他。结果很意外，因而大家都很感动。', 'Wǒ yìshí dào zhè jiàn shì de yìyì hěn dà, yìwèizhe wǒmen yǒu yìwù bāngzhù tā. Jiéguǒ hěn yìwài, yīn’ér dàjiā dōu hěn gǎndòng.', 'I realized how much meaning this has, and it means we have an obligation to help him. The result was unexpected, so everyone was very moved.', '이 일의 의미가 크다는 걸 깨달았어요. 우리가 그를 도울 의무가 있다는 뜻이에요. 결과가 뜻밖이어서 모두 감동했어요.')],
    q: g('Why was everyone moved?', '모두가 왜 감동했나요?'),
    speaks: [speak(['我意识到这个意义很重要。'], 'Wǒ yìshí dào zhège yìyì hěn zhòngyào.', 'I realize this meaning is very important.', '이 의의가 아주 중요하다는 걸 깨달았어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('意识', 'to realize', '의식하다'), N('意外', 'unexpected', '뜻밖의'), N('意味着', 'to mean', '의미하다'), N('义务', 'obligation', '의무'), N('意义', 'meaning', '의의'), N('因而', 'therefore', '따라서')] }] },

  /* 230 */ { week: 230, title: g('Volume, factor, introduce from outside, as well as, since, billion', '음량, 요인, 도입하다, ~이래, 억'), chapterTitle: '音量',
    words: [W('音量', 'yīnliàng', 'volume', '음량'), W('因素', 'yīnsù', 'factor', '요인'), W('引进', 'yǐnjìn', 'to introduce', '도입하다', pos.verb), W('以来', 'yǐlái', 'since', '~이래', pos.noun), W('以', 'yǐ', 'by means of', '~로써', pos.prep), W('亿', 'yì', '100 million', '억', pos.mw)],
    listen: [P('请把音量调小一点。', 'Qǐng bǎ yīnliàng tiáo xiǎo yìdiǎn.', 'Please turn the volume down a little.', '음량을 조금 줄여 주세요.'), P('这家公司成立以来，发展很快。', 'Zhè jiā gōngsī chénglì yǐlái, fāzhǎn hěn kuài.', 'Since this company was founded, it has grown quickly.', '이 회사는 설립된 이후 빠르게 성장했어요.')],
    builds: [build('Health is an important factor.', '건강은 중요한 요인이에요.', ['健康', '是', '一个', '重要', '因素', '。'], ['亿', '引进'])],
    fill: fill(['一', null, '是一百万的一百倍。'], ['亿'], ['音量', '以来']),
    bubble: P('以我的经验来看，这样可行。', 'Yǐ wǒ de jīngyàn lái kàn, zhèyàng kěxíng.', 'Judging from my experience, this is feasible.', '제 경험으로 보면 이 방법은 가능해요.'),
    dialogue: [A('你们公司最近有什么变化？', 'Nǐmen gōngsī zuìjìn yǒu shénme biànhuà?', 'What changes has your company had lately?', '회사에 요즘 어떤 변화가 있어요?'), B('我们以前引进了一套新设备，以来销量已经超过一亿。影响销量的因素很多，音量也是一个。', 'Wǒmen yǐqián yǐnjìn le yí tào xīn shèbèi, yǐlái xiāoliàng yǐjīng chāoguò yí yì. Yǐngxiǎng xiāoliàng de yīnsù hěn duō, yīnliàng yě shì yí ge.', 'We introduced a new set of equipment before, and since then sales have passed one hundred million. There are many factors that affect sales, and volume is one of them.', '예전에 새 설비를 도입했는데, 그 이후 판매량이 1억을 넘었어요. 판매량에 영향을 주는 요인은 많은데, 음량도 그중 하나예요.')],
    q: g('When did the company introduce the new equipment?', '회사는 언제 새 설비를 도입했나요?'),
    speaks: [speak(['以前我们引进过这种技术。'], 'Yǐqián wǒmen yǐnjìn guo zhè zhǒng jìshù.', 'We introduced this kind of technology before.', '예전에 우리는 이런 기술을 도입한 적이 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('音量', 'volume', '음량'), N('因素', 'factor', '요인'), N('引进', 'to introduce', '도입하다'), N('以来', 'since', '~이래'), N('以', 'by means of', '~로써'), N('亿', '100 million', '억')] }] },
];
