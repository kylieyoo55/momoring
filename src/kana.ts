// The letters course (hiragana, then katakana) that a beginner in Japanese takes before the first conversation lesson.
// Lessons teach about five letters each and repeat them until they are answered right; every letter then comes back
// for review after 1, 3, 7, 14 and 30 days. Look-alikes, sound rules and drill words follow docs/hiragana-katakana-… and docs/japanese-kana-….
import type { G } from './content';
import { moras, toHiragana, toRomaji } from './romaji';

const g = (ko: string, en: string): G => ({ ko, en });

/* ---------- letters ---------- */
// letter:romaji:Korean sound
const SOUNDS = `あ:a:아 い:i:이 う:u:우 え:e:에 お:o:오 か:ka:카 き:ki:키 く:ku:쿠 け:ke:케 こ:ko:코 さ:sa:사 し:shi:시 す:su:스 せ:se:세 そ:so:소
た:ta:타 ち:chi:치 つ:tsu:츠 て:te:테 と:to:토 な:na:나 に:ni:니 ぬ:nu:누 ね:ne:네 の:no:노 は:ha:하 ひ:hi:히 ふ:fu:후 へ:he:헤 ほ:ho:호
ま:ma:마 み:mi:미 む:mu:무 め:me:메 も:mo:모 や:ya:야 ゆ:yu:유 よ:yo:요 ら:ra:라 り:ri:리 る:ru:루 れ:re:레 ろ:ro:로 わ:wa:와 を:o:오 ん:n:응
が:ga:가 ぎ:gi:기 ぐ:gu:구 げ:ge:게 ご:go:고 ざ:za:자 じ:ji:지 ず:zu:즈 ぜ:ze:제 ぞ:zo:조 だ:da:다 ぢ:ji:지 づ:zu:즈 で:de:데 ど:do:도
ば:ba:바 び:bi:비 ぶ:bu:부 べ:be:베 ぼ:bo:보 ぱ:pa:파 ぴ:pi:피 ぷ:pu:푸 ぺ:pe:페 ぽ:po:포
きゃ:kya:캬 きゅ:kyu:큐 きょ:kyo:쿄 しゃ:sha:샤 しゅ:shu:슈 しょ:sho:쇼 ちゃ:cha:차 ちゅ:chu:추 ちょ:cho:초 にゃ:nya:냐 にゅ:nyu:뉴 にょ:nyo:뇨
ひゃ:hya:햐 ひゅ:hyu:휴 ひょ:hyo:효 みゃ:mya:먀 みゅ:myu:뮤 みょ:myo:묘 りゃ:rya:랴 りゅ:ryu:류 りょ:ryo:료 ぎゃ:gya:갸 ぎゅ:gyu:규 ぎょ:gyo:교
じゃ:ja:자 じゅ:ju:주 じょ:jo:조 びゃ:bya:뱌 びゅ:byu:뷰 びょ:byo:뵤 ぴゃ:pya:퍄 ぴゅ:pyu:퓨 ぴょ:pyo:표
ふぁ:fa:파 ふぃ:fi:피 ふぇ:fe:페 ふぉ:fo:포 てぃ:ti:티 でぃ:di:디 うぃ:wi:위 うぇ:we:웨 しぇ:she:셰 ちぇ:che:체`;
const SOUND: Record<string, [string, string]> = Object.fromEntries(SOUNDS.split(/\s+/).map((x) => { const [k, r, ko] = x.split(':'); return [k, [r, ko]]; }));

export const isKata = (s: string) => /[\u30a1-\u30fa]/.test(s);
const toKata = (s: string) => s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
export const romajiOf = (l: string) => SOUND[toHiragana(l)][0];
/** "ka · 카" for Korean speakers, "ka" for the others. */
export const soundOf = (l: string, nl: 'ko' | 'en') => (nl === 'ko' ? `${romajiOf(l)} · ${SOUND[toHiragana(l)][1]}` : romajiOf(l));
/** What the voice reads for one letter: a lone は or へ would be read as the particle, and を ぢ づ share a sound with another letter. */
export const voiceOf = (l: string) => ({ ヲ: 'オ', ヂ: 'ジ', ヅ: 'ズ' })[toKata(l)] ?? toKata(l);

