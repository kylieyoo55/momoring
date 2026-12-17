// Japanese letters for true beginners: hiragana and katakana one row at a time, before any other lesson.
// Each row is written as a short spec and turned into a full 6-step lesson by kanaUnit():
//  1. New words: the row's letters on flashcards (plus one word made from them), then "which sound is this?"
//  2. Listening: hear a word, pick how it is written (readings stay hidden until you answer)
//  3. Dialogue: the teacher asks you to read letters
//  4. Builder: spell words letter by letter from blocks (decoys are look-alike letters you already know)
//  5. Speaking: read the row aloud
// Words only use letters taught in that lesson or earlier.
import type { Build, G, Phrase, Speak, Unit, Word } from '../content';

const g = (en: string, ko: string): G => ({ en, ko });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

type Letter = [t: string, r: string, ko: string];
/** A word to read and spell: kana, romaji, meaning (en / ko), Korean reading of the sound. */
type Vocab = [t: string, r: string, en: string, ko: string, koRead: string];
type Row = {
  id: string;
  label: string;
  title: G;
  letters: Letter[]; // 5 letters plus `bonus`, or 6 letters
  bonus?: Vocab; // the 6th flashcard: a word made from the new letters
  vocab: Vocab[]; // first 4: listening quiz; all: spelling blocks
  fill: [[number, number], [number, number]]; // [vocab index, letter index] to blank out
  distract: [string, string];
  tips: [t: string, en: string, ko: string][];
};

// Letters that are easy to mix up: used as decoy blocks once the learner has met them.
const LOOK: Record<string, string[]> = {
  あ: ['お', 'め'], お: ['あ'], い: ['り', 'こ'], り: ['い'], こ: ['い'], き: ['さ', 'ち'], さ: ['き', 'ち'], ち: ['さ', 'ら'], ら: ['ち'],
  し: ['つ'], つ: ['し'], ぬ: ['め'], め: ['ぬ', 'あ'], ね: ['れ', 'わ'], れ: ['ね', 'わ'], わ: ['ね', 'れ'], る: ['ろ'], ろ: ['る'],
  は: ['ほ'], ほ: ['は'], ま: ['も'], も: ['ま'], た: ['な'], な: ['た'], く: ['へ'], へ: ['く'], ん: ['を'],
  や: ['ゃ'], ゃ: ['や'], ゆ: ['ゅ'], ゅ: ['ゆ'], よ: ['ょ'], ょ: ['よ'],
  か: ['が'], が: ['か'], ぎ: ['き'], ぜ: ['せ'], で: ['て'], ご: ['こ'], ぶ: ['ふ', 'ぷ'], だ: ['た'], ば: ['ぱ', 'は'], ぱ: ['ば'], ぴ: ['び'], び: ['ぴ'],
  シ: ['ツ'], ツ: ['シ'], ソ: ['ン'], ン: ['ソ'], ク: ['ケ', 'タ'], ケ: ['ク'], タ: ['ク'], ア: ['マ'], マ: ['ア'], ウ: ['ワ'], ワ: ['ウ'],
  コ: ['ユ'], ユ: ['コ'], ヨ: ['ユ'], ヌ: ['ス'], ス: ['ヌ'], チ: ['テ'], テ: ['チ'], ノ: ['メ'], メ: ['ノ'], ル: ['レ'], レ: ['ル'],
  ロ: ['コ'], ハ: ['パ'], バ: ['パ'], パ: ['バ'], ペ: ['ベ'], ベ: ['ペ'], ラ: ['ヲ'], ヲ: ['ラ'],
};

