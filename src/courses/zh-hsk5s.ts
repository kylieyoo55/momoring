// HSK 5 exam prep, part S: lessons 181–190 (HSK 3.0 Level 5, words 3075–3134 in list order).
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

export const HSK5S: Lesson[] = [
  /* 181 */ { week: 181, title: g('Maybe, persuade, ponder, private, thinking, thought', '아마도, 설득하다, 깊이 생각하다, 개인의, 사고력, 사상'), chapterTitle: '说不定',
    words: [W('说不定', 'shuōbudìng', 'maybe', '아마도', pos.adv), W('说服', 'shuōfú', 'to persuade', '설득하다', pos.verb), W('思考', 'sīkǎo', 'to ponder', '깊이 생각하다', pos.verb), W('私人', 'sīrén', 'private', '개인의', pos.adj), W('思维', 'sīwéi', 'thinking', '사고력', pos.noun), W('思想', 'sīxiǎng', 'thought', '사상')],
    listen: [P('他说不定明天来。', 'Tā shuōbudìng míngtiān lái.', 'He may come tomorrow.', '그는 아마 내일 올 거예요.'), P('我想说服他参加比赛。', 'Wǒ xiǎng shuōfú tā cānjiā bǐsài.', 'I want to persuade him to join the competition.', '그가 대회에 참가하도록 설득하고 싶어요.')],
    builds: [build('I need time to think about it.', '그 일은 생각할 시간이 필요해요.', ['这件事', '我', '需要', '时间', '思考', '。'], ['私人', '思想'])],
    fill: fill(['这是我的', null, '空间。'], ['私人'], ['思维', '说服']),
    bubble: P('他的思维很清楚。', 'Tā de sīwéi hěn qīngchu.', 'His thinking is very clear.', '그의 사고는 아주 명확해요.'),
    dialogue: [A('你为什么还没答应？', 'Nǐ wèishénme hái méi dāyìng?', 'Why haven’t you agreed yet?', '왜 아직 승낙하지 않았어요?'), B('我还在思考。说不定我能说服自己，因为我的思想已经改变了。', 'Wǒ hái zài sīkǎo. Shuōbudìng wǒ néng shuōfú zìjǐ, yīnwèi wǒ de sīxiǎng yǐjīng gǎibiàn le.', 'I am still thinking. Maybe I can convince myself, because my thoughts have already changed.', '아직 생각 중이에요. 아마 저를 설득할 수 있을 것 같아요. 제 생각이 이미 바뀌었거든요.')],
    q: g('Why hasn’t B agreed yet?', 'B는 왜 아직 승낙하지 않았나요?'),
    speaks: [speak(['我们要保护私人的空间。'], 'Wǒmen yào bǎohù sīrén de kōngjiān.', 'We must protect private space.', '우리는 개인의 공간을 보호해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('说不定', 'maybe', '아마도'), N('说服', 'to persuade', '설득하다'), N('思考', 'to ponder', '깊이 생각하다'), N('私人', 'private', '개인의'), N('思维', 'thinking', '사고력'), N('思想', 'thought', '사상')] }] },

  /* 182 */ { week: 182, title: g('All over, seemingly, all around, search, search (database), dormitory', '여기저기, 마치 ~인 것 같다, 주위, 찾다, 검색하다, 기숙사'), chapterTitle: '四处',
    words: [W('四处', 'sìchù', 'all over the place', '여기저기', pos.noun), W('似乎', 'sìhū', 'it seems', '마치 ~인 것 같다', pos.adv), W('四周', 'sìzhōu', 'all around', '주위', pos.noun), W('搜', 'sōu', 'to search', '찾다', pos.verb), W('搜索', 'sōusuǒ', 'to search', '검색하다', pos.verb), W('宿舍', 'sùshè', 'dormitory', '기숙사')],
    listen: [P('他在四处找钥匙。', 'Tā zài sìchù zhǎo yàoshi.', 'He is looking for his keys all over the place.', '그는 여기저기 열쇠를 찾고 있어요.'), P('我们的宿舍在学校旁边。', 'Wǒmen de sùshè zài xuéxiào pángbiān.', 'Our dormitory is next to the school.', '우리 기숙사는 학교 옆에 있어요.')],
    builds: [build('Please search the internet for the information.', '인터넷에서 그 정보를 검색해 주세요.', ['请', '在', '网上', '搜索', '这个', '信息', '。'], ['四周', '似乎'])],
    fill: fill(['我们在', null, '里找到了那本书。'], ['宿舍'], ['四周', '搜']),
    bubble: P('他似乎不太高兴。', 'Tā sìhū bú tài gāoxìng.', 'He seems not very happy.', '그는 별로 기분이 좋아 보이지 않아요.'),
    dialogue: [A('你在找什么？', 'Nǐ zài zhǎo shénme?', 'What are you looking for?', '뭘 찾고 있어요?'), B('我在四处搜东西，似乎把资料忘在宿舍了。我正在网上搜索，四周也没有人。', 'Wǒ zài sìchù sōu dōngxi, sìhū bǎ zīliào wàng zài sùshè le. Wǒ zhèngzài wǎng shàng sōusuǒ, sìzhōu yě méiyǒu rén.', 'I am searching everywhere. It seems I left the material in the dormitory. I am also searching online, and there is no one around.', '여기저기 찾는 중이에요. 자료를 기숙사에 두고 온 것 같아요. 인터넷에서도 검색하고 있는데 주변에 아무도 없어요.')],
    q: g('Where does B think the material is?', 'B는 자료가 어디에 있다고 생각하나요?'),
    speaks: [speak(['我在搜索这个问题的答案。'], 'Wǒ zài sōusuǒ zhège wèntí de dá’àn.', 'I am searching for the answer to this question.', '이 문제의 답을 검색하고 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('四处', 'all over the place', '여기저기'), N('似乎', 'it seems', '마치 ~인 것 같다'), N('四周', 'all around', '주위'), N('搜', 'to search', '찾다'), N('搜索', 'to search', '검색하다'), N('宿舍', 'dormitory', '기숙사')] }] },

  /* 183 */ { week: 183, title: g('Ups and downs, follow, soon after, at any time, in passing, as one wishes', '인생의 굴곡, 따르다, 얼마 후, 언제든지, 하는 김에, 마음대로'), chapterTitle: '酸甜苦辣',
    words: [W('酸甜苦辣', 'suān-tián-kǔ-là', 'the ups and downs of life', '인생의 굴곡'), W('随', 'suí', 'to follow', '따르다', pos.verb), W('随后', 'suíhòu', 'soon after', '얼마 후', pos.adv), W('随时', 'suíshí', 'at any time', '언제든지', pos.adv), W('随手', 'suíshǒu', 'in passing', '하는 김에', pos.adv), W('随意', 'suíyì', 'as one wishes', '마음대로', pos.adj)],
    listen: [P('人生有酸甜苦辣。', 'Rénshēng yǒu suān-tián-kǔ-là.', 'Life has its ups and downs.', '인생에는 굴곡이 있어요.'), P('请随时联系我。', 'Qǐng suíshí liánxì wǒ.', 'Please contact me at any time.', '언제든지 저에게 연락해 주세요.')],
    builds: [build('Please feel free to sit anywhere.', '아무 데나 편하게 앉으세요.', ['请', '随意', '坐', '。'], ['随后', '随手'])],
    fill: fill(['我会', null, '把垃圾带下楼。'], ['随手'], ['随时', '随意']),
    bubble: P('随后我们一起出发。', 'Suíhòu wǒmen yìqǐ chūfā.', 'We set off together soon after.', '얼마 뒤 우리는 함께 출발했어요.'),
    dialogue: [A('你的人生经历怎么样？', 'Nǐ de rénshēng jīnglì zěnmeyàng?', 'How has your life been?', '인생은 어땠어요?'), B('有很多酸甜苦辣。我随时都在学习，随后会把经验分享给大家，你随意问我都可以。', 'Yǒu hěn duō suān-tián-kǔ-là. Wǒ suíshí dōu zài xuéxí, suíhòu huì bǎ jīngyàn fēnxiǎng gěi dàjiā, nǐ suíyì wèn wǒ dōu kěyǐ.', 'There have been many ups and downs. I am always learning, and soon after I will share my experience with everyone. You can ask me anything you like.', '굴곡이 아주 많았어요. 저는 언제나 배우고 있고, 얼마 뒤 경험을 여러분과 나눌 거예요. 편하게 무엇이든 물어보세요.')],
    q: g('What will B do soon after?', 'B는 얼마 뒤 무엇을 할 건가요?'),
    speaks: [speak(['我随时准备好了，我们走吧。'], 'Wǒ suíshí zhǔnbèi hǎo le, wǒmen zǒu ba.', 'I am always ready, let’s go.', '언제든 준비됐어요, 갑시다.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('酸甜苦辣', 'the ups and downs of life', '인생의 굴곡'), N('随', 'to follow', '따르다'), N('随后', 'soon after', '얼마 후'), N('随时', 'at any time', '언제든지'), N('随手', 'in passing', '하는 김에'), N('随意', 'as one wishes', '마음대로')] }] },

  /* 184 */ { week: 184, title: g('Fragile, harm, loss, shorten, shrink, measure word for buildings', '부서지다, 해치다, 손실, 줄이다, 축소하다, ~채(건물 세는 단위)'), chapterTitle: '碎',
    words: [W('碎', 'suì', 'broken into pieces', '부서진', pos.adj), W('损害', 'sǔnhài', 'to harm', '해치다', pos.verb), W('损失', 'sǔnshī', 'loss', '손실', pos.noun), W('缩短', 'suōduǎn', 'to shorten', '줄이다', pos.verb), W('缩小', 'suōxiǎo', 'to shrink', '축소하다', pos.verb), W('所', 'suǒ', 'measure word for buildings', '~채', pos.mw)],
    listen: [P('杯子摔碎了。', 'Bēizi shuāi suì le.', 'The cup fell and broke into pieces.', '컵이 떨어져 산산조각 났어요.'), P('这次事故造成了很大损失。', 'Zhè cì shìgù zàochéng le hěn dà sǔnshī.', 'This accident caused a great loss.', '이번 사고로 큰 손실이 생겼어요.')],
    builds: [build('This building has many floors.', '이 건물은 층이 많아요.', ['这', '所', '楼', '有', '很多', '层', '。'], ['碎', '缩短'])],
    fill: fill(['请不要', null, '别人的名誉。'], ['损害'], ['碎', '缩小']),
    bubble: P('我们要缩短等待时间。', 'Wǒmen yào suōduǎn děngdài shíjiān.', 'We need to shorten the waiting time.', '우리는 기다리는 시간을 줄여야 해요.'),
    dialogue: [A('这次项目的情况怎么样？', 'Zhè cì xiàngmù de qíngkuàng zěnmeyàng?', 'How is this project going?', '이번 프로젝트는 어때요?'), B('有些损失。一个玻璃杯碎了，影响了进度。我们要缩短时间，并尽量缩小损失。', 'Yǒuxiē sǔnshī. Yí ge bōli bēi suì le, yǐngxiǎng le jìndù. Wǒmen yào suōduǎn shíjiān, bìng jǐnliàng suōxiǎo sǔnshī.', 'There are some losses. A glass broke and affected the progress. We need to shorten the time and reduce the losses as much as possible.', '약간의 손실이 있어요. 유리잔이 깨져서 진행에 영향을 줬어요. 시간을 줄이고 손실도 최대한 줄여야 해요.')],
    q: g('What did break in the project?', '프로젝트에서 무엇이 깨졌나요?'),
    speaks: [speak(['这个问题会损害我们的信任。'], 'Zhège wèntí huì sǔnhài wǒmen de xìnrèn.', 'This problem will damage our trust.', '이 문제는 우리의 신뢰를 해칠 거예요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('碎', 'broken into pieces', '부서진'), N('损害', 'to harm', '해치다'), N('损失', 'loss', '손실'), N('缩短', 'to shorten', '줄이다'), N('缩小', 'to shrink', '축소하다'), N('所', 'measure word for buildings', '~채')] }] },

  /* 185 */ { week: 185, title: g('Lock, others, desk lamp, steps, wife, talk', '자물쇠, 타인, 탁상 스탠드, 계단, 아내, 대화하다'), chapterTitle: '锁',
    words: [W('锁', 'suǒ', 'lock', '자물쇠'), W('他人', 'tārén', 'others', '타인', pos.pron), W('台灯', 'táidēng', 'desk lamp', '탁상 스탠드'), W('台阶', 'táijiē', 'steps', '계단'), W('太太', 'tàitai', 'wife', '아내'), W('谈话', 'tánhuà', 'to talk', '대화하다', pos.verb)],
    listen: [P('请把门锁好。', 'Qǐng bǎ mén suǒ hǎo.', 'Please lock the door.', '문을 잠가 주세요.'), P('我的太太很会做菜。', 'Wǒ de tàitai hěn huì zuò cài.', 'My wife is very good at cooking.', '제 아내는 요리를 아주 잘해요.')],
    builds: [build('Please turn on the desk lamp.', '탁상 스탠드를 켜 주세요.', ['请', '打开', '台灯', '。'], ['台阶', '谈话'])],
    fill: fill(['请不要随便看', null, '的隐私。'], ['他人'], ['锁', '台灯']),
    bubble: P('门口有几级台阶。', 'Ménkǒu yǒu jǐ jí táijiē.', 'There are a few steps at the entrance.', '입구에 계단이 몇 개 있어요.'),
    dialogue: [A('你们两个在谈话吗？', 'Nǐmen liǎng ge zài tánhuà ma?', 'Are you two having a talk?', '두 분 얘기 중이에요?'), B('是的，我和太太在台阶上谈话。她说台灯忘了关，门锁也要检查，不要让他人进来。', 'Shì de, wǒ hé tàitai zài táijiē shàng tánhuà. Tā shuō táidēng wàng le guān, mén suǒ yě yào jiǎnchá, bú yào ràng tārén jìnlái.', 'Yes, my wife and I are talking on the steps. She said we forgot to turn off the desk lamp, and the door lock must be checked too, so we should not let others in.', '네, 아내와 계단에 앉아 얘기하고 있어요. 탁상 스탠드를 끄는 걸 잊었고, 문 자물쇠도 확인해야 하니 남을 들이지 말자고 했어요.')],
    q: g('What did B’s wife say to check?', 'B의 아내는 무엇을 확인하자고 했나요?'),
    speaks: [speak(['请帮我把台灯打开。'], 'Qǐng bāng wǒ bǎ táidēng dǎkāi.', 'Please help me turn on the desk lamp.', '탁상 스탠드 좀 켜 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('锁', 'lock', '자물쇠'), N('他人', 'others', '타인'), N('台灯', 'desk lamp', '탁상 스탠드'), N('台阶', 'steps', '계단'), N('太太', 'wife', '아내'), N('谈话', 'to talk', '대화하다')] }] },

  /* 186 */ { week: 186, title: g('Peach, set, special local product, characteristic, special, unique', '복숭아, 세트, 특산품, 특색, 특별한, 고유의'), chapterTitle: '桃',
    words: [W('桃', 'táo', 'peach', '복숭아'), W('套', 'tào', 'set', '세트', pos.mw), W('特产', 'tèchǎn', 'local specialty', '특산품'), W('特色', 'tèsè', 'characteristic', '특색'), W('特殊', 'tèshū', 'special', '특별한', pos.adj), W('特有', 'tèyǒu', 'distinctive', '고유의', pos.adj)],
    listen: [P('这个地方的桃很甜。', 'Zhège dìfang de táo hěn tián.', 'The peaches from this place are very sweet.', '이 지역 복숭아는 아주 달아요.'), P('这是我们的特产。', 'Zhè shì wǒmen de tèchǎn.', 'This is our local specialty.', '이건 저희 지역 특산품이에요.')],
    builds: [build('This city has its own special features.', '이 도시에는 고유의 특색이 있어요.', ['这个', '城市', '有', '自己的', '特色', '。'], ['特殊', '套'])],
    fill: fill(['这一', null, '茶具很漂亮。'], ['套'], ['桃', '特产']),
    bubble: P('这里的习俗很特殊。', 'Zhèlǐ de xísú hěn tèshū.', 'The customs here are very special.', '이곳의 풍습은 아주 특별해요.'),
    dialogue: [A('你带了什么特产回来？', 'Nǐ dài le shénme tèchǎn huílai?', 'What local specialty did you bring back?', '무슨 특산품을 가져왔어요?'), B('我买了一套桃子做的点心。这里的特色很特有，我觉得很特殊。', 'Wǒ mǎi le yí tào táozi zuò de diǎnxin. Zhèlǐ de tèsè hěn tèyǒu, wǒ juéde hěn tèshū.', 'I bought a set of snacks made from peaches. The local characteristics here are very distinctive, and I think it is very special.', '복숭아로 만든 간식 한 세트를 샀어요. 이곳의 특색이 아주 고유하고 특별하다고 생각해요.')],
    q: g('What did B buy?', 'B는 무엇을 샀나요?'),
    speaks: [speak(['这种桃子是我们的特产。'], 'Zhè zhǒng táozi shì wǒmen de tèchǎn.', 'This kind of peach is our local specialty.', '이 복숭아는 저희 지역 특산품이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('桃', 'peach', '복숭아'), N('套', 'set', '세트'), N('特产', 'local specialty', '특산품'), N('特色', 'characteristic', '특색'), N('特殊', 'special', '특별한'), N('特有', 'distinctive', '고유의')] }] },

  /* 187 */ { week: 187, title: g('Feature, pain, advocate, submit, title, raise', '특징, 통증, 제창하다, 제출하다, 제목, 언급하다'), chapterTitle: '特征',
    words: [W('特征', 'tèzhēng', 'characteristic', '특징'), W('疼痛', 'téngtòng', 'painful', '통증', pos.adj), W('提倡', 'tíchàng', 'to advocate', '제창하다', pos.verb), W('提交', 'tíjiāo', 'to submit', '제출하다', pos.verb), W('题目', 'tímù', 'title', '제목'), W('提起', 'tíqǐ', 'to mention', '언급하다', pos.verb)],
    listen: [P('这种动物有明显的特征。', 'Zhè zhǒng dòngwù yǒu míngxiǎn de tèzhēng.', 'This animal has clear characteristics.', '이 동물에는 뚜렷한 특징이 있어요.'), P('我的腿很疼痛。', 'Wǒ de tuǐ hěn téngtòng.', 'My leg hurts a lot.', '다리가 아주 아파요.')],
    builds: [build('Please submit your report on time.', '보고서를 제때 제출해 주세요.', ['请', '按时', '提交', '报告', '。'], ['提倡', '题目'])],
    fill: fill(['这篇文章的', null, '很吸引人。'], ['题目'], ['特征', '提起']),
    bubble: P('他提起了这件事。', 'Tā tíqǐ le zhè jiàn shì.', 'He brought up this matter.', '그는 이 일을 언급했어요.'),
    dialogue: [A('你的论文写得怎么样？', 'Nǐ de lùnwén xiě de zěnmeyàng?', 'How is your paper coming along?', '논문은 어떻게 쓰고 있어요?'), B('我的题目已经定了，明天要提交。写的时候腰还有点疼痛，但我会提倡大家多休息。', 'Wǒ de tímù yǐjīng dìng le, míngtiān yào tíjiāo. Xiě de shíhou yāo hái yǒudiǎn téngtòng, dàn wǒ huì tíchàng dàjiā duō xiūxi.', 'My title is already set, and I need to submit it tomorrow. My back still hurts a little while I write, but I will encourage everyone to rest more.', '제목은 이미 정했고 내일 제출해야 해요. 쓰는 동안 허리가 조금 아프지만, 모두에게 많이 쉬라고 권하고 싶어요.')],
    q: g('When must B submit the paper?', 'B는 논문을 언제 제출해야 하나요?'),
    speaks: [speak(['我想提起这个题目。'], 'Wǒ xiǎng tíqǐ zhège tímù.', 'I would like to bring up this topic.', '이 주제를 꺼내 보고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('特征', 'characteristic', '특징'), N('疼痛', 'painful', '통증'), N('提倡', 'to advocate', '제창하다'), N('提交', 'to submit', '제출하다'), N('题目', 'title', '제목'), N('提起', 'to mention', '언급하다')] }] },

  /* 188 */ { week: 188, title: g('Promote, ask a question, realize, physical strength, embody, experience', '향상시키다, 질문하다, 깨닫다, 체력, 구현하다, 체험하다'), chapterTitle: '提升',
    words: [W('提升', 'tíshēng', 'to raise', '향상시키다', pos.verb), W('提问', 'tíwèn', 'to ask a question', '질문하다', pos.verb), W('体会', 'tǐhuì', 'to realize', '깨닫다', pos.verb), W('体力', 'tǐlì', 'physical strength', '체력'), W('体现', 'tǐxiàn', 'to embody', '구현하다', pos.verb), W('体验', 'tǐyàn', 'to experience', '체험하다', pos.verb)],
    listen: [P('运动可以提升体力。', 'Yùndòng kěyǐ tíshēng tǐlì.', 'Exercise can improve physical strength.', '운동은 체력을 높여 줄 수 있어요.'), P('老师让我们提问。', 'Lǎoshī ràng wǒmen tíwèn.', 'The teacher asked us to ask questions.', '선생님이 우리에게 질문하라고 하셨어요.')],
    builds: [build('This experience reflects his spirit.', '이 경험은 그의 정신을 보여 줘요.', ['这次', '体验', '体现', '了', '他的', '精神', '。'], ['提问', '体力'])],
    fill: fill(['我想', null, '一下这里的生活。'], ['体验'], ['提问', '提升']),
    bubble: P('我体会到了团队的力量。', 'Wǒ tǐhuì dào le tuánduì de lìliang.', 'I came to realize the strength of teamwork.', '팀의 힘을 깨닫게 되었어요.'),
    dialogue: [A('你的训练效果怎么样？', 'Nǐ de xùnliàn xiàoguǒ zěnmeyàng?', 'How is your training going?', '훈련 효과는 어때요?'), B('我的体力提升了很多。我可以提问教练，也体会到了坚持的重要。', 'Wǒ de tǐlì tíshēng le hěn duō. Wǒ kěyǐ tíwèn jiàoliàn, yě tǐhuì dào le jiānchí de zhòngyào.', 'My physical strength has improved a lot. I can ask the coach questions, and I have also come to realize how important persistence is.', '체력이 많이 늘었어요. 코치님께 질문도 할 수 있게 됐고, 꾸준함이 얼마나 중요한지도 깨달았어요.')],
    q: g('What has improved for B?', 'B에게 무엇이 좋아졌나요?'),
    speaks: [speak(['这次体验让我的体力提高了。'], 'Zhè cì tǐyàn ràng wǒ de tǐlì tígāo le.', 'This experience improved my physical strength.', '이번 체험으로 제 체력이 좋아졌어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('提升', 'to raise', '향상시키다'), N('提问', 'to ask a question', '질문하다'), N('体会', 'to realize', '깨닫다'), N('体力', 'physical strength', '체력'), N('体现', 'to embody', '구현하다'), N('体验', 'to experience', '체험하다')] }] },

  /* 189 */ { week: 189, title: g('Replace, sky, in the sky, fill in, dessert, choose', '대신하다, 하늘, 하늘에, 채우다, 디저트, 고르다'), chapterTitle: '替',
    words: [W('替', 'tì', 'to replace', '대신하다', pos.verb), W('天空', 'tiānkōng', 'sky', '하늘'), W('天上', 'tiānshàng', 'in the sky', '하늘에'), W('填', 'tián', 'to fill in', '채우다', pos.verb), W('甜品', 'tiánpǐn', 'dessert', '디저트'), W('挑', 'tiāo', 'to choose', '고르다', pos.verb)],
    listen: [P('天空很蓝。', 'Tiānkōng hěn lán.', 'The sky is very blue.', '하늘이 아주 파래요.'), P('我替你去取快递。', 'Wǒ tì nǐ qù qǔ kuàidì.', 'I will pick up the package for you.', '제가 대신 택배를 찾아올게요.')],
    builds: [build('I like this dessert.', '나는 이 디저트가 좋아요.', ['我', '喜欢', '这个', '甜品', '。'], ['天上', '挑'])],
    fill: fill(['请在表格里', null, '您的名字。'], ['填'], ['替', '挑']),
    bubble: P('天上有很多星星。', 'Tiānshàng yǒu hěn duō xīngxing.', 'There are many stars in the sky.', '하늘에 별이 많아요.'),
    dialogue: [A('你要挑什么甜品？', 'Nǐ yào tiāo shénme tiánpǐn?', 'What dessert are you going to choose?', '어떤 디저트를 고를 거예요?'), B('我想挑一个好吃的。你替我看看，天空好像要下雨了，我们吃完再去。', 'Wǒ xiǎng tiāo yí ge hǎochī de. Nǐ tì wǒ kànkan, tiānkōng hǎoxiàng yào xià yǔ le, wǒmen chī wán zài qù.', 'I want to pick a tasty one. Could you look for me? The sky seems about to rain, so let’s go after we eat.', '맛있는 걸 고르고 싶어요. 대신 좀 봐 줄래요? 하늘을 보니 비가 올 것 같으니까, 다 먹고 나서 가요.')],
    q: g('Why will they go after eating?', '그들은 왜 먹고 나서 가나요?'),
    speaks: [speak(['请替我填一下这张表。'], 'Qǐng tì wǒ tián yíxià zhè zhāng biǎo.', 'Please fill in this form for me.', '이 양식을 대신 좀 채워 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('替', 'to replace', '대신하다'), N('天空', 'sky', '하늘'), N('天上', 'in the sky', '하늘에'), N('填', 'to fill in', '채우다'), N('甜品', 'dessert', '디저트'), N('挑', 'to choose', '고르다')] }] },

  /* 190 */ { week: 190, title: g('Choose, adjust, naughty, adjust and revise, challenge, high jump', '고르다, 조절하다, 장난꾸러기의, 조정하다, 도전하다, 높이뛰기'), chapterTitle: '挑选',
    words: [W('挑选', 'tiāoxuǎn', 'to choose', '고르다', pos.verb), W('调', 'tiáo', 'to adjust', '조절하다', pos.verb), W('调皮', 'tiáopí', 'naughty', '장난꾸러기의', pos.adj), W('调整', 'tiáozhěng', 'to adjust', '조정하다', pos.verb), W('挑战', 'tiǎozhàn', 'to challenge', '도전하다', pos.verb), W('跳高', 'tiàogāo', 'high jump', '높이뛰기', pos.verb)],
    listen: [P('请帮我挑选一件衣服。', 'Qǐng bāng wǒ tiāoxuǎn yí jiàn yīfu.', 'Please help me choose a piece of clothing.', '옷 한 벌 고르는 것을 도와주세요.'), P('他很调皮。', 'Tā hěn tiáopí.', 'He is very naughty.', '그는 아주 장난꾸러기예요.')],
    builds: [build('He is trying to challenge himself.', '그는 자신에게 도전하려고 해요.', ['他', '想', '挑战', '自己', '。'], ['调整', '跳高'])],
    fill: fill(['请把空调温度', null, '到合适的状态。'], ['调整'], ['挑战', '调皮']),
    bubble: P('他参加了跳高比赛。', 'Tā cānjiā le tiàogāo bǐsài.', 'He took part in the high jump competition.', '그는 높이뛰기 대회에 참가했어요.'),
    dialogue: [A('你为什么要挑选这双鞋？', 'Nǐ wèishénme yào tiāoxuǎn zhè shuāng xié?', 'Why do you want to choose these shoes?', '왜 이 신발을 골라요?'), B('因为我要去挑战跳高。我的孩子很调皮，我想先挑选合适的鞋，再调整一下训练计划。', 'Yīnwèi wǒ yào qù tiǎozhàn tiàogāo. Wǒ de háizi hěn tiáopí, wǒ xiǎng xiān tiāoxuǎn héshì de xié, zài tiáozhěng yíxià xùnliàn jìhuà.', 'Because I want to take on the high jump challenge. My child is very naughty, so I want to choose suitable shoes first and then adjust the training plan a bit.', '높이뛰기에 도전하려고요. 우리 아이가 장난이 심해서, 먼저 맞는 신발을 고르고 훈련 계획도 조금 조정하려고 해요.')],
    q: g('What does B want to do first?', 'B는 먼저 무엇을 하려고 하나요?'),
    speaks: [speak(['我想挑战自己，跳得更高。'], 'Wǒ xiǎng tiǎozhàn zìjǐ, tiào de gèng gāo.', 'I want to challenge myself and jump higher.', '저 자신에게 도전해서 더 높이 뛰고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('挑选', 'to choose', '고르다'), N('调', 'to adjust', '조절하다'), N('调皮', 'naughty', '장난꾸러기의'), N('调整', 'to adjust', '조정하다'), N('挑战', 'to challenge', '도전하다'), N('跳高', 'high jump', '높이뛰기')] }] },
];
