// HSK 6 exam prep, part Y: lessons 241–250 (HSK 3.0 Level 6, words 5041–5100 in list order).
// Hanzi and pinyin come from the HSK 6 list; glosses, sentences and translations are course-written and need native review.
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
export const HSK6Y: Lesson[] = [
  /* 241 */ { week: 241, title: g('Necklace, Chinese chess, crosstalk, yearn for, eliminate, disinfect', '목걸이, 중국 장기, 만담, 동경하다, 없애다, 소독하다'), chapterTitle: '项链',
    words: [W('项链', 'xiàngliàn', 'necklace', '목걸이'), W('象棋', 'xiàngqí', 'Chinese chess', '중국 장기'), W('相声', 'xiàngsheng', 'comic dialogue; crosstalk', '만담'), W('向往', 'xiàngwǎng', 'to yearn for', '동경하다', pos.verb), W('消除', 'xiāochú', 'to eliminate; to remove', '없애다', pos.verb), W('消毒', 'xiāodú', 'to disinfect', '소독하다', pos.verb)],
    listen: [P('这条项链是妈妈送的。', 'Zhè tiáo xiàngliàn shì māma sòng de.', 'My mother gave me this necklace.', '이 목걸이는 엄마가 주셨어요.'), P('爷爷喜欢听相声。', 'Yéye xǐhuan tīng xiàngsheng.', 'Grandpa likes listening to crosstalk.', '할아버지는 만담 듣는 걸 좋아하세요.')],
    builds: [build('The doctor disinfected the wound.', '의사가 상처를 소독했어요.', ['医生', '给', '伤口', '消毒', '了', '。'], ['象棋', '向往'])],
    fill: fill(['多沟通可以', null, '误会。'], ['消除'], ['项链', '相声']),
    bubble: P('我很向往大海。', 'Wǒ hěn xiàngwǎng dàhǎi.', 'I really long for the sea.', '저는 바다를 정말 동경해요.'),
    dialogue: [A('周末你和爸爸做什么？', 'Zhōumò nǐ hé bàba zuò shénme?', 'What do you do with your dad on weekends?', '주말에 아빠랑 뭐 해요?'), B('我们一起下象棋，有时候听相声，很开心。', 'Wǒmen yìqǐ xià xiàngqí, yǒu shíhou tīng xiàngsheng, hěn kāixīn.', 'We play Chinese chess together and sometimes listen to crosstalk. It is a lot of fun.', '같이 장기를 두고, 가끔 만담도 들어요. 정말 즐거워요.')],
    q: g('What do B and their dad do?', 'B와 아빠는 무엇을 하나요?'),
    speaks: [speak(['你会下象棋吗？'], 'Nǐ huì xià xiàngqí ma?', 'Can you play Chinese chess?', '중국 장기 둘 줄 알아요?')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('项链', 'necklace', '목걸이'), N('象棋', 'Chinese chess', '중국 장기'), N('相声', 'comic dialogue; crosstalk', '만담'), N('向往', 'to yearn for', '동경하다'), N('消除', 'to eliminate; to remove', '없애다'), N('消毒', 'to disinfect', '소독하다')] }] },

  /* 242 */ { week: 242, title: g('Firefighting, consume, wipe out, wheat, stingy, thief', '소방, 소모하다, 소멸하다, 밀, 인색한, 도둑'), chapterTitle: '消防',
    words: [W('消防', 'xiāofáng', 'firefighting', '소방', pos.verb), W('消耗', 'xiāohào', 'to use up; to consume', '소모하다', pos.verb), W('消灭', 'xiāomiè', 'to wipe out', '소멸하다', pos.verb), W('小麦', 'xiǎomài', 'wheat', '밀'), W('小气', 'xiǎoqi', 'stingy', '인색한', pos.adj), W('小偷儿', 'xiǎotōur', 'thief', '도둑')],
    listen: [P('消防车来了。', 'Xiāofángchē lái le.', 'The fire engine is here.', '소방차가 왔어요.'), P('北方种了很多小麦。', 'Běifāng zhòng le hěn duō xiǎomài.', 'Lots of wheat is grown in the north.', '북쪽 지방에서는 밀을 많이 심어요.')],
    builds: [build('Running uses a lot of energy.', '달리기는 에너지를 많이 소모해요.', ['跑步', '消耗', '很多', '能量', '。'], ['小气', '消灭'])],
    fill: fill(['他很', null, '，从来不请客。'], ['小气'], ['小麦', '消防']),
    bubble: P('小偷儿被抓住了。', 'Xiǎotōur bèi zhuā zhù le.', 'The thief was caught.', '도둑이 잡혔어요.'),
    dialogue: [A('家里有虫子怎么办？', 'Jiā lǐ yǒu chóngzi zěnme bàn?', 'What should I do about bugs at home?', '집에 벌레가 있으면 어떡해요?'), B('可以请人来消灭它们。别太小气，花点钱很值得。', 'Kěyǐ qǐng rén lái xiāomiè tāmen. Bié tài xiǎoqi, huā diǎn qián hěn zhíde.', 'You can hire someone to get rid of them. Do not be stingy; spending a little is worth it.', '사람을 불러서 없애면 돼요. 너무 아끼지 마세요. 돈을 좀 쓸 만해요.')],
    q: g('What does B suggest?', 'B는 무엇을 제안하나요?'),
    speaks: [speak(['别那么小气。'], 'Bié nàme xiǎoqi.', 'Do not be so stingy.', '그렇게 인색하게 굴지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('消防', 'firefighting', '소방'), N('消耗', 'to use up; to consume', '소모하다'), N('消灭', 'to wipe out', '소멸하다'), N('小麦', 'wheat', '밀'), N('小气', 'stingy', '인색한'), N('小偷儿', 'thief', '도둑')] }] },

  /* 243 */ { week: 243, title: g('Smile, effect, rest, carry, association, coordinate', '웃는 얼굴, 효과, 쉬다, 휴대하다, 협회, 조화로운'), chapterTitle: '笑容',
    words: [W('笑容', 'xiàoróng', 'smile', '웃는 얼굴'), W('效应', 'xiàoyìng', 'effect (phenomenon)', '효과'), W('歇', 'xiē', 'to rest', '쉬다', pos.verb), W('携带', 'xiédài', 'to carry', '휴대하다', pos.verb), W('协会', 'xiéhuì', 'association', '협회'), W('协调', 'xiétiáo', 'harmonious; to coordinate', '조화로운, 조율하다', pos.adj)],
    listen: [P('她脸上带着笑容。', 'Tā liǎn shang dài zhe xiàoróng.', 'She has a smile on her face.', '그녀의 얼굴에 미소가 있어요.'), P('累了就歇一会儿吧。', 'Lèi le jiù xiē yíhuìr ba.', 'Rest a while if you are tired.', '피곤하면 좀 쉬어요.')],
    builds: [build('Please carry your passport.', '여권을 휴대하세요.', ['请', '携带', '护照', '。'], ['效应', '协会'])],
    fill: fill(['这两种颜色很', null, '。'], ['协调'], ['笑容', '歇']),
    bubble: P('他加入了摄影协会。', 'Tā jiārù le shèyǐng xiéhuì.', 'He joined the photography association.', '그는 사진 협회에 가입했어요.'),
    dialogue: [A('明星代言为什么有用？', 'Míngxīng dàiyán wèishénme yǒuyòng?', 'Why do celebrity endorsements work?', '스타 광고는 왜 효과가 있어요?'), B('这叫名人效应。大家看到明星的笑容，就想买同样的东西。', 'Zhè jiào míngrén xiàoyìng. Dàjiā kàndào míngxīng de xiàoróng, jiù xiǎng mǎi tóngyàng de dōngxi.', 'It is called the celebrity effect. When people see a star’s smile, they want to buy the same thing.', '그걸 유명인 효과라고 해요. 사람들이 스타의 미소를 보면 같은 걸 사고 싶어져요.')],
    q: g('What is this effect called?', '이 효과는 뭐라고 부르나요?'),
    speaks: [speak(['我们歇一下吧。'], 'Wǒmen xiē yíxià ba.', 'Let’s take a break.', '좀 쉬어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('笑容', 'smile', '웃는 얼굴'), N('效应', 'effect (phenomenon)', '효과'), N('歇', 'to rest', '쉬다'), N('携带', 'to carry', '휴대하다'), N('协会', 'association', '협회'), N('协调', 'harmonious; to coordinate', '조화로운, 조율하다')] }] },

  /* 244 */ { week: 244, title: g('Assist, beloved, deep inside, new model, soul, new media', '협조하다, 아끼는, 마음속, 신상품, 마음, 뉴미디어'), chapterTitle: '协助',
    words: [W('协助', 'xiézhù', 'to assist', '협조하다', pos.verb), W('心爱', 'xīn’ài', 'beloved', '아끼는', pos.adj), W('心底', 'xīndǐ', 'deep inside', '마음속'), W('新款', 'xīnkuǎn', 'new style; latest model', '신상품'), W('心灵', 'xīnlíng', 'heart; soul', '마음, 영혼'), W('新媒体', 'xīnméitǐ', 'new media', '뉴미디어')],
    listen: [P('请协助我完成这项工作。', 'Qǐng xiézhù wǒ wánchéng zhè xiàng gōngzuò.', 'Please help me finish this task.', '이 일을 끝낼 수 있게 도와주세요.'), P('这是今年的新款。', 'Zhè shì jīnnián de xīnkuǎn.', 'This is this year’s new model.', '이건 올해 신상품이에요.')],
    builds: [build('This is my beloved bike.', '이건 제가 아끼는 자전거예요.', ['这是', '我', '心爱', '的', '自行车', '。'], ['心底', '新媒体'])],
    fill: fill(['音乐能安慰人的', null, '。'], ['心灵'], ['新款', '协助']),
    bubble: P('我从心底感谢你。', 'Wǒ cóng xīndǐ gǎnxiè nǐ.', 'I thank you from the bottom of my heart.', '마음속 깊이 감사해요.'),
    dialogue: [A('你在哪家公司工作？', 'Nǐ zài nǎ jiā gōngsī gōngzuò?', 'Which company do you work for?', '어느 회사에서 일해요?'), B('一家新媒体公司。我主要协助经理做宣传。', 'Yì jiā xīnméitǐ gōngsī. Wǒ zhǔyào xiézhù jīnglǐ zuò xuānchuán.', 'A new media company. I mainly help the manager with promotion.', '뉴미디어 회사요. 주로 부장님의 홍보 업무를 도와요.')],
    q: g('What does B mainly do?', 'B는 주로 무슨 일을 하나요?'),
    speaks: [speak(['我想买新款手机。'], 'Wǒ xiǎng mǎi xīnkuǎn shǒujī.', 'I want to buy the latest phone.', '최신 휴대폰을 사고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('协助', 'to assist', '협조하다'), N('心爱', 'beloved', '아끼는'), N('心底', 'deep inside', '마음속'), N('新款', 'new style; latest model', '신상품'), N('心灵', 'heart; soul', '마음, 영혼'), N('新媒体', 'new media', '뉴미디어')] }] },

  /* 245 */ { week: 245, title: g('Mind, new energy, salary, feel sorry for, emerging, original', '마음, 신에너지, 월급, 안쓰러워하다, 신흥의, 참신한'), chapterTitle: '心目',
    words: [W('心目', 'xīnmù', 'mind', '마음, 생각'), W('新能源', 'xīnnéngyuán', 'new energy', '신에너지'), W('薪水', 'xīnshui', 'salary', '월급'), W('心疼', 'xīnténg', 'to feel sorry for; to love dearly', '안쓰러워하다', pos.verb), W('新兴', 'xīnxīng', 'emerging', '신흥의', pos.adj), W('新颖', 'xīnyǐng', 'new and original', '참신한', pos.adj)],
    listen: [P('他在我心目中是英雄。', 'Tā zài wǒ xīnmù zhōng shì yīngxióng.', 'In my mind, he is a hero.', '제 마음속에서 그는 영웅이에요.'), P('这份工作的薪水很高。', 'Zhè fèn gōngzuò de xīnshui hěn gāo.', 'This job pays well.', '이 일은 월급이 많아요.')],
    builds: [build('New energy cars are very popular.', '신에너지 차가 인기 있어요.', ['新能源', '汽车', '很', '受欢迎', '。'], ['新兴', '心疼'])],
    fill: fill(['这个设计很', null, '。'], ['新颖'], ['薪水', '心目']),
    bubble: P('看到孩子哭，妈妈很心疼。', 'Kàndào háizi kū, māma hěn xīnténg.', 'Seeing the child cry, the mother felt heartbroken.', '아이가 우는 걸 보고 엄마는 마음이 아팠어요.'),
    dialogue: [A('你为什么换工作？', 'Nǐ wèishénme huàn gōngzuò?', 'Why did you change jobs?', '왜 이직했어요?'), B('新的公司在新兴行业，想法很新颖，薪水也更高。', 'Xīn de gōngsī zài xīnxīng hángyè, xiǎngfǎ hěn xīnyǐng, xīnshui yě gèng gāo.', 'The new company is in an emerging industry; its ideas are fresh, and the salary is higher too.', '새 회사는 신흥 업종이라 아이디어가 참신하고 월급도 더 많아요.')],
    q: g('Why did B change jobs?', 'B는 왜 이직했나요?'),
    speaks: [speak(['我很心疼你。'], 'Wǒ hěn xīnténg nǐ.', 'My heart goes out to you.', '당신이 정말 안쓰러워요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('心目', 'mind', '마음, 생각'), N('新能源', 'new energy', '신에너지'), N('薪水', 'salary', '월급'), N('心疼', 'to feel sorry for; to love dearly', '안쓰러워하다'), N('新兴', 'emerging', '신흥의'), N('新颖', 'new and original', '참신한')] }] },

  /* 246 */ { week: 246, title: g('Wish, heart, trust, belief, rise, model', '소원, 심장, 신뢰하다, 신념, 흥기하다, 모델'), chapterTitle: '心愿',
    words: [W('心愿', 'xīnyuàn', 'wish', '소원'), W('心脏', 'xīnzàng', 'heart', '심장'), W('信赖', 'xìnlài', 'to trust', '신뢰하다', pos.verb), W('信念', 'xìnniàn', 'belief; conviction', '신념'), W('兴起', 'xīngqǐ', 'to rise; to spring up', '흥기하다, 생겨나다', pos.verb), W('型号', 'xínghào', 'model; type', '모델, 형번')],
    listen: [P('我的心愿是去中国旅行。', 'Wǒ de xīnyuàn shì qù Zhōngguó lǚxíng.', 'My wish is to travel to China.', '제 소원은 중국 여행이에요.'), P('运动对心脏有好处。', 'Yùndòng duì xīnzàng yǒu hǎochù.', 'Exercise is good for the heart.', '운동은 심장에 좋아요.')],
    builds: [build('What model is this phone?', '이 휴대폰은 무슨 모델이에요?', ['这', '部', '手机', '是', '什么', '型号', '？'], ['信念', '心愿'])],
    fill: fill(['他是一个值得', null, '的人。'], ['信赖'], ['兴起', '心脏']),
    bubble: P('最近兴起了一种新运动。', 'Zuìjìn xīngqǐ le yì zhǒng xīn yùndòng.', 'A new sport has become popular recently.', '최근 새로운 운동이 유행하기 시작했어요.'),
    dialogue: [A('你为什么一直坚持？', 'Nǐ wèishénme yìzhí jiānchí?', 'Why do you keep going?', '왜 계속 버텨요?'), B('因为我有坚定的信念。我的心愿是开一家自己的店。', 'Yīnwèi wǒ yǒu jiāndìng de xìnniàn. Wǒ de xīnyuàn shì kāi yì jiā zìjǐ de diàn.', 'Because I have a firm belief. My wish is to open my own shop.', '확고한 신념이 있거든요. 제 소원은 제 가게를 여는 거예요.')],
    q: g('What is B’s wish?', 'B의 소원은 무엇인가요?'),
    speaks: [speak(['祝你实现心愿。'], 'Zhù nǐ shíxiàn xīnyuàn.', 'I hope your wish comes true.', '소원이 이루어지길 바라요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('心愿', 'wish', '소원'), N('心脏', 'heart', '심장'), N('信赖', 'to trust', '신뢰하다'), N('信念', 'belief; conviction', '신념'), N('兴起', 'to rise; to spring up', '흥기하다, 생겨나다'), N('型号', 'model; type', '모델, 형번')] }] },

  /* 247 */ { week: 247, title: g('Form, value for money, performance, chest, revise, restore', '형태, 가성비, 성능, 가슴, 개정하다, 복원하다'), chapterTitle: '形态',
    words: [W('形态', 'xíngtài', 'shape; form', '형태'), W('性价比', 'xìngjiàbǐ', 'value for money', '가성비'), W('性能', 'xìngnéng', 'performance', '성능'), W('胸', 'xiōng', 'chest', '가슴'), W('修订', 'xiūdìng', 'to revise', '개정하다', pos.verb), W('修复', 'xiūfù', 'to repair; to restore', '복원하다', pos.verb)],
    listen: [P('这款电脑的性价比很高。', 'Zhè kuǎn diànnǎo de xìngjiàbǐ hěn gāo.', 'This computer is great value for money.', '이 컴퓨터는 가성비가 좋아요.'), P('我胸口有点闷。', 'Wǒ xiōngkǒu yǒudiǎn mèn.', 'My chest feels a little tight.', '가슴이 좀 답답해요.')],
    builds: [build('This car performs very well.', '이 차는 성능이 아주 좋아요.', ['这辆', '车', '的', '性能', '很', '好', '。'], ['形态', '修订'])],
    fill: fill(['专家正在', null, '这幅古画。'], ['修复'], ['性价比', '胸']),
    bubble: P('这本词典已经修订过了。', 'Zhè běn cídiǎn yǐjīng xiūdìng guo le.', 'This dictionary has been revised.', '이 사전은 이미 개정됐어요.'),
    dialogue: [A('水有几种形态？', 'Shuǐ yǒu jǐ zhǒng xíngtài?', 'How many forms does water take?', '물은 몇 가지 형태가 있어요?'), B('三种：冰、水和水蒸气。这本教材修订以后讲得更清楚了。', 'Sān zhǒng: bīng, shuǐ hé shuǐzhēngqì. Zhè běn jiàocái xiūdìng yǐhòu jiǎng de gèng qīngchu le.', 'Three: ice, water, and steam. This textbook explains it more clearly since it was revised.', '세 가지요. 얼음, 물, 수증기예요. 이 교재는 개정된 뒤로 설명이 더 명확해졌어요.')],
    q: g('How many forms of water are there?', '물에는 몇 가지 형태가 있나요?'),
    speaks: [speak(['这个性价比很高。'], 'Zhège xìngjiàbǐ hěn gāo.', 'This is great value.', '이건 가성비가 좋아요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('形态', 'shape; form', '형태'), N('性价比', 'value for money', '가성비'), N('性能', 'performance', '성능'), N('胸', 'chest', '가슴'), N('修订', 'to revise', '개정하다'), N('修复', 'to repair; to restore', '복원하다')] }] },

  /* 248 */ { week: 248, title: g('Sleeve, permit, narrate, rotate, select, elective', '소매, 허가하다, 서술하다, 회전하다, 선발하다, 선택 과목으로 듣다'), chapterTitle: '袖子',
    words: [W('袖子', 'xiùzi', 'sleeve', '소매'), W('许可', 'xǔkě', 'to permit', '허가하다', pos.verb), W('叙述', 'xùshù', 'to narrate', '서술하다', pos.verb), W('旋转', 'xuánzhuǎn', 'to rotate', '회전하다', pos.verb), W('选拔', 'xuǎnbá', 'to select the best', '선발하다', pos.verb), W('选修', 'xuǎnxiū', 'to take as an elective', '선택 과목으로 듣다', pos.verb)],
    listen: [P('这件衣服的袖子太长了。', 'Zhè jiàn yīfu de xiùzi tài cháng le.', 'The sleeves on this shirt are too long.', '이 옷은 소매가 너무 길어요.'), P('地球围着太阳旋转。', 'Dìqiú wéi zhe tàiyáng xuánzhuǎn.', 'The earth revolves around the sun.', '지구는 태양 주위를 돌아요.')],
    builds: [build('Entry is not allowed without permission.', '허가 없이는 들어갈 수 없어요.', ['没有', '许可', '不能', '进入', '。'], ['袖子', '选修'])],
    fill: fill(['学校正在', null, '优秀学生。'], ['选拔'], ['叙述', '旋转']),
    bubble: P('我这学期选修了书法。', 'Wǒ zhè xuéqī xuǎnxiū le shūfǎ.', 'I took calligraphy as an elective this term.', '이번 학기에 서예를 선택 과목으로 들어요.'),
    dialogue: [A('警察让你做什么？', 'Jǐngchá ràng nǐ zuò shénme?', 'What did the police ask you to do?', '경찰이 뭘 하라고 했어요?'), B('让我叙述一下当时的情况。我把看到的都说了。', 'Ràng wǒ xùshù yíxià dāngshí de qíngkuàng. Wǒ bǎ kàndào de dōu shuō le.', 'To describe what happened at the time. I told them everything I saw.', '당시 상황을 서술해 달래요. 본 걸 다 말했어요.')],
    q: g('What did the police ask B to do?', '경찰은 B에게 무엇을 하라고 했나요?'),
    speaks: [speak(['请把袖子卷起来。'], 'Qǐng bǎ xiùzi juǎn qǐlái.', 'Please roll up your sleeves.', '소매를 걷어 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('袖子', 'sleeve', '소매'), N('许可', 'to permit', '허가하다'), N('叙述', 'to narrate', '서술하다'), N('旋转', 'to rotate', '회전하다'), N('选拔', 'to select the best', '선발하다'), N('选修', 'to take as an elective', '선택 과목으로 듣다')] }] },

  /* 249 */ { week: 249, title: g('Academic society, degree, learning, trainee, blood vessel, blood type', '학회, 학위, 학문, 수강생, 혈관, 혈액형'), chapterTitle: '学会',
    words: [W('学会', 'xuéhuì', 'academic society', '학회'), W('学位', 'xuéwèi', 'academic degree', '학위'), W('学问', 'xuéwen', 'learning; knowledge', '학문'), W('学员', 'xuéyuán', 'student; trainee', '수강생'), W('血管', 'xuèguǎn', 'blood vessel', '혈관'), W('血型', 'xuèxíng', 'blood type', '혈액형')],
    listen: [P('他获得了博士学位。', 'Tā huòdé le bóshì xuéwèi.', 'He received a doctorate.', '그는 박사 학위를 받았어요.'), P('你是什么血型？', 'Nǐ shì shénme xuèxíng?', 'What is your blood type?', '혈액형이 뭐예요?')],
    builds: [build('This course has twenty trainees.', '이 과정에는 수강생이 스무 명 있어요.', ['这个', '课程', '有', '二十', '个', '学员', '。'], ['学会', '血管'])],
    fill: fill(['做饭也是一门', null, '。'], ['学问'], ['学位', '血型']),
    bubble: P('他是中文学会的会员。', 'Tā shì Zhōngwén xuéhuì de huìyuán.', 'He is a member of the Chinese language society.', '그는 중국어 학회 회원이에요.'),
    dialogue: [A('医生为什么问我的血型？', 'Yīshēng wèishénme wèn wǒ de xuèxíng?', 'Why did the doctor ask my blood type?', '의사가 왜 제 혈액형을 물어봤을까요?'), B('手术前要知道血型。医生还要检查你的血管情况。', 'Shǒushù qián yào zhīdào xuèxíng. Yīshēng hái yào jiǎnchá nǐ de xuèguǎn qíngkuàng.', 'They need your blood type before surgery. The doctor will also check your blood vessels.', '수술 전에 혈액형을 알아야 해요. 혈관 상태도 검사할 거예요.')],
    q: g('Why does the doctor need the blood type?', '의사는 왜 혈액형이 필요한가요?'),
    speaks: [speak(['我是A型血。'], 'Wǒ shì A xíng xuè.', 'I am blood type A.', '저는 A형이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('学会', 'academic society', '학회'), N('学位', 'academic degree', '학위'), N('学问', 'learning; knowledge', '학문'), N('学员', 'student; trainee', '수강생'), N('血管', 'blood vessel', '혈관'), N('血型', 'blood type', '혈액형')] }] },

  /* 250 */ { week: 250, title: g('Blood pressure, blood, circulate, seek, compress, runner-up', '혈압, 혈액, 순환하다, 추구하다, 압축하다, 준우승'), chapterTitle: '血压',
    words: [W('血压', 'xuèyā', 'blood pressure', '혈압'), W('血液', 'xuèyè', 'blood', '혈액'), W('循环', 'xúnhuán', 'to circulate', '순환하다', pos.verb), W('寻求', 'xúnqiú', 'to seek', '추구하다, 구하다', pos.verb), W('压缩', 'yāsuō', 'to compress', '압축하다', pos.verb), W('亚军', 'yàjūn', 'runner-up', '준우승')],
    listen: [P('爷爷每天量血压。', 'Yéye měi tiān liáng xuèyā.', 'Grandpa checks his blood pressure every day.', '할아버지는 매일 혈압을 재세요.'), P('我们队得了亚军。', 'Wǒmen duì dé le yàjūn.', 'Our team came in second.', '우리 팀이 준우승했어요.')],
    builds: [build('Please compress this file.', '이 파일을 압축해 주세요.', ['请', '把', '这个', '文件', '压缩', '一下', '。'], ['血液', '亚军'])],
    fill: fill(['运动能促进血液', null, '。'], ['循环'], ['寻求', '血压']),
    bubble: P('遇到问题要主动寻求帮助。', 'Yùdào wèntí yào zhǔdòng xúnqiú bāngzhù.', 'When you meet a problem, seek help actively.', '문제가 생기면 적극적으로 도움을 구해야 해요.'),
    dialogue: [A('你最近身体怎么样？', 'Nǐ zuìjìn shēntǐ zěnmeyàng?', 'How is your health lately?', '요즘 건강은 어때요?'), B('血压有点高，医生让我多运动，促进血液循环。', 'Xuèyā yǒudiǎn gāo, yīshēng ràng wǒ duō yùndòng, cùjìn xuèyè xúnhuán.', 'My blood pressure is a bit high. The doctor told me to exercise more to improve circulation.', '혈압이 좀 높아서 의사 선생님이 혈액 순환을 위해 운동을 많이 하래요.')],
    q: g('What did the doctor tell B?', '의사는 B에게 무엇을 하라고 했나요?'),
    speaks: [speak(['我的血压正常。'], 'Wǒ de xuèyā zhèngcháng.', 'My blood pressure is normal.', '제 혈압은 정상이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('血压', 'blood pressure', '혈압'), N('血液', 'blood', '혈액'), N('循环', 'to circulate', '순환하다'), N('寻求', 'to seek', '추구하다, 구하다'), N('压缩', 'to compress', '압축하다'), N('亚军', 'runner-up', '준우승')] }] },
];
