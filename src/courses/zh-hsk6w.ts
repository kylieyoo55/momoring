// HSK 6 exam prep, part W: lessons 221–230 (HSK 3.0 Level 6, words 4921–4980 in list order).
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
export const HSK6W: Lesson[] = [
  /* 221 */ { week: 221, title: g('Invest, seep through, through, divulge, transparent, occur suddenly', '투자하다, 스며들다, ~을 통해, 누설하다, 투명한, 돌발하다'), chapterTitle: '投资',
    words: [W('投资', 'tóuzī', 'to invest; investment', '투자하다', pos.verb), W('透', 'tòu', 'to seep through; thorough', '스며들다, 철저하다', pos.verb), W('透过', 'tòuguò', 'to pass through', '~을 통해', pos.verb), W('透露', 'tòulù', 'to divulge', '누설하다', pos.verb), W('透明', 'tòumíng', 'transparent', '투명한', pos.adj), W('突发', 'tūfā', 'to occur suddenly', '돌발하다', pos.verb)],
    listen: [P('他在股市投资了很多钱。', 'Tā zài gǔshì tóuzī le hěn duō qián.', 'He invested a lot of money in the stock market.', '그는 주식에 많은 돈을 투자했어요.'), P('阳光透过窗户照进来。', 'Yángguāng tòuguò chuānghu zhào jìnlái.', 'Sunlight shines in through the window.', '햇빛이 창문을 통해 들어와요.')],
    builds: [build('This bottle is transparent.', '이 병은 투명해요.', ['这个', '瓶子', '是', '透明', '的', '。'], ['突发', '透露'])],
    fill: fill(['他没有', null, '任何消息。'], ['透露'], ['投资', '透明']),
    bubble: P('雨下得很大，衣服都湿透了。', 'Yǔ xià de hěn dà, yīfu dōu shī tòu le.', 'It rained hard and my clothes got soaked through.', '비가 많이 와서 옷이 흠뻑 젖었어요.'),
    dialogue: [A('会议怎么取消了？', 'Huìyì zěnme qǔxiāo le?', 'Why was the meeting cancelled?', '회의가 왜 취소됐어요?'), B('出了突发情况。经理没有透露细节，只说投资计划要推迟。', 'Chū le tūfā qíngkuàng. Jīnglǐ méiyǒu tòulù xìjié, zhǐ shuō tóuzī jìhuà yào tuīchí.', 'Something came up suddenly. The manager did not give details; he only said the investment plan will be delayed.', '돌발 상황이 생겼어요. 부장님이 자세한 건 말하지 않고, 투자 계획이 미뤄진다고만 했어요.')],
    q: g('What will be delayed?', '무엇이 미뤄지나요?'),
    speaks: [speak(['我想学习投资。'], 'Wǒ xiǎng xuéxí tóuzī.', 'I want to learn about investing.', '투자를 배우고 싶어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('投资', 'to invest; investment', '투자하다'), N('透', 'to seep through; thorough', '스며들다, 철저하다'), N('透过', 'to pass through', '~을 통해'), N('透露', 'to divulge', '누설하다'), N('透明', 'transparent', '투명한'), N('突发', 'to occur suddenly', '돌발하다')] }] },

  /* 222 */ { week: 222, title: g('Breakthrough, pattern, chart, apprentice, means, image', '돌파하다, 도안, 도표, 제자, 경로, 화상'), chapterTitle: '突破',
    words: [W('突破', 'tūpò', 'to break through', '돌파하다', pos.verb), W('图案', 'tú’àn', 'design; pattern', '도안, 무늬'), W('图表', 'túbiǎo', 'chart; diagram', '도표'), W('徒弟', 'túdì', 'apprentice', '제자'), W('途径', 'tújìng', 'way; means', '경로, 방법'), W('图像', 'túxiàng', 'image; picture', '화상, 이미지')],
    listen: [P('这件衣服的图案很漂亮。', 'Zhè jiàn yīfu de tú’àn hěn piàoliang.', 'The pattern on this shirt is pretty.', '이 옷의 무늬가 예뻐요.'), P('他收了一个徒弟。', 'Tā shōu le yí ge túdì.', 'He took on an apprentice.', '그는 제자를 한 명 받았어요.')],
    builds: [build('The scientists made a breakthrough.', '과학자들이 돌파구를 찾았어요.', ['科学家', '取得', '了', '突破', '。'], ['图表', '途径'])],
    fill: fill(['请看这张', null, '，销量一直在上升。'], ['图表'], ['图案', '徒弟']),
    bubble: P('电脑屏幕上的图像很清楚。', 'Diànnǎo píngmù shang de túxiàng hěn qīngchu.', 'The image on the computer screen is clear.', '컴퓨터 화면의 이미지가 선명해요.'),
    dialogue: [A('你是怎么学会做菜的？', 'Nǐ shì zěnme xuéhuì zuò cài de?', 'How did you learn to cook?', '요리는 어떻게 배웠어요?'), B('我给一位大厨当过徒弟。学习的途径很多，但跟师父学最快。', 'Wǒ gěi yí wèi dàchú dāng guo túdì. Xuéxí de tújìng hěn duō, dàn gēn shīfu xué zuì kuài.', 'I was an apprentice to a head chef. There are many ways to learn, but learning from a master is fastest.', '어떤 주방장 밑에서 제자로 있었어요. 배우는 방법은 많지만 사부님께 배우는 게 제일 빨라요.')],
    q: g('How did B learn to cook?', 'B는 요리를 어떻게 배웠나요?'),
    speaks: [speak(['这次突破很重要。'], 'Zhè cì tūpò hěn zhòngyào.', 'This breakthrough is important.', '이번 돌파는 아주 중요해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('突破', 'to break through', '돌파하다'), N('图案', 'design; pattern', '도안, 무늬'), N('图表', 'chart; diagram', '도표'), N('徒弟', 'apprentice', '제자'), N('途径', 'way; means', '경로, 방법'), N('图像', 'image; picture', '화상, 이미지')] }] },

  /* 223 */ { week: 223, title: g('Spit, soil, vomit, unite, group, reunion', '뱉다, 토양, 토하다, 단결하다, 단체, 한자리에 모이다'), chapterTitle: '吐',
    words: [W('吐', 'tǔ', 'to spit; to send out', '뱉다', pos.verb), W('土壤', 'tǔrǎng', 'soil', '토양'), W('吐', 'tù', 'to vomit', '토하다', pos.verb), W('团结', 'tuánjié', 'to unite; united', '단결하다', pos.verb), W('团体', 'tuántǐ', 'group; organization', '단체'), W('团圆', 'tuányuán', 'to have a reunion', '한자리에 모이다', pos.verb)],
    listen: [P('请不要随地吐痰。', 'Qǐng bú yào suídì tǔ tán.', 'Please do not spit on the ground.', '아무 데나 침을 뱉지 마세요.'), P('这里的土壤很肥沃。', 'Zhèlǐ de tǔrǎng hěn féiwò.', 'The soil here is fertile.', '이곳 토양은 비옥해요.')],
    builds: [build('Our team is very united.', '우리 팀은 아주 단결해요.', ['我们', '团队', '很', '团结', '。'], ['土壤', '团圆'])],
    fill: fill(['春节是家人', null, '的日子。'], ['团圆'], ['团体', '团结']),
    bubble: P('他坐船坐得吐了。', 'Tā zuò chuán zuò de tù le.', 'He got seasick and threw up.', '그는 배를 타고 토했어요.'),
    dialogue: [A('你们怎么去旅游？', 'Nǐmen zěnme qù lǚyóu?', 'How are you traveling?', '여행은 어떻게 가요?'), B('我们跟团体一起去，票比较便宜。中秋节前回来，正好和家人团圆。', 'Wǒmen gēn tuántǐ yìqǐ qù, piào bǐjiào piányi. Zhōngqiū Jié qián huílái, zhènghǎo hé jiārén tuányuán.', 'We are going with a group; tickets are cheaper. We will be back before the Mid-Autumn Festival, just in time to be with family.', '단체로 가요. 표가 더 싸거든요. 추석 전에 돌아와서 가족들과 딱 모일 수 있어요.')],
    q: g('Why are they traveling with a group?', '그들은 왜 단체로 가나요?'),
    speaks: [speak(['我们要团结一心。'], 'Wǒmen yào tuánjié yì xīn.', 'We must be united as one.', '우리는 한마음으로 단결해야 해요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('吐', 'to spit; to send out', '뱉다'), N('土壤', 'soil', '토양'), N('吐', 'to vomit', '토하다'), N('团结', 'to unite; united', '단결하다'), N('团体', 'group; organization', '단체'), N('团圆', 'to have a reunion', '한자리에 모이다')] }] },

  /* 224 */ { week: 224, title: g('Speculate, market, implement, tax refund, swallow, drag', '추측하다, 판매하다, 시행하다, 세금 환급, 삼키다, 끌다'), chapterTitle: '推测',
    words: [W('推测', 'tuīcè', 'to guess; to infer', '추측하다', pos.verb), W('推销', 'tuīxiāo', 'to market; to sell', '판매하다', pos.verb), W('推行', 'tuīxíng', 'to put into effect', '시행하다', pos.verb), W('退税', 'tuìshuì', 'to get a tax refund', '세금을 환급받다', pos.verb), W('吞', 'tūn', 'to swallow', '삼키다', pos.verb), W('拖', 'tuō', 'to drag; to delay', '끌다', pos.verb)],
    listen: [P('他在推销新产品。', 'Tā zài tuīxiāo xīn chǎnpǐn.', 'He is selling a new product.', '그는 신제품을 판매하고 있어요.'), P('外国游客可以退税。', 'Wàiguó yóukè kěyǐ tuìshuì.', 'Foreign tourists can get a tax refund.', '외국인 관광객은 세금을 환급받을 수 있어요.')],
    builds: [build('The city put a new policy into effect.', '시에서 새 정책을 시행했어요.', ['城市', '推行', '了', '新', '政策', '。'], ['吞', '推测'])],
    fill: fill(['根据天气，我', null, '明天会下雨。'], ['推测'], ['推销', '拖']),
    bubble: P('药片太大，我吞不下去。', 'Yàopiàn tài dà, wǒ tūn bú xiàqù.', 'The pill is too big; I cannot swallow it.', '알약이 너무 커서 삼킬 수가 없어요.'),
    dialogue: [A('你的箱子怎么这么重？', 'Nǐ de xiāngzi zěnme zhème zhòng?', 'Why is your suitcase so heavy?', '가방이 왜 이렇게 무거워요?'), B('买了很多东西，在机场还要办退税。我只能拖着箱子走。', 'Mǎi le hěn duō dōngxi, zài jīchǎng hái yào bàn tuìshuì. Wǒ zhǐ néng tuō zhe xiāngzi zǒu.', 'I bought a lot of things and still need to get my tax refund at the airport. I can only drag the suitcase along.', '물건을 많이 샀고 공항에서 세금 환급도 받아야 해요. 가방을 끌고 갈 수밖에 없어요.')],
    q: g('What must B do at the airport?', 'B는 공항에서 무엇을 해야 하나요?'),
    speaks: [speak(['别再拖了。'], 'Bié zài tuō le.', 'Stop putting it off.', '더 이상 미루지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('推测', 'to guess; to infer', '추측하다'), N('推销', 'to market; to sell', '판매하다'), N('推行', 'to put into effect', '시행하다'), N('退税', 'to get a tax refund', '세금을 환급받다'), N('吞', 'to swallow', '삼키다'), N('拖', 'to drag; to delay', '끌다')] }] },

  /* 225 */ { week: 225, title: g('Delay, check baggage, dig, wow, baby, crooked', '지연하다, 수하물을 부치다, 파다, 와, 아기, 비뚤어진'), chapterTitle: '拖延',
    words: [W('拖延', 'tuōyán', 'to delay; to put off', '지연하다', pos.verb), W('托运', 'tuōyùn', 'to check (baggage)', '수하물을 부치다', pos.verb), W('挖', 'wā', 'to dig', '파다', pos.verb), W('哇', 'wā', 'wow', '와', pos.interj), W('娃娃', 'wáwa', 'baby; doll', '아기, 인형'), W('歪', 'wāi', 'crooked; tilted', '비뚤어진', pos.adj)],
    listen: [P('这个箱子要托运。', 'Zhège xiāngzi yào tuōyùn.', 'This suitcase needs to be checked in.', '이 가방은 부쳐야 해요.'), P('哇，这里真美！', 'Wā, zhèlǐ zhēn měi!', 'Wow, it is beautiful here!', '와, 여기 정말 예뻐요!')],
    builds: [build('Do not put off your homework.', '숙제를 미루지 마세요.', ['不要', '拖延', '你的', '作业', '。'], ['挖', '娃娃'])],
    fill: fill(['墙上的画挂', null, '了。'], ['歪'], ['托运', '挖']),
    bubble: P('小女孩抱着一个娃娃。', 'Xiǎo nǚhái bào zhe yí ge wáwa.', 'The little girl is holding a doll.', '여자아이가 인형을 안고 있어요.'),
    dialogue: [A('工人们在做什么？', 'Gōngrénmen zài zuò shénme?', 'What are the workers doing?', '인부들이 뭐 하고 있어요?'), B('他们在挖地铁隧道。工程拖延了半年，大家都很着急。', 'Tāmen zài wā dìtiě suìdào. Gōngchéng tuōyán le bàn nián, dàjiā dōu hěn zháojí.', 'They are digging a subway tunnel. The project is half a year behind, and everyone is anxious.', '지하철 터널을 파고 있어요. 공사가 반년이나 지연돼서 다들 조급해해요.')],
    q: g('How long has the project been delayed?', '공사는 얼마나 지연됐나요?'),
    speaks: [speak(['哇，太棒了！'], 'Wā, tài bàng le!', 'Wow, that is great!', '와, 정말 멋져요!')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('拖延', 'to delay; to put off', '지연하다'), N('托运', 'to check (baggage)', '수하물을 부치다'), N('挖', 'to dig', '파다'), N('哇', 'wow', '와'), N('娃娃', 'baby; doll', '아기, 인형'), N('歪', 'crooked; tilted', '비뚤어진')] }] },

  /* 226 */ { week: 226, title: g('Appearance, diplomacy, the outside world, surgery, foreign, nephew', '외모, 외교, 외부, 외과, 외래의, 조카'), chapterTitle: '外表',
    words: [W('外表', 'wàibiǎo', 'outward appearance', '외모, 겉모습'), W('外交', 'wàijiāo', 'diplomacy', '외교'), W('外界', 'wàijiè', 'the outside world', '외부'), W('外科', 'wàikē', 'surgery (department)', '외과'), W('外来', 'wàilái', 'external; foreign', '외래의', pos.adj), W('外甥', 'wàisheng', 'nephew (sister’s son)', '조카')],
    listen: [P('不要只看人的外表。', 'Bú yào zhǐ kàn rén de wàibiǎo.', 'Do not judge people only by appearance.', '사람의 겉모습만 보지 마세요.'), P('她是外科医生。', 'Tā shì wàikē yīshēng.', 'She is a surgeon.', '그녀는 외과 의사예요.')],
    builds: [build('He works in diplomacy.', '그는 외교 일을 해요.', ['他', '从事', '外交', '工作', '。'], ['外界', '外甥'])],
    fill: fill(['汉语里有很多', null, '词。'], ['外来'], ['外表', '外科']),
    bubble: P('我外甥今年五岁。', 'Wǒ wàisheng jīnnián wǔ suì.', 'My nephew is five this year.', '제 조카는 올해 다섯 살이에요.'),
    dialogue: [A('那位明星最近怎么样？', 'Nà wèi míngxīng zuìjìn zěnmeyàng?', 'How is that star doing lately?', '그 스타는 요즘 어때요?'), B('他很少在外界露面。虽然外表看起来很酷，其实很害羞。', 'Tā hěn shǎo zài wàijiè lòumiàn. Suīrán wàibiǎo kànqǐlái hěn kù, qíshí hěn hàixiū.', 'He rarely appears in public. He looks cool on the outside, but he is actually shy.', '외부에 잘 나타나지 않아요. 겉으로는 멋있어 보여도 사실 수줍음이 많아요.')],
    q: g('What is the star really like?', '그 스타는 사실 어떤 사람인가요?'),
    speaks: [speak(['我外甥很可爱。'], 'Wǒ wàisheng hěn kě’ài.', 'My nephew is very cute.', '제 조카는 정말 귀여워요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('外表', 'outward appearance', '외모, 겉모습'), N('外交', 'diplomacy', '외교'), N('外界', 'the outside world', '외부'), N('外科', 'surgery (department)', '외과'), N('外来', 'external; foreign', '외래의'), N('外甥', 'nephew (sister’s son)', '조카')] }] },

  /* 227 */ { week: 227, title: g('Winding, tenacious, all things, prince, net, from now on', '구불구불한, 끈질긴, 만물, 왕자, 그물, 앞으로'), chapterTitle: '弯曲',
    words: [W('弯曲', 'wānqū', 'curved; winding', '구불구불한', pos.adj), W('顽强', 'wánqiáng', 'tenacious', '끈질긴', pos.adj), W('万物', 'wànwù', 'all things', '만물'), W('王子', 'wángzǐ', 'prince', '왕자'), W('网', 'wǎng', 'net; network', '그물, 인터넷'), W('往后', 'wǎnghòu', 'from now on', '앞으로')],
    listen: [P('山路很弯曲。', 'Shānlù hěn wānqū.', 'The mountain road is winding.', '산길이 아주 구불구불해요.'), P('春天来了，万物复苏。', 'Chūntiān lái le, wànwù fùsū.', 'Spring has come and everything comes back to life.', '봄이 와서 만물이 소생해요.')],
    builds: [build('From now on I will get up early.', '앞으로는 일찍 일어날 거예요.', ['往后', '我', '要', '早', '起', '。'], ['王子', '网'])],
    fill: fill(['他用', null, '的意志战胜了疾病。'], ['顽强'], ['弯曲', '万物']),
    bubble: P('童话里的王子很勇敢。', 'Tónghuà lǐ de wángzǐ hěn yǒnggǎn.', 'The prince in the fairy tale is brave.', '동화 속 왕자는 용감해요.'),
    dialogue: [A('你在海边做什么？', 'Nǐ zài hǎibiān zuò shénme?', 'What are you doing at the seaside?', '바닷가에서 뭐 해요?'), B('帮爷爷收网，今天打了不少鱼。往后我每个周末都来帮忙。', 'Bāng yéye shōu wǎng, jīntiān dǎ le bù shǎo yú. Wǎnghòu wǒ měi ge zhōumò dōu lái bāngmáng.', 'Helping Grandpa pull in the nets; we caught quite a few fish today. From now on I will come help every weekend.', '할아버지가 그물 걷는 걸 도와요. 오늘 물고기를 꽤 잡았어요. 앞으로 주말마다 도우러 올 거예요.')],
    q: g('What will B do from now on?', 'B는 앞으로 무엇을 할 건가요?'),
    speaks: [speak(['他很顽强。'], 'Tā hěn wánqiáng.', 'He is very tenacious.', '그는 아주 끈질겨요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('弯曲', 'curved; winding', '구불구불한'), N('顽强', 'tenacious', '끈질긴'), N('万物', 'all things', '만물'), N('王子', 'prince', '왕자'), N('网', 'net; network', '그물, 인터넷'), N('往后', 'from now on', '앞으로')] }] },

  /* 228 */ { week: 228, title: g('Contact, former years, gaze, crisis, tiny, break the rules', '왕래하다, 예년, 바라보다, 위기, 미세한, 규정을 어기다'), chapterTitle: '往来',
    words: [W('往来', 'wǎnglái', 'to have contact; to go back and forth', '왕래하다', pos.verb), W('往年', 'wǎngnián', 'former years', '예년'), W('望', 'wàng', 'to gaze; to look', '바라보다', pos.verb), W('危机', 'wēijī', 'crisis', '위기'), W('微小', 'wēixiǎo', 'tiny', '미세한', pos.adj), W('违规', 'wéiguī', 'to break the rules', '규정을 어기다', pos.verb)],
    listen: [P('今年比往年冷。', 'Jīnnián bǐ wǎngnián lěng.', 'This year is colder than previous years.', '올해는 예년보다 추워요.'), P('他站在山顶望着远方。', 'Tā zhàn zài shāndǐng wàng zhe yuǎnfāng.', 'He stood on the mountaintop gazing into the distance.', '그는 산꼭대기에 서서 먼 곳을 바라봤어요.')],
    builds: [build('Parking here breaks the rules.', '여기에 주차하면 규정 위반이에요.', ['在', '这里', '停车', '是', '违规', '的', '。'], ['危机', '往来'])],
    fill: fill(['公司正面临一场', null, '。'], ['危机'], ['微小', '往年']),
    bubble: P('一个微小的变化也很重要。', 'Yí ge wēixiǎo de biànhuà yě hěn zhòngyào.', 'Even a tiny change matters.', '아주 작은 변화도 중요해요.'),
    dialogue: [A('两国之间的关系怎么样？', 'Liǎng guó zhī jiān de guānxi zěnmeyàng?', 'How are relations between the two countries?', '두 나라 사이 관계는 어때요?'), B('往来越来越多。往年有过一次危机，但现在好多了。', 'Wǎnglái yuè lái yuè duō. Wǎngnián yǒu guo yí cì wēijī, dàn xiànzài hǎo duō le.', 'There is more and more contact. There was a crisis in earlier years, but things are much better now.', '왕래가 점점 많아지고 있어요. 예전에 위기가 한 번 있었지만 지금은 훨씬 나아졌어요.')],
    q: g('How are relations now?', '지금 관계는 어떤가요?'),
    speaks: [speak(['我们一起望着星空。'], 'Wǒmen yìqǐ wàng zhe xīngkōng.', 'We gazed at the starry sky together.', '우리는 함께 별하늘을 바라봤어요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('往来', 'to have contact; to go back and forth', '왕래하다'), N('往年', 'former years', '예년'), N('望', 'to gaze; to look', '바라보다'), N('危机', 'crisis', '위기'), N('微小', 'tiny', '미세한'), N('违规', 'to break the rules', '규정을 어기다')] }] },

  /* 229 */ { week: 229, title: g('Safeguard, awkward, Go, last (a period), vitamin, until', '수호하다, 난처한, 바둑, 기간으로 하다, 비타민, ~까지'), chapterTitle: '维护',
    words: [W('维护', 'wéihù', 'to defend; to safeguard', '수호하다', pos.verb), W('为难', 'wéinán', 'awkward; to make things difficult', '난처한', pos.adj), W('围棋', 'wéiqí', 'Go (board game)', '바둑'), W('为期', 'wéiqī', 'to last (a period)', '기간으로 하다', pos.verb), W('维生素', 'wéishēngsù', 'vitamin', '비타민'), W('为止', 'wéizhǐ', 'up to; until', '~까지', pos.verb)],
    listen: [P('爷爷每天下围棋。', 'Yéye měi tiān xià wéiqí.', 'Grandpa plays Go every day.', '할아버지는 매일 바둑을 두세요.'), P('水果里有很多维生素。', 'Shuǐguǒ lǐ yǒu hěn duō wéishēngsù.', 'Fruit has lots of vitamins.', '과일에는 비타민이 많아요.')],
    builds: [build('We must safeguard the environment.', '우리는 환경을 지켜야 해요.', ['我们', '要', '维护', '环境', '。'], ['围棋', '为期'])],
    fill: fill(['到目前', null, '，一切都很顺利。'], ['为止'], ['为难', '维生素']),
    bubble: P('这次培训为期一周。', 'Zhè cì péixùn wéiqī yì zhōu.', 'This training lasts one week.', '이번 연수는 일주일 동안이에요.'),
    dialogue: [A('你能帮我请个假吗？', 'Nǐ néng bāng wǒ qǐng ge jià ma?', 'Can you ask for leave for me?', '휴가 신청 좀 대신 해 줄 수 있어요?'), B('这让我有点为难，老板说请假要自己申请。', 'Zhè ràng wǒ yǒudiǎn wéinán, lǎobǎn shuō qǐngjià yào zìjǐ shēnqǐng.', 'That puts me in an awkward spot; the boss says you have to request leave yourself.', '그건 좀 난처해요. 사장님이 휴가는 본인이 직접 신청해야 한대요.')],
    q: g('Why does B feel awkward?', 'B는 왜 난처해하나요?'),
    speaks: [speak(['你会下围棋吗？'], 'Nǐ huì xià wéiqí ma?', 'Can you play Go?', '바둑 둘 줄 알아요?')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('维护', 'to defend; to safeguard', '수호하다'), N('为难', 'awkward; to make things difficult', '난처한'), N('围棋', 'Go (board game)', '바둑'), N('为期', 'to last (a period)', '기간으로 하다'), N('维生素', 'vitamin', '비타민'), N('为止', 'up to; until', '~까지')] }] },

  /* 230 */ { week: 230, title: g('Wronged, entrust, not yet, not necessarily, minor, for this reason', '억울한, 위탁하다, 아직 ~않다, 반드시 ~한 것은 아니다, 미성년자, 이 때문에'), chapterTitle: '委屈',
    words: [W('委屈', 'wěiqu', 'wronged; to treat unfairly', '억울한', pos.adj), W('委托', 'wěituō', 'to entrust', '위탁하다', pos.verb), W('未', 'wèi', 'not yet', '아직 ~않다', pos.adv), W('未必', 'wèibì', 'not necessarily', '반드시 ~한 것은 아니다', pos.adv), W('未成年人', 'wèichéngniánrén', 'minor (under 18)', '미성년자'), W('为此', 'wèicǐ', 'for this reason', '이 때문에', pos.conj)],
    listen: [P('她觉得很委屈。', 'Tā juéde hěn wěiqu.', 'She feels wronged.', '그녀는 억울하다고 느껴요.'), P('未成年人不能喝酒。', 'Wèichéngniánrén bù néng hē jiǔ.', 'Minors cannot drink alcohol.', '미성년자는 술을 마실 수 없어요.')],
    builds: [build('I entrusted my friend to look after the cat.', '친구에게 고양이를 맡겼어요.', ['我', '委托', '朋友', '照顾', '猫', '。'], ['未必', '为此'])],
    fill: fill(['贵的东西', null, '就好。'], ['未必'], ['未', '委屈']),
    bubble: P('他错过了考试，为此很难过。', 'Tā cuòguò le kǎoshì, wèicǐ hěn nánguò.', 'He missed the exam and is upset about it.', '그는 시험을 놓쳐서 그 때문에 속상해해요.'),
    dialogue: [A('你的签证办好了吗？', 'Nǐ de qiānzhèng bàn hǎo le ma?', 'Is your visa done?', '비자 처리됐어요?'), B('还未办好。我委托了一家公司，他们说下周才能拿到。', 'Hái wèi bàn hǎo. Wǒ wěituō le yì jiā gōngsī, tāmen shuō xià zhōu cái néng ná dào.', 'Not yet. I asked a company to handle it, and they say I will only get it next week.', '아직이요. 대행사에 맡겼는데 다음 주에야 받을 수 있대요.')],
    q: g('When will B get the visa?', 'B는 언제 비자를 받나요?'),
    speaks: [speak(['别委屈自己。'], 'Bié wěiqu zìjǐ.', 'Do not be too hard on yourself.', '자신을 너무 힘들게 하지 마세요.')], notes: [{ h: g('Key words', '핵심 단어'), items: [N('委屈', 'wronged; to treat unfairly', '억울한'), N('委托', 'to entrust', '위탁하다'), N('未', 'not yet', '아직 ~않다'), N('未必', 'not necessarily', '반드시 ~한 것은 아니다'), N('未成年人', 'minor (under 18)', '미성년자'), N('为此', 'for this reason', '이 때문에')] }] },
];
