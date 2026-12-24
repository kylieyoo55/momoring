// HSK 6 exam prep, part B: lessons 11–20 (HSK 3.0 Level 6, words 3661–3720 in list order).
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

export const HSK6B: Lesson[] = [
  /* 11 */ { week: 11, title: g('Virus, broadcast, sow, exposition, weak, neck', '바이러스, 방송하다, 파종하다, 박람회, 취약한, 목'), chapterTitle: '病毒',
    words: [W('病毒', 'bìngdú', 'virus', '바이러스'), W('播', 'bō', 'to broadcast; to sow', '방송하다, 뿌리다', pos.verb), W('播种', 'bōzhǒng', 'to sow seeds', '파종하다', pos.verb), W('博览会', 'bólǎnhuì', 'exposition; international fair', '박람회'), W('薄弱', 'bóruò', 'weak; vulnerable', '취약한', pos.adj), W('脖子', 'bózi', 'neck', '목')],
    listen: [P('这种病毒传播得很快。', 'Zhè zhǒng bìngdú chuánbō de hěn kuài.', 'This virus spreads very fast.', '이 바이러스는 아주 빨리 퍼져요.'), P('农民在春天播种。', 'Nóngmín zài chūntiān bōzhǒng.', 'Farmers sow seeds in spring.', '농부들은 봄에 씨를 뿌려요.')],
    builds: [build('The computer has a virus.', '컴퓨터에 바이러스가 있어요.', ['电脑', '有', '病毒', '。'], ['博览会', '脖子'])],
    fill: fill(['这次', null, '上展出了很多新产品。'], ['博览会'], ['薄弱', '脖子']),
    bubble: P('我们的防守很薄弱。', 'Wǒmen de fángshǒu hěn bóruò.', 'Our defense is weak.', '우리의 수비는 취약해요.'),
    dialogue: [A('你的电脑为什么变慢了？', 'Nǐ de diànnǎo wèishénme biàn màn le?', 'Why has your computer slowed down?', '컴퓨터가 왜 느려졌어요?'), B('可能中了病毒。我下载的软件有问题，安全防护很薄弱。我下午要去博览会，所以先修一修。', 'Kěnéng zhòng le bìngdú. Wǒ xiàzài de ruǎnjiàn yǒu wèntí, ānquán fánghù hěn bóruò. Wǒ xiàwǔ yào qù bólǎnhuì, suǒyǐ xiān xiū yi xiū.', 'It may have a virus. The software I downloaded has a problem, and my security protection is weak. I am going to the expo this afternoon, so I will fix it first.', '바이러스에 걸린 것 같아요. 내려받은 소프트웨어에 문제가 있고 보안이 약해요. 오후에 박람회에 가야 해서 먼저 고칠게요.')],
    q: g('Why is B fixing the computer first?', 'B는 왜 컴퓨터를 먼저 고치나요?'),
    speaks: [speak(['我的脖子有点疼。'], 'Wǒ de bózi yǒudiǎn téng.', 'My neck hurts a little.', '목이 조금 아파요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('病毒', 'virus', '바이러스'), N('播', 'to broadcast; to sow', '방송하다, 뿌리다'), N('播种', 'to sow seeds', '파종하다'), N('博览会', 'exposition; international fair', '박람회'), N('薄弱', 'weak; vulnerable', '취약한'), N('脖子', 'neck', '목')] }] },

  /* 12 */ { week: 12, title: g('Impatient, disregard, unexpectedly, unwell, not go so far as, supplement', '참을성 없는, 무시하다, 뜻밖에, 몸이 불편한, 그 정도까지는 아니다, 보충하다'), chapterTitle: '不耐烦',
    words: [W('不耐烦', 'bú nàifán', 'impatient', '참을성 없는', pos.adj), W('不顾', 'búgù', 'to disregard', '무시하다', pos.verb), W('不料', 'búliào', 'unexpectedly', '뜻밖에', pos.conj), W('不适', 'búshì', 'unwell; uncomfortable', '몸이 불편한', pos.adj), W('不至于', 'búzhìyú', 'not go so far as to', '그 정도까지는 아니다', pos.verb), W('补', 'bǔ', 'to supplement; to make up for', '보충하다', pos.verb)],
    listen: [P('他等得不耐烦了。', 'Tā děng de bú nàifán le.', 'He has grown impatient waiting.', '그는 기다리다 지쳐 짜증이 났어요.'), P('不料，天下起了大雨。', 'Búliào, tiān xià qǐ le dà yǔ.', 'To our surprise, it started pouring.', '뜻밖에도 큰비가 쏟아졌어요.')],
    builds: [build('He ignored everyone’s objections.', '그는 모두의 반대를 무시했어요.', ['他', '不顾', '大家', '的', '反对', '。'], ['不适', '补'])],
    fill: fill(['我今天身体有点', null, '，想早点休息。'], ['不适'], ['不料', '补']),
    bubble: P('我补了一份材料。', 'Wǒ bǔ le yí fèn cáiliào.', 'I supplemented one set of materials.', '자료를 하나 보충했어요.'),
    dialogue: [A('你的报告怎么还没交？', 'Nǐ de bàogào zěnme hái méi jiāo?', 'Why haven’t you handed in your report yet?', '보고서를 왜 아직 안 냈어요?'), B('我身体不适，昨天没写完。不过不至于太晚，我今天下班前一定补交。', 'Wǒ shēntǐ búshì, zuótiān méi xiě wán. Búguò bú zhìyú tài wǎn, wǒ jīntiān xiàbān qián yídìng bǔjiāo.', 'I was unwell and did not finish it yesterday. But it will not be too late. I will definitely submit the missing part before I leave work today.', '몸이 안 좋아서 어제 다 못 썼어요. 그래도 많이 늦지는 않을 거예요. 오늘 퇴근 전에 꼭 보충해서 낼게요.')],
    q: g('When will B submit the report?', 'B는 보고서를 언제 제출하나요?'),
    speaks: [speak(['请不要不耐烦，我马上来。'], 'Qǐng bú yào bú nàifán, wǒ mǎshàng lái.', 'Please don’t be impatient, I’m coming right away.', '조급해하지 마세요, 바로 갈게요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('不耐烦', 'impatient', '참을성 없는'), N('不顾', 'to disregard', '무시하다'), N('不料', 'unexpectedly', '뜻밖에'), N('不适', 'unwell; uncomfortable', '몸이 불편한'), N('不至于', 'not go so far as to', '그 정도까지는 아니다'), N('补', 'to supplement; to make up for', '보충하다')] }] },

  /* 13 */ { week: 13, title: g('Catch, compensate, make up a class, subsidy, tutoring, cloth', '잡다, 보상하다, 보충 수업을 하다, 보조금, 보충 수업, 천'), chapterTitle: '捕',
    words: [W('捕', 'bǔ', 'to capture; to catch', '잡다', pos.verb), W('补偿', 'bǔcháng', 'to compensate', '보상하다', pos.verb), W('补课', 'bǔkè', 'to make up a missed class', '보충 수업을 하다', pos.verb), W('补贴', 'bǔtiē', 'subsidy; to subsidize', '보조금', pos.noun), W('补习', 'bǔxí', 'to take extra lessons', '보충 수업을 받다', pos.verb), W('布', 'bù', 'cloth; fabric', '천', pos.noun)],
    listen: [P('警察捕到了小偷。', 'Jǐngchá bǔ dào le xiǎotōu.', 'The police caught the thief.', '경찰이 도둑을 잡았어요.'), P('他每周去补习英语。', 'Tā měi zhōu qù bǔxí Yīngyǔ.', 'He goes to extra English lessons every week.', '그는 매주 영어 보충 수업을 들으러 가요.')],
    builds: [build('The company will compensate the workers.', '회사는 직원들에게 보상할 거예요.', ['公司', '会', '补偿', '员工', '。'], ['捕', '布'])],
    fill: fill(['这次活动有', null, '，每人可以领取。'], ['补贴'], ['布', '补课']),
    bubble: P('这块布很软。', 'Zhè kuài bù hěn ruǎn.', 'This piece of cloth is very soft.', '이 천은 아주 부드러워요.'),
    dialogue: [A('你下午为什么要补课？', 'Nǐ xiàwǔ wèishénme yào bǔkè?', 'Why do you need to make up a class this afternoon?', '오후에 왜 보충 수업을 해야 해요?'), B('我上周没去，老师说要补课。学校还有补习班，但我不想去补习，我希望把这次的成绩补上。', 'Wǒ shàng zhōu méi qù, lǎoshī shuō yào bǔkè. Xuéxiào hái yǒu bǔxíbān, dàn wǒ bù xiǎng qù bǔxí, wǒ xīwàng bǎ zhè cì de chéngjì bǔ shàng.', 'I missed it last week, and the teacher said I need to make up the class. The school also has extra classes, but I don’t want to take them. I hope to make up for this result.', '지난주에 빠져서 선생님이 보충 수업을 하라고 하셨어요. 학교에 보충반도 있지만 듣고 싶지 않아요. 이번 성적을 만회하고 싶어요.')],
    q: g('Why does B need to make up the class?', 'B는 왜 보충 수업을 해야 하나요?'),
    speaks: [speak(['我们要补偿他的损失。'], 'Wǒmen yào bǔcháng tā de sǔnshī.', 'We must compensate him for his losses.', '우리는 그의 손실을 보상해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('捕', 'to capture; to catch', '잡다'), N('补偿', 'to compensate', '보상하다'), N('补课', 'to make up a missed class', '보충 수업을 하다'), N('补贴', 'subsidy; to subsidize', '보조금'), N('补习', 'to take extra lessons', '보충 수업을 받다'), N('布', 'cloth; fabric', '천')] }] },

  /* 14 */ { week: 14, title: g('Uneasy, never, unsuccessful, cannot but, army, cannot help', '불안한, 여태껏 ~한 적 없다, 성사되지 않다, ~하지 않을 수 없다, 군대, 참을 수 없다'), chapterTitle: '不安',
    words: [W('不安', 'bù’ān', 'uneasy; worried', '불안한', pos.adj), W('不曾', 'bùcéng', 'has never', '여태껏 ~한 적 없다', pos.adv), W('不成', 'bùchéng', 'to not work out', '성사되지 않다', pos.verb), W('不得', 'bùdé', 'must not; cannot', '~하지 않을 수 없다', pos.verb), W('部队', 'bùduì', 'army; armed forces', '군대'), W('不禁', 'bùjīn', 'cannot help; cannot refrain from', '참을 수 없다', pos.adv)],
    listen: [P('他看起来很不安。', 'Tā kànqǐlái hěn bù’ān.', 'He looks very uneasy.', '그는 아주 불안해 보여요.'), P('我不禁笑了起来。', 'Wǒ bùjīn xiào le qǐlái.', 'I couldn’t help laughing.', '나도 모르게 웃음이 났어요.')],
    builds: [build('I can’t help worrying about her.', '나는 그녀가 걱정되는 걸 참을 수 없어요.', ['我', '不禁', '为她', '担心', '。'], ['不安', '部队'])],
    fill: fill(['他所在的', null, '去了前线。'], ['部队'], ['不安', '不曾']),
    bubble: P('他从来不曾撒谎。', 'Tā cónglái bùcéng sāhuǎng.', 'He has never told a lie.', '그는 한 번도 거짓말을 한 적이 없어요.'),
    dialogue: [A('你昨晚睡得怎么样？', 'Nǐ zuówǎn shuì de zěnmeyàng?', 'How did you sleep last night?', '어젯밤 잘 주무셨어요?'), B('不太好，我一直很不安。我曾经在部队工作过，以前从不曾这样。事情要是不成，我会慢慢处理。', 'Bú tài hǎo, wǒ yìzhí hěn bù’ān. Wǒ céngjīng zài bùduì gōngzuò guo, yǐqián cóng bùcéng zhèyàng. Shìqing yàoshi bùchéng, wǒ huì mànmàn chǔlǐ.', 'Not very well, I have been uneasy all along. I used to work in the army, but I have never been like this before. If things do not work out, I will handle them slowly.', '별로 못 잤어요. 계속 불안했어요. 예전에 군대에서 일한 적이 있지만 이런 적은 없었어요. 일이 잘 안 되면 천천히 처리할게요.')],
    q: g('How did B sleep?', 'B는 어떻게 잤나요?'),
    speaks: [speak(['我现在不得不离开。'], 'Wǒ xiànzài bùdébù líkāi.', 'I have no choice but to leave now.', '지금 떠날 수밖에 없어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('不安', 'uneasy; worried', '불안한'), N('不曾', 'has never', '여태껏 ~한 적 없다'), N('不成', 'to not work out', '성사되지 않다'), N('不得', 'must not; cannot', '~하지 않을 수 없다'), N('部队', 'army; armed forces', '군대'), N('不禁', 'cannot help; cannot refrain from', '참을 수 없다')] }] },

  /* 15 */ { week: 15, title: g('From time to time, part, not allowed, not suitable, endlessly, arrange', '때때로, 부위, 허용되지 않다, 적합하지 않다, 끝없이, 배치하다'), chapterTitle: '不时',
    words: [W('不时', 'bùshí', 'now and then', '때때로', pos.adv), W('部位', 'bùwèi', 'part; position', '부위', pos.noun), W('不许', 'bùxǔ', 'to not allow', '허용되지 않다', pos.verb), W('不宜', 'bùyí', 'unsuitable', '적합하지 않다', pos.verb), W('不已', 'bùyǐ', 'endlessly', '끝없이', pos.adv), W('布置', 'bùzhì', 'to arrange; to decorate', '배치하다, 꾸미다', pos.verb)],
    listen: [P('天气不时会下雨。', 'Tiānqì bùshí huì xià yǔ.', 'It rains from time to time.', '날씨가 때때로 비가 와요.'), P('这里不许吸烟。', 'Zhèli bù xǔ xīyān.', 'Smoking is not allowed here.', '이곳에서는 흡연이 허용되지 않아요.')],
    builds: [build('Smoking is not allowed here.', '여기서 흡연은 허용되지 않아요.', ['这里', '不许', '吸烟', '。'], ['布置', '部位'])],
    fill: fill(['请把房间', null, '得漂亮一点。'], ['布置'], ['部位', '不宜']),
    bubble: P('这个部位需要休息。', 'Zhège bùwèi xūyào xiūxi.', 'This body part needs rest.', '이 부위는 쉬어야 해요.'),
    dialogue: [A('你的腿怎么了？', 'Nǐ de tuǐ zěnme le?', 'What happened to your leg?', '다리가 왜 그래요?'), B('受伤的部位不宜运动，医生不许我跑步。我在家休息，焦急不已，但是我不时地想出去。', 'Shòushāng de bùwèi bùyí yùndòng, yīshēng bù xǔ wǒ pǎobù. Wǒ zài jiā xiūxi, jiāojí bùyǐ, dànshì wǒ bùshí de xiǎng chūqù.', 'The injured area is not suitable for exercise, and the doctor does not let me run. I am resting at home and feeling anxious endlessly, but from time to time I want to go out.', '다친 부위라 운동하면 안 되고 의사 선생님이 달리기를 허락하지 않으셨어요. 집에서 쉬는데 마음이 끝없이 초조해요. 가끔은 나가고 싶어요.')],
    q: g('What is B not allowed to do?', 'B는 무엇을 하면 안 되나요?'),
    speaks: [speak(['我们要布置好会场。'], 'Wǒmen yào bùzhì hǎo huìchǎng.', 'We must set up the venue well.', '우리는 행사장을 잘 꾸며야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('不时', 'now and then', '때때로'), N('部位', 'part; position', '부위'), N('不许', 'to not allow', '허용되지 않다'), N('不宜', 'unsuitable', '적합하지 않다'), N('不已', 'endlessly', '끝없이'), N('布置', 'to arrange; to decorate', '배치하다, 꾸미다')] }] },

  /* 16 */ { week: 16, title: g('More than, steps, guess, property, wealth, talent', '~에 그치지 않다, 단계, 추측하다, 재산, 부, 재능'), chapterTitle: '不止',
    words: [W('不止', 'bùzhǐ', 'more than; not limited to', '~에 그치지 않다', pos.verb), W('步骤', 'bùzhòu', 'procedure; step', '단계', pos.noun), W('猜测', 'cāicè', 'to guess; to conjecture', '추측하다', pos.verb), W('财产', 'cáichǎn', 'property; assets', '재산'), W('财富', 'cáifù', 'wealth; riches', '부, 재산'), W('才华', 'cáihuá', 'talent', '재능')],
    listen: [P('他的钱不止这些。', 'Tā de qián bùzhǐ zhèxiē.', 'He has more money than this.', '그의 돈은 이것보다 많아요.'), P('我们按步骤做。', 'Wǒmen àn bùzhòu zuò.', 'We do it step by step.', '우리는 단계에 따라 해요.')],
    builds: [build('He has more than one talent.', '그에게는 재능이 하나 이상 있어요.', ['他的才华', '不止', '一种', '。'], ['猜测', '财产'])],
    fill: fill(['这个数字是我的', null, '，不一定准确。'], ['猜测'], ['财产', '步骤']),
    bubble: P('这份财富是他努力赚来的。', 'Zhè fèn cáifù shì tā nǔlì zhuàn lái de.', 'This wealth was earned through his hard work.', '이 재산은 그가 노력해서 번 거예요.'),
    dialogue: [A('你们的财产是怎么分的？', 'Nǐmen de cáichǎn shì zěnme fēn de?', 'How did you divide your property?', '재산은 어떻게 나누셨어요?'), B('我们按步骤来，先算房子，再算存款。他的才华很高，但我不想猜测他的心意。财富不是最重要的。', 'Wǒmen àn bùzhòu lái, xiān suàn fángzi, zài suàn cúnkuǎn. Tā de cáihuá hěn gāo, dàn wǒ bù xiǎng cāicè tā de xīnyì. Cáifù bú shì zuì zhòngyào de.', 'We went step by step: first the house, then the savings. He is very talented, but I don’t want to guess what he thinks. Wealth is not the most important thing.', '순서대로 했어요. 먼저 집을 계산하고 그다음 예금을 계산했어요. 그의 재능은 뛰어나지만 그 마음을 짐작하고 싶지는 않아요. 재산이 가장 중요한 건 아니에요.')],
    q: g('What does B say is not the most important?', 'B는 무엇이 가장 중요하지 않다고 하나요?'),
    speaks: [speak(['这个方法的步骤很清楚。'], 'Zhège fāngfǎ de bùzhòu hěn qīngchu.', 'The steps of this method are very clear.', '이 방법의 단계는 아주 명확해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('不止', 'more than; not limited to', '~에 그치지 않다'), N('步骤', 'procedure; step', '단계'), N('猜测', 'to guess; to conjecture', '추측하다'), N('财产', 'property; assets', '재산'), N('财富', 'wealth; riches', '부, 재산'), N('才华', 'talent', '재능')] }] },

  /* 17 */ { week: 17, title: g('Ability, finance, belongings, material, step on, purchase', '능력, 재무, 소지품, 재료, 밟다, 구매하다'), chapterTitle: '才能',
    words: [W('才能', 'cáinéng', 'talent; ability', '능력', pos.noun), W('财务', 'cáiwù', 'financial affairs', '재무', pos.noun), W('财物', 'cáiwù', 'property; belongings', '소지품, 재물', pos.noun), W('材质', 'cáizhì', 'material; texture', '재료, 소재', pos.noun), W('踩', 'cǎi', 'to step on; to tread', '밟다', pos.verb), W('采购', 'cǎigòu', 'to purchase', '구매하다', pos.verb)],
    listen: [P('他有很强的才能。', 'Tā yǒu hěn qiáng de cáinéng.', 'He has strong ability.', '그는 능력이 뛰어나요.'), P('请把这个财务报表发给我。', 'Qǐng bǎ zhège cáiwù bàobiǎo fā gěi wǒ.', 'Please send me this financial statement.', '이 재무 보고서를 저에게 보내 주세요.')],
    builds: [build('Please be careful not to step on the lawn.', '잔디밭을 밟지 않도록 조심해 주세요.', ['请', '小心', '别', '踩', '草地', '。'], ['采购', '财物'])],
    fill: fill(['这批原料由', null, '部门统一负责。'], ['采购'], ['材质', '财务']),
    bubble: P('这件衣服的材质很好。', 'Zhè jiàn yīfu de cáizhì hěn hǎo.', 'The material of this clothing is very good.', '이 옷의 소재가 아주 좋아요.'),
    dialogue: [A('这件包的材质怎么样？', 'Zhè jiàn bāo de cáizhì zěnmeyàng?', 'How is the material of this bag?', '이 가방 소재는 어때요?'), B('很好，我们的采购团队很有能力，财务也审核过了。被偷的财物我们会找回来，规定我们也会严格执行，不能踩线。', 'Hěn hǎo, wǒmen de cǎigòu tuánduì hěn yǒu cáinéng, cáiwù yě shěnhé guo le. Bèi tōu de cáiwù wǒmen huì zhǎo huílai, guīdìng wǒmen yě huì yángé zhíxíng, bù néng cǎi xiàn.', 'It is very good. Our purchasing team is very capable, and finance has also reviewed it. We will get back any stolen belongings, and we will strictly follow the rules without crossing the line.', '아주 좋아요. 우리 구매팀은 유능하고 재무팀도 검토했어요. 도난당한 물건은 찾아 드리고, 규정도 엄격히 지키며 선을 넘지 않을 거예요.')],
    q: g('What will the company do about stolen belongings?', '회사는 도난당한 물건에 대해 무엇을 하겠다고 하나요?'),
    speaks: [speak(['我们要检查材料的质量。'], 'Wǒmen yào jiǎnchá cáiliào de zhìliàng.', 'We must check the quality of the materials.', '우리는 자재의 품질을 점검해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('才能', 'talent; ability', '능력'), N('财务', 'financial affairs', '재무'), N('财物', 'property; belongings', '소지품, 재물'), N('材质', 'material; texture', '재료, 소재'), N('踩', 'to step on; to tread', '밟다'), N('采购', 'to purchase', '구매하다')] }] },

  /* 18 */ { week: 18, title: g('Rainbow, collect, adopt, lottery ticket, exhibit, disabled', '무지개, 채집하다, 채택하다, 복권, 전시에 참가하다, 장애가 있는'), chapterTitle: '彩虹',
    words: [W('彩虹', 'cǎihóng', 'rainbow', '무지개'), W('采集', 'cǎijí', 'to gather; to collect', '채집하다', pos.verb), W('采纳', 'cǎinà', 'to accept; to adopt', '채택하다', pos.verb), W('彩票', 'cǎipiào', 'lottery ticket', '복권'), W('参展', 'cānzhǎn', 'to exhibit', '전시에 참가하다', pos.verb), W('残疾', 'cánjí', 'disability', '장애가 있는', pos.adj)],
    listen: [P('雨后出现了一道彩虹。', 'Yǔ hòu chūxiàn le yí dào cǎihóng.', 'A rainbow appeared after the rain.', '비가 그친 뒤 무지개가 떴어요.'), P('他的建议被采纳了。', 'Tā de jiànyì bèi cǎinà le.', 'His suggestion was adopted.', '그의 제안이 채택되었어요.')],
    builds: [build('He bought a lottery ticket.', '그는 복권을 샀어요.', ['他', '买了', '一张', '彩票', '。'], ['参展', '残疾'])],
    fill: fill(['我们公司将去北京', null, '。'], ['参展'], ['残疾', '采集']),
    bubble: P('这些植物是我们采集来的。', 'Zhèxiē zhíwù shì wǒmen cǎijí lái de.', 'These plants were collected by us.', '이 식물들은 우리가 채집한 거예요.'),
    dialogue: [A('你的展览准备好了吗？', 'Nǐ de zhǎnlǎn zhǔnbèi hǎo le ma?', 'Is your exhibition ready?', '전시회 준비 다 됐어요?'), B('差不多了。我们采集了很多资料，老板也采纳了我的建议。我们要参展，但是残疾人通道还要再检查。', 'Chàbuduō le. Wǒmen cǎijí le hěn duō zīliào, lǎobǎn yě cǎinà le wǒ de jiànyì. Wǒmen yào cānzhǎn, dànshì cánjírén tōngdào hái yào zài jiǎnchá.', 'Almost. We collected a lot of material, and the boss also adopted my suggestion. We are going to exhibit, but the accessible route for people with disabilities still needs to be checked.', '거의 다 됐어요. 자료를 많이 모았고 사장님도 제 제안을 채택하셨어요. 전시에 나가는데 장애인 통로는 다시 점검해야 해요.')],
    q: g('What still needs to be checked?', '무엇을 아직 점검해야 하나요?'),
    speaks: [speak(['这张彩票没有中奖。'], 'Zhè zhāng cǎipiào méiyǒu zhòngjiǎng.', 'This lottery ticket did not win.', '이 복권은 당첨되지 않았어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('彩虹', 'rainbow', '무지개'), N('采集', 'to gather; to collect', '채집하다'), N('采纳', 'to accept; to adopt', '채택하다'), N('彩票', 'lottery ticket', '복권'), N('参展', 'to exhibit', '전시에 참가하다'), N('残疾', 'disability', '장애가 있는')] }] },

  /* 19 */ { week: 19, title: g('Warehouse, grassland, side, plan, measure, strategy', '창고, 초원, 옆, 기획하다, 측정하다, 전략'), chapterTitle: '仓库',
    words: [W('仓库', 'cāngkù', 'warehouse; storehouse', '창고'), W('草原', 'cǎoyuán', 'grassland; prairie', '초원'), W('侧', 'cè', 'side; to lean to one side', '옆', pos.noun), W('策划', 'cèhuà', 'to plan; to organize', '기획하다', pos.verb), W('测量', 'cèliáng', 'to measure; to survey', '측정하다', pos.verb), W('策略', 'cèlüè', 'strategy; tactics', '전략')],
    listen: [P('仓库里堆满了货物。', 'Cāngkù lǐ duīmǎn le huòwù.', 'The warehouse is piled high with goods.', '창고에는 물건이 가득 쌓여 있어요.'), P('我们在草原上野餐。', 'Wǒmen zài cǎoyuán shàng yěcān.', 'We had a picnic on the grassland.', '우리는 초원에서 소풍을 즐겼어요.')],
    builds: [build('We plan a new strategy.', '우리는 새로운 전략을 세워요.', ['我们', '策划', '一个', '新', '策略', '。'], ['侧', '测量'])],
    fill: fill(['请从', null, '面拍照。'], ['侧'], ['测量', '策略']),
    bubble: P('我们要测量房间的大小。', 'Wǒmen yào cèliáng fángjiān de dàxiǎo.', 'We need to measure the size of the room.', '방 크기를 재야 해요.'),
    dialogue: [A('新活动的计划怎么样了？', 'Xīn huódòng de jìhuà zěnmeyàng le?', 'How is the plan for the new event going?', '새 행사 계획은 어떻게 됐어요?'), B('我在策划，先测量场地，再定策略。仓库那边也要整理，草原活动要从侧面拍视频。', 'Wǒ zài cèhuà, xiān cèliáng chǎngdì, zài dìng cèlüè. Cāngkù nàbian yě yào zhěnglǐ, cǎoyuán huódòng yào cóng cèmiàn pāi shìpín.', 'I am planning it. First I will measure the venue, then decide the strategy. The warehouse over there also needs to be tidied, and for the grassland event we will film from the side.', '지금 기획하고 있어요. 먼저 장소를 재고 전략을 정할게요. 창고도 정리해야 하고 초원 행사는 옆에서 영상을 찍을 거예요.')],
    q: g('What does B measure first?', 'B는 먼저 무엇을 재나요?'),
    speaks: [speak(['我们的策略很有效。'], 'Wǒmen de cèlüè hěn yǒuxiào.', 'Our strategy is very effective.', '우리 전략은 아주 효과적이에요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('仓库', 'warehouse; storehouse', '창고'), N('草原', 'grassland; prairie', '초원'), N('侧', 'side; to lean to one side', '옆'), N('策划', 'to plan; to organize', '기획하다'), N('测量', 'to measure; to survey', '측정하다'), N('策略', 'strategy; tactics', '전략')] }] },

  /* 20 */ { week: 20, title: g('Level, aspect, fork, difference, socket, inquire', '단계, 측면, 포크, 차이, 콘센트, 조회하다'), chapterTitle: '层次',
    words: [W('层次', 'céngcì', 'layer; level', '단계, 구성', pos.noun), W('层面', 'céngmiàn', 'aspect; level', '측면', pos.noun), W('叉', 'chā', 'fork; to spear with a fork', '포크', pos.noun), W('差异', 'chāyì', 'difference; discrepancy', '차이'), W('插座', 'chāzuò', 'electrical outlet; socket', '콘센트'), W('查询', 'cháxún', 'to check; to inquire', '조회하다', pos.verb)],
    listen: [P('这篇文章层次很清楚。', 'Zhè piān wénzhāng céngcì hěn qīngchu.', 'This article is structured very clearly.', '이 글은 구성이 아주 명확해요.'), P('这两个产品有很大差异。', 'Zhè liǎng ge chǎnpǐn yǒu hěn dà chāyì.', 'These two products differ greatly.', '이 두 제품은 차이가 커요.')],
    builds: [build('There is a power socket here.', '여기 콘센트가 있어요.', ['这里', '有', '一个', '插座', '。'], ['叉', '查询'])],
    fill: fill(['请先', null, '一下航班信息。'], ['查询'], ['叉', '插座']),
    bubble: P('我们要从多个层面分析问题。', 'Wǒmen yào cóng duō ge céngmiàn fēnxī wèntí.', 'We must analyze the problem from many aspects.', '우리는 여러 측면에서 문제를 분석해야 해요.'),
    dialogue: [A('这两个方案有什么差异？', 'Zhè liǎng ge fāng’àn yǒu shénme chāyì?', 'What is the difference between these two plans?', '이 두 방안은 무슨 차이가 있어요?'), B('从成本层面看，差异很大。第一个方案层次更清楚。你可以先查询插座的数量，再决定用哪个。别用金属去碰插座！', 'Cóng chéngběn céngmiàn kàn, chāyì hěn dà. Dì yī ge fāng’àn céngcì gèng qīngchu. Nǐ kěyǐ xiān cháxún chāzuò de shùliàng, zài juédìng yòng nǎ ge. Bié yòng jīnshǔ qù pèng chāzuò!', 'Looking at cost, the difference is big. The first plan is structured more clearly. You can check the number of sockets first, then decide which one to use. Don’t touch a socket with metal!', '비용 측면에서 차이가 커요. 첫 번째 방안이 구성이 더 명확해요. 먼저 콘센트 개수를 확인해 보고 어느 쪽을 쓸지 정하세요. 금속으로 콘센트를 건드리지 마세요!')],
    q: g('What should B check first?', 'B는 먼저 무엇을 확인하라고 하나요?'),
    speaks: [speak(['我们的层次要分清。'], 'Wǒmen de céngcì yào fēnqīng.', 'We must separate our levels clearly.', '우리는 단계를 분명히 나눠야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('层次', 'layer; level', '단계, 구성'), N('层面', 'aspect; level', '측면'), N('叉', 'fork; to spear with a fork', '포크'), N('差异', 'difference; discrepancy', '차이'), N('插座', 'electrical outlet; socket', '콘센트'), N('查询', 'to check; to inquire', '조회하다')] }] },
];
