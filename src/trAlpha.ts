// Interactive Turkish Alphabet, Pronunciation & Vowel/Consonant Harmony Foundation (Pre-A1 Starter).
// Reuses Alpha types from idAlpha.ts for full UI/quiz parity while giving learners rock-solid Turkish basics:
// 29 phonetic letters, special vowels (I/ı, İ/i, Ö/ö, Ü/ü), special consonants (C, Ç, Ş, J), silent Ğ,
// 2-way & 4-way vowel harmony, consonant softening (ketçap) & voiceless assimilation (Fıstıkçı Şahap),
// buffer consonants (y, s, n) + agglutination, survival greetings, and a Pre-A1 mastery test.
import type { G } from './content';
import type { AlphaCard, AlphaNode, AlphaPick, AlphaProgress, AlphaQ, AlphaWord } from './idAlpha';
import { shuffle as shuf, shuffleOptions } from './lib/shuffle';

const g = (ko: string, en: string): G => ({ ko, en });
const card = (
  letter: string,
  soundKo: string,
  soundEn: string,
  speak: string,
  tipKo: string,
  tipEn: string,
  exT: string,
  exR: string,
  exKo: string,
  exEn: string,
): AlphaCard => ({
  letter,
  soundKo,
  soundEn,
  speak,
  tip: g(tipKo, tipEn),
  ex: { t: exT, r: exR, m: g(exKo, exEn) },
});
const w = (t: string, r: string, ko: string, en: string): AlphaWord => ({ t, r, m: g(ko, en) });
const pick = (qKo: string, qEn: string, opts: [string, string][]): AlphaPick => ({
  q: g(qKo, qEn),
  opts: opts.map(([ko, en]) => g(ko, en)),
});

export const emptyTrAlpha: AlphaProgress = { done: [] };
export const TR_ALPHA_TEST_1 = 'tra_t1';
export const TR_ALPHA_TEST = 'tra_test';