/** What to look at to remember a letter. Built letters (が, きゃ) are explained by the rule card of their lesson. */
const TIPS: Record<string, [string, string]> = {
  あ: ['십자 아래에 둥근 고리가 있어요', 'A cross with a round loop below'], い: ['짧은 줄 두 개가 나란히 있어요', 'Two short lines side by side'],
  う: ['점 아래에 귀처럼 굽은 선', 'A dot over an ear-shaped curve'], え: ['점 아래에 Z를 쓰고 물결로 끝나요', 'A dot over a Z that ends in a wave'],
  お: ['あ와 비슷하지만 오른쪽 위에 점이 있어요', 'Like あ, but with a dot at the top right'],
  か: ['꺾인 선에 짧은 줄, 오른쪽 위에 점이 있어요', 'A bent hook with a dot on the right'], き: ['가로줄 두 개. 열쇠(key) 모양이에요', 'Two bars: it looks like a key'],
  く: ['꺾쇠 < 하나예요', 'Just one angle: <'], け: ['왼쪽에 세로줄, 오른쪽에 십자', 'A line on the left, a cross on the right'], こ: ['가로줄 위아래 두 개', 'Two bars, one above the other'],
  さ: ['き에서 가로줄이 하나 줄었어요', 'Like き with one bar fewer'], し: ['낚싯바늘처럼 아래에서 올라가요', 'A fish hook curving up'],
  す: ['가로줄 아래로 고리를 한 번 돌아요', 'A bar and a line with one loop'], せ: ['긴 가로줄에 세로줄 두 개', 'One long bar crossed by two lines'], そ: ['지그재그로 한 번에 그려요', 'One zigzag line'],
  た: ['왼쪽은 십자, 오른쪽은 작은 こ', 'A cross on the left, a small こ on the right'], ち: ['숫자 5와 비슷해요. さ와 방향이 반대예요', 'Looks like a 5, the mirror of さ'],
  つ: ['파도(tsunami)처럼 한 번에 굽어요', 'One wave, as in tsunami'], て: ['가로로 가다가 아래로 굽어요', 'Goes across, then curves back down'], と: ['굽은 선 위에 짧은 줄이 꽂혀 있어요', 'A short line stuck in a curve'],
  な: ['십자, 점, 아래에 고리', 'A cross, a dot and a loop at the bottom'], に: ['왼쪽 세로줄 옆에 작은 こ', 'A line with a small こ beside it'],
  ぬ: ['め 끝에 고리가 하나 더 있어요', 'め with an extra loop at the end'], ね: ['끝이 고리로 말려요. 고양이(ねこ) 꼬리!', 'Ends in a loop: the tail of a cat (ねこ)'], の: ['한 바퀴 도는 달팽이', 'One swirl, like a snail'],
  は: ['가로줄이 하나, 아래에 고리', 'One bar and a loop at the bottom'], ひ: ['크게 웃는 입 (히히)', 'A big smile: hee hee'], ふ: ['가운데 굽은 선, 양옆에 점', 'A curve with a dot on each side'],
  へ: ['낮은 산 하나', 'One low hill'], ほ: ['は 위에 가로줄이 하나 더 있어요', 'は with one more bar on top'],
  ま: ['가로줄 두 개에 아래 고리', 'Two bars and a loop at the bottom'], み: ['숫자 21을 이어 쓴 모양', 'Looks like 21 written in one go'], む: ['왼쪽에 고리, 오른쪽 위에 점', 'A loop on the left, a dot at the top right'],
  め: ['ぬ와 비슷하지만 끝에 고리가 없어요', 'Like ぬ, but with no loop at the end'], も: ['し에 가로줄 두 개. 낚싯바늘에 지렁이가 두 마리', 'し with two bars: a hook with two worms'],
  や: ['뿔 달린 야크(yak)처럼 생겼어요', 'Like the horns of a yak'], ゆ: ['물고기처럼 둥글고 가운데 세로줄이 있어요', 'Round like a fish, with a line through it'], よ: ['세로줄 끝에 고리, 오른쪽에 짧은 줄', 'A line ending in a loop, with a short bar'],
  ら: ['점 아래에 숫자 5의 아랫부분', 'A dot over the lower half of a 5'], り: ['세로줄 두 개. 오른쪽이 길어요', 'Two lines, the right one longer'], る: ['끝에 고리가 있어요. ろ와 달라요', 'Ends in a loop, unlike ろ'],
  れ: ['끝이 바깥으로 휘어요', 'The end flicks outwards'], ろ: ['고리 없이 숫자 3처럼 끝나요', 'No loop: ends like a 3'], わ: ['끝이 안으로 둥글게 끝나요', 'Ends in a round curve inwards'],
  を: ['"~을/를"로만 써요. 소리는 お와 같아요', 'Only used as the object particle; sounds like お'], ん: ['알파벳 n을 흘려 쓴 모양. 받침 ㄴ, ㅇ 소리예요', 'Like a handwritten n'],
  ア: ['가로로 꺾인 선 아래에 삐침', 'A bent bar with a stroke below'], イ: ['사람 인(人) 변처럼 기대선 두 줄', 'Two lines leaning on each other'], ウ: ['う에 지붕을 씌운 모양', 'う with a roof on'],
  エ: ['영어 대문자 I를 넓게 쓴 모양', 'A wide capital I'], オ: ['십자에 왼쪽 아래로 삐침', 'A cross with a stroke to the lower left'],
  カ: ['か에서 점만 뺐어요', 'か without the dot'], キ: ['き의 윗부분만 남았어요', 'The top half of き'], ク: ['짧은 선 옆에 긴 삐침. ケ보다 획이 적어요', 'A short stroke and a long slant'], ケ: ['가로줄이 오른쪽 밖으로 나가요', 'The bar sticks out to the right'], コ: ['오른쪽이 막힌 ㄷ 모양', 'A box open on the left'],
  サ: ['가로줄 하나에 세로줄 두 개', 'One bar crossed by two lines'], シ: ['점 두 개가 왼쪽에 세로로 쌓여요. 긴 선은 아래에서 위로', 'Dots stacked on the left; the long line sweeps up'], ス: ['한글 "ㅈ"과 비슷해요', 'A 7 with a leg'], セ: ['せ에서 세로줄 하나를 뺐어요', 'せ with one line fewer'], ソ: ['긴 선이 위에서 아래로 내려와요', 'The long line drops from the top'],
  タ: ['ク 안에 점이 하나 있어요', 'ク with a stroke inside'], チ: ['천(千)처럼 위가 삐쳐 있어요', 'A cross with a slanted top'], ツ: ['점 두 개가 위에 가로로 나란해요. 긴 선은 위에서 아래로', 'Dots side by side on top; the long line drops down'], テ: ['전봇대처럼 가로줄이 두 개', 'Two bars, like a telephone pole'], ト: ['세로줄 오른쪽에 점. 한글 "ㅏ"와 비슷해요', 'A line with a short branch on the right'],
  ナ: ['십자인데 아래가 왼쪽으로 휘어요', 'A cross whose foot bends left'], ニ: ['가로줄 두 개. 숫자 2(二)', 'Two bars: the kanji for 2'], ヌ: ['ス에 삐침이 하나 더 있어요', 'ス with a crossing stroke'], ネ: ['점, 꺾인 선, 양옆 다리', 'A dot, a bend and two legs'], ノ: ['비스듬한 줄 하나', 'One slanted line'],
  ハ: ['숫자 8(八). 양쪽으로 벌어져요', 'Two lines spreading apart'], ヒ: ['숟가락 모양', 'Like a spoon'], フ: ['꺾인 선 하나뿐이에요', 'Just one bent line'], ヘ: ['히라가나 へ와 같아요', 'The same as hiragana へ'], ホ: ['십자 양옆에 점', 'A cross with a stroke on each side'],
  マ: ['꺾인 선 끝에 짧은 점', 'A bend ending in a short stroke'], ミ: ['비스듬한 줄 세 개', 'Three slanted lines'], ム: ['세모처럼 생겼어요', 'Like a triangle'], メ: ['X 모양', 'An X'], モ: ['も에서 둥근 부분이 각졌어요', 'も with straight lines'],
  ヤ: ['や에서 점을 뺐어요', 'や without the dot'], ユ: ['コ의 아래 줄이 길게 나가요', 'コ with a long lower bar'], ヨ: ['알파벳 E를 뒤집었어요', 'A backwards E'],
  ラ: ['フ 위에 가로줄 하나', 'フ with a bar on top'], リ: ['り와 거의 같아요', 'Nearly the same as り'], ル: ['다리 두 개. 오른쪽이 위로 올라가요', 'Two legs, the right one flicks up'], レ: ['체크 표시처럼 올라가요', 'Like a tick mark'], ロ: ['네모. 한글 "ㅁ"과 같아요', 'A square'],
  ワ: ['フ 왼쪽에 짧은 벽이 있어요', 'フ with a short wall on the left'], ヲ: ['フ에 가로줄이 하나 더 있어요. 거의 안 써요', 'フ with another bar; rarely used'], ン: ['점은 하나. 긴 선은 아래에서 위로 올라가요', 'One dot; the long line sweeps up'],
};
export const tipOf = (l: string, nl: 'ko' | 'en') => TIPS[l]?.[nl === 'ko' ? 0 : 1];

