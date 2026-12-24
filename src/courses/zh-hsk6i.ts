// HSK 6 exam prep, part I: lessons 81–90 (HSK 3.0 Level 6, words 4081–4140 in list order).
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

export const HSK6I: Lesson[] = [
  /* 81 */ { week: 81, title: g('Inspire, look after, solid, adviser, malfunction, turn', '고무하다, 돌보다, 고체, 고문, 고장, 꺾다'), chapterTitle: '鼓舞',
    words: [W('鼓舞', 'gǔwǔ', 'to inspire; to encourage', '고무하다', pos.verb), W('顾', 'gù', 'to look after; to attend to', '돌보다', pos.verb), W('固体', 'gùtǐ', 'solid', '고체'), W('顾问', 'gùwèn', 'adviser; consultant', '고문'), W('故障', 'gùzhàng', 'malfunction; breakdown', '고장'), W('拐', 'guǎi', 'to turn; to kidnap', '꺾다', pos.verb)],
    listen: [P('他的话鼓舞了大家。', 'Tā de huà gǔwǔ le dàjiā.', 'His words inspired everyone.', '그의 말이 모두를 고무했어요.'), P('这台机器出了故障。', 'Zhè tái jīqì chū le gùzhàng.', 'This machine broke down.', '이 기계가 고장 났어요.')],
    builds: [build('The machine broke down again.', '기계가 또 고장 났어요.', ['机器', '又', '出', '了', '故障', '。'], ['鼓舞', '固体'])],
    fill: fill(['我们请了一位专业的', null, '。'], ['顾问'], ['固体', '拐']),
    bubble: P('水变成了固体。', 'Shuǐ biàn chéng le gùtǐ.', 'Water turned into a solid.', '물이 고체가 되었어요.'),
    dialogue: [A('设备为什么停了？', 'Shèbèi wèishénme tíng le?', 'Why did the equipment stop?', '장비가 왜 멈췄어요?'), B('出了故障。顾问来看过，他说要先检查固体部件的温度。修好以后，大家都受到了鼓舞。', 'Chū le gùzhàng. Gùwèn lái kàn guo, tā shuō yào xiān jiǎnchá gùtǐ bùjiàn de wēndù. Xiū hǎo yǐhòu, dàjiā dōu shòudào le gǔwǔ.', 'It broke down. The adviser came to look at it, and he said we must first check the temperature of the solid parts. After it was fixed, everyone felt inspired.', '고장이 났어요. 고문이 와서 보고는 고체 부품의 온도를 먼저 확인해야 한다고 했어요. 고친 뒤에 다들 힘을 얻었어요.')],
    q: g('What did the adviser suggest?', '고문은 무엇을 제안했나요?'),
    speaks: [speak(['请你顾一下这件事。'], 'Qǐng nǐ gù yíxià zhè jiàn shì.', 'Please look after this matter.', '이 일을 맡아 봐 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('鼓舞', 'to inspire; to encourage', '고무하다'), N('顾', 'to look after; to attend to', '돌보다'), N('固体', 'solid', '고체'), N('顾问', 'adviser; consultant', '고문'), N('故障', 'malfunction; breakdown', '고장'), N('拐', 'to turn; to kidnap', '꺾다')] }] },

  /* 82 */ { week: 82, title: g('Turn a corner, official, care, government, tour, show concern', '모퉁이를 돌다, 관리, 아껴 주다, 공식의, 관광하다, 보살피다'), chapterTitle: '拐弯',
    words: [W('拐弯', 'guǎiwān', 'to turn a corner', '모퉁이를 돌다', pos.verb), W('官', 'guān', 'government official; officer', '관리'), W('关爱', 'guān’ài', 'to show concern and care for', '아껴 주다', pos.verb), W('官方', 'guānfāng', 'the government; official', '공식의', pos.adj), W('观光', 'guānguāng', 'to tour; to go sightseeing', '관광하다', pos.verb), W('关怀', 'guānhuái', 'to show care for', '보살피다', pos.verb)],
    listen: [P('请在前面拐弯。', 'Qǐng zài qiánmiàn guǎiwān.', 'Please turn at the corner ahead.', '앞에서 모퉁이를 도세요.'), P('官方公布了新的数据。', 'Guānfāng gōngbù le xīn de shùjù.', 'The government announced new data.', '공식 기관이 새 데이터를 발표했어요.')],
    builds: [build('We went sightseeing in the city.', '우리는 도시를 관광했어요.', ['我们', '在', '城市', '里', '观光', '了', '。'], ['官', '关爱'])],
    fill: fill(['老师对学生很', null, '。'], ['关爱'], ['拐弯', '观光']),
    bubble: P('他是一位当地的官。', 'Tā shì yí wèi dāngdì de guān.', 'He is a local official.', '그는 지역의 관리예요.'),
    dialogue: [A('你们这次去哪儿了？', 'Nǐmen zhè cì qù nǎr le?', 'Where did you go this time?', '이번에는 어디 다녀왔어요?'), B('我们去观光了。在一个地方拐弯时，一位官方人员热情地帮助我们。他的关怀让我很感动。', 'Wǒmen qù guānguāng le. Zài yí ge dìfang guǎiwān shí, yí wèi guānfāng rényuán rèqíng de bāngzhù wǒmen. Tā de guānhuái ràng wǒ hěn gǎndòng.', 'We went sightseeing. When we turned a corner in one place, an official person kindly helped us. His care touched me deeply.', '관광을 다녀왔어요. 한 곳에서 모퉁이를 도는데 공무원이 친절하게 도와줬어요. 그의 배려에 감동했어요.')],
    q: g('Who helped them?', '누가 그들을 도왔나요?'),
    speaks: [speak(['请在路口拐弯。'], 'Qǐng zài lùkǒu guǎiwān.', 'Please turn at the intersection.', '교차로에서 우회전하세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('拐弯', 'to turn a corner', '모퉁이를 돌다'), N('官', 'government official; officer', '관리'), N('关爱', 'to show concern and care for', '아껴 주다'), N('官方', 'the government; official', '공식의'), N('观光', 'to tour; to go sightseeing', '관광하다'), N('关怀', 'to show care for', '보살피다')] }] },

  /* 83 */ { week: 83, title: g('Relate, appreciate, official, pipeline, can, vast', '연관되다, 감상하다, 관리, 관로, 통, 넓은'), chapterTitle: '关联',
    words: [W('关联', 'guānlián', 'to be related; to be connected', '연관되다', pos.verb), W('观赏', 'guānshǎng', 'to enjoy the sight of; to admire', '감상하다', pos.verb), W('官员', 'guānyuán', 'official (in government or an organization)', '관리'), W('管道', 'guǎndào', 'pipeline; channel', '관로'), W('罐', 'guàn', 'can; jar', '통'), W('广阔', 'guǎngkuò', 'wide; vast', '넓은', pos.adj)],
    listen: [P('这两件事有关联。', 'Zhè liǎng jiàn shì yǒu guānlián.', 'These two matters are related.', '이 두 일은 연관이 있어요.'), P('草原非常广阔。', 'Cǎoyuán fēicháng guǎngkuò.', 'The grassland is very vast.', '초원은 아주 넓어요.')],
    builds: [build('The sea is very vast.', '바다는 아주 넓어요.', ['大海', '很', '广阔', '。'], ['罐', '管道'])],
    fill: fill(['这条', null, '很长。'], ['管道'], ['罐', '观赏']),
    bubble: P('这个罐子很漂亮。', 'Zhège guànzi hěn piàoliang.', 'This jar is very pretty.', '이 통은 아주 예뻐요.'),
    dialogue: [A('这些资料和那个项目有关系吗？', 'Zhèxiē zīliào hé nàge xiàngmù yǒu guānxi ma?', 'Are these materials related to that project?', '이 자료들은 그 프로젝트와 관계가 있어요?'), B('有关联。官员已经同意了管道的建设方案。我们准备去广阔的地区检查施工，大家也可以去观赏一下沿途的风景。', 'Yǒu guānlián. Guānyuán yǐjīng tóngyì le guǎndào de jiànshè fāng’àn. Wǒmen zhǔnbèi qù guǎngkuò de dìqū jiǎnchá shīgōng, dàjiā yě kěyǐ qù guānshǎng yíxià yánlù de fēngjǐng.', 'Yes, they are related. The officials have already agreed to the pipeline construction plan. We are going to inspect the construction in a vast area, and everyone can also enjoy the scenery along the way.', '관련이 있어요. 관리들이 관로 건설안에 이미 동의했어요. 넓은 지역의 공사를 점검하러 가는데, 가는 길의 풍경도 감상할 수 있을 거예요.')],
    q: g('What did the official agree to?', '관리는 무엇에 동의했나요?'),
    speaks: [speak(['这个方案与我们有关联。'], 'Zhège fāng’àn yǔ wǒmen yǒu guānlián.', 'This plan is related to us.', '이 방안은 우리와 관련이 있어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('关联', 'to be related; to be connected', '연관되다'), N('观赏', 'to enjoy the sight of; to admire', '감상하다'), N('官员', 'official (in government or an organization)', '관리'), N('管道', 'pipeline; channel', '관로'), N('罐', 'can; jar', '통'), N('广阔', 'wide; vast', '넓은')] }] },

  /* 84 */ { week: 84, title: g('Return, standard, plan, give back, rule, track', '돌아가다, 표준의, 계획, 반환하다, 규칙, 궤도'), chapterTitle: '归',
    words: [W('归', 'guī', 'to return; to belong to', '돌아가다', pos.verb), W('规范', 'guīfàn', 'standard; to regulate', '표준의', pos.adj), W('规划', 'guīhuà', 'plan; to plan', '계획', pos.verb), W('归还', 'guīhuán', 'to return something; to give back', '반환하다', pos.verb), W('规矩', 'guīju', 'rule; custom', '규칙'), W('轨道', 'guǐdào', 'track; orbit', '궤도')],
    listen: [P('这笔钱归公司所有。', 'Zhè bǐ qián guī gōngsī suǒyǒu.', 'This money belongs to the company.', '이 돈은 회사의 것이에요.'), P('请按时归还图书。', 'Qǐng ànshí guīhuán túshū.', 'Please return the books on time.', '책은 제때 반환해 주세요.')],
    builds: [build('Please follow the rules.', '규칙을 따라 주세요.', ['请', '遵守', '规矩', '。'], ['规划', '轨道'])],
    fill: fill(['这份文件的格式很', null, '。'], ['规范'], ['规划', '轨道']),
    bubble: P('卫星进入了预定的轨道。', 'Wèixīng jìnrù le yùdìng de guǐdào.', 'The satellite entered its planned orbit.', '위성이 예정된 궤도에 들어갔어요.'),
    dialogue: [A('这个城市的建设规划是什么？', 'Zhège chéngshì de jiànshè guīhuà shì shénme?', 'What is the city’s construction plan?', '이 도시의 건설 계획은 무엇인가요?'), B('规划很规范。先要把借用的设备归还给原单位，然后按规矩审批。轨道项目就按这个顺序推进。', 'Guīhuà hěn guīfàn. Xiān yào bǎ jièyòng de shèbèi guīhuán gěi yuán dānwèi, ránhòu àn guīju shěnpī. Guǐdào xiàngmù jiù àn zhège shùnxù tuījìn.', 'The plan is very standard. First the borrowed equipment must be returned to the original unit, then it goes through approval according to the rules. The track project will move forward in this order.', '계획은 아주 체계적이에요. 먼저 빌린 장비를 원래 소속 기관에 반환하고, 규정에 따라 승인을 받아요. 궤도 사업도 이 순서대로 진행해요.')],
    q: g('What must be returned first?', '먼저 무엇을 반환해야 하나요?'),
    speaks: [speak(['请把书归还。'], 'Qǐng bǎ shū guīhuán.', 'Please return the book.', '책을 반납해 주세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('归', 'to return; to belong to', '돌아가다'), N('规范', 'standard; to regulate', '표준의'), N('规划', 'plan; to plan', '계획'), N('归还', 'to return something; to give back', '반환하다'), N('规矩', 'rule; custom', '규칙'), N('轨道', 'track; orbit', '궤도')] }] },

  /* 85 */ { week: 85, title: g('Kneel, precious, stick, national treasure, domestic, national anthem', '무릎을 꿇다, 귀중한, 막대기, 국보, 국산의, 국가'), chapterTitle: '跪',
    words: [W('跪', 'guì', 'to kneel', '무릎을 꿇다', pos.verb), W('贵重', 'guìzhòng', 'precious', '귀중한', pos.adj), W('棍', 'gùn', 'stick; rod', '막대기'), W('国宝', 'guóbǎo', 'national treasure', '국보'), W('国产', 'guóchǎn', 'domestically produced', '국산의', pos.adj), W('国歌', 'guógē', 'national anthem', '국가')],
    listen: [P('他跪在地上哭。', 'Tā guì zài dì shàng kū.', 'He knelt on the ground and cried.', '그는 바닥에 무릎을 꿇고 울었어요.'), P('这首国歌很有名。', 'Zhè shǒu guógē hěn yǒumíng.', 'This national anthem is very famous.', '이 국가는 아주 유명해요.')],
    builds: [build('This is a precious gift.', '이것은 귀중한 선물이에요.', ['这是', '一份', '贵重', '的', '礼物', '。'], ['国宝', '棍'])],
    fill: fill(['这件文物是', null, '。'], ['国宝'], ['国产', '棍']),
    bubble: P('这是国产的手机。', 'Zhè shì guóchǎn de shǒujī.', 'This is a domestically made phone.', '이것은 국산 휴대폰이에요.'),
    dialogue: [A('这个展品为什么放在最中间？', 'Zhège zhǎnpǐn wèishénme fàng zài zuì zhōngjiān?', 'Why is this exhibit placed in the middle?', '이 전시품은 왜 가장 가운데 놓였어요?'), B('因为它是国宝，很贵重。展厅里还有国产的木棍和乐器。开幕前，大家会先唱国歌。', 'Yīnwèi tā shì guóbǎo, hěn guìzhòng. Zhǎntīng lǐ hái yǒu guóchǎn de mùgùn hé yuèqì. Kāimù qián, dàjiā huì xiān chàng guógē.', 'Because it is a national treasure and very precious. The exhibition hall also has domestic wooden sticks and instruments. Before the opening, everyone will sing the national anthem first.', '국보이고 아주 귀중하기 때문이에요. 전시장에는 국산 나무 막대와 악기도 있어요. 개막 전에 다 같이 국가를 부를 거예요.')],
    q: g('What is the exhibit?', '이 전시품은 무엇인가요?'),
    speaks: [speak(['这把棍子很结实。'], 'Zhè bǎ gùnzi hěn jiēshi.', 'This stick is very sturdy.', '이 막대기는 아주 튼튼해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('跪', 'to kneel', '무릎을 꿇다'), N('贵重', 'precious', '귀중한'), N('棍', 'stick; rod', '막대기'), N('国宝', 'national treasure', '국보'), N('国产', 'domestically produced', '국산의'), N('国歌', 'national anthem', '국가')] }] },

  /* 86 */ { week: 86, title: g('National flag, national conditions, king, transition, afterward, out of date', '국기, 국정, 국왕, 과도기, 이후, 시대에 뒤떨어진'), chapterTitle: '国旗',
    words: [W('国旗', 'guóqí', 'national flag', '국기'), W('国情', 'guóqíng', 'national conditions', '국정'), W('国王', 'guówáng', 'king', '국왕'), W('过渡', 'guòdù', 'to transition; to pass through an interim stage', '과도기를 거치다', pos.verb), W('过后', 'guòhòu', 'afterward; later', '이후', pos.adv), W('过时', 'guòshí', 'to be out of date', '시대에 뒤떨어진', pos.adj)],
    listen: [P('操场上升起了国旗。', 'Cāochǎng shàng shēngqǐ le guóqí.', 'The national flag was raised on the playground.', '운동장에 국기가 게양됐어요.'), P('这是一个国王的故事。', 'Zhè shì yí ge guówáng de gùshi.', 'This is a story about a king.', '이것은 한 국왕의 이야기예요.')],
    builds: [build('Our country’s situation is very special.', '우리나라의 국정은 아주 특별해요.', ['我们', '国家', '的', '国情', '很', '特别', '。'], ['国王', '过时'])],
    fill: fill(['这是一个', null, '阶段。'], ['过渡'], ['过后', '过时']),
    bubble: P('这件衣服已经过时了。', 'Zhè jiàn yīfu yǐjīng guòshí le.', 'This piece of clothing is already out of date.', '이 옷은 이미 유행이 지났어요.'),
    dialogue: [A('这套系统为什么不用了？', 'Zhè tào xìtǒng wèishénme bú yòng le?', 'Why is this system no longer used?', '이 시스템은 왜 안 쓰나요?'), B('它已经过时了。我们要过渡到新系统。过后，我们会根据国情再做调整，国旗图标也会一起更新。', 'Tā yǐjīng guòshí le. Wǒmen yào guòdù dào xīn xìtǒng. Guòhòu, wǒmen huì gēnjù guóqíng zài zuò tiáozhěng, guóqí túbiāo yě huì yìqǐ gēngxīn.', 'It is already out of date. We are going to transition to a new system. Afterward, we will adjust it again based on national conditions, and the national flag icon will be updated too.', '이미 시대에 뒤떨어졌어요. 새 시스템으로 옮겨 갈 거예요. 이후에 나라 여건에 맞게 다시 조정하고, 국기 아이콘도 함께 바꿀 거예요.')],
    q: g('What will happen afterward?', '이후에는 무엇을 하나요?'),
    speaks: [speak(['我们的国旗很漂亮。'], 'Wǒmen de guóqí hěn piàoliang.', 'Our national flag is very beautiful.', '우리 국기는 아주 아름다워요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('国旗', 'national flag', '국기'), N('国情', 'national conditions', '국정'), N('国王', 'king', '국왕'), N('过渡', 'to transition; to pass through an interim stage', '과도기를 거치다'), N('过后', 'afterward; later', '이후'), N('过时', 'to be out of date', '시대에 뒤떨어진')] }] },

  /* 87 */ { week: 87, title: g('At home and abroad, coast, elevation, sea surface, sea area, harm', '국내외, 해안, 해발, 해수면, 해역, 해치다'), chapterTitle: '海内外',
    words: [W('海内外', 'hǎinèiwài', 'at home and abroad', '국내외'), W('海岸', 'hǎi’àn', 'coast; seashore', '해안'), W('海拔', 'hǎibá', 'elevation; height above sea level', '해발'), W('海面', 'hǎimiàn', 'the surface of the sea', '해수면'), W('海域', 'hǎiyù', 'sea area; waters', '해역'), W('害', 'hài', 'harm; to do harm to', '해치다', pos.verb)],
    listen: [P('他在海内外都很有名。', 'Tā zài hǎinèiwài dōu hěn yǒumíng.', 'He is famous at home and abroad.', '그는 국내외에서 모두 유명해요.'), P('这座山的海拔很高。', 'Zhè zuò shān de hǎibá hěn gāo.', 'This mountain has a high elevation.', '이 산은 해발이 아주 높아요.')],
    builds: [build('The coast is very beautiful.', '해안이 아주 아름다워요.', ['海岸', '很', '美', '。'], ['海面', '害'])],
    fill: fill(['这片', null, '很危险。'], ['海域'], ['海岸', '海拔']),
    bubble: P('海面很平静。', 'Hǎimiàn hěn píngjìng.', 'The sea surface is calm.', '해수면이 아주 잔잔해요.'),
    dialogue: [A('你们的船队去哪个海域？', 'Nǐmen de chuánduì qù nǎge hǎiyù?', 'Which sea area is your fleet going to?', '선단은 어느 해역으로 가나요?'), B('我们去海岸附近的海域考察。海拔和海面的变化都要记录。这些数据对海内外的研究都有帮助，我们不想害了海洋环境。', 'Wǒmen qù hǎi’àn fùjìn de hǎiyù kǎochá. Hǎibá hé hǎimiàn de biànhuà dōu yào jìlù. Zhèxiē shùjù duì hǎinèiwài de yánjiū dōu yǒu bāngzhù, wǒmen bù xiǎng hài le hǎiyáng huánjìng.', 'We are going to survey the sea area near the coast. We must record changes in elevation and sea surface. These data help research at home and abroad, and we do not want to harm the marine environment.', '해안 근처 해역을 조사하러 가요. 해발과 해수면의 변화를 기록해야 해요. 이 자료는 국내외 연구에 도움이 되고, 우리는 해양 환경을 해치고 싶지 않아요.')],
    q: g('What will they record?', '그들은 무엇을 기록하나요?'),
    speaks: [speak(['这片海域很干净。'], 'Zhè piàn hǎiyù hěn gānjìng.', 'This sea area is very clean.', '이 해역은 아주 깨끗해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('海内外', 'at home and abroad', '국내외'), N('海岸', 'coast; seashore', '해안'), N('海拔', 'elevation; height above sea level', '해발'), N('海面', 'the surface of the sea', '해수면'), N('海域', 'sea area; waters', '해역'), N('害', 'harm; to do harm to', '해치다')] }] },

  /* 88 */ { week: 88, title: g('Severe winter, meaning, rare, drought, aviation, not at all', '혹한기, 의미, 드문, 가뭄 피해, 항공, 조금도 ~하지 않다'), chapterTitle: '寒冬',
    words: [W('寒冬', 'hándōng', 'severe winter; hard times', '혹한기'), W('含义', 'hányì', 'meaning; implication', '의미'), W('罕见', 'hǎnjiàn', 'rare; rarely seen', '드문', pos.adj), W('旱灾', 'hànzāi', 'drought', '가뭄 피해'), W('航空', 'hángkōng', 'aviation; air travel', '항공'), W('毫不', 'háobù', 'not at all; not in the least', '조금도 ~하지 않다', pos.adv)],
    listen: [P('寒冬已经过去了。', 'Hándōng yǐjīng guòqù le.', 'The harsh winter is over.', '혹한의 겨울이 끝났어요.'), P('这是一种罕见的动物。', 'Zhè shì yì zhǒng hǎnjiàn de dòngwù.', 'This is a rare animal.', '이것은 드문 동물이에요.')],
    builds: [build('He is not at all afraid.', '그는 조금도 두려워하지 않아요.', ['他', '毫不', '害怕', '。'], ['含义', '罕见'])],
    fill: fill(['这个词的', null, '很深。'], ['含义'], ['寒冬', '航空']),
    bubble: P('我们乘坐航空公司的飞机。', 'Wǒmen chéngzuò hángkōng gōngsī de fēijī.', 'We are flying on an airline’s plane.', '우리는 항공사 비행기를 타요.'),
    dialogue: [A('这次旱灾影响大吗？', 'Zhè cì hànzāi yǐngxiǎng dà ma?', 'Was the drought’s impact severe?', '이번 가뭄 피해가 큰가요?'), B('很大。寒冬也带来了压力。这个词的含义，就是指水资源非常罕见。我们毫不犹豫地调动了航空运输，把水运了过去。', 'Hěn dà. Hándōng yě dàilái le yālì. Zhège cí de hányì, jiù shì zhǐ shuǐ zīyuán fēicháng hǎnjiàn. Wǒmen háobù yóuyù de diàodòng le hángkōng yùnshū, bǎ shuǐ yùn le guòqù.', 'It is very serious. The harsh winter also added pressure. The meaning of this word is that water resources are extremely scarce. We did not hesitate at all, and moved air transport to carry water there.', '아주 심각해요. 혹한기에는 압박도 더해졌어요. 이 말의 의미는 물 자원이 매우 드물다는 거예요. 우리는 전혀 망설이지 않고 항공 수송을 동원해 물을 실어 날랐어요.')],
    q: g('How did they respond?', '그들은 어떻게 대응했나요?'),
    speaks: [speak(['这种现象很罕见。'], 'Zhè zhǒng xiànxiàng hěn hǎnjiàn.', 'This phenomenon is very rare.', '이런 현상은 아주 드물어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('寒冬', 'severe winter; hard times', '혹한기'), N('含义', 'meaning; implication', '의미'), N('罕见', 'rare; rarely seen', '드문'), N('旱灾', 'drought', '가뭄 피해'), N('航空', 'aviation; air travel', '항공'), N('毫不', 'not at all; not in the least', '조금도 ~하지 않다')] }] },

  /* 89 */ { week: 89, title: g('Without any, millimeter, milliliter, so very, goodwill, with great difficulty', '전혀 없다, 밀리미터, 밀리리터, 얼마나, 호감, 간신히'), chapterTitle: '毫无',
    words: [W('毫无', 'háo wú', 'without any; completely lacking', '전혀 없다', pos.adv), W('毫米', 'háomǐ', 'millimeter', '밀리미터'), W('毫升', 'háoshēng', 'milliliter', '밀리리터'), W('好不', 'hǎobù', 'how very; so', '얼마나', pos.adv), W('好感', 'hǎogǎn', 'good opinion; favorable impression', '호감'), W('好容易', 'hǎoróngyì', 'with great difficulty', '간신히', pos.adv)],
    listen: [P('他毫无经验。', 'Tā háo wú jīngyàn.', 'He has no experience at all.', '그는 경험이 전혀 없어요.'), P('他对我有好感。', 'Tā duì wǒ yǒu hǎogǎn.', 'He has a good impression of me.', '그는 나에게 호감을 가지고 있어요.')],
    builds: [build('Please measure it in millimeters.', '밀리미터로 재 주세요.', ['请', '用', '毫米', '量', '一下', '。'], ['毫升', '好感'])],
    fill: fill(['这瓶药有五十', null, '。'], ['毫升'], ['毫米', '好感']),
    bubble: P('他好容易才找到了工作。', 'Tā hǎoróngyì cái zhǎodào le gōngzuò.', 'He finally found a job after a lot of trouble.', '그는 간신히 일자리를 찾았어요.'),
    dialogue: [A('你们的新产品怎么样？', 'Nǐmen de xīn chǎnpǐn zěnmeyàng?', 'How is your new product?', '신제품은 어때요?'), B('毫无问题，大家都很有好感。虽然好容易才做成，但每一瓶都是按毫升精确配的。好不容易的成功，真让人高兴。', 'Háo wú wèntí, dàjiā dōu hěn yǒu hǎogǎn. Suīrán hǎoróngyì cái zuòchéng, dàn měi yì píng dōu shì àn háoshēng jīngquè pèi de. Hǎobù róngyì de chénggōng, zhēn ràng rén gāoxìng.', 'There is no problem at all, and everyone has a good impression of it. Although it was hard to finish, every bottle is mixed precisely by the milliliter. This hard-won success really makes people happy.', '전혀 문제가 없고 다들 좋게 생각해요. 간신히 완성했지만 한 병 한 병을 밀리리터 단위로 정확히 배합했어요. 어렵게 얻은 성공이라 정말 기뻐요.')],
    q: g('How is the product measured?', '제품은 어떻게 계량하나요?'),
    speaks: [speak(['这份资料毫无错误。'], 'Zhè fèn zīliào háo wú cuòwù.', 'This material has no errors at all.', '이 자료에는 오류가 전혀 없어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('毫无', 'without any; completely lacking', '전혀 없다'), N('毫米', 'millimeter', '밀리미터'), N('毫升', 'milliliter', '밀리리터'), N('好不', 'how very; so', '얼마나'), N('好感', 'good opinion; favorable impression', '호감'), N('好容易', 'with great difficulty', '간신히')] }] },

  /* 90 */ { week: 90, title: g('Hospitable, studious, call on, merge, synthesize, peace', '손님 접대를 좋아하는, 배우기를 좋아하는, 호소하다, 합병하다, 합성하다, 평화'), chapterTitle: '好客',
    words: [W('好客', 'hàokè', 'hospitable', '손님 접대를 좋아하는', pos.adj), W('好学', 'hàoxué', 'to be eager to learn; studious', '배우기를 좋아하는', pos.adj), W('号召', 'hàozhào', 'to call on (people to act)', '호소하다', pos.verb), W('合并', 'hébìng', 'to merge; to combine', '합병하다', pos.verb), W('合成', 'héchéng', 'to combine into one; to synthesize', '합성하다', pos.verb), W('和平', 'hépíng', 'peace', '평화')],
    listen: [P('这里的人很好客。', 'Zhèli de rén hěn hàokè.', 'The people here are very hospitable.', '이곳 사람들은 손님 접대를 아주 잘해요.'), P('他号召大家节约用水。', 'Tā hàozhào dàjiā jiéyuē yòngshuǐ.', 'He called on everyone to save water.', '그는 모두에게 물을 아끼자고 호소했어요.')],
    builds: [build('We all want peace.', '우리는 모두 평화를 원해요.', ['我们', '都', '希望', '和平', '。'], ['合并', '好学'])],
    fill: fill(['两家公司决定', null, '。'], ['合并'], ['合成', '号召']),
    bubble: P('他是一个好学的学生。', 'Tā shì yí ge hàoxué de xuésheng.', 'He is a studious student.', '그는 배우기를 좋아하는 학생이에요.'),
    dialogue: [A('你们为什么要合并？', 'Nǐmen wèishénme yào hébìng?', 'Why are you merging?', '왜 합치려고 해요?'), B('这样可以合成一个更强的团队。大家都愿意为和平和发展努力。好客的老板也号召员工一起参与。', 'Zhèyàng kěyǐ héchéng yí ge gèng qiáng de tuánduì. Dàjiā dōu yuànyì wèi hépíng hé fāzhǎn nǔlì. Hàokè de lǎobǎn yě hàozhào yuángōng yìqǐ cānyù.', 'This way we can form one stronger team. Everyone is willing to work for peace and development. The hospitable boss also calls on employees to take part together.', '이렇게 하면 더 강한 팀을 만들 수 있어요. 다들 평화와 발전을 위해 노력하려고 해요. 손님 접대를 좋아하는 사장님도 직원들이 함께 참여하자고 호소하고 있어요.')],
    q: g('What does the boss call for?', '사장님은 무엇을 호소하나요?'),
    speaks: [speak(['我们应该保护和平。'], 'Wǒmen yīnggāi bǎohù hépíng.', 'We should protect peace.', '우리는 평화를 지켜야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('好客', 'hospitable', '손님 접대를 좋아하는'), N('好学', 'to be eager to learn; studious', '배우기를 좋아하는'), N('号召', 'to call on (people to act)', '호소하다'), N('合并', 'to merge; to combine', '합병하다'), N('合成', 'to combine into one; to synthesize', '합성하다'), N('和平', 'peace', '평화')] }] },
];
