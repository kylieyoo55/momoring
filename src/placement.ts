// Adaptive placement test for all five languages.
// Each language has 5 bands (band 1 = first exam level ... band 5 = the 2-year target),
// 4 items per band. Items are listening or reading "what does this mean?" questions:
// no speaking, checked on the device. Chinese and Japanese always show romanization.
import { CEFR_LEVELS } from './certificates';
import { G, TL } from './content';
import { AutoItem, CourseTrack, autoItems } from './daily';

type Key = keyof typeof M;
export type Item = { t: string; r: string; opts: [Key | G, Key | G, Key | G, Key | G]; listen?: boolean };

// shared meanings (answer first in each item, the app shuffles)
const M = {
  thanks: { ko: '감사합니다', en: 'Thank you' },
  sorry: { ko: '미안합니다', en: 'Sorry' },
  bye: { ko: '안녕히 가세요', en: 'Goodbye' },
  okay: { ko: '괜찮아요', en: "It's okay" },
  imStudent: { ko: '저는 학생이에요', en: "I'm a student" },
  imTeacher: { ko: '저는 선생님이에요', en: "I'm a teacher" },
  imDoctor: { ko: '저는 의사예요', en: "I'm a doctor" },
  heStudent: { ko: '그는 학생이에요', en: 'He is a student' },
  whatName: { ko: '이름이 뭐예요?', en: "What's your name?" },
  whereLive: { ko: '어디 살아요?', en: 'Where do you live?' },
  howOld: { ko: '몇 살이에요?', en: 'How old are you?' },
  whatDrink: { ko: '뭐 마시고 싶어요?', en: 'What would you like to drink?' },
  myName: { ko: '제 이름은 ○○예요', en: 'My name is ...' },
  knowHer: { ko: '저는 그 사람을 알아요', en: 'I know that person' },
  isFriend: { ko: '그 사람은 제 친구예요', en: 'That person is my friend' },
  howMuch: { ko: '이건 얼마예요?', en: 'How much is this?' },
  whatThis: { ko: '이건 뭐예요?', en: 'What is this?' },
  whose: { ko: '이건 누구 거예요?', en: 'Whose is this?' },
  whereThis: { ko: '이건 어디 있어요?', en: 'Where is this?' },
  howMuchCoffee: { ko: '커피 한 잔에 얼마예요?', en: 'How much is a cup of coffee?' },
  orderCoffee: { ko: '커피 한 잔 주세요', en: 'A coffee, please' },
  likeCoffee: { ko: '커피 좋아해요', en: 'I like coffee' },
  noCoffee: { ko: '커피는 안 마셔요', en: "I don't drink coffee" },
  hotCoffee: { ko: '커피가 뜨거워요', en: 'The coffee is hot' },
  orderTea: { ko: '차 한 잔 주세요', en: 'A tea, please' },
  likeTea: { ko: '차를 좋아해요', en: 'I like tea' },
  noTea: { ko: '차는 안 마셔요', en: "I don't drink tea" },
  hotTea: { ko: '차가 뜨거워요', en: 'The tea is hot' },
  wentYesterday: { ko: '어제 친구와 (그곳에) 갔어요', en: 'I went there with a friend yesterday' },
  goTomorrow: { ko: '내일 친구와 (그곳에) 갈 거예요', en: "I'll go there with a friend tomorrow" },
  friendLikes: { ko: '친구는 그곳을 좋아해요', en: 'My friend likes that place' },
  wentAlone: { ko: '어제 혼자 (그곳에) 갔어요', en: 'I went there alone yesterday' },
  everBeen: { ko: '그 나라(곳)에 가 본 적 있어요?', en: 'Have you ever been there?' },
  willGo: { ko: '그곳에 갈 거예요?', en: 'Will you go there?' },
  liveThere: { ko: '그곳에 살아요?', en: 'Do you live there?' },
  fromThere: { ko: '그곳 사람이에요?', en: 'Are you from there?' },
  colder: { ko: '오늘은 어제보다 추워요', en: 'Today is colder than yesterday' },
  yColder: { ko: '어제는 오늘보다 추웠어요', en: 'Yesterday was colder than today' },
  asWarm: { ko: '오늘은 어제만큼 따뜻해요', en: 'Today is as warm as yesterday' },
  veryHot: { ko: '오늘은 아주 더워요', en: "It's very hot today" },
  hotter: { ko: '오늘은 어제보다 더워요', en: 'Today is hotter than yesterday' },
  yHotter: { ko: '어제는 오늘보다 더웠어요', en: 'Yesterday was hotter than today' },
  asCool: { ko: '오늘은 어제만큼 시원해요', en: 'Today is as cool as yesterday' },
  veryCold: { ko: '오늘은 아주 추워요', en: "It's very cold today" },
  watchingTv: { ko: '그는 지금 TV를 보고 있어요', en: 'He is watching TV right now' },
  noTv: { ko: '그는 TV를 안 봐요', en: "He doesn't watch TV" },
  watchedTv: { ko: '그는 어제 TV를 봤어요', en: 'He watched TV yesterday' },
  buyTv: { ko: '그는 TV를 사고 싶어해요', en: 'He wants to buy a TV' },
  photoOk: { ko: '여기서 사진 찍어도 돼요?', en: 'May I take photos here?' },
  photoNo: { ko: '여기서 사진 찍으면 안 돼요', en: "You can't take photos here" },
  photoPls: { ko: '사진 좀 찍어 주세요', en: 'Please take a photo' },
  photoPretty: { ko: '사진이 예뻐요', en: 'The photo is pretty' },
  rainTaxi: { ko: '비가 와서 택시로 돌아갈게요', en: "It's raining, so I'll take a taxi home" },
  rainWalk: { ko: '비가 와도 걸어서 갈게요', en: "I'll walk even if it rains" },
  noTaxi: { ko: '택시가 없어서 비를 맞았어요', en: 'There was no taxi, so I got wet' },
  rainStop: { ko: '비가 그치면 갈게요', en: "I'll go when the rain stops" },
  closeDoor: { ko: '문을 닫아 주세요', en: 'Please close the door' },
  openDoor: { ko: '문을 열어 주세요', en: 'Please open the door' },
  doorClosed: { ko: '문이 닫혔어요', en: 'The door is closed' },
  waitDoor: { ko: '문 앞에서 기다려 주세요', en: 'Please wait by the door' },
  phoneTaken: { ko: '남동생이 제 휴대폰을 가져갔어요', en: 'My younger brother took my phone' },
  iTook: { ko: '제가 남동생 휴대폰을 가져갔어요', en: "I took my brother's phone" },
  boughtPhone: { ko: '남동생에게 휴대폰을 사 줬어요', en: 'I bought my brother a phone' },
  brotherLost: { ko: '남동생이 휴대폰을 잃어버렸어요', en: 'My brother lost his phone' },
  tiredHappy: { ko: '피곤하지만 기뻐요', en: "Although I'm tired, I'm happy" },
  tiredMood: { ko: '피곤해서 기분이 안 좋아요', en: "I'm tired, so I'm in a bad mood" },
  happyNotTired: { ko: '기뻐서 피곤하지 않아요', en: "I'm happy, so I'm not tired" },
  restIfTired: { ko: '피곤하면 쉬세요', en: "If you're tired, rest" },
  rainNoGo: { ko: '내일 비가 오면 우리는 안 갈 거예요', en: "If it rains tomorrow, we won't go" },
  rainStillGo: { ko: '내일 비가 와도 우리는 갈 거예요', en: "Even if it rains tomorrow, we'll go" },
  rainedYesterday: { ko: '어제 비가 와서 안 갔어요', en: "It rained yesterday, so we didn't go" },
  noRainTomorrow: { ko: '내일은 비가 안 올 거예요', en: "It won't rain tomorrow" },
  lostKey: { ko: '열쇠를 잃어버렸어요', en: 'I lost my key' },
  foundKey: { ko: '열쇠를 찾았어요', en: 'I found my key' },
  lendKey: { ko: '열쇠를 빌려주세요', en: 'Please lend me the key' },
  noKey: { ko: '열쇠가 필요 없어요', en: "I don't need a key" },
  praised: { ko: '선생님께 칭찬을 받았어요', en: 'I was praised by the teacher' },
  iPraised: { ko: '제가 선생님을 칭찬했어요', en: 'I praised the teacher' },
  scolded: { ko: '선생님께 혼났어요', en: 'I was scolded by the teacher' },
  teacherAway: { ko: '선생님이 안 계셨어요', en: "The teacher wasn't there" },
  busyNoPush: { ko: '바쁘면 무리하지 않아도 돼요', en: "If you're busy, you don't have to push yourself" },
  busyMust: { ko: '바빠도 꼭 와야 해요', en: "Even if you're busy, you must come" },
  busyCouldnt: { ko: '바빠서 못 갔어요', en: "I was busy, so I couldn't go" },
  notBusyHelp: { ko: '바쁘지 않으면 도와주세요', en: "If you're not busy, please help" },
  seemsTired: { ko: '그는 피곤한 것 같아요', en: 'He seems tired' },
  notTired: { ko: '그는 전혀 피곤하지 않아요', en: "He isn't tired at all" },
  saidTired: { ko: '그는 피곤하다고 말했어요', en: 'He said he was tired' },
  sleptTired: { ko: '그는 피곤해서 잤어요', en: 'He was tired, so he slept' },
  recommendBook: { ko: '이 책을 읽어 보길 추천해요', en: 'I recommend you read this book' },
  dontRead: { ko: '이 책은 읽지 마세요', en: "Don't read this book" },
  readAlready: { ko: '이 책을 이미 읽었어요', en: 'I already read this book' },
  borrowedBook: { ko: '이 책을 빌려 갔어요', en: 'I borrowed this book' },
  runAnyWeather: { ko: '날씨가 어떻든 그는 매일 달려요', en: 'No matter the weather, he runs every day' },
  runGoodOnly: { ko: '날씨가 좋을 때만 달려요', en: 'He runs only when the weather is good' },
  stoppedRun: { ko: '날씨 때문에 달리기를 그만뒀어요', en: 'He stopped running because of the weather' },
  askedWeather: { ko: '날씨가 어떤지 물어봤어요', en: 'He asked what the weather was like' },
  discussAgain: { ko: '이 문제는 다시 논의해야 해요', en: 'We need to discuss this issue again' },
  solved: { ko: '이 문제는 이미 해결됐어요', en: 'This issue is already solved' },
  tooEasy: { ko: '이 문제는 너무 쉬워요', en: 'This question is too easy' },
  noTalk: { ko: '이 문제는 이야기하고 싶지 않아요', en: "I don't want to talk about this" },
  callsMom: { ko: '아무리 바빠도 매일 엄마에게 전화해요', en: 'Even when busy, she calls her mom every day' },
  tooBusyCall: { ko: '바빠서 엄마에게 전화를 못 해요', en: "She's too busy to call her mom" },
  momCalls: { ko: '엄마가 매일 그녀에게 전화해요', en: 'Her mom calls her every day' },
  callsWhenBusy: { ko: '바쁠 때만 엄마에게 전화해요', en: 'She calls her mom only when busy' },
  notOnlyAlso: { ko: '그 언어뿐 아니라 일본어도 할 줄 알아요', en: 'Not only that language, but Japanese too' },
  onlyOne: { ko: '그 언어만 할 줄 알아요', en: 'Only that one language' },
  wantsJp: { ko: '일본어를 배우고 싶어해요', en: 'Wants to learn Japanese' },
  jpBetter: { ko: '그 언어보다 일본어를 더 잘해요', en: 'Japanese is better than that language' },
  planHard: { ko: '이 계획을 실현하는 데에는 과제가 많아요', en: 'Carrying out this plan has many challenges' },
  planDone: { ko: '이 계획은 이미 실현됐어요', en: 'This plan is already done' },
  planFine: { ko: '이 계획에는 문제가 없어요', en: 'This plan has no problems' },
  planCancel: { ko: '이 계획은 취소됐어요', en: 'This plan was cancelled' },
  busyButOut: { ko: '그는 바쁜 것치고는 자주 놀러 가요', en: 'For someone so busy, he goes out a lot' },
  busyNoOut: { ko: '그는 바빠서 놀러 가지 못해요', en: "He's too busy to go out" },
  freeOut: { ko: '그는 한가해서 자주 놀러 가요', en: "He's free, so he goes out often" },
  hatesOut: { ko: '그는 놀러 가는 걸 싫어해요', en: 'He hates going out' },
  effortPass: { ko: '노력했기 때문에 합격할 수 있었어요', en: 'It is precisely because I worked hard that I passed' },
  effortFail: { ko: '노력했지만 떨어졌어요', en: 'I worked hard but failed' },
  noEffortPass: { ko: '노력하지 않아도 합격했어요', en: 'I passed without effort' },
  mustEffort: { ko: '합격하려면 노력해야 해요', en: 'You must work hard to pass' },
  gameAnyway: { ko: '비가 오든 말든 경기는 열려요', en: 'Rain or not, the game will be held' },
  gameCancel: { ko: '비가 오면 경기는 취소돼요', en: 'If it rains, the game is cancelled' },
  gameDelayed: { ko: '비 때문에 경기가 연기됐어요', en: 'The game was postponed due to rain' },
  gameAfter: { ko: '비가 그친 뒤에 경기를 했어요', en: 'They played after the rain stopped' },
  ratherGo: { ko: '집에서 기다리느니 우리가 찾아가는 게 나아요', en: "Rather than wait at home, we'd better go find him" },
  waitBest: { ko: '집에서 기다리는 게 제일 좋아요', en: 'Waiting at home is best' },
  heComes: { ko: '그가 우리를 찾으러 올 거예요', en: "He'll come to find us" },
  cantFind: { ko: '우리는 그를 찾을 수 없었어요', en: "We couldn't find him" },
  policyAttention: { ko: '이 정책의 시행은 폭넓은 관심을 끌었어요', en: 'Carrying out this policy drew wide attention' },
  policyNotYet: { ko: '이 정책은 아직 시행되지 않았어요', en: "This policy hasn't been carried out yet" },
  policyNoOpp: { ko: '이 정책에 반대하는 사람이 없어요', en: 'No one opposes this policy' },
  policyEnd: { ko: '이 정책은 곧 폐지될 거예요', en: 'This policy will soon be scrapped' },
  onceDecided: { ko: '그는 일단 결정하면 쉽게 바꾸지 않아요', en: "Once he decides, he won't easily change it" },
  oftenChanges: { ko: '그는 결정을 자주 바꿔요', en: 'He often changes his decisions' },
  hardDecide: { ko: '그는 결정을 잘 못 내려요', en: 'He finds it hard to decide' },
  followsOthers: { ko: '그는 다른 사람의 결정을 따라요', en: "He follows other people's decisions" },
  costsPrices: { ko: '비용이 올라서 회사는 가격을 올릴 수밖에 없었어요', en: 'Costs rose, so the company had to raise prices' },
  lowered: { ko: '회사는 가격을 내렸어요', en: 'The company lowered prices' },
  costsSame: { ko: '비용은 그대로였어요', en: 'Costs stayed the same' },
  cutCosts: { ko: '회사는 비용을 줄이기로 했어요', en: 'The company decided to cut costs' },
  recovery: { ko: '경기 회복에 따라 고용도 나아지고 있어요', en: 'With the recovery, jobs are improving too' },
  worsening: { ko: '경기가 나빠져 실업이 늘고 있어요', en: 'The economy is worsening and unemployment is rising' },
  noRelation: { ko: '고용은 경기와 관계없어요', en: 'Jobs have nothing to do with the economy' },
  recoveredFewer: { ko: '경기는 회복됐지만 일자리는 줄었어요', en: 'The economy recovered but jobs fell' },
  mustAgree: { ko: '그의 의견에 찬성하지 않을 수 없어요', en: 'I have no choice but to agree with him' },
  neverAgree: { ko: '그의 의견에 절대 찬성할 수 없어요', en: 'I can never agree with him' },
  notHeard: { ko: '그의 의견을 아직 못 들었어요', en: "I haven't heard his opinion yet" },
  heAgreed: { ko: '그가 제 의견에 찬성했어요', en: 'He agreed with me' },
  convenientBut: { ko: '편리해지는 반면 문제도 늘고 있어요', en: "It's getting convenient, but problems are growing too" },
  problemsGone: { ko: '편리해져서 문제가 사라졌어요', en: 'It became convenient, so problems disappeared' },
  inconvenient: { ko: '불편해서 문제가 많아요', en: "It's inconvenient, so there are many problems" },
  notConvenient: { ko: '문제가 많아서 편리하지 않아요', en: "There are many problems, so it's not convenient" },
  deadlineTight: { ko: '마감에 맞출 수 있을지 아슬아슬해요', en: "It's touch-and-go whether we make the deadline" },
  deadlinePassed: { ko: '마감은 이미 지났어요', en: 'The deadline has passed' },
  plentyTime: { ko: '마감까지 시간이 충분해요', en: 'There is plenty of time' },
  extended: { ko: '마감이 연장됐어요', en: 'The deadline was extended' },
  postponed: { ko: '회의는 추후 공지가 있을 때까지 연기됐어요', en: 'The meeting is postponed until further notice' },
  asScheduled: { ko: '회의는 예정대로 열려요', en: 'The meeting will go ahead as scheduled' },
  justEnded: { ko: '회의가 방금 끝났어요', en: 'The meeting just ended' },
  roomChanged: { ko: '회의 장소가 바뀌었어요', en: 'The meeting room changed' },
} satisfies Record<string, G>;