/** Letters that are easy to mix up; they are offered as wrong answers first. */
const LOOK = ['あお', 'いりこ', 'うつら', 'きさちせ', 'くへ', 'けはに', 'すむ', 'ぬめの', 'ねれわ', 'るろそ', 'はほま', 'たなに', 'しつも', 'ゆよや', 'シツ', 'ソンノリ', 'シン', 'クケタワ', 'コユヨロ', 'ウワフラ', 'チテナ', 'スヌフ', 'アマムヤ', 'セサヒ', 'メナヌ', 'ルレ', 'オホネ', 'ミニ', 'カヤ', 'キモ', 'エコ', 'イト', 'ハヘ'];

/* ---------- lessons ---------- */
export type KWord = { t: string; m: G };
export type KRule = { title: G; text: G; ex: KWord[] };
export type KPick = { q: G; opts: G[] }; // the first option is right; the app shuffles
export type KNode = {
  id: string; kind: 'lesson' | 'test'; title: G; letters: string[]; words: KWord[]; rules: KRule[]; picks: KPick[];
  /** Tests: how many questions, and how many may be wrong. */
  size: number; maxWrong: number;
};
export type KGroup = { title: G; nodes: KNode[] };

const w = (s: string): KWord[] => (s ? s.split(' / ').map((x) => { const [t, ko, en] = x.split('|'); return { t, m: g(ko, en) }; }) : []);
const L = (id: string, letters: string, words: string, more: { rules?: KRule[]; picks?: KPick[]; title?: G } = {}): KNode => {
  const ls = letters.split(' ').filter(Boolean);
  const name = ls.length > 5 ? `${ls[0]} ~ ${ls[ls.length - 1]}` : ls.join(' ');
  return { id, kind: 'lesson', title: more.title ?? g(name, name), letters: ls, words: w(words), rules: more.rules ?? [], picks: more.picks ?? [], size: 0, maxWrong: 0 };
};
const T = (id: string, ko: string, en: string, size: number, maxWrong: number): KNode => ({ id, kind: 'test', title: g(ko, en), letters: [], words: [], rules: [], picks: [], size, maxWrong });
const plain = (t: string) => g(t, t);
const beats = (word: string, n: number): KPick => ({ q: g(`"${word}"는 몇 박자예요?`, `How many beats does "${word}" have?`), opts: [n, n + 1, n - 1, n + 2].map((x) => g(`${x}박자`, `${x} beats`)) });