function kanaUnits(rows: Row[], script: 'hira' | 'kata'): Unit[] {
  const name = script === 'hira' ? g('hiragana', '히라가나') : g('katakana', '가타카나');
  const known = new Set<string>();
  return rows.map((row) => {
    const { letters, vocab } = row;
    for (const [t] of letters) for (const c of t) known.add(c);
    for (const [t] of vocab) for (const c of t) known.add(c);
    if (row.bonus) for (const c of row.bonus[0]) known.add(c);
    const rowLetters = letters.flatMap(([t]) => [...t]);

    const words: Word[] = letters.map(([t, r, ko]) => ({ t, r, m: g(`the sound "${r}"`, `'${ko}' 소리`), pos: name }));
    if (row.bonus) {
      const [t, r, en, ko] = row.bonus;
      words.push({ t, r, m: g(en, ko), pos: g('word', '단어') });
    }

    const listen: Phrase[] = vocab.slice(0, 4).map(([t, r, en, ko]) => ({ t, r, m: g(en, ko) }));

    const decoys = (answer: string[]) => {
      const out: string[] = [];
      for (const c of [...answer.flatMap((a) => LOOK[a] ?? []), ...rowLetters]) {
        if (out.length === 2) break;
        if (known.has(c) && !answer.includes(c) && !out.includes(c)) out.push(c);
      }
      return out;
    };
    const builds: Build[] = vocab.map(([t, r, en, ko, koRead]) => {
      const answer = [...t];
      return { prompt: g(`${r} (${en})`, `${koRead} (${ko})`), answer, extras: decoys(answer) };
    });

    // Two words, one letter blanked in each: "か[?] · [?]お".
    const tpl: (string | null)[] = [];
    const ans: string[] = [];
    row.fill.forEach(([vi, ci], k) => {
      const chars = [...vocab[vi][0]];
      const pre = (k ? ' · ' : '') + chars.slice(0, ci).join('');
      if (pre) tpl.push(pre);
      tpl.push(null);
      ans.push(chars[ci]);
      const post = chars.slice(ci + 1).join('');
      if (post) tpl.push(post);
    });
    // merge neighbouring text pieces ("さ" + " · し" → "さ · し")
    const merged = tpl.reduce<(string | null)[]>((acc, x) => {
      const last = acc[acc.length - 1];
      if (x !== null && typeof last === 'string') acc[acc.length - 1] = last + x;
      else acc.push(x);
      return acc;
    }, []);
    const [f1, f2] = row.fill.map(([vi]) => vocab[vi]);

    const [l0, r0, k0] = letters[0];
    const [l1, r1, k1] = letters[1];
    const hello = script === 'hira' ? 'ひらがな' : 'カタカナ';
    const speaks: Speak[] = [
      { tokens: letters.map(([t]) => t), r: letters.map(([, r]) => r).join(' '), m: g('Read the whole row aloud', '한 줄을 소리 내어 읽어 보세요'), sep: ' ' },
      { tokens: [vocab[0][0], vocab[1][0]], r: `${vocab[0][1]} · ${vocab[1][1]}`, m: g(`${vocab[0][2]} · ${vocab[1][2]}`, `${vocab[0][3]} · ${vocab[1][3]}`), sep: ' ' },
    ];

    return {
      id: row.id,
      label: row.label,
      kana: true,
      title: row.title,
      chapterTitle: letters.map(([t]) => t).join(' '),
      words,
      listen,
      buildQ: script === 'hira' ? g('Spell it in hiragana:', '히라가나로 써 보세요:') : g('Spell it in katakana:', '가타카나로 써 보세요:'),
      builds,
      fillQ: g(`Complete the words: ${f1[1]} (${f1[2]}) · ${f2[1]} (${f2[2]})`, `단어를 완성하세요: ${f1[4]}(${f1[3]}) · ${f2[4]}(${f2[3]})`),
      fill: { tpl: merged, ans, distract: row.distract },
      bubble: { t: 'いっしょに よみましょう！', r: 'Issho ni yomimashō!', m: g("Let's read together!", '같이 읽어 봐요!') },
      dialogue: [
        { who: 'staff', t: `「${l0}」を よんで ください。`, r: `"${r0}" o yonde kudasai.`, m: g(`Please read "${l0}".`, `「${l0}」를 읽어 보세요.`) },
        { who: 'you', t: `${l0}！`, r: `${r0}!`, m: g(`"${r0}"!`, `'${k0}'!`) },
        { who: 'staff', t: `いいですね！つぎは「${l1}」。`, r: `Ii desu ne! Tsugi wa "${l1}".`, m: g(`Nice! Next, "${l1}".`, `좋아요! 다음은 「${l1}」.`) },
        { who: 'you', t: `${l1}！`, r: `${r1}!`, m: g(`"${r1}"!`, `'${k1}'!`) },
      ],
      q: g('Which letter did the teacher ask you to read first?', '선생님이 처음 읽어 달라고 한 글자는?'),
      speaks,
      notes: [
        { h: g(`This row (${hello})`, `이번 줄 (${hello})`), items: letters.map(([t, r, ko]) => N(t, r, ko)) },
        { h: g('Memory tips', '외우는 팁'), items: row.tips.map(([t, en, ko]) => N(t, en, ko)) },
        { h: g('Words you can read now', '이제 읽을 수 있는 단어'), items: [...(row.bonus ? [row.bonus] : []), ...vocab].map(([t, r, en, ko, kr]) => N(t, `${r} · ${en}`, `${kr} · ${ko}`)) },
      ],
    };
  });
}