const I = (t: string, r: string, opts: [Key | G, Key | G, Key | G, Key | G], listen = false): Item => ({ t, r, opts, listen });

const T = {
  thanks: ['thanks', 'sorry', 'bye', 'okay'] as [Key, Key, Key, Key],
  student: ['imStudent', 'imTeacher', 'imDoctor', 'heStudent'] as [Key, Key, Key, Key],
  howMuch: ['howMuch', 'whatThis', 'whose', 'whereThis'] as [Key, Key, Key, Key],
  name: ['myName', 'knowHer', 'isFriend', 'imStudent'] as [Key, Key, Key, Key],
  went: ['wentYesterday', 'goTomorrow', 'friendLikes', 'wentAlone'] as [Key, Key, Key, Key],
  been: ['everBeen', 'willGo', 'liveThere', 'fromThere'] as [Key, Key, Key, Key],
  colder: ['colder', 'yColder', 'asWarm', 'veryHot'] as [Key, Key, Key, Key],
  hotter: ['hotter', 'yHotter', 'asCool', 'veryCold'] as [Key, Key, Key, Key],
  tv: ['watchingTv', 'noTv', 'watchedTv', 'buyTv'] as [Key, Key, Key, Key],
  door: ['closeDoor', 'openDoor', 'doorClosed', 'waitDoor'] as [Key, Key, Key, Key],
  phone: ['phoneTaken', 'iTook', 'boughtPhone', 'brotherLost'] as [Key, Key, Key, Key],
  tired: ['tiredHappy', 'tiredMood', 'happyNotTired', 'restIfTired'] as [Key, Key, Key, Key],
  rain: ['rainNoGo', 'rainStillGo', 'rainedYesterday', 'noRainTomorrow'] as [Key, Key, Key, Key],
  key: ['lostKey', 'foundKey', 'lendKey', 'noKey'] as [Key, Key, Key, Key],
  run: ['runAnyWeather', 'runGoodOnly', 'stoppedRun', 'askedWeather'] as [Key, Key, Key, Key],
  discuss: ['discussAgain', 'solved', 'tooEasy', 'noTalk'] as [Key, Key, Key, Key],
  mom: ['callsMom', 'tooBusyCall', 'momCalls', 'callsWhenBusy'] as [Key, Key, Key, Key],
  notOnly: ['notOnlyAlso', 'onlyOne', 'wantsJp', 'jpBetter'] as [Key, Key, Key, Key],
  rather: ['ratherGo', 'waitBest', 'heComes', 'cantFind'] as [Key, Key, Key, Key],
  policy: ['policyAttention', 'policyNotYet', 'policyNoOpp', 'policyEnd'] as [Key, Key, Key, Key],
  once: ['onceDecided', 'oftenChanges', 'hardDecide', 'followsOthers'] as [Key, Key, Key, Key],
  costs: ['costsPrices', 'lowered', 'costsSame', 'cutCosts'] as [Key, Key, Key, Key],
};