const RULE_MARKS: KRule = {
  title: g('점 두 개 ゛를 붙이면', 'Adding two dots ゛'),
  text: g('글자 오른쪽 위에 점 두 개를 붙이면 소리가 부드럽게 울려요. か(카) → が(가), さ(사) → ざ(자), た(타) → だ(다), は(하) → ば(바)로 바뀌어요. 글자는 이미 아는 것 그대로예요.', 'Two dots make the sound voiced: か ka → が ga, さ sa → ざ za, た ta → だ da, は ha → ば ba. You already know the letters.'),
  ex: w('かき|감, 굴|persimmon, oyster / かぎ|열쇠|key'),
};
const RULE_DJ: KRule = {
  title: g('ぢ와 づ', 'ぢ and づ'), text: g('ぢ는 じ와, づ는 ず와 소리가 같아요. 단어에서는 보통 じ, ず를 쓰고 ぢ, づ는 드물게 나와요.', 'ぢ sounds like じ and づ sounds like ず. Most words use じ and ず.'), ex: w('はなぢ|코피|nosebleed / つづく|계속되다|to continue'),
};
const RULE_CIRCLE: KRule = {
  title: g('동그라미 ゜를 붙이면', 'Adding a circle ゜'), text: g('は 줄에만 붙어요. は(하) → ぱ(파)처럼 "ㅍ" 소리가 돼요.', 'Only the は row takes it, and it makes a p: は ha → ぱ pa.'), ex: w('さんぽ|산책|a walk / えんぴつ|연필|pencil'),
};
const RULE_SMALL: KRule = {
  title: g('작은 ゃ ゅ ょ', 'Small ゃ ゅ ょ'),
  text: g('작게 쓴 ゃ, ゅ, ょ는 앞 글자와 합쳐서 한 박자로 읽어요. き + ゃ = きゃ(캬). 크게 쓰면 きや(키야)로 따로 읽어요.', 'Small ゃ ゅ ょ join the letter before and make one beat: き + ゃ = きゃ kya. Written large, きや is two beats: kiya.'),
  ex: w('きゃく|손님|guest / しゃしん|사진|photo'),
};
const RULE_LONG: KRule = {
  title: g('길게 읽는 소리', 'Long vowels'),
  text: g('같은 모음이 이어지면 한 박자 더 길게 읽어요. お 소리 뒤의 う는 "오"를, え 소리 뒤의 い는 "에"를 길게 끌어요. 길이가 다르면 뜻도 달라져요.', 'A repeated vowel is held one beat longer. う after an o sound lengthens the o, and い after an e sound lengthens the e. Length changes the meaning.'),
  ex: w('おばさん|아주머니, 이모|aunt / おばあさん|할머니|grandmother / ゆき|눈|snow / ゆうき|용기|courage / ここ|여기|here / こうこう|고등학교|high school'),
};
const RULE_TSU: KRule = {
  title: g('작은 っ', 'Small っ'),
  text: g('작은 っ는 소리를 내지 않고 한 박자 멈춰요. 우리말 받침처럼 뒤 소리를 막았다가 터뜨리면 돼요.', 'Small っ is a silent beat: stop for a moment, then say the next sound strongly.'),
  ex: w('きて|와 (오세요)|come! / きって|우표|postage stamp / おと|소리|sound / おっと|남편|husband'),
};
const RULE_PART: KRule = {
  title: g('조사 は へ を', 'The particles は へ を'),
  text: g('조사로 쓸 때만 읽는 법이 달라요. は는 "와"(~은/는), へ는 "에"(~으로), を는 "오"(~을/를)로 읽어요.', 'As particles they sound different: は is wa (topic), へ is e (direction), を is o (object).'),
  ex: w('わたしは|나는|I (topic) / にほんへ|일본으로|to Japan / みずを|물을|water (object)'),
};
const RULE_SOFT: KRule = {
  title: g('살짝 사라지는 소리', 'Whispered vowels'), text: g('です, ます의 끝 "우"는 거의 들리지 않아요. "데스", "마스"처럼 짧게 끝내요.', 'The final u of です and ます is nearly silent: des, mas.'), ex: w('です|~입니다|am, is, are / すき|좋아함|to like'),
};
const RULE_KATA: KRule = {
  title: g('가타카나는 언제 써요?', 'When is katakana used?'),
  text: g('소리는 히라가나와 똑같고 모양만 달라요. 커피, 택시 같은 외래어와 외국 이름을 쓸 때 써요. 긴 소리는 ー로 나타내요.', 'The sounds are the same as hiragana; only the shapes differ. It is used for foreign words and names. ー marks a long vowel.'),
  ex: w('コーヒー|커피|coffee / ケーキ|케이크|cake'),
};
const RULE_FOREIGN: KRule = {
  title: g('외래어에만 쓰는 소리', 'Sounds for foreign words'), text: g('작은 ァ ィ ェ ォ를 붙여 일본어에 없던 소리를 적어요. フ + ァ = ファ(파, f 소리), テ + ィ = ティ(티).', 'Small ァ ィ ェ ォ write sounds Japanese did not have: フ + ァ = ファ fa, テ + ィ = ティ ti.'), ex: w('カフェ|카페|cafe / パーティー|파티|party'),
};

