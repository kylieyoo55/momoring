// General English: Speak with Locals — weeks 2–12 (week 1 is in en.ts).
// Lesson titles follow general_english_3months.json; the content is written for Korean learners.
import { A, B, type Lesson, N, P, W, build, fill, g, pos, speak } from './en-kit';

export const GENERAL_MORE: Lesson[] = [
  /* ---------- Week 2 · Dining Out & Restaurants ---------- */
  {
    week: 2,
    title: g('Reservations, recommendations & ordering', '예약 확인, 메뉴 추천받기, 주문'),
    chapterTitle: 'Dining Out & Restaurants',
    words: [
      W('the special', 'ðə ˈspeʃl', 'the special (dish of the day)', '오늘의 추천 메뉴'), W('reservation', 'ˌrezərˈveɪʃn', 'reservation', '예약'),
      W('party of two', 'ˈpɑːrti əv tuː', 'a group of two people', '2명 일행', pos.phrase), W('recommend', 'ˌrekəˈmend', 'to recommend', '추천하다', pos.verb),
      W('appetizer', 'ˈæpɪtaɪzər', 'starter', '애피타이저'), W('medium-rare', 'ˌmiːdiəm ˈrer', 'medium-rare (steak)', '미디엄 레어', pos.adj),
    ],
    listen: [
      P('I have a reservation under Kim.', '', '김으로 예약했어요.'),
      P('A table for two, please.', '', '두 명 자리 부탁해요.'),
      P('What do you recommend?', '', '뭘 추천하세요?'),
      P("I'll have the steak, medium-rare.", '', '스테이크로 할게요, 미디엄 레어로요.'),
    ],
    builds: [
      build('I have a reservation for seven o’clock.', '7시로 예약했어요.', ['I have', 'a reservation', 'for', 'seven o’clock.'], ['a table', 'under']),
      build('What do you recommend?', '뭘 추천하세요?', ['What', 'do you', 'recommend?'], ['have', 'would']),
    ],
    fillQ: g('Complete the order:', '주문을 완성하세요:'),
    fill: fill(["I'll", null, 'the special, and could we start with an', null, '?'], ['have', 'appetizer'], ['take out', 'dessert']),
    bubble: P('Do you have a reservation?', '', '예약하셨나요?'),
    dialogue: [
      A('Good evening! Do you have a reservation?', '안녕하세요! 예약하셨나요?'),
      B('Yes, a table for two under Kim.', '네, 김으로 두 명 예약했어요.'),
      A('Right this way. Are you ready to order?', '이쪽으로 오세요. 주문하시겠어요?'),
      B('What do you recommend?', '뭘 추천하세요?'),
      A('The special tonight is grilled salmon. It’s very popular.', '오늘의 추천 메뉴는 연어구이예요. 인기가 많아요.'),
      B("Great, I'll have the special.", '좋아요, 추천 메뉴로 할게요.'),
    ],
    q: g('What does the customer order?', '손님은 무엇을 주문하나요?'),
    speaks: [speak(['A table', 'for two,', 'please.'], '두 명 자리 부탁해요.'), speak(['What', 'do you', 'recommend?'], '뭘 추천하세요?')],
    notes: [
      {
        h: g('At the door & at the table', '입구에서, 테이블에서'),
        items: [
          N('I have a reservation under [name].', 'Checking in for a booking', '예약 확인할 때'),
          N("A table for two, please. / We don't have a reservation.", 'Walking in', '예약 없이 왔을 때'),
          N('What do you recommend? / What’s popular here?', 'Asking for a recommendation', '추천 받기'),
          N("I'll have … / Could I get …?", 'Ordering', '주문하기'),
          N('rare · medium-rare · medium · well-done', 'How you want your steak', '스테이크 굽기 정도'),
        ],
      },
    ],
  },
  {
    week: 2,
    title: g('The bill, allergies & special requests', '계산서 요청 및 알레르기/요청사항 말하기'),
    chapterTitle: 'Dining Out & Restaurants',
    words: [
      W('peanuts', 'ˈpiːnʌts', 'peanuts', '땅콩'), W('allergic to', 'əˈlɜːrdʒɪk tuː', 'allergic to', '~에 알레르기가 있는', pos.adj),
      W('the check', 'ðə tʃek', 'the bill (UK: the bill)', '계산서'), W('split the bill', 'splɪt ðə bɪl', 'pay separately', '나눠서 계산하다', pos.phrase),
      W('on the side', 'ɑːn ðə saɪd', 'served separately', '따로 담아서', pos.phrase), W('tip', 'tɪp', 'tip', '팁'),
    ],
    listen: [
      P("I'm allergic to peanuts.", '', '저는 땅콩 알레르기가 있어요.'),
      P('Could I get the dressing on the side?', '', '드레싱은 따로 주실 수 있나요?'),
      P('Could we get the check, please?', '', '계산서 좀 주시겠어요?'),
      P('Can we split the bill?', '', '나눠서 계산할 수 있나요?'),
    ],
    builds: [
      build("I'm allergic to peanuts.", '저는 땅콩 알레르기가 있어요.', ["I'm", 'allergic', 'to', 'peanuts.'], ['for', 'like']),
      build('Could we get the check, please?', '계산서 좀 주시겠어요?', ['Could we', 'get', 'the check,', 'please?'], ['the order', 'split']),
    ],
    fillQ: g('Make the requests:', '요청을 완성하세요:'),
    fill: fill(['Does this dish have any nuts? I’m', null, 'to them. And can we', null, 'the bill?'], ['allergic', 'split'], ['allergy', 'share']),
    bubble: P('Is everything okay here?', '', '식사는 괜찮으세요?'),
    dialogue: [
      A('Is everything okay with your meal?', '식사는 괜찮으세요?'),
      B('It’s great, thanks. Does the dessert have peanuts? I’m allergic to them.', '아주 좋아요. 디저트에 땅콩이 들어가나요? 알레르기가 있어서요.'),
      A('Let me check with the kitchen… No peanuts, it’s safe.', '주방에 확인해 볼게요… 땅콩은 없어요, 괜찮아요.'),
      B('Perfect. And could we get the check? We’d like to split the bill.', '좋아요. 그리고 계산서 주시겠어요? 나눠서 낼게요.'),
    ],
    q: g('What is the customer allergic to?', '손님은 무엇에 알레르기가 있나요?'),
    speaks: [speak(["I'm", 'allergic', 'to peanuts.'], '저는 땅콩 알레르기가 있어요.'), speak(['Could we', 'get the check,', 'please?'], '계산서 좀 주시겠어요?')],
    notes: [
      {
        h: g('Requests & paying', '요청하기와 계산하기'),
        items: [
          N("I'm allergic to … / I'm vegetarian. / Does this have …?", 'Food needs', '알레르기·식단 말하기'),
          N('No onions, please. / … on the side', 'Leave out or serve separately', '빼 달라고 / 따로 달라고'),
          N('Could we get the check? (US) / the bill (UK)', 'Asking for the bill', '계산서 요청'),
          N('Can we split the bill? / It’s on me.', 'Pay separately · I’ll pay', '나눠서 내기 · 내가 낼게'),
          N('Tip 15–20% in the US', 'Tipping is expected in American restaurants', '미국 식당은 팁 15~20%가 기본'),
        ],
      },
    ],
  },
  /* ---------- Week 3 · Shopping & Errands ---------- */
  {
    week: 3,
    title: g('Sizes, colors & the fitting room', '사이즈·색상 문의 및 피팅룸 이용'),
    chapterTitle: 'Shopping & Errands',
    words: [
      W('a medium', 'ə ˈmiːdiəm', 'size medium', '미디엄 사이즈'), W('fitting room', 'ˈfɪtɪŋ ruːm', 'changing room', '피팅룸'),
      W('try on', 'traɪ ɑːn', 'to try on (clothes)', '입어 보다', pos.verb), W('in black', 'ɪn blæk', 'in the color black', '검은색으로', pos.phrase),
      W('too tight', 'tuː taɪt', 'too small, too tight', '너무 꽉 끼는', pos.adj), W('fits', 'fɪts', 'is the right size', '(사이즈가) 맞다', pos.verb),
    ],
    listen: [
      P('Do you have this in a medium?', '', '이거 미디엄 사이즈 있어요?'),
      P('Does it come in black?', '', '검은색도 있어요?'),
      P('Can I try this on?', '', '이거 입어 봐도 돼요?'),
      P("It's a little too tight.", '', '조금 너무 껴요.'),
    ],
    builds: [
      build('Do you have this in a medium?', '이거 미디엄 있어요?', ['Do you have', 'this', 'in', 'a medium?'], ['on', 'fit']),
      build('Where is the fitting room?', '피팅룸이 어디예요?', ['Where', 'is', 'the fitting room?'], ['are', 'try on']),
    ],
    fillQ: g('Complete the shopper’s lines:', '손님의 말을 완성하세요:'),
    fill: fill(['Can I', null, 'this on? … It doesn’t', null, '. Do you have a bigger size?'], ['try', 'fit'], ['wear', 'suit']),
    bubble: P('Can I help you find anything?', '', '찾으시는 거 있으세요?'),
    dialogue: [
      A('Hi! Can I help you find anything?', '안녕하세요! 찾으시는 거 있으세요?'),
      B('Yes, do you have this jacket in a medium?', '네, 이 재킷 미디엄 있어요?'),
      A('Let me check. Here you go. The fitting room is over there.', '확인해 볼게요. 여기 있어요. 피팅룸은 저쪽이에요.'),
      B('Thanks. … It fits perfectly!', '감사합니다. … 딱 맞아요!'),
    ],
    q: g('What size does the customer ask for?', '손님은 어떤 사이즈를 찾나요?'),
    speaks: [speak(['Can I', 'try this on?'], '이거 입어 봐도 돼요?'), speak(['Does it', 'come in', 'black?'], '검은색도 있어요?')],
    notes: [
      {
        h: g('Shopping phrases', '쇼핑 표현'),
        items: [
          N('Do you have this in a medium / a size 8?', 'Asking for a size', '사이즈 묻기'),
          N('Does it come in black / other colors?', 'Asking for colors', '색상 묻기'),
          N("I'm just looking, thanks.", 'When you don’t need help yet', '그냥 둘러볼 때'),
          N("It's too tight / too loose / too long.", 'When it doesn’t fit', '안 맞을 때'),
          N('It fits. ≠ It suits you.', 'fit = right size · suit = looks good on you', 'fit은 사이즈, suit은 잘 어울림'),
        ],
      },
    ],
  },
  {
    week: 3,
    title: g('Exchanges, refunds & receipts', '교환·환불 요청 및 영수증 확인'),
    chapterTitle: 'Shopping & Errands',
    words: [
      W('a refund', 'ə ˈriːfʌnd', 'money back', '환불'), W('exchange', 'ɪksˈtʃeɪndʒ', 'to swap for another item', '교환하다', pos.verb),
      W('receipt', 'rɪˈsiːt', 'receipt', '영수증'), W('store credit', 'stɔːr ˈkredɪt', 'credit to spend in the store', '매장 적립금'),
      W('damaged', 'ˈdæmɪdʒd', 'broken, damaged', '파손된', pos.adj), W('return policy', 'rɪˈtɜːrn ˈpɑːləsi', 'the rules for returns', '반품 규정'),
    ],
    listen: [
      P("I'd like to return this.", '', '이거 반품하고 싶어요.'),
      P('Can I exchange it for a larger size?', '', '더 큰 사이즈로 교환할 수 있나요?'),
      P('Do you have the receipt?', '', '영수증 있으세요?'),
      P('We can only give you store credit.', '', '매장 적립금으로만 드릴 수 있어요.'),
    ],
    builds: [
      build("I'd like to return this.", '이거 반품하고 싶어요.', ["I'd like", 'to return', 'this.'], ['exchange', 'receipt']),
      build('Can I get a refund?', '환불받을 수 있나요?', ['Can I', 'get', 'a refund?'], ['exchange', 'give']),
    ],
    fillQ: g('At the customer service desk:', '고객센터에서:'),
    fill: fill(['It was', null, 'when I opened it. Here is my', null, '.'], ['damaged', 'receipt'], ['refund', 'policy']),
    bubble: P('How can I help you?', '', '무엇을 도와드릴까요?'),
    dialogue: [
      A('Hi, how can I help you?', '안녕하세요, 무엇을 도와드릴까요?'),
      B("I'd like to return this mug. It was damaged when I opened the box.", '이 머그컵 반품하고 싶어요. 상자를 열어 보니 깨져 있었어요.'),
      A("I'm sorry about that. Do you have the receipt?", '죄송합니다. 영수증 있으세요?'),
      B('Yes, here it is. Can I get a refund?', '네, 여기요. 환불받을 수 있나요?'),
      A('Of course. It will go back on your card.', '물론이죠. 카드로 환불될 거예요.'),
    ],
    q: g('What does the customer want?', '손님은 무엇을 원하나요?'),
    speaks: [speak(["I'd like", 'to return', 'this.'], '이거 반품하고 싶어요.'), speak(['Can I', 'exchange it', 'for a larger size?'], '더 큰 사이즈로 교환할 수 있나요?')],
    notes: [
      {
        h: g('Returns made easy', '반품·교환 표현'),
        items: [
          N("I'd like to return / exchange this.", 'Start with what you want', '원하는 것부터 말하기'),
          N('It was damaged. / It doesn’t work. / It’s the wrong size.', 'Give the reason', '이유 말하기'),
          N('Can I get a refund? / Can I get store credit?', 'Money back or credit', '환불 또는 적립금'),
          N("What's your return policy?", 'Ask before you buy', '사기 전에 반품 규정 묻기'),
        ],
      },
    ],
  },
  /* ---------- Week 4 · Getting Around & Directions ---------- */
  {
    week: 4,
    title: g('Asking about routes & times', '대중교통 노선·시간 묻기'),
    chapterTitle: 'Getting Around & Directions',
    words: [
      W('downtown', 'ˌdaʊnˈtaʊn', 'the city center', '시내'), W('the next train', 'ðə nekst treɪn', 'the next train', '다음 열차', pos.phrase),
      W('transfer', 'trænsˈfɜːr', 'to change lines', '환승하다', pos.verb), W('platform', 'ˈplætfɔːrm', 'platform', '승강장'),
      W('round-trip ticket', 'ˌraʊnd trɪp ˈtɪkɪt', 'return ticket', '왕복표'), W('every ten minutes', 'ˈevri ten ˈmɪnɪts', 'every ten minutes', '10분마다', pos.phrase),
    ],
    listen: [
      P('Does this bus go downtown?', '', '이 버스 시내 가요?'),
      P('When is the next train to the airport?', '', '공항 가는 다음 열차는 언제예요?'),
      P('Do I need to transfer?', '', '환승해야 하나요?'),
      P('It runs every ten minutes.', '', '10분마다 다녀요.'),
    ],
    builds: [
      build('Does this bus go downtown?', '이 버스 시내 가요?', ['Does', 'this bus', 'go', 'downtown?'], ['Is', 'take']),
      build('Which platform does it leave from?', '몇 번 승강장에서 출발해요?', ['Which platform', 'does it', 'leave', 'from?'], ['to', 'transfer']),
    ],
    fillQ: g('At the ticket window:', '매표소에서:'),
    fill: fill(['One', null, 'ticket to Boston, please. Do I need to', null, '?'], ['round-trip', 'transfer'], ['round', 'transport']),
    bubble: P('Where are you headed?', '', '어디 가세요?'),
    dialogue: [
      A('Hi, where are you headed?', '안녕하세요, 어디 가세요?'),
      B('Downtown. Does this bus go there?', '시내요. 이 버스 거기 가요?'),
      A("No, you'll need the number 12. It comes every ten minutes.", '아니요, 12번을 타셔야 해요. 10분마다 와요.'),
      B('Do I need to transfer?', '환승해야 하나요?'),
      A('No, it goes straight there.', '아니요, 바로 가요.'),
    ],
    q: g('Where does the passenger want to go?', '승객은 어디에 가고 싶어 하나요?'),
    speaks: [speak(['Does', 'this bus', 'go downtown?'], '이 버스 시내 가요?'), speak(['When is', 'the next train', 'to the airport?'], '공항 가는 다음 열차는 언제예요?')],
    notes: [
      {
        h: g('Transit questions', '대중교통 질문'),
        items: [
          N('Does this bus / train go to …?', 'Is this the right one?', '이거 맞는 버스/열차인지'),
          N('When is the next …? / How often does it run?', 'Times and frequency', '시간과 배차 간격'),
          N('Do I need to transfer? / Where do I get off?', 'Changing and stopping', '환승·하차'),
          N('one-way · round-trip (UK: single · return)', 'Ticket types', '편도 · 왕복'),
        ],
      },
    ],
  },
  {
    week: 4,
    title: g('Following directions; taxis & Uber', '길 안내 이해하기 및 택시/우버 소통'),
    chapterTitle: 'Getting Around & Directions',
    words: [
      W('the second left', 'ðə ˈsekənd left', 'the second road on the left', '두 번째 왼쪽 길', pos.phrase), W('block', 'blɑːk', 'city block', '블록, 구역'),
      W('go straight', 'ɡoʊ streɪt', 'go straight ahead', '직진하다', pos.phrase), W('across from', 'əˈkrɔːs frəm', 'opposite', '~의 맞은편에', pos.prep),
      W('pull over', 'pʊl ˈoʊvər', 'stop the car at the side', '차를 세우다', pos.verb), W('drop me off', 'drɑːp miː ɔːf', 'let me get out', '내려 주다', pos.phrase),
    ],
    listen: [
      P('Go straight for two blocks.', '', '두 블록 직진하세요.'),
      P('Take the second left.', '', '두 번째 왼쪽 길로 가세요.'),
      P("It's across from the bank.", '', '은행 맞은편에 있어요.'),
      P('Could you drop me off here?', '', '여기서 내려 주실 수 있어요?'),
    ],
    builds: [
      build('Go straight and take the second left.', '직진하다가 두 번째 왼쪽으로 가세요.', ['Go straight', 'and', 'take', 'the second left.'], ['right', 'across']),
      build('Could you drop me off at the corner?', '모퉁이에서 내려 주시겠어요?', ['Could you', 'drop me off', 'at', 'the corner?'], ['pull', 'in']),
    ],
    fillQ: g('Complete the directions:', '길 안내를 완성하세요:'),
    fill: fill(['Go', null, 'for two blocks. The café is', null, 'the bank.'], ['straight', 'across from'], ['right', 'behind of']),
    bubble: P('Excuse me, how do I get to the museum?', '', '실례합니다, 박물관에 어떻게 가요?'),
    dialogue: [
      B('Excuse me, how do I get to the museum?', '실례합니다, 박물관에 어떻게 가요?'),
      A('Go straight for two blocks, then take the second left.', '두 블록 직진한 다음 두 번째 왼쪽 길로 가세요.'),
      B('Is it far?', '멀어요?'),
      A('No, about five minutes. It’s across from the bank.', '아니요, 5분 정도요. 은행 맞은편이에요.'),
    ],
    q: g('Which turn should the person take?', '어느 길로 돌아야 하나요?'),
    speaks: [speak(['How do I', 'get to', 'the museum?'], '박물관에 어떻게 가요?'), speak(['Could you', 'pull over', 'here, please?'], '여기 세워 주시겠어요?')],
    notes: [
      {
        h: g('Directions & rides', '길 안내와 택시'),
        items: [
          N('Go straight · Turn left/right · Take the second left', 'Directions', '직진 · 좌회전/우회전 · 두 번째 왼쪽'),
          N('next to · across from · on the corner · between', 'Where things are', '옆 · 맞은편 · 모퉁이 · 사이'),
          N('Could you take me to …? / Can you pull over here?', 'Taxi / Uber', '택시·우버'),
          N("I'm at the main entrance. / I'm wearing a red jacket.", 'Helping your Uber driver find you', '우버 기사에게 내 위치 알리기'),
        ],
      },
      {
        h: g('Month 1 review · role-play', '1개월차 복습 · 롤플레이'),
        items: [
          N('Café → restaurant → shop → directions', 'Act out one full day out in English', '하루 외출을 영어로 처음부터 끝까지 연기해 보기'),
        ],
      },
    ],
  },
  /* ---------- Week 5 · Small Talk & Weather ---------- */
  {
    week: 5,
    title: g('Starting with the weather & weekends', '날씨·주말 이야기로 대화 열기'),
    chapterTitle: 'Small Talk & Weather',
    words: [
      W('hiking', 'ˈhaɪkɪŋ', 'hiking', '등산, 하이킹'), W('gorgeous', 'ˈɡɔːrdʒəs', 'beautiful (weather)', '정말 좋은, 화창한', pos.adj),
      W('freezing', 'ˈfriːzɪŋ', 'very cold', '엄청 추운', pos.adj), W('chilly', 'ˈtʃɪli', 'a bit cold', '쌀쌀한', pos.adj),
      W('weekend plans', 'ˈwiːkend plænz', 'plans for the weekend', '주말 계획'), W('relaxing', 'rɪˈlæksɪŋ', 'relaxing', '편안한, 느긋한', pos.adj),
    ],
    listen: [
      P("Beautiful day, isn't it?", '', '날씨 정말 좋죠?'),
      P("It's freezing today!", '', '오늘 엄청 춥네요!'),
      P('Any plans for the weekend?', '', '주말에 계획 있어요?'),
      P('How was your weekend?', '', '주말 어떻게 보냈어요?'),
    ],
    builds: [
      build("Beautiful day, isn't it?", '날씨 정말 좋죠?', ['Beautiful day,', "isn't", 'it?'], ['is', "doesn't"]),
      build('Any plans for the weekend?', '주말에 계획 있어요?', ['Any plans', 'for', 'the weekend?'], ['on', 'weekday']),
    ],
    fillQ: g('Keep the small talk going:', '스몰토크를 이어 가세요:'),
    fill: fill(['How was your', null, '? — It was really', null, '. I just stayed home.'], ['weekend', 'relaxing'], ['weather', 'freezing']),
    bubble: P("Gorgeous day, isn't it?", '', '날씨 정말 좋죠?'),
    dialogue: [
      A("Gorgeous day, isn't it?", '날씨 정말 좋죠?'),
      B('It really is! Perfect for being outside.', '정말요! 밖에 있기 딱 좋네요.'),
      A('Any plans for the weekend?', '주말에 계획 있어요?'),
      B("I'm going hiking with some friends. How about you?", '친구들이랑 하이킹 가요. 당신은요?'),
    ],
    q: g('What will B do this weekend?', 'B는 이번 주말에 무엇을 하나요?'),
    speaks: [speak(["Beautiful day,", "isn't it?"], '날씨 정말 좋죠?'), speak(['How was', 'your weekend?'], '주말 어떻게 보냈어요?')],
    notes: [
      {
        h: g('Easy openers', '대화 여는 표현'),
        items: [
          N("Nice day, isn't it? / It's freezing!", 'The weather is always safe', '날씨는 언제나 안전한 주제'),
          N('Any plans for the weekend? / How was your weekend?', 'Before and after the weekend', '주말 전·후'),
          N('How about you? / What about you?', 'Always send the question back', '질문을 상대에게 되돌리기'),
          N('freezing < cold < chilly < mild < warm < hot < boiling', 'Temperature words', '기온 표현'),
        ],
      },
    ],
  },
  {
    week: 5,
    title: g('Reactions that keep a chat going', '리액션과 추임새로 대화 이어가기'),
    chapterTitle: 'Small Talk & Weather',
    words: [
      W('No way!', 'noʊ weɪ', 'Really? I can’t believe it!', '말도 안 돼! / 진짜?', pos.phrase), W('That sounds fun!', 'ðæt saʊndz fʌn', 'That sounds fun!', '재밌겠다!', pos.phrase),
      W('Good for you!', 'ɡʊd fər juː', 'I’m happy for you!', '잘됐다!', pos.phrase), W('Oh, really?', 'oʊ ˈriːəli', 'Oh, really?', '아, 정말요?', pos.phrase),
      W('That’s too bad.', 'ðæts tuː bæd', 'I’m sorry to hear that.', '안됐다.', pos.phrase), W('I know, right?', 'aɪ noʊ raɪt', 'I totally agree.', '그러니까!', pos.phrase),
    ],
    listen: [
      P('No way! Seriously?', '', '말도 안 돼! 진짜로?'),
      P('That sounds amazing!', '', '정말 좋겠다!'),
      P("Oh no, that's too bad.", '', '아이고, 안됐다.'),
      P('I know, right?', '', '그러니까!'),
    ],
    builds: [
      build('That sounds like a lot of fun!', '정말 재밌겠다!', ['That sounds', 'like', 'a lot of', 'fun!'], ['looks', 'too bad']),
      build('Oh, really? Tell me more!', '아, 정말요? 더 얘기해 줘요!', ['Oh, really?', 'Tell me', 'more!'], ['No way', 'less']),
    ],
    fillQ: g('Choose a natural reaction:', '자연스러운 리액션을 고르세요:'),
    fill: fill(['I got the job! —', null, 'for you! · I missed my flight. —', null, 'bad.'], ['Good', "That's too"], ['Too', 'Good for']),
    bubble: P('Guess what? I got the job!', '', '있잖아, 나 취업했어!'),
    dialogue: [
      A('Guess what? I got the job!', '있잖아, 나 취업했어!'),
      B('No way! Congratulations!', '진짜? 축하해!'),
      A('Thanks! I start next Monday.', '고마워! 다음 주 월요일부터 출근해.'),
      B('Good for you! That sounds exciting.', '잘됐다! 설레겠다.'),
    ],
    q: g('How does B react first?', 'B의 첫 반응은?'),
    speaks: [speak(['No way!', 'Congratulations!'], '진짜? 축하해!'), speak(['That sounds', 'exciting!'], '설레겠다!')],
    notes: [
      {
        h: g('Reaction toolkit', '리액션 모음'),
        items: [
          N('No way! / Seriously? / Oh, really?', 'Surprise', '놀람'),
          N('Good for you! / That sounds fun! / Congrats!', 'Happy news', '좋은 소식'),
          N("That's too bad. / Oh no! / I'm sorry to hear that.", 'Bad news', '안 좋은 소식'),
          N('I know, right? / Totally. / Exactly.', 'Agreeing', '맞장구'),
          N('Uh-huh · Yeah · Mm-hmm', 'Little sounds that show you are listening', '듣고 있다는 추임새'),
        ],
      },
    ],
  },
  /* ---------- Week 6 · Making Plans & Invitations ---------- */
  {
    week: 6,
    title: g('Suggesting a plan & finding a time', '일정 제안 및 시간 조율하기'),
    chapterTitle: 'Making Plans & Invitations',
    words: [
      W('Saturday', 'ˈsætərdeɪ', 'Saturday', '토요일'), W('Are you free …?', 'ɑːr juː friː', 'Do you have time …?', '~에 시간 돼?', pos.phrase),
      W('How about …?', 'haʊ əˈbaʊt', 'What do you think of …?', '~는 어때?', pos.phrase), W('works for me', 'wɜːrks fər miː', 'that time is good for me', '나는 괜찮아', pos.phrase),
      W('grab lunch', 'ɡræb lʌntʃ', 'have a quick lunch', '점심 먹다', pos.phrase), W('meet up', 'miːt ʌp', 'to meet', '만나다', pos.verb),
    ],
    listen: [
      P('Are you free this Saturday?', '', '이번 토요일에 시간 돼?'),
      P('Do you want to grab lunch?', '', '점심 먹을래?'),
      P('How about 12:30?', '', '12시 반 어때?'),
      P('That works for me.', '', '나는 좋아.'),
    ],
    builds: [
      build('Are you free this Saturday?', '이번 토요일에 시간 돼?', ['Are you', 'free', 'this Saturday?'], ['busy', 'on']),
      build('How about meeting at 12:30?', '12시 반에 만나는 거 어때?', ['How about', 'meeting', 'at', '12:30?'], ['meet', 'on']),
    ],
    fillQ: g('Set up the plan:', '약속을 잡아 보세요:'),
    fill: fill(['Do you want to', null, 'lunch on Friday? — Sure, noon', null, 'for me.'], ['grab', 'works'], ['take', 'fits']),
    bubble: P('Are you free this Saturday?', '', '이번 토요일에 시간 돼?'),
    dialogue: [
      A('Are you free this weekend? Do you want to grab lunch?', '이번 주말에 시간 돼? 점심 먹을래?'),
      B("Sure! I'm busy on Sunday, but Saturday is good.", '좋아! 일요일은 바쁘지만 토요일은 괜찮아.'),
      A('How about 12:30 at the Italian place?', '12시 반에 그 이탈리안 식당 어때?'),
      B('That works for me. See you then!', '좋아. 그때 봐!'),
    ],
    q: g('Which day will they meet?', '두 사람은 무슨 요일에 만나나요?'),
    speaks: [speak(['Are you', 'free', 'this weekend?'], '이번 주말에 시간 돼?'), speak(['That', 'works', 'for me.'], '나는 좋아.')],
    notes: [
      {
        h: g('Making plans', '약속 잡기'),
        items: [
          N('Are you free on …? / Do you want to …?', 'Inviting', '제안하기'),
          N('How about …? / Does … work for you?', 'Suggesting a time or place', '시간·장소 제안'),
          N('That works for me. / Sounds good!', 'Saying yes', '수락하기'),
          N('on Saturday · at 12:30 · in the morning', 'Prepositions of time', '시간 전치사'),
        ],
      },
    ],
  },
  {
    week: 6,
    title: g('Saying no politely or postponing', '정중하게 거절하거나 일정 미루기'),
    chapterTitle: 'Making Plans & Invitations',
    words: [
      W('a rain check', 'ə ˈreɪn tʃek', 'doing it another time', '다음 기회', pos.phrase), W("I'm afraid …", 'aɪm əˈfreɪd', 'I’m sorry, but …', '아쉽지만 …', pos.phrase),
      W('something came up', 'ˈsʌmθɪŋ keɪm ʌp', 'something unexpected happened', '일이 생겼어', pos.phrase), W('reschedule', 'ˌriːˈskedʒuːl', 'to change the time', '일정을 다시 잡다', pos.verb),
      W('push it back', 'pʊʃ ɪt bæk', 'make it later', '미루다', pos.phrase), W("I'd love to, but …", 'aɪd lʌv tuː bʌt', 'I want to, but …', '정말 가고 싶은데 …', pos.phrase),
    ],
    listen: [
      P("I'd love to, but I have plans.", '', '정말 가고 싶은데 약속이 있어.'),
      P('Can I take a rain check?', '', '다음에 해도 될까?'),
      P("Something came up. Can we reschedule?", '', '일이 생겼어. 다시 날짜 잡을 수 있을까?'),
      P('Could we push it back to 7?', '', '7시로 미룰 수 있을까?'),
    ],
    builds: [
      build("I'd love to, but I'm busy that day.", '정말 가고 싶은데 그날 바빠.', ["I'd love to,", 'but', "I'm busy", 'that day.'], ['free', 'and']),
      build('Can we reschedule for next week?', '다음 주로 다시 잡을 수 있을까?', ['Can we', 'reschedule', 'for', 'next week?'], ['cancel', 'at']),
    ],
    fillQ: g('Say no nicely:', '정중하게 거절하세요:'),
    fill: fill(["Sorry, something came", null, '. Can I take a rain', null, '?'], ['up', 'check'], ['out', 'ticket']),
    bubble: P('Do you want to see a movie tonight?', '', '오늘 밤에 영화 볼래?'),
    dialogue: [
      A('Do you want to see a movie tonight?', '오늘 밤에 영화 볼래?'),
      B("I'd love to, but something came up at work.", '정말 가고 싶은데 회사에 일이 생겼어.'),
      A('Oh, no problem.', '아, 괜찮아.'),
      B('Can I take a rain check? How about Friday?', '다음에 해도 될까? 금요일 어때?'),
    ],
    q: g('What does B ask for?', 'B는 무엇을 부탁하나요?'),
    speaks: [speak(["I'd love to,", 'but', 'I have plans.'], '정말 가고 싶은데 약속이 있어.'), speak(['Can I', 'take', 'a rain check?'], '다음에 해도 될까?')],
    notes: [
      {
        h: g('Soft no’s', '부드럽게 거절하기'),
        items: [
          N("I'd love to, but … / I'm afraid I can't.", 'Say no kindly, with a reason', '이유와 함께 부드럽게'),
          N('Can I take a rain check?', 'Not today, but another time', '오늘 말고 다음에'),
          N('Something came up. / Can we reschedule?', 'Changing a plan', '약속 변경'),
          N('Could we push it back to 7? / move it up to 5?', 'Later / earlier', '늦추기 / 앞당기기'),
        ],
      },
      {
        h: g('Role-play', '롤플레이'),
        items: [N('Invite → decline → suggest another day', 'Practise both sides of the conversation', '초대 → 거절 → 다른 날 제안, 양쪽 역할 모두 연습')],
      },
    ],
  },
  /* ---------- Week 7 · Hobbies, Movies & Music ---------- */
  {
    week: 7,
    title: g('Describing favorite movies, music & places', '좋아하는 영화·음악·여행지 설명하기'),
    chapterTitle: 'Hobbies, Movies & Music',
    words: [
      W('Lisbon', 'ˈlɪzbən', 'Lisbon, Portugal', '리스본'), W('into', 'ˈɪntuː', 'really interested in', '~에 빠져 있는', pos.prep),
      W('hilarious', 'hɪˈleriəs', 'very funny', '엄청 웃긴', pos.adj), W('plot', 'plɑːt', 'story of a film', '줄거리'),
      W('chill', 'tʃɪl', 'relaxed, calm', '편안한, 잔잔한', pos.adj), W('breathtaking', 'ˈbreθteɪkɪŋ', 'amazingly beautiful', '숨 막히게 아름다운', pos.adj),
    ],
    listen: [
      P("I'm really into K-dramas these days.", '', '요즘 K드라마에 푹 빠져 있어.'),
      P('The plot was amazing, and the ending was hilarious.', '', '줄거리가 대단했고 결말이 엄청 웃겼어.'),
      P('I listen to chill music when I study.', '', '공부할 때 잔잔한 음악을 들어.'),
      P('The view was breathtaking.', '', '경치가 숨 막히게 아름다웠어.'),
    ],
    builds: [
      build("I'm really into jazz these days.", '요즘 재즈에 푹 빠져 있어.', ["I'm", 'really into', 'jazz', 'these days.'], ['onto', 'those']),
      build('My favorite place is Lisbon because the food is great.', '가장 좋아하는 곳은 리스본이야, 음식이 정말 좋거든.', ['My favorite place', 'is Lisbon', 'because', 'the food is great.'], ['so', 'was']),
    ],
    fillQ: g('Describe it:', '설명해 보세요:'),
    fill: fill(['The movie was so funny — totally', null, '. And the view from the hotel was', null, '.'], ['hilarious', 'breathtaking'], ['chill', 'boring']),
    bubble: P("What kind of music are you into?", '', '어떤 음악 좋아해?'),
    dialogue: [
      A("What's your favorite place you've traveled to?", '여행 간 곳 중에 어디가 제일 좋았어?'),
      B('Definitely Lisbon. The food was great and the views were breathtaking.', '단연 리스본이지. 음식도 좋고 경치가 숨 막혔어.'),
      A('Nice! What kind of music are you into?', '좋다! 음악은 어떤 거 좋아해?'),
      B("I'm into chill indie music. It's perfect for studying.", '잔잔한 인디 음악. 공부할 때 딱이야.'),
    ],
    q: g("What is B's favorite place?", 'B가 가장 좋아하는 여행지는?'),
    speaks: [speak(["I'm", 'really into', 'K-dramas', 'these days.'], '요즘 K드라마에 푹 빠져 있어.'), speak(['The view', 'was', 'breathtaking.'], '경치가 숨 막히게 아름다웠어.')],
    notes: [
      {
        h: g('Talking about what you love', '좋아하는 것 말하기'),
        items: [
          N("I'm (really) into … / I'm a big fan of …", 'Better than "I like …"', '"I like"보다 자연스럽게'),
          N('It’s about … / It’s set in …', 'Explaining a film or show', '영화·드라마 설명'),
          N('hilarious · gripping · moving · boring', 'Describing movies', '영화 묘사 형용사'),
          N('… because … / The best part was …', 'Give a reason or a highlight', '이유·하이라이트 덧붙이기'),
        ],
      },
    ],
  },
  {
    week: 7,
    title: g('Agreeing & disagreeing naturally', '공감·비공감 자연스럽게 표현하기'),
    chapterTitle: 'Hobbies, Movies & Music',
    words: [
      W('I see your point', 'aɪ siː jɔːr pɔɪnt', 'I understand your idea', '무슨 말인지 알아', pos.phrase), W('Totally!', 'ˈtoʊtəli', 'I completely agree!', '완전 동감!', pos.phrase),
      W('Same here.', 'seɪm hɪr', 'Me too.', '나도 그래.', pos.phrase), W('I’m not so sure.', 'aɪm nɑːt soʊ ʃʊr', 'I don’t really agree.', '글쎄, 잘 모르겠어.', pos.phrase),
      W('overrated', 'ˌoʊvərˈreɪtɪd', 'not as good as people say', '과대평가된', pos.adj), W('to be honest', 'tə bi ˈɑːnɪst', 'honestly', '솔직히 말하면', pos.phrase),
    ],
    listen: [
      P('Totally! I loved it too.', '', '완전 동감! 나도 정말 좋았어.'),
      P("I see your point, but I didn't like the ending.", '', '무슨 말인지 알지만 난 결말이 별로였어.'),
      P("To be honest, I think it's overrated.", '', '솔직히 과대평가된 것 같아.'),
      P("I'm not so sure about that.", '', '글쎄, 그건 잘 모르겠어.'),
    ],
    builds: [
      build("I see your point, but I don't agree.", '무슨 말인지 알지만 동의하지 않아.', ['I see', 'your point,', 'but', "I don't agree."], ['so', 'see you']),
      build("To be honest, I think it's overrated.", '솔직히 과대평가된 것 같아.', ['To be honest,', 'I think', "it's", 'overrated.'], ['underrated', 'Totally']),
    ],
    fillQ: g('Agree or disagree politely:', '정중하게 동의·반대하세요:'),
    fill: fill(['I loved that show. —', null, 'here! · It was the best movie ever. — I’m not so', null, '.'], ['Same', 'sure'], ['Me', 'agree']),
    bubble: P("Wasn't that movie amazing?", '', '그 영화 대박이지 않았어?'),
    dialogue: [
      A("Wasn't that movie amazing?", '그 영화 대박이지 않았어?'),
      B("I see your point, but to be honest, I think it's a bit overrated.", '무슨 말인지 알지만 솔직히 좀 과대평가된 것 같아.'),
      A('Really? Which part did you not like?', '정말? 어느 부분이 별로였어?'),
      B('The ending was too long. But the music was great.', '결말이 너무 길었어. 그래도 음악은 좋았어.'),
      A('Totally! The music was the best part.', '완전 동감! 음악이 최고였어.'),
    ],
    q: g('What does B say before disagreeing?', 'B가 반대 의견을 말하기 전에 하는 말은?'),
    speaks: [speak(['I see', 'your point,', 'but…'], '무슨 말인지 알지만…'), speak(['Totally!', 'Same here.'], '완전 동감! 나도 그래.')],
    notes: [
      {
        h: g('Agree · partly agree · disagree', '동의 · 부분 동의 · 반대'),
        items: [
          N('Totally! / Same here. / I couldn’t agree more.', 'Agree', '동의'),
          N('I see your point, but … / That’s true, but …', 'Partly agree — very natural and polite', '부분 동의 — 가장 자연스럽고 정중'),
          N("I'm not so sure. / I don't really think so.", 'Soft disagreement', '부드러운 반대'),
          N('To be honest, … / Personally, …', 'Softeners before your opinion', '의견 앞의 쿠션 표현'),
        ],
      },
    ],
  },
  /* ---------- Week 8 · Phone Calls & Bookings ---------- */
  {
    week: 8,
    title: g('Booking a doctor or hair salon by phone', '병원·미용실 전화 예약하기'),
    chapterTitle: 'Phone Calls & Bookings',
    words: [
      W('a haircut', 'ə ˈherkʌt', 'a haircut', '머리 커트'), W('appointment', 'əˈpɔɪntmənt', 'a booked time', '예약, 진료 예약'),
      W('available', 'əˈveɪləbl', 'free, open', '가능한, 비어 있는', pos.adj), W('earliest', 'ˈɜːrliəst', 'first possible', '가장 빠른', pos.adj),
      W('first visit', 'fɜːrst ˈvɪzɪt', 'first time coming', '첫 방문', pos.phrase), W('spell', 'spel', 'to say the letters', '철자를 말하다', pos.verb),
    ],
    listen: [
      P("Hi, I'd like to make an appointment.", '', '안녕하세요, 예약하고 싶어요.'),
      P('Do you have anything available on Thursday?', '', '목요일에 가능한 시간 있어요?'),
      P("What's the earliest you have?", '', '가장 빠른 시간이 언제예요?'),
      P('Could you spell your last name, please?', '', '성 철자를 불러 주시겠어요?'),
    ],
    builds: [
      build("I'd like to book a haircut for Thursday.", '목요일에 커트 예약하고 싶어요.', ["I'd like", 'to book', 'a haircut', 'for Thursday.'], ['on', 'make']),
      build("What's the earliest time you have?", '가장 빠른 시간이 언제예요?', ["What's", 'the earliest', 'time', 'you have?'], ['latest', 'do']),
    ],
    fillQ: g('On the phone:', '전화로:'),
    fill: fill(["I'd like to make an", null, '. Is 3 p.m.', null, '?'], ['appointment', 'available'], ['reservation', 'free time']),
    bubble: P('Bella Salon, how can I help you?', '', '벨라 살롱입니다, 무엇을 도와드릴까요?'),
    dialogue: [
      A('Bella Salon, how can I help you?', '벨라 살롱입니다, 무엇을 도와드릴까요?'),
      B("Hi, I'd like to book a haircut. Do you have anything available on Thursday?", '안녕하세요, 커트 예약하고 싶어요. 목요일에 가능한 시간 있어요?'),
      A('We have 11 a.m. or 3 p.m.', '오전 11시나 오후 3시가 있어요.'),
      B('3 p.m., please. My name is Jiwoo Park.', '오후 3시로 할게요. 이름은 박지우예요.'),
    ],
    q: g('What does B want to book?', 'B는 무엇을 예약하고 싶어 하나요?'),
    speaks: [speak(["I'd like", 'to make', 'an appointment.'], '예약하고 싶어요.'), speak(['Do you have', 'anything available', 'on Thursday?'], '목요일에 가능한 시간 있어요?')],
    notes: [
      {
        h: g('Booking by phone', '전화 예약'),
        items: [
          N("Hi, I'd like to make an appointment / book a …", 'Say why you’re calling first', '용건부터 말하기'),
          N('Do you have anything available on …?', 'Asking for a slot', '가능한 시간 묻기'),
          N("It's my first visit. / I'm a new patient.", 'At a clinic', '병원 첫 방문'),
          N('P as in Paris, K as in King', 'Spelling your name clearly', '이름 철자 또렷하게 불러 주기'),
        ],
      },
    ],
  },
  {
    week: 8,
    title: g('Asking people to repeat (clarifying)', '다시 말해달라고 요청하기(Clarifying)'),
    chapterTitle: 'Phone Calls & Bookings',
    words: [
      W('slow down', 'sloʊ daʊn', 'speak more slowly', '천천히 말하다', pos.verb), W('Sorry?', 'ˈsɑːri', 'Pardon? Could you repeat?', '네? 뭐라고요?', pos.phrase),
      W('say that again', 'seɪ ðæt əˈɡen', 'repeat that', '다시 말하다', pos.phrase), W('break up', 'breɪk ʌp', '(phone) cut in and out', '(전화가) 끊겨 들리다', pos.verb),
      W('So you mean …?', 'soʊ juː miːn', 'checking what they said', '그러니까 …라는 거죠?', pos.phrase), W('catch', 'kætʃ', 'to hear and understand', '알아듣다', pos.verb),
    ],
    listen: [
      P('Sorry, could you say that again?', '', '죄송한데 다시 말씀해 주시겠어요?'),
      P('Could you slow down a little?', '', '조금 천천히 말씀해 주시겠어요?'),
      P("You're breaking up.", '', '소리가 끊겨요.'),
      P("Sorry, I didn't catch your name.", '', '죄송해요, 성함을 못 들었어요.'),
    ],
    builds: [
      build('Could you say that again, please?', '다시 말씀해 주시겠어요?', ['Could you', 'say that', 'again,', 'please?'], ['tell', 'speak']),
      build("Sorry, I didn't catch that.", '죄송해요, 못 알아들었어요.', ['Sorry,', 'I', "didn't catch", 'that.'], ['take', 'hold']),
    ],
    fillQ: g('Ask them to repeat:', '다시 말해 달라고 하세요:'),
    fill: fill(["Sorry, you're breaking", null, '. Could you', null, 'down a little?'], ['up', 'slow'], ['out', 'speak']),
    bubble: P("Sorry, I didn't catch that.", '', '죄송해요, 못 알아들었어요.'),
    dialogue: [
      A('Your appointment is on the fifteenth at two forty-five.', '예약은 15일 2시 45분입니다.'),
      B('Sorry, could you slow down a little?', '죄송한데 조금 천천히 말씀해 주시겠어요?'),
      A('Of course. The fifteenth, at two forty-five.', '물론이죠. 15일, 2시 45분이요.'),
      B('So you mean Friday the 15th, at 2:45?', '그러니까 15일 금요일 2시 45분이라는 거죠?'),
      A("That's right.", '맞아요.'),
    ],
    q: g('What does B ask the caller to do?', 'B는 상대에게 무엇을 부탁하나요?'),
    speaks: [speak(['Could you', 'slow down', 'a little?'], '조금 천천히 말씀해 주시겠어요?'), speak(['So', 'you mean', 'Friday at 2:45?'], '그러니까 금요일 2시 45분이라는 거죠?')],
    notes: [
      {
        h: g('Never just say "What?"', '"What?" 대신 쓰는 표현'),
        items: [
          N('Sorry? / Pardon? / Could you say that again?', 'Ask for a repeat', '다시 말해 달라고'),
          N('Could you slow down / speak up a little?', 'Slower / louder', '천천히 / 크게'),
          N("Sorry, I didn't catch your name / the number.", 'You missed one part', '일부를 놓쳤을 때'),
          N('So you mean …? / Just to confirm, …', 'Check what you heard', '들은 내용 확인'),
          N("You're breaking up. / Can I call you back?", 'Bad phone line', '통화 상태가 나쁠 때'),
        ],
      },
    ],
  },
  /* ---------- Week 9 · Travel & Airport ---------- */
  {
    week: 9,
    title: g('Check-in, baggage & immigration', '체크인·수하물·입국심사 핵심 표현'),
    chapterTitle: 'Travel & Airport',
    words: [
      W('sightseeing', 'ˈsaɪtsiːɪŋ', 'visiting places as a tourist', '관광'), W('aisle seat', 'aɪl siːt', 'seat next to the aisle', '통로 좌석'),
      W('carry-on', 'ˈkæri ɑːn', 'bag you take on the plane', '기내 수하물'), W('check a bag', 'tʃek ə bæɡ', 'send a bag in the hold', '짐을 부치다', pos.phrase),
      W('purpose of your visit', 'ˈpɜːrpəs əv jɔːr ˈvɪzɪt', 'why you are visiting', '방문 목적', pos.phrase), W('boarding pass', 'ˈbɔːrdɪŋ pæs', 'boarding pass', '탑승권'),
    ],
    listen: [
      P('Could I get an aisle seat, please?', '', '통로 좌석으로 주시겠어요?'),
      P("I'd like to check one bag.", '', '짐 하나 부칠게요.'),
      P("What's the purpose of your visit?", '', '방문 목적이 뭔가요?'),
      P("I'm here for sightseeing. I'm staying for a week.", '', '관광하러 왔어요. 일주일 머물러요.'),
    ],
    builds: [
      build('Could I get an aisle seat, please?', '통로 좌석으로 주시겠어요?', ['Could I', 'get', 'an aisle seat,', 'please?'], ['a window', 'check']),
      build("I'm here for sightseeing.", '관광하러 왔어요.', ["I'm here", 'for', 'sightseeing.'], ['on', 'business']),
    ],
    fillQ: g('At check-in:', '체크인 카운터에서:'),
    fill: fill(["I'd like to", null, 'one bag, and this is my', null, '.'], ['check', 'carry-on'], ['send', 'boarding']),
    bubble: P("What's the purpose of your visit?", '', '방문 목적이 뭔가요?'),
    dialogue: [
      A("What's the purpose of your visit?", '방문 목적이 뭔가요?'),
      B("I'm here for sightseeing.", '관광하러 왔어요.'),
      A('How long are you staying?', '얼마나 머무르세요?'),
      B('One week. I’m staying at the Grand Hotel.', '일주일이요. 그랜드 호텔에 묵어요.'),
    ],
    q: g('Why is B visiting?', 'B의 방문 목적은?'),
    speaks: [speak(["I'm here", 'for sightseeing.'], '관광하러 왔어요.'), speak(["I'd like", 'to check', 'one bag.'], '짐 하나 부칠게요.')],
    notes: [
      {
        h: g('Airport essentials', '공항 필수 표현'),
        items: [
          N('window seat / aisle seat', 'Choosing a seat', '창가 / 통로 좌석'),
          N("I'd like to check one bag. / This is my carry-on.", 'Baggage', '수하물'),
          N("I'm here for sightseeing / on business / to visit family.", 'Purpose of your visit', '방문 목적'),
          N("I'm staying for a week at …", 'How long and where', '체류 기간과 숙소'),
          N('Where is gate 23? / Is the flight on time?', 'At the gate', '탑승구에서'),
        ],
      },
    ],
  },
  {
    week: 9,
    title: g('Hotel requests & fixing problems', '호텔 룸 요청 및 문제 해결'),
    chapterTitle: 'Travel & Airport',
    words: [
      W('the air conditioning', 'ði ˈer kənˌdɪʃənɪŋ', 'AC', '에어컨'), W('late checkout', 'leɪt ˈtʃekaʊt', 'leaving the room later', '레이트 체크아웃'),
      W('extra towels', 'ˈekstrə ˈtaʊəlz', 'more towels', '수건 추가'), W('not working', 'nɑːt ˈwɜːrkɪŋ', 'broken', '작동하지 않는', pos.phrase),
      W('change rooms', 'tʃeɪndʒ ruːmz', 'move to a different room', '방을 바꾸다', pos.phrase), W('noisy', 'ˈnɔɪzi', 'loud', '시끄러운', pos.adj),
    ],
    listen: [
      P('Could I get some extra towels?', '', '수건 좀 더 주실 수 있어요?'),
      P("The air conditioning isn't working.", '', '에어컨이 작동하지 않아요.'),
      P('Is it possible to get a late checkout?', '', '레이트 체크아웃 가능한가요?'),
      P('The room is really noisy. Could I change rooms?', '', '방이 너무 시끄러워요. 방을 바꿀 수 있을까요?'),
    ],
    builds: [
      build("The air conditioning in my room isn't working.", '제 방 에어컨이 작동하지 않아요.', ['The air conditioning', 'in my room', "isn't", 'working.'], ['aren’t', 'broke']),
      build('Is it possible to get a late checkout?', '레이트 체크아웃 가능한가요?', ['Is it possible', 'to get', 'a late checkout?'], ['early', 'make']),
    ],
    fillQ: g('Call the front desk:', '프런트에 전화하세요:'),
    fill: fill(['Hi, this is room 805. The Wi-Fi is not', null, ', and could I get some extra', null, '?'], ['working', 'towels'], ['work', 'checkout']),
    bubble: P('Front desk, how may I help you?', '', '프런트입니다, 무엇을 도와드릴까요?'),
    dialogue: [
      A('Front desk, how may I help you?', '프런트입니다, 무엇을 도와드릴까요?'),
      B("Hi, this is room 805. The air conditioning isn't working.", '안녕하세요, 805호인데요. 에어컨이 작동하지 않아요.'),
      A("I'm so sorry. I'll send someone up right away.", '정말 죄송합니다. 바로 사람을 보내 드릴게요.'),
      B('Thank you. Also, is it possible to get a late checkout tomorrow?', '감사합니다. 그리고 내일 레이트 체크아웃 가능한가요?'),
      A('Sure, we can do 1 p.m.', '네, 오후 1시까지 가능합니다.'),
    ],
    q: g("What isn't working in room 805?", '805호에서 작동하지 않는 것은?'),
    speaks: [speak(['The air conditioning', "isn't working."], '에어컨이 작동하지 않아요.'), speak(['Could I get', 'some extra towels?'], '수건 좀 더 주실 수 있어요?')],
    notes: [
      {
        h: g('Hotel requests & problems', '호텔 요청과 문제 해결'),
        items: [
          N('Hi, this is room 805.', 'Always start with your room number', '방 번호부터 말하기'),
          N('Could I get …? / Is it possible to …?', 'Polite requests', '정중한 요청'),
          N("The … isn't working. / There's no hot water.", 'Reporting a problem', '고장 신고'),
          N('Could I change rooms? / Could you send someone up?', 'Asking for a fix', '해결 요청'),
        ],
      },
    ],
  },
  /* ---------- Week 10 · Health & Pharmacy ---------- */
  {
    week: 10,
    title: g('Describing symptoms; getting medicine', '증상 설명하기 및 약 처방/구매'),
    chapterTitle: 'Health & Pharmacy',
    words: [
      W('sore throat', 'sɔːr θroʊt', 'pain in the throat', '목 아픔'), W('fever', 'ˈfiːvər', 'high temperature', '열'),
      W('cough', 'kɔːf', 'cough', '기침'), W('prescription', 'prɪˈskrɪpʃn', 'doctor’s order for medicine', '처방전'),
      W('twice a day', 'twaɪs ə deɪ', 'two times a day', '하루 두 번', pos.phrase), W('side effects', 'saɪd ɪˈfekts', 'unwanted effects', '부작용'),
    ],
    listen: [
      P("I have a sore throat and a fever.", '', '목이 아프고 열이 있어요.'),
      P("I've had a cough for three days.", '', '3일째 기침을 해요.'),
      P('Do you have anything for a headache?', '', '두통약 있어요?'),
      P('Take one tablet twice a day after meals.', '', '식후 하루 두 번 한 알씩 드세요.'),
    ],
    builds: [
      build("I've had a fever since yesterday.", '어제부터 열이 있어요.', ["I've had", 'a fever', 'since', 'yesterday.'], ['for', 'have']),
      build('Do you have anything for a sore throat?', '목 아픈 데 먹는 약 있어요?', ['Do you have', 'anything', 'for', 'a sore throat?'], ['with', 'some']),
    ],
    fillQ: g('At the pharmacy:', '약국에서:'),
    fill: fill(['Take this', null, 'a day. Are there any side', null, '?'], ['twice', 'effects'], ['two', 'affects']),
    bubble: P('What seems to be the problem?', '', '어디가 불편하세요?'),
    dialogue: [
      A('What seems to be the problem?', '어디가 불편하세요?'),
      B("I have a sore throat, and I've had a fever since last night.", '목이 아프고 어젯밤부터 열이 있어요.'),
      A("Any cough?", '기침은요?'),
      B('A little. Do I need a prescription?', '조금요. 처방전이 필요할까요?'),
      A("No, this medicine is fine. Take it twice a day.", '아니요, 이 약이면 돼요. 하루 두 번 드세요.'),
    ],
    q: g("What is B's main symptom?", 'B의 주된 증상은?'),
    speaks: [speak(['I have', 'a sore throat', 'and a fever.'], '목이 아프고 열이 있어요.'), speak(["I've had", 'a cough', 'for three days.'], '3일째 기침을 해요.')],
    notes: [
      {
        h: g('Symptoms & medicine', '증상과 약'),
        items: [
          N('I have a headache / stomachache / sore throat / fever.', 'I have + symptom', 'I have + 증상'),
          N("I've had it for three days / since Monday.", 'How long (present perfect)', '얼마나 됐는지 (현재완료)'),
          N('Do you have anything for …?', 'At the pharmacy', '약국에서 약 묻기'),
          N('once / twice / three times a day · before / after meals', 'Dosage', '복용법'),
          N("I'm allergic to penicillin.", 'Always mention allergies', '알레르기는 꼭 말하기'),
        ],
      },
    ],
  },
  {
    week: 10,
    title: g('Asking after someone & wishing them well', '안부 묻기 및 회복 응원하기'),
    chapterTitle: 'Health & Pharmacy',
    words: [
      W('Get well soon!', 'ɡet wel suːn', 'I hope you recover quickly!', '빨리 나아!', pos.phrase), W('feeling better', 'ˈfiːlɪŋ ˈbetər', 'recovering', '좋아지는 중인', pos.phrase),
      W('under the weather', 'ˈʌndər ðə ˈweðər', 'a little ill', '몸이 좀 안 좋은', pos.phrase), W('take it easy', 'teɪk ɪt ˈiːzi', 'rest, relax', '푹 쉬다', pos.phrase),
      W('Let me know …', 'let miː noʊ', 'tell me', '…하면 알려 줘', pos.phrase), W('hang in there', 'hæŋ ɪn ðer', 'stay strong', '힘내', pos.phrase),
    ],
    listen: [
      P('Are you feeling better?', '', '좀 나아졌어?'),
      P("I'm a bit under the weather today.", '', '오늘 몸이 좀 안 좋아.'),
      P('Take it easy and get some rest.', '', '무리하지 말고 좀 쉬어.'),
      P('Let me know if you need anything.', '', '필요한 거 있으면 말해.'),
    ],
    builds: [
      build('Let me know if you need anything.', '필요한 거 있으면 말해.', ['Let me know', 'if', 'you need', 'anything.'], ['when', 'something']),
      build('I hope you feel better soon.', '빨리 나았으면 좋겠어.', ['I hope', 'you', 'feel better', 'soon.'], ['wish', 'good']),
    ],
    fillQ: g('Cheer them up:', '응원해 주세요:'),
    fill: fill(["I heard you're sick. Get well", null, '! Take it', null, 'this weekend.'], ['soon', 'easy'], ['fast', 'slow']),
    bubble: P('Are you feeling better?', '', '좀 나아졌어?'),
    dialogue: [
      A("Hey, I heard you were sick. Are you feeling better?", '야, 아팠다며. 좀 나아졌어?'),
      B("A little, but I'm still a bit under the weather.", '조금. 근데 아직 몸이 좀 안 좋아.'),
      A('Take it easy. Let me know if you need anything.', '무리하지 마. 필요한 거 있으면 말해.'),
      B("Thanks, that's really sweet.", '고마워, 정말 다정하다.'),
      A('Get well soon!', '빨리 나아!'),
    ],
    q: g('What does A say at the end?', 'A가 마지막에 하는 말은?'),
    speaks: [speak(['Are you', 'feeling better?'], '좀 나아졌어?'), speak(['Take it easy', 'and', 'get some rest.'], '무리하지 말고 좀 쉬어.')],
    notes: [
      {
        h: g('Caring phrases', '안부·응원 표현'),
        items: [
          N('Are you feeling better? / How are you holding up?', 'Asking after someone', '안부 묻기'),
          N("I'm a bit under the weather.", 'A light way to say you are ill', '가볍게 아프다고 할 때'),
          N('Get well soon! / Take it easy. / Hang in there.', 'Wishing them well', '회복 응원'),
          N('Let me know if you need anything.', 'Offering help', '도움 제안'),
        ],
      },
      {
        h: g('Role-play', '롤플레이'),
        items: [N('Doctor ↔ patient, then friend ↔ friend', 'Describe symptoms, then ask after a sick friend', '증상 설명 후 아픈 친구 안부 묻기')],
      },
    ],
  },
  /* ---------- Week 11 · Everyday Idioms & Phrasal Verbs ---------- */
  {
    week: 11,
    title: g('20 must-know phrasal verbs: get / take / run', 'get / take / run 필수 구동사 20개'),
    chapterTitle: 'Everyday Idioms & Phrasal Verbs',
    words: [
      W('ran out of', 'ræn aʊt əv', 'had none left', '~이 다 떨어졌다', pos.verb), W('get up', 'ɡet ʌp', 'get out of bed', '일어나다', pos.verb),
      W('take off', 'teɪk ɔːf', '(plane) leave the ground; remove clothes', '이륙하다; 벗다', pos.verb), W('get along with', 'ɡet əˈlɔːŋ wɪð', 'have a good relationship', '~와 잘 지내다', pos.verb),
      W('run into', 'rʌn ˈɪntuː', 'meet by chance', '우연히 마주치다', pos.verb), W('take care of', 'teɪk ker əv', 'look after', '돌보다, 처리하다', pos.verb),
    ],
    listen: [
      P('We ran out of milk.', '', '우유가 다 떨어졌어.'),
      P('I ran into my old teacher yesterday.', '', '어제 옛날 선생님을 우연히 마주쳤어.'),
      P('Do you get along with your roommate?', '', '룸메이트랑 잘 지내?'),
      P("Don't worry, I'll take care of it.", '', '걱정 마, 내가 처리할게.'),
    ],
    builds: [
      build('I ran into an old friend at the mall.', '쇼핑몰에서 옛 친구를 우연히 만났어.', ['I', 'ran into', 'an old friend', 'at the mall.'], ['ran out', 'took']),
      build('Our plane takes off at nine.', '우리 비행기는 9시에 이륙해.', ['Our plane', 'takes off', 'at nine.'], ['gets up', 'on']),
    ],
    fillQ: g('Pick the phrasal verb:', '구동사를 고르세요:'),
    fill: fill(['We', null, 'of coffee, so I’ll buy some. I usually', null, 'at 7.'], ['ran out', 'get up'], ['ran into', 'take off']),
    bubble: P('Oh no, we ran out of coffee!', '', '이런, 커피 다 떨어졌다!'),
    dialogue: [
      A('Oh no, we ran out of coffee!', '이런, 커피가 다 떨어졌어!'),
      B("I'll take care of it. I'm going to the store anyway.", '내가 처리할게. 어차피 가게에 갈 거야.'),
      A("Thanks! By the way, I ran into Mia yesterday.", '고마워! 그런데 어제 미아를 우연히 만났어.'),
      B('Oh, nice! Do you two get along now?', '오, 잘됐다! 이제 둘이 잘 지내?'),
    ],
    q: g('What happened to the coffee?', '커피는 어떻게 되었나요?'),
    speaks: [speak(['We', 'ran out of', 'coffee.'], '커피가 다 떨어졌어.'), speak(["I'll", 'take care of', 'it.'], '내가 처리할게.')],
    notes: [
      {
        h: g('get', 'get 구동사'),
        items: [
          N('get up · get on / get off · get along with · get over · get back', 'wake up · board/leave a bus · be friendly · recover · return', '일어나다 · 타다/내리다 · 잘 지내다 · 극복하다 · 돌아오다'),
          N('get together · get rid of', 'meet up · throw away', '모이다 · 없애다'),
        ],
      },
      {
        h: g('take & run', 'take · run 구동사'),
        items: [
          N('take off · take care of · take after · take up · take back', 'leave/remove · look after · look like (a parent) · start a hobby · return', '이륙/벗다 · 돌보다 · 닮다 · 시작하다 · 반품하다'),
          N('take out · take over', 'take away food / remove · take control', '포장하다/꺼내다 · 인수하다'),
          N('run out of · run into · run late · run over · run errands', 'have none left · meet by chance · be late · hit with a car · do small jobs', '다 떨어지다 · 우연히 만나다 · 늦어지다 · 치다 · 볼일 보다'),
        ],
      },
    ],
  },
  {
    week: 11,
    title: g('Textbook English vs. what natives say', '교과서 영어 vs 원어민 실제 표현'),
    chapterTitle: 'Everyday Idioms & Phrasal Verbs',
    words: [
      W("I'm good.", 'aɪm ɡʊd', 'I’m fine. / No, thank you.', '잘 지내. / 괜찮아요.', pos.phrase), W('No worries.', 'noʊ ˈwɜːriz', 'You’re welcome. / It’s okay.', '천만에. / 괜찮아.', pos.phrase),
      W("What's up?", 'wʌts ʌp', 'Hi, how are you?', '안녕, 잘 지내?', pos.phrase), W('gonna', 'ˈɡɑːnə', 'going to (spoken)', '~할 거야 (구어)', pos.phrase),
      W("I'm down.", 'aɪm daʊn', 'I want to join.', '나 콜!', pos.phrase), W('my bad', 'maɪ bæd', 'my mistake, sorry', '내 실수야', pos.phrase),
    ],
    listen: [
      P("Hey, what's up?", '', '안녕, 잘 지내?'),
      P('No worries!', '', '괜찮아! / 천만에!'),
      P("Pizza tonight? — I'm down!", '', '오늘 피자 어때? — 콜!'),
      P("Oops, my bad. I'm gonna fix it.", '', '앗, 내 실수. 고칠게.'),
    ],
    builds: [
      build("I'm gonna grab a coffee. Want one?", '커피 사러 갈 건데 너도 줄까?', ["I'm gonna", 'grab', 'a coffee.', 'Want one?'], ['going', 'take']),
      build("Thanks for helping! — No worries.", '도와줘서 고마워! — 천만에.', ['Thanks', 'for helping!', '—', 'No worries.'], ['Not', 'my bad']),
    ],
    fillQ: g('Say it like a native:', '원어민처럼 말해 보세요:'),
    fill: fill(['Thank you so much! —', null, 'worries! · Want to see a movie? — I’m', null, '!'], ['No', 'down'], ['Not', 'up']),
    bubble: P("Hey, what's up?", '', '안녕, 잘 지내?'),
    dialogue: [
      A("Hey, what's up?", '안녕, 잘 지내?'),
      B("Not much. I'm gonna get pizza later. Want to come?", '별일 없어. 이따 피자 먹으러 갈 건데 같이 갈래?'),
      A("I'm down! Sorry I was late this morning, by the way.", '콜! 그나저나 아침에 늦어서 미안해.'),
      B('No worries!', '괜찮아!'),
    ],
    q: g('How does B answer the apology?', 'B는 사과에 어떻게 대답하나요?'),
    speaks: [speak(["What's up?", '—', 'Not much.'], '잘 지내? — 별일 없어.'), speak(["I'm down!"], '콜!')],
    notes: [
      {
        h: g('Textbook → real life', '교과서 → 실제 표현'),
        items: [
          N("How are you? — I'm fine, thank you. → Hey, what's up? — Not much.", 'Greetings', '인사'),
          N("You're welcome. → No worries. / No problem. / Anytime.", 'Answering thanks', '감사에 답하기'),
          N("No, thank you. → I'm good, thanks.", 'Saying no to an offer', '권유 거절'),
          N('I agree. → Totally. · I am sorry. → My bad.', 'Casual versions', '캐주얼 버전'),
          N('going to → gonna · want to → wanna · got to → gotta', 'Spoken forms (don’t write them in emails!)', '구어 축약 (이메일에는 쓰지 않기)'),
        ],
      },
    ],
  },
  /* ---------- Week 12 · Storytelling & Opinions ---------- */
  {
    week: 12,
    title: g('Telling a past story well', '과거 에피소드 재미있게 풀기'),
    chapterTitle: 'Storytelling & Opinions',
    words: [
      W('the wrong train', 'ðə rɔːŋ treɪn', 'the wrong train', '잘못 탄 열차', pos.phrase), W('So, …', 'soʊ', 'opening a story', '그래서 말이야, …', pos.adv),
      W('all of a sudden', 'ɔːl əv ə ˈsʌdn', 'suddenly', '갑자기', pos.phrase), W('It turned out …', 'ɪt tɜːrnd aʊt', 'In the end, I learned …', '알고 보니 …', pos.phrase),
      W('Anyway, …', 'ˈeniweɪ', 'back to the main story', '아무튼, …', pos.adv), W('In the end, …', 'ɪn ði end', 'finally', '결국, …', pos.phrase),
    ],
    listen: [
      P('So, last weekend I went to Busan.', '', '그래서 말이야, 지난 주말에 부산에 갔거든.'),
      P('All of a sudden, the train stopped.', '', '갑자기 열차가 멈췄어.'),
      P('It turned out I was on the wrong train!', '', '알고 보니 열차를 잘못 탔던 거야!'),
      P('In the end, we had a great time.', '', '결국엔 정말 즐거웠어.'),
    ],
    builds: [
      build('All of a sudden, it started to rain.', '갑자기 비가 오기 시작했어.', ['All of a sudden,', 'it', 'started', 'to rain.'], ['In the end', 'starts']),
      build('It turned out the shop was closed.', '알고 보니 가게가 문을 닫았더라.', ['It turned out', 'the shop', 'was', 'closed.'], ['is', 'Anyway']),
    ],
    fillQ: g('Link the story:', '이야기를 연결하세요:'),
    fill: fill(['I got on the train and fell asleep.', null, 'of a sudden, I woke up. It', null, 'out I was in another city!'], ['All', 'turned'], ['In', 'came']),
    bubble: P('Guess what happened to me?', '', '나한테 무슨 일 있었는지 알아?'),
    dialogue: [
      A('How was your trip to Busan?', '부산 여행 어땠어?'),
      B('So, funny story. I got on the train and fell asleep. All of a sudden, I woke up in Daegu!', '웃긴 얘기가 있어. 열차 타고 잠들었는데 갑자기 깨 보니 대구인 거야!'),
      A('No way! What happened?', '말도 안 돼! 어떻게 된 거야?'),
      B('It turned out I was on the wrong train. In the end, I got to Busan three hours late.', '알고 보니 열차를 잘못 탔더라고. 결국 부산에 3시간 늦게 도착했어.'),
    ],
    q: g('What was the problem on the trip?', '여행 중 어떤 문제가 있었나요?'),
    speaks: [speak(['It turned out', 'I was on', 'the wrong train!'], '알고 보니 열차를 잘못 탔던 거야!'), speak(['In the end,', 'we had', 'a great time.'], '결국엔 정말 즐거웠어.')],
    notes: [
      {
        h: g('Story structure', '이야기 구조'),
        items: [
          N('So, … / Funny story, …', 'Start: when and where', '시작: 언제, 어디서'),
          N('First, … · Then, … · All of a sudden, …', 'The events — the surprise', '전개와 반전'),
          N('It turned out … · In the end, …', 'The ending', '결말'),
          N('I was walking when … (past continuous + past simple)', 'Background action + sudden event', '배경 동작 + 갑자기 생긴 일'),
          N('Anyway, …', 'Get back on track after a side story', '옆길로 샌 뒤 돌아오기'),
        ],
      },
    ],
  },
  {
    week: 12,
    title: g('Giving your opinion with reasons', '자신의 생각과 이유를 논리적으로 전달'),
    chapterTitle: 'Storytelling & Opinions',
    words: [
      W('working from home', 'ˈwɜːrkɪŋ frəm hoʊm', 'remote work', '재택근무', pos.phrase), W('In my opinion, …', 'ɪn maɪ əˈpɪnjən', 'I think …', '제 생각에는, …', pos.phrase),
      W('For one thing, …', 'fər wʌn θɪŋ', 'first reason', '우선, …', pos.phrase), W('On top of that, …', 'ɑːn tɑːp əv ðæt', 'also, moreover', '게다가, …', pos.phrase),
      W('For example, …', 'fər ɪɡˈzæmpl', 'for instance', '예를 들어, …', pos.phrase), W('That’s why …', 'ðæts waɪ', 'so, therefore', '그래서 …', pos.phrase),
    ],
    listen: [
      P('In my opinion, working from home is better.', '', '제 생각에는 재택근무가 더 나아요.'),
      P('For one thing, I save two hours a day.', '', '우선, 하루에 두 시간을 아껴요.'),
      P('On top of that, I can focus better.', '', '게다가 더 잘 집중할 수 있어요.'),
      P("That's why I prefer it.", '', '그래서 저는 그게 더 좋아요.'),
    ],
    builds: [
      build('In my opinion, working from home is better.', '제 생각에는 재택근무가 더 나아요.', ['In my opinion,', 'working from home', 'is', 'better.'], ['For example', 'best']),
      build("That's why I prefer living in the city.", '그래서 저는 도시에 사는 게 더 좋아요.', ["That's why", 'I prefer', 'living', 'in the city.'], ['because', 'live']),
    ],
    fillQ: g('Build your argument:', '논리를 세워 보세요:'),
    fill: fill(['For one', null, ', it saves time. On top of', null, ', it saves money.'], ['thing', 'that'], ['reason', 'this']),
    bubble: P('Which do you prefer?', '', '어느 쪽이 더 좋아요?'),
    dialogue: [
      A('Do you prefer working from home or at the office?', '재택근무와 사무실 근무 중 어느 쪽이 좋아요?'),
      B('In my opinion, working from home is better.', '제 생각엔 재택근무가 더 나아요.'),
      A('Why is that?', '왜요?'),
      B("For one thing, I save two hours of commuting. On top of that, it's quieter. That's why I prefer it.", '우선 출퇴근 2시간을 아껴요. 게다가 더 조용해요. 그래서 더 좋아요.'),
    ],
    q: g('What does B prefer?', 'B는 무엇을 더 선호하나요?'),
    speaks: [speak(['In my opinion,', 'working from home', 'is better.'], '제 생각에는 재택근무가 더 나아요.'), speak(['On top of that,', 'I can', 'focus better.'], '게다가 더 잘 집중할 수 있어요.')],
    notes: [
      {
        h: g('Opinion formula: claim → 2 reasons → example → conclusion', '의견 공식: 주장 → 이유 2개 → 예시 → 결론'),
        items: [
          N('In my opinion, … / I think … / Personally, …', 'Claim', '주장'),
          N('For one thing, … · On top of that, …', 'Two reasons', '이유 두 가지'),
          N('For example, … / For instance, …', 'An example from your life', '내 경험 예시'),
          N("That's why … / So overall, …", 'Conclusion', '결론'),
        ],
      },
      {
        h: g('Month 3 final free talk', '3개월차 파이널 프리토킹'),
        items: [N('Talk for 2 minutes', 'Tell a story from your last trip, then give your opinion on a topic', '지난 여행 이야기 + 한 가지 주제에 대한 의견을 2분간')],
      },
    ],
  },
];