export const BANK: Record<TL, Item[][]> = {
  zh: [
    [I('谢谢', 'xièxie', T.thanks, true), I('我是学生。', 'Wǒ shì xuésheng.', T.student), I('你叫什么名字？', 'Nǐ jiào shénme míngzi?', ['whatName', 'whereLive', 'howOld', 'whatDrink'], true), I('一杯咖啡多少钱？', 'Yì bēi kāfēi duōshao qián?', ['howMuchCoffee', 'orderCoffee', 'likeCoffee', 'whereThis'])],
    [I('我昨天跟朋友去了商店。', 'Wǒ zuótiān gēn péngyou qùle shāngdiàn.', [{ ko: '어제 친구와 상점에 갔어요', en: 'I went to the store with a friend yesterday' }, { ko: '내일 친구와 상점에 갈 거예요', en: "I'll go to the store with a friend tomorrow" }, { ko: '친구는 상점을(를) 좋아해요', en: 'My friend likes the store' }, { ko: '어제 혼자 상점에 갔어요', en: 'I went to the store alone yesterday' }], true), I('你去过中国吗？', 'Nǐ qùguo Zhōngguó ma?', [{ ko: '중국에 가 본 적 있어요?', en: "Have you ever been to China?" }, { ko: '중국에 갈 거예요?', en: "Will you go to China?" }, { ko: '중국에 살아요?', en: "Do you live in China?" }, { ko: '중국 사람이에요?', en: "Are you from China?" }]), I('今天比昨天冷。', 'Jīntiān bǐ zuótiān lěng.', T.colder, true), I('他正在看电视呢。', 'Tā zhèngzài kàn diànshì ne.', T.tv)],
    [I('请把门关上。', 'Qǐng bǎ mén guānshang.', T.door, true), I('我的手机被弟弟拿走了。', 'Wǒ de shǒujī bèi dìdi názǒu le.', T.phone), I('虽然很累，但是我很高兴。', 'Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.', T.tired, true), I('如果明天下雨，我们就不去了。', 'Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.', T.rain)],
    [I('无论天气怎么样，他都坚持跑步。', 'Wúlùn tiānqì zěnmeyàng, tā dōu jiānchí pǎobù.', T.run, true), I('这个问题我们需要再讨论一下。', 'Zhège wèntí wǒmen xūyào zài tǎolùn yíxià.', T.discuss), I('即使很忙，她也每天给妈妈打电话。', 'Jíshǐ hěn máng, tā yě měitiān gěi māma dǎ diànhuà.', T.mom, true), I('他不仅会说汉语，甚至还会说日语。', 'Tā bùjǐn huì shuō Hànyǔ, shènzhì hái huì shuō Rìyǔ.', [{ ko: '그는 중국어뿐 아니라 일본어도 할 줄 알아요', en: "He can speak not only Chinese but also Japanese" }, { ko: '그는 일본어만 할 줄 알아요', en: "He can only speak Japanese" }, { ko: '그는 중국어를 배우고 싶어해요', en: "He wants to learn Chinese" }, { ko: '중국어가 그에게 일본어보다 어려워요', en: "Chinese is harder for him than Japanese" }])],
    [I('与其在家等，不如我们主动去找他。', 'Yǔqí zài jiā děng, bùrú wǒmen zhǔdòng qù zhǎo tā.', T.rather, true), I('这项政策的实施引起了广泛关注。', 'Zhè xiàng zhèngcè de shíshī yǐnqǐle guǎngfàn guānzhù.', T.policy), I('他一旦做出决定，就不会轻易改变。', 'Tā yídàn zuòchū juédìng, jiù bú huì qīngyì gǎibiàn.', T.once, true), I('由于成本上涨，公司不得不提高价格。', 'Yóuyú chéngběn shàngzhǎng, gōngsī bùdébù tígāo jiàgé.', T.costs)],
  ],
  ja: [
    [I('ありがとうございます', 'arigatō gozaimasu', T.thanks, true), I('わたしは がくせいです。', 'Watashi wa gakusei desu.', T.student), I('これは いくらですか。', 'Kore wa ikura desu ka.', T.howMuch, true), I('コーヒーを ください。', 'Kōhī o kudasai.', ['orderCoffee', 'likeCoffee', 'noCoffee', 'hotCoffee'])],
    [I('きのう ともだちと えいがかんに いきました。', 'Kinō tomodachi to eigakan ni ikimashita.', [{ ko: '어제 친구와 영화관에 갔어요', en: 'I went to the cinema with a friend yesterday' }, { ko: '내일 친구와 영화관에 갈 거예요', en: "I'll go to the cinema with a friend tomorrow" }, { ko: '친구는 영화관을(를) 좋아해요', en: 'My friend likes the cinema' }, { ko: '어제 혼자 영화관에 갔어요', en: 'I went to the cinema alone yesterday' }], true), I('にほんへ いったことが ありますか。', 'Nihon e itta koto ga arimasu ka.', [{ ko: '일본에 가 본 적 있어요?', en: "Have you ever been to Japan?" }, { ko: '일본에 갈 거예요?', en: "Will you go to Japan?" }, { ko: '일본에 살아요?', en: "Do you live in Japan?" }, { ko: '일본 사람이에요?', en: "Are you from Japan?" }]), I('ここで しゃしんを とっても いいですか。', 'Koko de shashin o tottemo ii desu ka.', ['photoOk', 'photoNo', 'photoPls', 'photoPretty'], true), I('あめが ふって いるので、タクシーで かえります。', 'Ame ga futte iru node, takushī de kaerimasu.', ['rainTaxi', 'rainWalk', 'noTaxi', 'rainStop'])],
    [I('かぎを なくして しまいました。', 'Kagi o nakushite shimaimashita.', T.key, true), I('せんせいに ほめられました。', 'Sensei ni homeraremashita.', ['praised', 'iPraised', 'scolded', 'teacherAway']), I('いそがしければ、むりしなくても いいですよ。', 'Isogashikereba, muri shinakute mo ii desu yo.', ['busyNoPush', 'busyMust', 'busyCouldnt', 'notBusyHelp'], true), I('かれは つかれて いるようです。', 'Kare wa tsukarete iru yō desu.', ['seemsTired', 'notTired', 'saidTired', 'sleptTired'])],
    [I('この計画は 実現するに あたって 課題が 多い。', 'Kono keikaku wa jitsugen suru ni atatte kadai ga ōi.', ['planHard', 'planDone', 'planFine', 'planCancel'], true), I('彼は 忙しい わりに よく 遊びに 行く。', 'Kare wa isogashii wari ni yoku asobi ni iku.', ['busyButOut', 'busyNoOut', 'freeOut', 'hatesOut']), I('努力した からこそ、合格できたのだ。', 'Doryoku shita kara koso, gōkaku dekita no da.', ['effortPass', 'effortFail', 'noEffortPass', 'mustEffort'], true), I('雨が 降ろうと、試合は 行われる。', 'Ame ga furou to, shiai wa okonawareru.', ['gameAnyway', 'gameCancel', 'gameDelayed', 'gameAfter'])],
    [I('景気の回復に伴い、雇用も改善しつつある。', 'Keiki no kaifuku ni tomonai, koyō mo kaizen shitsutsu aru.', ['recovery', 'worsening', 'noRelation', 'recoveredFewer'], true), I('彼の意見に賛成せざるを得ない。', 'Kare no iken ni sansei sezaru o enai.', ['mustAgree', 'neverAgree', 'notHeard', 'heAgreed']), I('便利になる反面、問題も増えている。', 'Benri ni naru hanmen, mondai mo fuete iru.', ['convenientBut', 'problemsGone', 'inconvenient', 'notConvenient'], true), I('締め切りに間に合うかどうか、微妙なところだ。', 'Shimekiri ni maniau ka dō ka, bimyō na tokoro da.', ['deadlineTight', 'deadlinePassed', 'plentyTime', 'extended'])],
  ],
  tr: [
    [I('Teşekkür ederim.', '', T.thanks, true), I('Benim adım Ayşe.', '', [{ ko: '제 이름은 아이셰예요', en: 'My name is Ayşe' }, { ko: '이름이 뭐예요?', en: "What's your name?" }, { ko: '저는 학생이에요', en: "I'm a student" }, { ko: '저는 선생님이에요', en: "I'm a teacher" }]), I('Bu ne kadar?', '', T.howMuch, true), I('Bir çay lütfen.', '', ['orderTea', 'likeTea', 'noTea', 'hotTea'])],
    [I('Dün arkadaşımla sinemaya gittim.', '', [{ ko: '어제 친구와 영화관에 갔어요', en: 'I went to the cinema with a friend yesterday' }, { ko: '내일 친구와 영화관에 갈 거예요', en: "I'll go to the cinema with a friend tomorrow" }, { ko: '친구는 영화관을(를) 좋아해요', en: 'My friend likes the cinema' }, { ko: '어제 혼자 영화관에 갔어요', en: 'I went to the cinema alone yesterday' }], true), I("Hiç Türkiye'ye gittin mi?", '', [{ ko: '터키에 가 본 적 있어요?', en: "Have you ever been to Turkey?" }, { ko: '터키에 갈 거예요?', en: "Will you go to Turkey?" }, { ko: '터키에 살아요?', en: "Do you live in Turkey?" }, { ko: '터키 사람이에요?', en: "Are you from Turkey?" }]), I('Bugün dünden daha soğuk.', '', T.colder, true), I('Şu anda televizyon izliyor.', '', T.tv)],
    [I('Yağmur yağarsa gitmeyeceğiz.', '', T.rain, true), I('Yorgun olmama rağmen mutluyum.', '', T.tired), I('Anahtarımı kaybettim.', '', T.key, true), I('Bu kitabı okumanı tavsiye ederim.', '', ['recommendBook', 'dontRead', 'readAlready', 'borrowedBook'])],
    [I('Hava nasıl olursa olsun, her gün koşuyor.', '', T.run, true), I('Bu konuyu tekrar konuşmamız gerekiyor.', '', T.discuss), I('Ne kadar meşgul olsa da annesini her gün arıyor.', '', T.mom, true), I('Sadece Türkçe değil, Japonca da konuşabiliyor.', '', [{ ko: '그녀는 터키어뿐 아니라 일본어도 할 줄 알아요', en: "She can speak not only Turkish but also Japanese" }, { ko: '그녀는 일본어만 할 줄 알아요', en: "She can only speak Japanese" }, { ko: '그녀는 터키어를 배우고 싶어해요', en: "She wants to learn Turkish" }, { ko: '그녀에게 터키어는 일본어보다 어려워요', en: "Turkish is harder for her than Japanese" }])],
    [I('Evde beklemektense gidip onu bulalım.', '', T.rather, true), I('Bu politikanın uygulanması geniş ilgi gördü.', '', T.policy), I('Bir kez karar verdi mi, kolay kolay değiştirmez.', '', T.once, true), I('Maliyetler arttığı için şirket fiyatları yükseltmek zorunda kaldı.', '', T.costs)],
  ],
  id: [
    [I('Terima kasih.', '', T.thanks, true), I('Nama saya Budi.', '', [{ ko: '제 이름은 부디예요', en: 'My name is Budi' }, { ko: '이름이 뭐예요?', en: "What's your name?" }, { ko: '저는 학생이에요', en: "I'm a student" }, { ko: '저는 선생님이에요', en: "I'm a teacher" }]), I('Ini berapa?', '', T.howMuch, true), I('Saya mau kopi satu.', '', ['orderCoffee', 'likeCoffee', 'noCoffee', 'hotCoffee'])],
    [I('Kemarin saya pergi ke pasar dengan teman.', '', [{ ko: '어제 친구와 시장에 갔어요', en: 'I went to the market with a friend yesterday' }, { ko: '내일 친구와 시장에 갈 거예요', en: "I'll go to the market with a friend tomorrow" }, { ko: '친구는 시장을(를) 좋아해요', en: 'My friend likes the market' }, { ko: '어제 혼자 시장에 갔어요', en: 'I went to the market alone yesterday' }], true), I('Apakah kamu pernah ke Bali?', '', [{ ko: '발리에 가 본 적 있어요?', en: "Have you ever been to Bali?" }, { ko: '발리에 갈 거예요?', en: "Will you go to Bali?" }, { ko: '발리에 살아요?', en: "Do you live in Bali?" }, { ko: '발리 사람이에요?', en: "Are you from Bali?" }]), I('Hari ini lebih panas daripada kemarin.', '', T.hotter, true), I('Dia sedang menonton TV.', '', T.tv)],
    [I('Kalau besok hujan, kami tidak jadi pergi.', '', T.rain, true), I('Walaupun capek, saya senang.', '', T.tired), I('Kunci saya hilang.', '', T.key, true), I('Tolong tutup pintunya.', '', T.door)],
    [I('Bagaimanapun cuacanya, dia tetap lari setiap hari.', '', T.run, true), I('Masalah ini perlu kita bahas lagi.', '', T.discuss), I('Meskipun sibuk, dia selalu menelepon ibunya setiap hari.', '', T.mom, true), I('Dia tidak hanya bisa berbahasa Indonesia, tetapi juga bahasa Jepang.', '', [{ ko: '그는 인도네시아어뿐 아니라 일본어도 할 줄 알아요', en: "He can speak not only Indonesian but also Japanese" }, { ko: '그는 일본어만 할 줄 알아요', en: "He can only speak Japanese" }, { ko: '그는 인도네시아어를 배우고 싶어해요', en: "He wants to learn Indonesian" }, { ko: '그에게 인도네시아어는 일본어보다 어려워요', en: "Indonesian is harder for him than Japanese" }])],
    [I('Daripada menunggu di rumah, lebih baik kita mencarinya.', '', T.rather, true), I('Penerapan kebijakan ini menarik perhatian luas.', '', T.policy), I('Sekali dia mengambil keputusan, dia tidak mudah mengubahnya.', '', T.once, true), I('Karena biaya naik, perusahaan terpaksa menaikkan harga.', '', T.costs)],
  ],
  en: [
    [I('Thank you.', '', T.thanks, true), I('My name is Kris.', '', [{ ko: '제 이름은 크리스예요', en: 'My name is Kris' }, { ko: '이름이 뭐예요?', en: "What's your name?" }, { ko: '저는 학생이에요', en: "I'm a student" }, { ko: '저는 선생님이에요', en: "I'm a teacher" }]), I('How much is this?', '', T.howMuch, true), I('A coffee, please.', '', ['orderCoffee', 'likeCoffee', 'noCoffee', 'hotCoffee'])],
    [I('I went to the cinema with a friend yesterday.', '', [{ ko: '어제 친구와 영화관에 갔어요', en: 'I went to the cinema with a friend yesterday' }, { ko: '내일 친구와 영화관에 갈 거예요', en: "I'll go to the cinema with a friend tomorrow" }, { ko: '친구는 영화관을(를) 좋아해요', en: 'My friend likes the cinema' }, { ko: '어제 혼자 영화관에 갔어요', en: 'I went to the cinema alone yesterday' }], true), I('Have you ever been to London?', '', [{ ko: '런던에 가 본 적 있어요?', en: "Have you ever been to London?" }, { ko: '런던에 갈 거예요?', en: "Will you go to London?" }, { ko: '런던에 살아요?', en: "Do you live in London?" }, { ko: '런던 사람이에요?', en: "Are you from London?" }]), I('Today is colder than yesterday.', '', T.colder, true), I('He is watching TV right now.', '', T.tv)],
    [I("If it rains tomorrow, we won't go.", '', T.rain, true), I("Although I'm tired, I'm happy.", '', T.tired), I('My phone was taken by my younger brother.', '', T.phone, true), I('Please close the door.', '', T.door)],
    [I('The meeting has been postponed until further notice.', '', ['postponed', 'asScheduled', 'justEnded', 'roomChanged'], true), I('Regardless of the weather, he goes running every day.', '', T.run), I('We need to discuss this issue again.', '', T.discuss, true), I('Not only does she speak English, but she also speaks Japanese.', '', [{ ko: '그녀는 영어뿐 아니라 일본어도 할 줄 알아요', en: "She speaks not only English but also Japanese" }, { ko: '그녀는 일본어만 할 줄 알아요', en: "She can only speak Japanese" }, { ko: '그녀는 영어를 배우고 싶어해요', en: "She wants to learn English" }, { ko: '그녀에게 영어는 일본어보다 어려워요', en: "English is harder for her than Japanese" }])],
    [I("Rather than wait at home, we'd better go and find him.", '', T.rather, true), I('The implementation of the policy drew widespread attention.', '', T.policy), I('Once he has made up his mind, he rarely changes it.', '', T.once, true), I('Due to rising costs, the company was forced to raise its prices.', '', T.costs)],
  ],
};