export const KANA_GROUPS: KGroup[] = [
  { title: g('히라가나 1 · あ~の', 'Hiragana 1 · あ–の'), nodes: [
    L('h1', 'あ い う え お', 'あい|사랑|love / いえ|집|house / うえ|위|top, above / あおい|파랗다|blue'),
    L('h2', 'か き く け こ', 'かお|얼굴|face / えき|역|station / あか|빨강|red / いけ|연못|pond / きく|듣다|to listen'),
    L('h3', 'さ し す せ そ', 'すし|초밥|sushi / あさ|아침|morning / かさ|우산|umbrella / いす|의자|chair / せかい|세계|world'),
    L('h4', 'た ち つ て と', 'て|손|hand / くち|입|mouth / つくえ|책상|desk / とけい|시계|clock / くつ|신발|shoes'),
    L('h5', 'な に ぬ ね の', 'ねこ|고양이|cat / いぬ|강아지, 개|dog / なつ|여름|summer / さかな|물고기, 생선|fish / にく|고기|meat'),
    T('t1', '중간 시험', 'Mid test', 20, 3),
  ] },
  { title: g('히라가나 2 · は~ん', 'Hiragana 2 · は–ん'), nodes: [
    L('h6', 'は ひ ふ へ ほ', 'はな|꽃, 코|flower, nose / ひと|사람|person / ほし|별|star / ふね|배|ship / はこ|상자|box'),
    L('h7', 'ま み む め も', 'うみ|바다|sea / あめ|비, 사탕|rain, candy / みみ|귀|ear / もも|복숭아|peach / むし|벌레|insect'),
    L('h8', 'や ゆ よ', 'やま|산|mountain / ゆき|눈 (하늘에서 내리는)|snow / へや|방|room / よむ|읽다|to read / やさい|채소|vegetables'),
    L('h9', 'ら り る れ ろ', 'そら|하늘|sky / とり|새|bird / さくら|벚꽃|cherry blossom / これ|이것|this / くろ|검정|black / よる|밤|night'),
    L('h10', 'わ を ん', 'わたし|나, 저|I, me / ほん|책|book / にほん|일본|Japan / みかん|귤|mandarin / かわ|강|river'),
    T('t2', '기본 46자 시험', 'The 46 basic letters', 25, 3),
  ] },
  { title: g('히라가나 3 · が ぱ', 'Hiragana 3 · が ぱ'), nodes: [
    L('h11', 'が ぎ ぐ げ ご', 'かぎ|열쇠|key / めがね|안경|glasses / てがみ|편지|letter / ごご|오후|afternoon', { rules: [RULE_MARKS] }),
    L('h12', 'ざ じ ず ぜ ぞ', 'みず|물|water / かぜ|바람, 감기|wind, a cold / ちず|지도|map / かぞく|가족|family / じかん|시간|time'),
    L('h13', 'だ ぢ づ で ど', 'だれ|누구|who / どこ|어디|where / まど|창문|window / ともだち|친구|friend / でんき|전기, 불|electricity, light', { rules: [RULE_DJ] }),
    L('h14', 'ば び ぶ べ ぼ', 'かばん|가방|bag / えび|새우|shrimp / たべる|먹다|to eat / ぶた|돼지|pig / ぼく|나 (남자)|I (male)'),
    L('h15', 'ぱ ぴ ぷ ぺ ぽ', 'さんぽ|산책|a walk / えんぴつ|연필|pencil / かんぱい|건배|cheers / しんぱい|걱정|worry', { rules: [RULE_CIRCLE] }),
  ] },
  { title: g('히라가나 4 · きゃ っ', 'Hiragana 4 · きゃ っ'), nodes: [
    L('h16', 'きゃ きゅ きょ しゃ しゅ しょ', 'きょう|오늘|today / しゃしん|사진|photo / しゅくだい|숙제|homework / でんしゃ|전철|train / じしょ|사전|dictionary', { rules: [RULE_SMALL] }),
    L('h17', 'ちゃ ちゅ ちょ にゃ にゅ にょ', 'おちゃ|차|tea / ちゅうごく|중국|China / ちゃわん|밥그릇|rice bowl / ちゅうい|주의|caution'),
    L('h18', 'ひゃ ひゅ ひょ みゃ みゅ みょ りゃ りゅ りょ', 'ひゃく|백 (100)|hundred / りょこう|여행|travel / みょうじ|성씨|surname / りゅうがく|유학|study abroad'),
    L('h19', 'ぎゃ ぎゅ ぎょ じゃ じゅ じょ', 'ぎゅうにゅう|우유|milk / じゅぎょう|수업|class / きんじょ|이웃, 근처|neighborhood / きんぎょ|금붕어|goldfish'),
    L('h20', 'びゃ びゅ びょ ぴゃ ぴゅ ぴょ', 'びょういん|병원|hospital / びょうき|병|illness / さんびゃく|삼백 (300)|three hundred / りょうり|요리|cooking'),
    L('h21', '', 'きって|우표|postage stamp / はっぴょう|발표|presentation / がっこう|학교|school / ざっし|잡지|magazine / おかあさん|어머니|mother / ゆうき|용기|courage / せんせい|선생님|teacher', {
      title: g('긴 소리와 작은 っ', 'Long vowels and small っ'), rules: [RULE_LONG, RULE_TSU],
      picks: [
        beats('おばさん', 4), beats('おばあさん', 5), beats('きって', 3), beats('きて', 2),
        { q: g('"용기"는 어느 쪽이에요?', 'Which one means "courage"?'), opts: ['ゆうき', 'ゆき', 'ゆっき', 'よき'].map(plain) },
        { q: g('"고등학교"는 어느 쪽이에요?', 'Which one means "high school"?'), opts: ['こうこう', 'ここ', 'こっこ', 'ここう'].map(plain) },
        { q: g('"샀다"는 어느 쪽이에요? (かた = 어깨)', 'Which one means "bought"? (かた = shoulder)'), opts: ['かった', 'かた', 'かんた', 'かあた'].map(plain) },
        { q: g('おっと(남편)는 おと(소리)와 어떻게 달라요?', 'How does おっと (husband) differ from おと (sound)?'), opts: [g('と 앞에서 한 박자 멈춰요', 'One silent beat before と'), g('お를 길게 읽어요', 'A longer お'), g('と를 두 번 읽어요', 'と is said twice'), g('똑같이 읽어요', 'No difference')] },
      ],
    }),
    L('h22', '', 'わたしは|나는|I (topic) / にほんへ|일본으로|to Japan / ほんを|책을|book (object)', {
      title: g('조사 は へ を', 'The particles は へ を'), rules: [RULE_PART, RULE_SOFT],
      picks: [
        { q: g('わたしは がくせいです 에서 は는 어떻게 읽어요?', 'How is は read in わたしは がくせいです?'), opts: ['wa', 'ha', 'ba', 'pa'].map(plain) },
        { q: g('にほんへ いきます 에서 へ는 어떻게 읽어요?', 'How is へ read in にほんへ いきます?'), opts: ['e', 'he', 'be', 'pe'].map(plain) },
        { q: g('みずを のみます 에서 を는 어떻게 읽어요?', 'How is を read in みずを のみます?'), opts: ['o', 'u', 'wa', 'ho'].map(plain) },
        { q: g('です의 끝은 보통 어떻게 들려요?', 'How does the end of です usually sound?'), opts: [g('des (우가 거의 안 들려요)', 'des (the u is nearly silent)'), g('desuu (길게)', 'desuu (long)'), g('dezu', 'dezu'), g('tesu', 'tesu')] },
      ],
    }),
    T('t3', '히라가나 전체 시험', 'All of hiragana', 30, 4),
  ] },
  { title: g('가타카나 1 · ア~ノ', 'Katakana 1 · ア–ノ'), nodes: [
    L('k1', 'ア イ ウ エ オ', 'エア|에어, 공기|air', { rules: [RULE_KATA] }),
    L('k2', 'カ キ ク ケ コ', 'ケーキ|케이크|cake / ココア|코코아|cocoa / カー|카, 자동차|car'),
    L('k3', 'サ シ ス セ ソ', 'アイス|아이스크림|ice cream / ソース|소스|sauce / スキー|스키|skiing'),
    L('k4', 'タ チ ツ テ ト', 'タクシー|택시|taxi / テスト|시험|test / コート|코트|coat / スカート|치마|skirt / シート|시트, 좌석|seat, sheet'),
    L('k5', 'ナ ニ ヌ ネ ノ', 'ノート|노트|notebook / テニス|테니스|tennis / ネクタイ|넥타이|necktie / ツナ|참치 (통조림)|tuna'),
    T('kt1', '중간 시험', 'Mid test', 20, 3),
  ] },
  { title: g('가타카나 2 · ハ~ン', 'Katakana 2 · ハ–ン'), nodes: [
    L('k6', 'ハ ヒ フ ヘ ホ', 'コーヒー|커피|coffee / ナイフ|칼, 나이프|knife / ハート|하트|heart'),
    L('k7', 'マ ミ ム メ モ', 'トマト|토마토|tomato / マスク|마스크|mask / メモ|메모|memo / ハム|햄|ham'),
    L('k8', 'ヤ ユ ヨ', 'タイヤ|타이어|tire / ユーモア|유머|humor / ヨーヨー|요요|yo-yo'),
    L('k9', 'ラ リ ル レ ロ', 'ホテル|호텔|hotel / カメラ|카메라|camera / トイレ|화장실|restroom / ミルク|우유, 밀크|milk / クラス|반, 클래스|class'),
    L('k10', 'ワ ヲ ン', 'ラーメン|라면|ramen / レストラン|레스토랑|restaurant / ワイン|와인|wine / エアコン|에어컨|air conditioner / メロン|멜론|melon'),
    T('kt2', '기본 46자 시험', 'The 46 basic letters', 25, 3),
  ] },
  { title: g('가타카나 3 · ガ シャ ファ', 'Katakana 3 · ガ シャ ファ'), nodes: [
    L('k11', 'ガ ギ グ ゲ ゴ ザ ジ ズ ゼ ゾ', 'ゲーム|게임|game / チーズ|치즈|cheese / サイズ|사이즈|size / ガム|껌|chewing gum'),
    L('k12', 'ダ デ ド バ ビ ブ ベ ボ', 'バス|버스|bus / ビール|맥주|beer / テレビ|텔레비전|TV / サラダ|샐러드|salad / テーブル|테이블|table / エレベーター|엘리베이터|elevator'),
    L('k13', 'パ ピ プ ペ ポ', 'パン|빵|bread / ペン|펜|pen / スーパー|슈퍼마켓|supermarket / スポーツ|스포츠|sports / ピアノ|피아노|piano / コンビニ|편의점|convenience store'),
    L('k14', 'キャ キュ シャ シュ ショ チャ チュ チョ ジャ ジュ ジョ ニュ', 'シャツ|셔츠|shirt / ジュース|주스|juice / ニュース|뉴스|news / メニュー|메뉴|menu / チョコ|초콜릿|chocolate / コップ|컵|cup'),
    L('k15', 'ファ フィ フェ フォ ティ ディ ウィ ウェ シェ チェ', 'カフェ|카페|cafe / ソファ|소파|sofa / パーティー|파티|party / フォーク|포크|fork / チェック|체크, 확인|check', { rules: [RULE_FOREIGN] }),
    T('kt3', '가타카나 전체 시험', 'All of katakana', 30, 4),
  ] },
];
export const KANA_NODES = KANA_GROUPS.flatMap((x) => x.nodes);
export const nodeById = (id: string) => KANA_NODES.find((n) => n.id === id);
const at = (id: string) => KANA_NODES.findIndex((n) => n.id === id);
const LAST_H = at('t3');
/** Passing this test opens the conversation course. */
export const HIRAGANA_TEST = 't3';
export const KATAKANA_TEST = 'kt3';
/** The lessons a test asks about: from the start of its script (h / k) up to the test. */
const lessonsFor = (test: string) => { const i = at(test); return KANA_NODES.slice(i > LAST_H ? LAST_H + 1 : 0, i).filter((n) => n.kind === 'lesson'); };

