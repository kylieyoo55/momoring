// English courses (12 weeks × 2 lessons each), from the Momoring curricula:
//  - EN_GENERAL:  "General English: Speak with Locals"
//  - EN_TOEIC_LR: "TOEIC L&R 3-Month Curriculum"
//  - EN_TOEIC_SW: "TOEIC S&W 3-Month Curriculum"
// Week 1 has full lesson content; later lessons are listed with `soon: true` until they are written.
import type { Build, Fill, G, Phrase, Speak, Unit, Word } from '../content';

type Lesson = Omit<Unit, 'id' | 'label'>;
const g = (en: string, ko: string): G => ({ en, ko });
const pos = {
  noun: g('noun', '명사'), verb: g('verb', '동사'), adj: g('adjective', '형용사'), adv: g('adverb', '부사'),
  phrase: g('phrase', '표현'), conj: g('conjunction', '접속사'), prep: g('preposition', '전치사'),
};
const W = (t: string, r: string, en: string, ko: string, p: G = pos.noun): Word => ({ t, r, m: g(en, ko), pos: p });
const P = (t: string, en: string, ko: string): Phrase => ({ t, r: '', m: g(en, ko) });
const A = (t: string, ko: string) => ({ who: 'staff' as const, ...P(t, t, ko) });
const B = (t: string, ko: string) => ({ who: 'you' as const, ...P(t, t, ko) });
const build = (en: string, ko: string, answer: string[], extras: string[]): Build => ({ prompt: g(en, ko), answer, extras });
const fill = (tpl: (string | null)[], ans: string[], distract: string[]): Fill => ({ tpl, ans, distract });
const speak = (tokens: string[], ko: string): Speak => ({ tokens, r: '', m: g(tokens.join(' '), ko), sep: ' ' });
const N = (t: string, en: string, ko: string) => ({ t, m: g(en, ko) });

/** A lesson that is listed in the course but not written yet. */
const soon = (week: number, chapterTitle: string, en: string, ko: string): Lesson => ({
  week, chapterTitle, title: g(en, ko), soon: true, q: g('', ''), notes: [],
  words: [], listen: [], builds: [], fill: fill([], [], []), bubble: P('', '', ''), dialogue: [], speaks: [],
});

const number = (prefix: string, ls: Lesson[]): Unit[] =>
  ls.map((l, i) => ({ ...l, id: `${prefix}_w${l.week}_l${i % 2 + 1}`, label: `Lesson ${i + 1}` }));