export const meaning = (k: Key): G => M[k];

/** What each band is called in that language's exam world (index = band, 0 = none). */
export const BAND_LABEL: Record<TL, string[]> = {
  zh: ['처음부터', 'HSK 1급', 'HSK 2급', 'HSK 3급', 'HSK 4급', 'HSK 5급', 'HSK 6급', 'HSK 7급', 'HSK 8급', 'HSK 9급'],
  ja: ['처음부터', 'JLPT N5', 'JLPT N4', 'JLPT N3', 'JLPT N2', 'JLPT N1'],
  tr: ['처음부터', 'FLEX 1', 'FLEX 2', 'FLEX 3', 'FLEX 4', 'FLEX 5', 'FLEX 6', 'FLEX 7'],
  id: ['처음부터', 'UKBI 1', 'UKBI 2', 'UKBI 3', 'UKBI 4', 'UKBI 5', 'UKBI 6', 'UKBI 7'],
  en: ['처음부터', 'TOEIC L&R 1', 'TOEIC L&R 2', 'TOEIC L&R 3', 'TOEIC L&R 4', 'TOEIC L&R 5', 'TOEIC L&R 6', 'TOEIC L&R 7'],
};
const ID_OPI_LABELS = ['처음부터', 'OPI 1 · Novice Low', 'OPI 2 · Novice Mid', 'OPI 3 · Novice High', 'OPI 4 · Intermediate', 'OPI 5 · Interm. High', 'OPI 6 · Advanced', 'OPI 7 · Superior'];
const TR_TYS_LABELS = ['처음부터', 'TYS 1 · Pre-A1', 'TYS 2 · A1', 'TYS 3 · A2', 'TYS 4 · B1', 'TYS 5 · B2', 'TYS 6 · C1', 'TYS 7 · C2'];
const EN_SW_LABELS = ['처음부터', 'TOEIC S&W 1', 'TOEIC S&W 2', 'TOEIC S&W 3', 'TOEIC S&W 4', 'TOEIC S&W 5', 'TOEIC S&W 6', 'TOEIC S&W 7'];
/** One name per level for each goal: exam goals use the exam's name, conversation goals use the 7-level CEFR ladder (Pre-A1..C2). */
export const bandLabel = (tl: TL, band: number, nl: 'en' | 'ko', goal: 'exam' | 'conversation' = 'exam', exam?: string | null) => {
  if (goal === 'conversation') {
    const lv = CEFR_LEVELS[Math.max(0, Math.min(band, CEFR_LEVELS.length - 1))];
    return nl === 'ko' ? `${lv.cefr} · ${lv.ko}` : `${lv.cefr} · ${lv.en}`;
  }
  if (band === 0) return nl === 'ko' ? 'Pre-A1 · 완전 입문' : 'Pre-A1 · Starter';
  if (tl === 'id' && exam === 'OPI') return ID_OPI_LABELS[Math.min(band, ID_OPI_LABELS.length - 1)];
  if (tl === 'tr' && exam === 'TYS') return TR_TYS_LABELS[Math.min(band, TR_TYS_LABELS.length - 1)];
  if (tl === 'en' && exam === 'TOEIC S&W') return EN_SW_LABELS[Math.min(band, EN_SW_LABELS.length - 1)];
  return BAND_LABEL[tl][Math.min(band, BAND_LABEL[tl].length - 1)];
};

