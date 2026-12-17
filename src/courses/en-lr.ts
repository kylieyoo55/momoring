// TOEIC L&R — weeks 2–12 (week 1 is in en.ts). Titles follow toeic_lr_3months.json.
import { A, B, type Lesson, N, P, W, build, fill, g, pos, speak } from './en-kit';

export const LR_MORE: Lesson[] = [
  /* ---------- Week 2 ---------- */
  {
    week: 2,
    title: g('Part 2 · Answer Who / Where / When fast', 'Who / Where / When 질문 즉시 반응'),
    chapterTitle: 'Part 2 · WH-questions',
    words: [
      W('in the storage room', 'ɪn ðə ˈstɔːrɪdʒ ruːm', 'in the storage room (a place)', '창고에 (장소)', pos.phrase), W('by Friday', 'baɪ ˈfraɪdeɪ', 'no later than Friday (a time)', '금요일까지 (시간)', pos.phrase),
      W('Ms. Lee in Accounting', 'ˈmɪz liː ɪn əˈkaʊntɪŋ', 'a person', '회계팀 이 씨 (사람)', pos.phrase), W('in charge of', 'ɪn tʃɑːrdʒ əv', 'responsible for', '~을 담당하는', pos.phrase),
      W('supplies', 'səˈplaɪz', 'office materials', '비품'), W('due', 'duː', 'must be finished', '마감인', pos.adj),
    ],
    listen: [
      P('Where are the extra supplies? — In the storage room.', '', '여분 비품은 어디 있어요? — 창고에요.'),
      P('When is the report due? — By Friday.', '', '보고서 마감이 언제예요? — 금요일까지요.'),
      P("Who's in charge of the event? — Ms. Lee in Accounting.", '', '행사 담당이 누구예요? — 회계팀 이 씨요.'),
      P('When does the meeting start? — In about ten minutes.', '', '회의 언제 시작해요? — 10분쯤 후에요.'),
    ],
    buildQ: g('Build the best answer:', '가장 알맞은 응답을 만드세요:'),
    builds: [
      build('Where is the new printer? →', '새 프린터는 어디 있나요? →', ['It’s', 'next to', 'the copy machine.'], ['Yesterday', 'Mr. Kim']),
      build('Who will lead the training? →', '교육은 누가 진행하나요? →', ['Someone', 'from', 'the HR team.'], ['At 3', 'In Room B']),
    ],
    fillQ: g('Match the question word to the answer:', '의문사에 맞는 응답을 고르세요:'),
    fill: fill(['Where? →', null, '· When? →', null], ['in the lobby', 'by noon'], ['Mr. Park', 'yes, it is']),
    bubble: P('Where is the meeting room?', '', '회의실이 어디예요?'),
    dialogue: [
      A('Where are the extra supplies?', '여분 비품은 어디 있나요?'),
      B('In the storage room, I think.', '창고에 있는 것 같아요.'),
      A('And when is the report due?', '그리고 보고서 마감은 언제죠?'),
      B('By Friday.', '금요일까지요.'),
    ],
    q: g('Where are the extra supplies?', '여분 비품은 어디에 있나요?'),
    speaks: [speak(['Where', 'are the extra supplies?'], '여분 비품은 어디 있나요?'), speak(['When', 'is the report', 'due?'], '보고서 마감이 언제예요?')],
    notes: [
      {
        h: g('Catch the first word!', '첫 단어를 잡아라!'),
        items: [
          N('Who → a person, a job, a team', '"Ms. Lee" / "The manager" / "Someone from HR"', '사람·직책·부서'),
          N('Where → a place or a source', '"On your desk" / "Check with the front desk"', '장소·출처'),
          N('When → a time', '"Next week" / "Not until Monday" / "In an hour"', '시점'),
          N('Trap: Yes / No to a WH-question', 'A WH-question can never be answered with Yes or No', '함정: 의문사 의문문에 Yes/No 응답은 무조건 오답'),
          N('Trap: similar sounds', 'copy / coffee · meeting / meat — the same sound is usually wrong', '함정: 비슷한 발음은 대개 오답'),
        ],
      },
    ],
  },
  {
    week: 2,
    title: g('Part 5 · Agreement, voice & tense in 3 seconds', '수일치·태·시제 3초 풀이'),
    chapterTitle: 'Part 5 · Verbs & Tense',
    words: [
      W('has been', 'hæz bɪn', 'present perfect', '현재완료', pos.verb), W('was approved', 'wəz əˈpruːvd', 'passive past', '승인되었다 (수동)', pos.verb),
      W('since 2020', 'sɪns ˌtwenti ˈtwenti', 'from 2020 until now', '2020년부터', pos.phrase), W('next quarter', 'nekst ˈkwɔːrtər', 'the next three months', '다음 분기', pos.phrase),
      W('each', 'iːtʃ', 'each (+ singular)', '각각의 (단수)', pos.adj), W('the number of', 'ðə ˈnʌmbər əv', 'the number of (+ singular verb)', '~의 수 (단수 동사)', pos.phrase),
    ],
    listen: [
      P('Ms. Chen has worked here since 2020.', '', '첸 씨는 2020년부터 여기서 일해 왔다.'),
      P('The budget was approved yesterday.', '', '예산이 어제 승인되었다.'),
      P('Each employee receives a badge.', '', '각 직원은 출입증을 받는다.'),
      P('The new store will open next quarter.', '', '새 매장은 다음 분기에 문을 열 것이다.'),
    ],
    builds: [
      build('The number of visitors has increased.', '방문객 수가 증가했다.', ['The number of', 'visitors', 'has', 'increased.'], ['have', 'increasing']),
      build('The contract was signed last week.', '계약서는 지난주에 서명되었다.', ['The contract', 'was', 'signed', 'last week.'], ['signing', 'has']),
    ],
    fillQ: g('Choose the verb form:', '알맞은 동사 형태를 고르세요:'),
    fill: fill(['Mr. Park', null, 'at the company since 2019. The report', null, 'by the manager yesterday.'], ['has worked', 'was reviewed'], ['works', 'reviewed']),
    bubble: P('Which verb fits the blank?', '', '빈칸에 맞는 동사는?'),
    dialogue: [
      A('"Ms. Chen ___ here since 2020." Which form?', '"Ms. Chen ___ here since 2020." 어떤 형태일까요?'),
      B('"Has worked." "Since" needs the present perfect.', '"Has worked"요. since가 있으면 현재완료예요.'),
      A('Good. "The budget ___ yesterday."', '좋아요. "The budget ___ yesterday."는요?'),
      B('"Was approved." A budget can’t approve itself, so it’s passive.', '"Was approved"요. 예산은 스스로 승인하지 못하니까 수동태예요.'),
    ],
    q: g('Which tense goes with "since"?', 'since와 함께 쓰는 시제는?'),
    speaks: [speak(['Ms. Chen', 'has worked here', 'since 2020.'], '첸 씨는 2020년부터 여기서 일해 왔다.'), speak(['The budget', 'was approved', 'yesterday.'], '예산이 어제 승인되었다.')],
    notes: [
      {
        h: g('3-second checklist', '3초 체크리스트'),
        items: [
          N('1 · Agreement', 'Singular subject → singular verb (each / the number of → is/has)', '수일치: 단수 주어 → 단수 동사'),
          N('2 · Voice', 'Object after the blank → active; no object / by … → passive', '태: 목적어가 있으면 능동, 없으면 수동'),
          N('3 · Tense clues', 'yesterday/last → past · since/for → present perfect · next/by + future → will', '시제 단서: 과거 · 현재완료 · 미래'),
          N('a number of + plural / the number of + singular', 'Classic trap', '대표 함정'),
        ],
      },
    ],
  },
  /* ---------- Week 3 ---------- */
  {
    week: 3,
    title: g('Part 2 · Answers without Yes/No', 'Yes/No 없이 답하는 우회 답변 패턴'),
    chapterTitle: 'Part 2 · Indirect Answers',
    words: [
      W("I haven't decided yet.", 'aɪ ˈhævnt dɪˈsaɪdɪd jet', 'I don’t know yet.', '아직 안 정했어요.', pos.phrase), W('Let me check.', 'let miː tʃek', 'I’ll find out.', '확인해 볼게요.', pos.phrase),
      W('It depends.', 'ɪt dɪˈpendz', 'It changes with the situation.', '상황에 따라 달라요.', pos.phrase), W('Ask Tom.', 'æsk tɑːm', 'Someone else knows.', '톰에게 물어보세요.', pos.phrase),
      W('Not that I know of.', 'nɑːt ðæt aɪ noʊ əv', 'I don’t think so.', '제가 알기로는 아니에요.', pos.phrase), W('suggestion', 'səɡˈdʒestʃən', 'idea, proposal', '제안'),
    ],
    listen: [
      P('Are you going to the conference? — I haven’t decided yet.', '', '학회 가세요? — 아직 안 정했어요.'),
      P('Is the printer fixed? — Let me check.', '', '프린터 고쳐졌어요? — 확인해 볼게요.'),
      P('Do you know the Wi-Fi password? — Ask the receptionist.', '', '와이파이 비번 알아요? — 접수 담당자한테 물어보세요.'),
      P('Why don’t we order lunch? — Good idea.', '', '점심 시킬까요? — 좋은 생각이에요.'),
    ],
    buildQ: g('Build the indirect answer:', '우회 답변을 만드세요:'),
    builds: [
      build('Will you attend the workshop? →', '워크숍에 참석하세요? →', ['I', "haven't", 'decided yet.'], ['Yes,', 'workshop']),
      build('Did the package arrive? →', '소포 도착했어요? →', ['Let me', 'check', 'with the front desk.'], ['package', 'No,']),
    ],
    fillQ: g('Choose the natural reply:', '자연스러운 응답을 고르세요:'),
    fill: fill(['Is the meeting still on? —', null, 'me check. · Why don’t we take a break? — Good', null, '.'], ['Let', 'idea'], ['Yes', 'meeting']),
    bubble: P('Are you going to the conference?', '', '학회 가세요?'),
    dialogue: [
      A('Are you going to the conference next week?', '다음 주 학회 가세요?'),
      B("I haven't decided yet. It depends on my schedule.", '아직 안 정했어요. 일정에 따라 달라요.'),
      A('Is the registration still open?', '등록은 아직 열려 있어요?'),
      B('Let me check the website.', '웹사이트 확인해 볼게요.'),
    ],
    q: g('How does B answer the first question?', 'B는 첫 질문에 어떻게 답하나요?'),
    speaks: [speak(['I', "haven't", 'decided yet.'], '아직 안 정했어요.'), speak(['Let me', 'check', 'the website.'], '웹사이트 확인해 볼게요.')],
    notes: [
      {
        h: g('Indirect answers are usually correct', '우회 답변이 정답인 경우가 많다'),
        items: [
          N("I don't know / haven't decided / I'm not sure", '"I don’t know" answers fit almost any question', '모른다류 응답은 거의 모든 질문에 정답'),
          N('Let me check. / Ask Tom.', 'Passing the question on', '확인하겠다·다른 사람에게 물어보라'),
          N('Why don’t we …? / Would you like …? → Sure / Good idea / I’d love to', 'Suggestions and offers', '제안·권유에 대한 응답'),
          N('Statements → reactions', '"The printer is broken." → "I’ll call the technician."', '평서문에는 반응으로 답하기'),
        ],
      },
    ],
  },
  {
    week: 3,
    title: g('Part 5 · Prepositions vs. conjunctions', '빈출 전치사·접속사·부사구 구분'),
    chapterTitle: 'Part 5 · Prepositions vs. Conjunctions',
    words: [
      W('because of', 'bɪˈkɔːz əv', 'because of (+ noun)', '~때문에 (전치사)', pos.prep), W('because', 'bɪˈkɔːz', 'because (+ clause)', '~때문에 (접속사)', pos.conj),
      W('despite', 'dɪˈspaɪt', 'despite (+ noun)', '~에도 불구하고 (전치사)', pos.prep), W('although', 'ɔːlˈðoʊ', 'although (+ clause)', '비록 ~이지만 (접속사)', pos.conj),
      W('during', 'ˈdʊrɪŋ', 'during (+ noun)', '~동안 (전치사)', pos.prep), W('while', 'waɪl', 'while (+ clause)', '~하는 동안 (접속사)', pos.conj),
    ],
    listen: [
      P('The flight was delayed because of the storm.', '', '폭풍 때문에 비행기가 지연되었다.'),
      P('The flight was delayed because it was snowing.', '', '눈이 와서 비행기가 지연되었다.'),
      P('Despite the rain, the event was a success.', '', '비에도 불구하고 행사는 성공적이었다.'),
      P('Please turn off your phone during the meeting.', '', '회의 중에는 휴대폰을 꺼 주세요.'),
    ],
    builds: [
      build('Despite the high cost, the project continued.', '높은 비용에도 불구하고 프로젝트는 계속되었다.', ['Despite', 'the high cost,', 'the project', 'continued.'], ['Although', 'because']),
      build('Although it was late, everyone stayed.', '늦었지만 모두 남았다.', ['Although', 'it was late,', 'everyone', 'stayed.'], ['Despite', 'During']),
    ],
    fillQ: g('Noun → preposition · clause → conjunction:', '명사 → 전치사 · 절 → 접속사:'),
    fill: fill([null, 'the heavy traffic, she arrived on time.', null, 'the meeting, nobody used a phone.'], ['Despite', 'During'], ['Although', 'While']),
    bubble: P('Preposition or conjunction?', '', '전치사일까, 접속사일까?'),
    dialogue: [
      A('"___ the storm, the flight was delayed." Which word?', '"___ the storm, the flight was delayed." 어떤 단어일까요?'),
      B('"Because of." "The storm" is a noun, so we need a preposition.', '"Because of"요. the storm은 명사라서 전치사가 필요해요.'),
      A('And "___ it was snowing"?', '그럼 "___ it was snowing"은요?'),
      B('"Because." That’s a full clause with a subject and verb.', '"Because"요. 주어와 동사가 있는 절이니까요.'),
    ],
    q: g('Which word goes before the noun "the storm"?', '명사 the storm 앞에 오는 말은?'),
    speaks: [speak(['Despite', 'the rain,', 'the event', 'was a success.'], '비에도 불구하고 행사는 성공적이었다.'), speak(['Please', 'turn off your phone', 'during the meeting.'], '회의 중에는 휴대폰을 꺼 주세요.')],
    notes: [
      {
        h: g('Look at what follows the blank', '빈칸 뒤를 보라'),
        items: [
          N('Noun / -ing → preposition', 'because of · despite / in spite of · during · due to', '명사·동명사 → 전치사'),
          N('Subject + verb → conjunction', 'because · although / even though · while · unless', '주어+동사 → 접속사'),
          N('Linking adverbs between sentences', 'however · therefore · moreover (; however, …)', '문장 연결: 접속부사'),
          N('by vs. until', 'by = deadline (finish by 5) · until = continue (open until 5)', 'by는 마감, until은 계속'),
        ],
      },
    ],
  },
  /* ---------- Week 4 ---------- */
  {
    week: 4,
    title: g('Part 3·4 · Read the questions first', 'Part 3·4 스키밍(질문 먼저 읽기) 훈련'),
    chapterTitle: 'Part 3 & 4 · Preview',
    words: [
      W('the speakers', 'ðə ˈspiːkərz', 'the people talking', '화자들'), W('most likely', 'moʊst ˈlaɪkli', 'probably', '아마도', pos.adv),
      W('preview', 'ˈpriːvjuː', 'read in advance', '미리 보다', pos.verb), W('keyword', 'ˈkiːwɜːrd', 'important word', '키워드'),
      W('suggest', 'səɡˈdʒest', 'propose', '제안하다', pos.verb), W('next', 'nekst', 'after this', '다음에', pos.adv),
    ],
    listen: [
      P('Where most likely are the speakers?', '', '화자들은 어디에 있을 것 같은가?'),
      P('What problem does the woman mention?', '', '여자는 어떤 문제를 언급하는가?'),
      P('What does the man suggest?', '', '남자는 무엇을 제안하는가?'),
      P('What will the woman probably do next?', '', '여자는 다음에 무엇을 할 것 같은가?'),
    ],
    builds: [
      build('Read the three questions before the audio starts.', '음성이 시작되기 전에 세 질문을 읽어라.', ['Read', 'the three questions', 'before', 'the audio starts.'], ['after', 'answers']),
      build('What does the man suggest?', '남자는 무엇을 제안하는가?', ['What', 'does the man', 'suggest?'], ['do', 'woman']),
    ],
    fillQ: g('Where is the answer usually heard?', '정답 단서는 보통 어디서 들리나요?'),
    fill: fill(['Location & problem → the', null, 'of the talk · What will … do next? → the', null], ['beginning', 'end'], ['middle', 'title']),
    bubble: P('Questions 32–34 refer to the following conversation.', '', '32~34번은 다음 대화에 관한 것입니다.'),
    dialogue: [
      A("Hi, I'm calling about my order. It hasn't arrived yet.", '주문 건으로 전화드려요. 아직 도착하지 않았어요.'),
      B("I'm sorry. Can I have your order number?", '죄송합니다. 주문 번호 알려 주시겠어요?'),
      A("It's 4-5-7-2.", '4572예요.'),
      B("I see. It was shipped yesterday. I'll email you the tracking number.", '네. 어제 발송됐네요. 송장 번호를 이메일로 보내 드릴게요.'),
    ],
    q: g('What is the woman’s problem?', '여자의 문제는 무엇인가?'),
    speaks: [speak(['Where', 'most likely', 'are the speakers?'], '화자들은 어디에 있을 것 같은가?'), speak(['What will', 'the man', 'probably do next?'], '남자는 다음에 무엇을 할 것 같은가?')],
    notes: [
      {
        h: g('Preview routine', '질문 먼저 읽기 루틴'),
        items: [
          N('During the directions', 'Read all 3 questions (and choices if you have time)', '디렉션 동안 세 문제 먼저 읽기'),
          N('Underline the keyword', 'man / woman · problem · suggest · next', '키워드 표시: 남/여 · 문제 · 제안 · 다음 행동'),
          N('Order of clues = order of questions', 'Q1 early, Q2 middle, Q3 at the end', '단서 순서 = 문제 순서'),
          N('Answer as you listen', 'Mark it immediately, then read the next set', '들으면서 바로 마킹 후 다음 세트 읽기'),
        ],
      },
    ],
  },
  {
    week: 4,
    title: g('Month 1 · Mistakes & key vocabulary', '1개월차 누적 오답 및 빈출 어휘 정리'),
    chapterTitle: 'Month 1 Review',
    words: [
      W('postpone', 'poʊstˈpoʊn', 'put off until later', '연기하다', pos.verb), W('reimburse', 'ˌriːɪmˈbɜːrs', 'pay back', '변제하다, 환급하다', pos.verb),
      W('invoice', 'ˈɪnvɔɪs', 'bill for goods', '청구서, 송장'), W('itinerary', 'aɪˈtɪnəreri', 'travel plan', '여행 일정표'),
      W('reception', 'rɪˈsepʃn', 'front desk; party', '접수처; 연회'), W('venue', 'ˈvenjuː', 'place of an event', '행사장'),
    ],
    listen: [
      P('The meeting has been postponed until Thursday.', '', '회의가 목요일로 연기되었다.'),
      P('Employees will be reimbursed for travel expenses.', '', '직원들은 출장비를 환급받을 것이다.'),
      P('Please send the invoice by Friday.', '', '금요일까지 청구서를 보내 주세요.'),
      P('The venue for the reception has changed.', '', '연회 장소가 바뀌었다.'),
    ],
    builds: [
      build('The meeting has been postponed until Thursday.', '회의가 목요일로 연기되었다.', ['The meeting', 'has been', 'postponed', 'until Thursday.'], ['by', 'postponing']),
      build('Please check your itinerary carefully.', '일정표를 꼼꼼히 확인해 주세요.', ['Please', 'check', 'your itinerary', 'carefully.'], ['careful', 'invoice']),
    ],
    fillQ: g('Use the key words:', '빈출 어휘를 넣으세요:'),
    fill: fill(['Due to the storm, the event was', null, '. Keep your receipts to be', null, '.'], ['postponed', 'reimbursed'], ['reimbursed', 'invoiced']),
    bubble: P('Review your mistake notes!', '', '오답 노트를 복습하세요!'),
    dialogue: [
      A('Did you hear? The launch event has been postponed.', '들었어요? 출시 행사가 연기됐대요.'),
      B('Really? Until when?', '정말요? 언제로요?'),
      A('Next Thursday. The venue had a problem.', '다음 주 목요일이요. 행사장에 문제가 생겼대요.'),
      B("OK. I'll update the itinerary.", '알겠어요. 일정표를 수정할게요.'),
    ],
    q: g('What happened to the launch event?', '출시 행사는 어떻게 되었나요?'),
    speaks: [speak(['The event', 'has been', 'postponed.'], '행사가 연기되었다.'), speak(['Please send', 'the invoice', 'by Friday.'], '금요일까지 청구서를 보내 주세요.')],
    notes: [
      {
        h: g('Month 1 review', '1개월차 정리'),
        items: [
          N('Part 1', 'wearing vs. putting on · is being + p.p. only for actions in progress', 'wearing/putting on · is being p.p.'),
          N('Part 2', 'First word! · No Yes/No for WH-questions · similar sounds are traps', '첫 단어 · 의문사엔 Yes/No 불가 · 유사 발음 함정'),
          N('Part 5', 'word form → agreement → voice → tense · preposition vs. conjunction', '품사 → 수일치 → 태 → 시제 · 전치사/접속사'),
          N('Half mock test', 'LC 50 + RC 50 this week', '이번 주 하프 모의고사 LC 50 + RC 50'),
        ],
      },
      {
        h: g('Office words to know', '빈출 오피스 어휘'),
        items: [
          N('postpone = put off · cancel · reschedule', 'Changing plans', '일정 변경'),
          N('invoice · receipt · estimate · reimburse', 'Money', '비용'),
          N('itinerary · venue · reception · attendee', 'Events and trips', '행사·출장'),
        ],
      },
    ],
  },
  /* ---------- Week 5 ---------- */
  {
    week: 5,
    title: g('Part 3 · Paraphrasing in meeting & schedule talks', '회의·일정 변경 대화 패러프레이징'),
    chapterTitle: 'Part 3 · Conversations',
    words: [
      W('push back', 'pʊʃ bæk', 'postpone (= delay)', '미루다 (= postpone)', pos.verb), W('reschedule', 'ˌriːˈskedʒuːl', 'change the time', '일정을 다시 잡다', pos.verb),
      W('client', 'ˈklaɪənt', 'customer', '고객'), W('conflict', 'ˈkɑːnflɪkt', 'two events at the same time', '일정 충돌'),
      W('swing by', 'swɪŋ baɪ', 'visit briefly (= stop by)', '잠깐 들르다', pos.verb), W('go over', 'ɡoʊ ˈoʊvər', 'review (= look at)', '검토하다', pos.verb),
    ],
    listen: [
      P("Can we push back the meeting? I have a conflict.", '', '회의를 미룰 수 있을까요? 일정이 겹쳐서요.'),
      P("Let's reschedule for Thursday afternoon.", '', '목요일 오후로 다시 잡죠.'),
      P("I'll swing by your office to go over the contract.", '', '계약서 검토하러 사무실에 잠깐 들를게요.'),
      P('The client wants to see the design first.', '', '고객이 디자인을 먼저 보고 싶어 해요.'),
    ],
    buildQ: g('Build the paraphrase you’d see in the answer:', '선택지에 나올 패러프레이즈를 만드세요:'),
    builds: [
      build('"push back the meeting" =', '"회의를 미루다" =', ['postpone', 'a meeting'], ['cancel', 'attend']),
      build('"swing by your office to go over the contract" =', '"계약서 검토하러 들르다" =', ['visit', 'to review', 'a document'], ['sign', 'mail']),
    ],
    fillQ: g('Match the paraphrase:', '패러프레이즈를 연결하세요:'),
    fill: fill(['push back =', null, '· go over =', null], ['postpone', 'review'], ['cancel', 'go out']),
    bubble: P('Can we push back the meeting?', '', '회의를 미룰 수 있을까요?'),
    dialogue: [
      A("Hi Mark, can we push back our 2 o'clock meeting? I have a conflict.", '마크, 2시 회의 좀 미룰 수 있을까요? 일정이 겹쳐서요.'),
      B('Sure. How about Thursday afternoon?', '물론이죠. 목요일 오후 어때요?'),
      A("That works. I'll swing by your office then to go over the contract.", '좋아요. 그때 계약서 검토하러 사무실에 들를게요.'),
    ],
    q: g('What does the woman want to do with the meeting?', '여자는 회의를 어떻게 하고 싶어 하나요?'),
    speaks: [speak(['Can we', 'push back', 'the meeting?'], '회의를 미룰 수 있을까요?'), speak(["Let's reschedule", 'for Thursday afternoon.'], '목요일 오후로 다시 잡죠.')],
    notes: [
      {
        h: g('The answer is a paraphrase', '정답은 패러프레이즈다'),
        items: [
          N('push back / put off → postpone, delay', 'Later', '연기'),
          N('swing by / drop by → visit', 'Short visit', '방문'),
          N('go over / look through → review, check', 'Check', '검토'),
          N('I have a conflict → a scheduling problem', 'Problem', '일정 충돌'),
          N('Exact words from the audio in a choice = trap', 'The same word is often wrong', '들린 단어 그대로인 보기는 함정'),
        ],
      },
    ],
  },
  {
    week: 5,
    title: g('Part 6 · Sentence insertion & linking adverbs', 'Part 6 문장 삽입 및 접속부사'),
    chapterTitle: 'Part 6 · Text Completion',
    words: [
      W('however', 'haʊˈevər', 'but (contrast)', '그러나', pos.adv), W('therefore', 'ˈðerfɔːr', 'so (result)', '그러므로', pos.adv),
      W('in addition', 'ɪn əˈdɪʃn', 'also', '게다가', pos.adv), W('for example', 'fər ɪɡˈzæmpl', 'for instance', '예를 들어', pos.adv),
      W('otherwise', 'ˈʌðərwaɪz', 'if not', '그렇지 않으면', pos.adv), W('as a result', 'əz ə rɪˈzʌlt', 'because of this', '그 결과', pos.adv),
    ],
    listen: [
      P('Sales rose in May. However, profits fell.', '', '5월에 매출은 올랐다. 그러나 이익은 줄었다.'),
      P('The road is closed. Therefore, please use Exit 4.', '', '도로가 폐쇄되었다. 그러므로 4번 출구를 이용하라.'),
      P('In addition, members get free parking.', '', '게다가 회원은 무료 주차를 받는다.'),
      P('Please register by Friday. Otherwise, your seat may be given away.', '', '금요일까지 등록하라. 그렇지 않으면 자리가 넘어갈 수 있다.'),
    ],
    builds: [
      build('Sales rose. However, profits fell.', '매출은 올랐다. 그러나 이익은 줄었다.', ['Sales rose.', 'However,', 'profits fell.'], ['Therefore,', 'In addition,']),
      build('Register today. Otherwise, you may lose your seat.', '오늘 등록하라. 그렇지 않으면 자리를 잃을 수 있다.', ['Register today.', 'Otherwise,', 'you may', 'lose your seat.'], ['However,', 'For example,']),
    ],
    fillQ: g('Choose the linking adverb:', '접속부사를 고르세요:'),
    fill: fill(['The heater broke.', null, 'the office was closed. Members get discounts.', null, 'they get free parking.'], ['As a result,', 'In addition,'], ['However,', 'Otherwise,']),
    bubble: P('Which word connects the sentences?', '', '어떤 말이 문장을 이어 줄까?'),
    dialogue: [
      A('"Our store is moving. ___, we will be closed on Monday." Which one?', '"매장을 이전합니다. ___, 월요일에는 휴무입니다." 어떤 말일까요?'),
      B('"Therefore." The move causes the closing.', '"Therefore"요. 이전 때문에 쉬는 거니까요.'),
      A('And for sentence insertion?', '문장 삽입 문제는요?'),
      B('I check the sentences before and after the blank for "this," "they," and linking words.', '빈칸 앞뒤 문장에서 this, they, 연결어를 확인해요.'),
    ],
    q: g('Which word shows the result in this notice?', '이 공지에서 결과를 나타내는 단어는?'),
    speaks: [speak(['Sales rose.', 'However,', 'profits fell.'], '매출은 올랐다. 그러나 이익은 줄었다.'), speak(['In addition,', 'members get', 'free parking.'], '게다가 회원은 무료 주차를 받는다.')],
    notes: [
      {
        h: g('Linking adverbs by meaning', '의미별 접속부사'),
        items: [
          N('Contrast · however, nevertheless, on the other hand', 'but', '대조'),
          N('Result · therefore, as a result, consequently', 'so', '결과'),
          N('Adding · in addition, moreover, also, furthermore', 'and', '추가'),
          N('Example · for example, for instance · Condition · otherwise', 'e.g. · if not', '예시 · 조건'),
        ],
      },
      {
        h: g('Sentence insertion', '문장 삽입'),
        items: [
          N('Read the whole text, not just the blank', 'Context decides the answer', '빈칸만 보지 말고 전체 문맥'),
          N('Pronouns & "this / these / such"', 'They must point to something just before', '대명사·지시어가 앞 내용을 가리키는지'),
        ],
      },
    ],
  },
  /* ---------- Week 6 ---------- */
  {
    week: 6,
    title: g('Part 4 · Keywords in messages, ads & announcements', '음성메시지·광고·방송 핵심 키워드'),
    chapterTitle: 'Part 4 · Talks',
    words: [
      W('calling to', 'ˈkɔːlɪŋ tuː', 'phoning in order to', '~하려고 전화하다', pos.phrase), W('attention, passengers', 'əˈtenʃn ˈpæsɪndʒərz', 'announcement opener', '승객 여러분 주목해 주세요', pos.phrase),
      W('limited time', 'ˈlɪmɪtɪd taɪm', 'only for a short period', '기간 한정', pos.phrase), W('call me back', 'kɔːl miː bæk', 'return my call', '다시 전화 주세요', pos.phrase),
      W('delayed', 'dɪˈleɪd', 'late', '지연된', pos.adj), W('discount', 'ˈdɪskaʊnt', 'lower price', '할인'),
    ],
    listen: [
      P("Hi, this is Dana from Blue Dental. I'm calling to confirm your appointment.", '', '블루 치과의 다나입니다. 예약 확인차 전화드렸어요.'),
      P('Attention, passengers. Flight 202 has been delayed.', '', '승객 여러분, 202편이 지연되었습니다.'),
      P('For a limited time, get 30% off all shoes.', '', '기간 한정, 모든 신발 30% 할인.'),
      P('Please call me back at 555-0198.', '', '555-0198로 다시 전화 주세요.'),
    ],
    builds: [
      build("I'm calling to confirm your appointment.", '예약 확인차 전화드렸어요.', ["I'm calling", 'to confirm', 'your appointment.'], ['cancel', 'calling for']),
      build('For a limited time, get 30% off.', '기간 한정 30% 할인.', ['For', 'a limited time,', 'get', '30% off.'], ['discount', 'during']),
    ],
    fillQ: g('Keywords for the purpose:', '목적을 알려 주는 키워드:'),
    fill: fill(["I'm calling", null, 'let you know that your order is ready. Please call me', null, 'today.'], ['to', 'back'], ['for', 'again']),
    bubble: P('Attention, passengers.', '', '승객 여러분, 주목해 주세요.'),
    dialogue: [
      A("Hi, this is Dana from Blue Dental. I'm calling to confirm your appointment on Tuesday at 10.", '블루 치과 다나입니다. 화요일 10시 예약 확인차 전화드렸어요.'),
      A('If you need to reschedule, please call me back at 555-0198. Thank you!', '일정 변경이 필요하시면 555-0198로 다시 전화 주세요. 감사합니다!'),
    ],
    q: g('Why is Dana calling?', '다나가 전화한 이유는?'),
    speaks: [speak(['Attention,', 'passengers.', 'Flight 202', 'has been delayed.'], '승객 여러분, 202편이 지연되었습니다.'), speak(['Please', 'call me back', 'at 555-0198.'], '555-0198로 다시 전화 주세요.')],
    notes: [
      {
        h: g('Talk types & where the answers are', '담화 유형과 정답 위치'),
        items: [
          N("Voicemail: Hi, this is … I'm calling to / about …", 'Speaker & purpose in the first 2 sentences', '음성메시지: 첫 두 문장에 화자와 목적'),
          N('Announcement: Attention … / May I have your attention', 'Place + problem + what to do', '안내 방송: 장소 + 문제 + 할 일'),
          N('Advertisement: For a limited time … / Visit our website', 'Product + special offer + how to get it', '광고: 상품 + 혜택 + 방법'),
          N('Please … / Make sure to … / Don’t forget to …', 'Request = "What are listeners asked to do?"', '요청 표현 = 청자가 할 일'),
        ],
      },
    ],
  },
  {
    week: 6,
    title: g('Part 7 · Finding details in emails & notices', '이메일·공지문 세부정보 빠르게 찾기'),
    chapterTitle: 'Part 7 · Single Passages',
    words: [
      W('maintenance', 'ˈmeɪntənəns', 'repair work', '유지 보수'), W('purpose', 'ˈpɜːrpəs', 'reason for writing', '목적'),
      W('enclosed', 'ɪnˈkloʊzd', 'attached, included', '동봉된', pos.adj), W('effective', 'ɪˈfektɪv', 'starting from (a date)', '(날짜부터) 시행되는', pos.adj),
      W('residents', 'ˈrezɪdənts', 'people living in a building', '거주자'), W('in advance', 'ɪn ədˈvæns', 'beforehand', '미리', pos.phrase),
    ],
    listen: [
      P('The purpose of this notice is to inform residents of water maintenance.', '', '이 공지의 목적은 거주자에게 수도 보수 작업을 알리는 것이다.'),
      P('Water will be shut off on May 3 from 9 a.m. to noon.', '', '5월 3일 오전 9시부터 정오까지 단수된다.'),
      P('Effective June 1, parking fees will increase.', '', '6월 1일부터 주차 요금이 인상된다.'),
      P('Please find the schedule enclosed.', '', '동봉한 일정표를 확인해 주세요.'),
    ],
    buildQ: g('Build the question type:', '문제 유형을 만드세요:'),
    builds: [
      build('What is the purpose of the notice?', '공지의 목적은?', ['What is', 'the purpose', 'of the notice?'], ['when', 'residents']),
      build('When will the water be shut off?', '언제 단수되는가?', ['When', 'will the water', 'be shut off?'], ['Why', 'turn on']),
    ],
    fillQ: g('Scan for the detail:', '세부 정보를 찾으세요:'),
    fill: fill(['Water will be shut off on May 3 from 9 a.m. to', null, '. Residents should store water in', null, '.'], ['noon', 'advance'], ['night', 'enclosed']),
    bubble: P('NOTICE TO ALL RESIDENTS', '', '전체 거주자 공지'),
    dialogue: [
      A('Where do I find the purpose of a notice?', '공지의 목적은 어디서 찾나요?'),
      B('Usually in the first two sentences: "We are writing to …" or "This is to inform …"', '보통 첫 두 문장이요. "We are writing to …"나 "This is to inform …"이요.'),
      A('And dates and times?', '날짜와 시간은요?'),
      B('I scan for numbers and keywords from the question, like "May 3."', '질문의 숫자와 키워드, 예를 들어 "May 3"을 훑어 찾아요.'),
    ],
    q: g('Where is the purpose usually found?', '목적은 보통 어디에 있나요?'),
    speaks: [speak(['The purpose', 'of this notice', 'is to inform', 'residents.'], '이 공지의 목적은 거주자에게 알리는 것이다.'), speak(['Effective June 1,', 'parking fees', 'will increase.'], '6월 1일부터 주차 요금이 인상된다.')],
    notes: [
      {
        h: g('Single-passage strategy', '단일 지문 전략'),
        items: [
          N('Read the question first, then the passage', 'Know what you are looking for', '질문 먼저, 지문은 나중'),
          N('Purpose → first lines (I am writing to / This is to inform)', 'Main idea questions', '목적·주제 → 첫 줄'),
          N('Details → scan for numbers, names, dates', 'Then read 1–2 sentences around them', '세부 → 숫자·이름·날짜 스캔 후 주변 1~2문장'),
          N('Requests → Please … / You are asked to …', '"What is the reader asked to do?"', '요청 → Please …'),
        ],
      },
    ],
  },
  /* ---------- Week 7 ---------- */
  {
    week: 7,
    title: g('Part 3·4 · Matching charts & maps', 'LC 도표·약도 매칭 문제 풀이'),
    chapterTitle: 'Part 3 & 4 · Graphics',
    words: [
      W('Room 204', 'ruːm tuː oʊ fɔːr', 'Room 204', '204호'), W('look at the graphic', 'lʊk æt ðə ˈɡræfɪk', 'question with a chart or map', '시각 자료를 보시오', pos.phrase),
      W('floor plan', 'flɔːr plæn', 'map of a building', '평면도'), W('price list', 'praɪs lɪst', 'list of prices', '가격표'),
      W('next to', 'nekst tuː', 'beside', '~ 옆에', pos.prep), W('cheapest', 'ˈtʃiːpɪst', 'lowest price', '가장 싼', pos.adj),
    ],
    listen: [
      P("Let's meet in the room next to the elevator.", '', '엘리베이터 옆 방에서 만나요.'),
      P('Look at the graphic. Which room will the meeting be in?', '', '시각 자료를 보시오. 회의는 어느 방에서 열리는가?'),
      P("The standard plan is too expensive. Let's go with the cheapest one.", '', '스탠다드 플랜은 너무 비싸요. 가장 싼 걸로 하죠.'),
      P("The train to Boston is delayed, so I'll take the next one.", '', '보스턴행 열차가 지연돼서 다음 걸 탈게요.'),
    ],
    builds: [
      build('Look at the graphic. Which room will they use?', '시각 자료를 보시오. 그들은 어느 방을 쓰는가?', ['Look at', 'the graphic.', 'Which room', 'will they use?'], ['map', 'When']),
      build("Let's meet in the room next to the elevator.", '엘리베이터 옆 방에서 만나요.', ["Let's meet", 'in the room', 'next to', 'the elevator.'], ['across', 'stairs']),
    ],
    fillQ: g('Graphic tip:', '시각 자료 팁:'),
    fill: fill(['The answer choices show room', null, ', but you hear the', null, '. Connect them on the map.'], ['numbers', 'location'], ['prices', 'name']),
    bubble: P('Look at the graphic.', '', '시각 자료를 보시오.'),
    dialogue: [
      A('Where should we hold the training?', '교육은 어디서 할까요?'),
      B("Room 201 is too small. Let's use the room next to the elevator.", '201호는 너무 작아요. 엘리베이터 옆 방을 쓰죠.'),
      A("That's Room 204 on the floor plan. I'll book it.", '평면도에서 204호네요. 예약할게요.'),
    ],
    q: g('Which room will they use?', '그들은 어느 방을 쓰나요?'),
    speaks: [speak(['Look at', 'the graphic.'], '시각 자료를 보시오.'), speak(["Let's go with", 'the cheapest one.'], '가장 싼 걸로 하죠.')],
    notes: [
      {
        h: g('Graphic questions', '시각 자료 문제'),
        items: [
          N('The choices list one column; you hear the other', 'Choices = room numbers → audio says "next to the elevator"', '보기에 있는 정보는 안 들리고, 다른 열 정보가 들린다'),
          N('Before listening', 'Check what is in the graphic but NOT in the choices', '듣기 전에 보기에 없는 정보를 미리 확인'),
          N('Common graphics', 'floor plan · price list · schedule · weather forecast · bar chart', '평면도 · 가격표 · 일정표 · 일기예보 · 막대그래프'),
          N('Change words', '"is delayed / is full / too expensive" → the plan changes', '변경 신호: 지연 · 만석 · 너무 비싸다'),
        ],
      },
    ],
  },
  {
    week: 7,
    title: g('Part 7 · NOT/TRUE & intent questions', 'NOT/TRUE 및 의도 파악 문제'),
    chapterTitle: 'Part 7 · Inference',
    words: [
      W('NOT mentioned', 'nɑːt ˈmenʃənd', 'not stated in the text', '언급되지 않은'), W('indicated', 'ˈɪndɪkeɪtɪd', 'shown, stated', '명시된', pos.adj),
      W('imply', 'ɪmˈplaɪ', 'suggest without saying directly', '암시하다', pos.verb), W('What does … mean by', 'wʌt dʌz miːn baɪ', 'intent question', '~라는 말의 의도는', pos.phrase),
      W('eliminate', 'ɪˈlɪmɪneɪt', 'cross out', '소거하다', pos.verb), W('I’m on it.', 'aɪm ɑːn ɪt', 'I’ll take care of it now.', '제가 바로 처리할게요.', pos.phrase),
    ],
    listen: [
      P('What is NOT mentioned as a benefit?', '', '혜택으로 언급되지 않은 것은?'),
      P('What is indicated about the company?', '', '회사에 대해 명시된 것은?'),
      P('At 10:15, what does Mr. Ito mean when he writes, "I’m on it"?', '', '10시 15분에 이토 씨가 "I’m on it"이라고 쓴 의도는?'),
      P('What is implied about the product?', '', '제품에 대해 암시된 것은?'),
    ],
    builds: [
      build('What is NOT mentioned in the article?', '기사에서 언급되지 않은 것은?', ['What is', 'NOT', 'mentioned', 'in the article?'], ['indicated', 'about']),
      build('What does she mean when she writes, "Tell me about it"?', '"Tell me about it"이라고 쓴 의도는?', ['What does she mean', 'when she writes,', '"Tell me about it"?'], ['say', 'why']),
    ],
    fillQ: g('Strategy:', '전략:'),
    fill: fill(['For NOT questions,', null, 'the three choices that ARE in the text. For intent questions, read the lines', null, 'and after.'], ['eliminate', 'before'], ['choose', 'only']),
    bubble: P('What does he mean when he writes, "I’m on it"?', '', '"I’m on it"이라고 쓴 의도는?'),
    dialogue: [
      A('10:12 · Kate: The client needs the slides by noon.', '10:12 · 케이트: 고객이 정오까지 슬라이드가 필요하대요.'),
      B("10:15 · Ito: I'm on it.", "10:15 · 이토: I'm on it. (제가 바로 처리할게요)"),
      A('10:16 · Kate: Great, thanks!', '10:16 · 케이트: 좋아요, 고마워요!'),
    ],
    q: g('What does Ito mean by "I’m on it"?', '이토 씨의 "I’m on it"의 의미는?'),
    speaks: [speak(['What is', 'NOT', 'mentioned?'], '언급되지 않은 것은?'), speak(["I'm on it."], '제가 바로 처리할게요.')],
    notes: [
      {
        h: g('NOT / TRUE', 'NOT / TRUE 문제'),
        items: [
          N('NOT: find the 3 that ARE true and cross them out', 'The one left is the answer', 'NOT: 맞는 3개를 지우고 남은 것'),
          N('TRUE / indicated: check every choice against the text', 'Watch for changed numbers or words', 'TRUE: 보기마다 지문과 대조, 숫자·단어 바꿔치기 주의'),
        ],
      },
      {
        h: g('Intent questions (text messages & chats)', '의도 파악 (문자·채팅)'),
        items: [
          N("I'm on it. = I'll handle it now", 'Common chat expressions', '빈출 채팅 표현'),
          N('Tell me about it. = I agree (it’s annoying)', 'Not a request for more information!', '정보 요청이 아니라 "그러게 말이야"'),
          N("That'd be great. = Yes, please · Will do. = I'll do it", 'Accepting', '수락'),
          N('Read the lines just before and just after', 'The meaning comes from context', '바로 앞뒤 문맥으로 의미 결정'),
        ],
      },
    ],
  },
  /* ---------- Week 8 ---------- */
  {
    week: 8,
    title: g('Part 7 · Linking double & triple passages', '이중/삼중 지문 교차 정보 연결'),
    chapterTitle: 'Part 7 · Multiple Passages',
    words: [
      W('the order form', 'ði ˈɔːrdər fɔːrm', 'the order form (passage 2)', '주문서 (두 번째 지문)'), W('cross-reference', 'ˌkrɔːs ˈrefrəns', 'connect two texts', '교차 확인하다', pos.verb),
      W('according to', 'əˈkɔːrdɪŋ tuː', 'as stated in', '~에 따르면', pos.prep), W('attachment', 'əˈtætʃmənt', 'attached file', '첨부 파일'),
      W('review', 'rɪˈvjuː', 'customer opinion', '후기'), W('membership', 'ˈmembərʃɪp', 'being a member', '회원권'),
    ],
    listen: [
      P('According to the email, what will Ms. Ruiz receive?', '', '이메일에 따르면 루이즈 씨는 무엇을 받는가?'),
      P('Members receive 20% off orders over $100.', '', '회원은 100달러 이상 주문 시 20% 할인을 받는다.'),
      P('Order total: $120. Membership: Gold.', '', '주문 합계: 120달러. 회원 등급: 골드.'),
      P('What discount will Ms. Ruiz most likely get?', '', '루이즈 씨는 어떤 할인을 받을 것 같은가?'),
    ],
    builds: [
      build('According to the email, what will she receive?', '이메일에 따르면 그녀는 무엇을 받는가?', ['According to', 'the email,', 'what will', 'she receive?'], ['form', 'when']),
      build('Members receive 20% off orders over $100.', '회원은 100달러 이상 주문 시 20% 할인.', ['Members', 'receive', '20% off', 'orders over $100.'], ['under', 'pay']),
    ],
    fillQ: g('Connect the passages:', '지문을 연결하세요:'),
    fill: fill(['Passage 1: members get 20% off orders over $100. Passage 2: her order is $120 and she is a', null, '. → She gets', null, 'off.'], ['member', '20%'], ['guest', '$100']),
    bubble: P('Questions 186–190 refer to the following email, form and review.', '', '186~190번은 다음 이메일, 양식, 후기에 관한 것입니다.'),
    dialogue: [
      A('How do you solve linked questions?', '연계 문제는 어떻게 풀어요?'),
      B('One passage gives a rule, like "members get 20% off over $100."', '한 지문이 규칙을 줘요. "회원은 100달러 이상 20% 할인"처럼요.'),
      A('And the other?', '다른 지문은요?'),
      B('The order form gives the facts: $120, Gold member. Put them together: 20% off.', '주문서가 사실을 줘요. 120달러, 골드 회원. 합치면 20% 할인이죠.'),
    ],
    q: g('Which passage gives the customer’s facts?', '고객의 정보를 주는 지문은?'),
    speaks: [speak(['According to', 'the email,'], '이메일에 따르면,'), speak(['Members', 'receive', '20% off.'], '회원은 20% 할인을 받는다.')],
    notes: [
      {
        h: g('Multiple-passage method', '이중·삼중 지문 공략'),
        items: [
          N('Check the question for the passage name', '"According to the email…" → read only that passage', '질문에 지문 이름이 있으면 그 지문만'),
          N('Linked questions (usually 1–2 per set)', 'Rule in one text + facts in another', '연계 문제: 한 지문의 규칙 + 다른 지문의 사실'),
          N('Common pairs', 'ad + order form · schedule + email · notice + review', '빈출 조합: 광고+주문서 · 일정표+이메일 · 공지+후기'),
          N('Time', 'About 4–5 minutes per set', '세트당 4~5분'),
        ],
      },
    ],
  },
  {
    week: 8,
    title: g('Month 2 · Fix your weakest parts', '2개월차 취약 파트 집중 보완'),
    chapterTitle: 'Month 2 Review',
    words: [
      W('accuracy', 'ˈækjərəsi', 'correct answer rate', '정답률'), W('weak point', 'wiːk pɔɪnt', 'area that needs work', '취약점'),
      W('error log', 'ˈerər lɔːɡ', 'mistake notebook', '오답 노트'), W('pattern', 'ˈpætərn', 'repeated type', '유형, 패턴'),
      W('timing', 'ˈtaɪmɪŋ', 'how you use time', '시간 배분'), W('full mock test', 'fʊl mɑːk test', '200-question practice test', '실전 모의고사'),
    ],
    listen: [
      P('My accuracy in Part 3 is only 60 percent.', '', '파트 3 정답률이 60%밖에 안 돼요.'),
      P('Write down why you chose the wrong answer.', '', '왜 오답을 골랐는지 적어 두세요.'),
      P('Most of my mistakes follow the same pattern.', '', '내 실수는 대부분 같은 패턴이에요.'),
      P('Take a full mock test this weekend.', '', '이번 주말에 실전 모의고사를 보세요.'),
    ],
    builds: [
      build('Write down why you chose the wrong answer.', '왜 오답을 골랐는지 적어라.', ['Write down', 'why', 'you chose', 'the wrong answer.'], ['when', 'right']),
      build('My weak point is Part 7 timing.', '내 취약점은 파트 7 시간 배분이다.', ['My weak point', 'is', 'Part 7', 'timing.'], ['accuracy', 'are']),
    ],
    fillQ: g('Plan your review:', '복습 계획을 세우세요:'),
    fill: fill(['Keep an error', null, 'and look for the same', null, 'in your mistakes.'], ['log', 'pattern'], ['book', 'timing']),
    bubble: P('Which part is your weak point?', '', '어느 파트가 취약해요?'),
    dialogue: [
      A('Which part is your weak point?', '어느 파트가 취약해요?'),
      B('Part 3. My accuracy is about 60 percent.', '파트 3이요. 정답률이 60% 정도예요.'),
      A('Look at your error log. Do you miss the same type?', '오답 노트를 봐요. 같은 유형을 틀려요?'),
      B("Yes, mostly 'What will the man do next?' questions.", '네, 주로 "남자가 다음에 할 일" 문제요.'),
    ],
    q: g('Which part is B’s weak point?', 'B의 취약 파트는?'),
    speaks: [speak(['My accuracy', 'in Part 3', 'is only 60 percent.'], '파트 3 정답률이 60%밖에 안 돼요.'), speak(['Take', 'a full mock test', 'this weekend.'], '이번 주말에 실전 모의고사를 보세요.')],
    notes: [
      {
        h: g('Error log format', '오답 노트 양식'),
        items: [
          N('Question · my answer · right answer · WHY', 'Always write the reason you got it wrong', '틀린 이유를 반드시 적기'),
          N('Tag the type', 'vocab · grammar · paraphrase · timing · didn’t hear', '유형 태그: 어휘 · 문법 · 패러프레이즈 · 시간 · 못 들음'),
          N('Re-solve after 3 days', 'Can you get it right without looking?', '3일 뒤 다시 풀기'),
        ],
      },
      {
        h: g('Month 2 check', '2개월차 점검'),
        items: [
          N('Part 3·4', 'Preview questions · listen for paraphrases · graphics', '질문 미리 읽기 · 패러프레이즈 · 시각 자료'),
          N('Part 6·7', 'Linking adverbs · sentence insertion · NOT/TRUE · intent · linked passages', '접속부사 · 문장 삽입 · NOT/TRUE · 의도 · 연계'),
          N('This week', 'Full mock test 1 (200 questions)', '실전 모의고사 1회 (200문항)'),
        ],
      },
    ],
  },
  /* ---------- Week 9 ---------- */
  {
    week: 9,
    title: g('LC · 100-question shadowing', 'LC 100문항 집중 쉐도잉'),
    chapterTitle: 'LC Shadowing',
    words: [
      W('shadowing', 'ˈʃædoʊɪŋ', 'repeating right after the audio', '쉐도잉'), W('linking', 'ˈlɪŋkɪŋ', 'sounds joining together', '연음'),
      W('script', 'skrɪpt', 'written text of audio', '대본'), W('dictation', 'dɪkˈteɪʃn', 'writing down what you hear', '받아쓰기'),
      W('reduced sounds', 'rɪˈduːst saʊndz', 'weak, short sounds', '약하게 줄어드는 소리'), W('speed', 'spiːd', 'how fast', '속도'),
    ],
    listen: [
      P('Could you send it to me?', '', '그거 저한테 보내 줄 수 있어요?'),
      P('I’ll pick it up at four.', '', '4시에 가지러 갈게요.'),
      P('Did you get a chance to look at it?', '', '그거 볼 시간 있었어요?'),
      P("What do you want to do about it?", '', '그거 어떻게 하고 싶어요?'),
    ],
    builds: [
      build('Could you send it to me?', '그거 저한테 보내 줄 수 있어요?', ['Could you', 'send it', 'to me?'], ['Did you', 'sent']),
      build("I'll pick it up at four.", '4시에 가지러 갈게요.', ["I'll", 'pick it up', 'at four.'], ['picked', 'on']),
    ],
    fillQ: g('How does it really sound?', '실제로는 어떻게 들리나요?'),
    fill: fill(['Could you →', null, '· Did you →', null], ['could-ja', 'did-ja'], ['cool-you', 'die-you']),
    bubble: P('Listen, pause, repeat!', '', '듣고, 멈추고, 따라 하세요!'),
    dialogue: [
      A('How should I shadow Part 2?', '파트 2 쉐도잉은 어떻게 해요?'),
      B('Listen once with the script, then repeat right after the speaker.', '대본 보며 한 번 듣고, 화자 바로 뒤에서 따라 말해요.'),
      A("What if I can't keep up?", '못 따라가면요?'),
      B('Slow it to 0.8 speed first, then go back to normal.', '먼저 0.8배속으로 하고 나중에 원래 속도로 돌아가요.'),
    ],
    q: g('What should you do first when shadowing?', '쉐도잉할 때 가장 먼저 할 일은?'),
    speaks: [speak(['Did you', 'get a chance', 'to look at it?'], '그거 볼 시간 있었어요?'), speak(['What do you', 'want to do', 'about it?'], '그거 어떻게 하고 싶어요?')],
    notes: [
      {
        h: g('Shadowing routine', '쉐도잉 루틴'),
        items: [
          N('1 · Solve the questions', 'Mark the ones you got wrong or guessed', '문제 풀고 틀린·찍은 문제 표시'),
          N('2 · Listen with the script', 'Underline sounds you didn’t catch', '대본 보며 못 들은 소리 표시'),
          N('3 · Shadow 3 times', 'With script → without script → at full speed', '대본 보고 → 대본 없이 → 원속도'),
          N('Sound changes', 'want to → wanna · going to → gonna · did you → did-ja · pick it up → pi-ki-dup', '소리 변화: 축약·연음'),
        ],
      },
      {
        h: g('This week', '이번 주'),
        items: [N('Mock test 2', 'Then shadow every LC question you missed', '모의고사 2회 후 틀린 LC 전부 쉐도잉')],
      },
    ],
  },
  {
    week: 9,
    title: g('RC · 75-minute timing rehearsal', 'RC 75분 시간 배분 리허설'),
    chapterTitle: 'RC Timing',
    words: [
      W('55 minutes', 'ˈfɪfti faɪv ˈmɪnɪts', 'time for Part 7', '55분 (파트 7)'), W('move on', 'muːv ɑːn', 'go to the next question', '넘어가다', pos.verb),
      W('guess', 'ɡes', 'choose without being sure', '찍다', pos.verb), W('budget', 'ˈbʌdʒɪt', 'plan how to use (time)', '배분하다', pos.verb),
      W('skip', 'skɪp', 'leave for later', '건너뛰다', pos.verb), W('blank', 'blæŋk', 'unanswered', '빈칸, 미답안', pos.adj),
    ],
    listen: [
      P('Finish Part 5 in 10 minutes.', '', '파트 5는 10분 안에 끝내라.'),
      P('Spend about 8 minutes on Part 6.', '', '파트 6에는 8분 정도 써라.'),
      P('Save 55 minutes for Part 7.', '', '파트 7을 위해 55분을 남겨라.'),
      P("If you're stuck, guess and move on.", '', '막히면 찍고 넘어가라.'),
    ],
    builds: [
      build('Save 55 minutes for Part 7.', '파트 7을 위해 55분을 남겨라.', ['Save', '55 minutes', 'for', 'Part 7.'], ['Spend', '10 minutes']),
      build("If you're stuck, guess and move on.", '막히면 찍고 넘어가라.', ["If you're stuck,", 'guess', 'and', 'move on.'], ['skip', 'stay']),
    ],
    fillQ: g('Time budget:', '시간 배분:'),
    fill: fill(['Part 5:', null, 'min · Part 6: 8 min · Part 7:', null, 'min'], ['10', '55'], ['20', '45']),
    bubble: P('Never leave a blank!', '', '절대 빈칸으로 두지 마세요!'),
    dialogue: [
      A("I never finish Part 7.", '파트 7을 끝까지 못 풀어요.'),
      B('How long do you spend on Part 5?', '파트 5에 얼마나 써요?'),
      A('About 20 minutes.', '20분 정도요.'),
      B("That's too long. Aim for 10, and save 55 minutes for Part 7.", '너무 길어요. 10분을 목표로 하고 파트 7에 55분을 남겨요.'),
    ],
    q: g('How much time should you save for Part 7?', '파트 7에 남겨야 할 시간은?'),
    speaks: [speak(['Finish Part 5', 'in 10 minutes.'], '파트 5는 10분 안에 끝내라.'), speak(['Never', 'leave', 'a blank!'], '절대 빈칸으로 두지 마라!')],
    notes: [
      {
        h: g('RC 75-minute plan', 'RC 75분 계획'),
        items: [
          N('Part 5 (30 Q) · 10 min', 'About 20 seconds each', '문항당 약 20초'),
          N('Part 6 (16 Q) · 8 min', 'About 2 minutes per passage', '지문당 약 2분'),
          N('Part 7 (54 Q) · 55 min', 'Single passages first, then multiple', '단일 지문 먼저, 다중 지문 나중'),
          N('Last 2 minutes', 'Fill every blank — there is no penalty for guessing', '마지막 2분: 빈칸 모두 마킹 (오답 감점 없음)'),
        ],
      },
    ],
  },
  /* ---------- Week 10 ---------- */
  {
    week: 10,
    title: g('LC · Hard Part 2·3 trap options', '고난도 Part 2·3 함정 보기 분석'),
    chapterTitle: 'LC Traps',
    words: [
      W('similar sound', 'ˈsɪmələr saʊnd', 'word that sounds alike', '유사 발음'), W('repeated word', 'rɪˈpiːtɪd wɜːrd', 'same word as in the question', '반복 단어'),
      W('related word', 'rɪˈleɪtɪd wɜːrd', 'word from the same topic', '연상 단어'), W('trap', 'træp', 'wrong but attractive choice', '함정'),
      W('wrong tense', 'rɔːŋ tens', 'answer in the wrong time', '시제 불일치'), W('wrong subject', 'rɔːŋ ˈsʌbdʒɪkt', 'answer about a different person', '주어 불일치'),
    ],
    listen: [
      P('Where is the copier? — Yes, I’d like some coffee.', '', '복사기 어디 있어요? — 네, 커피 주세요. (유사 발음 함정)'),
      P('Did you book the flight? — The book is on the shelf.', '', '비행기 예약했어요? — 책은 선반에 있어요. (반복 단어 함정)'),
      P('When is the deadline? — I’ll ask the manager.', '', '마감이 언제예요? — 매니저에게 물어볼게요. (정답)'),
      P('Who will lead the meeting? — It was very long.', '', '회의는 누가 진행해요? — 정말 길었어요. (시제 함정)'),
    ],
    builds: [
      build('Did you book the flight? → (correct)', '비행기 예약했어요? → (정답)', ["I'll", 'do it', 'this afternoon.'], ['The book', 'is on the shelf.']),
      build('Where is the copier? → (correct)', '복사기 어디 있어요? → (정답)', ["It's", 'being', 'repaired.'], ['Yes,', 'some coffee.']),
    ],
    fillQ: g('Name the trap:', '함정 유형을 맞히세요:'),
    fill: fill(['copier / coffee →', null, 'sound · book (reserve) / book (novel) →', null, 'word'], ['similar', 'repeated'], ['related', 'wrong']),
    bubble: P('Spot the trap!', '', '함정을 찾아라!'),
    dialogue: [
      A('"Did you book the flight?" Option B is "The book is on the shelf." Why is it wrong?', '"Did you book the flight?" B는 "The book is on the shelf." 왜 틀렸죠?'),
      B('It repeats "book," but with a different meaning.', '"book"을 반복하지만 다른 뜻이에요.'),
      A('Right. And "I’ll do it this afternoon"?', '맞아요. "I’ll do it this afternoon"은요?'),
      B("That's correct — it answers without saying yes or no.", '정답이에요. Yes/No 없이 답하잖아요.'),
    ],
    q: g('Why is "The book is on the shelf" wrong?', '"The book is on the shelf"가 틀린 이유는?'),
    speaks: [speak(['When is', 'the deadline?', "I'll ask", 'the manager.'], '마감이 언제예요? 매니저에게 물어볼게요.'), speak(["It's", 'being repaired.'], '수리 중이에요.')],
    notes: [
      {
        h: g('Part 2 trap types', '파트 2 함정 유형'),
        items: [
          N('Similar sound · copier / coffee · contact / contract', 'Sounds alike, means something else', '유사 발음'),
          N('Repeated word · book / book', 'Same word, different meaning', '반복 단어'),
          N('Related word · flight → airport, ticket', 'Same topic, but doesn’t answer', '연상 단어'),
          N('Wrong tense / subject', 'Future question → past answer · "you" → "she"', '시제·주어 불일치'),
        ],
      },
      {
        h: g('Part 3 traps', '파트 3 함정'),
        items: [
          N('The plan changes', '"Actually…", "Oh, wait…", "Unfortunately…" — the second plan is the answer', '계획 변경 신호 뒤가 정답'),
          N('Man vs. woman', 'Check whose action the question asks about', '남자/여자 누구의 행동인지 확인'),
        ],
      },
    ],
  },
  {
    week: 10,
    title: g('RC · Part 5·6 in 18 minutes', 'Part 5·6 18분 컷 훈련'),
    chapterTitle: 'RC Speed',
    words: [
      W('collocation', 'ˌkɑːləˈkeɪʃn', 'words that go together', '연어, 단어 짝'), W('skim the choices', 'skɪm ðə ˈtʃɔɪsɪz', 'look at the choices first', '보기를 먼저 훑다', pos.phrase),
      W('comply with', 'kəmˈplaɪ wɪð', 'follow (rules)', '~을 준수하다', pos.verb), W('be eligible for', 'bi ˈelɪdʒəbl fɔːr', 'qualify for', '~할 자격이 있다', pos.phrase),
      W('responsible for', 'rɪˈspɑːnsəbl fɔːr', 'in charge of', '~을 책임지는', pos.phrase), W('in accordance with', 'ɪn əˈkɔːrdns wɪð', 'following', '~에 따라', pos.phrase),
    ],
    listen: [
      P('All staff must comply with the safety rules.', '', '전 직원은 안전 수칙을 준수해야 한다.'),
      P('Full-time employees are eligible for the bonus.', '', '정규직 직원은 보너스를 받을 자격이 있다.'),
      P('Mr. Diaz is responsible for the new budget.', '', '디아즈 씨가 새 예산을 책임진다.'),
      P('Payment is made in accordance with the contract.', '', '지급은 계약에 따라 이루어진다.'),
    ],
    builds: [
      build('All staff must comply with the safety rules.', '전 직원은 안전 수칙을 준수해야 한다.', ['All staff', 'must', 'comply with', 'the safety rules.'], ['comply to', 'responsible']),
      build('Employees are eligible for the bonus.', '직원들은 보너스를 받을 자격이 있다.', ['Employees', 'are', 'eligible for', 'the bonus.'], ['eligible to', 'responsible']),
    ],
    fillQ: g('Complete the collocations:', '단어 짝을 완성하세요:'),
    fill: fill(['comply', null, 'the rules · be eligible', null, 'the program'], ['with', 'for'], ['to', 'of']),
    bubble: P('18 minutes for 46 questions!', '', '46문항을 18분에!'),
    dialogue: [
      A('How do you finish Part 5 so fast?', '파트 5를 어떻게 그렇게 빨리 풀어요?'),
      B('I look at the choices first. If they are word forms, I only read around the blank.', '보기를 먼저 봐요. 품사 문제면 빈칸 주변만 읽어요.'),
      A('And vocabulary questions?', '어휘 문제는요?'),
      B("I check collocations, like 'comply with' and 'eligible for.'", "'comply with', 'eligible for' 같은 단어 짝을 확인해요."),
    ],
    q: g('What does B look at first?', 'B가 가장 먼저 보는 것은?'),
    speaks: [speak(['comply with', 'the rules'], '규칙을 준수하다'), speak(['be eligible for', 'the bonus'], '보너스를 받을 자격이 있다')],
    notes: [
      {
        h: g('Speed method', '속도 공략법'),
        items: [
          N('Look at the choices first', 'Word form → read only around the blank (5 seconds)', '보기 먼저: 품사 문제면 빈칸 주변만 (5초)'),
          N('Grammar → find the clue word', 'since / by / despite / each', '문법: 단서 단어 찾기'),
          N('Vocabulary → collocations', 'Learn the partner word with each verb or adjective', '어휘: 짝꿍 단어로 외우기'),
          N('Target', 'Part 5 = 10 min · Part 6 = 8 min', '목표: 파트 5 10분 · 파트 6 8분'),
        ],
      },
      {
        h: g('Top collocations', '빈출 단어 짝'),
        items: [
          N('comply with · adhere to · be eligible for · be responsible for', 'Verb / adjective + preposition', '동사·형용사 + 전치사'),
          N('in accordance with · on behalf of · prior to · in charge of', 'Fixed phrases', '고정 표현'),
        ],
      },
    ],
  },
  /* ---------- Week 11 ---------- */
  {
    week: 11,
    title: g('LC · US / UK / Australian accents', '미국/영국/호주 발음 비교 정리'),
    chapterTitle: 'LC Accents',
    words: [
      W('schedule', 'ˈskedʒuːl / ˈʃedjuːl', 'schedule (US sked-, UK shed-)', '일정 (미 스케줄 / 영 셰줄)'), W('can’t', 'kænt / kɑːnt', 'can’t (US kænt, UK kɑːnt)', 'can’t (미 캔트 / 영 칸트)', pos.verb),
      W('water', 'ˈwɑːtər / ˈwɔːtə', 'water (US flap t, UK clear t)', '워러 (미) / 워터 (영)'), W('either', 'ˈiːðər / ˈaɪðə', 'either', '이더 / 아이더', pos.adv),
      W('lift', 'lɪft', 'elevator (UK)', '엘리베이터 (영)'), W('flat', 'flæt', 'apartment (UK)', '아파트 (영)'),
    ],
    listen: [
      P("I can't make the meeting.", '', '회의에 못 가요.'),
      P("What's on the schedule for today?", '', '오늘 일정이 뭐예요?'),
      P('Could I have some water, please?', '', '물 좀 주시겠어요?'),
      P('Take the lift to the third floor.', '', '엘리베이터를 타고 3층으로 가세요.'),
    ],
    builds: [
      build('Take the lift to the third floor.', '엘리베이터를 타고 3층으로 가세요.', ['Take', 'the lift', 'to', 'the third floor.'], ['flat', 'on']),
      build("I can't make the meeting.", '회의에 못 가요.', ['I', "can't", 'make', 'the meeting.'], ['can', 'do']),
    ],
    fillQ: g('US vs. UK words:', '미국 vs 영국 단어:'),
    fill: fill(['elevator (US) =', null, '(UK) · apartment (US) =', null, '(UK)'], ['lift', 'flat'], ['elevate', 'house']),
    bubble: P('Which accent is this?', '', '어느 나라 발음일까?'),
    dialogue: [
      A("Is it 'can' or 'can't'? I always miss it.", "can이에요 can't예요? 맨날 헷갈려요."),
      B("In American English, 'can' is short and weak, and 'can't' is stressed.", "미국식에서 can은 짧고 약하고, can't는 강세가 있어요."),
      A('And in British English?', '영국식은요?'),
      B("'Can't' sounds like 'kahnt.' It's easier to hear.", "can't가 '칸트'처럼 들려서 오히려 구분이 쉬워요."),
    ],
    q: g("How does British English say 'can't'?", "영국식 can't 발음은?"),
    speaks: [speak(["I", "can't", 'make it.'], '못 가요.'), speak(["What's on", 'the schedule?'], '일정이 뭐예요?')],
    notes: [
      {
        h: g('Sound differences', '발음 차이'),
        items: [
          N('r after vowels', 'US: car, water (r sounds) · UK/AU: "cah", "wawtuh"', '모음 뒤 r: 미국은 발음, 영·호는 생략'),
          N('t between vowels', 'US: water → "wader" · UK: clear t', '모음 사이 t: 미국은 ㄹ처럼'),
          N('can’t · ask · half', 'US æ · UK/AU ɑː ("kahnt, ahsk")', '미국 애 · 영국 아'),
          N('Australian a', 'today → "to-die" · mate → "mite"', '호주: ei → 아이처럼'),
        ],
      },
      {
        h: g('Word differences', '단어 차이'),
        items: [
          N('elevator / lift · apartment / flat · line / queue', 'US / UK', '미 / 영'),
          N('check / bill · vacation / holiday · first floor / ground floor', 'US / UK', '미 / 영'),
        ],
      },
    ],
  },
  {
    week: 11,
    title: g('RC · 100 Part 7 paraphrases', 'Part 7 동의어(Paraphrasing) 100선'),
    chapterTitle: 'RC Paraphrasing',
    words: [
      W('purchase', 'ˈpɜːrtʃəs', 'buy', '구매하다', pos.verb), W('complimentary', 'ˌkɑːmplɪˈmentri', 'free', '무료의', pos.adj),
      W('relocate', 'ˌriːˈloʊkeɪt', 'move', '이전하다', pos.verb), W('expand', 'ɪkˈspænd', 'grow, make bigger', '확장하다', pos.verb),
      W('inquire', 'ɪnˈkwaɪər', 'ask', '문의하다', pos.verb), W('commence', 'kəˈmens', 'begin, start', '시작하다', pos.verb),
    ],
    listen: [
      P('Breakfast is complimentary for all guests.', '', '조식은 모든 투숙객에게 무료다.'),
      P('The office will relocate to Main Street.', '', '사무실은 메인 스트리트로 이전한다.'),
      P('Construction will commence in April.', '', '공사는 4월에 시작된다.'),
      P('Please contact us to inquire about prices.', '', '가격 문의는 연락 주세요.'),
    ],
    buildQ: g('Build the paraphrase:', '바꿔 말한 표현을 만드세요:'),
    builds: [
      build('"Breakfast is complimentary." =', '"조식은 무료다" =', ['Breakfast', 'is', 'free.'], ['paid', 'complete']),
      build('"The office will relocate." =', '"사무실이 이전한다" =', ['The office', 'will', 'move.'], ['expand', 'close']),
    ],
    fillQ: g('Match the paraphrases:', '동의어를 연결하세요:'),
    fill: fill(['purchase =', null, '· commence =', null], ['buy', 'begin'], ['sell', 'finish']),
    bubble: P('Text: complimentary → Answer: free', '', '지문: complimentary → 정답: free'),
    dialogue: [
      A('The text says "complimentary parking." What will the answer choice say?', '지문에 "complimentary parking"이라고 돼 있어요. 정답 보기는 뭐라고 할까요?'),
      B('"Free parking." The answer almost never uses the same word.', '"Free parking"이요. 정답은 거의 같은 단어를 안 써요.'),
      A('And "The store will expand"?', '"The store will expand"는요?'),
      B('Probably "The store will become larger."', '아마 "The store will become larger"일 거예요.'),
    ],
    q: g('What does "complimentary" mean?', 'complimentary의 뜻은?'),
    speaks: [speak(['Breakfast', 'is complimentary.'], '조식은 무료다.'), speak(['Construction', 'will commence', 'in April.'], '공사는 4월에 시작된다.')],
    notes: [
      {
        h: g('Top paraphrase pairs', '빈출 패러프레이즈'),
        items: [
          N('purchase = buy · inquire = ask · commence = begin · terminate = end', 'Verbs', '동사'),
          N('relocate = move · expand = grow · renovate = repair, update · hire = recruit', 'Business changes', '비즈니스 변화'),
          N('complimentary = free · mandatory = required · prior to = before', 'Adjectives & phrases', '형용사·표현'),
          N('in person = face to face · at no cost = free · go over = review', 'Phrases', '구'),
          N('Make your own list of 100', 'Add every pair you meet in mock tests', '모의고사에서 만난 짝을 모아 100개 만들기'),
        ],
      },
    ],
  },
  /* ---------- Week 12 ---------- */
  {
    week: 12,
    title: g('Final review of your mistake notes', '오답 노트 최종 회독'),
    chapterTitle: 'Final Review',
    words: [
      W('repeat mistakes', 'rɪˈpiːt mɪˈsteɪks', 'mistakes you make again and again', '반복되는 실수'), W('final review', 'ˈfaɪnl rɪˈvjuː', 'last check before the test', '최종 복습'),
      W('confidence', 'ˈkɑːnfɪdəns', 'feeling sure', '자신감'), W('summary sheet', 'ˈsʌməri ʃiːt', 'one-page summary', '요약 노트'),
      W('test day', 'test deɪ', 'the day of the exam', '시험 당일'), W('pencil', 'ˈpensl', 'pencil (for the answer sheet)', '연필'),
    ],
    listen: [
      P('Review only the questions you got wrong twice.', '', '두 번 틀린 문제만 복습하라.'),
      P('Make a one-page summary sheet.', '', '한 장짜리 요약 노트를 만들어라.'),
      P('Bring your ID and two pencils.', '', '신분증과 연필 두 자루를 가져가라.'),
      P('Get a good night’s sleep before the test.', '', '시험 전날 푹 자라.'),
    ],
    builds: [
      build('Review only the questions you got wrong twice.', '두 번 틀린 문제만 복습하라.', ['Review', 'only the questions', 'you got wrong', 'twice.'], ['right', 'once']),
      build('Bring your ID and two pencils.', '신분증과 연필 두 자루를 가져가라.', ['Bring', 'your ID', 'and', 'two pencils.'], ['pen', 'phone']),
    ],
    fillQ: g('Test-day checklist:', '시험 당일 체크리스트:'),
    fill: fill(['Bring your', null, 'and pencils. Look at your', null, 'sheet before the test.'], ['ID', 'summary'], ['phone', 'answer']),
    bubble: P('You are ready!', '', '준비 완료!'),
    dialogue: [
      A('The test is on Sunday. What should I study now?', '시험이 일요일이에요. 지금 뭘 공부해야 해요?'),
      B("Don't start new books. Go over your repeat mistakes.", '새 책은 시작하지 마요. 반복해서 틀린 문제를 봐요.'),
      A('And on the day?', '당일에는요?'),
      B('Bring your ID, read your summary sheet, and stay calm.', '신분증 챙기고, 요약 노트 보고, 침착하게요.'),
    ],
    q: g('What should A review now?', 'A는 지금 무엇을 복습해야 하나요?'),
    speaks: [speak(['Bring', 'your ID', 'and two pencils.'], '신분증과 연필 두 자루를 가져가라.'), speak(['Make', 'a one-page', 'summary sheet.'], '한 장짜리 요약 노트를 만들어라.')],
    notes: [
      {
        h: g('Last-week plan', '마지막 주 계획'),
        items: [
          N('No new material', 'Review your error log only', '새 자료 금지, 오답 노트만'),
          N('Questions you missed twice', 'Those are your real weak points', '두 번 틀린 문제 = 진짜 약점'),
          N('One-page summary', 'Traps, collocations, paraphrases', '함정 · 단어 짝 · 패러프레이즈 한 장 요약'),
        ],
      },
      {
        h: g('Test-day routine', '시험 당일 루틴'),
        items: [
          N('ID · pencils · eraser · watch (no smartwatch)', 'Check the night before', '전날 밤 준비물 확인'),
          N('Warm up with 10 minutes of LC audio', 'Wake up your ears on the way', '이동 중 LC 10분 듣기'),
        ],
      },
    ],
  },
  {
    week: 12,
    title: g('Final mock exam', '최종 실전 모의고사'),
    chapterTitle: 'Final Mock Exam',
    words: [
      W('two hours', 'tuː ˈaʊərz', 'the whole test time', '2시간'), W('answer sheet', 'ˈænsər ʃiːt', 'OMR card', '답안지'),
      W('Listening', 'ˈlɪsənɪŋ', 'LC: 100 questions, 45 min', '듣기: 100문항 45분'), W('Reading', 'ˈriːdɪŋ', 'RC: 100 questions, 75 min', '읽기: 100문항 75분'),
      W('target score', 'ˈtɑːrɡɪt skɔːr', 'score you aim for', '목표 점수'), W('pace', 'peɪs', 'speed', '속도, 페이스'),
    ],
    listen: [
      P('The test takes two hours.', '', '시험은 2시간이다.'),
      P('Mark your answers on the answer sheet as you go.', '', '풀면서 바로 답안지에 마킹하라.'),
      P('Keep your pace in Part 7.', '', '파트 7에서 페이스를 지켜라.'),
      P('My target score is 850.', '', '내 목표 점수는 850점이다.'),
    ],
    builds: [
      build('Mark your answers as you go.', '풀면서 바로 마킹하라.', ['Mark', 'your answers', 'as you go.'], ['later', 'at the end']),
      build('My target score is 850.', '내 목표 점수는 850점이다.', ['My', 'target score', 'is', '850.'], ['are', 'goal']),
    ],
    fillQ: g('Know the format:', '시험 구성을 알아 두세요:'),
    fill: fill(['LC: 100 questions in', null, 'minutes · RC: 100 questions in', null, 'minutes'], ['45', '75'], ['60', '90']),
    bubble: P('Start the timer!', '', '타이머 시작!'),
    dialogue: [
      A('How long is the whole test?', '시험 전체 시간이 얼마나 돼요?'),
      B('Two hours. Forty-five minutes of listening and seventy-five of reading.', '2시간이요. 듣기 45분, 읽기 75분.'),
      A('Any last tip?', '마지막 팁 있어요?'),
      B('Mark your answers as you go, and never leave a blank.', '풀면서 바로 마킹하고 절대 빈칸 두지 마요.'),
    ],
    q: g('How long is the whole TOEIC test?', '토익 시험 전체 시간은?'),
    speaks: [speak(['The test', 'takes', 'two hours.'], '시험은 2시간이다.'), speak(['Keep', 'your pace', 'in Part 7.'], '파트 7에서 페이스를 지켜라.')],
    notes: [
      {
        h: g('Full mock: do it like the real test', '실전처럼 풀기'),
        items: [
          N('Same time of day as the real test', 'Start in the morning, in one sitting', '실제 시험 시간대에 한 번에'),
          N('LC 45 min → RC 75 min, no breaks', 'Use a real answer sheet', '휴식 없이, 실제 답안지 사용'),
          N('Afterwards', 'Score it, log every mistake, shadow the LC you missed', '채점 → 오답 기록 → 틀린 LC 쉐도잉'),
        ],
      },
      {
        h: g('Score guide', '점수 가이드'),
        items: [N('Each part', 'Check where you lose the most points and review that first', '파트별로 가장 많이 잃는 곳부터 복습')],
      },
    ],
  },
];
