// C-Drama and J-Drama conversations: original A/B dialogues (3 lines each) with the slang, idioms and grammar heard in dramas.
// The scenes are written in content/drama (node scripts/build-drama.js) and content/ja/drama.txt (node scripts/build-ja.js).
// Each scene ends with a 15-question quiz; 4 or more wrong keeps the next scene closed.
import type { G, TL } from './content';
import type { Pack, Quiz, Tok } from './daily';
import type { Voice } from './googleTts';
import { shuffle, shuffleOptions } from './lib/shuffle';
import zhDrama from './packs/drama.json';
import jaDrama from './packs/drama_ja.json';
import enDrama from './packs/drama_en.json';
import idDrama from './packs/drama_id.json';
import trDrama from './packs/drama_tr.json';

export const DRAMA_SIZE = 15;
export const DRAMA_MAX_WRONG = 3;

/** Drawn faces (src/components/Person.tsx). Each has its own voice, so a woman always sounds like a woman and a man like a man. */
export type Look = 'longHair' | 'bob' | 'ponytail' | 'mom' | 'shortHair' | 'glasses' | 'boss' | 'dad';
/** Readings of the names in the scenes. */
export const NAME_READING: Record<string, string> = {
  小雨: 'Xiǎoyǔ', 佳佳: 'Jiājia', 思思: 'Sīsi', 阿明: 'Ā Míng', 子轩: 'Zǐxuān', 王总: 'Wáng zǒng', 妈妈: 'māma', 爸爸: 'bàba',
  ゆい: 'Yui', みさき: 'Misaki', さくら: 'Sakura', けんと: 'Kento', はると: 'Haruto', お母さん: 'おかあさん okāsan', お父さん: 'おとうさん otōsan', 部長: 'ぶちょう buchō',
};
export const LOOK_VOICE: Record<Look, Voice> = { longHair: 'f1', bob: 'f2', ponytail: 'f3', mom: 'f4', shortHair: 'm1', glasses: 'm2', boss: 'm3', dad: 'm3' };

/** `note`, `words` and `grammar` are what the 뜻풀이 button in a bubble opens; `key` marks the scene's own expressions. */
export type DramaLine = { who: 'A' | 'B'; tokens: Tok[]; meaning: G; note: G; words: { t: string; r: string; m: G; key?: boolean }[]; grammar: string[] };
/** `token` is the word as it stands in the dialogue (放鸽子 → 鸽子). */
export type DramaWord = { t: string; r: string; m: G; note: G; token: string };
export type DramaScene = {
  id: string; title: string; reading?: string; sub: G; cast: Record<'A' | 'B', { name: string; look: Look }>;
  lines: DramaLine[]; words: DramaWord[]; grammar: { key: string; line: number }[];
  orders: { tokens: Tok[]; meaning: G }[];
  /** The first option is the right one; the app shuffles. */
  story: { q: G; opts: G[] }[];
  situations: { q: G; answer: string }[];
};