/** Week of the daily plan to start at after passing `band` (0 = Pre-A1 week 1 .. 6 = C2). */
export const START_WEEK = [1, 11, 25, 41, 57, 73, 89, 104, 104, 104];
export const START_WEEK_JA = [1, 16, 36, 56, 81, 106, 129, 150, 150, 150];
export const startWeekFor = (tl: TL | null | undefined, band: number) => (tl === 'ja' || tl === 'id' || tl === 'tr' || tl === 'en' ? START_WEEK_JA : START_WEEK)[band] ?? 1;
/** Highest placement band for a goal: exam goals use every level in BAND_LABEL (zh: HSK 9), conversation stops at 5. */
export const maxBand = (tl: TL, goal: 'exam' | 'conversation') => (goal === 'exam' ? BAND_LABEL[tl].length - 1 : 5);

/**
 * Adaptive Placement Test Engine (Phase 0):
 * - Starts at Tier 1 (band 1) and increases difficulty on consecutive correct answers (2 in a row).
 * - Supports explicit `skipped: true` ("모르겠어요 / Skip") to prevent guessing.
 * - Early stop: immediately terminates once cumulative (wrong + skipped) reaches 4.
 * - Max 12–15 questions (`maxQ = 15`).
 * - Returns both the raw reached band and a half-step conservative starting week/chapter + unlocks earlier chapters.
 */