/* ====================== Hiragana ====================== */
const HIRA: Row[] = [
  {
    id: 'hira1', label: 'Hiragana 1', title: g('Hiragana: the vowels あいうえお', '히라가나: 모음 あいうえお'),
    letters: [['あ', 'a', '아'], ['い', 'i', '이'], ['う', 'u', '우'], ['え', 'e', '에'], ['お', 'o', '오']],
    bonus: ['あい', 'ai', 'love', '사랑', '아이'],
    vocab: [
      ['あお', 'ao', 'blue', '파랑', '아오'], ['いえ', 'ie', 'house', '집', '이에'], ['うえ', 'ue', 'up, on top', '위', '우에'],
      ['あう', 'au', 'to meet', '만나다', '아우'], ['あい', 'ai', 'love', '사랑', '아이'], ['いいえ', 'iie', 'no', '아니요', '이이에'],
      ['おい', 'oi', 'nephew', '조카', '오이'],
    ],
    fill: [[4, 1], [2, 1]], distract: ['お', 'あ'],
    tips: [
      ['Every Japanese sound ends in one of these 5 vowels', 'a i u e o, always short and clear', '일본어 소리는 모두 이 5개 모음 중 하나로 끝나요. 짧고 또렷하게!'],
      ['あ vs お', 'あ has a cross at the top; お has a dot on the right', 'あ는 위에 십자, お는 오른쪽 위에 점'],
      ['い', 'Two short strokes, like the Korean ㅣㅣ', '짧은 두 획, 한글 ㅣㅣ처럼'],
      ['う', 'う is said with relaxed lips, between 우 and 으', 'う는 입술을 둥글게 내밀지 말고 우와 으 사이로'],
    ],
  },
  {
    id: 'hira2', label: 'Hiragana 2', title: g('Hiragana: か row (k)', '히라가나: か행 (k)'),
    letters: [['か', 'ka', '카'], ['き', 'ki', '키'], ['く', 'ku', '쿠'], ['け', 'ke', '케'], ['こ', 'ko', '코']],
    bonus: ['あき', 'aki', 'autumn', '가을', '아키'],
    vocab: [
      ['かお', 'kao', 'face', '얼굴', '카오'], ['あか', 'aka', 'red', '빨강', '아카'], ['えき', 'eki', 'station', '역', '에키'],
      ['こえ', 'koe', 'voice', '목소리', '코에'], ['いけ', 'ike', 'pond', '연못', '이케'], ['きく', 'kiku', 'to listen', '듣다', '키쿠'],
      ['かく', 'kaku', 'to write', '쓰다', '카쿠'], ['あき', 'aki', 'autumn', '가을', '아키'],
    ],
    fill: [[0, 1], [5, 0]], distract: ['こ', 'け'],
    tips: [
      ['か', 'At the start of a word, か sounds between 카 and 가', '단어 맨 앞의 か는 카와 가 사이 소리'],
      ['く', 'Looks like a beak: < (ku)', '새 부리 모양 < (쿠)'],
      ['こ', 'Two short lines, like こ = 코 with two nostrils', '짧은 두 줄: 콧구멍 두 개 → 코'],
      ['き vs さ', 'き has two bars; さ has one', 'き는 가로줄 두 개, さ는 하나'],
    ],
  },
  {
    id: 'hira3', label: 'Hiragana 3', title: g('Hiragana: さ row (s)', '히라가나: さ행 (s)'),
    letters: [['さ', 'sa', '사'], ['し', 'shi', '시'], ['す', 'su', '스'], ['せ', 'se', '세'], ['そ', 'so', '소']],
    bonus: ['すし', 'sushi', 'sushi', '초밥', '스시'],
    vocab: [
      ['あさ', 'asa', 'morning', '아침', '아사'], ['いす', 'isu', 'chair', '의자', '이스'], ['かさ', 'kasa', 'umbrella', '우산', '카사'],
      ['しお', 'shio', 'salt', '소금', '시오'], ['すき', 'suki', 'to like', '좋아하다', '스키'], ['そこ', 'soko', 'there', '거기', '소코'],
      ['せき', 'seki', 'seat', '자리', '세키'], ['あせ', 'ase', 'sweat', '땀', '아세'],
    ],
    fill: [[2, 1], [3, 0]], distract: ['き', 'す'],
    tips: [
      ['し = shi', 'Not "si": し is said like 시', 'si가 아니라 shi: 한국어 시와 같아요'],
      ['す', 'Like 스, with the vowel almost silent: すし ≈ 스시', '모음을 거의 빼고 스: すし ≈ 스시'],
      ['し', 'A fishing hook: し', '낚싯바늘 모양 し'],
    ],
  },
  {
    id: 'hira4', label: 'Hiragana 4', title: g('Hiragana: た row (t)', '히라가나: た행 (t)'),
    letters: [['た', 'ta', '타'], ['ち', 'chi', '치'], ['つ', 'tsu', '츠'], ['て', 'te', '테'], ['と', 'to', '토']],
    bonus: ['くつ', 'kutsu', 'shoes', '신발', '쿠츠'],
    vocab: [
      ['した', 'shita', 'under', '아래', '시타'], ['そと', 'soto', 'outside', '밖', '소토'], ['とけい', 'tokei', 'clock', '시계', '토케이'],
      ['ちかてつ', 'chikatetsu', 'subway', '지하철', '치카테츠'], ['くつ', 'kutsu', 'shoes', '신발', '쿠츠'], ['たかい', 'takai', 'expensive, high', '비싸다, 높다', '타카이'],
      ['あした', 'ashita', 'tomorrow', '내일', '아시타'], ['つくえ', 'tsukue', 'desk', '책상', '츠쿠에'],
    ],
    fill: [[6, 2], [4, 1]], distract: ['と', 'し'],
    tips: [
      ['ち = chi, つ = tsu', 'Two special sounds in this row: 치 and 츠', '이 줄의 특수 발음: ち는 치, つ는 츠'],
      ['し vs つ', 'し hooks down, つ curves sideways like a wave', 'し는 아래로 내려 갈고리, つ는 옆으로 누운 파도'],
      ['て', 'A hand reaching out: て also means "hand"', '손을 내민 모양: て는 "손"이라는 뜻도 있어요'],
    ],
  },
  {
    id: 'hira5', label: 'Hiragana 5', title: g('Hiragana: な row (n)', '히라가나: な행 (n)'),
    letters: [['な', 'na', '나'], ['に', 'ni', '니'], ['ぬ', 'nu', '누'], ['ね', 'ne', '네'], ['の', 'no', '노']],
    bonus: ['いぬ', 'inu', 'dog', '개', '이누'],
    vocab: [
      ['ねこ', 'neko', 'cat', '고양이', '네코'], ['なつ', 'natsu', 'summer', '여름', '나츠'], ['にく', 'niku', 'meat', '고기', '니쿠'],
      ['なに', 'nani', 'what', '무엇', '나니'], ['いぬ', 'inu', 'dog', '개', '이누'], ['おかね', 'okane', 'money', '돈', '오카네'],
      ['きのう', 'kinō', 'yesterday', '어제', '키노우'], ['あなた', 'anata', 'you', '당신', '아나타'],
    ],
    fill: [[0, 0], [4, 1]], distract: ['な', 'の'],
    tips: [
      ['の', 'One swirl, like the "no" sign 🚫', '한 번 빙글: 금지 표시 🚫 → no'],
      ['ぬ vs め', 'ぬ ends in a little loop; め does not', 'ぬ는 끝에 작은 고리, め는 고리 없음'],
      ['ね', 'ね also ends in a loop, like a cat\'s curled tail (ねこ)', 'ね도 끝이 고리: 고양이(ねこ) 꼬리처럼'],
    ],
  },
  {
    id: 'hira6', label: 'Hiragana 6', title: g('Hiragana: は row (h)', '히라가나: は행 (h)'),
    letters: [['は', 'ha', '하'], ['ひ', 'hi', '히'], ['ふ', 'fu', '후'], ['へ', 'he', '헤'], ['ほ', 'ho', '호']],
    bonus: ['はな', 'hana', 'flower', '꽃', '하나'],
    vocab: [
      ['ひと', 'hito', 'person', '사람', '히토'], ['ふね', 'fune', 'ship', '배', '후네'], ['ほし', 'hoshi', 'star', '별', '호시'],
      ['はし', 'hashi', 'chopsticks', '젓가락', '하시'], ['はな', 'hana', 'flower', '꽃', '하나'], ['ふたつ', 'futatsu', 'two (things)', '두 개', '후타츠'],
      ['ひこうき', 'hikōki', 'airplane', '비행기', '히코우키'], ['へそ', 'heso', 'belly button', '배꼽', '헤소'],
    ],
    fill: [[2, 0], [3, 0]], distract: ['ふ', 'ひ'],
    tips: [
      ['ふ = fu', 'Blow softly between your lips, between 후 and 푸', '입술 사이로 살짝 바람: 후와 푸 사이'],
      ['は vs ほ', 'ほ has one more line on top', 'ほ는 위에 가로줄이 하나 더'],
      ['ひ', 'A big smile: ひ → "hee hee"', '활짝 웃는 입 모양: ひ → 히히'],
      ['へ', 'A little mountain: へ', '작은 산 모양 へ'],
    ],
  },
  {
    id: 'hira7', label: 'Hiragana 7', title: g('Hiragana: ま row (m)', '히라가나: ま행 (m)'),
    letters: [['ま', 'ma', '마'], ['み', 'mi', '미'], ['む', 'mu', '무'], ['め', 'me', '메'], ['も', 'mo', '모']],
    bonus: ['うみ', 'umi', 'sea', '바다', '우미'],
    vocab: [
      ['あめ', 'ame', 'rain', '비', '아메'], ['むし', 'mushi', 'bug', '벌레', '무시'], ['もも', 'momo', 'peach', '복숭아', '모모'],
      ['みみ', 'mimi', 'ear', '귀', '미미'], ['うみ', 'umi', 'sea', '바다', '우미'], ['くま', 'kuma', 'bear', '곰', '쿠마'],
      ['あたま', 'atama', 'head', '머리', '아타마'], ['むすめ', 'musume', 'daughter', '딸', '무스메'],
    ],
    fill: [[0, 1], [1, 0]], distract: ['ぬ', 'も'],
    tips: [
      ['め', 'An eye with an eyelash: め also means "eye"', '속눈썹 달린 눈: め는 "눈"이라는 뜻도 있어요'],
      ['ま vs も', 'ま has a loop at the bottom; も is a fish hook with two bars', 'ま는 아래에 고리, も는 가로줄 두 개 달린 낚싯바늘'],
      ['む', 'A cow with horns says "moo": む', '뿔 달린 소가 "음매(moo)": む'],
    ],
  },
  {
    id: 'hira8', label: 'Hiragana 8', title: g('Hiragana: ら row (r)', '히라가나: ら행 (r)'),
    letters: [['ら', 'ra', '라'], ['り', 'ri', '리'], ['る', 'ru', '루'], ['れ', 're', '레'], ['ろ', 'ro', '로']],
    bonus: ['さくら', 'sakura', 'cherry blossom', '벚꽃', '사쿠라'],
    vocab: [
      ['くるま', 'kuruma', 'car', '자동차', '쿠루마'], ['りす', 'risu', 'squirrel', '다람쥐', '리스'], ['これ', 'kore', 'this', '이것', '코레'],
      ['しろ', 'shiro', 'white', '하얀색', '시로'], ['さくら', 'sakura', 'cherry blossom', '벚꽃', '사쿠라'], ['そら', 'sora', 'sky', '하늘', '소라'],
      ['はる', 'haru', 'spring', '봄', '하루'], ['くすり', 'kusuri', 'medicine', '약', '쿠스리'], ['ふろ', 'furo', 'bath', '목욕', '후로'],
    ],
    fill: [[6, 1], [3, 1]], distract: ['れ', 'ら'],
    tips: [
      ['Japanese r', 'A light tap of the tongue, close to the Korean ㄹ in 라디오', '혀끝으로 가볍게 튕기는 소리, 한국어 ㄹ과 거의 같아요'],
      ['る vs ろ', 'る has a loop at the bottom; ろ does not', 'る는 아래에 고리, ろ는 고리 없음'],
      ['ね · れ · わ', 'Same left side; the right side ends in a loop (ね), a kick (れ) or a curve (わ)', '왼쪽은 같고 오른쪽 끝이 고리(ね), 튕김(れ), 둥근 곡선(わ)'],
    ],
  },
  {
    id: 'hira9', label: 'Hiragana 9', title: g('Hiragana: や · わ rows and ん', '히라가나: や행 · わ행 · ん'),
    letters: [['や', 'ya', '야'], ['ゆ', 'yu', '유'], ['よ', 'yo', '요'], ['わ', 'wa', '와'], ['を', 'o (wo)', '오'], ['ん', 'n', '응']],
    vocab: [
      ['やま', 'yama', 'mountain', '산', '야마'], ['ゆき', 'yuki', 'snow', '눈 (내리는 눈)', '유키'], ['わたし', 'watashi', 'I, me', '나, 저', '와타시'],
      ['ほん', 'hon', 'book', '책', '혼'], ['よる', 'yoru', 'night', '밤', '요루'], ['ゆめ', 'yume', 'dream', '꿈', '유메'],
      ['にほん', 'nihon', 'Japan', '일본', '니혼'], ['へや', 'heya', 'room', '방', '헤야'], ['かわ', 'kawa', 'river', '강', '카와'],
      ['ほんをよむ', 'hon o yomu', 'to read a book', '책을 읽다', '혼오요무'],
    ],
    fill: [[5, 0], [6, 2]], distract: ['よ', 'を'],
    tips: [
      ['を', 'Said "o", only used as the object marker: ほんを よむ (read a book)', '"오"로 읽고, 목적격 조사(~을/를)로만 써요: ほんを よむ'],
      ['ん', 'Never starts a word. Sounds like ㄴ, ㅁ or ㅇ depending on the next sound', '단어 맨 앞에 오지 않아요. 뒤 소리에 따라 ㄴ·ㅁ·ㅇ처럼 들려요'],
      ['ん vs そ (later: ン vs ソ)', 'ん looks like a handwritten n', 'ん은 필기체 n 모양'],
    ],
  },
  {
    id: 'hira10', label: 'Hiragana 10', title: g('Hiragana: ゛ and ゜ (g z d b p)', '히라가나: 탁음 ゛와 반탁음 ゜'),
    letters: [['が', 'ga', '가'], ['ざ', 'za', '자'], ['だ', 'da', '다'], ['ば', 'ba', '바'], ['ぱ', 'pa', '파']],
    bonus: ['ありがとう', 'arigatō', 'thank you', '고마워요', '아리가토-'],
    vocab: [
      ['かぎ', 'kagi', 'key', '열쇠', '카기'], ['かぜ', 'kaze', 'wind', '바람', '카제'], ['でんわ', 'denwa', 'phone', '전화', '뎅와'],
      ['ごはん', 'gohan', 'rice, meal', '밥', '고항'], ['ぶた', 'buta', 'pig', '돼지', '부타'], ['ひだり', 'hidari', 'left', '왼쪽', '히다리'],
      ['ばら', 'bara', 'rose', '장미', '바라'], ['えんぴつ', 'enpitsu', 'pencil', '연필', '엔피츠'], ['ありがとう', 'arigatō', 'thank you', '고마워요', '아리가토-'],
    ],
    fill: [[0, 1], [4, 0]], distract: ['き', 'ふ'],
    tips: [
      ['゛ (two dots) makes the sound "muddy"', 'か→が (ga) · さ→ざ (za) · た→だ (da) · は→ば (ba)', '점 두 개(゛)는 탁한 소리: か→が · さ→ざ · た→だ · は→ば'],
      ['゜ (small circle) only goes on the は row', 'は→ぱ (pa) · ひ→ぴ (pi) · ふ→ぷ (pu)', '동그라미(゜)는 は행에만: は→ぱ · ひ→ぴ · ふ→ぷ'],
      ['Full rows', 'が ぎ ぐ げ ご · ざ じ ず ぜ ぞ · だ ぢ づ で ど · ば び ぶ べ ぼ · ぱ ぴ ぷ ぺ ぽ', 'が ぎ ぐ げ ご · ざ じ ず ぜ ぞ · だ ぢ づ で ど · ば び ぶ べ ぼ · ぱ ぴ ぷ ぺ ぽ'],
      ['じ = ji', 'ざ じ ず ぜ ぞ = za ji zu ze zo', 'じ는 "지"'],
    ],
  },
  {
    id: 'hira11', label: 'Hiragana 11', title: g('Hiragana: small ゃ ゅ ょ (kya, sha, cho)', '히라가나: 작은 ゃ ゅ ょ (캬, 샤, 쵸)'),
    letters: [['きゃ', 'kya', '캬'], ['しゃ', 'sha', '샤'], ['ちゃ', 'cha', '차'], ['きょ', 'kyo', '쿄'], ['しゅ', 'shu', '슈']],
    bonus: ['おちゃ', 'ocha', 'green tea', '녹차', '오차'],
    vocab: [
      ['でんしゃ', 'densha', 'train', '전철', '덴샤'], ['きょう', 'kyō', 'today', '오늘', '쿄-'], ['しゃしん', 'shashin', 'photo', '사진', '샤신'],
      ['おちゃ', 'ocha', 'green tea', '녹차', '오차'], ['ちゃわん', 'chawan', 'rice bowl', '밥공기', '차왕'], ['きゅう', 'kyū', 'nine', '9, 아홉', '큐-'],
      ['としょかん', 'toshokan', 'library', '도서관', '토쇼캉'], ['じゅう', 'jū', 'ten', '10, 열', '쥬-'], ['びょういん', 'byōin', 'hospital', '병원', '뵤-잉'],
    ],
    fill: [[0, 3], [1, 1]], distract: ['や', 'よ'],
    tips: [
      ['Small ゃ ゅ ょ join the letter before into ONE beat', 'き + ゃ = きゃ (kya) · し + ゅ = しゅ (shu) · ち + ょ = ちょ (cho)', '작은 ゃ ゅ ょ는 앞 글자와 합쳐 한 박: き+ゃ=きゃ · し+ゅ=しゅ · ち+ょ=ちょ'],
      ['Big vs small changes the word', 'びょういん (byōin) hospital ≠ びよういん (biyōin) beauty salon', '크기가 다르면 다른 단어: びょういん 병원 ≠ びよういん 미용실'],
      ['All combinations', 'きゃ きゅ きょ · しゃ しゅ しょ · ちゃ ちゅ ちょ · にゃ · ひゃ · みゃ · りゃ · ぎゃ · じゃ · びゃ · ぴゃ', 'い단 글자(き し ち に ひ み り…) + ゃ ゅ ょ'],
    ],
  },
];

