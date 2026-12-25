// Japanese courses: Hiragana 1–11 and Katakana 1–10 (letters, see ja-kana.ts), Basics 1–3 (kana & pronunciation, shared), then months 1–6 with two lessons a month.
//  - JA_GENERAL: "General Japanese 6-Month Workbook" + the 100-question conversation & travel bank (Speak with Locals)
//  - JA_JLPT:    "JLPT N5–N4 6-Month Exam Prep Workbook" + the 100-question JLPT exam bank
// Basics come from the kana & pronunciation workbook and its 100-question bank.
// Each lesson feeds the 6-step lesson loop: words[0..5] (the dialogue question's answer is always words[0]),
// 4 listening lines, 2 sentence builds, 1 fill-in, 1 dialogue, 2 speaking lines; rules and drills go in the notes.
import type { Build, Fill, G, Phrase, Speak, Unit, Word } from '../content';
import jlptPack from '../packs/jlpt.json';
import { JA_KANA } from './ja-kana';

type Lesson = Omit<Unit, 'id' | 'label'>;
const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), adj: g('adjective', '형용사'), adv: g('adverb', '부사'),
  phrase: g('phrase', '표현'), particle: g('particle', '조사'), counter: g('counter', '조수사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, r: string, en: string, ko: string): Phrase => ({ t, r, m: g(en, ko) });
const A = (t: string, r: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, r, en, ko) });
const B = (t: string, r: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, r, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], r: string, en: string, ko: string): Speak => ({ tokens, r, m: g(en, ko), sep: '' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

/* ====================== Basics (both tracks) ====================== */
const BASICS: Lesson[] = [
  {
    title: g('Hiragana あ–と & first words', '히라가나 あ–と와 첫 단어'),
    chapterTitle: 'ひらがな · 히라가나',
    words: [
      W('かさ', 'kasa', 'umbrella', '우산'), W('あめ', 'ame', 'rain', '비'),
      W('えき', 'eki', 'station', '역'), W('いえ', 'ie', 'house', '집'),
      W('うみ', 'umi', 'sea', '바다'), W('やま', 'yama', 'mountain', '산'),
    ],
    listen: [
      P('あさ', 'asa', 'morning', '아침'), P('すし', 'sushi', 'sushi', '초밥'),
      P('とけい', 'tokei', 'clock', '시계'), P('ともだち', 'tomodachi', 'friend', '친구'),
    ],
    builds: [
      build("It's an umbrella.", '우산이에요.', ['かさ', 'です', '。'], ['あめ', 'か']),
      build('Is it a station?', '역이에요?', ['えき', 'です', 'か', '。'], ['うみ', 'は']),
    ],
    fillQ: g('Complete the word:', '단어를 완성하세요:'),
    fill: fill(['あ', null, ' (rain 비) · う', null, ' (sea 바다)'], ['め', 'み'], ['ぬ', 'む']),
    bubble: P('これは なんですか。', 'Kore wa nan desu ka?', 'What is this?', '이건 뭐예요?'),
    dialogue: [
      A('これは なんですか。', 'Kore wa nan desu ka?', 'What is this?', '이건 뭐예요?'),
      B('かさです。', 'Kasa desu.', "It's an umbrella.", '우산이에요.'),
      A('あめですか。', 'Ame desu ka?', 'Is it raining?', '비가 와요?'),
      B('はい、あめです。', 'Hai, ame desu.', "Yes, it's raining.", '네, 비가 와요.'),
    ],
    q: g('What is it?', '이건 뭐예요?'),
    speaks: [
      speak(['これは', 'なんですか。'], 'Kore wa nan desu ka?', 'What is this?', '이건 뭐예요?'),
      speak(['かさ', 'です。'], 'Kasa desu.', "It's an umbrella.", '우산이에요.'),
    ],
    notes: [
      {
        h: g('Hiragana chart', '히라가나 표'),
        items: [
          N('あ い う え お', 'a i u e o', '아 이 우 에 오'),
          N('か き く け こ · さ し す せ そ', 'ka ki ku ke ko · sa shi su se so', '카 키 쿠 케 코 · 사 시 스 세 소'),
          N('た ち つ て と · な に ぬ ね の', 'ta chi tsu te to · na ni nu ne no', '타 치 츠 테 토 · 나 니 누 네 노'),
          N('は ひ ふ へ ほ · ま み む め も', 'ha hi fu he ho · ma mi mu me mo', '하 히 후 헤 호 · 마 미 무 메 모'),
          N('や ゆ よ · ら り る れ ろ · わ を ん', 'ya yu yo · ra ri ru re ro · wa o n', '야 유 요 · 라 리 루 레 로 · 와 오 응'),
          N('Special readings', 'し = shi · ち = chi · つ = tsu · ふ = fu', '특수 발음: し 시 · ち 치 · つ 츠 · ふ 후'),
        ],
      },
      {
        h: g('Look-alike traps', '헷갈리는 글자'),
        items: [
          N('ぬ (nu, loop) vs め (me)', 'ぬ has a loop at the end', 'ぬ는 끝에 고리가 있다'),
          N('る (ru, loop) vs ろ (ro)', 'る has a loop at the bottom', 'る는 아래에 고리가 있다'),
          N('わ (wa) · ね (ne, loop) · れ (re, flick)', 'Watch the right side', '오른쪽 끝 모양을 보세요'),
          N('は (ha) vs ほ (ho) · さ (sa) · き (ki) · ち (chi)', 'ほ has an extra top line; き has two bars', 'ほ는 위에 줄 하나 더, き는 가로줄 두 개'),
        ],
      },
      {
        h: g('Daily drill', '매일 연습'),
        items: [N('Read without romaji and clap once per beat', 'あさ · いぬ · うた · さくら · てがみ · ともだち', '로마자 없이 읽고 한 박에 한 번 손뼉')],
      },
    ],
  },
  {
    title: g('Katakana & loanwords: シ/ツ, ソ/ン', '가타카나와 외래어: シ/ツ, ソ/ン'),
    chapterTitle: 'カタカナ · 가타카나',
    words: [
      W('コーヒー', 'kōhī', 'coffee', '커피'), W('パン', 'pan', 'bread', '빵'),
      W('ビール', 'bīru', 'beer', '맥주'), W('ジュース', 'jūsu', 'juice', '주스'),
      W('タクシー', 'takushī', 'taxi', '택시'), W('トイレ', 'toire', 'restroom', '화장실'),
    ],
    listen: [
      P('シャツ', 'shatsu', 'shirt', '셔츠'), P('ソース', 'sōsu', 'sauce', '소스'),
      P('ツナ', 'tsuna', 'tuna', '참치'), P('ソファ', 'sofa', 'sofa', '소파'),
    ],
    builds: [
      build('Coffee, please.', '커피 주세요.', ['コーヒー', 'を', 'ください', '。'], ['パン', 'が']),
      build('Where is the restroom?', '화장실은 어디예요?', ['トイレ', 'は', 'どこ', 'ですか', '。'], ['タクシー', 'を']),
    ],
    fillQ: g('シ or ツ? ソ or ン?', 'シ일까 ツ일까? ソ일까 ン일까?'),
    fill: fill([null, 'ース (sauce 소스) · シャ', null, ' (shirt 셔츠)'], ['ソ', 'ツ'], ['ン', 'シ']),
    bubble: P('いらっしゃいませ！', 'Irasshaimase!', 'Welcome!', '어서 오세요!'),
    dialogue: [
      A('いらっしゃいませ！なにに しますか。', 'Irasshaimase! Nani ni shimasu ka?', 'Welcome! What would you like?', '어서 오세요! 뭐로 하시겠어요?'),
      B('コーヒーを ください。', 'Kōhī o kudasai.', 'Coffee, please.', '커피 주세요.'),
      A('ホットですか、アイスですか。', 'Hotto desu ka, aisu desu ka?', 'Hot or iced?', '따뜻한 거요, 아이스요?'),
      B('アイスで おねがいします。', 'Aisu de onegai shimasu.', 'Iced, please.', '아이스로 주세요.'),
    ],
    q: g('What does B order?', 'B는 무엇을 주문하나요?'),
    speaks: [
      speak(['コーヒーを', 'ください。'], 'Kōhī o kudasai.', 'Coffee, please.', '커피 주세요.'),
      speak(['トイレは', 'どこですか。'], 'Toire wa doko desu ka?', 'Where is the restroom?', '화장실은 어디예요?'),
    ],
    notes: [
      {
        h: g('Katakana chart', '가타카나 표'),
        items: [
          N('ア イ ウ エ オ · カ キ ク ケ コ', 'a i u e o · ka ki ku ke ko', '아 이 우 에 오 · 카 키 쿠 케 코'),
          N('サ シ ス セ ソ · タ チ ツ テ ト', 'sa shi su se so · ta chi tsu te to', '사 시 스 세 소 · 타 치 츠 테 토'),
          N('ナ ニ ヌ ネ ノ · ハ ヒ フ ヘ ホ · マ ミ ム メ モ', 'na … · ha … · ma …', '나 … · 하 … · 마 …'),
          N('ヤ ユ ヨ · ラ リ ル レ ロ · ワ ヲ ン', 'ya yu yo · ra ri ru re ro · wa o n', '야 유 요 · 라 리 루 레 로 · 와 오 응'),
          N('ー = long vowel', 'コーヒー kōhī · ビール bīru · スーパー sūpā', 'ー는 앞 모음을 한 박 길게'),
        ],
      },
      {
        h: g('Look-alike survival guide', '헷갈리는 가타카나'),
        items: [
          N('シ (shi) vs ツ (tsu)', 'シ strokes point sideways (a smile); ツ strokes drop down', 'シ는 옆에서 찍고, ツ는 위에서 아래로'),
          N('ソ (so) vs ン (n)', 'ソ drops from the top; ン sweeps up from the bottom-left', 'ソ는 위에서 내려오고, ン은 왼쪽 아래에서 올라감'),
          N('ク (ku) · ケ (ke) · タ (ta)', 'Watch the cross-stroke', '가로획을 보세요'),
        ],
      },
      {
        h: g('Loanword drill', '외래어 읽기'),
        items: [N('ホテル · コンビニ · バス · スーパー · カメラ · エレベーター · エアコン', 'hotel · convenience store · bus · supermarket · camera · elevator · air conditioner', '호텔 · 편의점 · 버스 · 슈퍼 · 카메라 · 엘리베이터 · 에어컨')],
      },
    ],
  },
  {
    title: g('Beats, long vowels, small っ & particles', '박자, 장음, 작은 っ, 조사 읽기'),
    chapterTitle: '発音 · 발음 규칙',
    words: [
      W('きって', 'kitte', 'postage stamp (3 beats)', '우표 (3박)'), W('きて', 'kite', 'come! (2 beats)', '와! (2박)', pos.verb),
      W('ゆうき', 'yūki', 'courage (long vowel)', '용기 (장음)'), W('ゆき', 'yuki', 'snow', '눈'),
      W('おばあさん', 'obāsan', 'grandmother (5 beats)', '할머니 (5박)'), W('おばさん', 'obasan', 'aunt (4 beats)', '아주머니, 이모 (4박)'),
    ],
    listen: [
      P('わたしは がくせいです。', 'Watashi wa gakusei desu.', 'I am a student. (は = wa)', '저는 학생이에요. (は = wa)'),
      P('にほんへ いきます。', 'Nihon e ikimasu.', 'I go to Japan. (へ = e)', '일본에 가요. (へ = e)'),
      P('みずを のみます。', 'Mizu o nomimasu.', 'I drink water. (を = o)', '물을 마셔요. (を = o)'),
      P('がっこうへ いきます。', 'Gakkō e ikimasu.', 'I go to school.', '학교에 가요.'),
    ],
    builds: [
      build('I am a student.', '저는 학생이에요.', ['わたし', 'は', 'がくせい', 'です', '。'], ['を', 'へ']),
      build('I go to Japan.', '일본에 가요.', ['にほん', 'へ', 'いきます', '。'], ['を', 'は']),
    ],
    fillQ: g('Choose the particle:', '조사를 고르세요:'),
    fill: fill(['みず', null, 'のみます。にほん', null, 'いきます。'], ['を', 'へ'], ['は', 'が']),
    bubble: P('これは なんですか。', 'Kore wa nan desu ka?', 'What is this?', '이건 뭐예요?'),
    dialogue: [
      A('これは なんですか。', 'Kore wa nan desu ka?', 'What is this?', '이건 뭐예요?'),
      B('きってです。', 'Kitte desu.', "It's a stamp.", '우표예요.'),
      A('きて？', 'Kite?', 'Kite?', '키테?'),
      B('いいえ、きって。ちいさい「っ」です。', 'Iie, kitte. Chiisai "tsu" desu.', 'No, kitte. It has a small っ.', '아니요, 킷테. 작은 っ가 있어요.'),
    ],
    q: g('What is it?', '이건 뭐예요?'),
    speaks: [
      speak(['わたしは', 'がくせいです。'], 'Watashi wa gakusei desu.', 'I am a student.', '저는 학생이에요.'),
      speak(['きってを', 'ください。'], 'Kitte o kudasai.', 'A stamp, please.', '우표 주세요.'),
    ],
    notes: [
      {
        h: g('Every kana is one beat', '모든 글자는 한 박'),
        items: [
          N('Long vowels = 2 beats', 'おばさん 4 · おばあさん 5 · ここ 2 · こうこう 4 · いえ 2 · いいえ 3', '장음은 두 박'),
          N('Small っ = 1 silent beat', 'きて 2 · きって 3 · おと 2 · おっと 3 · かた 2 · かった 3', '작은 っ는 한 박 쉼'),
          N('ん = 1 beat', 'ほん 2 · せんせい 4', 'ん도 한 박'),
        ],
      },
      {
        h: g('Particle readings', '조사 읽기'),
        items: [
          N('は → wa (topic)', 'わたしは watashi wa', '주제 조사 は는 wa'),
          N('へ → e (direction)', 'にほんへ nihon e', '방향 조사 へ는 e'),
          N('を → o (object)', 'みずを mizu o', '목적격 조사 を는 o'),
        ],
      },
      {
        h: g('Voiced & combo sounds', '탁음과 요음'),
        items: [
          N('が ざ だ ば · ぱ', 'ga za da ba · pa', '゛는 탁음, ゜는 반탁음'),
          N('しゃ しゅ しょ · きょ · ちゃ', 'sha shu sho · kyo · cha (2 kana = 1 beat)', '작은 ゃゅょ는 앞 글자와 한 박'),
          N('びょういん (hospital) vs びよういん (hair salon)', 'Small ょ or big よ changes the word!', '작은 ょ와 큰 よ로 뜻이 바뀜'),
          N('Whispered u', 'です → des(u) · たべます → tabemas(u) · すき → s(u)ki', '끝의 u는 거의 들리지 않음'),
        ],
      },
    ],
  },
];

/* ====================== General Japanese (Speak with Locals) ====================== */
const GENERAL: Lesson[] = [
  /* ---------- Month 1 ---------- */
  {
    title: g('Greetings & polite essentials', '인사와 기본 예절 표현'),
    chapterTitle: 'あいさつ · 인사',
    words: [
      W('おはようございます', 'ohayō gozaimasu', 'good morning (polite)', '좋은 아침이에요 (존댓말)', pos.phrase), W('こんにちは', 'konnichiwa', 'hello / good afternoon', '안녕하세요 (낮)', pos.phrase),
      W('こんばんは', 'konbanwa', 'good evening', '안녕하세요 (저녁)', pos.phrase), W('おやすみなさい', 'oyasuminasai', 'good night', '안녕히 주무세요', pos.phrase),
      W('ありがとうございます', 'arigatō gozaimasu', 'thank you very much', '감사합니다', pos.phrase), W('すみません', 'sumimasen', 'excuse me / sorry', '실례합니다 / 죄송합니다', pos.phrase),
    ],
    listen: [
      P('いただきます。', 'Itadakimasu.', '(before eating) Let’s eat.', '잘 먹겠습니다.'),
      P('ごちそうさまでした。', 'Gochisōsama deshita.', '(after eating) Thank you for the meal.', '잘 먹었습니다.'),
      P('いってきます。', 'Ittekimasu.', "I'm off! (leaving home)", '다녀오겠습니다.'),
      P('ただいま。', 'Tadaima.', "I'm home!", '다녀왔습니다.'),
    ],
    builds: [
      build("Yes, I'm fine.", '네, 잘 지내요.', ['はい、', 'げんき', 'です', '。'], ['いいえ、', 'か']),
      build('One more time, please.', '한 번 더 부탁해요.', ['もういちど', 'おねがいします', '。'], ['ゆっくり', 'ください']),
    ],
    fillQ: g('Complete the greetings:', '인사를 완성하세요:'),
    fill: fill([null, 'ございます。(good morning) · ありがとう', null, '。'], ['おはよう', 'ございます'], ['こんにちは', 'ください']),
    bubble: P('おはようございます！', 'Ohayō gozaimasu!', 'Good morning!', '좋은 아침이에요!'),
    dialogue: [
      A('おはようございます！', 'Ohayō gozaimasu!', 'Good morning!', '좋은 아침이에요!'),
      B('おはようございます！おげんきですか。', 'Ohayō gozaimasu! O-genki desu ka?', 'Good morning! How are you?', '좋은 아침이에요! 잘 지내세요?'),
      A('はい、げんきです。ありがとうございます。', 'Hai, genki desu. Arigatō gozaimasu.', "I'm fine, thank you.", '네, 잘 지내요. 감사합니다.'),
    ],
    q: g('What do they say to each other in the morning?', '아침에 서로 뭐라고 인사하나요?'),
    speaks: [
      speak(['おはよう', 'ございます！'], 'Ohayō gozaimasu!', 'Good morning!', '좋은 아침이에요!'),
      speak(['もういちど', 'おねがいします。'], 'Mō ichido onegai shimasu.', 'One more time, please.', '한 번 더 부탁해요.'),
    ],
    notes: [
      {
        h: g('Greetings by time of day', '시간대별 인사'),
        items: [
          N('おはようございます', 'Morning (to friends: おはよう)', '아침 (친구에게는 おはよう)'),
          N('こんにちは · こんばんは', 'Daytime · evening', '낮 · 저녁'),
          N('おやすみなさい · さようなら', 'Before sleeping · goodbye', '잘 자요 · 안녕히 가세요'),
        ],
      },
      {
        h: g('Home & meal phrases (always in pairs)', '집과 식사 표현 (항상 짝으로)'),
        items: [
          N('いってきます → いってらっしゃい', 'I’m off → Have a good day', '다녀오겠습니다 → 다녀오세요'),
          N('ただいま → おかえりなさい', 'I’m home → Welcome home', '다녀왔습니다 → 어서 와요'),
          N('いただきます · ごちそうさまでした', 'Before eating · after eating', '잘 먹겠습니다 · 잘 먹었습니다'),
        ],
      },
      {
        h: g('Survival phrases', '생존 표현'),
        items: [
          N('わかりません · ゆっくり おねがいします', "I don't understand · Slowly, please", '모르겠어요 · 천천히 부탁해요'),
          N('ちょっと まってください · だいじょうぶです', 'Wait a moment · It’s okay', '잠깐만요 · 괜찮아요'),
          N('えいごが はなせますか', 'Do you speak English?', '영어 할 수 있어요?'),
        ],
      },
    ],
  },
  {
    title: g('Self-introduction, numbers, prices & time', '자기소개, 숫자, 가격, 시간'),
    chapterTitle: 'じこしょうかい · 자기소개',
    words: [
      W('はじめまして', 'hajimemashite', 'nice to meet you', '처음 뵙겠습니다', pos.phrase), W('よろしくおねがいします', 'yoroshiku onegai shimasu', 'pleased to meet you', '잘 부탁드립니다', pos.phrase),
      W('おなまえは', 'o-namae wa', 'your name is…?', '이름이…?', pos.phrase), W('おくには', 'o-kuni wa', 'your country is…?', '나라는…?', pos.phrase),
      W('いくらですか', 'ikura desu ka', 'how much is it?', '얼마예요?', pos.phrase), W('なんじですか', 'nanji desu ka', 'what time is it?', '몇 시예요?', pos.phrase),
    ],
    listen: [
      P('これは いくらですか。', 'Kore wa ikura desu ka?', 'How much is this?', '이건 얼마예요?'),
      P('450えんです。', 'Yonhyaku gojū en desu.', "It's 450 yen.", '450엔이에요.'),
      P('いま なんじですか。', 'Ima nanji desu ka?', 'What time is it now?', '지금 몇 시예요?'),
      P('さんじです。', 'Sanji desu.', "It's 3 o'clock.", '3시예요.'),
    ],
    builds: [
      build('I came from Korea.', '한국에서 왔어요.', ['かんこく', 'から', 'きました', '。'], ['へ', 'いきます']),
      build('What is your name?', '이름이 뭐예요?', ['おなまえ', 'は', 'なん', 'ですか', '。'], ['どこ', 'を']),
    ],
    fillQ: g('Introduce yourself:', '자기소개를 완성하세요:'),
    fill: fill(['はじめまして。キム', null, '。よろしく', null, '。'], ['です', 'おねがいします'], ['ます', 'ください']),
    bubble: P('はじめまして。', 'Hajimemashite.', 'Nice to meet you.', '처음 뵙겠습니다.'),
    dialogue: [
      A('はじめまして。たなかです。', 'Hajimemashite. Tanaka desu.', "Nice to meet you. I'm Tanaka.", '처음 뵙겠습니다. 다나카예요.'),
      B('はじめまして。キムです。かんこくから きました。', 'Hajimemashite. Kimu desu. Kankoku kara kimashita.', "Nice to meet you. I'm Kim. I'm from Korea.", '처음 뵙겠습니다. 김이에요. 한국에서 왔어요.'),
      A('よろしくおねがいします。', 'Yoroshiku onegai shimasu.', 'Pleased to meet you.', '잘 부탁드립니다.'),
      B('こちらこそ、よろしくおねがいします。', 'Kochira koso, yoroshiku onegai shimasu.', 'Likewise, pleased to meet you.', '저야말로 잘 부탁드립니다.'),
    ],
    q: g('What do they say when they first meet?', '처음 만났을 때 하는 말은?'),
    speaks: [
      speak(['はじめまして。', 'キムです。'], 'Hajimemashite. Kimu desu.', "Nice to meet you. I'm Kim.", '처음 뵙겠습니다. 김이에요.'),
      speak(['よろしく', 'おねがいします。'], 'Yoroshiku onegai shimasu.', 'Pleased to meet you.', '잘 부탁드립니다.'),
    ],
    notes: [
      {
        h: g('Self-introduction template', '자기소개 틀'),
        items: [
          N('はじめまして。[name]です。', 'Nice to meet you. I am …', '처음 뵙겠습니다. ~입니다.'),
          N('かんこくから きました。', 'I came from Korea.', '한국에서 왔어요.'),
          N('よろしくおねがいします。', 'Always finish with this', '항상 이 말로 마무리'),
        ],
      },
      {
        h: g('Numbers, prices & time', '숫자·가격·시간'),
        items: [
          N('いち に さん よん/し ご ろく なな/しち はち きゅう/く じゅう', '1–10', '1~10'),
          N('ひゃく (100) · せん (1,000) · まん (10,000) · ～えん', 'Prices in yen', '가격: ～엔'),
          N('～じ (o’clock) · ～ふん/ぷん (minutes)', 'よじ 4:00 · しちじ 7:00 · くじ 9:00', '4시는 よじ, 7시 しちじ, 9시 くじ'),
        ],
      },
    ],
  },
  /* ---------- Month 2 ---------- */
  {
    title: g('At the café: ordering & paying', '카페에서 주문하고 계산하기'),
    chapterTitle: 'カフェ · 카페',
    words: [
      W('おねがいします', 'onegai shimasu', 'please (request)', '부탁합니다', pos.phrase), W('いくら', 'ikura', 'how much', '얼마'),
      W('ひとつ', 'hitotsu', 'one (thing)', '하나', pos.counter), W('ございます', 'gozaimasu', '(polite ending, as in ありがとうございます)', '(정중한 어미)', pos.phrase),
      W('ふたつ', 'futatsu', 'two (things)', '둘', pos.counter), W('かしこまりました', 'kashikomarimashita', 'certainly (staff)', '알겠습니다 (점원)', pos.phrase),
    ],
    listen: [
      P('メニューを おねがいします。', 'Menyū o onegai shimasu.', 'Menu, please.', '메뉴 주세요.'),
      P('おみずを ください。', 'O-mizu o kudasai.', 'Water, please.', '물 주세요.'),
      P('これを ください。', 'Kore o kudasai.', "I'll have this one.", '이거 주세요.'),
      P('コーヒーを ふたつ ください。', 'Kōhī o futatsu kudasai.', 'Two coffees, please.', '커피 두 잔 주세요.'),
    ],
    builds: [
      build('Two coffees, please.', '커피 두 잔 주세요.', ['コーヒー', 'を', 'ふたつ', 'ください', '。'], ['ひとつ', 'が']),
      build('How much is it?', '얼마예요?', ['いくら', 'ですか', '。'], ['なん', 'どこ']),
    ],
    fillQ: g('Café roleplay (word bank: おねがいします · いくら):', '카페 롤플레이 (보기: おねがいします · いくら):'),
    fill: fill(['ホットコーヒーを ひとつ', null, '。Mサイズで。', null, 'ですか。'], ['おねがいします', 'いくら'], ['ございます', 'どこ']),
    bubble: P('いらっしゃいませ！', 'Irasshaimase!', 'Welcome!', '어서 오세요!'),
    dialogue: [
      B('すみません。ホットコーヒーを ひとつ おねがいします。', 'Sumimasen. Hotto kōhī o hitotsu onegai shimasu.', 'Excuse me. One hot coffee, please.', '저기요. 따뜻한 커피 하나 주세요.'),
      A('かしこまりました。サイズは いかがですか。', 'Kashikomarimashita. Saizu wa ikaga desu ka?', 'Certainly. What size?', '알겠습니다. 사이즈는 어떻게 하시겠어요?'),
      B('Mサイズで。いくらですか。', 'Emu saizu de. Ikura desu ka?', 'Medium. How much is it?', 'M 사이즈로요. 얼마예요?'),
      A('450えんです。ありがとうございます！', 'Yonhyaku gojū en desu. Arigatō gozaimasu!', "It's 450 yen. Thank you!", '450엔입니다. 감사합니다!'),
    ],
    q: g('How does the customer finish the order “ホットコーヒーを ひとつ ___”?', '손님은 “ホットコーヒーを ひとつ ___”를 어떻게 끝내나요?'),
    speaks: [
      speak(['ホットコーヒーを', 'ひとつ', 'おねがいします。'], 'Hotto kōhī o hitotsu onegai shimasu.', 'One hot coffee, please.', '따뜻한 커피 하나 주세요.'),
      speak(['いくら', 'ですか。'], 'Ikura desu ka?', 'How much is it?', '얼마예요?'),
    ],
    notes: [
      {
        h: g('What the staff say', '점원이 하는 말'),
        items: [
          N('いらっしゃいませ！', 'Welcome!', '어서 오세요!'),
          N('かしこまりました。', 'Certainly / understood', '알겠습니다'),
          N('ふくろは いりますか。', 'Do you need a bag?', '봉투 필요하세요?'),
          N('→ ふくろは だいじょうぶです。', 'No bag, thank you', '봉투는 괜찮아요'),
        ],
      },
      {
        h: g('Counting things', '물건 세기'),
        items: [
          N('ひとつ · ふたつ · みっつ · よっつ', 'one · two · three · four', '하나 · 둘 · 셋 · 넷'),
          N('ホットで · アイスで · こおりなしで', 'Hot · iced · no ice', '따뜻하게 · 아이스로 · 얼음 빼고'),
          N('レシートを ください', 'Receipt, please', '영수증 주세요'),
        ],
      },
    ],
  },
  {
    title: g('Restaurants: recommendations, taste & the bill', '식당: 추천, 맛, 계산'),
    chapterTitle: 'レストラン · 식당',
    words: [
      W('おすすめ', 'osusume', 'recommendation', '추천'), W('おかいけい', 'o-kaikei', 'the bill', '계산'),
      W('べつべつ', 'betsubetsu', 'separately', '따로따로', pos.adv), W('もちかえり', 'mochikaeri', 'takeout', '포장'),
      W('おいしい', 'oishii', 'delicious', '맛있다', pos.adj), W('からい', 'karai', 'spicy', '맵다', pos.adj),
    ],
    listen: [
      P('おかいけい おねがいします。', 'O-kaikei onegai shimasu.', 'Check, please.', '계산해 주세요.'),
      P('べつべつで おねがいします。', 'Betsubetsu de onegai shimasu.', 'Separate checks, please.', '따로 계산해 주세요.'),
      P('もちかえりで おねがいします。', 'Mochikaeri de onegai shimasu.', 'To go, please.', '포장해 주세요.'),
      P('おなかが いっぱいです。', 'Onaka ga ippai desu.', "I'm full.", '배불러요.'),
    ],
    builds: [
      build('What do you recommend?', '추천 메뉴가 뭐예요?', ['おすすめ', 'は', 'なん', 'ですか', '。'], ['いくら', 'を']),
      build('Separate checks, please.', '따로 계산해 주세요.', ['べつべつ', 'で', 'おねがいします', '。'], ['いっしょに', 'を']),
    ],
    fillQ: g('How do you feel?', '지금 상태는?'),
    fill: fill(['おなかが', null, '。(hungry 배고파요) · のどが', null, '。(thirsty 목말라요)'], ['すきました', 'かわきました'], ['いっぱいです', 'いたいです']),
    bubble: P('なんめいさまですか。', 'Nanmei-sama desu ka?', 'How many people?', '몇 분이세요?'),
    dialogue: [
      A('いらっしゃいませ！なんめいさまですか。', 'Irasshaimase! Nanmei-sama desu ka?', 'Welcome! How many?', '어서 오세요! 몇 분이세요?'),
      B('ふたりです。おすすめは なんですか。', 'Futari desu. Osusume wa nan desu ka?', 'Two. What do you recommend?', '두 명이요. 추천 메뉴가 뭐예요?'),
      A('こちらの ラーメンです。すこし からいです。', 'Kochira no rāmen desu. Sukoshi karai desu.', 'This ramen. It’s a little spicy.', '이 라멘이요. 조금 매워요.'),
      B('じゃあ、それを ふたつ ください。', 'Jā, sore o futatsu kudasai.', 'Then two of those, please.', '그럼 그거 두 개 주세요.'),
    ],
    q: g('What does B ask the staff about?', 'B는 점원에게 무엇을 묻나요?'),
    speaks: [
      speak(['おすすめは', 'なんですか。'], 'Osusume wa nan desu ka?', 'What do you recommend?', '추천 메뉴가 뭐예요?'),
      speak(['おかいけい', 'おねがいします。'], 'O-kaikei onegai shimasu.', 'Check, please.', '계산해 주세요.'),
    ],
    notes: [
      {
        h: g('Taste words', '맛 표현'),
        items: [
          N('おいしい · からい · あまい', 'delicious · spicy · sweet', '맛있다 · 맵다 · 달다'),
          N('すっぱい · にがい · しょっぱい', 'sour · bitter · salty', '시다 · 쓰다 · 짜다'),
        ],
      },
      {
        h: g('Useful requests', '유용한 요청'),
        items: [
          N('えいごの メニューは ありますか。', 'Do you have an English menu?', '영어 메뉴 있어요?'),
          N('よやくしています。 · ふたりです。', 'I have a reservation · Table for two', '예약했어요 · 두 명이에요'),
          N('いっしょに おねがいします。', 'One bill, please', '같이 계산해 주세요'),
          N('おなかが すきました · のどが かわきました', "I'm hungry · I'm thirsty", '배고파요 · 목말라요'),
        ],
      },
    ],
  },
  /* ---------- Month 3 ---------- */
  {
    title: g('Shopping: sizes, colors & paying', '쇼핑: 사이즈, 색상, 결제'),
    chapterTitle: 'かいもの · 쇼핑',
    words: [
      W('しちゃく', 'shichaku', 'trying on clothes', '시착, 입어 보기'), W('サイズ', 'saizu', 'size', '사이즈'),
      W('いろ', 'iro', 'color', '색'), W('カード', 'kādo', 'card', '카드'),
      W('たかい', 'takai', 'expensive', '비싸다', pos.adj), W('やすい', 'yasui', 'cheap', '싸다', pos.adj),
    ],
    listen: [
      P('これは いくらですか。', 'Kore wa ikura desu ka?', 'How much is this?', '이건 얼마예요?'),
      P('カードは つかえますか。', 'Kādo wa tsukaemasu ka?', 'Can I pay by card?', '카드 돼요?'),
      P('みている だけです。', 'Mite iru dake desu.', 'Just looking, thank you.', '그냥 보는 거예요.'),
      P('べつの いろは ありますか。', 'Betsu no iro wa arimasu ka?', 'Do you have another color?', '다른 색 있어요?'),
    ],
    builds: [
      build('Can I pay by card?', '카드 돼요?', ['カード', 'は', 'つかえますか', '。'], ['げんきん', 'を']),
      build('Do you have another color?', '다른 색 있어요?', ['べつの', 'いろ', 'は', 'ありますか', '。'], ['サイズ', 'いきますか']),
    ],
    fillQ: g('Fill in the blanks:', '빈칸을 채우세요:'),
    fill: fill(['ちょっと', null, '。(expensive 비싸요) · もっと', null, 'サイズは ありますか。(bigger 더 큰)'], ['たかいです', 'おおきい'], ['やすいです', 'ちいさい']),
    bubble: P('いらっしゃいませ。', 'Irasshaimase.', 'Welcome.', '어서 오세요.'),
    dialogue: [
      B('すみません、これ、しちゃくしても いいですか。', 'Sumimasen, kore, shichaku shite mo ii desu ka?', 'Excuse me, can I try this on?', '저기요, 이거 입어 봐도 돼요?'),
      A('はい、どうぞ。', 'Hai, dōzo.', 'Sure, go ahead.', '네, 입어 보세요.'),
      B('もっと おおきい サイズは ありますか。', 'Motto ōkii saizu wa arimasu ka?', 'Do you have a larger size?', '더 큰 사이즈 있어요?'),
      A('はい、こちらです。', 'Hai, kochira desu.', 'Yes, here it is.', '네, 여기 있어요.'),
    ],
    q: g('What does B ask to do first?', 'B가 먼저 해도 되냐고 묻는 것은?'),
    speaks: [
      speak(['これ、', 'しちゃくしても', 'いいですか。'], 'Kore, shichaku shite mo ii desu ka?', 'Can I try this on?', '이거 입어 봐도 돼요?'),
      speak(['みている', 'だけです。'], 'Mite iru dake desu.', 'Just looking.', '그냥 보는 거예요.'),
    ],
    notes: [
      {
        h: g('Shopping phrases', '쇼핑 표현'),
        items: [
          N('これは いくらですか。', 'How much is this?', '이건 얼마예요?'),
          N('しちゃくしても いいですか。', 'Can I try it on?', '입어 봐도 돼요?'),
          N('もっと おおきい / ちいさい サイズは ありますか。', 'A bigger / smaller size?', '더 큰 / 작은 사이즈 있어요?'),
          N('カードは つかえますか。 · げんきんで おねがいします。', 'Card? · Cash, please', '카드 돼요? · 현금으로 할게요'),
        ],
      },
    ],
  },
  {
    title: g('Directions & trains', '길 찾기와 전철'),
    chapterTitle: 'みち · 길 찾기',
    words: [
      W('まっすぐ', 'massugu', 'straight ahead', '똑바로', pos.adv), W('みぎ', 'migi', 'right', '오른쪽'),
      W('ひだり', 'hidari', 'left', '왼쪽'), W('えき', 'eki', 'station', '역'),
      W('でぐち', 'deguchi', 'exit', '출구'), W('ちかてつ', 'chikatetsu', 'subway', '지하철'),
    ],
    listen: [
      P('ちかてつの えきは どこですか。', 'Chikatetsu no eki wa doko desu ka?', 'Where is the subway station?', '지하철역이 어디예요?'),
      P('ひだりに まがってください。', 'Hidari ni magatte kudasai.', 'Turn left, please.', '왼쪽으로 도세요.'),
      P('どの でんしゃが しんじゅくへ いきますか。', 'Dono densha ga Shinjuku e ikimasu ka?', 'Which train goes to Shinjuku?', '어느 전철이 신주쿠에 가요?'),
      P('ここで とめてください。', 'Koko de tomete kudasai.', 'Please stop here. (taxi)', '여기서 세워 주세요. (택시)'),
    ],
    builds: [
      build('Where is the station?', '역이 어디예요?', ['えき', 'は', 'どこ', 'ですか', '。'], ['を', 'いくら']),
      build('Please turn right.', '오른쪽으로 도세요.', ['みぎ', 'に', 'まがって', 'ください', '。'], ['ひだり', 'を']),
    ],
    fillQ: g('Give directions:', '길을 안내하세요:'),
    fill: fill(['まっすぐ', null, '、ひだりに', null, '。'], ['いって', 'まがってください'], ['いきます', 'とまって']),
    bubble: P('すみません、えきは どこですか。', 'Sumimasen, eki wa doko desu ka?', 'Excuse me, where is the station?', '저기요, 역이 어디예요?'),
    dialogue: [
      B('すみません、えきは どこですか。', 'Sumimasen, eki wa doko desu ka?', 'Excuse me, where is the station?', '저기요, 역이 어디예요?'),
      A('まっすぐ いって、みぎに まがってください。', 'Massugu itte, migi ni magatte kudasai.', 'Go straight, then turn right.', '똑바로 가서 오른쪽으로 도세요.'),
      B('どのくらい かかりますか。', 'Dono kurai kakarimasu ka?', 'How long does it take?', '얼마나 걸려요?'),
      A('あるいて 5ふんです。', 'Aruite go-fun desu.', "It's a 5-minute walk.", '걸어서 5분이에요.'),
    ],
    q: g('What does A tell B to do first?', 'A가 먼저 하라고 한 것은?'),
    speaks: [
      speak(['えきへ', 'いきたいです。'], 'Eki e ikitai desu.', 'I want to go to the station.', '역에 가고 싶어요.'),
      speak(['どのくらい', 'かかりますか。'], 'Dono kurai kakarimasu ka?', 'How long does it take?', '얼마나 걸려요?'),
    ],
    notes: [
      {
        h: g('Directions', '길 안내'),
        items: [
          N('まっすぐ いってください', 'Go straight', '똑바로 가세요'),
          N('みぎ / ひだりに まがってください', 'Turn right / left', '오른쪽 / 왼쪽으로 도세요'),
          N('～は どこですか', 'トイレ · えき · でぐち · いりぐち', '~은 어디예요? (화장실 · 역 · 출구 · 입구)'),
        ],
      },
      {
        h: g('Trains & taxis', '전철과 택시'),
        items: [
          N('どの でんしゃが ～へ いきますか。', 'Which train goes to …?', '어느 전철이 ~에 가요?'),
          N('この せきは あいていますか。', 'Is this seat free?', '이 자리 비었어요?'),
          N('ちかくに コンビニは ありますか。', 'Is there a convenience store nearby?', '근처에 편의점 있어요?'),
          N('ここで とめてください。', 'Please stop here (taxi)', '여기서 세워 주세요'),
        ],
      },
    ],
  },
  /* ---------- Month 4 ---------- */
  {
    title: g('Daily routine & hobbies (て-form basics)', '하루 일과와 취미 (て형 기초)'),
    chapterTitle: 'まいにち · 일상',
    words: [
      W('おきます', 'okimasu', 'get up', '일어나요', pos.verb), W('ねます', 'nemasu', 'go to bed', '자요', pos.verb),
      W('たべます', 'tabemasu', 'eat', '먹어요', pos.verb), W('みます', 'mimasu', 'watch / see', '봐요', pos.verb),
      W('しゅみ', 'shumi', 'hobby', '취미'), W('まいにち', 'mainichi', 'every day', '매일', pos.adv),
    ],
    listen: [
      P('あさ おきて、シャワーを あびます。', 'Asa okite, shawā o abimasu.', 'I get up and take a shower.', '아침에 일어나서 샤워를 해요.'),
      P('ごはんを たべて、かいしゃへ いきます。', 'Gohan o tabete, kaisha e ikimasu.', 'I eat and then go to work.', '밥을 먹고 회사에 가요.'),
      P('しゅみは りょうりです。', 'Shumi wa ryōri desu.', 'My hobby is cooking.', '취미는 요리예요.'),
      P('しゅうまつは えいがを みます。', 'Shūmatsu wa eiga o mimasu.', 'On weekends I watch movies.', '주말에는 영화를 봐요.'),
    ],
    builds: [
      build('I get up at 7.', '7시에 일어나요.', ['7じ', 'に', 'おきます', '。'], ['で', 'ねます']),
      build('I eat and then go to work.', '밥을 먹고 회사에 가요.', ['ごはんを', 'たべて、', 'かいしゃへ', 'いきます', '。'], ['たべます', 'を']),
    ],
    fillQ: g('Link the actions with て:', 'て로 동작을 이으세요:'),
    fill: fill(['あさ', null, '、シャワーを あびます。ごはんを', null, '、でかけます。'], ['おきて', 'たべて'], ['おきます', 'たべた']),
    bubble: P('まいにち なんじに おきますか。', 'Mainichi nanji ni okimasu ka?', 'What time do you get up every day?', '매일 몇 시에 일어나요?'),
    dialogue: [
      A('まいにち なんじに おきますか。', 'Mainichi nanji ni okimasu ka?', 'What time do you get up every day?', '매일 몇 시에 일어나요?'),
      B('7じに おきます。', 'Shichi-ji ni okimasu.', 'I get up at 7.', '7시에 일어나요.'),
      A('しゅみは なんですか。', 'Shumi wa nan desu ka?', 'What is your hobby?', '취미가 뭐예요?'),
      B('えいがです。しゅうまつは えいがを みます。', 'Eiga desu. Shūmatsu wa eiga o mimasu.', 'Movies. I watch movies on weekends.', '영화요. 주말에는 영화를 봐요.'),
    ],
    q: g('What does B do at 7 o’clock?', 'B는 7시에 무엇을 하나요?'),
    speaks: [
      speak(['まいにち', '7じに', 'おきます。'], 'Mainichi shichi-ji ni okimasu.', 'I get up at 7 every day.', '매일 7시에 일어나요.'),
      speak(['しゅみは', 'えいがです。'], 'Shumi wa eiga desu.', 'My hobby is movies.', '취미는 영화예요.'),
    ],
    notes: [
      {
        h: g('Daily verbs', '일상 동사'),
        items: [
          N('おきます · ねます · たべます · のみます', 'get up · sleep · eat · drink', '일어나다 · 자다 · 먹다 · 마시다'),
          N('いきます · かえります · はたらきます · べんきょうします', 'go · go home · work · study', '가다 · 돌아가다 · 일하다 · 공부하다'),
        ],
      },
      {
        h: g('Linking actions with て', 'て로 동작 잇기'),
        items: [
          N('A-て、B', 'Do A, then B: おきて、シャワーを あびます', 'A하고 B하다'),
          N('おきます → おきて · たべます → たべて · みます → みて', 'Group II: ます → て', '2그룹: ます → て'),
          N('いきます → いって · のみます → のんで', 'More rules in the JLPT track', '불규칙은 JLPT 트랙에서 자세히'),
        ],
      },
    ],
  },
  {
    title: g('Making plans with friends', '친구와 약속 잡기'),
    chapterTitle: 'やくそく · 약속',
    words: [
      W('ひま', 'hima', 'free (not busy)', '한가함', pos.adj), W('いそがしい', 'isogashii', 'busy', '바쁘다', pos.adj),
      W('たのしみ', 'tanoshimi', 'looking forward to it', '기대됨'), W('いいですね', 'ii desu ne', 'sounds good', '좋네요', pos.phrase),
      W('しゅうまつ', 'shūmatsu', 'weekend', '주말'), W('いっしょに', 'issho ni', 'together', '같이', pos.adv),
    ],
    listen: [
      P('こんしゅうの しゅうまつ、なにか しますか。', 'Konshū no shūmatsu, nanika shimasu ka?', 'Are you doing anything this weekend?', '이번 주말에 뭐 해요?'),
      P('さんじに あいましょう。', 'Sanji ni aimashō.', "Let's meet at 3.", '3시에 만나요.'),
      P('たのしみです！', 'Tanoshimi desu!', "I'm looking forward to it!", '기대돼요!'),
      P('きょうは いそがしいです。', 'Kyō wa isogashii desu.', "I'm busy today.", '오늘은 바빠요.'),
    ],
    builds: [
      build('Shall we eat together?', '같이 밥 먹을래요?', ['いっしょに', 'ごはんを', 'たべ', 'ませんか', '。'], ['ました', 'ひとりで']),
      build("Let's meet at 3.", '3시에 만나요.', ['さんじ', 'に', 'あい', 'ましょう', '。'], ['で', 'ません']),
    ],
    fillQ: g('Invite and accept:', '권유하고 수락하세요:'),
    fill: fill(['いっしょに えいがを み', null, 'か。— いいですね！さんじに あい', null, '。'], ['ません', 'ましょう'], ['ます', 'ました']),
    bubble: P('あした ひまですか。', 'Ashita hima desu ka?', 'Are you free tomorrow?', '내일 한가해요?'),
    dialogue: [
      A('あした ひまですか。', 'Ashita hima desu ka?', 'Are you free tomorrow?', '내일 한가해요?'),
      B('はい、ひまです。', 'Hai, hima desu.', "Yes, I'm free.", '네, 한가해요.'),
      A('いっしょに ごはんを たべませんか。', 'Issho ni gohan o tabemasen ka?', 'Would you like to eat together?', '같이 밥 먹을래요?'),
      B('いいですね！じゅうにじに あいましょう。', 'Ii desu ne! Jūni-ji ni aimashō.', "Sounds good! Let's meet at 12.", '좋아요! 12시에 만나요.'),
    ],
    q: g('How is B tomorrow?', 'B는 내일 어떤가요?'),
    speaks: [
      speak(['あした', 'ひまですか。'], 'Ashita hima desu ka?', 'Are you free tomorrow?', '내일 한가해요?'),
      speak(['いいですね！', 'たのしみです。'], 'Ii desu ne! Tanoshimi desu.', "Sounds good! I'm looking forward to it.", '좋아요! 기대돼요.'),
    ],
    notes: [
      {
        h: g('Inviting', '권유하기'),
        items: [
          N('いっしょに ～ませんか。', 'Would you like to … together?', '같이 ~할래요?'),
          N('～ましょう。', "Let's …", '~합시다'),
          N('～は どうですか。', 'How about …?', '~은 어때요?'),
        ],
      },
      {
        h: g('Answering', '대답하기'),
        items: [
          N('いいですね！ · たのしみです！', 'Sounds good · Can’t wait', '좋네요 · 기대돼요'),
          N('すみません、ちょっと…', 'Sorry, that’s a bit… (soft no)', '죄송해요, 좀… (부드러운 거절)'),
          N('ざんねんですが、いそがしいです。', 'Unfortunately I’m busy', '아쉽지만 바빠요'),
        ],
      },
    ],
  },
  /* ---------- Month 5 ---------- */
  {
    title: g('Feelings, opinions & phone calls', '감정, 의견, 전화 표현'),
    chapterTitle: 'きもち · 감정',
    words: [
      W('つかれました', 'tsukaremashita', "I'm tired", '피곤해요', pos.phrase), W('ねむい', 'nemui', 'sleepy', '졸리다', pos.adj),
      W('うれしい', 'ureshii', 'happy', '기쁘다', pos.adj), W('たのしい', 'tanoshii', 'fun', '즐겁다', pos.adj),
      W('もしもし', 'moshimoshi', 'hello (on the phone)', '여보세요', pos.phrase), W('あとで', 'atode', 'later', '나중에', pos.adv),
    ],
    listen: [
      P('とても うれしいです！', 'Totemo ureshii desu!', "I'm so happy!", '너무 기뻐요!'),
      P('きょうは ねむいです。', 'Kyō wa nemui desu.', "I'm sleepy today.", '오늘은 졸려요.'),
      P('いいと おもいます。', 'Ii to omoimasu.', 'I think it’s good.', '좋다고 생각해요.'),
      P('あとで でんわします。', 'Atode denwa shimasu.', "I'll call you later.", '나중에 전화할게요.'),
    ],
    builds: [
      build("I'm so happy!", '너무 기뻐요!', ['とても', 'うれしい', 'です', '！'], ['かなしい', 'ました']),
      build("I'll call you later.", '나중에 전화할게요.', ['あとで', 'でんわ', 'します', '。'], ['まえに', 'しました']),
    ],
    fillQ: g('Choose the feeling:', '감정을 고르세요:'),
    fill: fill(['しけんに ごうかくして、とても', null, '。いちにち はたらいて、', null, '。'], ['うれしいです', 'つかれました'], ['さむいです', 'こわいです']),
    bubble: P('もしもし？', 'Moshimoshi?', 'Hello? (phone)', '여보세요?'),
    dialogue: [
      A('もしもし、キムさん？げんきですか。', 'Moshimoshi, Kimu-san? Genki desu ka?', 'Hello, Kim? How are you?', '여보세요, 김 씨? 잘 지내요?'),
      B('うーん、ちょっと つかれました。', 'Ūn, chotto tsukaremashita.', "Hmm, I'm a little tired.", '음, 좀 피곤해요.'),
      A('そうですか。きょうは はやく ねてくださいね。', 'Sō desu ka. Kyō wa hayaku nete kudasai ne.', 'I see. Go to bed early today.', '그래요? 오늘은 일찍 자요.'),
      B('ありがとう。あとで れんらくします。', 'Arigatō. Atode renraku shimasu.', "Thanks. I'll get in touch later.", '고마워요. 나중에 연락할게요.'),
    ],
    q: g('How does Kim feel?', '김 씨는 기분이 어떤가요?'),
    speaks: [
      speak(['ちょっと', 'つかれました。'], 'Chotto tsukaremashita.', "I'm a little tired.", '좀 피곤해요.'),
      speak(['あとで', 'れんらくします。'], 'Atode renraku shimasu.', "I'll get in touch later.", '나중에 연락할게요.'),
    ],
    notes: [
      {
        h: g('Feelings', '감정'),
        items: [
          N('うれしい · たのしい · かなしい · こわい', 'happy · fun · sad · scared', '기쁘다 · 즐겁다 · 슬프다 · 무섭다'),
          N('つかれました · ねむいです · こまりました', 'tired · sleepy · I’m in trouble', '피곤해요 · 졸려요 · 곤란해요'),
        ],
      },
      {
        h: g('Opinions', '의견 말하기'),
        items: [N('～と おもいます', 'I think …: おいしいと おもいます', '~라고 생각해요')],
      },
      {
        h: g('Phone & messages', '전화와 메시지'),
        items: [
          N('もしもし', 'Hello (phone only)', '여보세요 (전화에서만)'),
          N('しょうしょう おまちください', 'One moment, please', '잠시만 기다려 주세요'),
          N('あとで れんらくします · メッセージを おくります', "I'll contact you later · I'll send a message", '나중에 연락할게요 · 메시지 보낼게요'),
        ],
      },
    ],
  },
  {
    title: g('Hotel & clinic survival', '호텔과 병원 생존 표현'),
    chapterTitle: 'ホテル · 호텔과 병원',
    words: [
      W('チェックイン', 'chekkuin', 'check-in', '체크인'), W('チェックアウト', 'chekkuauto', 'check-out', '체크아웃'),
      W('パスワード', 'pasuwādo', 'password', '비밀번호'), W('エアコン', 'eakon', 'air conditioner', '에어컨'),
      W('かぎ', 'kagi', 'key', '열쇠'), W('くすり', 'kusuri', 'medicine', '약'),
    ],
    listen: [
      P('へやの エアコンが うごきません。', 'Heya no eakon ga ugokimasen.', "My room's air conditioner isn't working.", '방 에어컨이 안 돼요.'),
      P('あさごはんは なんじですか。', 'Asagohan wa nanji desu ka?', 'What time is breakfast?', '아침 식사는 몇 시예요?'),
      P('タクシーを よんでいただけますか。', 'Takushī o yonde itadakemasu ka?', 'Could you call a taxi?', '택시를 불러 주시겠어요?'),
      P('あたまが いたいです。', 'Atama ga itai desu.', 'I have a headache.', '머리가 아파요.'),
    ],
    builds: [
      build("The air conditioner isn't working.", '에어컨이 안 돼요.', ['エアコン', 'が', 'うごきません', '。'], ['を', 'うごきます']),
      build('I have a headache.', '머리가 아파요.', ['あたま', 'が', 'いたい', 'です', '。'], ['おなか', 'を']),
    ],
    fillQ: g('Fill in the blanks:', '빈칸을 채우세요:'),
    fill: fill(['あさごはんは', null, 'ですか。へやの', null, 'が うごきません。'], ['なんじ', 'エアコン'], ['いくら', 'くすり']),
    bubble: P('いらっしゃいませ。', 'Irasshaimase.', 'Welcome.', '어서 오세요.'),
    dialogue: [
      B('すみません、チェックインを おねがいします。', 'Sumimasen, chekkuin o onegai shimasu.', 'Excuse me, check-in, please.', '저기요, 체크인 부탁해요.'),
      A('はい。おなまえを おねがいします。', 'Hai. O-namae o onegai shimasu.', 'Sure. Your name, please.', '네. 성함 부탁드립니다.'),
      B('キムです。Wi-Fiの パスワードは なんですか。', 'Kimu desu. Waifai no pasuwādo wa nan desu ka?', "It's Kim. What's the Wi-Fi password?", '김이에요. 와이파이 비밀번호가 뭐예요?'),
      A('こちらです。かぎも どうぞ。', 'Kochira desu. Kagi mo dōzo.', "Here it is. And here's your key.", '여기 있습니다. 열쇠도 받으세요.'),
    ],
    q: g('What does B ask for first?', 'B가 먼저 부탁한 것은?'),
    speaks: [
      speak(['チェックインを', 'おねがいします。'], 'Chekkuin o onegai shimasu.', 'Check-in, please.', '체크인 부탁해요.'),
      speak(['あたまが', 'いたいです。'], 'Atama ga itai desu.', 'I have a headache.', '머리가 아파요.'),
    ],
    notes: [
      {
        h: g('At the hotel', '호텔에서'),
        items: [
          N('チェックイン / チェックアウトを おねがいします', 'Check-in / check-out, please', '체크인 / 체크아웃 부탁해요'),
          N('Wi-Fiの パスワードは なんですか', 'What’s the Wi-Fi password?', '와이파이 비밀번호가 뭐예요?'),
          N('～が うごきません', '… isn’t working (エアコン · テレビ)', '~이 작동하지 않아요'),
        ],
      },
      {
        h: g('At the clinic or pharmacy', '병원·약국에서'),
        items: [
          N('～が いたいです', 'あたま head · おなか stomach · のど throat', '~이 아파요: 머리 · 배 · 목'),
          N('ねつが あります', 'I have a fever', '열이 있어요'),
          N('びょういん (hospital) ≠ びよういん (hair salon)', 'Small ょ matters!', '작은 ょ 주의!'),
        ],
      },
    ],
  },
  /* ---------- Month 6 ---------- */
  {
    title: g('Casual vs. polite speech', '반말과 존댓말'),
    chapterTitle: 'タメ口 · 반말',
    words: [
      W('うん', 'un', 'yeah (casual はい)', '응 (はい의 반말)', pos.phrase), W('ううん', 'ūn', 'no (casual いいえ)', '아니 (いいえ의 반말)', pos.phrase),
      W('ありがとう', 'arigatō', 'thanks (casual)', '고마워', pos.phrase), W('ごめん', 'gomen', 'sorry (casual)', '미안', pos.phrase),
      W('わかった', 'wakatta', 'got it (casual)', '알았어', pos.phrase), W('じゃあね', 'jā ne', 'see you (casual)', '안녕, 또 봐', pos.phrase),
    ],
    listen: [
      P('ありがとう！', 'Arigatō!', 'Thanks!', '고마워!'),
      P('ごめん！', 'Gomen!', 'Sorry!', '미안!'),
      P('わかった。', 'Wakatta.', 'Got it.', '알았어.'),
      P('じゃあね、またね！', 'Jā ne, mata ne!', 'Bye, see you!', '안녕, 또 봐!'),
    ],
    builds: [
      build('Want to watch a movie together?', '같이 영화 볼래?', ['いっしょに', 'えいがを', 'みない', '？'], ['みます', 'みました']),
      build('Sounds good! What time shall we meet?', '좋아! 몇 시에 만날까?', ['いいね！', 'なんじに', 'あう', '？'], ['あいます', 'どこ']),
    ],
    fillQ: g('Polite → casual:', '존댓말 → 반말:'),
    fill: fill(['わかりました →', null, ' · ごめんなさい →', null], ['わかった', 'ごめん'], ['わからない', 'ありがとう']),
    bubble: P('どようび、ひま？', 'Doyōbi, hima?', 'Free on Saturday?', '토요일에 시간 돼?'),
    dialogue: [
      A('こんしゅうの どようび、ひま？', 'Konshū no doyōbi, hima?', 'Are you free this Saturday?', '이번 주 토요일에 시간 돼?'),
      B('うん、ひまだよ！どうしたの？', 'Un, hima da yo! Dō shita no?', "Yeah, I'm free! What's up?", '응, 한가해! 왜?'),
      A('いっしょに えいがを みない？', 'Issho ni eiga o minai?', 'Want to watch a movie together?', '같이 영화 볼래?'),
      B('いいね！なんじに あう？', 'Ii ne! Nanji ni au?', 'Sounds good! What time should we meet?', '좋아! 몇 시에 만날까?'),
      A('にじは どう？', 'Niji wa dō?', 'How about 2 o’clock?', '2시 어때?'),
      B('オッケー、たのしみ！', 'Okkē, tanoshimi!', "Okay, can't wait!", '오케이, 기대된다!'),
    ],
    q: g('How does B say “yes” casually?', 'B는 “네”를 반말로 어떻게 말하나요?'),
    speaks: [
      speak(['どようび、', 'ひま？'], 'Doyōbi, hima?', 'Free on Saturday?', '토요일에 시간 돼?'),
      speak(['オッケー、', 'たのしみ！'], 'Okkē, tanoshimi!', "Okay, can't wait!", '오케이, 기대된다!'),
    ],
    notes: [
      {
        h: g('Polite → casual', '존댓말 → 반말'),
        items: [
          N('ありがとうございます → ありがとう', 'Thank you', '감사합니다 → 고마워'),
          N('すみません / ごめんなさい → ごめん', "I'm sorry", '죄송합니다 → 미안'),
          N('だいじょうぶですか → だいじょうぶ？', 'Are you okay?', '괜찮으세요? → 괜찮아?'),
          N('わかりました → わかった', 'I understand', '알겠습니다 → 알았어'),
          N('おいしいです → おいしい！/ うまい！', "It's delicious!", '맛있어요 → 맛있다!'),
          N('はい → うん · いいえ → ううん', 'Yes · No', '네 → 응 · 아니요 → 아니'),
        ],
      },
      {
        h: g('When to use which', '언제 무엇을 쓸까'),
        items: [
          N('Polite (です/ます)', 'Strangers, staff, teachers, coworkers', '처음 보는 사람, 점원, 선생님, 동료'),
          N('Casual', 'Close friends, family, younger people', '친한 친구, 가족, 어린 사람'),
        ],
      },
    ],
  },
  {
    title: g('Storytelling, fillers & everyday wishes', '이야기하기, 추임새, 일상 인사말'),
    chapterTitle: 'はなし · 이야기',
    words: [
      W('えっと', 'etto', 'um… / let me see', '음… / 저기', pos.phrase), W('まあ', 'mā', 'well…', '뭐…', pos.phrase),
      W('そうですね', 'sō desu ne', 'let me think / that’s right', '글쎄요 / 그렇네요', pos.phrase), W('おつかれさまです', 'otsukaresama desu', 'thanks for your hard work', '수고하셨습니다', pos.phrase),
      W('おさきに しつれいします', 'osaki ni shitsurei shimasu', 'excuse me for leaving first', '먼저 실례하겠습니다', pos.phrase), W('きをつけてね', 'ki o tsukete ne', 'take care', '조심해', pos.phrase),
    ],
    listen: [
      P('おつかれさまです！', 'Otsukaresama desu!', 'Thanks for your hard work!', '수고하셨습니다!'),
      P('おさきに しつれいします。', 'Osaki ni shitsurei shimasu.', 'Excuse me for leaving first.', '먼저 실례하겠습니다.'),
      P('がんばって！', 'Ganbatte!', 'Good luck! / Do your best!', '힘내!'),
      P('おたんじょうび おめでとう！', 'O-tanjōbi omedetō!', 'Happy birthday!', '생일 축하해!'),
    ],
    builds: [
      build('I went to Kyoto with a friend.', '친구랑 교토에 갔어요.', ['ともだち', 'と', 'きょうと', 'へ', 'いきました', '。'], ['を', 'いきます']),
      build('It was a little cold, but fun.', '좀 추웠지만 즐거웠어요.', ['ちょっと', 'さむかったですが、', 'たのしかったです', '。'], ['さむいです', 'たのしい']),
    ],
    fillQ: g('Talk about the past:', '과거 일을 말해 보세요:'),
    fill: fill(['しゅうまつ、なにを', null, 'か。— えっと…ともだちと えいがを', null, '。'], ['しました', 'みました'], ['します', 'みます']),
    bubble: P('しゅうまつ、なにを しましたか。', 'Shūmatsu, nani o shimashita ka?', 'What did you do on the weekend?', '주말에 뭐 했어요?'),
    dialogue: [
      A('しゅうまつ、なにを しましたか。', 'Shūmatsu, nani o shimashita ka?', 'What did you do on the weekend?', '주말에 뭐 했어요?'),
      B('えっと…ともだちと きょうとへ いきました。', 'Etto… tomodachi to Kyōto e ikimashita.', 'Um… I went to Kyoto with a friend.', '음… 친구랑 교토에 갔어요.'),
      A('いいですね！どうでしたか。', 'Ii desu ne! Dō deshita ka?', 'Nice! How was it?', '좋네요! 어땠어요?'),
      B('まあ、ちょっと さむかったですが、たのしかったです。', 'Mā, chotto samukatta desu ga, tanoshikatta desu.', 'Well, it was a little cold, but fun.', '뭐, 좀 추웠지만 즐거웠어요.'),
    ],
    q: g('Which filler does B use first?', 'B가 처음 쓰는 추임새는?'),
    speaks: [
      speak(['えっと…', 'きょうとへ', 'いきました。'], 'Etto… Kyōto e ikimashita.', 'Um… I went to Kyoto.', '음… 교토에 갔어요.'),
      speak(['おつかれさまです！'], 'Otsukaresama desu!', 'Thanks for your hard work!', '수고하셨습니다!'),
    ],
    notes: [
      {
        h: g('Natural fillers', '자연스러운 추임새'),
        items: [
          N('えっと… · あのう…', 'Um… (thinking)', '음… (생각할 때)'),
          N('まあ… · そうですね…', 'Well… · Let me see…', '뭐… · 글쎄요…'),
        ],
      },
      {
        h: g('Telling a story', '이야기하기'),
        items: [
          N('～ました · ～かったです', 'Past: いきました · たのしかったです', '과거: 갔어요 · 즐거웠어요'),
          N('どうでしたか。', 'How was it?', '어땠어요?'),
        ],
      },
      {
        h: g('Work & wishes', '직장 인사와 축하'),
        items: [
          N('おつかれさまです · おさきに しつれいします', 'Coworker greetings', '동료 인사'),
          N('おくれて すみません', "I'm sorry I'm late", '늦어서 죄송해요'),
          N('がんばって · きをつけてね · たのしんでね', 'Good luck · Take care · Have fun', '힘내 · 조심해 · 즐거운 시간 보내'),
          N('おたんじょうび おめでとう · あけまして おめでとう', 'Happy birthday · Happy New Year', '생일 축하해 · 새해 복 많이 받아'),
        ],
      },
    ],
  },
];

/* ====================== JLPT N5–N4 ====================== */
const JLPT: Lesson[] = [
  /* ---------- Month 1 ---------- */
  {
    title: g('Sentence basics: A は B です', '기본 문장: A は B です'),
    chapterTitle: 'Month 1 · 文の きほん',
    words: [
      W('がくせい', 'gakusei', 'student', '학생'), W('せんせい', 'sensei', 'teacher', '선생님'),
      W('かいしゃいん', 'kaishain', 'office worker', '회사원'), W('いしゃ', 'isha', 'doctor', '의사'),
      W('わたし', 'watashi', 'I', '저, 나'), W('ともだち', 'tomodachi', 'friend', '친구'),
    ],
    listen: [
      P('わたしは がくせいです。', 'Watashi wa gakusei desu.', 'I am a student.', '저는 학생이에요.'),
      P('たなかさんは せんせいですか。', 'Tanaka-san wa sensei desu ka?', 'Is Mr. Tanaka a teacher?', '다나카 씨는 선생님이에요?'),
      P('いいえ、せんせいでは ありません。', 'Iie, sensei dewa arimasen.', 'No, he is not a teacher.', '아니요, 선생님이 아니에요.'),
      P('これは わたしの ほんです。', 'Kore wa watashi no hon desu.', 'This is my book.', '이건 제 책이에요.'),
    ],
    builds: [
      build('I am an office worker.', '저는 회사원이에요.', ['わたし', 'は', 'かいしゃいん', 'です', '。'], ['を', 'が']),
      build('Is this your book?', '이건 당신 책이에요?', ['これは', 'あなたの', 'ほん', 'ですか', '。'], ['わたしを', 'が']),
    ],
    fillQ: g('Choose the particle:', '조사를 고르세요:'),
    fill: fill(['わたし', null, 'がくせいです。これは わたし', null, 'ほんです。'], ['は', 'の'], ['を', 'に']),
    bubble: P('はじめまして。', 'Hajimemashite.', 'Nice to meet you.', '처음 뵙겠습니다.'),
    dialogue: [
      A('はじめまして。たなかです。', 'Hajimemashite. Tanaka desu.', "Nice to meet you. I'm Tanaka.", '처음 뵙겠습니다. 다나카예요.'),
      B('キムです。がくせいです。', 'Kimu desu. Gakusei desu.', "I'm Kim. I'm a student.", '김이에요. 학생이에요.'),
      A('そうですか。わたしは せんせいです。', 'Sō desu ka. Watashi wa sensei desu.', "I see. I'm a teacher.", '그래요? 저는 선생님이에요.'),
      B('よろしくおねがいします。', 'Yoroshiku onegai shimasu.', 'Pleased to meet you.', '잘 부탁드립니다.'),
    ],
    q: g('What is Kim?', '김 씨는 무엇인가요?'),
    speaks: [
      speak(['わたしは', 'がくせいです。'], 'Watashi wa gakusei desu.', 'I am a student.', '저는 학생이에요.'),
      speak(['いいえ、', 'せんせいでは', 'ありません。'], 'Iie, sensei dewa arimasen.', 'No, I am not a teacher.', '아니요, 선생님이 아니에요.'),
    ],
    notes: [
      {
        h: g('Sentence patterns', '문형'),
        items: [
          N('A は B です。', 'A is B.', 'A는 B입니다.'),
          N('A は B では(じゃ) ありません。', 'A is not B.', 'A는 B가 아닙니다.'),
          N('A は B ですか。', 'Is A B?', 'A는 B입니까?'),
          N('A の B', "A's B (わたしの ほん)", 'A의 B'),
        ],
      },
      {
        h: g('これ · それ · あれ · どれ', '이것 · 그것 · 저것 · 어느 것'),
        items: [N('これ (near me) · それ (near you) · あれ (over there) · どれ (which?)', 'Point words', '지시어')],
      },
    ],
  },
  {
    title: g('Numbers, time & counters', '숫자, 시간, 조수사'),
    chapterTitle: 'Month 1 · すうじ',
    words: [
      W('さんじ', 'sanji', "3 o'clock", '3시'), W('よじ', 'yoji', "4 o'clock (not よんじ)", '4시 (よんじ 아님)'),
      W('くじ', 'kuji', "9 o'clock (not きゅうじ)", '9시 (きゅうじ 아님)'), W('しちじ', 'shichiji', "7 o'clock", '7시'),
      W('ひとつ', 'hitotsu', 'one (thing)', '하나', pos.counter), W('ふたり', 'futari', 'two people', '두 명', pos.counter),
    ],
    listen: [
      P('ひゃくえんです。', 'Hyaku en desu.', "It's 100 yen.", '100엔이에요.'),
      P('せんえんです。', 'Sen en desu.', "It's 1,000 yen.", '1,000엔이에요.'),
      P('ごふん まって ください。', 'Go-fun matte kudasai.', 'Please wait 5 minutes.', '5분 기다려 주세요.'),
      P('じゅっぷん かかります。', 'Juppun kakarimasu.', 'It takes 10 minutes.', '10분 걸려요.'),
    ],
    builds: [
      build("It's 4 o'clock.", '4시예요.', ['よじ', 'です', '。'], ['よんじ', 'か']),
      build('Two apples, please.', '사과 두 개 주세요.', ['りんごを', 'ふたつ', 'ください', '。'], ['ひとつ', 'ふたり']),
    ],
    fillQ: g('Choose the counter:', '조수사를 고르세요:'),
    fill: fill(['りんごを', null, 'ください。(three things) · ともだちが', null, 'います。(two people)'], ['みっつ', 'ふたり'], ['さん', 'ふたつ']),
    bubble: P('いま なんじですか。', 'Ima nanji desu ka?', 'What time is it now?', '지금 몇 시예요?'),
    dialogue: [
      A('いま なんじですか。', 'Ima nanji desu ka?', 'What time is it now?', '지금 몇 시예요?'),
      B('さんじです。', 'Sanji desu.', "It's 3 o'clock.", '3시예요.'),
      A('かいぎは なんじからですか。', 'Kaigi wa nanji kara desu ka?', 'What time does the meeting start?', '회의는 몇 시부터예요?'),
      B('よじからです。', 'Yoji kara desu.', "From 4 o'clock.", '4시부터예요.'),
    ],
    q: g('What time is it now?', '지금 몇 시인가요?'),
    speaks: [
      speak(['いま', 'なんじですか。'], 'Ima nanji desu ka?', 'What time is it now?', '지금 몇 시예요?'),
      speak(['よじ', 'からです。'], 'Yoji kara desu.', "From 4 o'clock.", '4시부터예요.'),
    ],
    notes: [
      {
        h: g('Tricky readings', '헷갈리는 읽기'),
        items: [
          N('4時 よじ · 7時 しちじ · 9時 くじ', 'Not よんじ / ななじ / きゅうじ', '4시·7시·9시 주의'),
          N('1分 いっぷん · 3分 さんぷん · 6分 ろっぷん · 10分 じゅっぷん', 'ふん becomes ぷん', 'ふん이 ぷん으로'),
          N('100 ひゃく · 300 さんびゃく · 600 ろっぴゃく · 800 はっぴゃく', 'Sound changes', '소리 변화'),
        ],
      },
      {
        h: g('Counters', '조수사'),
        items: [
          N('ひとつ ふたつ みっつ よっつ いつつ', 'things (1–5)', '물건 (1~5)'),
          N('ひとり ふたり さんにん よにん', 'people', '사람'),
          N('～えん · ～じ · ～ふん', 'yen · o’clock · minutes', '엔 · 시 · 분'),
        ],
      },
    ],
  },
  /* ---------- Month 2 ---------- */
  {
    title: g('Core particles: は が を に で へ の と も', '핵심 조사: は が を に で へ の と も'),
    chapterTitle: 'Month 2 · じょし',
    words: [
      W('で', 'de', 'by (means) / at (place of action)', '~로 (수단) / ~에서 (장소)', pos.particle), W('に', 'ni', 'at (time) / to (target)', '~에 (시간) / ~에게', pos.particle),
      W('を', 'o', 'object marker', '~을/를', pos.particle), W('へ', 'e', 'to (direction)', '~로 (방향)', pos.particle),
      W('が', 'ga', 'subject marker', '~이/가', pos.particle), W('から', 'kara', 'from', '~부터, ~에서', pos.particle),
    ],
    listen: [
      P('としょかんで ほんを よみます。', 'Toshokan de hon o yomimasu.', 'I read books at the library.', '도서관에서 책을 읽어요.'),
      P('ともだちと えいがを みます。', 'Tomodachi to eiga o mimasu.', 'I watch a movie with a friend.', '친구와 영화를 봐요.'),
      P('うちから えきまで 10ぷんです。', 'Uchi kara eki made juppun desu.', "It's 10 minutes from home to the station.", '집에서 역까지 10분이에요.'),
      P('つくえの うえに ほんが あります。', 'Tsukue no ue ni hon ga arimasu.', 'There is a book on the desk.', '책상 위에 책이 있어요.'),
    ],
    builds: [
      build('I read books at the library.', '도서관에서 책을 읽어요.', ['としょかん', 'で', 'ほん', 'を', 'よみます', '。'], ['に', 'が']),
      build('I eat with chopsticks.', '젓가락으로 먹어요.', ['はし', 'で', 'ごはん', 'を', 'たべます', '。'], ['に', 'が']),
    ],
    fillQ: g('Choose the particle:', '조사를 고르세요:'),
    fill: fill(['9じ', null, '5じまで はたらきます。きのう ともだち', null, 'あいました。'], ['から', 'に'], ['まで', 'を']),
    bubble: P('まいにち なんで がっこうへ いきますか。', 'Mainichi nan de gakkō e ikimasu ka?', 'How do you get to school every day?', '매일 뭘로 학교에 가요?'),
    dialogue: [
      A('まいにち なんで がっこうへ いきますか。', 'Mainichi nan de gakkō e ikimasu ka?', 'How do you get to school every day?', '매일 뭘로 학교에 가요?'),
      B('バスで いきます。', 'Basu de ikimasu.', 'I go by bus.', '버스로 가요.'),
      A('なんじに おきますか。', 'Nanji ni okimasu ka?', 'What time do you get up?', '몇 시에 일어나요?'),
      B('7じに おきます。', 'Shichi-ji ni okimasu.', 'I get up at 7.', '7시에 일어나요.'),
    ],
    q: g('“バス ___ いきます” — which particle does B use?', '“バス ___ いきます” — B가 쓴 조사는?'),
    speaks: [
      speak(['バスで', 'がっこうへ', 'いきます。'], 'Basu de gakkō e ikimasu.', 'I go to school by bus.', '버스로 학교에 가요.'),
      speak(['7じに', 'おきます。'], 'Shichi-ji ni okimasu.', 'I get up at 7.', '7시에 일어나요.'),
    ],
    notes: [
      {
        h: g('Particle map', '조사 정리'),
        items: [
          N('は topic · が subject (すき/じょうず/ある/いる)', 'わたしは にほんごが すきです', 'は 주제 · が 주어'),
          N('を object', 'コーヒーを のみます', 'を 목적어'),
          N('に time · place of existence · target', '7じに · こうえんに いぬが います · ともだちに あいます', 'に 시간 · 존재 장소 · 대상'),
          N('で place of action · means', 'としょかんで よみます · バスで · はしで · ペンで', 'で 동작 장소 · 수단'),
          N('へ direction · の possession · と with · も also', 'にほんへ · わたしの · ともだちと · かれも', 'へ 방향 · の 소유 · と 함께 · も 도'),
          N('から～まで · より', 'from … to … · than', '~부터 ~까지 · ~보다'),
        ],
      },
      {
        h: g('Exam traps', '시험 함정'),
        items: [
          N('ともだちに あいます (not を)', 'Meet = に', '만나다는 に'),
          N('東京に すんでいます (not で)', 'Live in = に', '살다는 に'),
          N('だれも いません · なにも たべませんでした', 'も + negative = nobody / nothing', 'も + 부정 = 아무도/아무것도'),
        ],
      },
    ],
  },
  {
    title: g('い- and な-adjectives', 'い형용사와 な형용사'),
    chapterTitle: 'Month 2 · けいようし',
    words: [
      W('高い', 'takai', 'expensive / tall (たかい)', '비싸다, 높다 (たかい)', pos.adj), W('安い', 'yasui', 'cheap (やすい)', '싸다 (やすい)', pos.adj),
      W('新しい', 'atarashii', 'new (あたらしい)', '새롭다 (あたらしい)', pos.adj), W('古い', 'furui', 'old (ふるい)', '오래되다 (ふるい)', pos.adj),
      W('大きい', 'ōkii', 'big (おおきい)', '크다 (おおきい)', pos.adj), W('小さい', 'chiisai', 'small (ちいさい)', '작다 (ちいさい)', pos.adj),
    ],
    listen: [
      P('きのうの ラーメンは おいしかったです。', 'Kinō no rāmen wa oishikatta desu.', "Yesterday's ramen was delicious.", '어제 라멘은 맛있었어요.'),
      P('きょうは さむくないです。', 'Kyō wa samukunai desu.', "It's not cold today.", '오늘은 춥지 않아요.'),
      P('この へやは しずかじゃないです。', 'Kono heya wa shizuka ja nai desu.', 'This room is not quiet.', '이 방은 조용하지 않아요.'),
      P('この まちは しずかで きれいです。', 'Kono machi wa shizuka de kirei desu.', 'This town is quiet and pretty.', '이 동네는 조용하고 예뻐요.'),
    ],
    builds: [
      build('The ramen was delicious.', '라멘은 맛있었어요.', ['ラーメンは', 'おいしかった', 'です', '。'], ['おいしいでした', 'おいしくない']),
      build("It's not quiet.", '조용하지 않아요.', ['しずか', 'じゃない', 'です', '。'], ['くない', 'でした']),
    ],
    fillQ: g('Make the negative:', '부정형을 만드세요:'),
    fill: fill(['さむい → さむ', null, 'です (not cold) · しずか → しずか', null, 'です (not quiet)'], ['くない', 'じゃない'], ['いじゃない', 'くなかった']),
    bubble: P('この かばんは いくらですか。', 'Kono kaban wa ikura desu ka?', 'How much is this bag?', '이 가방은 얼마예요?'),
    dialogue: [
      A('この かばんは いくらですか。', 'Kono kaban wa ikura desu ka?', 'How much is this bag?', '이 가방은 얼마예요?'),
      B('3まんえんです。', 'Sanman en desu.', "It's 30,000 yen.", '3만 엔이에요.'),
      A('高いですね。', 'Takai desu ne.', "That's expensive.", '비싸네요.'),
      B('こちらは 安いですよ。', 'Kochira wa yasui desu yo.', 'This one is cheap.', '이쪽은 싸요.'),
    ],
    q: g('What does A think of the bag?', 'A는 가방을 어떻게 생각하나요?'),
    speaks: [
      speak(['高い', 'ですね。'], 'Takai desu ne.', "That's expensive.", '비싸네요.'),
      speak(['おいしかった', 'です。'], 'Oishikatta desu.', 'It was delicious.', '맛있었어요.'),
    ],
    notes: [
      {
        h: g('い-adjectives', 'い형용사'),
        items: [
          N('さむい → さむくない · さむかった · さむくなかった', 'not · was · was not', '부정 · 과거 · 과거부정'),
          N('いい → よくない · よかった', 'Irregular!', '불규칙!'),
          N('✗ おいしいでした → ✓ おいしかったです', 'Classic trap', '대표 함정'),
        ],
      },
      {
        h: g('な-adjectives', 'な형용사'),
        items: [
          N('しずか → しずかじゃない · しずかでした', 'Like nouns', '명사처럼 활용'),
          N('しずかな まち · しずかで きれい', 'Before a noun: な · linking: で', '명사 앞 な · 연결 で'),
          N('きれい · ゆうめい are な-adjectives', 'Even though they end in い', 'い로 끝나도 な형용사'),
        ],
      },
      {
        h: g('Opposites', '반대말'),
        items: [N('たかい↔やすい · あつい↔さむい · ながい↔みじかい · はやい↔おそい · ちかい↔とおい', 'Common N5 pairs', 'N5 빈출 반대말')],
      },
    ],
  },
  /* ---------- Month 3 ---------- */
  {
    title: g('Verb groups & ます forms', '동사 그룹과 ます형'),
    chapterTitle: 'Month 3 · どうし',
    words: [
      W('かいました', 'kaimashita', 'bought', '샀어요', pos.verb), W('かいます', 'kaimasu', 'buy', '사요', pos.verb),
      W('かいません', 'kaimasen', "don't buy", '안 사요', pos.verb), W('かいませんでした', 'kaimasen deshita', "didn't buy", '안 샀어요', pos.verb),
      W('いきます', 'ikimasu', 'go', '가요', pos.verb), W('たべます', 'tabemasu', 'eat', '먹어요', pos.verb),
    ],
    listen: [
      P('まいにち コーヒーを のみます。', 'Mainichi kōhī o nomimasu.', 'I drink coffee every day.', '매일 커피를 마셔요.'),
      P('あした がっこうへ いきません。', 'Ashita gakkō e ikimasen.', "I won't go to school tomorrow.", '내일 학교에 안 가요.'),
      P('きのう テレビを みました。', 'Kinō terebi o mimashita.', 'I watched TV yesterday.', '어제 TV를 봤어요.'),
      P('なにも たべませんでした。', 'Nani mo tabemasen deshita.', "I didn't eat anything.", '아무것도 안 먹었어요.'),
    ],
    builds: [
      build('Yesterday I bought new shoes.', '어제 새 신발을 샀어요.', ['きのう', 'あたらしい', 'くつを', 'かいました', '。'], ['かいます', 'かう']),
      build("I won't go tomorrow.", '내일 안 가요.', ['あした', 'いきません', '。'], ['いきました', 'いく']),
    ],
    fillQ: g('Choose the form:', '알맞은 형태를 고르세요:'),
    fill: fill(['きのう えいがを', null, '。あしたは がっこうへ', null, '。'], ['みました', 'いきません'], ['みます', 'いきませんでした']),
    bubble: P('きのう なにを しましたか。', 'Kinō nani o shimashita ka?', 'What did you do yesterday?', '어제 뭐 했어요?'),
    dialogue: [
      A('きのう なにを しましたか。', 'Kinō nani o shimashita ka?', 'What did you do yesterday?', '어제 뭐 했어요?'),
      B('デパートで くつを かいました。', 'Depāto de kutsu o kaimashita.', 'I bought shoes at a department store.', '백화점에서 신발을 샀어요.'),
      A('いいですね。わたしは どこも いきませんでした。', 'Ii desu ne. Watashi wa doko mo ikimasen deshita.', "Nice. I didn't go anywhere.", '좋네요. 저는 아무 데도 안 갔어요.'),
    ],
    q: g('“くつを ___” — what did B do yesterday?', '“くつを ___” — B는 어제 무엇을 했나요?'),
    speaks: [
      speak(['きのう', 'くつを', 'かいました。'], 'Kinō kutsu o kaimashita.', 'I bought shoes yesterday.', '어제 신발을 샀어요.'),
      speak(['なにも', 'たべませんでした。'], 'Nani mo tabemasen deshita.', "I didn't eat anything.", '아무것도 안 먹었어요.'),
    ],
    notes: [
      {
        h: g('Verb groups', '동사 그룹'),
        items: [
          N('Group I (う-verbs)', 'かう → かいます · のむ → のみます · かく → かきます', '1그룹: 끝 u → i + ます'),
          N('Group II (る-verbs)', 'たべる → たべます · みる → みます · おきる → おきます', '2그룹: る → ます'),
          N('Group III (irregular)', 'する → します · くる → きます', '3그룹: 불규칙'),
          N('Looks like II but is I', 'かえる → かえります · はいる → はいります', '2그룹처럼 보이는 1그룹'),
        ],
      },
      {
        h: g('ます forms', 'ます형'),
        items: [
          N('～ます · ～ません', 'do · don’t (now / future)', '현재·미래 긍정 · 부정'),
          N('～ました · ～ませんでした', 'did · didn’t', '과거 긍정 · 부정'),
        ],
      },
    ],
  },
  {
    title: g('Kanji: days of the week & time words', '한자: 요일과 시간 표현'),
    chapterTitle: 'Month 3 · かんじ',
    words: [
      W('毎日', 'mainichi', 'every day (まいにち)', '매일 (まいにち)', pos.adv), W('今日', 'kyō', 'today (きょう)', '오늘 (きょう)'),
      W('明日', 'ashita', 'tomorrow (あした)', '내일 (あした)'), W('昨日', 'kinō', 'yesterday (きのう)', '어제 (きのう)'),
      W('月曜日', 'getsuyōbi', 'Monday (げつようび)', '월요일 (げつようび)'), W('金曜日', "kin'yōbi", 'Friday (きんようび)', '금요일 (きんようび)'),
    ],
    listen: [
      P('今日は 月曜日です。', 'Kyō wa getsuyōbi desu.', 'Today is Monday.', '오늘은 월요일이에요.'),
      P('明日は 火曜日です。', 'Ashita wa kayōbi desu.', 'Tomorrow is Tuesday.', '내일은 화요일이에요.'),
      P('昨日は 日曜日でした。', 'Kinō wa nichiyōbi deshita.', 'Yesterday was Sunday.', '어제는 일요일이었어요.'),
      P('金曜日に テストが あります。', "Kin'yōbi ni tesuto ga arimasu.", 'There is a test on Friday.', '금요일에 시험이 있어요.'),
    ],
    builds: [
      build('Today is Monday.', '오늘은 월요일이에요.', ['今日', 'は', '月曜日', 'です', '。'], ['明日', 'でした']),
      build('Yesterday was Sunday.', '어제는 일요일이었어요.', ['昨日', 'は', '日曜日', 'でした', '。'], ['今日', 'です']),
    ],
    fillQ: g('Choose the kanji word:', '한자 단어를 고르세요:'),
    fill: fill([null, 'は 火曜日です (tomorrow) · ', null, 'は 日曜日でした (yesterday)'], ['明日', '昨日'], ['今日', '毎日']),
    bubble: P('日本語を 毎日 べんきょうしますか。', 'Nihongo o mainichi benkyō shimasu ka?', 'Do you study Japanese every day?', '일본어를 매일 공부해요?'),
    dialogue: [
      A('日本語を 毎日 べんきょうしますか。', 'Nihongo o mainichi benkyō shimasu ka?', 'Do you study Japanese every day?', '일본어를 매일 공부해요?'),
      B('はい、毎日 します。', 'Hai, mainichi shimasu.', 'Yes, every day.', '네, 매일 해요.'),
      A('明日も しますか。', 'Ashita mo shimasu ka?', 'Tomorrow too?', '내일도 해요?'),
      B('はい、明日も 一時間 します。', 'Hai, ashita mo ichi-jikan shimasu.', 'Yes, one hour tomorrow too.', '네, 내일도 한 시간 해요.'),
    ],
    q: g('How often does B study?', 'B는 얼마나 자주 공부하나요?'),
    speaks: [
      speak(['今日は', '月曜日です。'], 'Kyō wa getsuyōbi desu.', 'Today is Monday.', '오늘은 월요일이에요.'),
      speak(['毎日', 'べんきょうします。'], 'Mainichi benkyō shimasu.', 'I study every day.', '매일 공부해요.'),
    ],
    notes: [
      {
        h: g('Days of the week', '요일 한자'),
        items: [
          N('日 ひ/にち · 月 つき/げつ · 火 ひ/か · 水 みず/すい', 'sun · moon · fire · water', '해 · 달 · 불 · 물'),
          N('木 き/もく · 金 かね/きん · 土 つち/ど', 'tree · gold/money · earth', '나무 · 금/돈 · 흙'),
          N('月 火 水 木 金 土 日 + 曜日', 'げつ か すい もく きん ど にち ようび', '월화수목금토일 + 요일'),
        ],
      },
      {
        h: g('Special readings', '특별한 읽기'),
        items: [
          N('今日 きょう · 明日 あした · 昨日 きのう · 毎日 まいにち', 'Memorize as whole words', '단어째로 외우기'),
          N('学生 がくせい · 先生 せんせい · 学校 がっこう', 'People & school', '사람·학교'),
          N('電車 でんしゃ · 銀行 ぎんこう · 病院 びょういん', 'Places & transport (not てんしゃ!)', '교통·장소 (てんしゃ 아님!)'),
        ],
      },
    ],
  },
  /* ---------- Month 4 ---------- */
  {
    title: g('The て-form: conjugation rules', 'て형 만드는 법'),
    chapterTitle: 'Month 4 · て形',
    words: [
      W('のんで', 'nonde', 'て-form of のむ (drink)', 'のむ(마시다)의 て형', pos.verb), W('かいて', 'kaite', 'て-form of かく (write)', 'かく(쓰다)의 て형', pos.verb),
      W('いって', 'itte', 'て-form of いく (go) — irregular', 'いく(가다)의 て형 — 예외', pos.verb), W('よんで', 'yonde', 'て-form of よむ (read)', 'よむ(읽다)의 て형', pos.verb),
      W('たべて', 'tabete', 'て-form of たべる (eat)', 'たべる(먹다)의 て형', pos.verb), W('して', 'shite', 'て-form of する (do)', 'する(하다)의 て형', pos.verb),
    ],
    listen: [
      P('かく → かいて', 'kaku → kaite', 'write', '쓰다'),
      P('およぐ → およいで', 'oyogu → oyoide', 'swim', '수영하다'),
      P('まつ → まって', 'matsu → matte', 'wait', '기다리다'),
      P('くる → きて', 'kuru → kite', 'come', '오다'),
    ],
    builds: [
      build('Please wait a moment.', '잠깐 기다려 주세요.', ['ちょっと', 'まって', 'ください', '。'], ['まちて', 'まつ']),
      build("I'm reading a book.", '책을 읽고 있어요.', ['ほんを', 'よんで', 'います', '。'], ['よみて', 'よむ']),
    ],
    fillQ: g('Make the て-form:', 'て형을 만드세요:'),
    fill: fill(['のむ →', null, ' · いく →', null], ['のんで', 'いって'], ['のみて', 'いきて']),
    bubble: P('いま なにを して いますか。', 'Ima nani o shite imasu ka?', 'What are you doing now?', '지금 뭐 하고 있어요?'),
    dialogue: [
      A('いま なにを して いますか。', 'Ima nani o shite imasu ka?', 'What are you doing now?', '지금 뭐 하고 있어요?'),
      B('コーヒーを のんで います。', 'Kōhī o nonde imasu.', "I'm drinking coffee.", '커피를 마시고 있어요.'),
      A('てがみを かいて いますか。', 'Tegami o kaite imasu ka?', 'Are you writing a letter?', '편지 쓰고 있어요?'),
      B('いいえ、しんぶんを よんで います。', 'Iie, shinbun o yonde imasu.', "No, I'm reading the newspaper.", '아니요, 신문을 읽고 있어요.'),
    ],
    q: g('“コーヒーを ___ います” — what is B doing?', '“コーヒーを ___ います” — B는 무엇을 하고 있나요?'),
    speaks: [
      speak(['コーヒーを', 'のんで', 'います。'], 'Kōhī o nonde imasu.', "I'm drinking coffee.", '커피를 마시고 있어요.'),
      speak(['ちょっと', 'まって', 'ください。'], 'Chotto matte kudasai.', 'Please wait a moment.', '잠깐 기다려 주세요.'),
    ],
    notes: [
      {
        h: g('Group I て-form', '1그룹 て형'),
        items: [
          N('う・つ・る → って', 'かう→かって · まつ→まって · とる→とって', 'う·つ·る → って'),
          N('む・ぶ・ぬ → んで', 'のむ→のんで · よむ→よんで · あそぶ→あそんで', 'む·ぶ·ぬ → んで'),
          N('く → いて · ぐ → いで', 'かく→かいて · およぐ→およいで', 'く → いて · ぐ → いで'),
          N('す → して', 'はなす→はなして', 'す → して'),
          N('Exception: いく → いって', 'Not いいて!', '예외: いく → いって'),
        ],
      },
      {
        h: g('Groups II & III', '2·3그룹'),
        items: [
          N('Group II: る → て', 'たべる→たべて · みる→みて · あける→あけて', '2그룹: る → て'),
          N('する → して · くる → きて', 'Irregular', '불규칙'),
        ],
      },
    ],
  },
  {
    title: g('て-form patterns: ください, います, もいい, はいけない', 'て형 문형: ください, います, もいい, はいけない'),
    chapterTitle: 'Month 4 · て形の 文型',
    words: [
      W('〜てもいいですか', '-te mo ii desu ka', 'May I …?', '~해도 돼요?', pos.phrase), W('〜てください', '-te kudasai', 'Please …', '~해 주세요', pos.phrase),
      W('〜ています', '-te imasu', 'am …-ing', '~하고 있어요', pos.phrase), W('〜てはいけません', '-te wa ikemasen', 'must not …', '~하면 안 돼요', pos.phrase),
      W('しゃしん', 'shashin', 'photo', '사진'), W('たばこ', 'tabako', 'cigarette', '담배'),
    ],
    listen: [
      P('まどを あけて ください。', 'Mado o akete kudasai.', 'Please open the window.', '창문을 열어 주세요.'),
      P('いま テレビを みて います。', 'Ima terebi o mite imasu.', "I'm watching TV now.", '지금 TV를 보고 있어요.'),
      P('ここで しゃしんを とっても いいですか。', 'Koko de shashin o totte mo ii desu ka?', 'May I take a photo here?', '여기서 사진 찍어도 돼요?'),
      P('ここで たばこを すっては いけません。', 'Koko de tabako o sutte wa ikemasen.', "You must not smoke here.", '여기서 담배를 피우면 안 돼요.'),
    ],
    builds: [
      build('Please open the window.', '창문을 열어 주세요.', ['まどを', 'あけて', 'ください', '。'], ['あける', 'あけた']),
      build('May I take a photo here?', '여기서 사진 찍어도 돼요?', ['ここで', 'しゃしんを', 'とっても', 'いいですか', '。'], ['とりても', 'とる']),
    ],
    fillQ: g('も or は?', 'も일까 は일까?'),
    fill: fill(['ここで しゃしんを とって', null, 'いいですか。たばこを すって', null, 'いけません。'], ['も', 'は'], ['を', 'が']),
    bubble: P('すみません。', 'Sumimasen.', 'Excuse me.', '저기요.'),
    dialogue: [
      A('すみません、ここで しゃしんを とっても いいですか。', 'Sumimasen, koko de shashin o totte mo ii desu ka?', 'Excuse me, may I take a photo here?', '저기요, 여기서 사진 찍어도 돼요?'),
      B('はい、いいですよ。', 'Hai, ii desu yo.', 'Yes, that’s fine.', '네, 괜찮아요.'),
      A('たばこを すっても いいですか。', 'Tabako o sutte mo ii desu ka?', 'May I smoke?', '담배 피워도 돼요?'),
      B('いいえ、すっては いけません。', 'Iie, sutte wa ikemasen.', 'No, you must not smoke.', '아니요, 피우면 안 돼요.'),
    ],
    q: g('What is A asking for in the first line?', 'A는 첫 줄에서 무엇을 묻나요?'),
    speaks: [
      speak(['しゃしんを', 'とっても', 'いいですか。'], 'Shashin o totte mo ii desu ka?', 'May I take a photo?', '사진 찍어도 돼요?'),
      speak(['ここで', 'すっては', 'いけません。'], 'Koko de sutte wa ikemasen.', "You must not smoke here.", '여기서 피우면 안 돼요.'),
    ],
    notes: [
      {
        h: g('Four patterns', '네 가지 문형'),
        items: [
          N('～てください', 'Request: まどを あけて ください', '요청'),
          N('～ています', 'Now doing / state: テレビを みて います · とうきょうに すんで います', '진행·상태'),
          N('～ても いいですか', 'Permission: とっても いいですか', '허가'),
          N('～ては いけません', 'Prohibition: すっては いけません', '금지'),
        ],
      },
    ],
  },
  /* ---------- Month 5 ---------- */
  {
    title: g('Plain forms, ことができる, たい & つもり', '보통형, ことができる, たい, つもり'),
    chapterTitle: 'Month 5 · ふつう形',
    words: [
      W('はなす', 'hanasu', 'speak (dictionary form)', '말하다 (사전형)', pos.verb), W('はなして', 'hanashite', 'て-form of はなす', 'はなす의 て형', pos.verb),
      W('はなします', 'hanashimasu', 'speak (polite)', '말해요 (정중형)', pos.verb), W('はなし', 'hanashi', 'story, talk (noun)', '이야기 (명사)'),
      W('たべたい', 'tabetai', 'want to eat', '먹고 싶다', pos.adj), W('つもり', 'tsumori', 'plan, intention', '~할 생각, 예정'),
    ],
    listen: [
      P('たべる・たべない・たべた', 'taberu · tabenai · tabeta', 'eat · not eat · ate', '먹다 · 안 먹다 · 먹었다'),
      P('いく・いかない・いった', 'iku · ikanai · itta', 'go · not go · went', '가다 · 안 가다 · 갔다'),
      P('する・しない・した', 'suru · shinai · shita', 'do · not do · did', '하다 · 안 하다 · 했다'),
      P('くる・こない・きた', 'kuru · konai · kita', 'come · not come · came', '오다 · 안 오다 · 왔다'),
    ],
    builds: [
      build('I can speak a little Japanese.', '일본어를 조금 할 수 있어요.', ['にほんごを', 'すこし', 'はなす', 'ことが', 'できます', '。'], ['はなして', 'もの']),
      build('I want to eat sushi.', '초밥을 먹고 싶어요.', ['すしを', 'たべ', 'たいです', '。'], ['たべる', 'たべて']),
    ],
    fillQ: g('Fill in the blanks:', '빈칸을 채우세요:'),
    fill: fill(['あした 日本へ', null, 'つもりです。ピアノを ひく', null, 'が できます。'], ['いく', 'こと'], ['いって', 'もの']),
    bubble: P('日本語が できますか。', 'Nihongo ga dekimasu ka?', 'Can you speak Japanese?', '일본어 할 수 있어요?'),
    dialogue: [
      A('日本語が できますか。', 'Nihongo ga dekimasu ka?', 'Can you speak Japanese?', '일본어 할 수 있어요?'),
      B('はい、すこし はなす ことが できます。', 'Hai, sukoshi hanasu koto ga dekimasu.', 'Yes, I can speak a little.', '네, 조금 할 수 있어요.'),
      A('日本で なにが したいですか。', 'Nihon de nani ga shitai desu ka?', 'What do you want to do in Japan?', '일본에서 뭐 하고 싶어요?'),
      B('すしを たべたいです。らいねん 日本へ いく つもりです。', 'Sushi o tabetai desu. Rainen Nihon e iku tsumori desu.', 'I want to eat sushi. I plan to go to Japan next year.', '초밥을 먹고 싶어요. 내년에 일본에 갈 생각이에요.'),
    ],
    q: g('“すこし ___ ことが できます” — which form fits?', '“すこし ___ ことが できます” — 맞는 형태는?'),
    speaks: [
      speak(['すこし', 'はなす', 'ことが', 'できます。'], 'Sukoshi hanasu koto ga dekimasu.', 'I can speak a little.', '조금 할 수 있어요.'),
      speak(['すしを', 'たべたいです。'], 'Sushi o tabetai desu.', 'I want to eat sushi.', '초밥을 먹고 싶어요.'),
    ],
    notes: [
      {
        h: g('Plain forms', '보통형'),
        items: [
          N('Dictionary · ない · た', 'たべる たべない たべた · のむ のまない のんだ', '사전형 · ない형 · た형'),
          N('た-form = て-form with た/だ', 'のんで → のんだ · かいて → かいた', 'て형의 て/で를 た/だ로'),
          N('ある → ない (not あらない)', 'Irregular', '불규칙'),
        ],
      },
      {
        h: g('Patterns', '문형'),
        items: [
          N('dictionary form + ことが できます', 'can: およぐ ことが できます', '~할 수 있다'),
          N('ます-stem + たいです', 'want to: たべたいです', '~하고 싶다'),
          N('dictionary form + つもりです', 'plan to: いく つもりです', '~할 생각이다'),
        ],
      },
    ],
  },
  {
    title: g('N5 reading & mock-test strategy', 'N5 독해와 모의고사 전략'),
    chapterTitle: 'Month 5 · どっかい',
    words: [
      W('こうえん', 'kōen', 'park', '공원'), W('ぎんこう', 'ginkō', 'bank', '은행'),
      W('がっこう', 'gakkō', 'school', '학교'), W('びょういん', 'byōin', 'hospital', '병원'),
      W('さんぽ', 'sanpo', 'a walk', '산책'), W('カフェ', 'kafe', 'café', '카페'),
    ],
    listen: [
      P('わたしの うちは えきから ちかいです。', 'Watashi no uchi wa eki kara chikai desu.', 'My house is close to the station.', '우리 집은 역에서 가까워요.'),
      P('あるいて 5ふん です。', 'Aruite go-fun desu.', "It's a 5-minute walk.", '걸어서 5분이에요.'),
      P('うちの まえに おおきい こうえんが あります。', 'Uchi no mae ni ōkii kōen ga arimasu.', 'There is a big park in front of my house.', '집 앞에 큰 공원이 있어요.'),
      P('わたしは まいあさ こうえんで さんぽします。', 'Watashi wa maiasa kōen de sanpo shimasu.', 'I take a walk in the park every morning.', '저는 매일 아침 공원에서 산책해요.'),
    ],
    builds: [
      build('I take a walk in the park every morning.', '매일 아침 공원에서 산책해요.', ['まいあさ', 'こうえんで', 'さんぽ', 'します', '。'], ['こうえんを', 'まいばん']),
      build('On Saturdays I go to a café with a friend.', '토요일에는 친구와 카페에 가요.', ['どようびには', 'ともだちと', 'カフェへ', 'いきます', '。'], ['ともだちを', 'きます']),
    ],
    fillQ: g('Complete the passage:', '지문을 완성하세요:'),
    fill: fill(['うちは えきから', null, 'です。あるいて 5', null, 'です。'], ['ちかい', 'ふん'], ['とおい', 'じかん']),
    bubble: P('もんだいを よんで ください。', 'Mondai o yonde kudasai.', 'Please read the passage.', '지문을 읽으세요.'),
    dialogue: [
      A('えきから うちまで どのくらいですか。', 'Eki kara uchi made dono kurai desu ka?', 'How far is it from the station to your house?', '역에서 집까지 얼마나 돼요?'),
      B('あるいて 5ふんです。', 'Aruite go-fun desu.', "It's a 5-minute walk.", '걸어서 5분이에요.'),
      A('うちの まえに なにが ありますか。', 'Uchi no mae ni nani ga arimasu ka?', 'What is in front of your house?', '집 앞에 뭐가 있어요?'),
      B('おおきい こうえんが あります。', 'Ōkii kōen ga arimasu.', 'There is a big park.', '큰 공원이 있어요.'),
    ],
    q: g('What is in front of the house?', '집 앞에 무엇이 있나요?'),
    speaks: [
      speak(['あるいて', '5ふんです。'], 'Aruite go-fun desu.', "It's a 5-minute walk.", '걸어서 5분이에요.'),
      speak(['まいあさ', 'さんぽします。'], 'Maiasa sanpo shimasu.', 'I take a walk every morning.', '매일 아침 산책해요.'),
    ],
    notes: [
      {
        h: g('JLPT N5 sections', 'JLPT N5 구성'),
        items: [
          N('Vocabulary (文字・語彙) · 20 min', 'Kanji readings, writing, word meaning', '문자·어휘 20분'),
          N('Grammar & Reading (文法・読解) · 40 min', 'Particles, forms, short passages', '문법·독해 40분'),
          N('Listening (聴解) · 30 min', 'Tasks, key points, quick replies', '청해 30분'),
        ],
      },
      {
        h: g('Reading strategy', '독해 전략'),
        items: [
          N('Read the question first', 'Look for its keyword (まいあさ · どようび · まえに)', '질문 먼저, 키워드 찾기'),
          N('Answers are often paraphrased', 'あるいて 5ふん = a 5-minute walk', '정답은 바꿔 말한 경우가 많음'),
          N('Practice passage answers', 'Where? → こうえん · When? → まいあさ · With whom? → ともだち', '연습 지문 정답'),
        ],
      },
    ],
  },
  /* ---------- Month 6 ---------- */
  {
    title: g('N4 bridge: たら, ば & と思います', 'N4 연결: たら, ば, と思います'),
    chapterTitle: 'Month 6 · N4への 文法',
    words: [
      W('ふったら', 'futtara', 'if it rains', '비가 오면', pos.verb), W('ふって', 'futte', 'て-form of ふる (rain)', 'ふる의 て형', pos.verb),
      W('ふった', 'futta', 'rained (plain past)', '비가 왔다', pos.verb), W('ふります', 'furimasu', 'rains (polite)', '비가 와요', pos.verb),
      W('〜と思います', 'to omoimasu', 'I think …', '~라고 생각해요', pos.phrase), W('あれば', 'areba', 'if there is / if I have', '있으면', pos.verb),
    ],
    listen: [
      P('あした あめが ふったら、いえに います。', 'Ashita ame ga futtara, ie ni imasu.', "If it rains tomorrow, I'll stay home.", '내일 비가 오면 집에 있을 거예요.'),
      P('じかんが あれば、いきます。', 'Jikan ga areba, ikimasu.', "If I have time, I'll go.", '시간이 있으면 갈게요.'),
      P('かれは くると 思います。', 'Kare wa kuru to omoimasu.', 'I think he will come.', '그는 올 거라고 생각해요.'),
      P('日本語は おもしろいと 思います。', 'Nihongo wa omoshiroi to omoimasu.', 'I think Japanese is interesting.', '일본어는 재미있다고 생각해요.'),
    ],
    builds: [
      build("If I have time, I'll go.", '시간이 있으면 갈게요.', ['じかんが', 'あれば、', 'いきます', '。'], ['あり', 'あった']),
      build('I think he will come.', '그는 올 거라고 생각해요.', ['かれは', 'くる', 'と', '思います', '。'], ['きて', 'が']),
    ],
    fillQ: g('Fill in the blanks:', '빈칸을 채우세요:'),
    fill: fill(['あめが', null, '、いえに います。かれは くる', null, '思います。'], ['ふったら', 'と'], ['ふって', 'が']),
    bubble: P('あした ピクニックに いきますか。', 'Ashita pikunikku ni ikimasu ka?', 'Are you going on the picnic tomorrow?', '내일 소풍 가요?'),
    dialogue: [
      A('あした ピクニックに いきますか。', 'Ashita pikunikku ni ikimasu ka?', 'Are you going on the picnic tomorrow?', '내일 소풍 가요?'),
      B('あめが ふったら、いきません。', 'Ame ga futtara, ikimasen.', "If it rains, I won't go.", '비가 오면 안 가요.'),
      A('じかんが あれば、えいがを みませんか。', 'Jikan ga areba, eiga o mimasen ka?', 'If you have time, shall we see a movie?', '시간이 있으면 영화 볼래요?'),
      B('いいですね。たのしいと 思います。', 'Ii desu ne. Tanoshii to omoimasu.', "Sounds good. I think it'll be fun.", '좋아요. 재미있을 것 같아요.'),
    ],
    q: g('“あめが ___、いきません” — which form fits?', '“あめが ___、いきません” — 맞는 형태는?'),
    speaks: [
      speak(['あめが', 'ふったら、', 'いきません。'], 'Ame ga futtara, ikimasen.', "If it rains, I won't go.", '비가 오면 안 가요.'),
      speak(['おもしろいと', '思います。'], 'Omoshiroi to omoimasu.', 'I think it’s interesting.', '재미있다고 생각해요.'),
    ],
    notes: [
      {
        h: g('～たら (if / when)', '～たら (~하면)'),
        items: [
          N('た-form + ら', 'ふった → ふったら · たべた → たべたら · いった → いったら', 'た형 + ら'),
          N('い-adj / な-adj / noun', 'さむかったら · ひまだったら · あめだったら', '형용사·명사도 가능'),
        ],
      },
      {
        h: g('～ば (if)', '～ば (~하면)'),
        items: [
          N('Group I: u → e + ば', 'ある → あれば · いく → いけば', '1그룹: u → e + ば'),
          N('Group II: る → れば · する → すれば · くる → くれば', 'たべれば', '2·3그룹'),
          N('い-adj: い → ければ', 'たかい → たかければ', 'い형용사: ければ'),
        ],
      },
      {
        h: g('～と思います', '～と思います'),
        items: [N('Plain form + と思います', 'くると · おもしろいと · しずかだと · あめだと', '보통형 + と思います (な형용사·명사는 だ)')],
      },
    ],
  },
  {
    title: g('から/ので, てしまう, ながら & まだ', 'から/ので, てしまう, ながら, まだ'),
    chapterTitle: 'Month 6 · N4への 文法',
    words: [
      W('〜てしまいました', '-te shimaimashita', 'ended up … (regret) / finished', '~해 버렸어요', pos.phrase), W('〜ながら', '-nagara', 'while …ing', '~하면서', pos.phrase),
      W('〜ので', 'node', 'because (softer)', '~해서, ~이므로', pos.phrase), W('まだ', 'mada', 'not yet / still', '아직', pos.adv),
      W('もう', 'mō', 'already', '이미, 벌써', pos.adv), W('〜より', 'yori', 'than', '~보다', pos.particle),
    ],
    listen: [
      P('いそがしいから、いきません。', 'Isogashii kara, ikimasen.', "I'm busy, so I won't go.", '바빠서 안 가요.'),
      P('あめなので、いえに います。', 'Ame na node, ie ni imasu.', "It's raining, so I'm staying home.", '비가 와서 집에 있어요.'),
      P('おんがくを ききながら、べんきょうします。', 'Ongaku o kikinagara, benkyō shimasu.', 'I study while listening to music.', '음악을 들으면서 공부해요.'),
      P('にほんごより えいごの ほうが かんたんです。', 'Nihongo yori eigo no hō ga kantan desu.', 'English is easier than Japanese.', '일본어보다 영어가 더 쉬워요.'),
    ],
    builds: [
      build('I study while listening to music.', '음악을 들으면서 공부해요.', ['おんがくを', 'ききながら、', 'べんきょう', 'します', '。'], ['きいて', 'きく']),
      build("No, I haven't eaten yet.", '아니요, 아직 안 먹었어요.', ['いいえ、', 'まだ', 'たべていません', '。'], ['たべました', 'もう']),
    ],
    fillQ: g('Fill in the blanks:', '빈칸을 채우세요:'),
    fill: fill(['もう ごはんを たべましたか。— いいえ、', null, 'たべていません。おんがくを きき', null, '、べんきょうします。'], ['まだ', 'ながら'], ['もう', 'から']),
    bubble: P('どうしたんですか。', 'Dō shita n desu ka?', "What's wrong?", '무슨 일이에요?'),
    dialogue: [
      A('どうしたんですか。', 'Dō shita n desu ka?', "What's wrong?", '무슨 일이에요?'),
      B('しゅくだいを わすれて しまいました！', 'Shukudai o wasurete shimaimashita!', 'I forgot my homework!', '숙제를 깜빡해 버렸어요!'),
      A('もう せんせいに いいましたか。', 'Mō sensei ni iimashita ka?', 'Have you told the teacher already?', '벌써 선생님께 말했어요?'),
      B('いいえ、まだ いっていません。', 'Iie, mada itte imasen.', "No, I haven't told them yet.", '아니요, 아직 말 안 했어요.'),
    ],
    q: g('“しゅくだいを わすれて ___” — which ending does B use?', '“しゅくだいを わすれて ___” — B가 쓴 끝맺음은?'),
    speaks: [
      speak(['しゅくだいを', 'わすれて', 'しまいました！'], 'Shukudai o wasurete shimaimashita!', 'I forgot my homework!', '숙제를 깜빡해 버렸어요!'),
      speak(['おんがくを', 'ききながら', 'べんきょうします。'], 'Ongaku o kikinagara benkyō shimasu.', 'I study while listening to music.', '음악을 들으면서 공부해요.'),
    ],
    notes: [
      {
        h: g('Reasons: から & ので', '이유: から와 ので'),
        items: [
          N('plain form + から', 'いそがしいから · あめだから', '보통형 + から'),
          N('plain form + ので (な-adj / noun + なので)', 'いそがしいので · あめなので · しずかなので', '보통형 + ので (な형용사·명사는 なので)'),
          N('ので sounds softer and more polite', 'Good for excuses and requests', 'ので가 더 부드럽고 정중'),
        ],
      },
      {
        h: g('More N4 patterns', 'N4 문형 더 보기'),
        items: [
          N('て-form + しまう', 'わすれて しまいました (oops) · ぜんぶ たべて しまいました (all gone)', '~해 버리다 (후회·완료)'),
          N('ます-stem + ながら', 'ききながら · たべながら', '~하면서'),
          N('もう ～ました · まだ ～ていません', 'already · not yet', '벌써 ~했다 · 아직 ~ 안 했다'),
          N('A より B の ほうが ～', 'B is more … than A', 'A보다 B가 더 ~'),
        ],
      },
    ],
  },
];

const basics = BASICS.map((l, i): Unit => ({ ...l, id: `basics${i + 1}`, label: `Basics ${i + 1}` }));
// Letters come first (hiragana, then katakana), so a true beginner never meets a word they can't read.
const number = (prefix: string, ls: Lesson[]): Unit[] => [
  ...JA_KANA,
  ...basics,
  ...ls.map((l, i): Unit => {
    const m = Math.floor(i / 2) + 1, n = (i % 2) + 1;
    return { ...l, id: `${prefix}_m${m}_l${n}`, label: `Month ${m}-${n}` };
  }),
];

export const JA_GENERAL = number('ge', GENERAL);

/**
 * The JLPT course: letters and basics, then N5 to N1. The N5–N1 lessons come from content/ja (node scripts/build-ja.js);
 * the older six-month lessons are kept inside N5 (months 1–3) and N4 (months 4–6).
 */
const written = jlptPack.lessons as unknown as (Unit & { level: string })[];
const months = number('jlpt', JLPT).slice(JA_KANA.length + basics.length);
const JLPT_PARTS: { label: string; units: Unit[] }[] = [
  { label: '가나 · Kana', units: [...JA_KANA, ...basics] },
  ...['N5', 'N4', 'N3', 'N2', 'N1'].map((lv) => {
    const own = written.filter((x) => x.level === lv);
    return { label: `JLPT ${lv}`, units: lv === 'N5' ? [...own, ...months.slice(0, 6)] : lv === 'N4' ? [...months.slice(6), ...own] : own };
  }),
];
export const JA_JLPT: Unit[] = JLPT_PARTS.flatMap((x) => x.units);
/** First and last lesson (inclusive) of each level. */
export const JLPT_LEVELS = JLPT_PARTS.map((x, i) => {
  const from = JLPT_PARTS.slice(0, i).reduce((n, y) => n + y.units.length, 0);
  return { label: x.label, from, to: from + x.units.length - 1 };
});
/** JLPT lesson to start at for a placement band: 0 = letters, 1 = N5 … 5 = N1. */
export const jlptStartIndex = (band: number) => JLPT_LEVELS[Math.min(band, JLPT_LEVELS.length - 1)].from;