export type Answer = { band: number; idx: number; ok: boolean; skipped?: boolean };

export function conservativeStartWeek(tl: TL | null | undefined, rawBand: number): number {
  if (rawBand <= 0) return 1;
  const prevW = startWeekFor(tl, rawBand - 1);
  const currW = startWeekFor(tl, rawBand);
  // Half-step conservative placement: midpoint between previous tier start and reached tier start.
  return Math.max(1, Math.floor((prevW + currW) / 2));
}

export function nextStep(
  history: Answer[],
  maxQ = 15,
  sizes = [0, 4, 4, 4, 4, 4, 4, 4, 4, 4],
  top = 5,
): { done: true; band: number; conservativeBand: number; wrongOrSkip: number } | { done: false; band: number; idx: number; wrongOrSkip: number } {
  const wrongOrSkip = history.filter((h) => !h.ok || h.skipped).length;

  // Compute current adaptive tier & highest mastered tier
  let curBand = 1;
  let consecutiveInBand = 0;
  let highestPassed = 0;

  for (const h of history) {
    if (h.ok && !h.skipped) {
      consecutiveInBand++;
      if (consecutiveInBand >= 2) {
        highestPassed = Math.max(highestPassed, h.band);
        if (curBand < top) {
          curBand++;
          consecutiveInBand = 0;
        }
      }
    } else {
      consecutiveInBand = 0;
      if (curBand > 1 && h.band === curBand) {
        // Step back slightly if struggling on a higher tier
        curBand = Math.max(1, curBand - 1);
      }
    }
  }

  const computeResult = () => {
    const total = history.length;
    const totalRight = history.filter((h) => h.ok && !h.skipped).length;
    const acc = total ? totalRight / total : 0;
    let band = highestPassed;
    if (acc < 0.45) band = Math.min(band, 0);
    else if (acc < 0.6) band = Math.min(band, 1);
    const conservativeBand = band > 0 ? Math.max(1, band) : 0;
    return { done: true as const, band, conservativeBand, wrongOrSkip };
  };

  // Early termination: cumulative wrong + skip >= 4
  if (wrongOrSkip >= 4) return computeResult();
  // Max questions cap (12-15 questions)
  if (history.length >= maxQ) return computeResult();
  // Completed top tier with 2 consecutive correct
  if (highestPassed >= top && history.length >= Math.min(12, maxQ)) return computeResult();

  const used = new Set(history.filter((h) => h.band === curBand).map((h) => h.idx));
  let pickBand = curBand;
  let free = [...Array(sizes[pickBand] ?? 0).keys()].filter((i) => !used.has(i));
  if (!free.length && pickBand < top) {
    pickBand++;
    const usedNext = new Set(history.filter((h) => h.band === pickBand).map((h) => h.idx));
    free = [...Array(sizes[pickBand] ?? 0).keys()].filter((i) => !usedNext.has(i));
  }
  if (!free.length) return computeResult();
  return { done: false, band: pickBand, idx: free[0], wrongOrSkip };
}

/**
 * The items for one test session: all hand-written grammar/sentence anchor items come first
 * (shuffled among themselves), followed by rotating auto-generated items from that band's course content.
 * Index = band - 1.
 */
export function sessionBank(tl: TL, perBand = 8, track: CourseTrack = 'exam', top = BANK[tl].length): AutoItem[][] {
  const mix = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  return Array.from({ length: top }, (_, i) => {
    const hand = BANK[tl][i] ?? [];
    const anchors: AutoItem[] = hand.map((it) => ({ t: it.t, r: it.r, listen: it.listen, opts: it.opts.map((k) => (typeof k === 'string' ? M[k] : k)) }));
    const shuffledAnchors = mix(anchors);
    const auto = mix(autoItems(tl, i + 1, track)).slice(0, Math.max(0, perBand - shuffledAnchors.length));
    return [...shuffledAnchors, ...auto].slice(0, Math.max(perBand, shuffledAnchors.length, 4));
  });
}
