// Interactive English Phonics & Pronunciation Foundation (Pre-A1 Starter).
// Reuses Alpha types from idAlpha.ts for full UI/quiz parity while giving learners rock-solid English basics:
// A–Z names vs phonics sounds, short vowels, magic E & vowel teams, F/V vs P/B, R vs L, TH & digraphs,
// consonant clusters & silent letters, word stress & schwa (/ə/), connected speech (linking & flap T),
// basic S-V-O & intonation, and a Pre-A1 mastery test.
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

export const emptyEnAlpha: AlphaProgress = { done: [] };
export const EN_ALPHA_TEST_1 = 'ena_t1';
export const EN_ALPHA_TEST = 'ena_test';

export const EN_ALPHA_NODES: AlphaNode[] = [
  {
    id: 'ena_1',
    kind: 'lesson',
    title: g('알파벳 A–Z 이름과 대표 소리', 'Alphabet A–Z: Names vs Phonics'),
    rules: [
      {
        title: g('글자 이름(ABC)과 실제 소리(파닉스)는 달라요!', 'Letter names differ from their sounds!'),
        text: g(
          '영어는 알파벳 이름(에이, 비, 씨)이 아니라 대표 소리(/æ/, /b/, /k/)를 이어서 읽어요. C는 대부분 /k/(cat), G는 /g/(go) 소리예요!',
          'Words are read by blending phonics sounds, not letter names: C is usually /k/ (cat), G is usually /g/ (go).',
        ),
        ex: [w('cat', '캣 /kæt/', '고양이', 'cat'), w('dog', '도그 /dɒɡ/', '강아지', 'dog'), w('sun', '선 /sʌn/', '태양', 'sun')],
      },
    ],
    cards: [
      card('B / b', '브 (/b/)', '/b/ (bat)', 'bat', '두 입술을 붙였다가 울리며 터뜨려요.', 'Pop both lips together with voice.', 'bat', '뱃', '박쥐, 방망이', 'bat'),
      card('C / c', '크 (/k/)', '/k/ (cat)', 'cat', 'e, i, y 앞이 아니면 보통 "크" 소리예요.', 'Hard /k/ sound before a, o, u.', 'cat', '캣', '고양이', 'cat'),
      card('G / g', '그 (/ɡ/)', '/ɡ/ (go)', 'go', '목 안쪽에서 짧게 울리는 "그" 소리예요.', 'Voiced hard /ɡ/ sound as in go.', 'go', '고', '가다', 'go'),
      card('M / m', '므 (/m/)', '/m/ (map)', 'map', '입을 다물고 콧소리를 내요.', 'Hum softly with lips closed.', 'map', '맵', '지도', 'map'),
      card('S / s', '스 (/s/)', '/s/ (sun)', 'sun', '혀를 이 뒤에 대고 가볍게 바람을 내요.', 'Crisp hissing /s/ sound.', 'sun', '선', '태양', 'sun'),
    ],
    words: [w('cat', '캣', '고양이', 'cat'), w('dog', '도그', '강아지', 'dog'), w('sun', '선', '태양', 'sun'), w('map', '맵', '지도', 'map'), w('bus', '버스', '버스', 'bus')],
    picks: [],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ena_2',
    kind: 'lesson',
    title: g('단모음 5형제 · a e i o u', 'Short Vowels · a e i o u'),
    rules: [
      {
        title: g('자음 사이에 끼면 짧게 나는 5가지 모음!', 'Five crisp short vowel sounds!'),
        text: g(
          'cat(애), bed(에), sit(이), hot(아/오), cup(어)처럼 짧은 단모음이 영어 읽기의 뼈대예요. 특히 a(/æ/)와 e(/e/)를 구별하면 발음이 확 좋아져요!',
          'Short vowels appear in closed CVC syllables: a /æ/, e /e/, i /ɪ/, o /ɑː/, u /ʌ/.',
        ),
        ex: [w('cat', '캣', '고양이', 'cat'), w('bed', '베드', '침대', 'bed'), w('cup', '컵', '컵', 'cup')],
      },
    ],
    cards: [
      card('a (/æ/)', '애 (입 크게 벌리기)', '/æ/ (cat)', 'cat', '턱을 아래로 쭉 내리고 "애" 소리를 내요.', 'Open jaw wide for /æ/ as in cat.', 'cat', '캣', '고양이', 'cat'),
      card('e (/e/)', '에 (짧고 편안하게)', '/e/ (bed)', 'bed', '입을 살짝만 벌리고 짧게 "에" 해요.', 'Relaxed short /e/ as in bed.', 'bed', '베드', '침대', 'bed'),
      card('i (/ɪ/)', '짧은 이/에', '/ɪ/ (sit)', 'sit', '긴 "이~"가 아니라 힘을 뺀 짧은 /ɪ/예요.', 'Relaxed quick /ɪ/ as in sit.', 'sit', '싯', '앉다', 'sit'),
      card('o (/ɑː/)', '아~ (미국) / 오 (영국)', '/ɑː/ (hot)', 'hot', '입을 크게 열고 짧게 "핫/하트"처럼 발음해요.', 'Open short /ɑː/ (US) or /ɒ/ (UK).', 'hot', '핫', '뜨거운', 'hot'),
      card('u (/ʌ/)', '짧은 어', '/ʌ/ (cup)', 'cup', '배에 힘을 빼고 가볍게 "어" 하고 끊어줘요.', 'Quick neutral /ʌ/ as in cup.', 'cup', '컵', '컵', 'cup'),
    ],
    words: [w('hat', '햇', '모자', 'hat'), w('pen', '펜', '펜', 'pen'), w('big', '빅', '큰', 'big'), w('box', '박스', '상자', 'box'), w('cup', '컵', '컵', 'cup')],
    picks: [
      pick('"bad(나쁜)"와 "bed(침대)"의 모음 차이는?', 'Vowel contrast between "bad" and "bed"?', [['bad는 턱 크게 /æ/, bed는 짧게 /e/', 'bad /æ/ (open) vs bed /e/'], ['둘 다 똑같은 소리', 'Identical sound'], ['bad는 /iː/, bed는 /uː/', 'bad /iː/ vs bed /uː/'], ['bad는 /ʌ/, bed는 /ɑː/', 'bad /ʌ/ vs bed /ɑː/']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ena_3',
    kind: 'lesson',
    title: g('장모음과 마법의 묵음 e', 'Magic E & Long Vowel Teams'),
    rules: [
      {
        title: g('끝에 e가 오면 앞 모음이 자기 이름을 말해요!', 'Silent E makes the vowel say its name!'),
        text: g(
          'cap → cape(에이), kit → kite(아이), hop → hope(오우), cut → cute(유)! 모음 두 개가 붙을 때도(ee, ea, ai, oa) 첫 모음이 길게 소리나요.',
          'Adding silent e turns short vowels long: cap→cape, kit→kite, hop→hope, cut→cute. Vowel teams (ee, ea, ai, oa) do the same!',
        ),
        ex: [w('cake', '케이크', '케이크', 'cake'), w('bike', '바이크', '자전거', 'bike'), w('home', '홈', '집', 'home')],
      },
    ],
    cards: [
      card('a_e', '에이 (/eɪ/)', '/eɪ/ (cake)', 'cake', '끝의 e는 소리 내지 않고 앞 a를 "에이"로 바꿔요.', 'Silent e turns a into /eɪ/.', 'cake', '케이크', '케이크', 'cake'),
      card('i_e', '아이 (/aɪ/)', '/aɪ/ (bike)', 'bike', '끝의 e는 묵음, 앞 i는 "아이"!', 'Silent e turns i into /aɪ/.', 'bike', '바이크', '자전거', 'bike'),
      card('o_e', '오우 (/oʊ/)', '/oʊ/ (home)', 'home', '끝에 입술을 살짝 오므리며 "오우"로 닫아요.', 'Glide smoothly into /oʊ/.', 'home', '홈', '집', 'home'),
      card('ee / ea', '긴 이 (/iː/)', '/iː/ (see / tea)', 'see', 'ee와 ea는 보통 길고 맑은 "이~" 소리예요.', 'Most ee and ea words make long /iː/.', 'tea', '티', '차', 'tea'),
      card('oo', '긴 우 (/uː/) / 짧은 우 (/ʊ/)', '/uː/ (moon) / /ʊ/ (book)', 'moon', 'moon/food는 길게, book/good는 짧게 읽어요.', 'Long /uː/ in moon; short /ʊ/ in book.', 'moon', '문', '달', 'moon'),
    ],
    words: [w('cake', '케이크', '케이크', 'cake'), w('bike', '바이크', '자전거', 'bike'), w('home', '홈', '집', 'home'), w('tea', '티', '차', 'tea'), w('book', '북', '책', 'book')],
    picks: [
      pick('"hop(깡충 뛰다)" 뒤에 e를 붙여 "hope"가 되면?', 'What happens when silent e turns "hop" into "hope"?', [['앞 모음이 긴 /oʊ/ 소리가 됨', 'Vowel becomes long /oʊ/'], ['끝의 e를 크게 읽음', 'e is pronounced loudly'], ['소리가 전혀 안 변함', 'No change in sound'], ['p가 묵음이 됨', 'p becomes silent']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ena_4',
    kind: 'lesson',
    title: g('F / V vs P / B 입술 발음 구별', 'F / V vs P / B Lip-Teeth Contrast'),
    rules: [
      {
        title: g('한국어에 없는 F·V는 윗니로 아랫입술을 살짝!', 'Upper teeth lightly touch lower lip!'),
        text: g(
          'P/B는 두 입술을 맞대었다 떼지만, F/V는 윗니를 아랫입술 안쪽에 가볍게 대고 바람을 흘려보내요. V는 목을 진동시켜요!',
          'P/B use both lips. F/V place the upper teeth on the lower lip — F is unvoiced, V is voiced.',
        ),
        ex: [w('coffee', '커피', '커피', 'coffee'), w('very', '베리', '매우', 'very'), w('fan', '팬', '선풍기, 팬', 'fan')],
      },
    ],
    cards: [
      card('F / f', 'ㅍ 마찰음 (/f/)', '/f/ (fan)', 'fan', '윗니 + 아랫입술, 목 울림 없이 "후~" 바람만!', 'Upper teeth on lower lip, air only (no voice).', 'fan', '팬', '선풍기, 팬', 'fan'),
      card('V / v', 'ㅂ 마찰음 (/v/)', '/v/ (very)', 'very', '윗니 + 아랫입술을 대고 목을 "브~" 울려요!', 'Same lip position as F, with vocal vibration.', 'very', '베리', '매우', 'very'),
      card('P / p', 'ㅍ 파열음 (/p/)', '/p/ (pan)', 'pan', '두 입술을 다물었다가 공기와 함께 팡 터뜨려요.', 'Both lips close and release a puff of air.', 'pan', '팬', '프라이팬', 'pan'),
      card('B / b', 'ㅂ 파열음 (/b/)', '/b/ (berry)', 'berry', '두 입술을 다물었다가 목소리와 함께 터뜨려요.', 'Both lips close and release with voice.', 'berry', '베리', '딸기류, 베리', 'berry'),
    ],
    words: [w('fan', '팬', '선풍기', 'fan'), w('pan', '팬', '프라이팬', 'pan'), w('very', '베리', '매우', 'very'), w('berry', '베리', '베리', 'berry'), w('coffee', '커피', '커피', 'coffee')],
    picks: [
      pick('"very"와 "berry"를 구별하는 가장 정확한 방법은?', 'How do you distinguish "very" from "berry"?', [['very는 윗니+아랫입술, berry는 두 입술', 'very: teeth+lip, berry: both lips'], ['둘 다 두 입술로 터뜨림', 'Both use both lips'], ['very는 혀끝을 말음', 'very curls the tongue'], ['전혀 차이 없음', 'No difference']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ena_5',
    kind: 'lesson',
    title: g('R vs L 혀 위치 완벽 구별', 'R vs L Tongue Position'),
    rules: [
      {
        title: g('L은 혀끝이 입천장에 닿고, R은 절대 안 닿아요!', 'L touches the ridge; R never touches!'),
        text: g(
          'L(/l/)은 혀끝을 윗니 바로 뒤 잇몸에 딱 붙여요. R(/r/)은 입술을 살짝 오므리며 혀를 뒤로 말되 입천장 어디에도 닿지 않게 해요!',
          'For /l/, the tongue tip touches behind the upper teeth. For /r/, curl/pull back the tongue without touching the roof.',
        ),
        ex: [w('light', '라이트', '빛, 가벼운', 'light'), w('right', '라이트', '오른쪽, 맞는', 'right'), w('rice', '라이스', '밥, 쌀', 'rice')],
      },
    ],
    cards: [
      card('L / l', '혀끝 붙이기 (/l/)', '/l/ (light)', 'light', '혀끝을 윗니 뒤 잇몸에 붙이고 양옆으로 소리를 내요.', 'Tip of tongue pressed gently behind upper teeth.', 'light', '라이트', '빛, 가벼운', 'light'),
      card('R / r', '혀 떼고 말기 (/r/)', '/r/ (right)', 'right', '입술을 살짝 둥글게 하고 혀가 천장에 닿지 않게!', 'Slightly rounded lips; tongue floats back.', 'right', '라이트', '오른쪽, 맞는', 'right'),
      card('rice / lice', '라이스 / 라이스 (최소대립쌍)', '/r/ vs /l/ pair', 'rice', '처음 혀가 떠 있으면 rice, 붙어 있으면 lice!', 'Floating tongue = rice; touching ridge = lice.', 'rice', '라이스', '밥, 쌀', 'rice'),
      card('glass / grass', '글래스 / 그래스', '/l/ vs /r/ cluster', 'grass', '자음 뒤에서도 l은 닿고 r은 닿지 않아요.', 'Keep /l/ touching and /r/ floating even after g.', 'grass', '그래스', '잔디, 풀', 'grass'),
    ],
    words: [w('light', '라이트', '빛', 'light'), w('right', '라이트', '오른쪽', 'right'), w('rice', '라이스', '쌀, 밥', 'rice'), w('glass', '글래스', '유리잔', 'glass'), w('grass', '그래스', '잔디', 'grass')],
    picks: [
      pick('R(/r/) 발음할 때 혀끝은 어디에 있어야 할까요?', 'Where should your tongue tip be for /r/?', [['입천장에 닿지 않고 뒤로 살짝 말림', 'Pulled back, not touching the roof'], ['윗니 뒤에 딱 붙임', 'Pressed behind the upper teeth'], ['아랫니 사이로 내밈', 'Sticking out between teeth'], ['입술에 붙임', 'Touching the lips']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: EN_ALPHA_TEST_1,
    kind: 'test',
    title: g('1단원 알파벳·모음·자음 정리 시험', 'Part 1 Alphabet & Sounds Test'),
    rules: [],
    cards: [],
    words: [w('cat', '캣', '고양이', 'cat'), w('cake', '케이크', '케이크', 'cake'), w('coffee', '커피', '커피', 'coffee'), w('right', '라이트', '오른쪽', 'right')],
    picks: [
      pick('단어 "cat"에서 C는 어떤 소리일까요?', 'What sound does C make in "cat"?', [['/k/ (크)', '/k/'], ['/s/ (스)', '/s/'], ['/tʃ/ (취)', '/tʃ/'], ['묵음', 'Silent']]),
      pick('"bad"와 "bed"의 모음 차이는?', 'Vowel contrast between "bad" and "bed"?', [['bad는 턱 크게 /æ/, bed는 짧게 /e/', 'bad /æ/ vs bed /e/'], ['둘 다 똑같음', 'Identical'], ['bad는 /iː/, bed는 /uː/', 'bad /iː/ vs bed /uː/'], ['bad는 /ʌ/, bed는 /ɑː/', 'bad /ʌ/ vs bed /ɑː/']]),
      pick('"hop" 뒤에 묵음 e를 붙여 "hope"가 되면?', 'What happens when silent e turns "hop" into "hope"?', [['앞 모음이 긴 /oʊ/ 소리가 됨', 'Vowel becomes long /oʊ/'], ['끝의 e를 크게 읽음', 'e is pronounced loudly'], ['소리가 전혀 안 변함', 'No change'], ['p가 묵음이 됨', 'p becomes silent']]),
      pick('"very"와 "berry"의 가장 큰 발음 차이는?', 'Main difference between "very" and "berry"?', [['very는 윗니+아랫입술, berry는 두 입술', 'teeth+lip vs both lips'], ['둘 다 두 입술', 'Both use both lips'], ['강세 위치만 다름', 'Stress only'], ['차이 없음', 'Identical']]),
      pick('L(/l/)과 R(/r/)의 혀 위치 설명으로 맞는 것은?', 'Which describes L vs R correctly?', [['L은 잇몸에 닿고, R은 닿지 않음', 'L touches ridge, R does not'], ['R은 잇몸에 닿고, L은 안 닿음', 'R touches ridge, L does not'], ['둘 다 윗니 사이에 낌', 'Both between teeth'], ['입 모양만 다름', 'Lips only']]),
      pick('"tea"의 모음 조합 ea는 보통 어떤 소리일까요?', 'What sound does "ea" usually make in "tea"?', [['긴 이 (/iː/)', 'Long /iː/'], ['짧은 애 (/æ/)', 'Short /æ/'], ['짧은 어 (/ʌ/)', 'Short /ʌ/'], ['오우 (/oʊ/)', '/oʊ/']]),
    ],
    size: 8,
    maxWrong: 2,
  },
  {
    id: 'ena_6',
    kind: 'lesson',
    title: g('TH(θ/ð)와 필수 이중자음', 'TH & Essential Digraphs'),
    rules: [
      {
        title: g('글자 2개가 모여 완전히 새로운 소리 하나!', 'Two letters team up for one sound!'),
        text: g(
          'th는 혀끝을 윗니·아랫니 사이에 살짝 내밀고 바람을 불어요(think=무성 θ, this=유성 ð). sh(쉬), ch(취), ph(프/f), ng(ㅇ)도 꼭 익혀요!',
          'TH puts the tongue gently between teeth (θ in think, ð in this). Also learn sh (/ʃ/), ch (/tʃ/), ph (/f/), and ng (/ŋ/).',
        ),
        ex: [w('think', '씽크', '생각하다', 'think'), w('this', '디스', '이것', 'this'), w('shop', '샵', '가게', 'shop')],
      },
    ],
    cards: [
      card('th (θ)', '무성 ㅆ (/θ/)', '/θ/ (think)', 'think', '혀끝을 이 사이에 두고 목 울림 없이 바람만!', 'Tongue tip between teeth, air only.', 'think', '씽크', '생각하다', 'think'),
      card('th (ð)', '유성 ㄷ/ㅈ (/ð/)', '/ð/ (this)', 'this', '같은 혀 위치에서 목을 "드~" 울려요.', 'Tongue tip between teeth, with voice.', 'this', '디스', '이것', 'this'),
      card('sh', '쉬 (/ʃ/)', '/ʃ/ (shop)', 'shop', '입술을 앞으로 살짝 내밀고 부드럽게 "쉬~".', 'Rounded lips, smooth /ʃ/ as in shop.', 'shop', '샵', '가게', 'shop'),
      card('ch', '취 (/tʃ/)', '/tʃ/ (chair)', 'chair', '혀를 붙였다가 강하게 터뜨리며 "취!".', 'Sharp affricate /tʃ/ as in chair.', 'chair', '체어', '의자', 'chair'),
      card('ph / ng', '프 (/f/) · 응 (/ŋ/)', '/f/ (phone) · /ŋ/ (sing)', 'phone', 'ph는 F 소리! ng는 뒷받침 ㅇ 소리예요.', 'ph always sounds like /f/; ng is /ŋ/.', 'phone', '폰', '전화기', 'phone'),
    ],
    words: [w('think', '씽크', '생각하다', 'think'), w('this', '디스', '이것', 'this'), w('shop', '샵', '가게', 'shop'), w('chair', '체어', '의자', 'chair'), w('phone', '폰', '전화기', 'phone')],
    picks: [
      pick('"phone"에서 ph는 어떤 소리가 날까요?', 'What sound does "ph" make in "phone"?', [['/f/ 소리 (윗니+아랫입술)', '/f/ sound'], ['/p/ + /h/ 따로', '/p/ + /h/ separately'], ['묵음', 'Silent'], ['/v/ 소리', '/v/ sound']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ena_7',
    kind: 'lesson',
    title: g('자음군과 묵음 글자', 'Consonant Clusters & Silent Letters'),
    rules: [
      {
        title: g('자음 사이에 불필요한 "으"를 넣지 않아요!', 'No extra vowel between clustered consonants!'),
        text: g(
          'street을 "스트리트"가 아니라 한 호흡에 빠르게 이어 읽어요. 또한 know(k 묵음), write(w 묵음), climb(b 묵음), listen(t 묵음)처럼 소리 없는 글자를 익혀요.',
          'Blend clusters like str/pl smoothly without adding "uh". Watch silent letters in know, write, climb, listen.',
        ),
        ex: [w('street', '스트릿', '거리', 'street'), w('know', '노우', '알다', 'know'), w('write', '라이트', '쓰다', 'write')],
      },
    ],
    cards: [
      card('str / pl', '자음군 이어 읽기', 'smooth blends', 'street', '앞 자음에 모음을 넣지 말고 짧고 가볍게 미끄러지듯!', 'Glide quickly through consonants with no extra vowel.', 'street', '스트릿', '거리', 'street'),
      card('kn-', 'k 묵음 (/n/)', 'silent k', 'know', 'n 앞의 k는 절대 읽지 않아요 (know, knife).', 'Initial k before n is always silent.', 'know', '노우', '알다', 'know'),
      card('wr-', 'w 묵음 (/r/)', 'silent w', 'write', 'r 앞의 w는 소리 나지 않아요 (write, wrong).', 'Initial w before r is always silent.', 'write', '라이트', '쓰다', 'write'),
      card('-mb / -st-', 'b·t 묵음', 'silent b / t', 'climb', 'climb의 b, listen/castle의 t는 쉬어가듯 묵음!', 'Final b in -mb and t in listen/castle are silent.', 'listen', '리슨', '듣다', 'listen'),
    ],
    words: [w('street', '스트릿', '거리', 'street'), w('please', '플리즈', '제발, 주세요', 'please'), w('know', '노우', '알다', 'know'), w('write', '라이트', '쓰다', 'write'), w('listen', '리슨', '듣다', 'listen')],
    picks: [
      pick('다음 중 첫 글자가 묵음인 단어 짝은?', 'Which pair has silent first letters?', [['know / write', 'know / write'], ['cat / dog', 'cat / dog'], ['pen / cup', 'pen / cup'], ['book / tea', 'book / tea']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ena_8',
    kind: 'lesson',
    title: g('영어 리듬의 핵심 · 강세와 슈와(/ə/)', 'Word Stress & the Schwa (/ə/)'),
    rules: [
      {
        title: g('강한 음절은 크게 길게, 약한 음절은 힘 빼고 "어(/ə/)"!', 'Strong syllable long & clear; weak syllable schwa!'),
        text: g(
          '영어는 모든 글자를 똑같이 읽지 않아요! banana는 "바나나"가 아니라 "bə-NA-nə", today는 "tə-DAY"처럼 강세 없는 모음이 슈와(/ə/)로 약해져요.',
          'English is stress-timed. Unstressed vowels relax to the neutral schwa /ə/, like bə-NA-nə and tə-DAY.',
        ),
        ex: [w('banana', '버내너', '바나나', 'banana'), w('today', '터데이', '오늘', 'today'), w('about', '어바웃', '~에 대해', 'about')],
      },
    ],
    cards: [
      card('ə (슈와)', '힘 뺀 짧은 "어"', 'unstressed /ə/', 'about', '영어에서 가장 흔한 모음! 입 벌리지 않고 힘 뺀 "어".', 'Most common vowel in English — relaxed "uh".', 'about', '어바웃', '~에 대해', 'about'),
      card('baNAna', '둘째 음절 강세', 'stress on 2nd', 'banana', '강세 있는 음절만 높고 길게, 나머지는 /ə/!', 'Only the stressed syllable is loud and long.', 'banana', '버내너', '바나나', 'banana'),
      card('toDAY', '뒤쪽 강세', 'stress on 2nd', 'today', 'to는 "투"보다 약한 "터(/tə/)"로 들려요.', 'First syllable relaxes to /tə/.', 'today', '터데이', '오늘', 'today'),
      card('COFfee', '앞쪽 강세', 'stress on 1st', 'coffee', '두 음절 명사는 보통 첫 음절에 강세가 와요.', 'Most 2-syllable nouns stress the first syllable.', 'coffee', '커피', '커피', 'coffee'),
    ],
    words: [w('about', '어바웃', '~에 대해', 'about'), w('banana', '버내너', '바나나', 'banana'), w('today', '터데이', '오늘', 'today'), w('coffee', '커피', '커피', 'coffee'), w('apple', '애플', '사과', 'apple')],
    picks: [
      pick('"banana"에서 가장 강하고 길게 읽는 음절은?', 'Which syllable is stressed in "banana"?', [['둘째 음절 (-NA-)', 'Second syllable (-NA-)'], ['첫 음절 (BA-)', 'First syllable (BA-)'], ['셋째 음절 (-na)', 'Third syllable (-na)'], ['모두 똑같은 세기', 'All equal stress']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ena_9',
    kind: 'lesson',
    title: g('원어민처럼 들리는 연음 · 플랩 T', 'Linking & Flap T (Connected Speech)'),
    rules: [
      {
        title: g('단어 사이를 끊지 않고 물 흐르듯 이어 읽어요!', 'Connect words smoothly & soften T between vowels!'),
        text: g(
          '자음으로 끝난 단어 + 모음으로 시작하는 단어는 이어서 발음해요(pick it up → 피키럽). 모음 사이의 t는 부드러운 ㄹ 소리(water → 워러, better → 베러)가 돼요!',
          'Link final consonants to the next vowel (pick it up). Between vowels, American T becomes a quick soft flap /ɾ/ (water).',
        ),
        ex: [w('water', '워러', '물', 'water'), w('better', '베러', '더 나은', 'better'), w('check it out', '체키라웃', '확인해 봐', 'check it out')],
      },
    ],
    cards: [
      card('Flap T', '부드러운 ㄹ (/ɾ/)', 'water / better', 'water', '모음+t+모음에서 혀끝이 입천장을 가볍게 스쳐요.', 'Quick soft tap between vowels in American English.', 'water', '워러', '물', 'water'),
      card('check it out', '체키라웃 (연음)', 'consonant-vowel link', 'check it out', '자음과 다음 모음이 한 단어처럼 붙어요.', 'Words link seamlessly across boundaries.', 'check it out', '체키라웃', '확인해 봐', 'check it out'),
      card('wanna / gonna', '워너 / 거너 (회화 축약)', 'natural reductions', 'want to', '원어민 일상 말하기에서 want to → wanna, going to → gonna!', 'Common casual reductions in spoken English.', 'gonna', '거너', '~할 거야', 'going to'),
      card('a cup of', '어 커 버브', 'linked phrase', 'a cup of tea', 'of는 "오브"보다 가벼운 /əv/로 앞 단어에 붙어요.', 'Weak "of" blends right into the word before it.', 'a cup of', '어 커 버브', '한 잔의', 'a cup of'),
    ],
    words: [w('water', '워러', '물', 'water'), w('better', '베러', '더 좋은', 'better'), w('city', '시리', '도시', 'city'), w('party', '파리', '파티', 'party'), w('thanks', '땡스', '고마워', 'thanks')],
    picks: [
      pick('미국 원어민 발음으로 "water"의 t는 어떤 소리일까요?', 'How is the "t" in "water" often pronounced in US English?', [['부드러운 ㄹ(플랩 T) 소리', 'Soft quick flap (/ɾ/)'], ['강한 ㅌ 파열음', 'Strong /t/ burst'], ['완전히 묵음', 'Always silent'], ['/s/ 소리', '/s/ sound']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: 'ena_9b',
    kind: 'lesson',
    title: g('영어 기본 어순(S-V-O)과 억양', 'Basic S-V-O & Intonation'),
    rules: [
      {
        title: g('한국어와 반대로 동사가 바로 주어 뒤에 와요!', 'The verb comes right after the subject!'),
        text: g(
          '영어는 "주어 + 동사 + 목적어(I like coffee)" 순서로 말해요. 예/아니오 질문은 문장 끝을 올리고(↗), 일반 문장·의문사 질문(What/Where)은 자연스럽게 내려요(↘).',
          'English uses Subject + Verb + Object ("I like coffee"). Yes/No questions rise at the end (↗); statements and WH-questions fall (↘).',
        ),
        ex: [w('I like coffee.', '아이 라이크 커피↘', '저는 커피를 좋아해요.', 'I like coffee.'), w('Do you like tea?', '두 유 라이크 티↗', '차 좋아하세요?', 'Do you like tea?'), w('Where are you?', '웨어 아 유↘', '어디에 있어요?', 'Where are you?')],
      },
    ],
    cards: [
      card('S + V + O', '주어 + 동사 + 목적어', 'Subject + Verb + Object', 'I like coffee', '핵심 결론(동사)을 한국어보다 먼저 말해요!', 'Put the action verb right after the subject!', 'I like coffee.', '아이 라이크 커피', '저는 커피를 좋아해요.', 'I like coffee.'),
      card('Yes/No ↗', '끝을 올리는 억양', 'rising intonation', 'Are you ready?', 'Are/Do로 시작하는 질문은 끝을 살짝 올려요.', 'Lift your pitch slightly on the last word.', 'Are you ready?', '아 유 레디↗', '준비됐나요?', 'Are you ready?'),
      card('WH- ↘', '끝을 내리는 억양', 'falling intonation', 'Where is it?', 'What/Where/When 질문은 평서문처럼 내려요.', 'WH-questions normally fall at the end.', 'Where is it?', '웨어 이즈 잇↘', '어디에 있어요?', 'Where is it?'),
      card('Nice to meet you', '만나서 반가워요', 'natural greeting cadence', 'Nice to meet you', 'meet에 살짝 강세를 주며 자연스럽게 내려요.', 'Stress "meet" and fall gently to "you".', 'Nice to meet you.', '나이스 투 미추↘', '만나서 반가워요.', 'Nice to meet you.'),
    ],
    words: [w('I like coffee.', '아이 라이크 커피', '커피 좋아해요', 'I like coffee.'), w('Are you ready?', '아 유 레디↗', '준비됐나요?', 'Are you ready?'), w('Where is it?', '웨어 이즈 잇↘', '어디 있어요?', 'Where is it?'), w('Nice to meet you', '나이스 투 미추', '만나서 반가워요', 'Nice to meet you'), w('Excuse me', '익스큐즈 미', '실례합니다', 'Excuse me')],
    picks: [
      pick('"Do you like coffee?"와 같은 예/아니오 질문의 보통 억양은?', 'Typical intonation for a yes/no question like "Do you like coffee?"', [['문장 끝을 살짝 올림 (↗)', 'Rising at the end (↗)'], ['문장 끝을 뚝 내림 (↘)', 'Falling sharply (↘)'], ['전혀 높낮이 변화 없음', 'Completely flat'], ['첫 단어만 크게 올림', 'Only first word rises']]),
    ],
    size: 0,
    maxWrong: 0,
  },
  {
    id: EN_ALPHA_TEST,
    kind: 'test',
    title: g('2단원 파닉스·발음 마스터 시험', 'Part 2 Phonics & Pronunciation Mastery Test'),
    rules: [],
    cards: [],
    words: [
      w('Nice to meet you', '나이스 투 미추', '만나서 반가워요', 'Nice to meet you'),
      w('How are you?', '하우 아 유', '어떻게 지내요?', 'How are you?'),
      w('Excuse me', '익스큐즈 미', '실례합니다', 'Excuse me'),
      w('Thank you very much', '땡큐 베리 머치', '정말 감사합니다', 'Thank you very much'),
    ],
    picks: [
      pick('"cake"에서 끝 글자 e의 역할은?', 'Role of silent e in "cake"?', [['앞 a를 긴 /eɪ/ 소리로 바꿈', 'Makes a long /eɪ/'], ['끝에 크게 "이" 발음', 'Loudly pronounced'], ['k를 묵음으로 만듦', 'Silences k'], ['역할 없음', 'No effect']]),
      pick('"very"와 "berry"의 가장 큰 발음 차이는?', 'Main difference between "very" and "berry"?', [['very는 윗니+아랫입술, berry는 두 입술', 'teeth+lip vs both lips'], ['모음 길이만 다름', 'Vowel length only'], ['강세 위치만 다름', 'Stress only'], ['차이 없음', 'Identical']]),
      pick('L(/l/)과 R(/r/)의 혀 위치 설명으로 맞는 것은?', 'Which describes L vs R correctly?', [['L은 잇몸에 닿고, R은 닿지 않음', 'L touches ridge, R does not'], ['R은 잇몸에 닿고, L은 안 닿음', 'R touches ridge, L does not'], ['둘 다 윗니 사이에 낌', 'Both go between teeth'], ['입 모양만 다름', 'Lips only']]),
      pick('"phone"에서 ph의 소리는?', 'Sound of "ph" in "phone"?', [['/f/', '/f/'], ['/p/', '/p/'], ['/v/', '/v/'], ['/h/', '/h/']]),
      pick('첫 글자가 묵음인 단어는?', 'Which word has a silent first letter?', [['know', 'know'], ['cat', 'cat'], ['sit', 'sit'], ['map', 'map']]),
      pick('"banana"에서 강세가 오는 음절은?', 'Stressed syllable in "banana"?', [['둘째 음절 (-NA-)', '2nd (-NA-)'], ['첫 음절 (BA-)', '1st (BA-)'], ['셋째 음절 (-na)', '3rd (-na)'], ['없음', 'None']]),
      pick('미국 영어 "water"의 모음 사이 t는?', 'T between vowels in US "water"?', [['부드러운 ㄹ(플랩 T)', 'Soft flap /ɾ/'], ['거센 ㅌ', 'Hard aspirated /t/'], ['/s/ 소리', '/s/'], ['/k/ 소리', '/k/']]),
      pick('영어 기본 문장 어순은?', 'Basic English sentence word order?', [['주어 + 동사 + 목적어 (S-V-O)', 'Subject + Verb + Object (S-V-O)'], ['주어 + 목적어 + 동사 (S-O-V)', 'Subject + Object + Verb'], ['동사 + 목적어 + 주어', 'V-O-S'], ['어순 상관없음', 'Free order']]),
    ],
    size: 10,
    maxWrong: 2,
  },
];

export const EN_ALPHA_CHAPTERS = [
  { id: 'ch1', testId: EN_ALPHA_TEST_1, title: g('1단원 · 알파벳과 모음·핵심 자음', 'Part 1 · Alphabet, Vowels & Core Consonants'), nodes: EN_ALPHA_NODES.slice(0, 6) },
  { id: 'ch2', testId: EN_ALPHA_TEST, title: g('2단원 · 이중자음·강세·원어민 연음', 'Part 2 · Digraphs, Stress & Connected Speech'), nodes: EN_ALPHA_NODES.slice(6, 12) },
] as const;

export const enAlphaNodeById = (id: string) => EN_ALPHA_NODES.find((n) => n.id === id);
export const nextEnAlphaNode = (p: AlphaProgress) => EN_ALPHA_NODES.find((n) => !p.done.includes(n.id)) ?? null;

const ALL_CARDS = EN_ALPHA_NODES.flatMap((n) => n.cards);
const CH1_CARDS = EN_ALPHA_CHAPTERS[0].nodes.flatMap((n) => n.cards);
const ALL_WORDS = EN_ALPHA_NODES.flatMap((n) => n.words);

export function buildEnAlphaQuiz(node: AlphaNode): AlphaQ[] {
  if (node.kind === 'test') {
    const qs: AlphaQ[] = node.picks.map((p) => {
      const { options: opts, answer } = shuffleOptions(p.opts, 0);
      return { kind: 'pick', pick: p, opts, answer };
    });
    const cardPool = node.id === EN_ALPHA_TEST_1 ? CH1_CARDS : ALL_CARDS;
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