/* ====================== General English ====================== */
const GENERAL: Lesson[] = [
  {
    week: 1,
    title: g('Order drinks: size & options', '음료·사이즈·옵션 자연스럽게 주문하기'),
    chapterTitle: 'Ordering at a Café!',
    words: [
      W('medium', 'ˈmiːdiəm', 'medium (size)', '중간 사이즈', pos.adj), W('iced', 'aɪst', 'iced', '아이스', pos.adj),
      W('oat milk', 'oʊt mɪlk', 'oat milk', '오트 밀크'), W('decaf', 'ˈdiːkæf', 'decaf', '디카페인'),
      W('extra shot', 'ˈekstrə ʃɑːt', 'extra shot', '샷 추가'), W('whipped cream', 'wɪpt kriːm', 'whipped cream', '휘핑크림'),
    ],
    listen: [
      P('Can I get a medium iced latte?', '', '미디엄 아이스 라테 주시겠어요?'),
      P('Could I have that with oat milk?', '', '오트 밀크로 해 주실 수 있나요?'),
      P('Make it decaf, please.', '', '디카페인으로 해 주세요.'),
      P('Can I add an extra shot?', '', '샷 추가할 수 있나요?'),
    ],
    builds: [
      build('Can I get a medium latte, please?', '미디엄 라테 한 잔 주시겠어요?', ['Can I get', 'a medium', 'latte,', 'please?'], ['large', 'for here']),
      build('Could I have it with oat milk?', '오트 밀크로 해 주실 수 있나요?', ['Could I', 'have it', 'with', 'oat milk?'], ['without', 'iced']),
    ],
    fillQ: g('Complete the order from the dialogue:', '대화 속 주문을 완성하세요:'),
    fill: fill(['Can I get a', null, 'iced latte with', null, 'milk?'], ['medium', 'oat'], ['large', 'whole']),
    bubble: P('Hi! What can I get for you?', '', '안녕하세요! 뭐 드릴까요?'),
    dialogue: [
      A('Hi! What can I get for you?', '안녕하세요! 뭐 드릴까요?'),
      B('Can I get a medium iced latte, please?', '미디엄 아이스 라테 주시겠어요?'),
      A('Sure. Any milk preference?', '네. 우유는 어떤 걸로 해 드릴까요?'),
      B('Oat milk, please. And no whipped cream.', '오트 밀크로요. 그리고 휘핑크림은 빼 주세요.'),
    ],
    q: g('What size does the customer order?', '손님은 어떤 사이즈를 주문해요?'),
    speaks: [speak(['Can I get', 'a medium', 'iced latte,', 'please?'], '미디엄 아이스 라테 주시겠어요?'), speak(['No', 'whipped cream,', 'please.'], '휘핑크림은 빼 주세요.')],
    notes: [
      {
        h: g('Polite ways to order', '공손하게 주문하기'),
        items: [
          N('Can I get ~? / Could I have ~?', 'The most natural way to order', '가장 자연스러운 주문 표현'),
          N("I'd like ~, please.", 'A little more formal', '조금 더 격식 있는 표현'),
          N('small · medium · large', 'Sizes (some chains: tall · grande · venti)', '사이즈 (매장에 따라 tall · grande · venti)'),
        ],
      },
      {
        h: g('Options', '옵션 말하기'),
        items: [
          N('Make it decaf. / Can I add an extra shot?', 'Change or add something', '변경·추가 요청'),
          N('No whipped cream. / Less ice, please.', 'Leave something out', '빼 달라고 할 때'),
          N('with oat milk / almond milk / soy milk', 'Milk choices', '우유 선택'),
        ],
      },
    ],
  },
  {
    week: 1,
    title: g('Paying & "For here or to go?"', '결제, 매장/포장(For here or to go?) 응답'),
    chapterTitle: 'For here or to go?',
    words: [
      W('to go', 'tə ɡoʊ', 'to go (take-out)', '포장', pos.phrase), W('for here', 'fər hɪr', 'for here (eat in)', '매장에서', pos.phrase),
      W('receipt', 'rɪˈsiːt', 'receipt', '영수증'), W('total', 'ˈtoʊtl', 'total', '합계'),
      W('tap', 'tæp', 'to tap (contactless pay)', '터치 결제하다', pos.verb), W('change', 'tʃeɪndʒ', 'change (money back)', '거스름돈'),
    ],
    listen: [
      P('For here or to go?', '', '드시고 가세요, 가져가세요?'),
      P('Your total is five fifty.', '', '총 5달러 50센트입니다.'),
      P('Card or cash?', '', '카드예요, 현금이에요?'),
      P('Do you need a receipt?', '', '영수증 필요하세요?'),
    ],
    builds: [
      build('Can I pay by card?', '카드로 결제할 수 있나요?', ['Can I', 'pay', 'by', 'card?'], ['cash', 'tap']),
      build("No, I'm good. Thanks!", '아니요, 괜찮아요. 감사합니다!', ['No,', "I'm good.", 'Thanks!'], ['Yes,', 'receipt']),
    ],
    fillQ: g('Complete the barista’s question:', '바리스타의 질문을 완성하세요:'),
    fill: fill(['Is that', null, 'or', null], ['for here', 'to go?'], ['to stay', 'card?']),
    bubble: P('For here or to go?', '', '드시고 가세요, 가져가세요?'),
    dialogue: [
      A('Is that for here or to go?', '드시고 가세요, 가져가세요?'),
      B('To go, please.', '가져갈게요.'),
      A('Your total is $5.50. Card or cash?', '총 5.50달러입니다. 카드예요, 현금이에요?'),
      B('Card. Can I just tap?', '카드요. 터치로 해도 되나요?'),
      A('Sure, go ahead. Do you need a receipt?', '네, 하세요. 영수증 필요하세요?'),
      B("No, I'm good. Thanks!", '아니요, 괜찮아요. 감사합니다!'),
    ],
    q: g('Will the customer eat in or take it out?', '손님은 매장에서 먹나요, 포장하나요?'),
    speaks: [speak(['To go,', 'please.'], '가져갈게요.'), speak(['Can I', 'just', 'tap?'], '터치로 결제해도 되나요?')],
    notes: [
      {
        h: g('Answering the barista', '바리스타에게 답하기'),
        items: [
          N('For here. / To go, please.', 'Eat in / take away (UK: eat in · take away)', '매장 / 포장 (영국: eat in · take away)'),
          N('Card, please. / Can I just tap?', 'Paying by card or contactless', '카드·터치 결제'),
          N("No, I'm good. = No, thank you.", 'A friendly way to say no', '"괜찮아요"를 자연스럽게'),
          N('Keep the change.', 'Leave the change as a tip', '잔돈은 괜찮아요(팁)'),
        ],
      },
    ],
  },
  soon(2, 'Dining Out & Restaurants', 'Reservations, recommendations & ordering', '예약 확인, 메뉴 추천받기, 주문'),
  soon(2, 'Dining Out & Restaurants', 'The bill, allergies & special requests', '계산서 요청 및 알레르기/요청사항 말하기'),
  soon(3, 'Shopping & Errands', 'Sizes, colors & the fitting room', '사이즈·색상 문의 및 피팅룸 이용'),
  soon(3, 'Shopping & Errands', 'Exchanges, refunds & receipts', '교환·환불 요청 및 영수증 확인'),
  soon(4, 'Getting Around & Directions', 'Asking about routes & times', '대중교통 노선·시간 묻기'),
  soon(4, 'Getting Around & Directions', 'Following directions; taxis & Uber', '길 안내 이해하기 및 택시/우버 소통'),
  soon(5, 'Small Talk & Weather', 'Starting with the weather & weekends', '날씨·주말 이야기로 대화 열기'),
  soon(5, 'Small Talk & Weather', 'Reactions that keep a chat going', '리액션과 추임새로 대화 이어가기'),
  soon(6, 'Making Plans & Invitations', 'Suggesting a plan & finding a time', '일정 제안 및 시간 조율하기'),
  soon(6, 'Making Plans & Invitations', 'Saying no politely or postponing', '정중하게 거절하거나 일정 미루기'),
  soon(7, 'Hobbies, Movies & Music', 'Describing favorite movies, music & places', '좋아하는 영화·음악·여행지 설명하기'),
  soon(7, 'Hobbies, Movies & Music', 'Agreeing & disagreeing naturally', '공감·비공감 자연스럽게 표현하기'),
  soon(8, 'Phone Calls & Bookings', 'Booking a doctor or hair salon by phone', '병원·미용실 전화 예약하기'),
  soon(8, 'Phone Calls & Bookings', 'Asking people to repeat (clarifying)', '다시 말해달라고 요청하기(Clarifying)'),
  soon(9, 'Travel & Airport', 'Check-in, baggage & immigration', '체크인·수하물·입국심사 핵심 표현'),
  soon(9, 'Travel & Airport', 'Hotel requests & fixing problems', '호텔 룸 요청 및 문제 해결'),
  soon(10, 'Health & Pharmacy', 'Describing symptoms; getting medicine', '증상 설명하기 및 약 처방/구매'),
  soon(10, 'Health & Pharmacy', 'Asking after someone & wishing them well', '안부 묻기 및 회복 응원하기'),
  soon(11, 'Everyday Idioms & Phrasal Verbs', '20 must-know phrasal verbs: get / take / run', 'get / take / run 필수 구동사 20개'),
  soon(11, 'Everyday Idioms & Phrasal Verbs', 'Textbook English vs. what natives say', '교과서 영어 vs 원어민 실제 표현'),
  soon(12, 'Storytelling & Opinions', 'Telling a past story well', '과거 에피소드 재미있게 풀기'),
  soon(12, 'Storytelling & Opinions', 'Giving your opinion with reasons', '자신의 생각과 이유를 논리적으로 전달'),
];

