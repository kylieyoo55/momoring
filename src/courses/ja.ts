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
 * The JLPT course: N5 to N1 (150 chapters / 900 lessons from content/ja via scripts/build-ja.js).
 * Interactive Kana (Hiragana & Katakana, 7 groups / 43 nodes) sits right above N5 as Level 0 for both General & JLPT.
 */
const written = jlptPack.lessons as unknown as (Unit & { level: string })[];
const JLPT_PARTS: { label: string; units: Unit[] }[] = ['N5', 'N4', 'N3', 'N2', 'N1'].map((lv) => ({
  label: `JLPT ${lv}`,
  units: written.filter((x) => x.level === lv),
}));
export const JA_JLPT: Unit[] = JLPT_PARTS.flatMap((x) => x.units);
/** First and last lesson (inclusive) of each level. */
export const JLPT_LEVELS = JLPT_PARTS.map((x, i) => {
  const from = JLPT_PARTS.slice(0, i).reduce((n, y) => n + y.units.length, 0);
  return { label: x.label, from, to: from + x.units.length - 1 };
});
/** JLPT lesson to start at for a placement band: 0/1 = N5, 2 = N4, 3 = N3, 4 = N2, 5 = N1. */
export const jlptStartIndex = (band: number) => JLPT_LEVELS[Math.max(0, Math.min(band - 1, JLPT_LEVELS.length - 1))].from;