/* ====================== Katakana ====================== */
const KATA: Row[] = [
  {
    id: 'kata1', label: 'Katakana 1', title: g('Katakana: the vowels アイウエオ', '가타카나: 모음 アイウエオ'),
    letters: [['ア', 'a', '아'], ['イ', 'i', '이'], ['ウ', 'u', '우'], ['エ', 'e', '에'], ['オ', 'o', '오']],
    bonus: ['ウエア', 'uea', 'sportswear', '(운동복 같은) 옷, 웨어', '우에아'],
    vocab: [
      ['アオ', 'ao', 'blue (あお)', '파랑 (あお)', '아오'], ['イエ', 'ie', 'house (いえ)', '집 (いえ)', '이에'], ['ウエ', 'ue', 'on top (うえ)', '위 (うえ)', '우에'],
      ['アイ', 'ai', 'love (あい)', '사랑 (あい)', '아이'], ['アウ', 'au', 'to meet (あう)', '만나다 (あう)', '아우'], ['イイエ', 'iie', 'no (いいえ)', '아니요 (いいえ)', '이이에'],
    ],
    fill: [[0, 1], [1, 0]], distract: ['ア', 'ウ'],
    tips: [
      ['What is katakana for?', 'Same sounds as hiragana, used for foreign words: コーヒー (coffee), ホテル (hotel)', '히라가나와 소리는 같고, 외래어에 써요: コーヒー(커피), ホテル(호텔)'],
      ['Straight lines', 'Katakana is sharp and angular; hiragana is round', '가타카나는 각지고, 히라가나는 둥글어요'],
      ['イ vs い, エ vs え', 'Some look like their hiragana: イ ≈ い', '히라가나와 닮은 글자도 있어요: イ ≈ い'],
    ],
  },
  {
    id: 'kata2', label: 'Katakana 2', title: g('Katakana: カ row (k)', '가타카나: カ행 (k)'),
    letters: [['カ', 'ka', '카'], ['キ', 'ki', '키'], ['ク', 'ku', '쿠'], ['ケ', 'ke', '케'], ['コ', 'ko', '코']],
    bonus: ['ココア', 'kokoa', 'cocoa', '코코아', '코코아'],
    vocab: [
      ['ココア', 'kokoa', 'cocoa', '코코아', '코코아'], ['カカオ', 'kakao', 'cacao', '카카오', '카카오'], ['ケア', 'kea', 'care', '케어, 관리', '케아'],
      ['エコ', 'eko', 'eco-friendly', '친환경', '에코'], ['カオ', 'kao', 'face (かお)', '얼굴 (かお)', '카오'], ['アキ', 'aki', 'autumn (あき)', '가을 (あき)', '아키'],
    ],
    fill: [[0, 0], [2, 0]], distract: ['ク', 'キ'],
    tips: [
      ['カ ≈ か, キ ≈ き', 'Almost the same as hiragana, just sharper', '히라가나와 거의 같고 더 각졌어요'],
      ['コ', 'A box missing one side', '한쪽이 열린 네모'],
      ['ク vs ケ', 'ケ has a long line sticking out to the right', 'ケ는 오른쪽으로 긴 가로줄'],
    ],
  },
  {
    id: 'kata3', label: 'Katakana 3', title: g('Katakana: サ row (s) and ー', '가타카나: サ행 (s)과 장음 ー'),
    letters: [['サ', 'sa', '사'], ['シ', 'shi', '시'], ['ス', 'su', '스'], ['セ', 'se', '세'], ['ソ', 'so', '소']],
    bonus: ['アイス', 'aisu', 'ice cream', '아이스크림', '아이스'],
    vocab: [
      ['スキー', 'sukī', 'skiing', '스키', '스키-'], ['ソース', 'sōsu', 'sauce', '소스', '소-스'], ['シーソー', 'shīsō', 'seesaw', '시소', '시-소-'],
      ['ケーキ', 'kēki', 'cake', '케이크', '케-키'], ['アイス', 'aisu', 'ice cream', '아이스크림', '아이스'], ['サーカス', 'sākasu', 'circus', '서커스', '사-카스'],
      ['キス', 'kisu', 'kiss', '키스', '키스'], ['ケース', 'kēsu', 'case', '케이스', '케-스'],
    ],
    fill: [[1, 0], [2, 0]], distract: ['ス', 'セ'],
    tips: [
      ['ー makes the vowel before it long', 'スキー = su-ki-i (3 beats) · ソース = so-o-su', 'ー는 앞 모음을 한 박 더 길게: スキー = 스키이(3박)'],
      ['シ', 'Two dots on the LEFT, the last stroke sweeps UP', '점 두 개가 왼쪽에, 마지막 획은 아래에서 위로'],
      ['ソ', 'One dot, the long stroke falls DOWN from the top', '점 하나, 긴 획은 위에서 아래로'],
    ],
  },
  {
    id: 'kata4', label: 'Katakana 4', title: g('Katakana: タ row (t)', '가타카나: タ행 (t)'),
    letters: [['タ', 'ta', '타'], ['チ', 'chi', '치'], ['ツ', 'tsu', '츠'], ['テ', 'te', '테'], ['ト', 'to', '토']],
    bonus: ['テスト', 'tesuto', 'test', '시험, 테스트', '테스토'],
    vocab: [
      ['タクシー', 'takushī', 'taxi', '택시', '타쿠시-'], ['スーツ', 'sūtsu', 'suit', '정장', '스-츠'], ['トースト', 'tōsuto', 'toast', '토스트', '토-스토'],
      ['セーター', 'sētā', 'sweater', '스웨터', '세-타-'], ['テスト', 'tesuto', 'test', '시험', '테스토'], ['ツアー', 'tsuā', 'tour', '투어', '츠아-'],
      ['ステーキ', 'sutēki', 'steak', '스테이크', '스테-키'],
    ],
    fill: [[1, 2], [3, 2]], distract: ['シ', 'ク'],
    tips: [
      ['シ vs ツ', 'ツ has both dots on TOP and the last stroke falls DOWN; シ has them on the left and sweeps UP', 'ツ는 점이 위에 있고 마지막 획이 아래로, シ는 점이 왼쪽에 있고 위로'],
      ['ク vs タ', 'タ = ク with one more stroke inside', 'タ는 ク 안에 획이 하나 더'],
      ['ト', 'A signpost: ト (to)', '이정표 모양 ト'],
    ],
  },
  {
    id: 'kata5', label: 'Katakana 5', title: g('Katakana: ナ row (n)', '가타카나: ナ행 (n)'),
    letters: [['ナ', 'na', '나'], ['ニ', 'ni', '니'], ['ヌ', 'nu', '누'], ['ネ', 'ne', '네'], ['ノ', 'no', '노']],
    bonus: ['テニス', 'tenisu', 'tennis', '테니스', '테니스'],
    vocab: [
      ['ネクタイ', 'nekutai', 'necktie', '넥타이', '네쿠타이'], ['カヌー', 'kanū', 'canoe', '카누', '카누-'], ['ノート', 'nōto', 'notebook', '공책, 노트', '노-토'],
      ['ツナ', 'tsuna', 'tuna', '참치', '츠나'], ['テニス', 'tenisu', 'tennis', '테니스', '테니스'], ['ナイス', 'naisu', 'nice', '나이스', '나이스'],
    ],
    fill: [[2, 0], [3, 1]], distract: ['ヌ', 'ネ'],
    tips: [
      ['ニ', 'Two lines, just like the number 二 (two)', '가로줄 두 개: 숫자 二와 같은 모양'],
      ['ヌ vs ス', 'ヌ has an extra little stroke across', 'ヌ는 가운데를 가로지르는 짧은 획이 하나 더'],
      ['ノ', 'One single slash', '한 번 긋는 사선 하나'],
    ],
  },
  {
    id: 'kata6', label: 'Katakana 6', title: g('Katakana: ハ row (h)', '가타카나: ハ행 (h)'),
    letters: [['ハ', 'ha', '하'], ['ヒ', 'hi', '히'], ['フ', 'fu', '후'], ['ヘ', 'he', '헤'], ['ホ', 'ho', '호']],
    bonus: ['コーヒー', 'kōhī', 'coffee', '커피', '코-히-'],
    vocab: [
      ['ハート', 'hāto', 'heart', '하트', '하-토'], ['ヘア', 'hea', 'hair', '헤어', '헤아'], ['ホース', 'hōsu', 'hose', '호스', '호-스'],
      ['ヒーター', 'hītā', 'heater', '히터', '히-타-'], ['コーヒー', 'kōhī', 'coffee', '커피', '코-히-'], ['ソフト', 'sofuto', 'soft', '소프트, 부드러운', '소후토'],
    ],
    fill: [[0, 0], [5, 1]], distract: ['ホ', 'ヒ'],
    tips: [
      ['ヘ = へ', 'The same in hiragana and katakana', '히라가나와 가타카나가 똑같아요'],
      ['ハ', 'Two lines spreading like a laugh: ha!', '양쪽으로 벌어진 두 획: 하하!'],
      ['ホ', 'A cross with two legs, like ほ', 'ほ처럼 십자에 다리 두 개'],
    ],
  },
  {
    id: 'kata7', label: 'Katakana 7', title: g('Katakana: マ row (m)', '가타카나: マ행 (m)'),
    letters: [['マ', 'ma', '마'], ['ミ', 'mi', '미'], ['ム', 'mu', '무'], ['メ', 'me', '메'], ['モ', 'mo', '모']],
    bonus: ['メモ', 'memo', 'memo, note', '메모', '메모'],
    vocab: [
      ['ハム', 'hamu', 'ham', '햄', '하무'], ['マスク', 'masuku', 'face mask', '마스크', '마스쿠'], ['タイム', 'taimu', 'time', '타임, 시간', '타이무'],
      ['チーム', 'chīmu', 'team', '팀', '치-무'], ['メモ', 'memo', 'memo', '메모', '메모'], ['ミス', 'misu', 'mistake', '실수', '미스'],
      ['ホーム', 'hōmu', 'home, platform', '홈, 승강장', '호-무'],
    ],
    fill: [[1, 0], [4, 1]], distract: ['ア', 'ム'],
    tips: [
      ['ミ', 'Three lines, like 三 (three) slanted', '비스듬한 세 줄: 三(셋)처럼'],
      ['マ vs ア', 'マ is closed at the bottom; ア has a tail going down-left', 'マ는 아래가 닫혀 있고, ア는 왼쪽 아래로 꼬리'],
      ['メ vs ノ', 'メ = ノ with a short stroke crossing it', 'メ는 ノ에 짧은 획이 X자로 교차'],
    ],
  },
  {
    id: 'kata8', label: 'Katakana 8', title: g('Katakana: ラ row (r)', '가타카나: ラ행 (r)'),
    letters: [['ラ', 'ra', '라'], ['リ', 'ri', '리'], ['ル', 'ru', '루'], ['レ', 're', '레'], ['ロ', 'ro', '로']],
    bonus: ['ホテル', 'hoteru', 'hotel', '호텔', '호테루'],
    vocab: [
      ['カメラ', 'kamera', 'camera', '카메라', '카메라'], ['トイレ', 'toire', 'restroom', '화장실', '토이레'], ['クラス', 'kurasu', 'class', '반, 클래스', '쿠라스'],
      ['ミルク', 'miruku', 'milk', '우유', '미루쿠'], ['ホテル', 'hoteru', 'hotel', '호텔', '호테루'], ['ルール', 'rūru', 'rule', '규칙', '루-루'],
      ['アメリカ', 'amerika', 'America', '미국', '아메리카'],
    ],
    fill: [[1, 2], [3, 1]], distract: ['ロ', 'ラ'],
    tips: [
      ['リ ≈ り', 'Almost the same as hiragana', '히라가나 り와 거의 같아요'],
      ['ロ', 'A square, like the Korean ㅁ', '네모, 한글 ㅁ처럼'],
      ['ル vs レ', 'ル has two legs; レ is one stroke with a kick', 'ル는 다리 두 개, レ는 한 획에 끝을 튕김'],
    ],
  },
  {
    id: 'kata9', label: 'Katakana 9', title: g('Katakana: ヤ · ワ rows and ン', '가타카나: ヤ행 · ワ행 · ン'),
    letters: [['ヤ', 'ya', '야'], ['ユ', 'yu', '유'], ['ヨ', 'yo', '요'], ['ワ', 'wa', '와'], ['ヲ', 'o (wo)', '오'], ['ン', 'n', '응']],
    vocab: [
      ['ラーメン', 'rāmen', 'ramen', '라면', '라-멘'], ['ワイン', 'wain', 'wine', '와인', '와인'], ['メロン', 'meron', 'melon', '멜론', '메론'],
      ['ヨーヨー', 'yōyō', 'yo-yo', '요요', '요-요-'], ['レモン', 'remon', 'lemon', '레몬', '레몬'], ['コイン', 'koin', 'coin', '동전', '코인'],
      ['ユーロ', 'yūro', 'euro', '유로', '유-로'],
    ],
    fill: [[1, 2], [3, 0]], distract: ['ソ', 'ユ'],
    tips: [
      ['ン vs ソ', 'ン: the long stroke sweeps UP from the bottom-left. ソ: it falls DOWN from the top', 'ン은 왼쪽 아래에서 위로 쓸어 올리고, ソ는 위에서 아래로 내려와요'],
      ['ユ vs コ vs ヨ', 'ユ opens to the left with a long base; ヨ has three bars', 'ユ는 왼쪽이 열리고 아랫줄이 길어요, ヨ는 가로줄 세 개'],
      ['ヲ', 'Almost never used in real words; you will mostly see を', '실제 단어엔 거의 안 써요. 보통은 히라가나 を를 봐요'],
    ],
  },
  {
    id: 'kata10', label: 'Katakana 10', title: g('Katakana: ゛ and ゜ (g z d b p)', '가타카나: 탁음 ゛와 반탁음 ゜'),
    letters: [['ガ', 'ga', '가'], ['ザ', 'za', '자'], ['ダ', 'da', '다'], ['バ', 'ba', '바'], ['パ', 'pa', '파']],
    bonus: ['パン', 'pan', 'bread', '빵', '팡'],
    vocab: [
      ['ゲーム', 'gēmu', 'game', '게임', '게-무'], ['バス', 'basu', 'bus', '버스', '바스'], ['ドア', 'doa', 'door', '문', '도아'],
      ['ビール', 'bīru', 'beer', '맥주', '비-루'], ['パン', 'pan', 'bread', '빵', '팡'], ['ペン', 'pen', 'pen', '펜', '펜'],
      ['デパート', 'depāto', 'department store', '백화점', '데파-토'], ['ラジオ', 'rajio', 'radio', '라디오', '라지오'],
    ],
    fill: [[1, 0], [5, 0]], distract: ['パ', 'ベ'],
    tips: [
      ['Same marks as hiragana', 'カ→ガ · サ→ザ · タ→ダ · ハ→バ→パ', '히라가나와 같은 규칙: カ→ガ · サ→ザ · タ→ダ · ハ→バ→パ'],
      ['Small ャ ュ ョ and ッ work the same way', 'シャツ (shirt) · ジュース (juice) · ベッド (bed)', '작은 ャ ュ ョ와 ッ도 히라가나와 같아요: シャツ · ジュース · ベッド'],
      ['Next: Basics', 'You can now read every letter. Basics 1–3 practise reading whole words and sentences', '이제 모든 글자를 읽을 수 있어요. Basics 1–3에서 단어와 문장 읽기를 연습해요'],
    ],
  },
];

export const JA_KANA: Unit[] = [...kanaUnits(HIRA, 'hira'), ...kanaUnits(KATA, 'kata')];