export const TR_ALPHA_NODES: AlphaNode[] = [
  {
    id: 'tra_1',
    kind: 'lesson',
    title: g('터키어 알파벳 기본 A–Z (29자)', 'Turkish Alphabet Basics (29 Letters)'),
    rules: [
      {
        title: g('쓰는 대로 100% 그대로 읽는 언어!', 'Turkish is 100% phonetic!'),
        text: g(
          '터키어는 총 29글자(모음 8개, 자음 21개)이고 Q, W, X가 없어요. 한 글자가 항상 한 가지 소리만 내기 때문에 규칙만 익히면 어떤 단어도 바로 읽을 수 있어요!',
          'Turkish has 29 letters (8 vowels, 21 consonants) with no Q, W, or X. Each letter makes one consistent sound!',
        ),
        ex: [w('masa', '마사', '탁자', 'table'), w('elma', '엘마', '사과', 'apple'), w('okul', '오쿨', '학교', 'school')],
      },
    ],
    cards: [
      card('A / a', '아 (a)', 'ah (father)', 'araba', '항상 맑고 열린 "아" 소리예요.', 'Always a crisp open "ah".', 'araba', '아라바', '자동차', 'car'),
      card('E / e', '에 (e)', 'eh (bed)', 'elma', '한국어 "에"처럼 또렷하게 읽어요.', 'Always a clear "eh" as in bed.', 'elma', '엘마', '사과', 'apple'),
      card('O / o', '오 (o)', 'oh (more)', 'okul', '항상 둥근 "오" 소리예요.', 'Clean rounded "oh".', 'okul', '오쿨', '학교', 'school'),
      card('U / u', '우 (u)', 'oo (moon)', 'su', '입술을 앞으로 내밀고 "우"라고 해요.', 'Pure "oo" as in moon.', 'su', '수', '물', 'water'),
      card('R / r', '르 (lightly tapped r)', 'tapped r', 'merhaba', '혀끝을 가볍게 한 번 털어 주거나 단어 끝에선 숨결처럼 약하게 발음해요.', 'Lightly tapped r; softer at the end of a word.', 'merhaba', '메르하바', '안녕하세요', 'hello'),
    ],
    words: [w('araba', '아라바', '자동차', 'car'), w('elma', '엘마', '사과', 'apple'), w('okul', '오쿨', '학교', 'school'), w('su', '수', '물', 'water'), w('masa', '마사', '탁자', 'table')],
    picks: [],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'tra_2',
    kind: 'lesson',
    title: g('특수 모음 4총사 · İ I Ö Ü', 'Special Vowels · İ I Ö Ü'),
    rules: [
      {
        title: g('점이 있냐 없냐로 완전히 다른 글자!', 'The dot completely changes the letter!'),
        text: g(
          '터키어에서는 점 없는 대문자 I의 소문자가 ı(ㅡ 소리), 점 있는 대문자 İ의 소문자가 i(ㅣ 소리)예요. 절대 섞어 쓰면 안 돼요!',
          'Dotless I pairs with ı ("uh"); dotted İ pairs with i ("ee"). They are two completely separate letters!',
        ),
        ex: [w('kız', '크즈', '소녀', 'girl'), w('iyi', '이이', '좋은', 'good'), w('İstanbul', '이스탄불', '이스탄불', 'Istanbul')],
      },
    ],
    cards: [
      card('I / ı', 'ㅡ (점 없음)', 'uh (unrounded)', 'kız', '입술을 옆으로 당기며 힘 빼고 "으"라고 해요.', 'Unrounded back vowel, like Korean ㅡ.', 'kız', '크즈', '소녀', 'girl'),
      card('İ / i', 'ㅣ (점 있음)', 'ee (see)', 'iyi', '대문자 İ에도 반드시 점이 찍혀 있어요!', 'Always keeps its dot, even in UPPERCASE İ.', 'iyi', '이이', '좋은, 괜찮은', 'good'),
      card('Ö / ö', '외 (ö)', 'eu (rounded e)', 'göz', '입술을 동그랗게 오므리고 "에"라고 발음해요.', 'Round your lips and say "eh".', 'göz', '괴즈', '눈', 'eye'),
      card('Ü / ü', '위 (ü)', 'u (rounded i)', 'süt', '입술을 동그랗게 오므리고 "이"라고 발음해요.', 'Round your lips and say "ee".', 'süt', '쉬트', '우유', 'milk'),
    ],
    words: [w('kız', '크즈', '소녀', 'girl'), w('iyi', '이이', '좋은', 'good'), w('göz', '괴즈', '눈', 'eye'), w('süt', '쉬트', '우유', 'milk'), w('kış', '크쉬', '겨울', 'winter')],
    picks: [
      pick('점 없는 대문자 I의 올바른 소문자 짝은?', 'What is the lowercase pair of dotless capital I?', [['ı (ㅡ 소리)', 'ı ("uh" sound)'], ['i (ㅣ 소리)', 'i ("ee" sound)'], ['ö (외 소리)', 'ö'], ['ü (위 소리)', 'ü']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'tra_3',
    kind: 'lesson',
    title: g('특수 자음 4총사 · C Ç Ş J', 'Special Consonants · C Ç Ş J'),
    rules: [
      {
        title: g('가장 많이 헷갈리는 C는 무조건 "ㅈ"!', 'Most crucial rule: C always sounds like "j"!'),
        text: g(
          '영어처럼 "ㅋ"이나 "ㅅ"으로 읽지 않아요. C는 "ㅈ"(cam=잠), Ç는 "ㅊ"(çay=차이), Ş는 "쉬"(şeker=쉐케르), J는 부드러운 "즈/쥬"(japon=자폰)예요.',
          'C is always "j" (cam = jam), Ç is "ch" (çay = chai), Ş is "sh" (şeker = sheh-ker), and J is soft "zh" (as in pleasure).',
        ),
        ex: [w('cam', '잠', '유리', 'glass'), w('çay', '차이', '차', 'tea'), w('şeker', '쉐케르', '설탕', 'sugar')],
      },
    ],
    cards: [
      card('C / c', 'ㅈ (j)', 'j (jam)', 'cam', '절대 ㅋ·ㅅ이 아니에요! 언제나 영어 j 소리!', 'Always like j in jam, never k or s.', 'cam', '잠', '유리', 'glass'),
      card('Ç / ç', 'ㅊ (ch)', 'ch (chair)', 'çay', '꼬리(세디야)가 붙으면 거센 "ㅊ" 소리예요.', 'With the tail underneath, it sounds like ch.', 'çay', '차이', '차', 'tea'),
      card('Ş / ş', '쉬 (sh)', 'sh (shoe)', 'şeker', '꼬리 달린 S는 항상 "쉬" 소리예요.', 'With the tail underneath, it sounds like sh.', 'şeker', '쉐케르', '설탕', 'sugar'),
      card('J / j', '즈 (zh)', 'zh (measure)', 'Japon', '프랑스어처럼 부드럽게 떨리는 "즈/쥬" 소리예요.', 'Soft voiced "zh" as in measure.', 'Japon', '자폰', '일본의', 'Japanese'),
    ],
    words: [w('cam', '잠', '유리', 'glass'), w('çay', '차이', '차', 'tea'), w('şeker', '쉐케르', '설탕', 'sugar'), w('akşam', '악샴', '저녁', 'evening'), w('cuma', '주마', '금요일', 'Friday')],
    picks: [
      pick('"çay(차)"와 "cam(유리)"의 첫 소리는 각각 무엇일까요?', 'What are the first sounds of "çay" and "cam"?', [['ㅊ / ㅈ', 'ch / j'], ['ㅅ / ㅋ', 's / k'], ['ㅋ / ㅊ', 'k / ch'], ['쉬 / ㅈ', 'sh / j']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'tra_4',
    kind: 'lesson',
    title: g('묵음 Ğ (유무샥 게) · 장음 규칙', 'Silent Ğ (Soft G) · Lengthening'),
    rules: [
      {
        title: g('Ğ는 소리를 내지 않고 앞 모음을 길게 늘여줘요', 'Ğ is silent and lengthens the vowel before it'),
        text: g(
          '유무샥 게(Yumuşak G)는 단어 맨 앞에 절대 오지 않아요. 앞의 모음을 부드럽게 1.5배 길게 끌어 주면 원어민 발음이 완성돼요!',
          'Ğ never starts a word. It simply stretches the preceding vowel smoothly — instant native flow!',
        ),
        ex: [w('dağ', '다—', '산', 'mountain'), w('yağmur', '야—무르', '비', 'rain'), w('öğretmen', '외—레트멘', '선생님', 'teacher')],
      },
    ],
    cards: [
      card('dağ', '다— (산)', 'daa (mountain)', 'dağ', 'g 소리를 죽이고 "아"를 부드럽게 길게 끌어요.', 'Drop the g and lengthen "a".', 'dağ', '다—', '산', 'mountain'),
      card('yağmur', '야—무르 (비)', 'yaa-moor (rain)', 'yağmur', '야(길게) + 무르로 자연스럽게 연결해요.', 'Smooth long "yaa" followed by "mur".', 'yağmur', '야—무르', '비', 'rain'),
      card('sağ ol', '사— 올 (고마워)', 'saa ol (thanks)', 'sağ ol', '일상에서 가장 자주 쓰는 감사 인사예요.', 'One of the most common ways to say thanks!', 'sağ ol', '사— 올', '고마워', 'thanks'),
      card('öğretmen', '외—레트멘 (선생님)', 'eu-ret-men', 'öğretmen', 'ö를 길게 늘려 "외—레트멘"이라고 읽어요.', 'Stretch "ö" softly into "retmen".', 'öğretmen', '외—레트멘', '선생님', 'teacher'),
    ],
    words: [w('dağ', '다—', '산', 'mountain'), w('yağmur', '야—무르', '비', 'rain'), w('sağ ol', '사— 올', '고마워', 'thanks'), w('öğretmen', '외—레트멘', '선생님', 'teacher'), w('oğul', '오—울', '아들', 'son')],
    picks: [
      pick('"öğretmen(선생님)"에서 ğ의 역할은 무엇일까요?', 'What does "ğ" do in "öğretmen"?', [['앞 모음 ö를 길게 늘여 준다', 'Lengthens the vowel ö before it'], ['강한 ㄱ 소리를 낸다', 'Makes a hard g sound'], ['뒤 자음을 두 번 읽는다', 'Doubles the next consonant'], ['강세를 뒤로 옮긴다', 'Moves stress to the end']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'tra_5a',
    kind: 'lesson',
    title: g('음절 나누기와 단어 강세·읽기 연습', 'Syllables, Stress & Reading Practice'),
    rules: [
      {
        title: g('보통 단어의 맨 끝 음절에 강세가 와요!', 'Stress usually falls on the last syllable!'),
        text: g(
          '터키어는 자음 하나가 모음 사이에 있으면 뒤 음절로 붙여 읽어요(mer-ha-ba). 대부분 맨 끝 음절을 살짝 길고 강하게 읽지만, 도시 이름(İs-TAN-bul)이나 일부 외래어는 예외예요!',
          'A single consonant between vowels starts the next syllable (mer-ha-ba). Stress normally lands on the last syllable, except for many place names like İs-TAN-bul!',
        ),
        ex: [w('merhaba', '메르-하-바', '안녕하세요', 'hello'), w('teşekkür', '테-쉐-퀴르', '감사', 'thanks'), w('İstanbul', '이스-탄-불', '이스탄불', 'Istanbul')],
      },
    ],
    cards: [
      card('mer-ha-ba', '메르-하-바 (3음절)', 'mer-ha-ba', 'merhaba', 'h를 살짝 살려 또박또박 3박자로 읽어요.', 'Clear 3-beat rhythm with a soft "h".', 'merhaba', '메르하바', '안녕하세요', 'hello'),
      card('te-şek-kür', '테-쉐-퀴르 (3음절)', 'te-shek-kür', 'teşekkür', 'ş(쉬)와 ü(위)를 합쳐 연습하는 대표 단어예요.', 'Great practice word for both ş and ü!', 'teşekkür', '테쉐퀴르', '감사', 'thanks'),
      card('İs-tan-bul', '이스-탄-불 (지명 예외)', 'is-TAN-bul', 'İstanbul', '대문자 İ에 점이 꼭 찍혀 있고 강세는 둘째 음절(-tan-)!', 'Capital İ keeps its dot; stress is on -TAN-!', 'İstanbul', '이스탄불', '이스탄불', 'Istanbul'),
      card('ar-ka-daş', '아르-카-다쉬 (친구)', 'ar-ka-dash', 'arkadaş', '끝의 ş를 "쉬"로 부드럽게 마무리해요.', 'Finish with a crisp soft "sh" on ş.', 'arkadaş', '아르카다쉬', '친구', 'friend'),
    ],
    words: [w('merhaba', '메르하바', '안녕하세요', 'hello'), w('teşekkür', '테쉐퀴르', '감사', 'thanks'), w('İstanbul', '이스탄불', '이스탄불', 'Istanbul'), w('arkadaş', '아르카다쉬', '친구', 'friend'), w('günaydın', '귄아이든', '좋은 아침', 'good morning')],
    picks: [
      pick('"İs-tan-bul(이스탄불)"처럼 터키어 지명에서는 강세가 주로 어디 올까요?', 'Where does stress often fall in Turkish place names like "İstanbul"?', [['맨 끝이 아닌 앞·중간 음절 (-TAN-)', 'An earlier syllable (-TAN-)'], ['항상 맨 끝 음절 (-bul)', 'Always the last syllable'], ['강세가 전혀 없음', 'No stress at all'], ['모든 음절을 똑같이 길게', 'All stretched equally']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: TR_ALPHA_TEST_1,
    kind: 'test',
    title: g('1단원 알파벳·발음 정리 시험', 'Part 1 Alphabet & Sounds Test'),
    rules: [],
    cards: [],
    words: [w('merhaba', '메르하바', '안녕하세요', 'hello'), w('çay', '차이', '차', 'tea'), w('öğretmen', '외—레트멘', '선생님', 'teacher'), w('İstanbul', '이스탄불', '이스탄불', 'Istanbul')],
    picks: [
      pick('터키어 알파벳(29자)에 포함되지 않는 글자 묶음은?', 'Which group of letters is NOT in the Turkish alphabet?', [['Q, W, X', 'Q, W, X'], ['Ç, Ş, Ğ', 'Ç, Ş, Ğ'], ['İ, I, Ö', 'İ, I, Ö'], ['A, E, U', 'A, E, U']]),
      pick('점 없는 대문자 I의 올바른 소문자 짝은?', 'What is the lowercase pair of dotless capital I?', [['ı (ㅡ 소리)', 'ı ("uh" sound)'], ['i (ㅣ 소리)', 'i ("ee" sound)'], ['ö (외 소리)', 'ö'], ['ü (위 소리)', 'ü']]),
      pick('터키어 "C(cam)"와 "Ç(çay)"의 소리는 각각 무엇일까요?', 'What sounds do C and Ç make in Turkish?', [['ㅈ (j) / ㅊ (ch)', 'j / ch'], ['ㅋ (k) / ㅅ (s)', 'k / s'], ['ㅅ (s) / ㅊ (ch)', 's / ch'], ['쉬 (sh) / ㅈ (j)', 'sh / j']]),
      pick('"yağmur(비)"에서 ğ는 어떻게 읽을까요?', 'How is "ğ" treated in "yağmur" (rain)?', [['묵음 (앞 모음 a를 길게)', 'Silent (lengthens "a")'], ['강한 ㄱ 소리', 'Hard g sound'], ['거센 ㅎ 소리', 'Strong h sound'], ['ㄷ 소리', 'd sound']]),
      pick('"şeker(설탕)"의 첫 글자 Ş의 소리는?', 'What sound does Ş make in "şeker"?', [['쉬 (sh)', 'sh'], ['ㅅ (s)', 's'], ['ㅈ (j)', 'j'], ['ㅊ (ch)', 'ch']]),
      pick('"merhaba"는 몇 음절로 나누어 읽을까요?', 'How is "merhaba" divided into syllables?', [['mer-ha-ba (3음절)', 'mer-ha-ba (3)'], ['merh-ab-a', 'merh-ab-a'], ['me-rha-ba', 'me-rha-ba'], ['mer-hab-a (2음절)', 'mer-hab-a (2)']]),
    ],
    size: 8,
    maxWrong: 2,
  },
  {
    id: 'tra_5',
    kind: 'lesson',
    title: g('2중 모음 조화 · -lar / -ler 공식', '2-Way Vowel Harmony · -lar / -ler'),
    rules: [
      {
        title: g('터키어 문법의 심장! 앞모음 vs 뒷모음', 'The heart of Turkish: Front vs Back vowels'),
        text: g(
          '단어의 마지막 모음을 보세요!\n• 뒷모음(점 없음): a, ı, o, u → -lar / -da / -dan / -a\n• 앞모음(점 있음): e, i, ö, ü → -ler / -de / -den / -e\n한국어 "은/는, 이/가"처럼 소리 흐름을 맞추는 원리예요!',
          'Look at the LAST vowel of the word:\n• Back (no dots): a, ı, o, u → -lar / -da / -dan / -a\n• Front (dotted/ö/ü): e, i, ö, ü → -ler / -de / -den / -e',
        ),
        ex: [w('arabalar', '아라발라르', '자동차들 (a→lar)', 'cars'), w('evler', '에블레르', '집들 (e→ler)', 'houses'), w('okullar', '오쿨라르', '학교들 (u→lar)', 'schools')],
      },
    ],
    cards: [
      card('a, ı, o, u → -lar', '뒷모음엔 -lar', 'Back vowels → -lar', 'masalar', '점이 없는 둥근·낮은 모음 뒤에는 항상 a 계열 어미가 붙어요!', 'Back vowels (no dots) always take "a"-type suffixes.', 'masalar', '마살라르', '탁자들', 'tables'),
      card('e, i, ö, ü → -ler', '앞모음엔 -ler', 'Front vowels → -ler', 'kediler', 'e와 점이 있는 모음(i, ö, ü) 뒤에는 항상 e 계열 어미가 붙어요!', 'Front vowels always take "e"-type suffixes.', 'kediler', '케딜레르', '고양이들', 'cats'),
      card('ev + de = evde', '집에서 (e→de)', 'at home (e→de)', 'evde', '마지막 모음이 e라서 -da가 아니라 -de가 붙어요.', 'Last vowel is e, so locative is -de.', 'evde', '에브데', '집에서', 'at home'),
      card('okul + da = okulda', '학교에서 (u→da)', 'at school (u→da)', 'okulda', '마지막 모음이 u라서 -da가 붙어요.', 'Last vowel is u, so locative is -da.', 'okulda', '오쿨다', '학교에서', 'at school'),
    ],
    words: [w('masalar', '마살라르', '탁자들', 'tables'), w('kediler', '케딜레르', '고양이들', 'cats'), w('evde', '에브데', '집에서', 'at home'), w('okulda', '오쿨다', '학교에서', 'at school')],
    picks: [
      pick('"göz(눈)"의 복수형(눈들)은 어떻게 만들까요?', 'How do you form the plural of "göz" (eye)?', [['gözler (ö → 앞모음 e)', 'gözler (ö is a front vowel)'], ['gözlar', 'gözlar'], ['gözlir', 'gözlir'], ['gözlur', 'gözlur']]),
      pick('"araba(차)"에 "~에서(-da/-de)"를 붙이면?', 'Add locative "-da/-de" to "araba" (car):', [['arabada (a → 뒷모음 a)', 'arabada (a is a back vowel)'], ['arabade', 'arabade'], ['arabadı', 'arabadı'], ['arabadi', 'arabadi']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'tra_6',
    kind: 'lesson',
    title: g('4중 모음 조화 · ı / i / u / ü 공식', '4-Way Vowel Harmony · ı / i / u / ü'),
    rules: [
      {
        title: g('의문 조사(mı/mi/mu/mü)와 소유 어미가 1초 만에 풀려요!', 'Instantly master question particles & possessives!'),
        text: g(
          '마지막 모음에 맞춰 4가지 중 하나를 고르세요:\n• a, ı → ı\n• e, i → i\n• o, u → u\n• ö, ü → ü',
          'Match the last vowel into 4 pairs:\n• a, ı → ı\n• e, i → i\n• o, u → u\n• ö, ü → ü',
        ),
        ex: [w('iyi mi?', '이이 미?', '좋아요? (i→mi)', 'is it good?'), w('sıcak mı?', '스작 므?', '더워요? (a→mı)', 'is it hot?'), w('soğuk mu?', '소욱 무?', '추워요? (u→mu)', 'is it cold?')],
      },
    ],
    cards: [
      card('a, ı → ı', 'mı / -ım', 'a, ı take ı', 'sıcak mı', 'sıcak의 마지막 모음이 a라서 의문사는 mı예요!', 'Last vowel a pairs with ı → sıcak mı?', 'sıcak mı?', '스작 므?', '더워요?', 'is it hot?'),
      card('e, i → i', 'mi / -im', 'e, i take i', 'evim', 'ev(집)의 마지막 모음이 e라서 "내 집"은 evim이에요!', 'e pairs with i → evim (my house).', 'evim', '에빔', '내 집', 'my house'),
      card('o, u → u', 'mu / -um', 'o, u take u', 'soğuk mu', 'soğuk의 마지막 모음이 u라서 의문사는 mu예요!', 'u pairs with u → soğuk mu?', 'soğuk mu?', '소욱 무?', '추워요?', 'is it cold?'),
      card('ö, ü → ü', 'mü / -üm', 'ö, ü take ü', 'güzel mi', 'göz(눈)의 마지막 모음이 ö라서 "내 눈"은 gözüm이에요!', 'ö pairs with ü → gözüm (my eye).', 'gözüm', '괴쥠', '내 눈', 'my eye'),
    ],
    words: [w('sıcak mı?', '스작 므?', '더워요?', 'is it hot?'), w('evim', '에빔', '내 집', 'my house'), w('soğuk mu?', '소욱 무?', '추워요?', 'is it cold?'), w('gözüm', '괴쥠', '내 눈', 'my eye')],
    picks: [
      pick('"Bu süt ___?" (이 우유예요?) 빈칸에 알맞은 의문사는?', 'Choose the right question particle for "süt" (milk):', [['mü (ü → ü)', 'mü (ü pairs with ü)'], ['mı', 'mı'], ['mi', 'mi'], ['mu', 'mu']]),
      pick('"okul(학교)"에 "나의"(-ım/-im/-um/-üm)를 붙이면?', 'Add "my" to "okul" (school):', [['okulum (u → u)', 'okulum (u pairs with u)'], ['okulım', 'okulım'], ['okulim', 'okulim'], ['okulüm', 'okulüm']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'tra_7',
    kind: 'lesson',
    title: g('자음 연음화 & 무성자음 조화', 'Consonant Softening & Assimilation'),
    rules: [
      {
        title: g('케첩(k-ç-t-p) 규칙과 Fıstıkçı Şahap!', 'The Ketçap rule & Fıstıkçı Şahap!'),
        text: g(
          '1) 연음화: p, ç, t, k로 끝나는 단어 뒤에 모음 어미가 오면 b, c, d, ğ로 부드러워져요! (kitap + ım → kitabım)\n2) 무성자음 조화: f, s, t, k, ç, ş, h, p(Fıstıkçı Şahap) 뒤에 오는 -da/-de는 -ta/-te로 바뀌어요! (sınıf + da → sınıfta)',
          '1) Softening: p/ç/t/k before a vowel suffix soften to b/c/d/ğ (kitap → kitabım).\n2) Assimilation: after f, s, t, k, ç, ş, h, p, "-da/-de" hardens to "-ta/-te" (sınıf → sınıfta).',
        ),
        ex: [w('kitabım', '키타븜', '내 책 (p→b)', 'my book'), w('sınıfta', '스느프타', '교실에서 (f+da→ta)', 'in class'), w('mutfakta', '무트팍타', '부엌에서 (k+da→ta)', 'in the kitchen')],
      },
    ],
    cards: [
      card('p → b', 'kitap → kitabım', 'kitap → kitabım', 'kitabım', 'p 뒤에 모음 -ım이 붙어 b로 부드러워져요.', 'Final p softens to b before a vowel.', 'kitabım', '키타븜', '내 책', 'my book'),
      card('k → ğ', 'sokak → sokağa', 'sokak → sokağa', 'sokağa', 'k 뒤에 모음이 오면 대부분 묵음 ğ로 변해요.', 'Final k softens to silent ğ before a vowel.', 'sokağa', '소카—아', '거리로', 'to the street'),
      card('ç → c', 'ağaç → ağacı', 'ağaç → ağacı', 'ağacı', 'ç 뒤에 모음이 오면 c(ㅈ)로 부드러워져요.', 'Final ç softens to c before a vowel.', 'ağacı', '아—아즈', '그 나무(를)', 'the tree'),
      card('f,s,t,k,ç,ş,h,p → -ta/-te', 'mutfak → mutfakta', 'mutfak → mutfakta', 'mutfakta', 'Fıstıkçı Şahap 자음 뒤에는 -da 대신 -ta가 와요!', 'Voiceless endings turn -da/-de into -ta/-te.', 'mutfakta', '무트팍타', '부엌에서', 'in the kitchen'),
    ],
    words: [w('kitabım', '키타븜', '내 책', 'my book'), w('sokağa', '소카—아', '거리로', 'to the street'), w('ağacı', '아—아즈', '나무(를)', 'the tree'), w('mutfakta', '무트팍타', '부엌에서', 'in the kitchen')],
    picks: [
      pick('"park(공원)"에 "~에서(-da/-de/-ta/-te)"를 붙이면?', 'Add locative to "park" (remember Fıstıkçı Şahap):', [['parkta (k 무성 → ta)', 'parkta (k is voiceless → ta)'], ['parkda', 'parkda'], ['parkte', 'parkte'], ['parkde', 'parkde']]),
      pick('"dolap(옷장)"에 "나의"(-ım)를 붙이면?', 'Add "my" (-ım) to "dolap" (closet):', [['dolabım (p → b)', 'dolabım (p softens to b)'], ['dolapım', 'dolapım'], ['doladım', 'doladım'], ['dolağım', 'dolağım']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'tra_8',
    kind: 'lesson',
    title: g('완충 자음 (y, s, n) & 한국어와 같은 어순', 'Buffer Letters & Agglutination'),
    rules: [
      {
        title: g('모음과 모음이 만나면 완충 자음 y, s, n을 끼워요!', 'Add buffer y, s, n between colliding vowels!'),
        text: g(
          '터키어는 한국어와 어순(주어 + 목적어 + 동사)이 똑같고 어미를 뒤에 레고처럼 붙여요!\n• 일반 어미 앞: y (araba + a → arabaya)\n• 3인칭 소유 뒤: s (araba + ı → arabası)\n• 소유 어미 뒤 격조사: n (arabası + da → arabasında)',
          'Turkish shares Korean SOV word order and stacks suffixes like Lego!\n• General buffer: y (arabaya)\n• 3rd person possessive: s (arabası)\n• Case after possessive: n (arabasında)',
        ),
        ex: [w('evlerimde', '에블레림데', '내 집들에서', 'in my houses'), w('arabaya', '아라바야', '차에 (완충 y)', 'to the car'), w('arabası', '아라바스', '그의 차 (완충 s)', 'his/her car')],
      },
    ],
    cards: [
      card('araba + y + a', '차로 (완충 y)', 'arabaya (buffer y)', 'arabaya', '모음 a와 a가 부딪히지 않게 y를 끼워 넣어요.', 'y separates the two vowels smoothly.', 'arabaya', '아라바야', '차에, 차로', 'to the car'),
      card('araba + s + ı', '그의 차 (완충 s)', 'arabası (buffer s)', 'arabası', '모음으로 끝나는 명사의 "그의/그녀의"에는 s가 붙어요.', '3rd person possessive adds buffer s after a vowel.', 'arabası', '아라바스', '그의/그녀의 차', 'his/her car'),
      card('ev + ler + im + de', '내 집들에서', 'evlerimde (SOV stacks)', 'evlerimde', 'ev(집)+ler(들)+im(내)+de(에서)! 한국어처럼 차례대로 붙어요.', 'ev (house) + ler (s) + im (my) + de (in)!', 'evlerimde', '에블레림데', '내 집들에서', 'in my houses'),
    ],
    words: [w('arabaya', '아라바야', '차에', 'to the car'), w('arabası', '아라바스', '그의 차', 'his/her car'), w('evlerimde', '에블레림데', '내 집들에서', 'in my houses'), w('masasında', '마사슨다', '그의 탁자 위에서', 'on his/her table')],
    picks: [
      pick('"ev(집) + -ler(들) + -im(내) + -de(에서)"의 올바른 뜻은?', 'What does "evlerimde" mean?', [['내 집들에서', 'in my houses'], ['너의 집에서', 'in your house'], ['그의 학교에', 'to his school'], ['집들이 없다', 'there are no houses']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'tra_9',
    kind: 'lesson',
    title: g('생존 인사 & 튀르키예 문화 표현', 'Survival Greetings & Culture'),
    rules: [
      {
        title: g('첫날 바로 써먹는 튀르키예 필수 인사!', 'Essential Turkish greetings for day one!'),
        text: g(
          '터키어는 떠나는 사람(Hoşça kal)과 남는 사람(Güle güle)의 작별 인사가 달라요! 또 음식을 먹고 나서는 "당신의 손에 건강을(Elinize sağlık)"이라고 인사하면 현지인들이 정말 좋아해요.',
          'Goodbyes differ by who leaves (Hoşça kal) vs stays (Güle güle)! And thanking the cook with "Elinize sağlık" (health to your hands) wins hearts immediately.',
        ),
        ex: [w('Merhaba!', '메르하바!', '안녕하세요!', 'Hello!'), w('Teşekkür ederim', '테쉐큐르 에데림', '감사합니다', 'Thank you'), w('Afiyet olsun', '아피예트 올순', '맛있게 드세요', 'Enjoy your meal')],
      },
    ],
    cards: [
      card('Merhaba', '메르하바', 'mer-ha-ba', 'Merhaba', '언제 어디서나 통하는 가장 기본적인 인사예요.', 'Universal friendly greeting any time of day.', 'Merhaba!', '메르하바!', '안녕하세요!', 'Hello!'),
      card('Teşekkür ederim', '테쉐큐르 에데림', 'te-shek-kür e-de-rim', 'Teşekkür ederim', 'ş, ü가 모두 들어 있는 정중한 감사 인사예요.', 'Polite "thank you" — practice ş and ü!', 'Teşekkür ederim!', '테쉐큐르 에데림!', '감사합니다!', 'Thank you!'),
      card('Hoşça kal', '호쉬차 칼', 'hosh-cha kal', 'Hoşça kal', '떠나는 사람이 남는 사람에게 "잘 있어!"라고 할 때 써요.', 'Said by the person leaving.', 'Hoşça kal!', '호쉬차 칼!', '잘 있어!', 'Bye (leaving)'),
      card('Güle güle', '귈레 귈레', 'gü-le gü-le', 'Güle güle', '남는 사람이 떠나는 사람에게 "웃으며 잘 가!"라고 해요.', 'Said by the person staying behind.', 'Güle güle!', '귈레 귈레!', '잘 가!', 'Bye (staying)'),
    ],
    words: [w('Merhaba', '메르하바', '안녕하세요', 'hello'), w('Teşekkür ederim', '테쉐큐르 에데림', '감사합니다', 'thank you'), w('Hoşça kal', '호쉬차 칼', '잘 있어', 'bye (leaving)'), w('Güle güle', '귈레 귈레', '잘 가', 'bye (staying)'), w('Afiyet olsun', '아피예트 올순', '맛있게 드세요', 'enjoy your meal')],
    picks: [
      pick('식당에서 계산하고 나올 때, 떠나는 내가 하는 인사는?', 'When YOU leave a café or shop, what do you say?', [['Hoşça kalın (안녕히 계세요)', 'Hoşça kalın'], ['Güle güle', 'Güle güle'], ['Afiyet olsun', 'Afiyet olsun'], ['Elinize sağlık', 'Elinize sağlık']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: TR_ALPHA_TEST,
    kind: 'test',
    title: g('터키어 기초·모음조화 마스터 시험', 'Turkish Basics & Harmony Test'),
    rules: [],
    cards: [],
    words: [w('Merhaba', '메르하바', '안녕하세요', 'hello'), w('Teşekkür ederim', '테쉐큐르 에데림', '감사합니다', 'thank you'), w('evlerimde', '에블레림데', '내 집들에서', 'in my houses'), w('kitabım', '키타븜', '내 책', 'my book')],
    picks: [
      pick('터키어에서 C(cam)는 어떤 소리일까요?', 'What sound does C make in "cam"?', [['ㅈ (j)', 'j (jam)'], ['ㅋ (k)', 'k'], ['ㅅ (s)', 's'], ['ㅊ (ch)', 'ch']]),
      pick('"öğretmen"에서 ğ의 발음 규칙은?', 'How is "ğ" pronounced in "öğretmen"?', [['묵음 (앞 모음을 길게)', 'Silent (lengthens vowel)'], ['강한 ㄱ 소리', 'Hard g'], ['ㅎ 소리', 'Strong h'], ['ㄹ 소리', 'Rolled r']]),
      pick('"kedi(고양이)"의 복수형(고양이들)은?', 'What is the plural of "kedi"?', [['kediler (e/i → ler)', 'kediler'], ['kedilar', 'kedilar'], ['kedilır', 'kedilır'], ['kedilür', 'kedilür']]),
      pick('"soğuk ___?" (추워요?) 알맞은 의문사는?', 'Choose the question particle for "soğuk":', [['mu (u → u)', 'mu'], ['mı', 'mı'], ['mi', 'mi'], ['mü', 'mü']]),
      pick('"kitap + ım" (내 책)의 올바른 형태는?', 'Combine "kitap + ım" (my book):', [['kitabım (p → b)', 'kitabım'], ['kitapım', 'kitapım'], ['kitabim', 'kitabim'], ['kitağım', 'kitağım']]),
      pick('"sınıf(교실)" + "-da/-de" (교실에서)는?', 'Combine "sınıf" + locative (-da/-de):', [['sınıfta (f 무성 → ta)', 'sınıfta'], ['sınıfda', 'sınıfda'], ['sınıfte', 'sınıfte'], ['sınıfde', 'sınıfde']]),
      pick('점 없는 대문자 I와 짝이 되는 소문자는?', 'Lowercase partner of dotless I:', [['ı', 'ı'], ['i', 'i'], ['ü', 'ü'], ['ö', 'ö']]),
      pick('남는 사람이 떠나는 사람에게 하는 인사는?', 'Goodbye said by the person staying:', [['Güle güle!', 'Güle güle!'], ['Hoşça kal!', 'Hoşça kal!'], ['Afiyet olsun!', 'Afiyet olsun!'], ['Merhaba!', 'Merhaba!']]),
    ],
    size: 10,
    maxWrong: 2,
  },
];

export const TR_ALPHA_CHAPTERS = [
  { id: 'ch1', testId: TR_ALPHA_TEST_1, title: g('1단원 · 알파벳과 특수 발음', 'Part 1 · Alphabet & Special Sounds'), nodes: TR_ALPHA_NODES.slice(0, 6) },
  { id: 'ch2', testId: TR_ALPHA_TEST, title: g('2단원 · 모음 조화와 핵심 규칙', 'Part 2 · Vowel Harmony & Core Rules'), nodes: TR_ALPHA_NODES.slice(6, 12) },
] as const;

export const trAlphaNodeById = (id: string) => TR_ALPHA_NODES.find((n) => n.id === id);
export const nextTrAlphaNode = (p: AlphaProgress) => TR_ALPHA_NODES.find((n) => !p.done.includes(n.id)) ?? null;

const ALL_CARDS = TR_ALPHA_NODES.flatMap((n) => n.cards);
const CH1_CARDS = TR_ALPHA_CHAPTERS[0].nodes.flatMap((n) => n.cards);
const ALL_WORDS = TR_ALPHA_NODES.flatMap((n) => n.words);

export function buildTrAlphaQuiz(node: AlphaNode): AlphaQ[] {
  if (node.kind === 'test') {
    const qs: AlphaQ[] = node.picks.map((p) => {
      const { options: opts, answer } = shuffleOptions(p.opts, 0);
      return { kind: 'pick', pick: p, opts, answer };
    });
    const cardPool = node.id === TR_ALPHA_TEST_1 ? CH1_CARDS : ALL_CARDS;
    const extraCards = shuf(cardPool).slice(0, 2);
    for (const c of extraCards) {
      const wrong = shuf(cardPool.filter((x) => x.letter !== c.letter)).slice(0, 3);
      const { options: opts, answer } = shuffleOptions([c, ...wrong], 0);
      qs.push({ kind: 'listen', card: c, opts, answer });
    }
    return shuf(qs).slice(0, node.size);
  }
  const out: AlphaQ[] = [];
  if (node.cards.length >= 3) out.push({ kind: 'match', cards: shuf(node.cards).slice(0, 4) });
  for (const c of node.cards.slice(0, 3)) {
    const pool = ALL_CARDS.filter((x) => x.letter !== c.letter);
    const { options: opts, answer } = shuffleOptions([c, ...shuf(pool).slice(0, 3)], 0);
    out.push({ kind: 'read', card: c, opts, answer });
  }
  if (node.words.length) {
    const target = node.words[0];
    const pool = ALL_WORDS.filter((x) => x.t !== target.t && x.r !== target.r);
    const { options: opts, answer } = shuffleOptions([target, ...shuf(pool).slice(0, 3)], 0);
    out.push({ kind: 'word', word: target, opts, answer });
  }
  for (const p of node.picks) {
    const { options: opts, answer } = shuffleOptions(p.opts, 0);
    out.push({ kind: 'pick', pick: p, opts, answer });
  }
  return out;
}