/* ====================== TOEIC L&R ====================== */
const LR: Lesson[] = [
  {
    week: 1,
    title: g('Part 1 · Verbs for people’s actions & states', '사람 동작/상태 묘사 핵심 동사'),
    chapterTitle: 'Part 1 · Photographs',
    words: [
      W('typing', 'ˈtaɪpɪŋ', 'typing', '타자 치는 중', pos.verb), W('reaching for', 'ˈriːtʃɪŋ fɔːr', 'reaching for', '~에 손을 뻗는 중', pos.phrase),
      W('wearing', 'ˈwerɪŋ', 'wearing (state)', '착용한 상태', pos.verb), W('putting on', 'ˈpʊtɪŋ ɑːn', 'putting on (action)', '착용하는 동작', pos.phrase),
      W('holding', 'ˈhoʊldɪŋ', 'holding', '들고 있는', pos.verb), W('stacked', 'stækt', 'stacked', '쌓여 있는', pos.adj),
    ],
    listen: [
      P('She is typing on a keyboard.', '', '그녀가 키보드로 타자를 치고 있다.'),
      P('He is reaching for a file.', '', '그가 파일에 손을 뻗고 있다.'),
      P('They are wearing safety helmets.', '', '그들은 안전모를 쓰고 있다.'),
      P('Some boxes are stacked against the wall.', '', '상자들이 벽에 쌓여 있다.'),
    ],
    builds: [
      build('The woman is holding a cup.', '여자가 컵을 들고 있다.', ['The woman', 'is', 'holding', 'a cup.'], ['wearing', 'are']),
      build('Some chairs are stacked in a corner.', '의자 몇 개가 구석에 쌓여 있다.', ['Some chairs', 'are', 'stacked', 'in a corner.'], ['is', 'putting on']),
    ],
    fillQ: g('State (wearing) or action (putting on)?', '상태(wearing)일까, 동작(putting on)일까?'),
    fill: fill(['He is', null, 'a jacket (it is already on). She is', null, 'a helmet (right now).'], ['wearing', 'putting on'], ['holding', 'stacked']),
    bubble: P('Look at the photo.', '', '사진을 보세요.'),
    dialogue: [
      A('Look at the photo. What is the woman doing?', '사진을 보세요. 여자는 무엇을 하고 있나요?'),
      B("She's typing on a keyboard.", '키보드로 타자를 치고 있어요.'),
      A('Right. And the man?', '맞아요. 남자는요?'),
      B("He's reaching for a file on the shelf.", '선반 위 파일에 손을 뻗고 있어요.'),
    ],
    q: g('What is the woman doing?', '여자는 무엇을 하고 있나요?'),
    speaks: [speak(['She is', 'typing', 'on a keyboard.'], '그녀가 키보드로 타자를 치고 있다.'), speak(['Some boxes', 'are stacked', 'against the wall.'], '상자들이 벽에 쌓여 있다.')],
    notes: [
      {
        h: g('Part 1 essentials', 'Part 1 핵심'),
        items: [
          N('is / are + -ing', 'What a person is doing right now', '사람의 현재 동작'),
          N('wearing ≠ putting on', 'Classic trap: wearing = already on (state), putting on = the action', '대표 함정: wearing은 상태, putting on은 입는 동작'),
          N('are stacked / is placed / are arranged', 'Things in a state (passive)', '사물의 상태 (수동태)'),
          N('is being + p.p.', 'Only when someone is doing it at that moment', '누군가 지금 하고 있는 동작일 때만'),
        ],
      },
      {
        h: g('Verbs to know', '빈출 동사'),
        items: [
          N('typing · holding · reaching for · examining', 'hands', '손 동작'),
          N('walking · standing · leaning against · facing', 'body', '몸 동작·자세'),
        ],
      },
    ],
  },
  {
    week: 1,
    title: g('Part 5 · Noun, adjective or adverb?', '명사·형용사·부사 자리 구분'),
    chapterTitle: 'Part 5 · Word Forms',
    words: [
      W('carefully', 'ˈkerfəli', 'carefully', '주의 깊게', pos.adv), W('careful', 'ˈkerfl', 'careful', '주의 깊은', pos.adj),
      W('success', 'səkˈses', 'success', '성공'), W('successful', 'səkˈsesfl', 'successful', '성공적인', pos.adj),
      W('efficiently', 'ɪˈfɪʃntli', 'efficiently', '효율적으로', pos.adv), W('decision', 'dɪˈsɪʒn', 'decision', '결정'),
    ],
    listen: [
      P('The manager carefully reviewed the report.', '', '매니저가 보고서를 꼼꼼히 검토했다.'),
      P('She gave a successful presentation.', '', '그녀는 성공적인 발표를 했다.'),
      P('Our success depends on teamwork.', '', '우리의 성공은 팀워크에 달려 있다.'),
      P('He made a quick decision.', '', '그는 빠른 결정을 내렸다.'),
    ],
    builds: [
      build('The new system works efficiently.', '새 시스템은 효율적으로 작동한다.', ['The new system', 'works', 'efficiently.'], ['efficient', 'efficiency']),
      build('Her presentation was successful.', '그녀의 발표는 성공적이었다.', ['Her presentation', 'was', 'successful.'], ['success', 'successfully']),
    ],
    fillQ: g('Choose the right word form:', '알맞은 품사를 고르세요:'),
    fill: fill(['Please read the instructions', null, 'before making a', null, 'decision.'], ['carefully', 'final'], ['careful', 'finally']),
    bubble: P('Which word fits the blank?', '', '빈칸에 맞는 단어는?'),
    dialogue: [
      A('"Please review the report ___." Which word fits?', '"Please review the report ___." 어떤 단어가 맞을까요?'),
      B('"Carefully." It describes the verb "review."', '"Carefully"요. 동사 review를 꾸며 줘요.'),
      A('Good. "We need a ___ decision."', '좋아요. "We need a ___ decision."은요?'),
      B('"Quick." Before a noun, we need an adjective.', '"Quick"이요. 명사 앞에는 형용사가 와요.'),
    ],
    q: g('Which word fits "Please review the report ___"?', '"Please review the report ___"에 맞는 단어는?'),
    speaks: [speak(['Please review', 'the report', 'carefully.'], '보고서를 꼼꼼히 검토해 주세요.'), speak(['We need', 'a quick', 'decision.'], '빠른 결정이 필요해요.')],
    notes: [
      {
        h: g('Where each word form goes', '품사 자리'),
        items: [
          N('a / the / my + (adj) + NOUN', 'After an article or possessive: noun', '관사·소유격 뒤: 명사'),
          N('be / become / seem + ADJ', 'After be-verbs: adjective', 'be동사 뒤: 형용사'),
          N('verb (+ object) + ADV · have + ADV + p.p.', 'Describing a verb: adverb', '동사를 꾸밀 때: 부사'),
        ],
      },
      {
        h: g('Spot it by the ending', '어미로 구분하기'),
        items: [
          N('-tion · -ment · -ness · -ity', 'noun', '명사'),
          N('-ful · -ive · -able · -ous', 'adjective', '형용사'),
          N('-ly', 'adverb (careful → carefully)', '부사 (careful → carefully)'),
        ],
      },
    ],
  },
  soon(2, 'Part 2 · WH-questions & Part 5 · Verbs/Tense', 'Part 2 · Answer Who / Where / When fast', 'Who / Where / When 질문 즉시 반응'),
  soon(2, 'Part 2 · WH-questions & Part 5 · Verbs/Tense', 'Part 5 · Agreement, voice & tense in 3 seconds', '수일치·태·시제 3초 풀이'),
  soon(3, 'Part 2 · Indirect answers & Part 5', 'Part 2 · Answers without Yes/No', 'Yes/No 없이 답하는 우회 답변 패턴'),
  soon(3, 'Part 2 · Indirect answers & Part 5', 'Part 5 · Prepositions vs. conjunctions', '빈출 전치사·접속사·부사구 구분'),
  soon(4, 'Month 1 review & Part 3·4 intro', 'Part 3·4 · Read the questions first', 'Part 3·4 스키밍(질문 먼저 읽기) 훈련'),
  soon(4, 'Month 1 review & Part 3·4 intro', 'Month 1 · Mistakes & key vocabulary', '1개월차 누적 오답 및 빈출 어휘 정리'),
  soon(5, 'Part 3 conversations & Part 6', 'Part 3 · Paraphrasing in meeting & schedule talks', '회의·일정 변경 대화 패러프레이징'),
  soon(5, 'Part 3 conversations & Part 6', 'Part 6 · Sentence insertion & linking adverbs', 'Part 6 문장 삽입 및 접속부사'),
  soon(6, 'Part 4 talks & Part 7 single passages', 'Part 4 · Keywords in messages, ads & announcements', '음성메시지·광고·방송 핵심 키워드'),
  soon(6, 'Part 4 talks & Part 7 single passages', 'Part 7 · Finding details in emails & notices', '이메일·공지문 세부정보 빠르게 찾기'),
  soon(7, 'Graphics & Part 7 inference', 'Part 3·4 · Matching charts & maps', 'LC 도표·약도 매칭 문제 풀이'),
  soon(7, 'Graphics & Part 7 inference', 'Part 7 · NOT/TRUE & intent questions', 'NOT/TRUE 및 의도 파악 문제'),
  soon(8, 'Part 7 multiple passages & check-up', 'Part 7 · Linking double & triple passages', '이중/삼중 지문 교차 정보 연결'),
  soon(8, 'Part 7 multiple passages & check-up', 'Month 2 · Fix your weakest parts', '2개월차 취약 파트 집중 보완'),
  soon(9, 'Mock test 2 & review', 'LC · 100-question shadowing', 'LC 100문항 집중 쉐도잉'),
  soon(9, 'Mock test 2 & review', 'RC · 75-minute timing rehearsal', 'RC 75분 시간 배분 리허설'),
  soon(10, 'Mock test 3 & traps', 'LC · Hard Part 2·3 trap options', '고난도 Part 2·3 함정 보기 분석'),
  soon(10, 'Mock test 3 & traps', 'RC · Part 5·6 in 18 minutes', 'Part 5·6 18분 컷 훈련'),
  soon(11, 'Mock test 4 & key expressions', 'LC · US / UK / Australian accents', '미국/영국/호주 발음 비교 정리'),
  soon(11, 'Mock test 4 & key expressions', 'RC · 100 Part 7 paraphrases', 'Part 7 동의어(Paraphrasing) 100선'),
  soon(12, 'Final check', 'Final review of your mistake notes', '오답 노트 최종 회독'),
  soon(12, 'Final check', 'Final mock exam', '최종 실전 모의고사'),
];

