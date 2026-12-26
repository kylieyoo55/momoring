// Turkish courses: Basics (shared alphabet & pronunciation), then months 1–9 (one lesson a month).
//  - TR_GENERAL: "제너럴 터키어" — everyday talk, travel, colloquial speech, culture (Speak with Locals goal)
//  - TR_FLEX:    "FLEX 터키어" — grammar, vocabulary and reading for the FLEX test
//  - TR_TYS:     "TYS 터키어" — Okuma · Dinleme · Yazma · Konuşma for the Yunus Emre TYS test
// Sources: the 3-month course sheets, the 4–9 month roadmaps and the month 1–9 worksheets for each track.
// Each lesson feeds the 6-step lesson loop: words[0..5] (the dialogue question's answer is always words[0]),
// 4 listening lines, 2 sentence builds, 1 fill-in, 1 dialogue, 2 speaking lines; the worksheet goes in the notes.
import type { Build, Fill, G, Phrase, Speak, Unit, Word } from '../content';
import flexPack from '../packs/flex.json';
import tysPack from '../packs/tys.json';

type Lesson = Omit<Unit, 'id' | 'label'>;
const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), adj: g('adjective', '형용사'), adv: g('adverb', '부사'),
  phrase: g('phrase', '표현'), conj: g('conjunction', '접속사'), q: g('question word', '의문사'), letter: g('letter', '글자'),
};
const W = (t: string, en: string, ko: string, p: G = pos.noun, r = ''): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, en: string, ko: string): Phrase => ({ t, r: '', m: g(en, ko) });
const A = (t: string, en: string, ko: string) => ({ who: 'staff' as const, ...P(t, en, ko) });
const B = (t: string, en: string, ko: string) => ({ who: 'you' as const, ...P(t, en, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], en: string, ko: string): Speak => ({ tokens, r: '', m: g(en, ko), sep: ' ' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

const fillTr = g('Fill in the blanks:', '빈칸을 채우세요:');

/* ====================== Basics (all tracks) ====================== */
const BASICS: Lesson = {
  title: g('Alphabet & pronunciation: ç ş ğ ı ö ü', '알파벳과 발음: ç ş ğ ı ö ü'),
  chapterTitle: 'Alfabe · 알파벳과 발음',
  words: [
    W('çay', 'tea (ç = ch)', '차 (ç = ㅊ)', pos.noun, 'chai'), W('şeker', 'sugar (ş = sh)', '설탕 (ş = 쉬)', pos.noun, 'sheh-ker'),
    W('dağ', 'mountain (ğ lengthens the vowel)', '산 (ğ는 앞 모음을 길게)', pos.noun, 'daa'), W('kız', 'girl (ı = a short "uh")', '소녀 (ı = ㅡ)', pos.noun, 'kuhz'),
    W('göz', 'eye (ö)', '눈 (ö = 외)', pos.noun, 'göz'), W('süt', 'milk (ü)', '우유 (ü = 위)', pos.noun, 'süt'),
  ],
  listen: [
    P('Merhaba!', 'Hello!', '안녕하세요!'), P('Teşekkür ederim!', 'Thank you! (ş and ü)', '감사합니다! (ş와 ü 연습)'),
    P('Sağ ol!', 'Thanks! (ğ is silent)', '고마워! (ğ 묵음)'), P('Hoşça kal!', 'Bye! (said by the one leaving)', '잘 있어! (떠나는 사람이)'),
  ],
  buildQ: g('Build the phrase:', '표현을 만들어 보세요:'),
  builds: [
    build('Thank you!', '감사합니다!', ['Teşekkür', 'ederim!'], ['Sağ', 'kal!']),
    build('Bye! (you are leaving)', '잘 있어! (내가 떠날 때)', ['Hoşça', 'kal!'], ['Güle', 'ol!']),
  ],
  fillQ: g('Match the capital and small letters:', '대문자와 소문자를 짝지으세요:'),
  fill: fill(['Ç →', null, '· I →', null], ['ç', 'ı'], ['c', 'i']),
  bubble: P('Çay ister misin?', 'Would you like some tea?', '차 마실래?'),
  dialogue: [
    A('Merhaba! Çay ister misin?', 'Hello! Would you like some tea?', '안녕! 차 마실래?'),
    B('Evet, şekerli olsun. Teşekkür ederim!', 'Yes, with sugar please. Thank you!', '응, 설탕 넣어 줘. 고마워!'),
    A('Afiyet olsun!', 'Enjoy!', '맛있게 마셔!'),
  ],
  q: g('What does A offer?', 'A는 무엇을 권해요?'),
  speaks: [
    speak(['Teşekkür', 'ederim!'], 'Thank you!', '감사합니다!'),
    speak(['Hoşça', 'kal!', 'Güle', 'güle!'], 'Bye! — Bye! (the one staying)', '잘 있어! — 잘 가!'),
  ],
  notes: [
    {
      h: g('Letters that differ from English (29 letters, read as written)', '영어와 다른 핵심 글자 (29자, 쓰는 대로 읽기)'),
      items: [
        N('C c · cam (glass)', 'Like j in "jam" — never k or s', 'ㅈ 소리 (절대 ㅋ나 ㅅ이 아님) · 잠'),
        N('Ç ç · çay (tea)', 'Like ch', 'ㅊ 소리 · 차이'),
        N('Ğ ğ · dağ (mountain) · öğretmen (teacher)', 'Silent: it lengthens the vowel before it', '묵음: 앞 모음을 길게 · 다- · 외-레트멘'),
        N('I ı · kız (girl)', 'No dot, short "uh" sound; capital I has no dot', 'ㅡ 소리, 점 없음 · 크즈 (대문자 I)'),
        N('İ i · iyi (good)', 'With a dot, "ee"; capital İ keeps the dot', 'ㅣ 소리, 점 있음 · 이이 (대문자 İ)'),
        N('Ö ö · göz (eye)', 'Round your lips and say "e"', '입을 동그랗게 모으고 "에" · 괴즈'),
        N('Ş ş · şeker (sugar)', 'Like sh', '쉬 소리 · 쉐케르'),
        N('Ü ü · süt (milk)', 'Round your lips and say "ee"', '입을 동그랗게 모으고 "이" · 쉬트'),
      ],
    },
    {
      h: g('Greetings to warm up with', '인사말로 발음 워밍업'),
      items: [
        N('Merhaba! · Teşekkür ederim! · Sağ ol!', 'Hello! · Thank you! · Thanks!', '안녕하세요! · 감사합니다! · 고마워!'),
        N('Hoşça kal! ↔ Güle güle!', 'The one leaving says Hoşça kal; the one staying says Güle güle', '떠나는 사람은 Hoşça kal, 남는 사람은 Güle güle'),
      ],
    },
    {
      h: g('Mini check', '기초 확인 미니 테스트'),
      items: [
        N('Çay — 차이 · Şeker — 세케르 · Dağ — 다- · Cam — 잠', 'Which is wrong? → Şeker is "sheh-ker" (쉐케르)', '틀린 것은? → Şeker는 쉐케르'),
        N('I — ı · İ — i', 'The dotless I pairs with ı; the dotted İ with i', '점 없는 I는 ı와, 점 있는 İ는 i와 짝'),
        N('Kitap · Yağmur · Masa · Deniz', 'Which has the silent lengthening letter? → Yağmur (ğ)', '묵음(장음) 글자가 있는 단어는? → Yağmur (ğ)'),
      ],
    },
  ],
};

/* ====================== General Turkish ====================== */
const GENERAL: Lesson[] = [
  {
    title: g('Survival talk: greetings, introductions & ordering', '생존 회화: 인사·자기소개·카페 주문'),
    chapterTitle: 'Kafede · 1개월차',
    words: [
      W('orta şekerli', 'medium sweet (Turkish coffee)', '설탕 중간', pos.adj), W('Türk kahvesi', 'Turkish coffee', '터키 커피'),
      W('hesap', 'the bill', '계산서'), W('Memnun oldum.', 'Nice to meet you.', '만나서 반갑습니다.', pos.phrase),
      W('Elinize sağlık!', 'Thanks for the meal! (lit. health to your hands)', '잘 먹었습니다! (당신의 손에 건강을)', pos.phrase),
      W('Hoşça kalın!', 'Goodbye! (said by the one leaving)', '안녕히 계세요! (떠나는 사람이)', pos.phrase),
    ],
    listen: [
      P('Benim adım Ali.', 'My name is Ali.', '제 이름은 알리입니다.'), P('Koreliyim.', "I'm Korean.", '저는 한국 사람입니다.'),
      P('Türkçe biraz biliyorum.', 'I know a little Turkish.', '터키어를 조금 알아요.'), P('Hesap lütfen!', 'The bill, please!', '계산서 주세요!'),
    ],
    builds: [
      build('A bottle of water, please.', '물 한 병 주세요.', ['Bir', 'şişe', 'su', 'lütfen.'], ['çay', 'hesap']),
      build('I know a little Turkish.', '터키어를 조금 알아요.', ['Türkçe', 'biraz', 'biliyorum.'], ['çok', 'değil']),
    ],
    fillQ: g('Complete the café order:', '카페 주문을 완성하세요:'),
    fill: fill(['Bir Türk kahvesi', null, '.', null, 'şekerli olsun.'], ['lütfen', 'Orta'], ['Hesap', 'Elinize']),
    bubble: P('Ne alırsınız?', 'What would you like?', '뭐 드릴까요?'),
    dialogue: [
      A('Merhaba! Ne alırsınız?', 'Hello! What would you like?', '안녕하세요! 뭐 드릴까요?'),
      B('Bir Türk kahvesi lütfen.', 'A Turkish coffee, please.', '터키 커피 한 잔 주세요.'),
      A('Tabii, nasıl olsun?', 'Sure, how would you like it?', '네, 어떻게 드릴까요?'),
      B('Orta şekerli olsun.', 'Medium sweet, please.', '설탕 중간으로 주세요.'),
    ],
    q: g('How does B want the coffee?', 'B는 커피를 어떻게 달라고 해요?'),
    speaks: [
      speak(['Merhaba!', 'Bir', 'Türk', 'kahvesi', 'lütfen.'], 'Hello! A Turkish coffee, please.', '안녕하세요! 터키 커피 한 잔 주세요.'),
      speak(['Elinize', 'sağlık,', 'çok', 'güzeldi!'], 'Thanks for the meal, it was lovely!', '잘 먹었습니다, 정말 맛있었어요!'),
    ],
    notes: [
      {
        h: g('Weeks 1–4 key phrases', '1~4주차 핵심 표현'),
        items: [
          N('Benim adım … · Koreliyim. · Memnun oldum.', 'My name is … · I am Korean. · Nice to meet you.', '제 이름은 … · 한국 사람입니다. · 만나서 반갑습니다.'),
          N('Nasılsın? — İyiyim, teşekkür ederim.', 'How are you? — I am fine, thank you.', '잘 지내? — 잘 지내, 고마워.'),
          N('Bir çay lütfen. · Su var mı? · Hesap lütfen!', 'A tea, please. · Is there water? · The bill, please!', '차 한 잔 주세요. · 물 있나요? · 계산서 주세요!'),
          N('Elinize sağlık!', 'Said to the cook after a meal', '식사 후 요리한 사람에게'),
        ],
      },
      {
        h: g('Month 1 worksheet', '1개월차 실전 문제'),
        items: [
          N('Q1. Leaving a restaurant, to the cook or staff?', '→ Elinize sağlık! (Geçmiş olsun is for illness)', '식당을 나올 때 최고의 인사는? → Elinize sağlık!'),
          N('Q2. You are leaving a shop: Hoşça kalın! / Güle güle!', '→ Hoşça kalın! (Güle güle is said by the one staying)', '내가 가게를 떠날 때는? → Hoşça kalın!'),
          N('Q3. Reply to "Memnun oldum."', '→ Ben de memnun oldum.', '"Memnun oldum"에 대한 대답은? → Ben de memnun oldum.'),
          N('Q4–6. Bir Türk kahvesi ___. / ___ olsun. / ___ lütfen!', '→ lütfen / Orta şekerli / Hesap', '→ lütfen / Orta şekerli / Hesap'),
          N('Say it: "Water, one bottle please." · "I speak a little Turkish."', '→ Bir şişe su lütfen. · Türkçe biraz biliyorum.', '말해 보기 → Bir şişe su lütfen. · Türkçe biraz biliyorum.'),
        ],
      },
    ],
  },
  {
    title: g('Travel: shopping, bargaining, directions & transport', '여행: 쇼핑·흥정·길 묻기·교통'),
    chapterTitle: 'Çarşıda · 2개월차',
    words: [
      W('indirim', 'discount', '할인'), W('pahalı', 'expensive', '비싼', pos.adj),
      W('nerede', 'where', '어디', pos.q), W('düz', 'straight ahead', '직진, 곧장', pos.adv),
      W('sağa dönün', 'turn right', '오른쪽으로 도세요', pos.phrase), W('burada', 'here', '여기에서', pos.adv),
    ],
    listen: [
      P('Bu ne kadar?', 'How much is this?', '이거 얼마예요?'), P('Kart geçiyor mu?', 'Can I pay by card?', '카드 결제 되나요?'),
      P('Affedersiniz, metro nerede?', 'Excuse me, where is the metro?', '실례합니다, 지하철역 어디예요?'), P('Burada inmek istiyorum.', 'I want to get off here.', '여기서 내리고 싶어요.'),
    ],
    builds: [
      build('Go straight, then turn right.', '직진하신 뒤 오른쪽으로 도세요.', ['Düz', 'gidin,', 'sonra', 'sağa', 'dönün.'], ['sola', 'burada']),
      build('Too expensive — can you give me a discount?', '너무 비싸요, 좀 깎아 주시겠어요?', ['Çok', 'pahalı,', 'indirim', 'yapar mısınız?'], ['ucuz', 'nerede']),
    ],
    fillQ: fillTr,
    fill: fill([null, 'gidin, sonra sağa dönün. Şoför bey,', null, 'inmek istiyorum!'], ['Düz', 'burada'], ['nerede', 'pahalı']),
    bubble: P('Bu ne kadar?', 'How much is this?', '이거 얼마예요?'),
    dialogue: [
      A('Buyurun, ne arıyorsunuz?', 'Hello, what are you looking for?', '어서 오세요, 뭘 찾으세요?'),
      B('Bu ne kadar?', 'How much is this?', '이거 얼마예요?'),
      A('Beş yüz lira.', 'Five hundred lira.', '500리라예요.'),
      B('Çok pahalı, indirim yapar mısınız?', 'Too expensive, can you give me a discount?', '너무 비싸요, 좀 깎아 주시겠어요?'),
    ],
    q: g('What does B ask for?', 'B는 무엇을 요청해요?'),
    speaks: [
      speak(['Bu', 'ne', 'kadar?'], 'How much is this?', '이거 얼마예요?'),
      speak(['Sadece', 'bakıyorum,', 'teşekkürler.'], "I'm just looking, thanks.", '그냥 둘러보는 중이에요, 감사합니다.'),
    ],
    notes: [
      {
        h: g('Weeks 5–8 key phrases', '5~8주차 핵심 표현'),
        items: [
          N('Bu ne kadar? · Kart geçiyor mu?', 'How much? · Can I pay by card?', '얼마예요? · 카드 되나요?'),
          N('Çok pahalı, indirim yapar mısınız?', 'Too expensive, a discount?', '너무 비싸요, 깎아 주시겠어요?'),
          N('Affedersiniz, … nerede?', 'Excuse me, where is …?', '실례합니다, …은 어디예요?'),
          N('Düz gidin · Sağa dönün · Sola dönün', 'Go straight · Turn right · Turn left', '직진하세요 · 오른쪽으로 · 왼쪽으로'),
        ],
      },
      {
        h: g('Month 2 worksheet', '2개월차 실전 문제'),
        items: [
          N('Q7. Asking the price', '→ Bu ne kadar?', '가격 물어보기 → Bu ne kadar?'),
          N('Q8. "Too expensive, can you take some off?"', '→ Çok pahalı, indirim yapar mısınız?', '"너무 비싸요, 깎아 주세요" → Çok pahalı, indirim yapar mısınız?'),
          N('Q9. "Can I pay by card?"', '→ Kart geçiyor mu?', '"카드 되나요?" → Kart geçiyor mu?'),
          N('Q10–12. Taksim meydanı ___? / ___ gidin… / Şoför bey, ___ inmek istiyorum!', '→ nerede / Düz / burada', '→ nerede / Düz / burada'),
        ],
      },
    ],
  },
  {
    title: g('Making friends: plans, reactions & feelings', '친구 사귀기: 약속·리액션·감정'),
    chapterTitle: 'Arkadaşlar · 3개월차',
    words: [
      W('Kahve içelim mi?', 'Shall we have a coffee?', '커피 한잔 마실래?', pos.phrase), W('Geçmiş olsun!', 'Get well soon! / Sorry to hear that', '얼른 나아! / 괜찮아?', pos.phrase),
      W('Kolay gelsin!', 'Hope work goes easy! (to anyone working)', '수고하세요!', pos.phrase), W('Harika!', 'Great!', '멋져! / 최고야!', pos.phrase),
      W('boş', 'free (not busy)', '시간이 있는, 한가한', pos.adj), W('buluşmak', 'to meet up', '만나다', pos.verb),
    ],
    listen: [
      P('Yarın boş musun?', 'Are you free tomorrow?', '내일 시간 돼?'), P('Saat kaçta buluşalım?', 'What time shall we meet?', '몇 시에 만날까?'),
      P('Geçmiş olsun!', 'Get well soon!', '얼른 나아!'), P('Kolay gelsin!', 'Hope work goes easy!', '수고하세요!'),
    ],
    builds: [
      build('Shall we meet at three on Saturday?', '토요일 3시에 만날까?', ['Cumartesi', 'saat', 'üçte', 'buluşalım mı?'], ['Yarın', 'dün']),
      build("How are you? What's new?", '잘 지내? 별일 없어?', ['Nasılsın?', 'Ne', 'var', 'ne', 'yok?'], ['kim', 'nerede']),
    ],
    fillQ: fillTr,
    fill: fill(['Yarın', null, 'musun?', null, 'içelim mi?'], ['boş', 'Kahve'], ['dün', 'Hesap']),
    bubble: P('Yarın boş musun?', 'Are you free tomorrow?', '내일 시간 돼?'),
    dialogue: [
      A('Selam! Yarın boş musun?', 'Hi! Are you free tomorrow?', '안녕! 내일 시간 돼?'),
      B('Evet, boşum.', "Yes, I'm free.", '응, 시간 돼.'),
      A('Kahve içelim mi?', 'Shall we have a coffee?', '커피 한잔 마실래?'),
      B('Harika fikir! Saat kaçta buluşalım?', 'Great idea! What time shall we meet?', '좋은 생각이야! 몇 시에 만날까?'),
    ],
    q: g('What does A suggest?', 'A는 무엇을 제안해요?'),
    speaks: [
      speak(['Yarın', 'boş', 'musun?'], 'Are you free tomorrow?', '내일 시간 돼?'),
      speak(['Harika,', 'çok', 'iyi', 'fikir!'], "Great, that's a very good idea!", '멋져, 정말 좋은 생각이야!'),
    ],
    notes: [
      {
        h: g('Reactions locals use every day', '현지인이 매일 쓰는 리액션'),
        items: [
          N('Harika! · Çok güzel!', 'Great! · Lovely!', '멋져! · 너무 좋다!'),
          N('Afiyet olsun!', 'Enjoy your meal!', '맛있게 드세요!'),
          N('Geçmiş olsun!', 'When someone is ill or something bad happened', '아플 때나 안 좋은 일이 있을 때'),
          N('Kolay gelsin!', 'The best greeting for anyone at work', '일하는 사람에게 건네는 최고의 인사'),
        ],
      },
      {
        h: g('Month 3 worksheet', '3개월차 실전 문제'),
        items: [
          N('Q13. Your friend has a cold', '→ Geçmiş olsun!', '친구가 감기에 걸렸을 때 → Geçmiş olsun!'),
          N('Q14. To a barista or shop worker', '→ Kolay gelsin!', '바리스타나 직원에게 → Kolay gelsin!'),
          N('Q15. "Free tomorrow? Coffee?"', '→ Yarın boş musun? Kahve içelim mi?', '"내일 시간 돼? 커피 마실래?" → Yarın boş musun? Kahve içelim mi?'),
          N('Say it: "Meet at 3 on Saturday?" · "Great idea!" · "What\'s new?"', '→ Cumartesi saat üçte buluşalım mı? · Harika! / Çok iyi fikir! · Nasılsın? Ne var ne yok?', '말해 보기 → Cumartesi saat üçte buluşalım mı? · Harika! / Çok iyi fikir! · Nasılsın? Ne var ne yok?'),
        ],
      },
    ],
  },
  {
    title: g('How locals really talk: spoken contractions', '현지인이 실제로 쓰는 구어체 축약형'),
    chapterTitle: 'Günlük Dil · 4개월차',
    words: [
      W('sinema', 'cinema', '영화관'), W('Napıyon?', "What're you doing? (spoken: Ne yapıyorsun?)", '뭐 해? (Ne yapıyorsun?의 구어체)', pos.phrase),
      W('Gidecem.', "I'll go. (spoken: Gideceğim)", '갈 거야. (Gideceğim의 구어체)', pos.phrase), W('Bi şey değil.', "Don't mention it. (spoken: Bir şey değil)", '별말씀을요. (Bir şey değil)', pos.phrase),
      W("N'olcak?", "What'll happen? (spoken: Ne olacak?)", '어떻게 되겠어? (Ne olacak?)', pos.phrase), W('İyidir.', "All good. (casual reply)", '잘 지내. (가벼운 대답)', pos.phrase),
    ],
    listen: [
      P('Napıyorsun?', "What're you doing?", '뭐 해?'), P('Bi şey değil.', "Don't mention it.", '별말씀을요.'),
      P('Yarın sinemaya gidecem.', "I'm going to the cinema tomorrow.", '내일 영화관 갈 거야.'), P("N'olcak?", "What's going to happen?", '어떻게 되겠어?'),
    ],
    builds: [
      build("I'll go to the cinema tomorrow. (spoken)", '내일 영화관 갈 거야. (구어체)', ['Yarın', 'sinemaya', 'gidecem.'], ['gittim', 'gidiyom']),
      build("Don't mention it. (spoken)", '별말씀을요. (구어체)', ['Bi', 'şey', 'değil.'], ['Hiç', 'Her']),
    ],
    fillQ: g('Match the spoken form:', '구어체 형태를 고르세요:'),
    fill: fill([null, '= Ne yapıyorsun? ·', null, '= Ne olacak?'], ['Napıyorsun?', "N'olcak?"], ["N'aber?", 'Napacak?']),
    bubble: P('Alo, selam! Napıyon?', "Hello, hi! What're you up to?", '여보세요, 안녕! 뭐 해?'),
    dialogue: [
      A('Alo, selam! Napıyon?', "Hello, hi! What're you up to?", '여보세요, 안녕! 뭐 해?'),
      B('İyidir, evde dinleniyorum. Sen?', "All good, I'm resting at home. You?", '잘 지내, 집에서 쉬고 있어. 너는?'),
      A('Ben de aynı. Yarın sinemaya gidecem, gelir misin?', "Same here. I'm going to the cinema tomorrow, will you come?", '나도 마찬가지. 내일 영화관 갈 건데, 올래?'),
      B('Olur, ben de gelirim!', "Sure, I'll come too!", '좋아, 나도 갈게!'),
    ],
    q: g('Where is A going tomorrow?', 'A는 내일 어디에 가요?'),
    speaks: [
      speak(['Alo,', 'selam!', 'Napıyon?'], "Hello, hi! What're you up to?", '여보세요, 안녕! 뭐 해?'),
      speak(['Yarın', 'sinemaya', 'gidecem.'], "I'm going to the cinema tomorrow.", '내일 영화관 갈 거야.'),
    ],
    notes: [
      {
        h: g('Textbook → how it really sounds', '교과서 문장 → 실제 현지 발음'),
        items: [
          N('Ne yapıyorsun? → Napıyorsun? / Napıyon?', "What're you doing?", '뭐 해?'),
          N('Bir şey değil → Bi şey değil', "Don't mention it", '별말씀을요'),
          N('Gideceğim → Gidecem', "I'll go", '갈 거야'),
          N('Ne olacak? → N\'olcak?', "What'll happen?", '어떻게 되겠어?'),
        ],
      },
      {
        h: g('Month 4 worksheet', '4개월차 실전 문제'),
        items: [
          N('Q1. Ne yapıyorsun? → ?', '→ Napıyorsun? / Napıyon?', '→ Napıyorsun? / Napıyon?'),
          N('Q2. Yarın sinemaya gideceğim. → ?', '→ Gidecem', '→ Gidecem'),
          N('Q3. Bir şey değil. → ?', '→ Bi şey değil', '→ Bi şey değil'),
          N('Q4. Ne olacak? → ?', "→ N'olcak?", "→ N'olcak?"),
        ],
      },
      {
        h: g('Study routine · 1 hour a day', '하루 1시간 공부 루틴'),
        items: [
          N('0–15 min · phrases', '3 key patterns + 2 local reactions', '핵심 회화 패턴 3개 + 리액션 2개 입에 붙이기'),
          N('15–35 min · shadowing', '2 minutes of a drama, vlog or podcast with subtitles', '드라마·브이로그·팟캐스트 2분 따라 말하기'),
          N('35–50 min · role-play', '10 turns: hospital, flat hunting, a phone call…', '병원·부동산·전화 등 10턴 대화'),
          N('50–60 min · diary', 'Write 3 lines about your day and read them aloud', '오늘 있었던 일 3줄 일기 쓰고 소리 내어 읽기'),
        ],
      },
    ],
  },
  {
    title: g('Handling daily life: pharmacy, hospital, bank & hotel', '현지 생활 해결사: 약국·병원·은행·호텔'),
    chapterTitle: 'Eczanede · 5개월차',
    words: [
      W('ağrı kesici', 'painkiller', '진통제'), W('ateş', 'fever', '열'),
      W('Başım ağrıyor.', 'I have a headache.', '머리가 아파요.', pos.phrase), W('Midem bulanıyor.', 'I feel sick (nauseous).', '속이 메스꺼워요.', pos.phrase),
      W('SIM kart', 'SIM card', '유심'), W('çalışmıyor', "isn't working", '작동하지 않아요', pos.verb),
    ],
    listen: [
      P('Başım çok ağrıyor.', 'I have a bad headache.', '머리가 너무 아파요.'), P('Ateşim var.', 'I have a fever.', '열이 있어요.'),
      P('Odamda Wi-Fi çalışmıyor.', "The Wi-Fi in my room isn't working.", '방 와이파이가 안 돼요.'), P('SIM kart almak istiyorum.', 'I want to buy a SIM card.', '유심을 사고 싶어요.'),
    ],
    builds: [
      build("The Wi-Fi in my room isn't working.", '방 와이파이가 안 터져요.', ['Odamda', 'Wi-Fi', 'çalışmıyor.'], ['çalışıyor', 'Ateşim']),
      build('I want to buy a SIM card.', '유심을 사고 싶어요.', ['SIM', 'kart', 'almak', 'istiyorum.'], ['satmak', 'var']),
    ],
    fillQ: g('At the pharmacy:', '약국에서:'),
    fill: fill(['Başım çok', null, ',', null, 'var mı?'], ['ağrıyor', 'ağrı kesici'], ['çalışmıyor', 'hesap']),
    bubble: P('Nasıl yardımcı olabilirim?', 'How can I help you?', '무엇을 도와드릴까요?'),
    dialogue: [
      A('Buyurun, nasıl yardımcı olabilirim?', 'Hello, how can I help you?', '어서 오세요, 무엇을 도와드릴까요?'),
      B('Başım çok ağrıyor, ağrı kesici var mı?', 'I have a bad headache, do you have a painkiller?', '머리가 너무 아파요, 진통제 있어요?'),
      A('Var. Ateşin var mı?', 'Yes. Do you have a fever?', '있어요. 열이 있어요?'),
      B('Hayır, ateşim yok.', "No, I don't have a fever.", '아니요, 열은 없어요.'),
    ],
    q: g('What does B ask for?', 'B는 무엇을 달라고 해요?'),
    speaks: [
      speak(['Midem', 'bulanıyor.'], 'I feel sick.', '속이 메스꺼워요.'),
      speak(['Odamdaki', 'klima', 'çalışmıyor.'], "The air conditioning in my room isn't working.", '방 에어컨이 고장 났어요.'),
    ],
    notes: [
      {
        h: g('Life-saving phrases', '생활 해결 표현'),
        items: [
          N('Başım ağrıyor · Ateşim var · Midem ağrıyor', 'Headache · fever · stomach ache', '머리가 아파요 · 열이 있어요 · 배가 아파요'),
          N('Bu ilacı nasıl kullanmalıyım?', 'How should I take this medicine?', '이 약은 어떻게 복용해요?'),
          N('SIM kart almak istiyorum · İnternet çok yavaş', 'I want a SIM card · The internet is very slow', '유심 사고 싶어요 · 인터넷이 너무 느려요'),
          N('Klima çalışmıyor · Çıkış yapmak istiyorum', "The AC doesn't work · I'd like to check out", '에어컨이 고장 났어요 · 체크아웃하고 싶어요'),
        ],
      },
      {
        h: g('Month 5 worksheet', '5개월차 실전 문제'),
        items: [
          N('Q5. "Bad headache — any painkillers?"', '→ Başım çok ağrıyor, ağrı kesici var mı?', '→ Başım çok ağrıyor, ağrı kesici var mı?'),
          N('Q6. "The Wi-Fi in my room is down."', '→ Odamda Wi-Fi çalışmıyor.', '→ Odamda Wi-Fi çalışmıyor.'),
          N('Q7. "I want a SIM to call Korea."', '→ SIM kart almak istiyorum.', '→ SIM kart almak istiyorum.'),
          N('Q8. Doctor: "Ateşin var mı?"', '→ Do you have a fever?', '→ 열이 있니?'),
        ],
      },
    ],
  },
  {
    title: g('Feelings, jokes & real reactions', '감정·농담·현지인 찐 리액션'),
    chapterTitle: 'Duygular · 6개월차',
    words: [
      W('Hadi ya!', 'No way! Really?', '에이, 설마! 진짜?', pos.phrase), W('Boş ver.', "Never mind. / Forget it.", '신경 쓰지 마. / 잊어버려.', pos.phrase),
      W('Aynen!', 'Exactly! Totally!', '맞아! 완전 동감!', pos.phrase), W('Bayıldım!', 'I love it!', '완전 반했어! / 너무 좋아!', pos.phrase),
      W('Yazık!', "What a pity!", '안타깝네!', pos.phrase), W('Ciddi misin?', 'Are you serious?', '진짜야?', pos.phrase),
    ],
    listen: [
      P('İnanmıyorum!', "I can't believe it!", '믿을 수가 없어!'), P('Olmaz böyle şey!', 'No way, that can\'t be!', '말도 안 돼!'),
      P('Boş ver, sorun değil!', "Never mind, it's fine!", '신경 쓰지 마, 괜찮아!'), P('Bayıldım!', 'I love it!', '완전 반했어!'),
    ],
    builds: [
      build("Never mind, it's not a problem!", '신경 쓰지 마, 괜찮아!', ['Boş', 'ver,', 'sorun', 'değil!'], ['Aynen', 'var']),
      build("Anyway, let's talk again later!", '어쨌든, 나중에 다시 얘기하자!', ['Neyse,', 'sonra', 'tekrar', 'konuşalım!'], ['dün', 'Yazık']),
    ],
    fillQ: fillTr,
    fill: fill(['—', null, 'misin? —', null, 'öyle.'], ['Ciddi', 'Aynen'], ['Yazık', 'Boş']),
    bubble: P('Hadi ya! Ciddi misin?', 'No way! Are you serious?', '에이, 설마! 진짜야?'),
    dialogue: [
      A('Biliyor musun, Ayşe ile Mehmet evleniyor!', 'Guess what, Ayşe and Mehmet are getting married!', '그거 알아? 아이셰랑 메흐메트 결혼한대!'),
      B('Hadi ya! Ciddi misin?', 'No way! Are you serious?', '에이, 설마! 진짜야?'),
      A('Aynen!', 'Totally!', '완전 진짜!'),
      B('İnanmıyorum! Bayıldım bu habere!', "I can't believe it! I love this news!", '믿을 수가 없어! 이 소식 너무 좋다!'),
    ],
    q: g('How does B react first?', 'B의 첫 반응은?'),
    speaks: [
      speak(['Hadi', 'ya!', 'Ciddi', 'misin?'], 'No way! Are you serious?', '에이, 설마! 진짜야?'),
      speak(['Önemli', 'değil,', 'boş', 'ver.'], "It's nothing, never mind.", '별일 아니야, 신경 쓰지 마.'),
    ],
    notes: [
      {
        h: g('Real reactions', '찐 리액션'),
        items: [
          N('İnanmıyorum! · Ciddi misin? · Bayıldım!', 'Joy and surprise', '기쁨/놀람: 믿을 수 없어! · 진짜야? · 너무 좋아!'),
          N('Olmaz böyle şey! · Boş ver! · Yazık!', 'Frustration and sympathy', '답답함/안타까움: 말도 안 돼! · 신경 쓰지 마! · 안타깝네!'),
          N('Hadi ya! · Aynen!', '"No way!" · "Exactly!"', '"에이, 설마!" · "맞아!"'),
        ],
      },
      {
        h: g('Month 6 worksheet', '6개월차 실전 문제'),
        items: [
          N('Q9. Surprising news: "No way! Really?"', '→ Hadi ya! Ciddi misin?', '→ Hadi ya! Ciddi misin?'),
          N('Q10. A friend made a small mistake', '→ Boş ver, sorun değil!', '→ Boş ver, sorun değil!'),
          N('Q11. "Totally agree!"', '→ Aynen!', '→ Aynen!'),
          N('Q12. "I love it!"', '→ Bayıldım!', '→ Bayıldım!'),
          N('Say it: "It\'s nothing" · "I feel sick" · "Anyway, later!"', '→ Önemli değil, boş ver. · Midem bulanıyor. · Neyse, sonra tekrar konuşalım!', '말해 보기 → Önemli değil, boş ver. · Midem bulanıyor. · Neyse, sonra tekrar konuşalım!'),
        ],
      },
    ],
  },
  {
    title: g('Turkish culture & small talk', '터키 문화와 스몰토크'),
    chapterTitle: 'Kültür · 7개월차',
    words: [
      W('Hayırlı olsun!', 'Congratulations! (on something new: a home, car, clothes)', '좋은 일이 있길! / 축하해!', pos.phrase), W('İyi yolculuklar!', 'Have a good trip!', '즐거운 여행 돼!', pos.phrase),
      W('Çok yaşa!', 'Bless you! (after a sneeze)', '건강해! (재채기 후)', pos.phrase), W('Ne var ne yok?', "What's new?", '별일 없어? / 요즘 어때?', pos.phrase),
      W('Sen de gör!', 'You too! (reply to Çok yaşa)', '너도! (Çok yaşa에 대한 대답)', pos.phrase), W('bayram', 'religious or national holiday', '명절'),
    ],
    listen: [
      P('Hayırlı olsun!', 'Congratulations on your new …!', '축하해! 좋은 일만 있길!'), P('İyi yolculuklar!', 'Have a good trip!', '즐거운 여행 돼!'),
      P('Çok yaşa!', 'Bless you!', '건강해!'), P('Ne var ne yok?', "What's new?", '별일 없어?'),
    ],
    builds: [
      build('I bought a new car!', '새 차를 샀어!', ['Yeni', 'bir', 'araba', 'aldım!'], ['ev', 'gittim']),
      build('Happy holidays! (Bayram)', '명절 잘 보내!', ['İyi', 'bayramlar!'], ['yolculuklar', 'Kolay']),
    ],
    fillQ: g('Someone sneezes:', '누군가 재채기를 했어요:'),
    fill: fill(['A: Hapşu! B:', null, 'yaşa! A: Sen de', null], ['Çok', 'gör!'], ['İyi', 'olsun!']),
    bubble: P('Yeni bir ev aldım!', 'I bought a new house!', '새집을 샀어!'),
    dialogue: [
      A('Yeni bir ev aldım!', 'I bought a new house!', '새집을 샀어!'),
      B('Hayırlı olsun!', 'Congratulations!', '축하해! 좋은 일만 있길!'),
      A('Teşekkürler! Yarın da tatile gidiyorum.', "Thanks! And tomorrow I'm going on holiday.", '고마워! 그리고 내일 휴가 가.'),
      B('İyi yolculuklar!', 'Have a good trip!', '즐거운 여행 돼!'),
    ],
    q: g('What does B say about the new house?', 'B는 새집 소식에 뭐라고 해요?'),
    speaks: [
      speak(['Hayırlı', 'olsun!'], 'Congratulations!', '축하해!'),
      speak(['Selam!', 'Ne', 'var', 'ne', 'yok?'], "Hi! What's new?", '안녕! 별일 없어?'),
    ],
    notes: [
      {
        h: g('Culture for small talk', '스몰토크용 문화'),
        items: [
          N('Çay', 'Tea is offered all day — accepting a glass is polite', '차는 하루 종일 마셔요 — 권하면 받는 게 예의'),
          N('Bayram · İyi bayramlar!', 'Holidays like Ramazan and Kurban Bayramı', '라마단·쿠르반 명절 인사'),
          N('Hangi takımı tutuyorsun?', 'Which team do you support? (football is a great topic)', '어느 팀 응원해? (축구는 최고의 대화 주제)'),
          N('Kolay gelsin! · Elinize sağlık!', 'At work · after a meal', '일하는 사람에게 · 식사 후'),
        ],
      },
      {
        h: g('Month 7 worksheet', '7개월차 실전 문제'),
        items: [
          N('Q1. A friend bought a house, a car or new clothes', '→ Hayırlı olsun!', '→ Hayırlı olsun!'),
          N('Q2. A friend is going travelling', '→ İyi yolculuklar!', '→ İyi yolculuklar!'),
          N('Q3. Someone sneezes', '→ Çok yaşa! (they answer: Sen de gör!)', '→ Çok yaşa! (대답은 Sen de gör!)'),
          N('Q4. "What\'s new?" between close friends', '→ Ne var ne yok?', '→ Ne var ne yok?'),
        ],
      },
    ],
  },
  {
    title: g('Sound natural: fillers & storytelling', '자연스럽게 말하기: 추임새와 스토리텔링'),
    chapterTitle: 'Hikâye · 8개월차',
    words: [
      W('Açıkçası', 'honestly', '솔직히', pos.adv), W('Yani', 'I mean, so', '그러니까', pos.adv),
      W('Neyse', 'anyway', '아무튼, 됐고', pos.adv), W('İşte', "well, that's it", '바로 그거야, 뭐랄까', pos.adv),
      W('Şey', 'um, thing', '음, 그거', pos.phrase), W('beğenmek', 'to like', '마음에 들다', pos.verb),
    ],
    listen: [
      P('Açıkçası, bu filmi pek beğenmedim.', "Honestly, I didn't really like this film.", '솔직히 이 영화 별로였어.'),
      P('Çok yorgunum, yani bugün evde kalacağım.', "I'm very tired, so I'll stay home today.", '너무 피곤해, 그러니까 오늘은 집에 있을래.'),
      P('Neyse, bunları sonra konuşuruz.', "Anyway, we'll talk about this later.", '아무튼, 이건 나중에 얘기하자.'),
      P('Hayat işte, bazen zor bazen kolay.', "That's life — sometimes hard, sometimes easy.", '인생이 뭐 그렇지, 때로는 어렵고 때로는 쉽지.'),
    ],
    builds: [
      build("Honestly, I didn't really like this film.", '솔직히 이 영화 별로 마음에 안 들었어.', ['Açıkçası,', 'bu', 'filmi', 'pek', 'beğenmedim.'], ['Neyse', 'çok']),
      build("Anyway, we'll talk about this later.", '아무튼, 이건 나중에 다시 얘기하자.', ['Neyse,', 'bunları', 'sonra', 'konuşuruz.'], ['Yani', 'dün']),
    ],
    fillQ: g('Add the right filler:', '알맞은 추임새를 넣으세요:'),
    fill: fill(['Çok yorgunum,', null, 'bugün evde kalacağım. Hayat', null, ', bazen zor bazen kolay.'], ['yani', 'işte'], ['Açıkçası', 'Neyse']),
    bubble: P('Filmi beğendin mi?', 'Did you like the film?', '영화 마음에 들었어?'),
    dialogue: [
      A('Filmi beğendin mi?', 'Did you like the film?', '영화 마음에 들었어?'),
      B('Açıkçası, pek beğenmedim.', "Honestly, I didn't really like it.", '솔직히 별로였어.'),
      A('Neden?', 'Why?', '왜?'),
      B('Yani, çok uzundu. Neyse, sonra konuşuruz.', "I mean, it was too long. Anyway, let's talk later.", '그러니까, 너무 길었어. 아무튼, 나중에 얘기하자.'),
    ],
    q: g('Which word does B use for "honestly"?', 'B가 "솔직히"라고 할 때 쓴 단어는?'),
    speaks: [
      speak(['Geçen', 'hafta sonu', 'arkadaşlarımla', 'buluştum.'], 'Last weekend I met up with my friends.', '지난 주말에 친구들을 만났어.'),
      speak(['Çok', 'eğlenceliydi,', 'yani', 'harikaydı!'], 'It was really fun — I mean, it was great!', '정말 재밌었어, 그러니까 최고였어!'),
    ],
    notes: [
      {
        h: g('Magic fillers & idioms', '현지인처럼 들리는 마법의 추임새'),
        items: [
          N('Yani…', '"I mean…" — the most common filler', '"그러니까 내 말은…" 가장 많이 쓰는 추임새'),
          N('Neyse!', '"Anyway!" — to change the subject', '"아무튼!", "됐고!" 화제 전환'),
          N('Boş ver. · Aynen! · Hadi ya!', 'Never mind · Exactly! · No way!', '신경 쓰지 마 · 맞아! · 에이, 설마!'),
          N('Ellerine sağlık!', '"That was delicious!" (to a friend who cooked)', '"잘 먹었어! 너무 맛있다!"'),
        ],
      },
      {
        h: g('Month 8 worksheet', '8개월차 실전 문제'),
        items: [
          N('Q5. ___, bu filmi pek beğenmedim.', '→ Açıkçası (honestly)', '→ Açıkçası (솔직히)'),
          N('Q6. Çok yorgunum, ___ bugün evde kalacağım.', '→ Yani (so)', '→ Yani (그러니까)'),
          N('Q7. ___, bunları sonra konuşuruz.', '→ Neyse (anyway)', '→ Neyse (아무튼)'),
          N('Q8. Hayat ___, bazen zor bazen kolay.', '→ İşte (that\'s life)', '→ İşte (인생이 뭐 그렇지)'),
        ],
      },
      {
        h: g('Storytelling for 2 minutes', '2분 스토리텔링'),
        items: [
          N('Geçen hafta sonu … · Önce … · Sonra … · Neyse …', 'Last weekend … · First … · Then … · Anyway …', '지난 주말에 … · 먼저 … · 그다음 … · 아무튼 …'),
          N('Topics', 'Your weekend, a film you saw, a recipe you like', '주말 이야기, 최근 본 영화, 좋아하는 음식 레시피'),
        ],
      },
    ],
  },
  {
    title: g('Free talking & role-play missions', '실전 프리토킹 & 롤플레이 미션'),
    chapterTitle: 'Sohbet · 9개월차',
    words: [
      W('uyumak', 'to sleep', '자다', pos.verb), W('yoğun', 'busy, hectic', '바쁜', pos.adj),
      W('dışarı çıkmak', 'to go out', '나가다, 외출하다', pos.verb), W('Olur!', 'OK! Sure!', '그래, 좋아!', pos.phrase),
      W('dinlenmek', 'to rest', '쉬다', pos.verb), W('eğlenceli', 'fun', '재미있는', pos.adj),
    ],
    listen: [
      P('Hafta sonu neler yaptın?', 'What did you do at the weekend?', '주말에 뭐 했어?'),
      P('Bu akşam dışarı çıkalım mı?', 'Shall we go out tonight?', '오늘 저녁에 나갈래?'),
      P('En sevdiğim yemek mantı, çünkü çok lezzetli.', 'My favourite food is mantı, because it is delicious.', '가장 좋아하는 음식은 만트야, 정말 맛있거든.'),
      P("Türkçe öğreniyorum çünkü Türkiye'yi seviyorum.", "I'm learning Turkish because I love Türkiye.", '튀르키예를 좋아해서 터키어를 배워요.'),
    ],
    builds: [
      build('My favourite food is kebab, because it is delicious.', '가장 좋아하는 음식은 케밥이야, 정말 맛있거든.', ['En', 'sevdiğim', 'yemek', 'kebap,', 'çünkü', 'çok', 'lezzetli.'], ['ama', 'yoğun']),
      build("I'm learning Turkish because I love Türkiye.", '튀르키예를 좋아해서 터키어를 배워요.', ['Türkçe', 'öğreniyorum', 'çünkü', "Türkiye'yi", 'seviyorum.'], ['ama', 'uyudum']),
    ],
    fillQ: fillTr,
    fill: fill([null, 'çok yoğun bir haftaydı. —', null, 'harika olur!'], ['Açıkçası,', 'Olur,'], ['Neyse,', 'Yani,']),
    bubble: P('Hafta sonu neler yaptın?', 'What did you do at the weekend?', '주말에 뭐 했어?'),
    dialogue: [
      A('Selam! Hafta sonu neler yaptın?', 'Hi! What did you do at the weekend?', '안녕! 주말에 뭐 했어?'),
      B('Açıkçası, çok yoğun bir haftaydı. Bütün gün evde uyudum.', 'Honestly, it was a really busy week. I slept at home all day.', '솔직히 정말 바쁜 한 주였어. 하루 종일 집에서 잤어.'),
      A('İyi yapmışsın, dinlenmen lazımdı. Bu akşam dışarı çıkalım mı?', 'Good for you, you needed rest. Shall we go out tonight?', '잘했어, 쉬어야 했지. 오늘 저녁에 나갈래?'),
      B('Olur, harika olur! Saat kaçta buluşalım?', 'Sure, that would be great! What time shall we meet?', '그래, 완전 좋지! 몇 시에 만날까?'),
    ],
    q: g('What did B do at the weekend?', 'B는 주말에 무엇을 했어요?'),
    speaks: [
      speak(['Hafta', 'sonu', 'neler', 'yaptın?'], 'What did you do at the weekend?', '주말에 뭐 했어?'),
      speak(['Olur,', 'harika', 'olur!'], 'Sure, that would be great!', '그래, 완전 좋지!'),
    ],
    notes: [
      {
        h: g('Final mission: talk for 1 minute without stopping', '최종 미션: 1분 동안 막힘없이 말하기'),
        items: [
          N('En sevdiğim yemek … çünkü …', 'Your favourite food and why', '가장 좋아하는 음식과 이유'),
          N('Geçen hafta sonu … yaptım. Çok eğlenceliydi.', 'Last weekend — at least 3 sentences', '지난 주말에 한 일 3문장 이상'),
          N('Türkçe öğreniyorum çünkü …', 'Why you are learning Turkish', '터키어를 배우는 이유'),
        ],
      },
      {
        h: g('Month 9 worksheet', '9개월차 실전 문제'),
        items: [
          N('Q9. ___, çok yoğun bir haftaydı.', '→ Açıkçası', '→ Açıkçası'),
          N('Q10. ___, harika olur!', '→ Olur', '→ Olur'),
          N('Language exchange', 'Try a voice chat with a Turkish speaker (HelloTalk, Tandem…)', '언어교환 앱에서 현지인과 음성 대화 실전 투입'),
          N('My instant-reaction notebook', 'Collect the 50 phrases you get stuck on most', '자주 막히는 표현 50개로 나만의 즉각 반응 노트 만들기'),
        ],
      },
      {
        h: g('Role-play: plan the weekend on the phone', '롤플레이: 전화로 주말 약속 잡기'),
        items: [
          N('Alo, selam! Napıyorsun? — İyidir, evde dinleniyorum. Sen?', "Hi! What're you doing? — Good, resting at home. You?", '안녕! 뭐 해? — 잘 지내, 집에서 쉬어. 너는?'),
          N("Hafta sonu boş musun? Kadıköy'e gidelim mi?", "Free at the weekend? Shall we go to Kadıköy?", '주말에 시간 돼? 카디쿄이 갈래?'),
          N('Harika fikir! Cumartesi saat iki gibi buluşalım mı?', 'Great idea! Meet around two on Saturday?', '좋은 생각이야! 토요일 2시쯤 만날까?'),
          N('Aynen, tamamdır! … Görüşürüz, kendine iyi bak!', 'Yes, deal! … See you, take care!', '응, 알았어! … 잘 가, 몸 잘 챙겨!'),
          N('Practice', 'Change the place, the day and the time and read it 3 times', '장소·요일·시간을 바꿔 3번 소리 내어 읽기'),
        ],
      },
    ],
  },
];

/* ====================== FLEX ====================== */
const FLEX: Lesson[] = [
  {
    title: g('Cases, var/yok & the present tense -iyor', '격조사·var/yok·현재시제 -iyor'),
    chapterTitle: 'Dilbilgisi · 1개월차',
    words: [
      W('okul', 'school', '학교'), W('Kore', 'Korea', '한국'),
      W('var', 'there is / have', '있다', pos.adj), W('yok', "there isn't / don't have", '없다', pos.adj),
      W('kitap', 'book', '책'), W('elma', 'apple', '사과'),
    ],
    listen: [
      P("Ben Kore'den geliyorum.", 'I come from Korea. (-den: from)', '나는 한국에서 왔어요. (-den: ~에서부터)'),
      P('Kardeşim şimdi okulda.', 'My sibling is at school now. (-da: at)', '동생은 지금 학교에 있어요. (-da: ~에)'),
      P('Bugün param yok.', "I don't have money today.", '오늘 돈이 없어요.'),
      P('Ben elmayı yiyorum.', "I'm eating the apple. (y + -ı)", '나는 사과를 먹고 있어요. (y + -ı)'),
    ],
    builds: [
      build('We are learning Turkish.', '우리는 터키어를 배운다.', ['Biz', 'Türkçe', 'öğreniyoruz.'], ['öğreniyorum', 'Sen']),
      build("I'm going to Istanbul tomorrow.", '나는 내일 이스탄불에 간다.', ['Ben', 'yarın', "İstanbul'a", 'gidiyorum.'], ["İstanbul'da", "İstanbul'dan"]),
    ],
    fillQ: fillTr,
    fill: fill(['Masada üç', null, 'var. Bugün param', null, '.'], ['kitap', 'yok'], ['kitaplar', 'değil']),
    bubble: P('Nerelisin?', 'Where are you from?', '어디 출신이에요?'),
    dialogue: [
      A('Nerelisin?', 'Where are you from?', '어디 출신이에요?'),
      B("Kore'den geliyorum.", 'I come from Korea.', '한국에서 왔어요.'),
      A('Şimdi nerede çalışıyorsun?', 'Where do you work now?', '지금은 어디에서 일해요?'),
      B("İstanbul'da, bir okulda çalışıyorum.", 'In Istanbul, I work at a school.', '이스탄불의 한 학교에서 일해요.'),
    ],
    q: g('Where does B work?', 'B는 어디에서 일해요?'),
    speaks: [
      speak(['Sen', 'ne', 'yapıyorsun?'], 'What are you doing?', '너는 무엇을 하고 있니?'),
      speak(['Kardeşim', 'şimdi', 'okulda.'], 'My sibling is at school now.', '동생은 지금 학교에 있어요.'),
    ],
    notes: [
      {
        h: g('Month 1 grammar', '1개월차 핵심 문법'),
        items: [
          N('-da/-de · -a/-e · -dan/-den · -ı/-i/-u/-ü', 'at (location) · to (direction) · from · object marker', '처소격(~에) · 방향격(~로) · 탈격(~에서) · 목적격(~을)'),
          N('üç kitap (not kitaplar)', 'No plural ending after a number', '수사 뒤에는 복수형 생략'),
          N('elma + ı → elmayı', 'A buffer y comes between two vowels', '모음 뒤에는 연결자음 y 삽입'),
          N('-iyorum · -iyorsun · -iyor · -iyoruz · -iyorsunuz · -iyorlar', 'Present tense personal endings', '현재시제 인칭어미'),
        ],
      },
      {
        h: g('Month 1 worksheet', '1개월차 실전 문제'),
        items: [
          N('Q1. Çiçek — 시첵 · Şehir — 쉐히르 · Öğrenci — 오그렌지 · Güzel — 구젤', 'Which is right? → ② Şehir — 쉐히르 (city)', '올바른 것은? → ② Şehir — 쉐히르 (도시)'),
          N('Q2. I — ı · İ — i · Ç — ç · I — i', 'Which pair is wrong? → ④ (the small of I is ı)', '틀린 짝은? → ④ (I의 소문자는 ı)'),
          N('Q3. Kitap · Yağmur · Masa · Deniz', 'Silent / lengthening letter? → ② Yağmur (ğ)', '묵음(장음) 글자 포함? → ② Yağmur (ğ)'),
          N('Q4. Masada üç kitap___ var.', '→ ④ no ending (after a number)', '→ ④ 붙이지 않음 (수사 뒤)'),
          N('Q5. Ben Kore___ geliyorum. · Q6. Kardeşim şimdi okul___.', '→ -den (from) · -da (at)', '→ -den (~로부터) · -da (~에)'),
          N('Q7. Bugün param ___, kahve içemem. · Q8. elma + object', '→ yok · Ben elmayı yiyorum.', '→ yok · Ben elmayı yiyorum.'),
          N('Q9. Biz Türkçe ___. · Q10. Sen ne ___?', '→ öğreniyoruz · yapıyorsun', '→ öğreniyoruz · yapıyorsun'),
        ],
      },
    ],
  },
  {
    title: g('Past & future, possession & linking verbs', '과거·미래시제, 소유접미사, 연결어미'),
    chapterTitle: 'Zamanlar · 2개월차',
    words: [
      W('televizyon', 'television', '텔레비전'), W('ekmek', 'bread', '빵'),
      W('market', 'supermarket', '마트'), W('aile', 'family', '가족'),
      W('kapı', 'door', '문'), W('gitmek', 'to go', '가다', pos.verb),
    ],
    listen: [
      P("Ahmet geçen hafta Ankara'ya gitti.", 'Ahmet went to Ankara last week.', '아흐메트는 지난주에 앙카라에 갔다.'),
      P('Yarın hava çok güzel olacak.', 'The weather will be very nice tomorrow.', '내일 날씨가 매우 좋을 것이다.'),
      P('Kahve içen adam benim babam.', 'The man drinking coffee is my father.', '커피를 마시고 있는 남자는 우리 아버지다.'),
      P('Eve gelince ellerimi yıkadım.', 'When I got home I washed my hands.', '집에 와서 손을 씻었다.'),
    ],
    builds: [
      build('We went to the cinema yesterday.', '우리는 어제 극장에 갔다.', ['Biz', 'dün', 'sinemaya', 'gittik.'], ['gidiyoruz', 'gitdik']),
      build('I went to the market and bought bread.', '마트에 가서 빵을 샀다.', ['Markete', 'gidip', 'ekmek', 'aldım.'], ['giderken', 'alacağım']),
    ],
    fillQ: fillTr,
    fill: fill(['Benim', null, 'çok büyük.', null, 'kapısı açık.'], ['evim', 'Sınıfın'], ['evin', 'Sınıfta']),
    bubble: P('Dün akşam ne yaptın?', 'What did you do last night?', '어제 저녁에 뭐 했어?'),
    dialogue: [
      A('Dün akşam ne yaptın?', 'What did you do last night?', '어제 저녁에 뭐 했어?'),
      B('Evde televizyon izledim.', 'I watched TV at home.', '집에서 텔레비전을 봤어.'),
      A('Yarın ne yapacaksın?', 'What will you do tomorrow?', '내일은 뭐 할 거야?'),
      B('Markete gidip ekmek alacağım.', "I'll go to the market and buy bread.", '마트에 가서 빵을 살 거야.'),
    ],
    q: g('What did B do last night?', 'B는 어제 저녁에 무엇을 했어요?'),
    speaks: [
      speak(['Dün', 'akşam', 'televizyon', 'izledim.'], 'I watched TV last night.', '어제 저녁에 텔레비전을 봤다.'),
      speak(['Onların', 'ailesi', "İstanbul'da", 'yaşıyor.'], 'Their family lives in Istanbul.', '그들의 가족은 이스탄불에 산다.'),
    ],
    notes: [
      {
        h: g('Month 2 grammar', '2개월차 핵심 문법'),
        items: [
          N('-di (seen past) · -miş (heard / reported past) · -ecek (future)', 'gittim · gitmişim · gideceğim', '확정 과거 · 불확정(전문) 과거 · 미래'),
          N('git + di → gitti', 'After a hard consonant d becomes t (Fıstıkçı Şahap)', '무성음 뒤에서 d → t (자음동화)'),
          N('sınıfın kapısı', 'Genitive + possessive: "the classroom\'s door"', '소유격 + 소유접미사: 교실의 문'),
          N('-(y)an/-(y)en · -ip · -erek · -ince', '-ing (adjective) · and then · while/by · when', '현재 관형형 · ~하고 · ~하면서 · ~할 때'),
        ],
      },
      {
        h: g('Month 2 worksheet', '2개월차 실전 문제'),
        items: [
          N('Q11. Dün akşam televizyon ___. · Q12. Yarın hava güzel ___.', '→ izledim · olacak', '→ izledim · olacak'),
          N("Q13. Ahmet Ankara'ya ___. · Q14. Çocukken çok kitap ___.", '→ gitti (not gitdi) · okumuşum (I am told I read)', '→ gitti (자음동화) · okumuşum (전문 과거)'),
          N('Q15. Benim ___ · Q16. ___ kapısı · Q17. Onların ___', '→ evim · Sınıfın · ailesi', '→ evim · Sınıfın · ailesi'),
          N('Q18. Kahve ___ adam · Q19. Markete ___ ekmek aldım. · Q20. Eve ___ ellerimi yıkadım.', '→ içen · gidip · gelince', '→ içen · gidip · gelince'),
        ],
      },
    ],
  },
  {
    title: g('Core vocabulary & reading speed', '빈출 어휘와 실전 독해'),
    chapterTitle: 'Okuma · 3개월차',
    words: [
      W('mimarlık', 'architecture', '건축학'), W('ziyaret etmek', 'to visit', '방문하다', pos.verb),
      W('zor', 'difficult (↔ kolay)', '어려운 (↔ kolay)', pos.adj), W('kalkmak', 'to get up', '일어나다', pos.verb),
      W('mühendis', 'engineer', '엔지니어'), W('ucuz', 'cheap (↔ pahalı)', '싼 (↔ pahalı)', pos.adj),
    ],
    listen: [
      P('Her sabah saat yedide kalkarım.', 'I get up at seven every morning.', '매일 아침 7시에 일어난다.'),
      P('Bu çanta çok pahalı.', 'This bag is very expensive.', '이 가방은 매우 비싸다.'),
      P('Hafta sonları ailemi ziyaret ediyorum.', 'At weekends I visit my family.', '주말마다 가족을 방문한다.'),
      P('Kahvaltıda çay içerim.', 'I drink tea at breakfast.', '아침 식사 때 차를 마신다.'),
    ],
    builds: [
      build('I get up at seven every morning.', '매일 아침 7시에 일어난다.', ['Her', 'sabah', 'saat', 'yedide', 'kalkarım.'], ['uyurum', 'akşam']),
      build('I work as an engineer.', '나는 엔지니어로 일한다.', ['Mühendis', 'olarak', 'çalışıyorum.'], ['için', 'gibi']),
    ],
    fillQ: g('Opposites:', '반의어:'),
    fill: fill(['kolay ↔', null, '· pahalı ↔', null], ['zor', 'ucuz'], ['hızlı', 'kısa']),
    bubble: P('Ne okuyorsun?', 'What do you study?', '전공이 뭐예요?'),
    dialogue: [
      A("Merhaba, ben Zeynep. İzmir'de mimarlık okuyorum.", "Hi, I'm Zeynep. I study architecture in İzmir.", '안녕, 나는 제이넵이야. 이즈미르에서 건축학을 공부해.'),
      B('Derslerin saat kaçta başlıyor?', 'What time do your classes start?', '수업은 몇 시에 시작해?'),
      A('Genellikle sabah dokuzda. Hafta sonları ailemi ziyaret ediyorum.', 'Usually at nine. At weekends I visit my family.', '보통 아침 9시. 주말에는 가족을 방문해.'),
    ],
    q: g('What does Zeynep study?', '제이넵의 전공은?'),
    speaks: [
      speak(['Kahvaltıda', 'çay', 'içerim.'], 'I drink tea at breakfast.', '아침 식사 때 차를 마신다.'),
      speak(['Okuldan', 'sonra', 'kütüphanede', 'ders', 'çalışıyorum.'], 'After school I study in the library.', '수업 후 도서관에서 공부한다.'),
    ],
    notes: [
      {
        h: g('Month 3 worksheet · vocabulary', '3개월차 실전 문제 · 어휘'),
        items: [
          N('Q21. kolay ↔ ?', '→ zor', '→ zor (어려운)'),
          N('Q22. Her sabah saat yedide ___.', '→ kalkarım (I get up)', '→ kalkarım (일어난다)'),
          N('Q23. mutlu · üzgün · yorgun · masa', 'Not a feeling? → masa (table)', '기분이 아닌 것은? → masa (책상)'),
          N('pahalı ↔ ucuz · çay içmek', 'expensive ↔ cheap · drink tea (içmek)', '비싼 ↔ 싼 · 차를 마시다'),
        ],
      },
      {
        h: g('Month 3 worksheet · reading', '3개월차 실전 문제 · 독해'),
        items: [
          N('Q24. Zeynep: mimarlık okuyorum', 'Her major? → architecture', '전공은? → 건축학'),
          N('Q25. Okuldan sonra … deniz kenarında yürüyüş', 'Weekdays: she sometimes walks by the sea with friends', '평일: 친구들과 바닷가 산책을 하기도 한다'),
          N('Q26. ziyaret etmek', '→ to visit', '→ 방문하다'),
          N('Emre: mühendis olarak çalışıyorum', 'Emre works as an engineer (he lives in Istanbul, is from Ankara)', 'Emre의 직업은 엔지니어 (이스탄불 거주, 앙카라 출신)'),
          N('Reading tip', 'First sentence (topic) → after ancak / fakat (key point) → last sentence', '첫 문장(주제) → ancak/fakat 뒤(핵심) → 마지막 문장'),
        ],
      },
    ],
  },
  {
    title: g('Passive, causative & compound tenses', '피동태·사동태·복합 시제'),
    chapterTitle: 'Çatı · 4개월차',
    words: [
      W('kuaför', 'hairdresser', '미용실'), W('bina', 'building', '건물'),
      W('yapılmak', 'to be built / made', '지어지다', pos.verb), W('kestirmek', 'to have (hair) cut', '자르게 하다', pos.verb),
      W('bulunmak', 'to be found', '발견되다', pos.verb), W('okutmak', 'to make (sb) read', '읽게 하다', pos.verb),
    ],
    listen: [
      P('Anahtarım dün evde bulundu.', 'My key was found at home yesterday.', '내 열쇠가 어제 집에서 발견되었다.'),
      P('Öğretmen öğrencilere kitap okuttu.', 'The teacher had the students read a book.', '선생님은 학생들에게 책을 읽게 했다.'),
      P('Dün aradığında ben yemek yiyordum.', 'When you called yesterday I was eating.', '어제 네가 전화했을 때 나는 밥을 먹고 있었다.'),
      P('İstasyona vardığımızda tren çoktan gitmişti.', 'When we reached the station the train had already left.', '역에 도착했을 때 기차는 이미 떠난 뒤였다.'),
    ],
    builds: [
      build('This building was built last year.', '이 건물은 작년에 지어졌다.', ['Bu', 'bina', 'geçen', 'yıl', 'yapıldı.'], ['yaptı', 'yaptırdı']),
      build('I was going to go to that party too, but I got ill.', '그 파티에 나도 갈 예정이었지만 아팠다.', ['O', 'partiye', 'ben de', 'gidecektim', 'ama', 'hastalandım.'], ['gittim', 'gidiyorum']),
    ],
    fillQ: fillTr,
    fill: fill(['Saçlarımı kuaförde', null, 'Tren çoktan', null], ['kestirdim.', 'gitmişti.'], ['kesildim.', 'gidiyordu.']),
    bubble: P('Saçların çok güzel!', 'Your hair looks great!', '머리 정말 예쁘다!'),
    dialogue: [
      A('Bu bina ne zaman yapıldı?', 'When was this building built?', '이 건물은 언제 지어졌어?'),
      B('Geçen yıl yapıldı.', 'It was built last year.', '작년에 지어졌어.'),
      A('Saçların çok güzel!', 'Your hair looks great!', '머리 정말 예쁘다!'),
      B('Teşekkürler, dün kuaförde kestirdim.', 'Thanks, I had it cut at the hairdresser yesterday.', '고마워, 어제 미용실에서 잘랐어.'),
    ],
    q: g('Where did B get the haircut?', 'B는 어디에서 머리를 잘랐어요?'),
    speaks: [
      speak(['Anahtarım', 'dün', 'evde', 'bulundu.'], 'My key was found at home yesterday.', '내 열쇠가 어제 집에서 발견되었다.'),
      speak(['Dün', 'aradığında', 'yemek', 'yiyordum.'], 'When you called yesterday I was eating.', '어제 네가 전화했을 때 밥을 먹고 있었다.'),
    ],
    notes: [
      {
        h: g('Month 4 grammar', '4개월차 핵심 문법'),
        items: [
          N('Passive -il/-ıl/-ul/-ül, -n · yazılmak, bulunmak', 'to be written · to be found', '피동: 쓰여지다 · 발견되다'),
          N('Causative -dir/-t/-ir · yaptırmak, göstermek', 'to have done · to show', '사동: 시키다 · 보여주다'),
          N('-iyordu · -mıştı · -ecekti', 'was doing · had done · was going to', '과거진행 · 과거완료 · 미래의 과거'),
          N('Vocabulary goal', '900 words in total', '어휘 누적 900개'),
        ],
      },
      {
        h: g('Month 4 worksheet', '4개월차 실전 문제'),
        items: [
          N('Q1. Bu bina geçen yıl ___. (was built)', '→ yapıldı', '→ yapıldı'),
          N('Q2. Öğretmen öğrencilere kitap ___. (made them read)', '→ okuttu', '→ okuttu (읽게 하다)'),
          N('Q3. Anahtarım dün evde ___. (was found)', '→ bulundu', '→ bulundu (발견되다)'),
          N('Q4. Saçlarımı kuaförde ___. (had it cut)', '→ kestirdim', '→ kestirdim (자르게 하다)'),
          N('Q5. yemek ___ (was eating) · Q6. tren çoktan ___ (had left) · Q7. ben de ___ (was going to go)', '→ yiyordum · gitmişti · gidecektim', '→ yiyordum · gitmişti · gidecektim'),
        ],
      },
    ],
  },
  {
    title: g('Conditionals & reported speech', '조건절·가정법·간접화법'),
    chapterTitle: 'Şart · 5개월차',
    words: [
      W('bol su', 'plenty of water', '많은 물'), W('toplantı', 'meeting', '회의'),
      W('söylemek', 'to say, to tell', '말하다', pos.verb), W('bildirmek', 'to inform', '알리다', pos.verb),
      W('emin', 'sure', '확신하는', pos.adj), W('eğer', 'if', '만약', pos.conj),
    ],
    listen: [
      P('Eğer zamanım olsaydı, her gün spor yapardım.', 'If I had had time, I would have done sport every day.', '시간이 있었다면 매일 운동했을 텐데.'),
      P('Sınavı geçmek istersen daha çok çalışmalısın.', 'If you want to pass the exam, you must study harder.', '시험에 합격하고 싶다면 더 열심히 공부해야 한다.'),
      P('Senin bu sınavı geçeceğine eminim.', "I'm sure you will pass this exam.", '네가 이 시험에 합격할 거라고 확신해.'),
      P('Ali yarın toplantıya katılamayacağını söyledi.', "Ali said he won't be able to attend the meeting tomorrow.", '알리는 내일 회의에 참석할 수 없다고 말했다.'),
    ],
    builds: [
      build('If I had had time, I would have done sport every day.', '시간이 있었다면 매일 운동했을 텐데.', ['Eğer', 'zamanım', 'olsaydı,', 'her gün', 'spor', 'yapardım.'], ['var', 'olacak']),
      build('The doctor told me to drink a lot of water.', '의사는 나에게 물을 많이 마시라고 했다.', ['Doktor', 'bana', 'bol su', 'içmemi', 'söyledi.'], ['içtiğimi', 'içip']),
    ],
    fillQ: fillTr,
    fill: fill(['Sınavı geçmek', null, 'daha çok çalışmalısın. Senin bu sınavı', null, 'eminim.'], ['istersen', 'geçeceğine'], ['istedin', 'geçince']),
    bubble: P('Doktor ne dedi?', 'What did the doctor say?', '의사가 뭐래?'),
    dialogue: [
      A('Doktor ne dedi?', 'What did the doctor say?', '의사가 뭐래?'),
      B('Bol su içmemi söyledi.', 'He told me to drink plenty of water.', '물을 많이 마시라고 했어.'),
      A('Ayşe toplantıya gelecek mi?', 'Is Ayşe coming to the meeting?', '아이셰는 회의에 와?'),
      B('Hayır, gelemeyeceğini bildirdi.', "No, she let us know she can't come.", '아니, 못 온다고 알렸어.'),
    ],
    q: g('What did the doctor tell B to drink?', '의사는 B에게 무엇을 마시라고 했어요?'),
    speaks: [
      speak(['Hava', 'güzel', 'olursa,', 'pikniğe', 'gideriz.'], "If the weather is nice, we'll go for a picnic.", '날씨가 좋으면 소풍을 갈 거야.'),
      speak(['Sınavı', 'geçeceğine', 'eminim.'], "I'm sure you'll pass the exam.", '네가 시험에 합격할 거라고 확신해.'),
    ],
    notes: [
      {
        h: g('Month 5 grammar', '5개월차 핵심 문법'),
        items: [
          N('-se/-sa · -(i)rse · -seydi', 'real condition · if (aorist) · unreal past', '실제 조건 · 현재 조건 · 실현 불가능한 가정'),
          N('-diğini söylemek · -(y)eceğini duymak', 'to say that … · to hear that … will', '~했다는 것을 말하다 · ~할 거라고 듣다'),
          N('-mesini/-masını söylemek', 'Reported orders and requests', '명령·요청의 간접화법'),
        ],
      },
      {
        h: g('Month 5 worksheet', '5개월차 실전 문제'),
        items: [
          N('Q8. Hava güzel ___, pikniğe gideriz.', '→ olsa (the only conditional option; for a real plan, olursa is most natural)', '→ olsa (보기 중 유일한 조건형; 실제 계획이면 olursa가 가장 자연스러움)'),
          N('Q9. Eğer zamanım ___, her gün spor yapardım.', '→ olsaydı', '→ olsaydı'),
          N('Q10. Sınavı geçmek ___ daha çok çalışmalısın.', '→ istersen', '→ istersen'),
          N('Q11. Doktor bana bol su ___ söyledi.', '→ içmemi (reported request)', '→ içmemi (요청의 간접화법)'),
          N('Q12. Ayşe yarın toplantıya ___ bildirdi. · Q13. Sınavı ___ eminim.', '→ gelemeyeceğini · geçeceğine', '→ gelemeyeceğini · geçeceğine'),
          N('Ali, yarın toplantıya katılamayacağını söyledi.', '→ Ali said he would not be able to attend tomorrow (katıl-ama-yacağ-ı-nı)', '→ 알리는 내일 참석할 수 없을 거라고 말했다'),
        ],
      },
    ],
  },
  {
    title: g('Linking words & logical reading', '고급 접속사와 논리 독해'),
    chapterTitle: 'Bağlaçlar · 6개월차',
    words: [
      W('yağmur', 'rain', '비'), W('dolayısıyla', 'therefore', '따라서', pos.conj),
      W('buna rağmen', 'nevertheless', '그럼에도 불구하고', pos.conj), W('oysa', 'whereas', '반면에', pos.conj),
      W('üstelik', 'moreover', '게다가', pos.conj), W('hava kirliliği', 'air pollution', '대기 오염'),
    ],
    listen: [
      P('Çok yorgundu; buna rağmen işini zamanında bitirdi.', 'He was very tired; nevertheless he finished on time.', '매우 피곤했지만 그럼에도 일을 제때 끝냈다.'),
      P('Kışın soğuk olur, oysa yazın çok sıcaktır.', "It's cold in winter, whereas summer is very hot.", '겨울은 춥다, 반면에 여름은 매우 덥다.'),
      P('Ekonomi büyüdü, dolayısıyla işsizlik azaldı.', 'The economy grew, so unemployment fell.', '경제가 성장했고, 따라서 실업이 줄었다.'),
      P('Fiyatlar hızla artıyor.', 'Prices are rising fast.', '물가가 빠르게 오르고 있다.'),
    ],
    builds: [
      build('It rained; nevertheless we went to the match.', '비가 왔다, 그럼에도 우리는 경기에 갔다.', ['Yağmur', 'yağdı,', 'buna rağmen', 'maça', 'gittik.'], ['çünkü', 'dolayısıyla']),
      build('He studied hard; however, he could not pass the exam.', '열심히 공부했지만 시험에 통과하지 못했다.', ['Çok', 'çalıştı;', 'ancak', 'sınavı', 'geçemedi.'], ['çünkü', 'ayrıca']),
    ],
    fillQ: fillTr,
    fill: fill(['Yağmur çok yağdı,', null, 'trafik kilitlendi. Proje başarılı oldu;', null, 'bütçenin altında kaldı.'], ['dolayısıyla', 'üstelik'], ['oysa', 'çünkü']),
    bubble: P('Dün trafik nasıldı?', 'How was the traffic yesterday?', '어제 교통은 어땠어?'),
    dialogue: [
      A('Dün trafik nasıldı?', 'How was the traffic yesterday?', '어제 교통은 어땠어?'),
      B('Yağmur çok yağdı, dolayısıyla trafik kilitlendi.', 'It rained a lot, so the traffic was gridlocked.', '비가 많이 와서 교통이 마비됐어.'),
      A('Projen nasıl gidiyor?', 'How is your project going?', '프로젝트는 어떻게 돼 가?'),
      B('Çok başarılı oldu; üstelik bütçenin altında kaldı.', 'It was very successful; moreover it stayed under budget.', '아주 성공적이었어. 게다가 예산보다 적게 들었어.'),
    ],
    q: g('Why was the traffic gridlocked?', '교통이 마비된 이유는?'),
    speaks: [
      speak(['Yağmur', 'çok', 'yağdı,', 'dolayısıyla', 'trafik', 'kilitlendi.'], 'It rained a lot, so the traffic was gridlocked.', '비가 많이 와서 교통이 마비됐다.'),
      speak(['Kışın', 'soğuk', 'olur,', 'oysa', 'yazın', 'çok', 'sıcaktır.'], "It's cold in winter, whereas summer is very hot.", '겨울은 춥다, 반면에 여름은 매우 덥다.'),
    ],
    notes: [
      {
        h: g('FLEX favourite linking words', 'FLEX 빈출 접속사'),
        items: [
          N('ancak · fakat · buna rağmen · oysa', 'but · but · nevertheless · whereas', '그러나 · 하지만 · 그럼에도 불구하고 · 반면에'),
          N('dolayısıyla · sonuç olarak · nedeniyle', 'therefore · in conclusion · because of', '따라서 · 결론적으로 · ~때문에'),
          N('ayrıca · üstelik · özellikle', 'also · moreover · especially', '또한 · 게다가 · 특히'),
          N('artmak / azalmak · etkilemek · gelişme · sürdürülebilirlik', 'rise / fall · affect · development · sustainability', '증가/감소하다 · 영향을 미치다 · 발전 · 지속 가능성'),
        ],
      },
      {
        h: g('Month 6 worksheet', '6개월차 실전 문제'),
        items: [
          N('Q14. Çok yorgundu; ___ işini zamanında bitirdi.', '→ buna rağmen', '→ buna rağmen'),
          N('Q15. Yağmur çok yağdı, ___ trafik kilitlendi.', '→ dolayısıyla', '→ dolayısıyla'),
          N('Q16. Kışın soğuk olur, ___ yazın çok sıcaktır.', '→ oysa', '→ oysa'),
          N('Q17. Proje çok başarılı oldu; ___ bütçenin altında kaldı.', '→ üstelik', '→ üstelik'),
          N('Q18–20. Air-pollution passage', 'Topic: air pollution · not a cause: more public transport use · solution: invest in renewable energy', '주제: 대기 오염 · 원인 아님: 대중교통 이용 증가 · 해결책: 재생 에너지 투자'),
        ],
      },
    ],
  },
  {
    title: g('Long reading: economy, society & technology', '분야별 장문 독해: 경제·사회·기술'),
    chapterTitle: 'Uzun Okuma · 7개월차',
    words: [
      W('zaman', 'time', '시간'), W('uzaktan çalışma', 'remote work', '원격근무'),
      W('dijitalleşme', 'digitalisation', '디지털화'), W('esneklik', 'flexibility', '유연성'),
      W('iş-yaşam dengesi', 'work-life balance', '일과 삶의 균형'), W('uzman', 'expert', '전문가'),
    ],
    listen: [
      P('Dijitalleşme çalışma kültürünü kökten dönüştürmüştür.', 'Digitalisation has radically transformed work culture.', '디지털화는 근무 문화를 근본적으로 바꾸었다.'),
      P('Birçok iş internet sayesinde her yerden yapılabilmektedir.', 'Many jobs can be done from anywhere thanks to the internet.', '많은 일이 인터넷 덕분에 어디서든 가능하다.'),
      P('Uzmanlar bu esnekliğin baskı yarattığına dikkat çekmektedir.', 'Experts point out that this flexibility creates pressure.', '전문가들은 이 유연성이 압박을 만든다고 지적한다.'),
      P('İş-yaşam dengesi bozulabilir.', 'Work-life balance can be upset.', '일과 삶의 균형이 무너질 수 있다.'),
    ],
    builds: [
      build('Digitalisation changed work culture.', '디지털화가 근무 문화를 바꾸었다.', ['Dijitalleşme', 'çalışma', 'kültürünü', 'değiştirdi.'], ['esneklik', 'uzman']),
      build('Many jobs can be done from anywhere.', '많은 일을 어디서든 할 수 있다.', ['Birçok', 'iş', 'her yerden', 'yapılabilir.'], ['yapıldı', 'hiçbir']),
    ],
    fillQ: fillTr,
    fill: fill(['Uzmanlar, bu', null, 'iş-yaşam', null, 'bozabileceğine dikkat çekiyor.'], ['esnekliğin', 'dengesini'], ['dijital', 'zamanı']),
    bubble: P('Uzaktan çalışmayı seviyor musun?', 'Do you like working remotely?', '원격근무 좋아해?'),
    dialogue: [
      A('Uzaktan çalışmayı seviyor musun?', 'Do you like working remotely?', '원격근무 좋아해?'),
      B('Evet, çok zaman kazanıyorum.', 'Yes, I save a lot of time.', '응, 시간을 많이 아껴.'),
      A('Peki zorlukları?', 'And the downsides?', '그럼 단점은?'),
      B('Sürekli ulaşılabilir olmak yorucu. İş-yaşam dengesi önemli.', 'Always being reachable is tiring. Work-life balance matters.', '항상 연락이 닿아야 하는 게 피곤해. 일과 삶의 균형이 중요해.'),
    ],
    q: g('What does B save by working remotely?', 'B는 원격근무로 무엇을 아껴요?'),
    speaks: [
      speak(['İş-yaşam', 'dengesi', 'çok', 'önemli.'], 'Work-life balance is very important.', '일과 삶의 균형은 매우 중요하다.'),
      speak(['Uzaktan', 'çalışma', 'zaman', 'kazandırıyor.'], 'Remote work saves time.', '원격근무는 시간을 아껴 준다.'),
    ],
    notes: [
      {
        h: g('Passage 1 · Economy & remote work', '지문 1 · 경제·원격근무'),
        items: [
          N('Son yıllarda … dijitalleşme, çalışma kültürünü kökten dönüştürmüştür.', 'Digitalisation has transformed work culture', '디지털화가 근무 문화를 근본적으로 바꿨다'),
          N('Ancak uzmanlar … "sürekli ulaşılabilir olma" baskısı …', 'But experts warn of "always reachable" pressure', '그러나 전문가들은 "항상 연락 가능해야 하는" 압박을 지적'),
          N('Q1. Main topic?', '→ ② both sides of digitalisation and remote work', '핵심 주제 → ② 디지털화와 원격근무 확산의 양면성'),
          N('Q2. The downside experts worry about?', '→ ② work-life balance can break down', '전문가들의 우려 → ② 일과 삶의 균형이 무너질 수 있다'),
        ],
      },
      {
        h: g('Speed-reading strategy', '속독 전략'),
        items: [
          N('1 · First sentence', 'The topic', '첫 문장 = 주제'),
          N('2 · After ancak / fakat / ne var ki', "The writer's key claim", '역접 접속사 뒤 = 핵심 주장'),
          N('3 · Last sentence', 'The conclusion', '마지막 문장 = 결론'),
          N('Weekly plan', '3 economy/society passages + 2 culture/history passages', '주 3회 시사·경제, 주 2회 문화·역사 지문'),
        ],
      },
    ],
  },
  {
    title: g('Killer grammar questions', '고난도 문법 킬러 유형'),
    chapterTitle: 'Zor Dilbilgisi · 8개월차',
    words: [
      W('enerjik', 'energetic', '활기찬', pos.adj), W('zorluk', 'difficulty', '어려움'),
      W('rağmen', 'despite (+ dative -e/-a)', '~에도 불구하고 (여격 + rağmen)', pos.conj), W('konuşulmak', 'to be talked about', '이야기되다', pos.verb),
      W('sınav', 'exam', '시험'), W('proje', 'project', '프로젝트'),
    ],
    listen: [
      P('Spor yaptıkça kendini daha enerjik hissedeceksin.', 'The more you exercise, the more energetic you will feel.', '운동을 할수록 더 활기차게 느낄 거야.'),
      P('Bütün zorluklara rağmen projesini başarıyla tamamladı.', 'Despite all the difficulties she completed her project.', '모든 어려움에도 불구하고 프로젝트를 성공적으로 마쳤다.'),
      P('Bu konu hakkında daha önce konuşulmamıştı.', 'This topic had not been talked about before.', '이 주제에 대해 이전에 이야기된 적이 없었다.'),
      P('Çok çalışmasına rağmen sınavı kazanamadı.', "Although he worked hard, he didn't pass the exam.", '열심히 공부했음에도 시험에 붙지 못했다.'),
    ],
    builds: [
      build('The more you exercise, the more energetic you will feel.', '운동을 할수록 더 활기차게 느낄 것이다.', ['Spor', 'yaptıkça', 'kendini', 'daha', 'enerjik', 'hissedeceksin.'], ['yapınca', 'yapmadan']),
      build('Despite all the difficulties she finished her project.', '모든 어려움에도 불구하고 프로젝트를 마쳤다.', ['Bütün', 'zorluklara', 'rağmen', 'projesini', 'tamamladı.'], ['göre', 'zorluklar']),
    ],
    fillQ: fillTr,
    fill: fill(['Bu konu hakkında daha önce', null, '. Çok', null, 'rağmen sınavı kazanamadı.'], ['konuşulmamıştı', 'çalışmasına'], ['konuşuyorum', 'çalıştı']),
    bubble: P('Spor yaptıkça daha enerjik hissediyorum!', 'The more I exercise, the more energetic I feel!', '운동할수록 더 활기차!'),
    dialogue: [
      A('Spor yaptıkça daha enerjik hissediyorum.', 'The more I exercise, the more energetic I feel.', '운동할수록 더 활기차게 느껴져.'),
      B('Ben de! Bütün zorluklara rağmen her gün koşuyorum.', 'Me too! Despite everything, I run every day.', '나도! 모든 어려움에도 매일 달려.'),
    ],
    q: g('How does A feel the more they exercise?', 'A는 운동할수록 어떻게 느껴요?'),
    speaks: [
      speak(['Spor', 'yaptıkça', 'daha', 'enerjik', 'hissediyorum.'], 'The more I exercise, the more energetic I feel.', '운동할수록 더 활기차게 느낀다.'),
      speak(['Bütün', 'zorluklara', 'rağmen', 'başardı.'], 'Despite all the difficulties, she succeeded.', '모든 어려움에도 불구하고 해냈다.'),
    ],
    notes: [
      {
        h: g('Month 8 worksheet', '8개월차 실전 문제'),
        items: [
          N('Q3. Spor ___ kendini daha enerjik hissedeceksin.', '→ ① yaptıkça (-dikçe: the more …)', '→ ① yaptıkça (-dikçe ~할수록)'),
          N('Q4. Which sentence is wrong?', '→ ④ "Çok çalıştı rağmen…" — rağmen needs noun + dative: çalışmasına rağmen', '어법상 어색한 문장 → ④ rağmen은 명사+여격(-e rağmen): çalışmasına rağmen'),
          N('Q5. Bütün zorluklara ___ …', '→ ② rağmen', '→ ② rağmen'),
          N('Q6. Bu konu hakkında daha önce konuşulmamıştı.', '→ ① It had not been talked about before (konuş-ul-ma-mış-tı: passive + negative + pluperfect)', '→ ① 이전에 이야기된 적이 없었다 (피동+부정+과거완료)'),
        ],
      },
      {
        h: g('Grammar traps', '문법 함정 유형'),
        items: [
          N('Consonant changes · exceptions', 'kitap → kitabı, but sepet → sepeti', '자음동화와 예외: kitap → kitabı, sepet → sepeti'),
          N('Double negatives', 'Hiç kimse gelmedi = Nobody came', '부정어 중복: Hiç kimse gelmedi = 아무도 오지 않았다'),
          N('-dik vs -ecek', 'okuduğum kitap (the book I read) · okuyacağım kitap (the book I will read)', '관형형 시제: 내가 읽은 책 · 내가 읽을 책'),
          N('Listening', 'Catch numbers, dates, places and the speaker\'s attitude (for / against / worried)', '듣기: 숫자·날짜·장소·화자의 태도 잡기'),
        ],
      },
    ],
  },
  {
    title: g('Final mock test & review', '파이널 실전 모의고사'),
    chapterTitle: 'Deneme Sınavı · 9개월차',
    words: [
      W('düşüş', 'fall, decrease', '감소, 하락'), W('artış', 'rise, increase', '증가'),
      W('yakalanmak', 'to be caught', '체포되다, 잡히다', pos.verb), W('yasa', 'law', '법'),
      W('ne var ki', 'however', '그러나', pos.conj), W('dikkat çekmek', 'to draw attention to', '주목을 끌다, 환기하다', pos.verb),
    ],
    listen: [
      P('Trafik kazalarında ciddi bir düşüş yaşandı.', 'There was a serious fall in traffic accidents.', '교통사고가 크게 감소했다.'),
      P('Hırsız polis tarafından dün gece yakalandı.', 'The thief was caught by the police last night.', '도둑은 어젯밤 경찰에 체포되었다.'),
      P('Çevre dostudur; ne var ki maliyeti yüksektir.', "It's eco-friendly; however, the cost is high.", '친환경적이다; 그러나 비용이 높다.'),
      P('Rapor, küresel ısınmanın tehlikelerine dikkat çekiyor.', 'The report draws attention to the dangers of global warming.', '보고서는 지구 온난화의 위험을 환기한다.'),
    ],
    builds: [
      build('The thief was caught by the police last night.', '도둑은 어젯밤 경찰에 의해 체포되었다.', ['Hırsız', 'polis', 'tarafından', 'dün gece', 'yakalandı.'], ['yakaladı', 'yakalattı']),
      build('The report draws attention to the dangers of global warming.', '보고서는 지구 온난화의 위험에 주목한다.', ['Rapor,', 'küresel ısınmanın', 'tehlikelerine', 'dikkat çekiyor.'], ['ne var ki', 'artış']),
    ],
    fillQ: fillTr,
    fill: fill(['Yenilenebilir enerji çevre dostudur;', null, 'ilk kurulum maliyetleri', null, 'yüksektir.'], ['ne var ki', 'oldukça'], ['dolayısıyla', 'üstelik']),
    bubble: P('Yeni yasa yürürlüğe girdi.', 'The new law has come into force.', '새 법이 시행되었다.'),
    dialogue: [
      A('Yeni yasa yürürlüğe girdi mi?', 'Has the new law come into force?', '새 법이 시행됐어?'),
      B('Evet, trafik kazalarında ciddi bir düşüş yaşandı.', 'Yes, and traffic accidents have fallen sharply.', '응, 교통사고가 크게 줄었어.'),
      A('Hırsız da yakalandı mı?', 'And was the thief caught?', '도둑도 잡혔어?'),
      B('Evet, dün gece polis tarafından yakalandı.', 'Yes, the police caught him last night.', '응, 어젯밤 경찰에 잡혔어.'),
    ],
    q: g('What happened to traffic accidents?', '교통사고는 어떻게 되었어요?'),
    speaks: [
      speak(['Trafik', 'kazalarında', 'ciddi', 'bir', 'düşüş', 'yaşandı.'], 'Traffic accidents fell sharply.', '교통사고가 크게 감소했다.'),
      speak(['Rapor,', 'tehlikelere', 'dikkat', 'çekiyor.'], 'The report draws attention to the dangers.', '보고서는 위험을 환기한다.'),
    ],
    notes: [
      {
        h: g('Month 9 mock test', '9개월차 모의고사'),
        items: [
          N('Q7. … trafik kazalarında ciddi bir ___ yaşandı. (decrease)', '→ ② düşüş', '→ ② düşüş (감소/하락)'),
          N('Q8. Hırsız polis tarafından dün gece ___. (was arrested)', '→ ③ yakalandı', '→ ③ yakalandı (체포되다)'),
          N('Q9. Çevre dostudur; ___ ilk kurulum maliyetleri oldukça yüksektir.', '→ ④ ne var ki (however)', '→ ④ ne var ki (그러나)'),
          N('Q10. dikkat çekmek', '→ ② to draw attention to', '→ ② 주목을 끌다 / 환기하다'),
          N('Yeni köprü geçen yıl ___. · Çok çalıştı; ___ sınavı geçemedi.', '→ yapıldı · ancak', '→ yapıldı · ancak'),
        ],
      },
      {
        h: g('Final check', '파이널 점검'),
        items: [
          N('Twice a week', 'Timed listening + reading practice', '주 2회 듣기+읽기 타임어택'),
          N('Wrong-answer notebook', 'Review every mistake once more', '오답 노트 전수 복습'),
          N('Vocabulary goal', '2,000–2,500 words · make a one-page summary for exam day', '어휘 누적 2,000~2,500개 · 시험장용 요약집'),
          N('Daily hour', '15 min words · 15 min grammar · 20 min reading · 10 min listening & mistakes', '어휘 15분 · 문법 15분 · 독해 20분 · 듣기/오답 10분'),
        ],
      },
    ],
  },
];

/* ====================== TYS ====================== */
const TYS: Lesson[] = [
  {
    title: g('A1 communication: about me', 'A1 기초 의사소통: 자기소개'),
    chapterTitle: 'Tanışma · 1개월차',
    words: [
      W('mantı', 'Turkish dumplings', '만트 (터키식 만두)'), W('yaşamak', 'to live', '살다', pos.verb),
      W('şef', 'chef', '셰프, 요리사'), W('aile', 'family', '가족'),
      W('boş zaman', 'free time', '여가 시간'), W('her sabah', 'every morning', '매일 아침', pos.adv),
    ],
    listen: [
      P('Benim adım Mehmet. 24 yaşındayım.', "My name is Mehmet. I'm 24.", '제 이름은 메흐메트, 24살이에요.'),
      P("İstanbul'da yaşıyorum.", 'I live in Istanbul.', '이스탄불에 살아요.'),
      P('Bir restoranda şef olarak çalışıyorum.', 'I work as a chef in a restaurant.', '식당에서 셰프로 일해요.'),
      P('Yemek yapmayı çok seviyorum.', 'I really love cooking.', '요리하는 걸 정말 좋아해요.'),
    ],
    builds: [
      build('I work as a chef in a restaurant.', '식당에서 셰프로 일합니다.', ['Bir', 'restoranda', 'şef', 'olarak', 'çalışıyorum.'], ['için', 'gibi']),
      build('I really love cooking.', '요리하는 것을 정말 좋아합니다.', ['Yemek', 'yapmayı', 'çok', 'seviyorum.'], ['gidiyorum', 'veriyorum']),
    ],
    fillQ: g('Okuma — complete Mehmet\'s text:', 'Okuma — 메흐메트의 글을 완성하세요:'),
    fill: fill(["İstanbul'da", null, '. Bir restoranda şef', null, 'çalışıyorum.'], ['yaşıyorum', 'olarak'], ['uyuyorum', 'kadar']),
    bubble: P('Kendinizi tanıtır mısınız?', 'Could you introduce yourself?', '자기소개를 해 주시겠어요?'),
    dialogue: [
      A('Nerelisiniz ve nerede yaşıyorsunuz?', 'Where are you from and where do you live?', '어느 나라 사람이고 어디에 사세요?'),
      B("Koreliyim, Seul'de yaşıyorum.", "I'm Korean and I live in Seoul.", '한국 사람이고 서울에 살아요.'),
      A('En sevdiğiniz yemek nedir?', 'What is your favourite food?', '가장 좋아하는 음식은 뭐예요?'),
      B('Mantı, çünkü çok lezzetli.', 'Mantı, because it is delicious.', '만트요, 정말 맛있거든요.'),
    ],
    q: g("What is B's favourite food?", 'B가 가장 좋아하는 음식은?'),
    speaks: [
      speak(['Benim', 'adım', 'Mehmet,', '24', 'yaşındayım.'], "My name is Mehmet, I'm 24.", '제 이름은 메흐메트, 24살입니다.'),
      speak(['Boş', 'zamanlarımda', 'kitap', 'okuyorum.'], 'In my free time I read books.', '여가 시간에는 책을 읽어요.'),
    ],
    notes: [
      {
        h: g('About TYS', 'TYS 시험 소개'),
        items: [
          N('Yunus Emre Enstitüsü', 'International Turkish certificate (CEFR B2–C1 for study or work)', '유누스 엠레 인스티튜트 주관, 유학·취업용 국제 공인 자격'),
          N('Okuma · Dinleme · Yazma · Konuşma', 'Reading · listening · writing · 1:1 speaking', '읽기 · 듣기 · 쓰기 · 1:1 대면 말하기'),
          N('ı / i · ğ · ş', 'Spell carefully from day one — writing is marked', '쓰기 감점을 피하려면 처음부터 철자 정확히'),
        ],
      },
      {
        h: g('Month 1 worksheet', '1개월차 실전 문제'),
        items: [
          N("Q1–3. İstanbul'da (1). Bir restoranda şef (2) çalışıyorum. Yemek yapmayı çok (3).", '→ yaşıyorum · olarak · seviyorum', '→ yaşıyorum · olarak · seviyorum'),
          N('Yazma 1 (50–70 words)', 'Introduce yourself, your family and your day: Benim adım… · …yaşındayım · Her sabah… · Boş zamanlarımda…', '자신·가족·하루 일과 소개: Benim adım… · …yaşındayım · Her sabah… · Boş zamanlarımda…'),
          N('Konuşma', 'Nerelisiniz? · Ailenizde kaç kişi var? · En sevdiğiniz yemek nedir? Neden?', '어디 출신? · 가족은 몇 명? · 좋아하는 음식과 이유'),
        ],
      },
    ],
  },
  {
    title: g('A2–B1: notices, ordering & exchanges', 'A2~B1: 안내문·주문·교환 요청'),
    chapterTitle: 'Günlük Hayat · 2개월차',
    words: [
      W('ayran', 'ayran (yogurt drink)', '아이란 (요구르트 음료)'), W('mercimek çorbası', 'lentil soup', '렌틸콩 수프'),
      W('döner', 'döner kebab', '되네르 케밥'), W('kütüphane', 'library', '도서관'),
      W('kapalı', 'closed', '닫힌', pos.adj), W('beden', 'size (clothes)', '사이즈'),
    ],
    listen: [
      P('Kütüphanemiz iki hafta kapalı olacaktır.', 'Our library will be closed for two weeks.', '도서관은 2주간 문을 닫습니다.'),
      P('Kitap iade süreleri otomatik olarak uzatılmıştır.', 'Return dates have been extended automatically.', '반납 기한은 자동으로 연장되었습니다.'),
      P('İçecek olarak bir şey ister misiniz?', 'Would you like something to drink?', '음료는 뭐로 하시겠어요?'),
      P('Bu kazağı dün aldım ama bana küçük geldi.', 'I bought this jumper yesterday but it is too small.', '어제 이 스웨터를 샀는데 저한테 작아요.'),
    ],
    builds: [
      build('Can I exchange it for a bigger size?', '한 사이즈 큰 걸로 바꿀 수 있을까요?', ['Bir', 'büyük', 'bedenle', 'değiştirebilir', 'miyim?'], ['küçük', 'aldım']),
      build('Last summer I went to Antalya.', '지난여름에 안탈리아에 갔어요.', ['Geçen', 'yaz', "Antalya'ya", 'gittim.'], ['gideceğim', 'gidiyorum']),
    ],
    fillQ: g('Okuma — the library notice:', 'Okuma — 도서관 공지:'),
    fill: fill(['Kütüphanemiz tadilat nedeniyle iki hafta', null, 'olacaktır. İade süreleri', null], ['kapalı', 'uzatılmıştır.'], ['açık', 'kısaltılmıştır.']),
    bubble: P('Ne alırsınız?', 'What would you like?', '무엇을 드릴까요?'),
    dialogue: [
      A('Hoş geldiniz efendim, ne alırsınız?', 'Welcome, what would you like?', '어서 오세요, 무엇을 드릴까요?'),
      B('Bir mercimek çorbası ve bir porsiyon döner istiyorum.', "I'd like a lentil soup and a portion of döner.", '렌틸콩 수프 하나랑 되네르 1인분 주세요.'),
      A('İçecek olarak bir şey ister misiniz?', 'Anything to drink?', '음료는요?'),
      B('Evet, bir ayran lütfen.', 'Yes, an ayran please.', '네, 아이란 하나 주세요.'),
    ],
    q: g('What does B order to drink?', 'B는 음료로 무엇을 주문해요?'),
    speaks: [
      speak(['Bir', 'büyük', 'bedenle', 'değiştirebilir', 'miyim?'], 'Can I exchange it for a bigger size?', '큰 사이즈로 바꿀 수 있을까요?'),
      speak(['Geçen', 'yaz', "Antalya'ya", 'gittim.'], 'Last summer I went to Antalya.', '지난여름에 안탈리아에 갔어요.'),
    ],
    notes: [
      {
        h: g('Month 2 worksheet', '2개월차 실전 문제'),
        items: [
          N('Q4. DUYURU — library notice', '→ ① closed for two weeks from Monday 15 June (return dates are extended)', '→ ① 6월 15일부터 2주간 휴관 (반납 기한은 연장됨)'),
          N('Q5. Dinleme — what did the customer NOT order?', '→ ④ Turkish coffee (they ordered lentil soup, döner, ayran)', '→ ④ 터키 커피 (주문: 렌틸콩 수프, 되네르, 아이란)'),
          N('Yazma 2 (80–100 words)', 'Where did you go last summer and what did you do? Use the past tense -di', '지난여름 어디에 가서 무엇을 했나요? 과거시제 -di 사용'),
          N('Konuşma · role-play', 'Merhaba, bu kazağı dün buradan aldım ama bana küçük geldi. Bir büyük bedenle değiştirebilir miyim?', '모범 답안: 어제 산 스웨터가 작아요, 큰 사이즈로 바꿀 수 있을까요?'),
        ],
      },
      {
        h: g('Months 1–2 roadmap', '1~2개월차 로드맵'),
        items: [
          N('Weeks 1–4', 'Alphabet, vowel harmony, cases, tenses, daily-routine essay (50 words), daha / en, çünkü', '알파벳·모음조화·격조사·시제·하루 일과 에세이·비교급·çünkü'),
          N('Weeks 5–8', '-ebil (can), -meli (must), linking clauses, travel review (100 words), essay & interview practice', '가능·의무, 문장 연결, 여행 후기, 쓰기·말하기 유형 훈련'),
        ],
      },
    ],
  },
  {
    title: g('B1–B2: opinion essays & interviews', 'B1~B2: 논술 에세이와 인터뷰'),
    chapterTitle: 'Kompozisyon · 3개월차',
    words: [
      W('dinleme', 'listening', '듣기'), W('avantaj', 'advantage', '장점'),
      W('dezavantaj', 'disadvantage', '단점'), W('ikram etmek', 'to offer, to treat (a guest)', '대접하다', pos.verb),
      W('misafir', 'guest', '손님'), W('sonuç olarak', 'in conclusion', '결론적으로', pos.conj),
    ],
    listen: [
      P('Hadi bir çay içelim!', "Let's have a tea!", '차 한잔하자!'),
      P('Ev sahibi önce çay veya Türk kahvesi ikram eder.', 'The host first offers tea or Turkish coffee.', '집주인은 먼저 차나 터키 커피를 대접한다.'),
      P('İlk olarak, büyük şehirde iş imkânı çoktur.', 'Firstly, big cities have many job opportunities.', '첫째로, 대도시에는 일자리가 많다.'),
      P('Buna rağmen hayat çok pahalıdır.', 'Nevertheless, life is very expensive.', '그럼에도 생활비가 매우 비싸다.'),
    ],
    builds: [
      build("Let's have a tea!", '차 한잔하자!', ['Hadi', 'bir', 'çay', 'içelim!'], ['yiyelim', 'yazalım']),
      build('In conclusion, city life has advantages and disadvantages.', '결론적으로 도시 생활에는 장단점이 있다.', ['Sonuç olarak,', 'şehir', 'hayatının', 'avantajları', 've', 'dezavantajları', 'var.'], ['Ayrıca', 'yok']),
    ],
    fillQ: g('Okuma — Turkish hospitality:', 'Okuma — 터키의 손님 접대:'),
    fill: fill(['Ev sahibi misafire çay', null, 'Arkadaşına: Hadi bir çay', null], ['ikram eder.', 'içelim!'], ['unutur.', 'yiyelim!']),
    bubble: P('En çok nerede zorlanıyorsunuz?', 'What do you find hardest?', '어디가 가장 어려워요?'),
    dialogue: [
      A('Yabancı dil öğrenirken en çok nerede zorlanıyorsunuz?', 'What do you find hardest when learning a language?', '외국어를 배울 때 어떤 부분이 가장 어렵나요?'),
      B('Açıkçası dinlemede zorlanıyorum, çünkü insanlar çok hızlı konuşuyor.', 'Honestly, listening — people speak very fast.', '솔직히 듣기가 어려워요, 사람들이 너무 빨리 말하거든요.'),
      A('İnternet hayatımızı nasıl değiştirdi?', 'How has the internet changed our lives?', '인터넷이 우리 삶을 어떻게 바꿨나요?'),
      B('İlk olarak bilgiye hızla ulaşıyoruz. Buna rağmen yüz yüze iletişim azaldı.', 'Firstly, we reach information fast. Nevertheless, face-to-face contact has fallen.', '첫째로 정보에 빨리 닿아요. 그럼에도 대면 소통은 줄었어요.'),
    ],
    q: g('What does B find hardest?', 'B가 가장 어려워하는 것은?'),
    speaks: [
      speak(['İlk', 'olarak,', 'ayrıca,', 'sonuç', 'olarak'], 'Firstly, also, in conclusion', '첫째로, 또한, 결론적으로'),
      speak(['Dinlemede', 'zorlanıyorum.'], 'I find listening difficult.', '듣기가 어려워요.'),
    ],
    notes: [
      {
        h: g('Month 3 worksheet', '3개월차 실전 문제'),
        items: [
          N('Q6. "Hadi bir çay ___"', '→ ② içelim (let\'s drink)', '→ ② içelim'),
          N('Misafire çay veya Türk kahvesi ___.', '→ ② ikram eder (offers)', '→ ② ikram eder (대접하다)'),
          N('Yazma 3 (120–150 words)', 'Advantages and disadvantages of big-city life — use İlk olarak, Ayrıca, Buna rağmen, Sonuç olarak', '대도시 생활의 장단점 — İlk olarak, Ayrıca, Buna rağmen, Sonuç olarak 사용'),
          N('Konuşma', 'Dil öğrenirken en çok nerede zorlanıyorsunuz? · İnternet hayatımızı nasıl değiştirdi?', '외국어의 어려운 점 · 인터넷이 바꾼 삶'),
        ],
      },
      {
        h: g('Months 3 roadmap (weeks 9–12)', '3개월차 로드맵 (9~12주)'),
        items: [
          N('Week 9 · Okuma', 'Summaries, gap inference, main idea', '장문 요약·빈칸 추론·주제 파악'),
          N('Week 10 · Dinleme', 'Note-taking on radio, news and conversations', '라디오·뉴스·대화 노트테이킹'),
          N('Week 11 · Yazma', 'A 150+ word for/against essay', '찬반 논술 150단어 이상'),
          N('Week 12', 'Full 4-skill mock test and timing', '4대 영역 모의고사와 시간 배분'),
          N('Restoranda: Affedersiniz, ben bunu sipariş etmedim…', 'Model answer when the wrong dish arrives: "…Ben mercimek çorbası istemiştim. Değiştirebilir misiniz?"', '잘못 나온 음식 모범 답안: "…렌틸콩 수프를 주문했었어요. 바꿔 주실 수 있나요?"'),
        ],
      },
    ],
  },
  {
    title: g('B1: articles, formal emails & opinions', 'B1: 기사 요약·공식 이메일·의견 말하기'),
    chapterTitle: 'Resmi E-posta · 4개월차',
    words: [
      W('Türkçe kursu', 'Turkish course', '터키어 강좌'), W('Sayın Yetkili', 'Dear Sir or Madam', '담당자님께', pos.phrase),
      W('bilgi almak', 'to get information', '정보를 얻다', pos.verb), W('Saygılarımla', 'Yours sincerely', '존경을 담아 (맺음말)', pos.phrase),
      W('zaman tasarrufu', 'saving time', '시간 절약'), W('Bence', 'in my opinion', '내 생각에는', pos.adv),
    ],
    listen: [
      P('Pandemi sonrasında uzaktan çalışma hızla yaygınlaştı.', 'After the pandemic, remote work spread quickly.', '팬데믹 이후 원격근무가 빠르게 확산되었다.'),
      P('Bu durum çalışanlara zaman tasarrufu sağlıyor.', 'This saves employees time.', '이는 직원들에게 시간을 절약해 준다.'),
      P('Kurs hakkında bilgi almak istiyorum.', "I'd like to get information about the course.", '강좌에 대해 문의하고 싶습니다.'),
      P('Bana göre ofiste çalışmak daha verimli.', 'In my view, working in the office is more productive.', '제 생각엔 사무실 근무가 더 효율적이에요.'),
    ],
    builds: [
      build("I'd like to get information about the course.", '강좌에 대해 정보를 얻고 싶습니다.', ['Kurs', 'hakkında', 'bilgi', 'almak', 'istiyorum.'], ['vermek', 'için']),
      build('Remote work saves time.', '원격근무는 시간을 절약해 준다.', ['Uzaktan', 'çalışma', 'zaman', 'tasarrufu', 'sağlıyor.'], ['azaltıyor', 'ofis']),
    ],
    fillQ: g('Yazma — a formal email:', 'Yazma — 공식 이메일:'),
    fill: fill([null, 'Yetkili, Türkçe kursu hakkında bilgi almak istiyorum.', null, 'Ayşe Kim'], ['Sayın', 'Saygılarımla,'], ['Merhaba', 'Görüşürüz,']),
    bubble: P('Size nasıl yardımcı olabilirim?', 'How can I help you?', '무엇을 도와드릴까요?'),
    dialogue: [
      A('Merhaba, size nasıl yardımcı olabilirim?', 'Hello, how can I help you?', '안녕하세요, 무엇을 도와드릴까요?'),
      B('Türkçe kursu hakkında bilgi almak istiyorum.', "I'd like information about the Turkish course.", '터키어 강좌에 대해 문의하고 싶어요.'),
      A('Tabii, e-posta adresinizi alabilir miyim?', 'Of course, may I have your email address?', '물론이죠, 이메일 주소를 알려 주시겠어요?'),
    ],
    q: g('What does B want information about?', 'B는 무엇에 대해 문의해요?'),
    speaks: [
      speak(['Kurs', 'hakkında', 'bilgi', 'almak', 'istiyorum.'], "I'd like information about the course.", '강좌에 대해 문의하고 싶습니다.'),
      speak(['Bence', 'evden', 'çalışmak', 'daha', 'verimli.'], 'In my opinion, working from home is more productive.', '제 생각엔 재택근무가 더 효율적이에요.'),
    ],
    notes: [
      {
        h: g('Month 4 worksheet', '4개월차 실전 문제'),
        items: [
          N('Q1. Uzaktan Çalışmanın Yaygınlaşması', '→ ② remote work has the advantage of saving time', '→ ② 원격근무는 시간을 절약해 주는 장점이 있다'),
          N('Yazma 1 (100–120 words)', 'A formal email asking a university or company for information: Sayın Yetkili · … hakkında bilgi almak istiyorum · Saygılarımla', '공식 문의 이메일: Sayın Yetkili · … hakkında bilgi almak istiyorum · Saygılarımla'),
          N('Konuşma', 'Hayatınızda aldığınız en zor karar neydi? · Evden mi ofiste mi çalışmak daha verimli?', '인생에서 가장 어려운 결정 · 재택 vs 사무실 근무'),
        ],
      },
      {
        h: g('Month 4 roadmap', '4개월차 로드맵'),
        items: [
          N('Bence · Bana göre · Sanırım', 'In my opinion · In my view · I think', '내 생각에는 · 내가 보기에 · ~인 것 같아요'),
          N('Grammar', 'Passive, causative, -se/-sa conditions, reported speech', '피동·사동·조건절·간접화법'),
          N('Practice', 'A 120-word experience essay twice a week; describe a photo for 1 minute', '경험 에세이 120단어 주 2회, 사진 1분 묘사'),
          N('Daily hour', '15 min reading + copying · 15 min listening · 15 min writing · 15 min speaking (record yourself)', '읽기 15 · 듣기 15 · 쓰기 15 · 말하기 15분 (녹음 권장)'),
        ],
      },
    ],
  },
  {
    title: g('B1–B2: listening for details & role-plays', 'B1~B2: 정보 파악 듣기와 롤플레이'),
    chapterTitle: 'Dinleme · 5개월차',
    words: [
      W('klima', 'air conditioning', '에어컨'), W('geri dönüşüm', 'recycling', '재활용'),
      W('bez çanta', 'cloth bag', '천 가방, 에코백'), W('tasarruf', 'saving', '절약'),
      W('plastik', 'plastic', '플라스틱'), W('resepsiyon', 'reception', '프런트'),
    ],
    listen: [
      P('Öncelikle plastik kullanımını azaltmalıyız.', 'First of all, we must use less plastic.', '우선 플라스틱 사용을 줄여야 합니다.'),
      P('Alışverişe giderken bez çanta kullanmak önemlidir.', 'Using a cloth bag when shopping is important.', '장볼 때 천 가방을 쓰는 것이 중요합니다.'),
      P('Ayrıca geri dönüşüme dikkat etmeliyiz.', 'We should also pay attention to recycling.', '또한 재활용에 신경 써야 합니다.'),
      P('Odamdaki klima çalışmıyor.', "The air conditioning in my room isn't working.", '방 에어컨이 고장 났어요.'),
    ],
    builds: [
      build('Could you send someone or change my room?', '사람을 보내 주시거나 방을 바꿔 주실 수 있나요?', ['Birini', 'gönderebilir', 'misiniz', 'veya', 'odamı', 'değiştirebilir', 'misiniz?'], ['ve', 'çalışmıyor']),
      build('We must reduce plastic use.', '플라스틱 사용을 줄여야 한다.', ['Plastik', 'kullanımını', 'azaltmalıyız.'], ['artırmalıyız', 'geri']),
    ],
    fillQ: g('Dinleme — complete what Yılmaz says:', 'Dinleme — 일마즈의 말을 완성하세요:'),
    fill: fill(['Alışverişe giderken', null, 'kullanmak ve suyu', null, 'harcamak çok önemlidir.'], ['bez çanta', 'tasarruflu'], ['plastik', 'hızlı']),
    bubble: P('Resepsiyon, buyurun.', 'Reception, how can I help?', '프런트입니다, 말씀하세요.'),
    dialogue: [
      A('Resepsiyon, buyurun.', 'Reception, how can I help?', '프런트입니다, 말씀하세요.'),
      B('Merhaba, 304 numaralı odadan arıyorum. Odamdaki klima çalışmıyor ve oda çok sıcak.', "Hello, I'm calling from room 304. The air conditioning isn't working and it's very hot.", '안녕하세요, 304호인데요. 에어컨이 고장 나서 방이 너무 더워요.'),
      A('Özür dileriz, hemen birini gönderiyoruz.', "We're sorry, we'll send someone right away.", '죄송합니다, 바로 사람을 보내 드릴게요.'),
      B('Teşekkür ederim.', 'Thank you.', '감사합니다.'),
    ],
    q: g("What isn't working in B's room?", 'B의 방에서 무엇이 고장 났어요?'),
    speaks: [
      speak(['304', 'numaralı', 'odadan', 'arıyorum.'], "I'm calling from room 304.", '304호에서 전화드려요.'),
      speak(['Odamdaki', 'klima', 'çalışmıyor', 've', 'oda', 'çok', 'sıcak.'], "My room's AC isn't working and it's very hot.", '방 에어컨이 고장 나서 너무 더워요.'),
    ],
    notes: [
      {
        h: g('Month 5 worksheet', '5개월차 실전 문제'),
        items: [
          N('Q2. Dinleme — what did Yılmaz NOT mention?', '→ ④ not flying (he said: less plastic, cloth bags, save water, recycle)', '→ ④ 비행기 타지 않기 (언급: 플라스틱 줄이기, 에코백, 물 절약, 재활용)'),
          N('Yazma 2 (130–150 words)', 'Social media and young people: Giriş – Avantajlar – Dezavantajlar – Sonuç', 'SNS가 청소년에게 미치는 영향: 서론–장점–단점–결론'),
          N('Konuşma · role-play model', 'Merhaba, 304 numaralı odadan arıyorum… Birini gönderebilir misiniz veya odamı değiştirebilir misiniz?', '호텔 고장 신고 모범 답안'),
        ],
      },
      {
        h: g('Month 5 roadmap', '5개월차 로드맵'),
        items: [
          N('Okuma', 'Notices, adverts, interviews, short essays — find the purpose and the facts', '안내문·광고·인터뷰에서 글의 목적과 세부 사실 찾기'),
          N('Dinleme', 'Talks and lectures — note numbers, conditions and reasons', '발표·강연 듣기 — 숫자·조건·이유 메모'),
          N('Yazma', 'Formal letters: Sayın Yetkili … Gereğini arz ederim', '공식 편지 형식: Sayın Yetkili … Gereğini arz ederim'),
        ],
      },
    ],
  },
  {
    title: g('B2 essay structure & debate', 'B2 에세이 구조와 토론'),
    chapterTitle: 'Deneme Yazısı · 6개월차',
    words: [
      W('meslek', 'profession', '직업'), W('yapay zekâ', 'artificial intelligence', '인공지능'),
      W('özellikle', 'especially', '특히', pos.adv), W('giriş', 'introduction', '서론'),
      W('sonuç', 'conclusion', '결론'), W('görüş', 'opinion', '의견'),
    ],
    listen: [
      P('Günümüzde yapay zekâ konusu oldukça önem kazanmıştır.', 'Nowadays the topic of AI has become very important.', '오늘날 인공지능 주제는 매우 중요해졌습니다.'),
      P('İlk olarak… İkinci olarak… Bunun yanı sıra…', 'Firstly… Secondly… Besides this…', '첫째로… 둘째로… 이 외에도…'),
      P('Örneğin, birçok fabrikada robotlar çalışıyor.', 'For example, robots work in many factories.', '예를 들어 많은 공장에서 로봇이 일합니다.'),
      P('Özetlemek gerekirse, yapay zekâ hem fırsat hem risktir.', 'To sum up, AI is both an opportunity and a risk.', '요약하자면 인공지능은 기회이자 위험입니다.'),
    ],
    builds: [
      build('Nowadays the topic of AI has become very important.', '오늘날 인공지능 주제는 매우 중요해졌다.', ['Günümüzde', 'yapay zekâ', 'konusu', 'oldukça', 'önem', 'kazanmıştır.'], ['kaybetmiştir', 'Sonuç olarak']),
      build('In my opinion, new professions will appear.', '내 생각에 새로운 직업이 생길 것이다.', ['Bence', 'yeni', 'meslekler', 'ortaya', 'çıkacak.'], ['Özellikle', 'eski']),
    ],
    fillQ: g('Okuma — the right linking word:', 'Okuma — 알맞은 연결어:'),
    fill: fill(['Eğitim sistemi sürekli değişmektedir.', null, ', teknolojinin gelişmesiyle online eğitim büyük', null, 'kazanmıştır.'], ['Özellikle', 'önem'], ['Aksine', 'Oysa']),
    bubble: P('Sizce yapay zekâ işlerimizi alacak mı?', 'Do you think AI will take our jobs?', '인공지능이 일자리를 빼앗을까요?'),
    dialogue: [
      A('Sizce yapay zekâ insanların işlerini elinden alacak mı?', 'Do you think AI will take away our jobs?', '인공지능이 인간의 일자리를 빼앗을까요?'),
      B('Bence bazı işler kaybolacak, ancak yeni meslekler de ortaya çıkacak.', 'I think some jobs will disappear, but new professions will also appear.', '일부 일자리는 사라지겠지만 새로운 직업도 생길 거예요.'),
      A('Özellikle hangi alanlarda?', 'In which fields especially?', '특히 어떤 분야에서요?'),
      B('Özellikle eğitim ve sağlıkta.', 'Especially in education and health.', '특히 교육과 의료에서요.'),
    ],
    q: g('What does B think will also appear?', 'B는 무엇이 새로 생길 거라고 해요?'),
    speaks: [
      speak(['Günümüzde', 'bu', 'konu', 'oldukça', 'önem', 'kazanmıştır.'], 'Nowadays this topic has become very important.', '오늘날 이 주제는 매우 중요해졌습니다.'),
      speak(['Sonuç', 'olarak,', 'hem', 'avantajları', 'hem', 'dezavantajları', 'var.'], 'In conclusion, it has both advantages and disadvantages.', '결론적으로 장점과 단점이 모두 있습니다.'),
    ],
    notes: [
      {
        h: g('The 4-part B2 essay', 'B2 에세이 4단 구성'),
        items: [
          N('Giriş', 'Introduce the topic and state your position', '서론: 주제 제시와 입장'),
          N('Gelişme 1', 'First reason with a concrete example', '본론 1: 첫 번째 근거와 예시'),
          N('Gelişme 2', 'Second reason, or answer the other side', '본론 2: 두 번째 근거 또는 재반박'),
          N('Sonuç', 'Summary and a closing suggestion', '결론: 요약과 제언'),
          N('Günümüzde… · İlk olarak… · Örneğin… · Sonuç olarak / Özetlemek gerekirse…', 'Template phrases for each part', '각 부분의 템플릿 표현'),
        ],
      },
      {
        h: g('Month 6 worksheet', '6개월차 실전 문제'),
        items: [
          N('Q3. (3), teknolojinin gelişmesiyle…', '→ ① Özellikle (especially)', '→ ① Özellikle (특히)'),
          N('Yazma 3 (150–200 words)', 'Will AI take people\'s jobs? Give your view with reasons', '인공지능이 일자리를 빼앗을까? 근거와 함께 서술'),
          N('Konuşma', 'Hangi ülkede yaşamak isterdiniz? · Kitap okuma alışkanlığını artırmak için neler yapılabilir?', '살고 싶은 나라와 이유 · 독서 습관을 기르는 방법'),
        ],
      },
    ],
  },
  {
    title: g('B2 speaking: 1:1 interview & debate', 'B2 말하기: 1:1 인터뷰와 토론'),
    chapterTitle: 'Konuşma · 7개월차',
    words: [
      W('toplu taşıma', 'public transport', '대중교통'), W('belediye', 'municipality, city council', '시청'),
      W('çevre kirliliği', 'environmental pollution', '환경 오염'), W('önlem', 'measure, precaution', '조치'),
      W('zorunlu', 'compulsory', '필수의, 의무의', pos.adj), W('Bir düşüneyim…', 'Let me think…', '잠시만 생각해 볼게요…', pos.phrase),
    ],
    listen: [
      P('Tarihi yapılar bir toplumun kimliğini oluşturur.', "Historic buildings form a society's identity.", '역사적 건축물은 사회의 정체성을 이룹니다.'),
      P('Hızlı kentleşme nedeniyle birçok yapı tehlikededir.', 'Because of fast urbanisation many buildings are in danger.', '빠른 도시화로 많은 건물이 위험에 처해 있습니다.'),
      P('Devlet ve sivil toplum iş birliği yapmalıdır.', 'The state and civil society must work together.', '정부와 시민단체가 협력해야 합니다.'),
      P('Aslında bu çok ilginç bir soru.', 'Actually, this is a very interesting question.', '사실 이건 매우 흥미로운 질문이네요.'),
    ],
    builds: [
      build('Let me think… Actually, this is a very interesting question.', '잠시만요… 사실 이건 매우 흥미로운 질문이네요.', ['Bir', 'düşüneyim…', 'Aslında', 'bu', 'çok', 'ilginç', 'bir', 'soru.'], ['kolay', 'cevap']),
      build('Cooperation between the state and NGOs is essential.', '정부와 시민단체의 협력이 필수적이다.', ['Devletin', 've', 'sivil toplum kuruluşlarının', 'iş birliği', 'şarttır.'], ['yasaktır', 'turistlerin']),
    ],
    fillQ: g('Okuma — Kültürel Mirasın Korunması:', 'Okuma — 문화유산의 보호:'),
    fill: fill(['Birçok tarihi yapı yok olma', null, 'karşı karşıyadır. Devlet ve sivil toplum', null, 'yapmalıdır.'], ['tehlikesiyle', 'iş birliği'], ['umuduyla', 'turizm']),
    bubble: P('Belediye ne gibi önlemler almalı?', 'What measures should the city take?', '시청은 어떤 조치를 취해야 할까요?'),
    dialogue: [
      A('Yaşadığınız şehirde çevre kirliliğini azaltmak için belediye ne yapmalı?', 'What should the city do to reduce pollution where you live?', '사는 도시의 환경 오염을 줄이려면 시청은 무엇을 해야 할까요?'),
      B('Bir düşüneyim… Bence önce toplu taşımayı geliştirmeli.', 'Let me think… I think it should improve public transport first.', '잠시만요… 제 생각엔 먼저 대중교통을 개선해야 해요.'),
      A('Başka?', 'Anything else?', '그 밖에는요?'),
      B('Ayrıca daha fazla park yapmalı.', 'It should also build more parks.', '또 공원을 더 만들어야 해요.'),
    ],
    q: g('What should the city improve first, according to B?', 'B는 시청이 무엇을 먼저 개선해야 한다고 해요?'),
    speaks: [
      speak(['Kendi', 'deneyimlerime', 'göre…'], 'From my own experience…', '제 경험에 따르면…'),
      speak(['Bence', 'toplu', 'taşıma', 'geliştirilmeli.'], 'I think public transport should be improved.', '제 생각엔 대중교통이 개선되어야 해요.'),
    ],
    notes: [
      {
        h: g('Month 7 worksheet', '7개월차 실전 문제'),
        items: [
          N('Q1. Kültürel Mirasın Korunması', '→ ② cooperation between the government and civil-society groups', '→ ② 정부와 시민단체의 협력'),
          N('Konuşma 1', 'Şehrinizde çevre kirliliğini azaltmak için belediye ne yapmalı?', '환경 오염을 줄이기 위한 시청의 조치'),
          N('Konuşma 2', 'Üniversite eğitimi herkes için zorunlu mu olmalı?', '대학 교육은 모두에게 필수여야 할까?'),
        ],
      },
      {
        h: g('Interview survival kit', '인터뷰 생존 키트'),
        items: [
          N('Answer in 3–5 sentences with no preparation', 'Opinion → reason → example → short conclusion', '준비 없이 3~5문장: 의견 → 이유 → 예시 → 결론'),
          N('Aslında bu çok ilginç bir soru. · Bir düşüneyim… · Kendi deneyimlerime göre…', 'Phrases that buy you time', '시간 버는 표현'),
          N('Role-plays', 'Ask for a refund, ask about a flat, see a doctor, change an appointment', '환불 요구 · 집 계약 문의 · 병원 진료 · 일정 변경'),
          N('avantaj / dezavantaj', 'On social topics, always cover both sides', '사회 문제는 장점과 단점 모두 말하기'),
        ],
      },
    ],
  },
  {
    title: g('C1 idioms & advanced expressions', 'C1 고급 표현과 관용구'),
    chapterTitle: 'Deyimler · 8개월차',
    words: [
      W('uyku', 'sleep', '잠, 수면'), W('beslenme', 'nutrition, diet', '영양, 식습관'),
      W('bağışıklık sistemi', 'immune system', '면역 체계'), W('gözden geçirmek', 'to review', '검토하다', pos.verb),
      W('önem taşımak', 'to carry importance', '중요성을 지니다', pos.verb), W('dikkat çekmek', 'to draw attention', '주목을 끌다', pos.verb),
    ],
    listen: [
      P('Sağlıklı bir yaşam için sadece spor yapmak yeterli değildir.', 'Exercise alone is not enough for a healthy life.', '건강한 삶을 위해 운동만으로는 충분하지 않습니다.'),
      P('Uyku kalitesi en az egzersiz kadar önemlidir.', 'Sleep quality is at least as important as exercise.', '수면의 질은 운동만큼 중요합니다.'),
      P('Bu konu hepimiz için büyük önem taşıyor.', 'This issue is very important for all of us.', '이 문제는 우리 모두에게 큰 중요성을 지닙니다.'),
      P('Raporu toplantıdan önce gözden geçirdim.', 'I reviewed the report before the meeting.', '회의 전에 보고서를 검토했습니다.'),
    ],
    builds: [
      build('Climate change is of great importance for all of us.', '기후 변화는 우리 모두에게 큰 중요성을 지닌다.', ['İklim değişikliği', 'hepimiz', 'için', 'büyük', 'önem', 'taşıyor.'], ['gözden', 'dikkat']),
      build('I reviewed the report before the meeting.', '회의 전에 보고서를 검토했다.', ['Toplantıdan', 'önce', 'raporu', 'gözden', 'geçirdim.'], ['çektim', 'taşıdım']),
    ],
    fillQ: g('Use the idioms:', '관용구를 넣으세요:'),
    fill: fill(['Bu rapor iklim değişikliğine', null, 'çekiyor. Planı yarın gözden', null], ['dikkat', 'geçireceğim.'], ['önem', 'taşıyacağım.']),
    bubble: P('Sağlıklı yaşamın sırrı ne?', "What's the secret of a healthy life?", '건강한 삶의 비결은?'),
    dialogue: [
      A('Sağlıklı bir yaşam için sadece spor yapmak yeterli değildir.', 'Exercise alone is not enough for a healthy life.', '건강한 삶을 위해 운동만으로는 충분하지 않아요.'),
      B('Başka neye dikkat etmeliyiz?', 'What else should we pay attention to?', '그 밖에 무엇에 신경 써야 하나요?'),
      A('Beslenme düzenine ve uyku kalitesine. Günde en az 7-8 saat uyumalısınız.', 'Your diet and your sleep quality. Sleep at least 7–8 hours a day.', '식습관과 수면의 질이요. 하루 최소 7~8시간은 자야 해요.'),
    ],
    q: g('Besides diet, what else does the expert stress?', '전문가가 식습관 외에 강조한 것은?'),
    speaks: [
      speak(['Bu', 'konu', 'büyük', 'önem', 'taşıyor.'], 'This topic is of great importance.', '이 주제는 큰 중요성을 지닙니다.'),
      speak(['Raporu', 'gözden', 'geçirdim.'], 'I reviewed the report.', '보고서를 검토했습니다.'),
    ],
    notes: [
      {
        h: g('Month 8 worksheet', '8개월차 실전 문제'),
        items: [
          N('Q2. Dinleme — which does NOT match the expert?', '→ ③ "sleeping 7–8+ hours is harmful" (the expert says too little sleep weakens immunity)', '→ ③ "7~8시간 이상 자면 해롭다" (전문가: 잠이 부족하면 면역력 약화)'),
          N('Yazma (150 words)', 'Our attitude to climate change (İklim değişikliği) — use at least 2 of: gözden geçirmek, dikkat çekmek, önem taşımak', '기후 변화에 대응하는 우리의 자세 — 관용구 2개 이상 사용'),
        ],
      },
      {
        h: g('C1 grammar & idioms', 'C1 고급 문법과 관용구'),
        items: [
          N('-dikçe', 'the more … : Okudukça öğreniyorum', '~할수록: 읽을수록 배운다'),
          N('-meksizin', 'without …ing: Durmaksızın çalıştı', '~하지 않고: 쉬지 않고 일했다'),
          N('gözden geçirmek · dikkat çekmek · önem taşımak', 'to review · to draw attention · to be important', '검토하다 · 주목을 끌다 · 중요성을 지니다'),
          N('Goal', 'Learn 20 idioms and use them naturally in writing and speaking for extra marks', '관용구 20개를 쓰기·말하기에 자연스럽게 활용해 가산점'),
        ],
      },
    ],
  },
  {
    title: g('Final TYS full set', 'TYS 실전 풀세트 파이널'),
    chapterTitle: 'Final · 9개월차',
    words: [
      W('kamp', 'camping', '캠핑'), W('doğa', 'nature', '자연'),
      W('ekonomik', 'economical', '경제적인', pos.adj), W('ikna etmek', 'to persuade', '설득하다', pos.verb),
      W('bakış açısı', 'point of view', '시각, 관점'), W('deneyim', 'experience', '경험'),
    ],
    listen: [
      P('Kamp yaparsak doğayla iç içe olabiliriz.', 'If we go camping we can be close to nature.', '캠핑을 하면 자연과 함께할 수 있어.'),
      P('Hem de unutulmaz bir deneyim yaşarız, ne dersin?', "And it'll be unforgettable — what do you say?", '게다가 잊지 못할 경험이 될 텐데, 어때?'),
      P('Yabancı bir ülkede yaşamak bakış açımızı değiştirir.', 'Living abroad changes our point of view.', '외국에서 사는 것은 우리의 시각을 바꾼다.'),
      P('Olumlu ve olumsuz deneyimleri ele alınız.', 'Discuss both positive and negative experiences.', '긍정적·부정적 경험을 모두 다루세요.'),
    ],
    builds: [
      build('If we go camping we can be close to nature.', '캠핑을 하면 자연과 함께할 수 있다.', ['Kamp', 'yaparsak', 'doğayla', 'iç içe', 'olabiliriz.'], ['otelde', 'yapsak']),
      build("Living abroad changes a person's point of view.", '외국에서 사는 것은 사람의 시각을 바꾼다.', ['Yurt dışında', 'yaşamak', 'insanın', 'bakış açısını', 'değiştirir.'], ['deneyim', 'yaşadı']),
    ],
    fillQ: g('Persuade your friend:', '친구를 설득하세요:'),
    fill: fill(['Otel de güzel', null, 'kamp daha', null, 'olur.'], ['ama', 'ekonomik'], ['çünkü', 'lüks']),
    bubble: P('Ne dersin?', 'What do you say?', '어때?'),
    dialogue: [
      A('Bence lüks bir otelde kalalım.', "I think we should stay in a luxury hotel.", '내 생각엔 럭셔리 호텔에 묵자.'),
      B('Otel de güzel ama kamp yaparsak doğayla iç içe olabiliriz ve daha ekonomik olur.', "The hotel's nice too, but camping keeps us close to nature and it's cheaper.", '호텔도 좋지만 캠핑하면 자연과 함께할 수 있고 더 경제적이야.'),
      A('Hmm, haklı olabilirsin.', 'Hmm, you might be right.', '음, 네 말이 맞을 수도 있겠다.'),
      B('Hem de unutulmaz bir deneyim yaşarız, ne dersin?', "And it'll be unforgettable — what do you say?", '게다가 잊지 못할 경험이 될 텐데, 어때?'),
    ],
    q: g('What does B want to do on holiday?', 'B는 휴가 때 무엇을 하고 싶어요?'),
    speaks: [
      speak(['Kamp', 'yaparsak', 'daha', 'ekonomik', 'olur.'], "If we camp, it'll be cheaper.", '캠핑하면 더 경제적이야.'),
      speak(['Unutulmaz', 'bir', 'deneyim', 'yaşarız,', 'ne', 'dersin?'], "It'll be unforgettable — what do you say?", '잊지 못할 경험이 될 텐데, 어때?'),
    ],
    notes: [
      {
        h: g('Month 9 final tasks', '9개월차 파이널 과제'),
        items: [
          N('Yazma (60 min, 200+ words)', 'Yabancı bir ülkede yaşamak insanın bakış açısını nasıl değiştirir? Cover positive and negative experiences', '외국 생활이 시각을 어떻게 바꾸는가? 긍정·부정 경험 모두 다루기'),
          N('Konuşma (2-min role-play)', 'You want camping, your friend wants a luxury hotel — persuade them', '캠핑 vs 럭셔리 호텔, 친구 설득하기'),
          N('Model answer', 'Otel de güzel ama kamp yaparsak doğayla iç içe olabiliriz ve daha ekonomik olur. Hem de unutulmaz bir deneyim yaşarız, ne dersin?', '모범 답안 핵심 표현'),
        ],
      },
      {
        h: g('Exam-day simulation', '실전 시뮬레이션'),
        items: [
          N('Okuma 60 → Dinleme 45 → Yazma 60 → Konuşma 15 min', 'Practise in the real order and timing', '실제 시험 순서와 시간대로 연습'),
          N('Spelling: ı / i · ğ · ş', 'The most common writing deductions', '쓰기에서 가장 많이 감점되는 철자'),
          N('Never go silent', 'Use linking words to buy time while speaking', '말하기에서 침묵하지 말고 연결어로 시간 벌기'),
          N('More interview questions', 'İmkânınız olsaydı şehrinizde neyi değiştirirdiniz? · Kâğıt kitap mı e-kitap mı?', '기회가 있다면 도시에서 무엇을 바꿀까? · 종이책 vs 전자책'),
        ],
      },
    ],
  },
];

const number = (prefix: string, ls: Lesson[]): Unit[] => [
  { ...BASICS, id: 'basics1', label: 'Basics' },
  ...ls.map((l, i): Unit => ({ ...l, id: `${prefix}_m${i + 1}`, label: `Month ${i + 1}` })),
];

type RawExamUnit = Unit & { level?: string };
const PACK_FLEX = ((flexPack as unknown as { lessons?: RawExamUnit[] }).lessons ?? []) as RawExamUnit[];
const PACK_TYS = ((tysPack as unknown as { lessons?: RawExamUnit[] }).lessons ?? []) as RawExamUnit[];

export const TR_GENERAL = number('ge', GENERAL);
export const TR_FLEX: Unit[] = PACK_FLEX.length ? PACK_FLEX : number('flex', FLEX);
export const TR_TYS: Unit[] = PACK_TYS.length ? PACK_TYS : number('tys', TYS);

const FLEX_ORDER = [
  'FLEX 1 · 3C',
  'FLEX 2 · 3B–3A',
  'FLEX 3 · 2C',
  'FLEX 4 · 2B',
  'FLEX 5 · 2A',
  'FLEX 6 · 1C–1B',
  'FLEX 7 · 1A',
];

const TYS_ORDER = [
  'TYS 1 · Pre-A1',
  'TYS 2 · A1',
  'TYS 3 · A2',
  'TYS 4 · B1',
  'TYS 5 · B2',
  'TYS 6 · C1',
  'TYS 7 · C2',
];

function buildTrLevels(pack: RawExamUnit[], fallbackUnits: Unit[], order: string[]): { label: string; from: number; to: number }[] {
  if (!pack.length) {
    const n = fallbackUnits.length;
    const size = Math.max(1, Math.ceil(n / 5));
    const out: { label: string; from: number; to: number }[] = [];
    for (let i = 0; i < 5 && i * size < n; i++) {
      out.push({ label: order[i], from: i * size, to: Math.min(n - 1, (i + 1) * size - 1) });
    }
    return out;
  }
  const out: { label: string; from: number; to: number }[] = [];
  for (const label of order) {
    const code = label.split(' · ')[0];
    const from = pack.findIndex((u) => (u.level ?? u.label).startsWith(code));
    if (from < 0) continue;
    let to = from;
    for (let i = from; i < pack.length; i++) if ((pack[i].level ?? pack[i].label).startsWith(code)) to = i;
    out.push({ label, from, to });
  }
  return out.length ? out : [{ label: order[0], from: 0, to: Math.max(0, pack.length - 1) }];
}

export const FLEX_LEVELS = buildTrLevels(PACK_FLEX, TR_FLEX, FLEX_ORDER);
export const flexStartIndex = (band: number) => FLEX_LEVELS[Math.max(0, Math.min(band - 1, FLEX_LEVELS.length - 1))]?.from ?? 0;

export const TYS_LEVELS = buildTrLevels(PACK_TYS, TR_TYS, TYS_ORDER);
export const tysStartIndex = (band: number) => TYS_LEVELS[Math.max(0, Math.min(band - 1, TYS_LEVELS.length - 1))]?.from ?? 0;