/* ---------- progress ---------- */
/** box: letter → [times remembered in a row 1–5, date it is due]. done: finished lessons and passed tests. */
export type KanaProgress = { box: Record<string, [number, string]>; done: string[] };
export const emptyKana: KanaProgress = { box: {}, done: [] };
const DAYS = [0, 1, 3, 7, 14, 30];
/** Remembered after 1, 3 and 7 days in a row. */
export const MASTERED = 4;

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plus = (today: string, n: number) => { const d = new Date(`${today}T12:00:00`); d.setDate(d.getDate() + n); return ymd(d); };
export const dueLetters = (k: KanaProgress, today: string) => Object.keys(k.box).filter((l) => k.box[l][1] <= today).sort((a, b) => k.box[a][0] - k.box[b][0]);
/** The box after an answer in a review: one step up when right, back to the start when wrong. */
export function graded(k: KanaProgress, letter: string, ok: boolean, today: string): KanaProgress {
  const b = ok ? Math.min(5, (k.box[letter]?.[0] ?? 0) + 1) : 1;
  return { ...k, box: { ...k.box, [letter]: [b, plus(today, DAYS[b])] } };
}
/** After a lesson its letters come back tomorrow. A passed test also counts the lessons before it (for people who knew the letters already). */
export function finished(k: KanaProgress, node: KNode, today: string): KanaProgress {
  const nodes = node.kind === 'test' ? [...KANA_NODES.slice(at(node.id) > LAST_H ? LAST_H + 1 : 0, at(node.id)), node] : [node];
  const box = { ...k.box };
  const b = node.kind === 'test' ? 2 : 1;
  for (const l of nodes.flatMap((n) => n.letters)) box[l] ??= [b, plus(today, DAYS[b])];
  return { box, done: [...new Set([...k.done, ...nodes.map((n) => n.id)])] };
}
export const nextNode = (k: KanaProgress) => KANA_NODES.find((n) => !k.done.includes(n.id)) ?? null;