/* ====================== TOEIC S&W ====================== */
const SW: Lesson[] = [
  {
    week: 1,
    title: g('Speaking Q1–2 · Stress, intonation & pausing', '강세·억양·끊어읽기 기본 훈련'),
    chapterTitle: 'Speaking Q1–2 · Read Aloud',
    words: [
      W('shoppers', 'ˈʃɑːpərz', 'shoppers', '쇼핑객'), W('announcement', 'əˈnaʊnsmənt', 'announcement', '안내 방송'),
      W('attention', 'əˈtenʃn', 'attention', '주목'), W('pause', 'pɔːz', 'pause', '끊어 읽기, 쉬기'),
      W('stress', 'stres', 'stress (emphasis)', '강세'), W('intonation', 'ˌɪntəˈneɪʃn', 'intonation', '억양'),
    ],
    listen: [
      P('Attention, shoppers.', '', '쇼핑객 여러분, 주목해 주세요.'),
      P('The store will close in fifteen minutes.', '', '매장은 15분 후에 문을 닫습니다.'),
      P('Please bring your items to the checkout.', '', '물건을 계산대로 가져와 주세요.'),
      P('Are you looking for a phone, a tablet, or a laptop?', '', '휴대폰, 태블릿, 노트북을 찾고 계신가요?'),
    ],
    buildQ: g('Put the read-aloud chunks in order:', '끊어 읽기 단위를 순서대로 놓으세요:'),
    builds: [
      build('Attention, shoppers. The store will close in fifteen minutes.', '쇼핑객 여러분, 매장은 15분 후 문을 닫습니다.', ['Attention, shoppers.', 'The store will close', 'in fifteen minutes.'], ['Thank you', 'for shopping']),
      build('Thank you for shopping with us today.', '오늘 저희 매장을 이용해 주셔서 감사합니다.', ['Thank you', 'for shopping', 'with us today.'], ['shoppers.', 'in fifteen minutes.']),
    ],
    fillQ: g('Mark the list intonation (↗ rising, ↘ falling):', '나열 억양을 표시하세요 (↗ 올림, ↘ 내림):'),
    fill: fill(['a phone ↗, a tablet', null, ', or a laptop', null], ['↗', '↘'], ['→', '↘↗']),
    bubble: P('Attention, shoppers.', '', '쇼핑객 여러분, 주목해 주세요.'),
    dialogue: [
      A('Read this: "Attention, shoppers. The store will close in fifteen minutes."', '이걸 읽어 보세요: "쇼핑객 여러분, 매장은 15분 후 문을 닫습니다."'),
      B('Attention, shoppers. / The store will close / in fifteen minutes.', '쇼핑객 여러분, / 매장은 문을 닫습니다 / 15분 후에.'),
      A('Good. Where did you pause?', '좋아요. 어디서 끊어 읽었나요?'),
      B('After "shoppers" and after "close."', '"shoppers"와 "close" 뒤에서요.'),
    ],
    q: g('Who is the announcement for?', '이 안내 방송은 누구를 위한 건가요?'),
    speaks: [speak(['Attention,', 'shoppers.'], '쇼핑객 여러분, 주목해 주세요.'), speak(['The store will close', 'in fifteen minutes.'], '매장은 15분 후에 문을 닫습니다.')],
    notes: [
      {
        h: g('Read-aloud rules', '낭독 규칙'),
        items: [
          N('Stress content words', 'Nouns, verbs, adjectives and numbers get the stress', '명사·동사·형용사·숫자에 강세'),
          N('Pause at , and . — and before and / or / in / to', 'Short pauses make you sound clear', '쉼표·마침표, 접속사·전치사 앞에서 짧게 쉬기'),
          N('A ↗, B ↗, or C ↘', 'Lists: rise, rise, fall', '나열: 올리고, 올리고, 내리기'),
          N('Yes/No question ↗ · WH-question ↘', 'Question intonation', '의문문 억양'),
          N('45 s to prepare · 45 s to read', 'Q1–2 timing', 'Q1–2 시간 배분'),
        ],
      },
    ],
  },
  {
    week: 1,
    title: g('Writing Q1–5 · One sentence with two given words', '주어진 2개 단어로 정확한 1문장 쓰기'),
    chapterTitle: 'Writing Q1–5 · Describe a Picture',
    words: [
      W('while', 'waɪl', 'while', '~하는 동안', pos.conj), W('because', 'bɪˈkɔːz', 'because', '~때문에', pos.conj),
      W('in front of', 'ɪn frʌnt əv', 'in front of', '~앞에', pos.prep), W('next to', 'nekst tə', 'next to', '~옆에', pos.prep),
      W('so that', 'soʊ ðæt', 'so that', '~하도록', pos.conj), W('carry', 'ˈkæri', 'to carry', '나르다', pos.verb),
    ],
    listen: [
      P('A woman is standing in front of a store.', '', '여자가 가게 앞에 서 있다.'),
      P('The man is reading while he waits.', '', '남자가 기다리는 동안 책을 읽고 있다.'),
      P('They are carrying boxes because they are moving.', '', '이사 중이라서 그들은 상자를 나르고 있다.'),
      P('A bicycle is parked next to the bench.', '', '자전거가 벤치 옆에 세워져 있다.'),
    ],
    buildQ: g('Make one sentence using both words:', '두 단어를 모두 넣어 한 문장을 만드세요:'),
    builds: [
      build('Words: bicycle / next to', '단어: bicycle / next to', ['A bicycle', 'is parked', 'next to', 'the bench.'], ['while', 'in front of']),
      build('Words: woman / because', '단어: woman / because', ['The woman', 'is smiling', 'because', 'she got a gift.'], ['while', 'next to']),
    ],
    fillQ: g('Complete the sentence (watch the article!):', '문장을 완성하세요 (관사 주의!):'),
    fill: fill(['The man is drinking coffee', null, 'he reads', null, 'newspaper.'], ['while', 'a'], ['because', 'an']),
    bubble: P('Words: man / while', '', '단어: man / while'),
    dialogue: [
      A('The words are "man" and "while." Write one sentence about the photo.', '단어는 "man"과 "while"이에요. 사진에 대해 한 문장을 쓰세요.'),
      B('The man is reading a newspaper while he waits for the bus.', '남자가 버스를 기다리는 동안 신문을 읽고 있다.'),
      A('Great. You used both words correctly.', '좋아요. 두 단어를 모두 정확히 썼어요.'),
    ],
    q: g('Which word joins the two actions?', '두 동작을 연결하는 단어는?'),
    speaks: [speak(['A woman', 'is standing', 'in front of', 'a store.'], '여자가 가게 앞에 서 있다.'), speak(['The man is reading', 'while he waits.'], '남자가 기다리는 동안 읽고 있다.')],
    notes: [
      {
        h: g('Writing Q1–5 rules', 'Writing Q1–5 규칙'),
        items: [
          N('Use both words, in any order', 'Word forms may change: carry → carrying', '순서 자유, 형태 변화 가능: carry → carrying'),
          N('Exactly one sentence about the photo', 'Keep it short and correct', '사진에 대한 한 문장, 짧고 정확하게'),
          N('Check a / an / the, plurals and tense', 'Most points are lost here', '관사·복수·시제에서 가장 많이 감점'),
          N('8 minutes for 5 questions', 'About 1.5 minutes each', '5문항 8분, 문항당 약 1분 30초'),
        ],
      },
    ],
  },
  soon(2, 'Speaking Q3–4 photo description & Writing', 'Speaking Q3–4 · 30-second frame: place, people, action, background', '장소-인물-동작-배경 30초 묘사 틀'),
  soon(2, 'Speaking Q3–4 photo description & Writing', 'Writing Q1–5 · Conjunctions & prepositional phrases', '접속사·전치사구로 문장 완성하기'),
  soon(3, 'Speaking Q5–7 & Writing Q6–7 emails', 'Speaking Q5–7 · 10 all-purpose ideas', '빈도/선호/경험 만능 아이디어 10선'),
  soon(3, 'Speaking Q5–7 & Writing Q6–7 emails', 'Writing Q6–7 · Business email openings & closings', '비즈니스 이메일 인사와 맺음말 템플릿'),
  soon(4, 'Month 1 review & mini test', 'Speaking Q1–7 in a row', '스피킹 Q1–7 연속 답변 훈련'),
  soon(4, 'Month 1 review & mini test', 'Writing Q1–7 against the clock', '라이팅 Q1–7 시간 내 작성 연습'),
  soon(5, 'Speaking Q8–10 & problem-solving emails', 'Speaking Q8–10 · Scan a schedule in 15 seconds', '일정표·행사표 핵심 정보 15초 스캔'),
  soon(5, 'Speaking Q8–10 & problem-solving emails', 'Writing Q6–7 · Two suggestions for a request or complaint', '요청/불만 이메일에 2가지 제안하기'),
  soon(6, 'Speaking Q11 & essay introductions', 'Speaking Q11 · 60-second opinion (claim, 2 reasons, example)', '60초 의견 말하기 (주장-이유2-예시)'),
  soon(6, 'Speaking Q11 & essay introductions', 'Writing Q8 · 300-word essay outline', 'Writing Q8 300단어 에세이 아웃라인'),
  soon(7, 'All-purpose business reasons', 'Speaking Q11 · Efficiency, cost & teamwork reasons', '효율성·비용·팀워크 만능 이유 응용'),
  soon(7, 'All-purpose business reasons', 'Writing Q8 · Paraphrasing the body & conclusion', '에세이 본론·결론 패러프레이징'),
  soon(8, 'Month 2 full rehearsal', 'Speaking Q1–11 full recording', 'Speaking 전 문항(Q1–11) 실전 녹음'),
  soon(8, 'Month 2 full rehearsal', 'Writing Q1–8 with a 60-minute timer', 'Writing 전 문항(Q1–8) 60분 타이머'),
  soon(9, 'Mock test 2 & feedback', 'Speaking · Fewer silences and hesitations', '스피킹 침묵/머뭇거림 줄이기 훈련'),
  soon(9, 'Mock test 2 & feedback', 'Writing · Common spelling, article & tense fixes', '라이팅 빈출 철자·관사·시제 교정'),
  soon(10, 'Mock test 3 & vocabulary upgrade', 'Speaking Q3–4 / Q11 · Stronger linking words', 'Q3–4 / Q11 고급 연결어 교체'),
  soon(10, 'Mock test 3 & vocabulary upgrade', 'Writing · Typing a 300+ word essay comfortably', '에세이 300자 이상 안정적 타이핑'),
  soon(11, 'Mock test 4 & weak topics', 'Speaking · Opinions on technology, education & environment', '기술·교육·환경 주제 의견 정리'),
  soon(11, 'Mock test 4 & weak topics', 'Writing · Final all-purpose email & essay sentences', '최종 이메일·에세이 만능 문장 암기'),
  soon(12, 'Final check', 'Speaking · Mic test & time management', '마이크 테스트 및 시간 관리 최종 점검'),
  soon(12, 'Final check', 'Final mock exam', '최종 실전 모의고사'),
];

export const EN_GENERAL = number('ge', GENERAL);
export const EN_TOEIC_LR = number('lr', LR);
export const EN_TOEIC_SW = number('sw', SW);