export type DramaTL = 'zh' | 'ja' | 'id' | 'tr' | 'en';
type DramaSet = { name: string; tts: string; scenes: DramaScene[]; grammar: Record<string, { title: G; text: G }> };
export const DRAMA: Record<DramaTL, DramaSet> = {
  zh: { name: 'C-Drama', tts: 'zh-CN', ...(zhDrama as unknown as Pick<DramaSet, 'scenes' | 'grammar'>) },
  ja: { name: 'J-Drama', tts: 'ja-JP', ...(jaDrama as unknown as Pick<DramaSet, 'scenes' | 'grammar'>) },
  id: { name: 'I-Drama', tts: 'id-ID', ...(idDrama as unknown as Pick<DramaSet, 'scenes' | 'grammar'>) },
  tr: { name: 'T-Drama', tts: 'tr-TR', ...(trDrama as unknown as Pick<DramaSet, 'scenes' | 'grammar'>) },
  en: { name: 'E-Drama', tts: 'en-US', ...(enDrama as unknown as Pick<DramaSet, 'scenes' | 'grammar'>) },
};
export const hasDrama = (tl: TL | null | undefined): tl is DramaTL => (tl === 'zh' || tl === 'ja' || tl === 'id' || tl === 'tr' || tl === 'en') && DRAMA[tl].scenes.length > 0;
/** Scene ids differ between the languages (d1 …, j1 …, id_d1 …, tr_d1 …, en_d1 …), so an id is enough to know which drama it belongs to. */
export const dramaTlOf = (id: string): DramaTL => (id.startsWith('id_') ? 'id' : id.startsWith('tr_') ? 'tr' : id.startsWith('en_') ? 'en' : DRAMA.ja.scenes.some((x) => x.id === id) ? 'ja' : 'zh');
export const hanziOf = (tokens: Tok[]) => {
  const joined = tokens.map((t) => t.t);
  return /^[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/.test(joined[0] ?? '') ? joined.join(' ').replace(/ ([.,?!])/g, '$1') : joined.join('');
};

const py = (tokens: Tok[]) => tokens.map((t) => t.p).filter(Boolean).join(' ');

/** One quiz of 15 mixed questions, different on every try, plus the small content pack the quiz screens read words and sentences from. */
export function dramaQuiz(sc: DramaScene): { pack: Pack; quizzes: Quiz[] } {
  const words: Pack['words'] = {}, sentences: Pack['sentences'] = {};
  sc.words.forEach((w, i) => { words[`w${i}`] = { id: `w${i}`, hanzi: w.t, pinyin: w.r, meaning: w.m, pos: '', image: '', week: 0, day: 0 }; });
  const sent = (id: string, tokens: Tok[], meaning: G) => { sentences[id] = { id, tokens, hanzi: hanziOf(tokens), pinyin: py(tokens), meaning, week: 0, day: 0 }; };
  sc.lines.forEach((l, i) => sent(`l${i}`, l.tokens, l.meaning));
  sc.orders.forEach((o, i) => sent(`o${i}`, o.tokens, o.meaning));
  /** Right option + three others, shuffled. */
  const mixed = <T,>(right: T, wrong: T[]) => { const { options, answer } = shuffleOptions([right, ...wrong], 0); return { options, answer }; };
  const ws = shuffle(sc.words.map((w, i) => ({ id: `w${i}`, w })));
  const others = (id: string) => shuffle(ws.filter((x) => x.id !== id)).slice(0, 3);
  const opt = (x: (typeof ws)[number]) => ({ word: x.id, hanzi: x.w.t, pinyin: x.w.r, meaning: x.w.m });
  /** Where a scene word stands in the dialogue. */
  const place = (w: DramaWord) => {
    const line = sc.lines.findIndex((l) => l.tokens.some((t) => t.t.toLowerCase() === w.token.toLowerCase()));
    const safeLine = line >= 0 ? line : 0;
    const at = sc.lines[safeLine].tokens.findIndex((t) => t.t.toLowerCase() === w.token.toLowerCase());
    return { line: safeLine, at: at >= 0 ? at : 0 };
  };
  const inLine = (w: DramaWord) => { const p = place(w), t = sc.lines[p.line].tokens[p.at]; return { hanzi: t.t, pinyin: t.p }; };
  const hanzi = (t: string): G => ({ ko: t, en: t });
  const list: Quiz[] = [
    ...ws.slice(0, 3).map((x): Quiz => ({ id: `m${x.id}`, type: 'choose_meaning', xp: 0, prompt: { word: x.id }, audio: x.w.t, ...mixed(opt(x), others(x.id).map(opt)) })),
    ...ws.slice(3, 5).map((x): Quiz => ({ id: `h${x.id}`, type: 'choose_word', xp: 0, prompt: { meaning: x.w.m }, ...mixed(opt(x), others(x.id).map(opt)) })),
    ...shuffle(ws).slice(0, 3).map((x): Quiz => {
      const { line, at } = place(x.w), l = sc.lines[line];
      return { id: `f${x.id}`, type: 'fill_blank', xp: 0, sentence: `l${line}`, meaning: l.meaning, tokens: l.tokens.map((t, i) => (i === at ? { t: '＿＿', p: '' } : t)), ...mixed(inLine(x.w), others(x.id).map((o) => inLine(o.w))) };
    }),
    ...shuffle(sc.orders.map((o, i) => ({ o, i }))).slice(0, 2).map(({ o, i }): Quiz => {
      const wordToks = o.tokens.filter((t) => /[\p{L}\p{N}]/u.test(t.t));
      return { id: `o${i}`, type: 'order_sentence', xp: 0, sentence: `o${i}`, prompt: { meaning: o.meaning }, blocks: wordToks, answer: wordToks.map((t) => t.t) };
    }),
    ...shuffle(sc.lines.map((l, i) => ({ l, i }))).slice(0, 2).map(({ l, i }): Quiz => {
      const right = Math.random() < 0.5; // a false statement is what another line of the dialogue says
      const said = right ? l : shuffle(sc.lines.filter((x) => x !== l))[0];
      return { id: `t${i}`, type: 'listen_true_false', xp: 0, sentence: `l${i}`, audio: hanziOf(l.tokens), voice: LOOK_VOICE[sc.cast[l.who].look], statement: said.meaning, answer: right };
    }),
    { id: 'pairs', type: 'match_pairs', xp: 0, pairs: shuffle(ws).slice(0, 4).map((x) => ({ word: x.id, hanzi: x.w.t, pinyin: x.w.r, meaning: x.w.m })) },
    ...shuffle(sc.story).slice(0, 1).map((x): Quiz => ({ id: 'story', type: 'pick', xp: 0, q: x.q, ...mixed(x.opts[0], x.opts.slice(1)) })),
    ...shuffle(sc.situations).slice(0, 1).map((x): Quiz => ({ id: 'situation', type: 'pick', xp: 0, q: x.q, ...mixed(hanzi(x.answer), shuffle(sc.words.filter((w) => w.t !== x.answer)).slice(0, 3).map((w) => hanzi(w.t))) })),
  ];
  return { pack: { lang: dramaTlOf(sc.id), weeks: [], words, sentences, grammar: {}, missions: {}, days: [], syl: {} }, quizzes: shuffle(list) };
}

export const DRAMA_GROUP_NAMES: Partial<Record<TL, G[]>> = {
  zh: [
    { ko: '연애와 설렘', en: 'Love & Crushes' },
    { ko: '직장 생활과 인간관계', en: 'Office & Friendships' },
    { ko: '가족과 반전 드라마', en: 'Family & Plot Twists' },
    { ko: '학교·일상 에피소드', en: 'School & Daily Life' },
    { ko: '사극·무협과 커리어', en: 'Historical & Career' },
    { ko: '갈등·이별과 해피엔딩', en: 'Heartbreak & Happy Endings' },
    { ko: '생활 에티켓과 해프닝', en: 'Everyday Etiquette & Mishaps' },
    { ko: '모임·맛집과 일상', en: 'Hangouts & Food' },
    { ko: '동창회·결혼과 취미', en: 'Reunions, Weddings & Hobbies' },
    { ko: '판타지·로맨스와 새해', en: 'Fantasy, Romance & New Year' },
  ],
  ja: [
    { ko: '설렘과 일상 에피소드', en: 'Crushes & Daily Moments' },
    { ko: '연애와 프로포즈', en: 'Love & Proposals' },
    { ko: '직장 생활과 면접', en: 'Office Life & Interviews' },
    { ko: '계절 축제와 여행', en: 'Seasonal Festivals & Travel' },
    { ko: '가족과 학교생활', en: 'Family & School Life' },
    { ko: '맛집·일상과 에티켓', en: 'Food, Daily Life & Etiquette' },
    { ko: '덕질·SNS와 트렌드', en: 'Fandom, SNS & Trends' },
    { ko: '이웃·자취와 해프닝', en: 'Neighbors & Living Alone' },
    { ko: '시대극·미스터리와 반전', en: 'Period Drama & Twists' },
    { ko: '청춘·졸업과 감동 엔딩', en: 'Youth, Graduation & Finale' },
  ],
  id: [
    { ko: '캠퍼스·카페와 썸', en: 'Campus, Cafés & Crushes' },
    { ko: '학교생활과 청춘 우정', en: 'School Life & Youth' },
    { ko: '고백과 직장인의 야근', en: 'Confessions & Overtime' },
    { ko: '직장과 스타트업 생활', en: 'Office & Startup Life' },
    { ko: '연봉 협상과 커리어', en: 'Negotiations & Career' },
    { ko: '가족과 르바란 귀향', en: 'Family & Lebaran Homecoming' },
    { ko: '결혼식과 가족 예절', en: 'Weddings & Family Etiquette' },
    { ko: '이웃 에티켓과 발리·족자 여행', en: 'Neighbors & Bali-Jogja Trips' },
    { ko: '미스터리와 엇갈린 오해', en: 'Mystery & Misunderstandings' },
    { ko: '이별·재회와 해피엔딩', en: 'Reunion & Happy Ending' },
  ],
  tr: [
    { ko: '이스탄불 카페와 설렘', en: 'Istanbul Cafés & Crushes' },
    { ko: '학교생활과 청춘 우정', en: 'School Life & Friendship' },
    { ko: '연애·고백과 오해', en: 'Love, Confessions & Mix-ups' },
    { ko: '직장 생활과 비즈니스', en: 'Office Life & Business' },
    { ko: '가족과 명절 바이람', en: 'Family & Bayram Holidays' },
    { ko: '튀르키예 에티켓과 손님 대접', en: 'Turkish Etiquette & Hospitality' },
    { ko: '시장·맛집과 일상 해프닝', en: 'Bazaar, Food & Daily Mishaps' },
    { ko: '여행과 카파도키아·안탈리아', en: 'Cappadocia & Antalya Travel' },
    { ko: '비밀·갈등과 반전', en: 'Secrets, Conflict & Twists' },
    { ko: '화해·프러포즈와 해피엔딩', en: 'Proposals & Happy Endings' },
  ],
  en: [
    { ko: '뉴욕·런던 카페와 설렘', en: 'New York & London Cafés' },
    { ko: '캠퍼스와 청춘 우정', en: 'Campus & Friendship' },
    { ko: '연애·고백과 오해', en: 'Love, Confessions & Mix-ups' },
    { ko: '오피스와 스타트업 생활', en: 'Office & Startup Life' },
    { ko: '가족과 추수감사절·크리스마스', en: 'Family & Holidays' },
    { ko: '영어권 에티켓과 스몰토크', en: 'Etiquette & Small Talk' },
    { ko: '맛집·쇼핑과 일상 해프닝', en: 'Food, Shopping & Mishaps' },
    { ko: '여행과 로드트립', en: 'Travel & Road Trips' },
    { ko: '비밀·갈등과 반전', en: 'Secrets, Conflict & Twists' },
    { ko: '화해·프러포즈와 해피엔딩', en: 'Proposals & Happy Endings' },
  ],
};

export const DEFAULT_DRAMA_GROUPS: G[] = [
  { ko: '연애와 설렘', en: 'Love & Crushes' },
  { ko: '가족 이야기', en: 'Family Stories' },
  { ko: '생활 에티켓', en: 'Everyday Etiquette' },
  { ko: '학교생활', en: 'School Life' },
  { ko: '직장에서', en: 'At the Office' },
  { ko: '친구와 모임', en: 'Friends & Hangouts' },
  { ko: '여행과 해프닝', en: 'Travel & Mishaps' },
  { ko: '갈등과 화해', en: 'Conflict & Making Up' },
  { ko: '미스터리와 반전', en: 'Mystery & Twists' },
  { ko: '꿈과 해피엔딩', en: 'Dreams & Happy Endings' },
];

export function dramaGroupTitle(tl: TL | null | undefined, group: number, nl: 'ko' | 'en'): string {
  const list = (tl ? DRAMA_GROUP_NAMES[tl] : undefined) ?? DEFAULT_DRAMA_GROUPS;
  return (list[group] ?? DEFAULT_DRAMA_GROUPS[group % DEFAULT_DRAMA_GROUPS.length])[nl];
}

/** Scenes open in order: the first one, then each scene whose previous one is passed. `all` (admins) opens every scene. */
export const dramaOpen = (tl: DramaTL, i: number, passed: string[], all = false) => all || i === 0 || passed.includes(DRAMA[tl].scenes[i - 1].id);