/* ---------- questions ---------- */
/**
 * read: letter → sound · listen: sound → letter · find: written sound → letter · pair: hiragana ↔ katakana
 * word: written word → reading · spell: heard word → tap its letters · pick: a question about a rule
 */
export type KQ =
  | { kind: 'read' | 'listen' | 'find' | 'pair'; letter: string; opts: string[]; answer: number }
  | { kind: 'match'; letters: string[] }
  | { kind: 'word'; word: KWord; opts: string[]; answer: number }
  | { kind: 'spell'; word: KWord; tiles: string[] }
  | { kind: 'pick'; pick: KPick; opts: G[]; answer: number };

const shuffle = <X,>(a: X[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const mixed = <X,>(right: X, wrong: X[]): { opts: X[]; answer: number } => { const opts = shuffle([right, ...wrong]); return { opts, answer: opts.indexOf(right) }; };

/** Three letters with other sounds: look-alikes first, then letters of the same lesson, then any known one. */
function wrongLetters(l: string, pool: string[]): string[] {
  const base = [...l].slice(0, 1)[0];
  const alike = LOOK.filter((x) => x.includes(base)).flatMap((x) => [...x]);
  const mates = KANA_NODES.find((n) => n.letters.includes(l))?.letters ?? [];
  const out: string[] = [];
  for (const x of [...shuffle(alike).slice(0, 2), ...shuffle(mates).slice(0, 2), ...shuffle(pool), ...shuffle(mates)]) {
    if (out.length === 3) break;
    if (pool.includes(x) && romajiOf(x) !== romajiOf(l) && !out.some((o) => romajiOf(o) === romajiOf(x))) out.push(x);
  }
  return out;
}
const letterQ = (kind: 'read' | 'listen' | 'find' | 'pair', l: string, pool: string[]): KQ => {
  const m = mixed(l, wrongLetters(l, pool));
  return { kind, letter: l, ...m };
};
export const readingOfWord = (t: string) => t.replace(/([ぁ-ん]{2,})(は|へ|を)$/, '$1 $2').split(' ').map(toRomaji).join(' ');
const PARTICLE = new Set(['わたしは', 'にほんへ', 'ほんを']);
/** Romaji of a course word; only the words of the particle lesson end in a particle. */
export const wordRomaji = (t: string) => (PARTICLE.has(t) ? readingOfWord(t) : toRomaji(t));

function wordQs(x: KWord, words: KWord[], pool: string[]): KQ[] {
  const right = wordRomaji(x.t);
  const others = [...new Set(words.map((y) => wordRomaji(y.t)))].filter((r) => r !== right)
    .map((r) => ({ r, d: Math.abs(r.length - right.length) + Math.random() })).sort((a, b) => a.d - b.d).slice(0, 3).map((y) => y.r);
  const beatsOf = moras(x.t);
  const extra = shuffle(pool.filter((l) => !beatsOf.includes(l) && !beatsOf.some((b) => SOUND[toHiragana(b)] && romajiOf(b) === romajiOf(l)))).slice(0, beatsOf.length > 4 ? 1 : 2);
  const spell: KQ = { kind: 'spell', word: x, tiles: shuffle([...beatsOf, ...extra]) };
  return others.length === 3 ? [{ kind: 'word', word: x, ...mixed(right, others) }, spell] : [spell];
}
const pickQ = (p: KPick): KQ => ({ kind: 'pick', pick: p, ...mixed(p.opts[0], p.opts.slice(1)) });

/** Known letters of the same script, up to and including `node`. */
const poolOf = (node: KNode) => { const i = at(node.id); return KANA_NODES.slice(i > LAST_H ? LAST_H + 1 : 0, i + 1).flatMap((n) => n.letters); };
const wordsUpTo = (node: KNode) => { const i = at(node.id); return KANA_NODES.slice(i > LAST_H ? LAST_H + 1 : 0, i + 1).flatMap((n) => n.words); };

/**
 * Beginner-friendly, fun quiz flow for one Kana lesson:
 * 1. Match game (tap pairs of letter <-> sound) right after tracing the 5 letters
 * 2. One crisp listen round + one read round (plus hiragana<->katakana pair on katakana lessons)
 * 3. Rule picks (if any) + 2–3 easy real words built ONLY from learned letters + up to 2 weak review letters
 */
export function lessonQuiz(node: KNode, k: KanaProgress): KQ[] {
  const pool: string[] = poolOf(node), kata = isKata(node.letters[0] ?? '');
  const round = (kind: 'read' | 'listen' | 'find' | 'pair') => shuffle(node.letters).map((l) => letterQ(kind, l, pool));
  const matchGame: KQ[] = node.letters.length >= 3 ? [{ kind: 'match', letters: shuffle(node.letters).slice(0, 5) }] : [];
  const old = shuffle(pool.filter((l) => !node.letters.includes(l) && k.box[l])).sort((a, b) => k.box[a][0] - k.box[b][0]).slice(0, 2)
    .map((l) => letterQ(Math.random() < 0.5 ? 'read' : 'listen', l, pool));
  const wordsSample = shuffle(node.words).slice(0, 3);
  const kinds = wordsSample.map((x) => wordQs(x, wordsUpTo(node), pool));
  const secondRound = node.letters.length > 6 ? [] : round(kata ? 'pair' : 'read');
  return [
    ...matchGame,
    ...round('listen'),
    ...shuffle(node.picks).map(pickQ),
    ...secondRound,
    ...shuffle([...kinds.map((x) => x[0]), ...old]),
    ...shuffle(kinds.slice(0, 2).flatMap((x) => x.slice(1))),
  ];
}
export const REVIEW_MAX = 20;
/** Today's review: the letters that are due (weakest first) and a few words made of known letters. */
export function reviewQuiz(k: KanaProgress, today: string): KQ[] {
  const due = dueLetters(k, today).slice(0, REVIEW_MAX);
  const known = Object.keys(k.box);
  const words = KANA_NODES.filter((n) => n.kind === 'lesson' && k.done.includes(n.id)).flatMap((n) => n.words);
  const kinds = ['read', 'listen', 'find'] as const;
  return [
    ...shuffle(due).map((l) => letterQ(kinds[Math.floor(Math.random() * 3)], l, known.filter((x) => isKata(x) === isKata(l)))),
    ...shuffle(words).slice(0, Math.min(4, Math.ceil(due.length / 3))).map((x) => shuffle(wordQs(x, words.filter((y) => isKata(y.t) === isKata(x.t)), known.filter((l) => isKata(l) === isKata(x.t))))[0]),
  ];
}
export function testQuiz(node: KNode): KQ[] {
  const ls = lessonsFor(node.id), pool = ls.flatMap((n) => n.letters), words = ls.flatMap((n) => n.words), picks = shuffle(ls.flatMap((n) => n.picks)).slice(0, 3);
  const nw = Math.round(node.size * 0.3), kinds = ['read', 'listen', 'find'] as const;
  return shuffle([
    ...picks.map(pickQ),
    ...shuffle(words).slice(0, nw).map((x) => shuffle(wordQs(x, words, pool))[0]),
    ...shuffle(pool).slice(0, node.size - nw - picks.length).map((l, i) => letterQ(kinds[i % 3], l, pool)),
  ]);
}
/** The other script's form of a letter, for the hiragana ↔ katakana question. */
export const twin = (l: string) => (isKata(l) ? toHiragana(l) : toKata(l));
