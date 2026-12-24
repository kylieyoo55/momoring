// HSK 5 exam prep, part A: lessons 1–10 (HSK 3.0 Level 5, words 2001–2060 in list order).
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
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

export const HSK5A: Lesson[] = [
  /* 1 */ { week: 1, title: g('Oh! Care and safety', '감탄, 보살핌과 안전'), chapterTitle: '哎',
    words: [W('哎', 'āi', 'hey; oh', '어, 이봐', pos.interj), W('哎呀', 'āiyā', 'oh dear; wow', '아이고', pos.interj), W('唉', 'ài', 'oh dear (sigh)', '아휴', pos.interj), W('爱护', 'àihù', 'to take good care of', '아끼고 보호하다', pos.verb), W('安', 'ān', 'peaceful; to calm', '평온하다', pos.adj), W('安全带', 'ānquándài', 'seat belt', '안전벨트')],
    listen: [P('哎，你来了！', 'Āi, nǐ lái le!', 'Hey, you came!', '어, 왔구나!'), P('哎呀，我忘了带钱包。', 'Āiyā, wǒ wàng le dài qiánbāo.', 'Oh no, I forgot my wallet.', '아이고, 지갑을 깜빡했어요.')],
    builds: [build('Please fasten your seat belt.', '안전벨트를 매 주세요.', ['请', '系好', '安全带', '。'], ['爱护', '安'])],
    fill: fill(['我们要', null, '地球。'], ['爱护'], ['安', '唉']),
    bubble: P('哎呀，我忘了带钱包。', 'Āiyā, wǒ wàng le dài qiánbāo.', 'Oh no, I forgot my wallet.', '아이고, 지갑을 깜빡했어요.'),
    dialogue: [A('上车以后要做什么？', 'Shàng chē yǐhòu yào zuò shénme?', 'What should you do after getting in the car?', '차에 타면 무엇을 해야 하나요?'), B('哎，先系好安全带。爱护自己最重要。', 'Āi, xiān jì hǎo ānquándài. Àihù zìjǐ zuì zhòngyào.', 'Oh, first fasten your seat belt. Taking care of yourself matters most.', '아, 먼저 안전벨트를 매야 해요. 자신을 아끼는 게 가장 중요해요.')],
    q: g('What should you do first in the car?', '차에서 가장 먼저 무엇을 해야 하나요?'),
    speaks: [speak(['请系好安全带。'], 'Qǐng jì hǎo ānquándài.', 'Please fasten your seat belt.', '안전벨트를 매 주세요.')],
    notes: [{ h: g('Sounds and care', '감탄사와 보살핌'), items: [N('哎 / 哎呀 / 唉', 'hey / oh dear / sigh', '어 / 아이고 / 아휴'), N('爱护', 'to take good care of', '아끼고 보호하다')] }] },

  /* 2 */ { week: 2, title: g('Comfort, install and stay up', '위로, 설치, 밤샘'), chapterTitle: '安慰',
    words: [W('安慰', 'ānwèi', 'to comfort', '위로하다', pos.verb), W('安装', 'ānzhuāng', 'to install', '설치하다', pos.verb), W('暗', 'àn', 'dark; dim', '어둡다', pos.adj), W('熬夜', 'áoyè', 'to stay up late', '밤을 새다', pos.verb), W('把握', 'bǎwò', 'confidence; to grasp', '자신감; 잡다', pos.noun), W('白', 'bái', 'for free; in vain', '공짜로, 헛되이', pos.adv)],
    listen: [P('朋友安慰了我。', 'Péngyou ānwèi le wǒ.', 'My friend comforted me.', '친구가 저를 위로해 줬어요.'), P('电脑安装好了。', 'Diànnǎo ānzhuāng hǎo le.', 'The computer is set up.', '컴퓨터 설치가 끝났어요.')],
    builds: [build('I am confident I can win.', '저는 이길 자신이 있어요.', ['我', '有把握', '能赢', '。'], ['白', '暗'])],
    fill: fill(['经常', null, '对身体不好。'], ['熬夜'], ['安慰', '白']),
    bubble: P('朋友安慰了我。', 'Péngyou ānwèi le wǒ.', 'My friend comforted me.', '친구가 저를 위로해 줬어요.'),
    dialogue: [A('你昨天为什么不高兴？', 'Nǐ zuótiān wèishénme bù gāoxìng?', 'Why were you unhappy yesterday?', '어제 왜 기분이 안 좋았어요?'), B('我昨晚熬夜，很累。朋友安慰我，还帮我安装了新软件。', 'Wǒ zuówǎn áoyè, hěn lèi. Péngyou ānwèi wǒ, hái bāng wǒ ānzhuāng le xīn ruǎnjiàn.', 'I stayed up late last night and felt tired. My friend comforted me and also helped me install new software.', '어젯밤에 밤을 새서 피곤했어요. 친구가 위로해 주고 새 소프트웨어도 설치해 줬어요.')],
    q: g('What did the friend do for B?', '친구는 B에게 무엇을 해 주었나요?'),
    speaks: [speak(['电脑安装好了。'], 'Diànnǎo ānzhuāng hǎo le.', 'The computer is set up.', '컴퓨터 설치가 끝났어요.')],
    notes: [{ h: g('Comfort and rest', '위로와 휴식'), items: [N('安慰', 'to comfort', '위로하다'), N('熬夜', 'to stay up late', '밤을 새다')] }] },

  /* 3 */ { week: 3, title: g('Midnight, dusk and parcels', '한밤중, 저녁 무렵, 소포'), chapterTitle: '半夜',
    words: [W('半夜', 'bànyè', 'midnight', '한밤중'), W('傍晚', 'bàngwǎn', 'dusk; early evening', '해질녘'), W('包裹', 'bāoguǒ', 'parcel', '소포'), W('包含', 'bāohán', 'to contain', '포함하다', pos.verb), W('包括', 'bāokuò', 'to include', '포함하다', pos.verb), W('包装', 'bāozhuāng', 'packaging', '포장', pos.noun)],
    listen: [P('半夜有人敲门。', 'Bànyè yǒu rén qiāo mén.', 'Someone knocked at midnight.', '한밤중에 누가 문을 두드렸어요.'), P('包裹已经到了。', 'Bāoguǒ yǐjīng dào le.', 'The parcel has arrived.', '소포가 이미 도착했어요.')],
    builds: [build('This packaging is very good.', '이 포장은 아주 좋아요.', ['这个包装', '很好', '。'], ['包括', '傍晚'])],
    fill: fill(['饭钱', null, '服务费。'], ['包括'], ['包含', '傍晚']),
    bubble: P('包裹已经到了。', 'Bāoguǒ yǐjīng dào le.', 'The parcel has arrived.', '소포가 이미 도착했어요.'),
    dialogue: [A('你傍晚去哪儿了？', 'Nǐ bàngwǎn qù nǎr le?', 'Where did you go in the evening?', '저녁 무렵에 어디 갔었어요?'), B('我去邮局取包裹。包装很完整，里面包括一本书。', 'Wǒ qù yóujú qǔ bāoguǒ. Bāozhuāng hěn wánzhěng, lǐmiàn bāokuò yì běn shū.', 'I went to the post office to pick up a parcel. The packaging is intact and it includes a book.', '우체국에 소포를 찾으러 갔어요. 포장이 온전하고, 안에는 책 한 권이 들어 있어요.')],
    q: g('What was in the parcel?', '소포 안에는 무엇이 있었나요?'),
    speaks: [speak(['包裹已经到了。'], 'Bāoguǒ yǐjīng dào le.', 'The parcel has arrived.', '소포가 이미 도착했어요.')],
    notes: [{ h: g('Include and contain', '포함하다'), items: [N('包括', 'to include (a list)', '~을 포함하다'), N('包含', 'to contain', '안에 담고 있다')] }] },

  /* 4 */ { week: 4, title: g('Thin, treasure and keeping safe', '얇다, 보물, 지키다'), chapterTitle: '薄',
    words: [W('薄', 'báo', 'thin', '얇다', pos.adj), W('宝', 'bǎo', 'treasure', '보물'), W('保', 'bǎo', 'to protect', '지키다', pos.verb), W('保安', 'bǎo\'ān', 'security guard', '경비원'), W('宝贝', 'bǎobèi', 'treasure; darling', '보물; 소중한 사람'), W('保持', 'bǎochí', 'to keep; to maintain', '유지하다', pos.verb)],
    listen: [P('这张纸很薄。', 'Zhè zhāng zhǐ hěn báo.', 'This paper is thin.', '이 종이는 얇아요.'), P('保安在门口。', 'Bǎo\'ān zài ménkǒu.', 'The security guard is at the door.', '경비원이 입구에 있어요.')],
    builds: [build('Please keep quiet.', '조용히 해 주세요.', ['请', '保持', '安静', '。'], ['宝贝', '薄'])],
    fill: fill(['请', null, '安静。'], ['保持'], ['宝贝', '薄']),
    bubble: P('保安在门口。', 'Bǎo\'ān zài ménkǒu.', 'The security guard is at the door.', '경비원이 입구에 있어요.'),
    dialogue: [A('这张纸是不是很薄？', 'Zhè zhāng zhǐ shì bu shì hěn báo?', 'Is this paper very thin?', '이 종이 아주 얇지 않아요?'), B('是的，很薄。它是我的宝贝，要小心保管。', 'Shì de, hěn báo. Tā shì wǒ de bǎobèi, yào xiǎoxīn bǎoguǎn.', 'Yes, it is very thin. It is a treasure to me, so I must keep it carefully.', '네, 아주 얇아요. 제겐 소중한 물건이라 조심해서 보관해야 해요.')],
    q: g('How is the paper described?', '이 종이는 어떻다고 했나요?'),
    speaks: [speak(['这张纸很薄。'], 'Zhè zhāng zhǐ hěn báo.', 'This paper is thin.', '이 종이는 얇아요.')],
    notes: [{ h: g('Treasure and protection', '보물과 지키기'), items: [N('保持', 'to keep', '유지하다'), N('宝贝', 'treasure', '소중한 것')] }] },

  /* 5 */ { week: 5, title: g('Save, precious and check in', '저장하다, 소중하다, 등록하다'), chapterTitle: '保存',
    words: [W('保存', 'bǎocún', 'to save; to preserve', '저장하다', pos.verb), W('宝贵', 'bǎoguì', 'precious', '귀중하다', pos.adj), W('保留', 'bǎoliú', 'to keep; to retain', '보류하다, 남겨 두다', pos.verb), W('保险', 'bǎoxiǎn', 'insurance', '보험'), W('保质期', 'bǎozhìqī', 'shelf life', '유통기한'), W('报到', 'bàodào', 'to check in', '도착 신고하다', pos.verb)],
    listen: [P('请保存文件。', 'Qǐng bǎocún wénjiàn.', 'Please save the file.', '파일을 저장해 주세요.'), P('这个保质期是一年。', 'Zhège bǎozhìqī shì yì nián.', 'The shelf life is one year.', '유통기한은 1년이에요.')],
    builds: [build('This insurance is very valuable.', '이 보험은 아주 소중해요.', ['这份保险', '很', '宝贵', '。'], ['报到', '保留'])],
    fill: fill(['请', null, '这些照片。'], ['保存'], ['保留', '报到']),
    bubble: P('请保存文件。', 'Qǐng bǎocún wénjiàn.', 'Please save the file.', '파일을 저장해 주세요.'),
    dialogue: [A('你什么时候报到？', 'Nǐ shénme shíhou bàodào?', 'When do you check in?', '언제 도착 신고를 하나요?'), B('明天上午报到。请你帮我保存这份保险材料。', 'Míngtiān shàngwǔ bàodào. Qǐng nǐ bāng wǒ bǎocún zhè fèn bǎoxiǎn cáiliào.', 'I check in tomorrow morning. Please help me save this insurance material.', '내일 오전에 도착 신고를 해요. 이 보험 서류 좀 저장해 주세요.')],
    q: g('When does B check in?', 'B는 언제 도착 신고를 하나요?'),
    speaks: [speak(['请保存文件。'], 'Qǐng bǎocún wénjiàn.', 'Please save the file.', '파일을 저장해 주세요.')],
    notes: [{ h: g('Save and keep', '저장과 보관'), items: [N('保存 / 保留', 'save / retain', '저장하다 / 남겨 두다'), N('保质期', 'shelf life', '유통기한')] }] },

  /* 6 */ { week: 6, title: g('Report, rainstorm and complain', '보도, 폭우, 불평하다'), chapterTitle: '报道',
    words: [W('报道', 'bàodào', 'to report (news); news report', '보도하다, 기사', pos.verb), W('报告', 'bàogào', 'to report; report', '보고하다, 보고서', pos.verb), W('报警', 'bàojǐng', 'to call the police', '신고하다', pos.verb), W('暴雨', 'bàoyǔ', 'rainstorm', '폭우'), W('抱怨', 'bàoyuàn', 'to complain', '불평하다', pos.verb), W('背', 'bèi', 'back; to memorize', '등; 외우다', pos.verb)],
    listen: [P('暴雨来了，请注意安全。', 'Bàoyǔ lái le, qǐng zhùyì ānquán.', 'The rainstorm is here, please be careful.', '폭우가 왔어요. 안전에 주의하세요.'), P('他在报警。', 'Tā zài bàojǐng.', 'He is calling the police.', '그는 경찰에 신고하고 있어요.')],
    builds: [build('Please do not complain any more.', '더 이상 불평하지 마세요.', ['不要', '抱怨', '了', '。'], ['报道', '背'])],
    fill: fill(['记者在', null, '这场暴雨。'], ['报道'], ['抱怨', '背']),
    bubble: P('暴雨来了，请注意安全。', 'Bàoyǔ lái le, qǐng zhùyì ānquán.', 'The rainstorm is here, please be careful.', '폭우가 왔어요. 안전에 주의하세요.'),
    dialogue: [A('外面为什么这么吵？', 'Wàimiàn wèishénme zhème chǎo?', 'Why is it so noisy outside?', '밖이 왜 이렇게 시끄러워요?'), B('暴雨太大了，有人报警。我在写报告，你别抱怨。', 'Bàoyǔ tài dà le, yǒu rén bàojǐng. Wǒ zài xiě bàogào, nǐ bié bàoyuàn.', 'The rainstorm is too strong, and someone called the police. I am writing a report, so please don\'t complain.', '폭우가 너무 세서 누군가 신고했어요. 저는 보고서를 쓰고 있으니 불평하지 마세요.')],
    q: g('Why did someone call the police?', '누가 왜 경찰에 신고했나요?'),
    speaks: [speak(['不要抱怨了。'], 'Bùyào bàoyuàn le.', 'Stop complaining.', '그만 불평해요.')],
    notes: [{ h: g('Report and complain', '보도와 불평'), items: [N('报道 / 报告', 'news report / report', '보도 / 보고'), N('抱怨', 'to complain', '불평하다')] }] },

  /* 7 */ { week: 7, title: g('Behind, background and quilt', '뒤, 배경, 이불'), chapterTitle: '背后',
    words: [W('背后', 'bèihòu', 'behind; at the back', '뒤, 뒤쪽'), W('背景', 'bèijǐng', 'background', '배경'), W('被子', 'bèizi', 'quilt', '이불'), W('本', 'běn', 'originally; this', '원래', pos.adv), W('本地', 'běndì', 'local area', '현지, 그 지역'), W('本领', 'běnlǐng', 'skill; ability', '재주, 능력')],
    listen: [P('他站在我的背后。', 'Tā zhàn zài wǒ de bèihòu.', 'He stands behind me.', '그는 제 뒤에 서 있어요.'), P('这床被子很暖和。', 'Zhè chuáng bèizi hěn nuǎnhuo.', 'This quilt is very warm.', '이 이불은 아주 따뜻해요.')],
    builds: [build('His skills are great.', '그의 재주는 대단해요.', ['他的', '本领', '很大', '。'], ['背景', '本地'])],
    fill: fill(['天冷了，我要盖', null, '。'], ['被子'], ['背后', '本领']),
    bubble: P('这床被子很暖和。', 'Zhè chuáng bèizi hěn nuǎnhuo.', 'This quilt is very warm.', '이 이불은 아주 따뜻해요.'),
    dialogue: [A('你是本地人吗？', 'Nǐ shì běndì rén ma?', 'Are you a local?', '이 지역 사람이에요?'), B('我本来不是本地人，但现在很喜欢这里。背景不同，我们可以一起学习。', 'Wǒ běnlái bú shì běndì rén, dàn xiànzài hěn xǐhuan zhèlǐ. Bèijǐng bù tóng, wǒmen kěyǐ yìqǐ xuéxí.', 'Originally I was not from here, but now I really like it. Our backgrounds differ, but we can learn together.', '원래 이 지역 사람은 아니었지만 지금은 여기가 좋아요. 배경은 달라도 함께 배울 수 있어요.')],
    q: g('Is B from this area?', 'B는 이 지역 사람인가요?'),
    speaks: [speak(['这床被子很暖和。'], 'Zhè chuáng bèizi hěn nuǎnhuo.', 'This quilt is very warm.', '이 이불은 아주 따뜻해요.')],
    notes: [{ h: g('Place and skill', '장소와 재주'), items: [N('背后', 'behind', '뒤'), N('本领', 'skill', '재주')] }] },

  /* 8 */ { week: 8, title: g('Oneself, essence and each other', '본인, 본질, 서로'), chapterTitle: '本人',
    words: [W('本人', 'běnrén', 'oneself; the person in question', '본인', pos.pron), W('本质', 'běnzhì', 'essence; nature', '본질'), W('彼此', 'bǐcǐ', 'each other', '서로', pos.pron), W('比分', 'bǐfēn', 'score', '점수'), W('比例', 'bǐlì', 'proportion; ratio', '비율'), W('比喻', 'bǐyù', 'metaphor', '비유')],
    listen: [P('彼此彼此。', 'Bǐcǐ bǐcǐ.', 'The same to you.', '서로 마찬가지예요.'), P('比分是三比一。', 'Bǐfēn shì sān bǐ yī.', 'The score is three to one.', '점수는 3대 1이에요.')],
    builds: [build('We understand each other well.', '우리는 서로를 잘 이해해요.', ['我们', '彼此', '很', '了解', '。'], ['比例', '本人'])],
    fill: fill(['这场比赛的', null, '是三比一。'], ['比分'], ['比喻', '彼此']),
    bubble: P('彼此彼此。', 'Bǐcǐ bǐcǐ.', 'The same to you.', '서로 마찬가지예요.'),
    dialogue: [A('谢谢你的帮助。', 'Xièxie nǐ de bāngzhù.', 'Thank you for your help.', '도와줘서 고마워요.'), B('彼此彼此。这个比喻很好，我很喜欢。', 'Bǐcǐ bǐcǐ. Zhège bǐyù hěn hǎo, wǒ hěn xǐhuan.', 'The same to you. This metaphor is very good, and I like it a lot.', '서로 마찬가지죠. 이 비유 아주 좋네요. 저는 정말 마음에 들어요.')],
    q: g('How does B respond to the thanks?', 'B는 고맙다는 말에 어떻게 답했나요?'),
    speaks: [speak(['彼此彼此。'], 'Bǐcǐ bǐcǐ.', 'The same to you.', '서로 마찬가지예요.')],
    notes: [{ h: g('Each other and scores', '서로와 점수'), items: [N('彼此', 'each other', '서로'), N('比分 / 比例', 'score / ratio', '점수 / 비율')] }] },

  /* 9 */ { week: 9, title: g('Must, avoid and closing ceremony', '반드시, 피하다, 폐막식'), chapterTitle: '必',
    words: [W('必', 'bì', 'certainly; must', '반드시', pos.adv), W('毕竟', 'bìjìng', 'after all', '결국, 아무튼', pos.adv), W('避免', 'bìmiǎn', 'to avoid', '피하다', pos.verb), W('闭幕式', 'bìmùshì', 'closing ceremony', '폐막식'), W('必然', 'bìrán', 'inevitable', '필연적이다', pos.adj), W('必需', 'bìxū', 'to need; to require', '반드시 필요하다', pos.verb)],
    listen: [P('我们要避免错误。', 'Wǒmen yào bìmiǎn cuòwù.', 'We must avoid mistakes.', '우리는 실수를 피해야 해요.'), P('闭幕式很精彩。', 'Bìmùshì hěn jīngcǎi.', 'The closing ceremony was wonderful.', '폐막식은 훌륭했어요.')],
    builds: [build('We will certainly succeed.', '우리는 반드시 성공할 거예요.', ['我们', '必然', '会', '成功', '。'], ['闭幕式', '避免'])],
    fill: fill(['请', null, '迟到。'], ['避免'], ['必需', '闭幕式']),
    bubble: P('闭幕式很精彩。', 'Bìmùshì hěn jīngcǎi.', 'The closing ceremony was wonderful.', '폐막식은 훌륭했어요.'),
    dialogue: [A('你看了闭幕式吗？', 'Nǐ kàn le bìmùshì ma?', 'Did you watch the closing ceremony?', '폐막식 보셨어요?'), B('看了，很精彩。毕竟是最后一天，我们必需早点去，避免迟到。', 'Kàn le, hěn jīngcǎi. Bìjìng shì zuìhòu yì tiān, wǒmen bìxū zǎo diǎn qù, bìmiǎn chídào.', 'I did, and it was wonderful. After all it was the last day, so we need to go early to avoid being late.', '봤어요, 아주 멋졌어요. 어쨌든 마지막 날이라 일찍 가서 늦지 않아야 해요.')],
    q: g('Why do they need to go early?', '왜 일찍 가야 하나요?'),
    speaks: [speak(['我们要避免错误。'], 'Wǒmen yào bìmiǎn cuòwù.', 'We must avoid mistakes.', '우리는 실수를 피해야 해요.')],
    notes: [{ h: g('Must and avoid', '반드시와 피하기'), items: [N('必 / 必需', 'must / need', '반드시 / 필요하다'), N('避免', 'to avoid', '피하다')] }] },

  /* 10 */ { week: 10, title: g('Necessary, convenient and title', '필요하다, 편리하다, 제목'), chapterTitle: '必要',
    words: [W('必要', 'bìyào', 'necessary', '필요한', pos.adj), W('便', 'biàn', 'then; in that case', '그러면', pos.adv), W('变动', 'biàndòng', 'to change', '변동하다', pos.verb), W('便利', 'biànlì', 'convenient', '편리하다', pos.adj), W('便利店', 'biànlìdiàn', 'convenience store', '편의점'), W('标题', 'biāotí', 'title; headline', '제목')],
    listen: [P('这样做很必要。', 'Zhèyàng zuò hěn bìyào.', 'Doing it this way is necessary.', '이렇게 하는 것이 필요해요.'), P('附近有一家便利店。', 'Fùjìn yǒu yì jiā biànlìdiàn.', 'There is a convenience store nearby.', '근처에 편의점이 있어요.')],
    builds: [build('There is a convenience store nearby.', '근처에 편의점이 하나 있어요.', ['附近', '有', '一家', '便利店', '。'], ['标题', '变动'])],
    fill: fill(['文章的', null, '要写清楚。'], ['标题'], ['便利', '变动']),
    bubble: P('附近有一家便利店。', 'Fùjìn yǒu yì jiā biànlìdiàn.', 'There is a convenience store nearby.', '근처에 편의점이 있어요.'),
    dialogue: [A('时间有变动吗？', 'Shíjiān yǒu biàndòng ma?', 'Has the time changed?', '시간이 바뀌었어요?'), B('有变动。如果需要，我便去附近的便利店买。这个变动很必要。', 'Yǒu biàndòng. Rúguǒ xūyào, wǒ biàn qù fùjìn de biànlìdiàn mǎi. Zhège biàndòng hěn bìyào.', 'Yes, it has changed. If needed, I will go to the nearby convenience store to buy it. This change is necessary.', '네, 바뀌었어요. 필요하면 근처 편의점에 가서 살게요. 이 변경은 꼭 필요해요.')],
    q: g('Where will B go if needed?', '필요하면 B는 어디에 가나요?'),
    speaks: [speak(['这样做很必要。'], 'Zhèyàng zuò hěn bìyào.', 'Doing it this way is necessary.', '이렇게 하는 것이 필요해요.')],
    notes: [{ h: g('Change and convenience', '변화와 편리함'), items: [N('便 (then)', 'then; in that case', '그러면'), N('标题', 'title', '제목')] }] },
];
