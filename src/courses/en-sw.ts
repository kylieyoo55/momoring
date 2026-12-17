// TOEIC Speaking & Writing — weeks 2–12 (week 1 is in en.ts). Titles follow toeic_sw_3months.json.
import { A, B, type Lesson, N, P, W, build, fill, g, pos, speak } from './en-kit';

export const SW_MORE: Lesson[] = [
  /* ---------- Week 2 ---------- */
  {
    week: 2,
    title: g('Speaking Q3–4 · 30-second frame: place, people, action, background', '장소-인물-동작-배경 30초 묘사 틀'),
    chapterTitle: 'Speaking Q3–4 · Describe a Picture',
    words: [
      W('This picture was taken', 'ðɪs ˈpɪktʃər wəz ˈteɪkən', 'opening line', '이 사진은 ~에서 찍혔다', pos.phrase), W('in the foreground', 'ɪn ðə ˈfɔːrɡraʊnd', 'at the front', '앞쪽에', pos.phrase),
      W('in the background', 'ɪn ðə ˈbækɡraʊnd', 'at the back', '뒤쪽에', pos.phrase), W('on the left side', 'ɑːn ðə left saɪd', 'at the left', '왼쪽에', pos.phrase),
      W('is wearing', 'ɪz ˈwerɪŋ', 'has clothes on', '~을 입고 있다', pos.verb), W('It seems like', 'ɪt siːmz laɪk', 'It looks like', '~인 것 같다', pos.phrase),
    ],
    listen: [
      P('This picture was taken in a busy café.', '', '이 사진은 붐비는 카페에서 찍혔다.'),
      P('In the foreground, a woman is typing on a laptop.', '', '앞쪽에 한 여자가 노트북으로 타이핑하고 있다.'),
      P('In the background, two men are talking at the counter.', '', '뒤쪽에 두 남자가 카운터에서 이야기하고 있다.'),
      P('It seems like a relaxing afternoon.', '', '여유로운 오후인 것 같다.'),
    ],
    buildQ: g('Build the description line:', '묘사 문장을 만드세요:'),
    builds: [
      build('This picture was taken in a busy café.', '이 사진은 붐비는 카페에서 찍혔다.', ['This picture', 'was taken', 'in a busy café.'], ['is taking', 'at']),
      build('In the foreground, a woman is typing on a laptop.', '앞쪽에 한 여자가 노트북으로 타이핑하고 있다.', ['In the foreground,', 'a woman', 'is typing', 'on a laptop.'], ['background,', 'types']),
    ],
    fillQ: g('Complete the 4-step frame:', '4단계 틀을 완성하세요:'),
    fill: fill(['1. Place → 2. Main', null, '→ 3. Other people → 4. Background &', null], ['person', 'feeling'], ['price', 'date']),
    bubble: P('Describe the picture in as much detail as you can.', '', '사진을 최대한 자세히 묘사하세요.'),
    dialogue: [
      A('You have 45 seconds to prepare and 30 seconds to speak.', '준비 45초, 답변 30초입니다.'),
      B('This picture was taken in a busy café.', '이 사진은 붐비는 카페에서 찍혔어요.'),
      B('In the foreground, a woman is typing on a laptop. In the background, two men are talking.', '앞쪽에 한 여자가 노트북으로 타이핑하고, 뒤쪽에 두 남자가 이야기하고 있어요.'),
      B('Overall, it seems like a relaxing afternoon.', '전체적으로 여유로운 오후 같아요.'),
    ],
    q: g('What is the first step of the frame?', '묘사 틀의 첫 단계는?'),
    speaks: [speak(['This picture', 'was taken', 'in a busy café.'], '이 사진은 붐비는 카페에서 찍혔다.'), speak(['In the background,', 'two men', 'are talking.'], '뒤쪽에 두 남자가 이야기하고 있다.')],
    notes: [
      {
        h: g('30-second frame', '30초 묘사 틀'),
        items: [
          N('1 · Place', 'This picture was taken in/at …', '장소'),
          N('2 · Main person (~10 s)', 'The first thing I see is … · She is wearing … and -ing …', '중심 인물: 옷차림 + 동작'),
          N('3 · Other people / things', 'Next to her, … · On the left side, …', '주변 인물·사물'),
          N('4 · Background + feeling', 'In the background, … · It seems like …', '배경 + 분위기'),
          N('Use the present progressive', 'is -ing / are -ing for every action', '동작은 현재진행형'),
        ],
      },
    ],
  },
  {
    week: 2,
    title: g('Writing Q1–5 · Conjunctions & prepositional phrases', '접속사·전치사구로 문장 완성하기'),
    chapterTitle: 'Writing Q1–5 · Picture Sentences',
    words: [
      W('because', 'bɪˈkɔːz', 'conjunction: reason', '~때문에', pos.conj), W('while', 'waɪl', 'conjunction: at the same time', '~하는 동안', pos.conj),
      W('so that', 'soʊ ðæt', 'conjunction: purpose', '~하도록', pos.conj), W('next to', 'nekst tuː', 'beside', '~옆에', pos.prep),
      W('in front of', 'ɪn frʌnt əv', 'before (place)', '~앞에', pos.prep), W('after', 'ˈæftər', 'later than', '~후에', pos.conj),
    ],
    listen: [
      P('A man is reading a book while he waits for the bus.', '', '남자가 버스를 기다리는 동안 책을 읽고 있다.'),
      P('The woman is standing next to the copy machine.', '', '여자가 복사기 옆에 서 있다.'),
      P('People are waiting in front of the store because it is closed.', '', '가게가 닫혀 있어서 사람들이 가게 앞에서 기다리고 있다.'),
      P('She is wearing a coat so that she stays warm.', '', '그녀는 따뜻하게 지내려고 코트를 입고 있다.'),
    ],
    buildQ: g('Use both words in one sentence:', '두 단어를 모두 써서 한 문장을 만드세요:'),
    builds: [
      build('read / while', 'read / while', ['A man', 'is reading', 'while', 'he waits.'], ['because', 'reads']),
      build('stand / next to', 'stand / next to', ['The woman', 'is standing', 'next to', 'the copier.'], ['in front', 'stands']),
    ],
    fillQ: g('Choose the linking word:', '연결어를 고르세요:'),
    fill: fill(['People are waiting', null, 'it is raining. A man is sitting', null, 'the window.'], ['because', 'next to'], ['so that', 'while']),
    bubble: P('Write ONE sentence using the two words.', '', '두 단어로 한 문장을 쓰세요.'),
    dialogue: [
      A('The words are "wait" and "because."', '단어는 "wait"과 "because"예요.'),
      B('People are waiting outside because the store is closed.', '가게가 닫혀서 사람들이 밖에서 기다리고 있다.'),
      A('Good. Did you check the verb form?', '좋아요. 동사 형태 확인했어요?'),
      B('Yes. "Are waiting" — plural subject, present progressive.', '네. 복수 주어에 현재진행형 "are waiting"이요.'),
    ],
    q: g('Which word did B use to give a reason?', 'B가 이유를 말할 때 쓴 단어는?'),
    speaks: [speak(['A man', 'is reading', 'while he waits.'], '남자가 기다리는 동안 책을 읽고 있다.'), speak(['People', 'are waiting', 'because it is closed.'], '닫혀 있어서 사람들이 기다리고 있다.')],
    notes: [
      {
        h: g('Q1–5 rules', 'Q1–5 규칙'),
        items: [
          N('One sentence, both words', 'You may change the word form (wait → waiting)', '한 문장에 두 단어, 형태 변화 가능'),
          N('Conjunction → two clauses', 'because / while / after / so that + subject + verb', '접속사 뒤엔 주어+동사'),
          N('Preposition → noun', 'next to / in front of / behind + noun', '전치사 뒤엔 명사'),
          N('Safe pattern', 'Subject + is/are -ing + place/reason', '안전한 틀: 주어 + 진행형 + 장소/이유'),
          N('Check', 'Capital letter · period · plural -s · a/the', '대문자 · 마침표 · 복수 · 관사 점검'),
        ],
      },
    ],
  },
  /* ---------- Week 3 ---------- */
  {
    week: 3,
    title: g('Speaking Q5–7 · 10 all-purpose ideas', '빈도/선호/경험 만능 아이디어 10선'),
    chapterTitle: 'Speaking Q5–7 · Respond to Questions',
    words: [
      W('save time', 'seɪv taɪm', 'use less time', '시간을 절약하다', pos.phrase), W('save money', 'seɪv ˈmʌni', 'spend less', '돈을 아끼다', pos.phrase),
      W('convenient', 'kənˈviːniənt', 'easy to use', '편리한', pos.adj), W('relieve stress', 'rɪˈliːv stres', 'feel less stressed', '스트레스를 풀다', pos.phrase),
      W('about once a week', 'əˈbaʊt wʌns ə wiːk', 'frequency answer', '일주일에 한 번 정도', pos.phrase), W('For example', 'fər ɪɡˈzæmpl', 'giving an example', '예를 들어', pos.phrase),
    ],
    listen: [
      P('I go to the gym about three times a week.', '', '저는 일주일에 세 번 정도 헬스장에 가요.'),
      P('I prefer shopping online because it saves time.', '', '시간이 절약돼서 온라인 쇼핑을 선호해요.'),
      P("It's convenient, and I can compare prices easily.", '', '편리하고 가격을 쉽게 비교할 수 있어요.'),
      P('For example, last week I bought shoes in five minutes.', '', '예를 들어 지난주에 5분 만에 신발을 샀어요.'),
    ],
    builds: [
      build('I prefer shopping online because it saves time.', '시간이 절약돼서 온라인 쇼핑을 선호해요.', ['I prefer', 'shopping online', 'because', 'it saves time.'], ['so', 'saving']),
      build('I go to the gym about three times a week.', '일주일에 세 번 정도 헬스장에 가요.', ['I go', 'to the gym', 'about three times', 'a week.'], ['once', 'a day']),
    ],
    fillQ: g('All-purpose reasons:', '만능 이유:'),
    fill: fill(['It saves', null, 'and money. It helps me', null, 'stress.'], ['time', 'relieve'], ['price', 'make']),
    bubble: P('How often do you shop online, and why?', '', '온라인 쇼핑을 얼마나 자주, 왜 하나요?'),
    dialogue: [
      A('How often do you shop online?', '온라인 쇼핑을 얼마나 자주 하세요?'),
      B('About once a week. I prefer it because it saves time.', '일주일에 한 번쯤이요. 시간이 절약돼서 좋아해요.'),
      A('What do you usually buy?', '주로 뭘 사세요?'),
      B("Mostly groceries and clothes. It's very convenient.", '주로 식료품과 옷이요. 아주 편리해요.'),
    ],
    q: g('Why does B prefer online shopping?', 'B가 온라인 쇼핑을 선호하는 이유는?'),
    speaks: [speak(['I prefer', 'shopping online', 'because', 'it saves time.'], '시간이 절약돼서 온라인 쇼핑을 선호해요.'), speak(['For example,', 'last week', 'I bought shoes', 'in five minutes.'], '예를 들어 지난주에 5분 만에 신발을 샀어요.')],
    notes: [
      {
        h: g('10 all-purpose ideas', '만능 아이디어 10선'),
        items: [
          N('1 save time · 2 save money · 3 convenient', 'Works for shopping, apps, transport', '시간 · 돈 · 편리함'),
          N('4 relieve stress · 5 stay healthy · 6 spend time with family', 'Hobbies, sports, weekends', '스트레스 · 건강 · 가족'),
          N('7 learn new things · 8 meet new people', 'Classes, travel, events', '배움 · 새로운 사람'),
          N('9 good for my career · 10 easy to find information', 'Work, internet, education', '경력 · 정보 접근성'),
        ],
      },
      {
        h: g('Answer shape', '답변 구조'),
        items: [
          N('Q5–6 (15 s): direct answer + 1 reason', 'I … about once a week because …', '짧게: 답 + 이유 1개'),
          N('Q7 (30 s): opinion + 2 reasons + example', 'First, … Second, … For example, …', '길게: 의견 + 이유 2개 + 예시'),
        ],
      },
    ],
  },
  {
    week: 3,
    title: g('Writing Q6–7 · Business email openings & closings', '비즈니스 이메일 인사와 맺음말 템플릿'),
    chapterTitle: 'Writing Q6–7 · Emails',
    words: [
      W('Dear Mr. Lee,', 'dɪr ˈmɪstər liː', 'formal greeting', '이 선생님께,', pos.phrase), W('I am writing to', 'aɪ əm ˈraɪtɪŋ tuː', 'stating the purpose', '~하려고 메일 드립니다', pos.phrase),
      W('Thank you for your email', 'θæŋk juː fər jʊr ˈiːmeɪl', 'reply opener', '메일 감사합니다', pos.phrase), W('Please let me know', 'pliːz let miː noʊ', 'asking for a reply', '알려 주세요', pos.phrase),
      W('I look forward to', 'aɪ lʊk ˈfɔːrwərd tuː', 'I am waiting for (+ -ing)', '~을 기대합니다', pos.phrase), W('Best regards,', 'best rɪˈɡɑːrdz', 'closing', '감사합니다 (맺음)', pos.phrase),
    ],
    listen: [
      P('Dear Mr. Lee, thank you for your email.', '', '이 선생님께, 메일 감사합니다.'),
      P('I am writing to ask about the training schedule.', '', '교육 일정에 대해 문의하려고 메일 드립니다.'),
      P('Please let me know if you have any questions.', '', '질문이 있으시면 알려 주세요.'),
      P('I look forward to hearing from you. Best regards, Mina', '', '답장 기다리겠습니다. 감사합니다, 미나'),
    ],
    builds: [
      build('I am writing to ask about the training schedule.', '교육 일정을 문의하려고 메일 드립니다.', ['I am writing', 'to ask about', 'the training schedule.'], ['for asking', 'write']),
      build('I look forward to hearing from you.', '답장 기다리겠습니다.', ['I look forward', 'to', 'hearing', 'from you.'], ['hear', 'for']),
    ],
    fillQ: g('Complete the email frame:', '이메일 틀을 완성하세요:'),
    fill: fill(['Dear Ms. Kim, I am writing', null, 'request a meeting. I look forward to', null, 'from you.'], ['to', 'hearing'], ['for', 'hear']),
    bubble: P('Respond to the email. Ask TWO questions and make ONE request.', '', '이메일에 답하세요. 질문 2개, 요청 1개.'),
    dialogue: [
      A('How do I start a reply email?', '답장 메일은 어떻게 시작해요?'),
      B('"Dear Mr. Lee, thank you for your email about the workshop."', '"이 선생님께, 워크숍 관련 메일 감사합니다."'),
      A('And how do I finish?', '끝은 어떻게 해요?'),
      B('"Please let me know. I look forward to hearing from you. Best regards."', '"알려 주세요. 답장 기다리겠습니다. 감사합니다."'),
    ],
    q: g('Which form follows "I look forward to"?', '"I look forward to" 뒤에 오는 형태는?'),
    speaks: [speak(['I am writing', 'to ask about', 'the schedule.'], '일정을 문의하려고 메일 드립니다.'), speak(['I look forward', 'to hearing', 'from you.'], '답장 기다리겠습니다.')],
    notes: [
      {
        h: g('Email template', '이메일 템플릿'),
        items: [
          N('Dear Mr./Ms. [Name],', 'Use the name in the original email', '원본 메일의 이름 사용'),
          N('Thank you for your email about … / I am writing to …', 'Opening + purpose', '인사 + 목적'),
          N('First, … Second, … Also, could you …?', 'Do exactly what the task asks (2 questions, 1 request…)', '지시사항 개수 정확히'),
          N('Please let me know … / I look forward to hearing from you.', 'Closing lines', '맺음 문장'),
          N('Best regards, [Your name]', 'Sign off', '서명'),
        ],
      },
    ],
  },
  /* ---------- Week 4 ---------- */
  {
    week: 4,
    title: g('Speaking Q1–7 in a row', '스피킹 Q1–7 연속 답변 훈련'),
    chapterTitle: 'Speaking Q1–7 · Rehearsal',
    words: [
      W('read aloud', 'riːd əˈlaʊd', 'Q1–2', '지문 읽기 (Q1–2)', pos.verb), W('describe a picture', 'dɪˈskraɪb ə ˈpɪktʃər', 'Q3–4', '사진 묘사 (Q3–4)', pos.phrase),
      W('respond to questions', 'rɪˈspɑːnd tə ˈkwestʃənz', 'Q5–7', '질문에 답하기 (Q5–7)', pos.phrase), W('preparation time', 'ˌprepəˈreɪʃn taɪm', 'time to get ready', '준비 시간'),
      W('beep', 'biːp', 'sound to start speaking', '삐 소리'), W('keep going', 'kiːp ˈɡoʊɪŋ', 'don’t stop', '멈추지 말고 계속', pos.phrase),
    ],
    listen: [
      P('Begin speaking after the beep.', '', '삐 소리 후에 말하기 시작하세요.'),
      P('You will have 45 seconds to prepare.', '', '45초의 준비 시간이 주어집니다.'),
      P('Imagine a marketing firm is doing research in your country.', '', '마케팅 회사가 당신의 나라에서 조사를 한다고 상상해 보세요.'),
      P("That's a good question. Let me think.", '', '좋은 질문이네요. 생각해 볼게요.'),
    ],
    builds: [
      build("That's a good question. Let me think.", '좋은 질문이네요. 생각해 볼게요.', ["That's", 'a good question.', 'Let me', 'think.'], ['bad', 'thinking']),
      build('Begin speaking after the beep.', '삐 소리 후에 말하세요.', ['Begin', 'speaking', 'after', 'the beep.'], ['before', 'speak']),
    ],
    fillQ: g('Know the timing:', '시간을 알아 두세요:'),
    fill: fill(['Q3–4: prepare', null, 'seconds, speak 30 seconds. Q7: speak', null, 'seconds.'], ['45', '30'], ['15', '60']),
    bubble: P('Begin speaking after the beep.', '', '삐 소리 후에 말하기 시작하세요.'),
    dialogue: [
      A('What if I forget a word in the middle?', '중간에 단어가 생각 안 나면요?'),
      B("Don't stop. Use an easier word and keep going.", '멈추지 마요. 쉬운 단어로 바꿔서 계속 말해요.'),
      A('And if I finish early?', '일찍 끝나면요?'),
      B('Add an example or how it makes you feel.', '예시나 느낌을 덧붙여요.'),
    ],
    q: g('What should you do if you forget a word?', '단어가 생각 안 나면 어떻게 해야 하나요?'),
    speaks: [speak(["That's", 'a good question.', 'Let me think.'], '좋은 질문이네요. 생각해 볼게요.'), speak(['Overall,', 'it seems like', 'a busy day.'], '전체적으로 바쁜 날 같아요.')],
    notes: [
      {
        h: g('Q1–7 at a glance', 'Q1–7 한눈에'),
        items: [
          N('Q1–2 Read aloud · prep 45 s · speak 45 s', 'Pauses at commas, list intonation', '쉼표에서 끊기, 나열 억양'),
          N('Q3–4 Describe a picture · prep 45 s · speak 30 s', 'Place → person → others → feeling', '장소 → 인물 → 주변 → 분위기'),
          N('Q5–7 Respond to questions · prep 3 s · speak 15 / 15 / 30 s', 'Answer + reason (+ example)', '답 + 이유 (+ 예시)'),
        ],
      },
      {
        h: g('Rehearsal tips', '리허설 팁'),
        items: [
          N('Record yourself every time', 'Listen back and count silences', '매번 녹음 후 침묵 횟수 세기'),
          N('Fillers to buy time', "Well, … / Let me think. / That's a good question.", '시간 버는 표현'),
        ],
      },
    ],
  },
  {
    week: 4,
    title: g('Writing Q1–7 against the clock', '라이팅 Q1–7 시간 내 작성 연습'),
    chapterTitle: 'Writing Q1–7 · Timed',
    words: [
      W('8 minutes', 'eɪt ˈmɪnɪts', 'time for Q1–5', '8분 (Q1–5)'), W('10 minutes each', 'ten ˈmɪnɪts iːtʃ', 'time for Q6 and Q7', '각 10분 (Q6–7)', pos.phrase),
      W('proofread', 'ˈpruːfriːd', 'check for mistakes', '교정하다', pos.verb), W('task', 'tæsk', 'what you must do', '과제, 지시사항'),
      W('complaint', 'kəmˈpleɪnt', 'saying something is wrong', '불만'), W('request', 'rɪˈkwest', 'asking for something', '요청'),
    ],
    listen: [
      P('You have 8 minutes to complete questions 1 to 5.', '', '1~5번을 8분 안에 끝내야 합니다.'),
      P('Spend 1 minute reading the email and 8 minutes writing.', '', '메일 읽기 1분, 작성 8분을 쓰세요.'),
      P('Save the last minute to proofread.', '', '마지막 1분은 교정에 쓰세요.'),
      P('Make sure you answer every part of the task.', '', '과제의 모든 항목에 답했는지 확인하세요.'),
    ],
    builds: [
      build('Save the last minute to proofread.', '마지막 1분은 교정에 써라.', ['Save', 'the last minute', 'to proofread.'], ['first', 'proofreading']),
      build('Answer every part of the task.', '과제의 모든 항목에 답하라.', ['Answer', 'every part', 'of the task.'], ['some', 'for']),
    ],
    fillQ: g('Time plan:', '시간 계획:'),
    fill: fill(['Q1–5:', null, 'minutes · Q6 and Q7:', null, 'minutes each'], ['8', '10'], ['5', '20']),
    bubble: P('The timer has started!', '', '타이머가 시작됐어요!'),
    dialogue: [
      A('I never finish the emails in time.', '이메일을 시간 안에 못 끝내요.'),
      B('Do you use a template?', '템플릿을 써요?'),
      A('No, I write from scratch.', '아니요, 처음부터 써요.'),
      B('Memorize your opening and closing. Then you only write the middle.', '인사와 맺음말을 외워요. 그럼 가운데만 쓰면 돼요.'),
    ],
    q: g('What does B suggest?', 'B는 무엇을 제안하나요?'),
    speaks: [speak(['Save', 'the last minute', 'to proofread.'], '마지막 1분은 교정에 써라.'), speak(['Answer', 'every part', 'of the task.'], '모든 항목에 답하라.')],
    notes: [
      {
        h: g('Timing', '시간 배분'),
        items: [
          N('Q1–5 · 8 minutes total', 'About 1.5 minutes each — short, correct sentences', '문항당 약 1분 30초'),
          N('Q6–7 · 10 minutes each', 'Read 1 min → write 8 min → proofread 1 min', '읽기 1분 → 작성 8분 → 교정 1분'),
        ],
      },
      {
        h: g('Proofreading checklist', '교정 체크리스트'),
        items: [
          N('Did I do every part of the task?', '2 questions + 1 request = 3 things', '지시사항 개수 확인'),
          N('Subject–verb agreement · tense · articles', 'he goes / I went / a meeting', '수일치 · 시제 · 관사'),
          N('Spelling of names from the prompt', 'Copy them exactly', '지문 속 이름 철자 그대로'),
        ],
      },
    ],
  },
  /* ---------- Week 5 ---------- */
  {
    week: 5,
    title: g('Speaking Q8–10 · Scan a schedule in 15 seconds', '일정표·행사표 핵심 정보 15초 스캔'),
    chapterTitle: 'Speaking Q8–10 · Information',
    words: [
      W('schedule', 'ˈskedʒuːl', 'timetable', '일정표'), W('session', 'ˈseʃn', 'part of a conference', '세션, 시간'),
      W('is scheduled for', 'ɪz ˈskedʒuːld fɔːr', 'will happen at', '~로 예정되어 있다', pos.phrase), W('will be led by', 'wɪl bi led baɪ', 'speaker / presenter', '~가 진행한다', pos.phrase),
      W('canceled', 'ˈkænsld', 'not happening', '취소된', pos.adj), W('lunch break', 'lʌntʃ breɪk', 'meal time', '점심시간'),
    ],
    listen: [
      P('The conference starts at 9 a.m. in Room A.', '', '학회는 오전 9시 A룸에서 시작합니다.'),
      P('The workshop is scheduled for 2 p.m.', '', '워크숍은 오후 2시로 예정되어 있습니다.'),
      P('It will be led by Dr. Kim.', '', '김 박사님이 진행합니다.'),
      P("I'm afraid that session has been canceled.", '', '죄송하지만 그 세션은 취소되었습니다.'),
    ],
    builds: [
      build('The workshop is scheduled for 2 p.m.', '워크숍은 오후 2시로 예정되어 있다.', ['The workshop', 'is scheduled', 'for 2 p.m.'], ['schedules', 'at']),
      build('It will be led by Dr. Kim.', '김 박사님이 진행한다.', ['It', 'will be led', 'by Dr. Kim.'], ['leads', 'with']),
    ],
    fillQ: g('Answer from the schedule:', '일정표를 보고 답하세요:'),
    fill: fill(["I'm afraid", null, 'session has been canceled. But there are', null, 'other sessions in the afternoon.'], ['that', 'two'], ['this is', 'one']),
    bubble: P('Hi, I have a few questions about the conference.', '', '안녕하세요, 학회에 대해 몇 가지 여쭤볼게요.'),
    dialogue: [
      A('What time does the conference start, and where?', '학회는 몇 시에 어디서 시작해요?'),
      B('It starts at 9 a.m. in Room A.', '오전 9시에 A룸에서 시작해요.'),
      A("I heard there's a marketing session at 11. Is that right?", '11시에 마케팅 세션이 있다던데 맞아요?'),
      B("I'm afraid that session has been canceled.", '죄송하지만 그 세션은 취소됐어요.'),
    ],
    q: g('When does the conference start?', '학회는 언제 시작하나요?'),
    speaks: [speak(['It starts', 'at 9 a.m.', 'in Room A.'], '오전 9시 A룸에서 시작해요.'), speak(["I'm afraid", 'that session', 'has been canceled.'], '죄송하지만 그 세션은 취소됐어요.')],
    notes: [
      {
        h: g('15-second scan', '15초 스캔'),
        items: [
          N('Title · date · place', 'Q8 is usually about these', 'Q8: 제목 · 날짜 · 장소'),
          N('Look for (canceled), (changed), (optional)', 'Q9 often asks about wrong information', 'Q9: 잘못된 정보 정정'),
          N('Find items with the same feature', 'Q10: "all the sessions in the afternoon"', 'Q10: 같은 조건 항목 모두'),
        ],
      },
      {
        h: g('Answer phrases', '답변 표현'),
        items: [
          N("Q9 correction: I'm afraid that's not right. Actually, …", 'Polite correction', '정중한 정정'),
          N('Q10 listing: There are two … First, … Second, …', 'Give time + title + speaker for each', '시간 + 제목 + 진행자'),
        ],
      },
    ],
  },
  {
    week: 5,
    title: g('Writing Q6–7 · Two suggestions for a request or complaint', '요청/불만 이메일에 2가지 제안하기'),
    chapterTitle: 'Writing Q6–7 · Problem-Solving',
    words: [
      W('I suggest that', 'aɪ səɡˈdʒest ðæt', 'giving a suggestion', '~할 것을 제안합니다', pos.phrase), W('Why don’t you', 'waɪ doʊnt juː', 'suggestion', '~하는 게 어때요', pos.phrase),
      W('We apologize for', 'wiː əˈpɑːlədʒaɪz fɔːr', 'saying sorry formally', '~에 대해 사과드립니다', pos.phrase), W('inconvenience', 'ˌɪnkənˈviːniəns', 'trouble', '불편'),
      W('replacement', 'rɪˈpleɪsmənt', 'new item instead', '교체품'), W('refund', 'ˈriːfʌnd', 'money back', '환불'),
    ],
    listen: [
      P('We apologize for the inconvenience.', '', '불편을 드려 사과드립니다.'),
      P('First, I suggest that you send us a photo of the item.', '', '먼저, 제품 사진을 보내 주실 것을 제안드립니다.'),
      P('Second, we can send you a replacement or a full refund.', '', '둘째, 교체품을 보내 드리거나 전액 환불해 드릴 수 있습니다.'),
      P('Please let me know which option you prefer.', '', '어떤 방법을 원하시는지 알려 주세요.'),
    ],
    builds: [
      build('We apologize for the inconvenience.', '불편을 드려 사과드립니다.', ['We apologize', 'for', 'the inconvenience.'], ['to', 'inconvenient']),
      build('I suggest that you send us a photo.', '사진을 보내 주실 것을 제안드립니다.', ['I suggest', 'that you', 'send us', 'a photo.'], ['sending', 'to send']),
    ],
    fillQ: g('Two suggestions:', '두 가지 제안:'),
    fill: fill([null, ', you could visit our store. Second, we can send you a', null, '.'], ['First', 'replacement'], ['Finally', 'complaint']),
    bubble: P('Respond as the store manager. Give TWO suggestions.', '', '매장 매니저로서 답하세요. 제안 2개.'),
    dialogue: [
      A('The customer says the blender arrived broken.', '고객이 믹서기가 깨진 채 도착했대요.'),
      B('Start with: "We apologize for the inconvenience."', '"불편을 드려 사과드립니다"로 시작해요.'),
      A('Then the two suggestions?', '그다음 두 가지 제안은요?'),
      B('"First, please send us a photo. Second, we can send a replacement or a refund."', '"먼저 사진을 보내 주세요. 둘째, 교체나 환불을 해 드릴 수 있어요."'),
    ],
    q: g('What is the customer’s problem?', '고객의 문제는 무엇인가요?'),
    speaks: [speak(['We apologize', 'for the inconvenience.'], '불편을 드려 사과드립니다.'), speak(['First,', 'I suggest that', 'you send us', 'a photo.'], '먼저, 사진을 보내 주시길 제안드립니다.')],
    notes: [
      {
        h: g('Complaint reply frame', '불만 답장 틀'),
        items: [
          N('Thank you for contacting us. We apologize for …', 'Empathy first', '먼저 공감·사과'),
          N('First, I suggest that you … / you could …', 'Suggestion 1', '제안 1'),
          N('Second, we can … / Why don’t you …?', 'Suggestion 2', '제안 2'),
          N('Please let me know … Thank you for your patience.', 'Closing', '맺음'),
        ],
      },
      {
        h: g('Grammar', '문법'),
        items: [N('suggest that + subject + base verb', 'I suggest that you send (not sends / to send)', 'suggest that 뒤에는 동사원형')],
      },
    ],
  },
  /* ---------- Week 6 ---------- */
  {
    week: 6,
    title: g('Speaking Q11 · 60-second opinion (claim, 2 reasons, example)', '60초 의견 말하기 (주장-이유2-예시)'),
    chapterTitle: 'Speaking Q11 · Express an Opinion',
    words: [
      W('In my opinion,', 'ɪn maɪ əˈpɪnjən', 'stating your view', '제 생각에는,', pos.phrase), W('I strongly believe', 'aɪ ˈstrɔːŋli bɪˈliːv', 'strong opinion', '저는 ~라고 확신합니다', pos.phrase),
      W('First of all,', 'fɜːrst əv ɔːl', 'reason 1', '우선,', pos.phrase), W('In addition,', 'ɪn əˈdɪʃn', 'reason 2', '게다가,', pos.phrase),
      W('For instance,', 'fər ˈɪnstəns', 'example', '예를 들어,', pos.phrase), W('That’s why', 'ðæts waɪ', 'conclusion', '그래서', pos.phrase),
    ],
    listen: [
      P('In my opinion, working from home is better.', '', '제 생각에는 재택근무가 더 낫습니다.'),
      P('First of all, it saves commuting time.', '', '우선, 출퇴근 시간이 절약됩니다.'),
      P('In addition, people can focus better in a quiet place.', '', '게다가 조용한 곳에서 더 집중할 수 있습니다.'),
      P("That's why I prefer working from home.", '', '그래서 저는 재택근무를 선호합니다.'),
    ],
    builds: [
      build('In my opinion, working from home is better.', '제 생각에는 재택근무가 더 낫다.', ['In my opinion,', 'working from home', 'is', 'better.'], ['good', 'work']),
      build("That's why I prefer working from home.", '그래서 저는 재택근무를 선호한다.', ["That's why", 'I prefer', 'working', 'from home.'], ['because', 'work']),
    ],
    fillQ: g('The 60-second frame:', '60초 틀:'),
    fill: fill(['Claim → Reason 1 → Reason 2 → Example →', null, '. Use "For', null, '," before the example.'], ['Conclusion', 'instance'], ['Question', 'reason']),
    bubble: P('Do you agree or disagree: Working from home is better than working in an office?', '', '재택근무가 사무실 근무보다 낫다에 동의하나요?'),
    dialogue: [
      A('Do you think working from home is better?', '재택근무가 더 낫다고 생각해요?'),
      B('Yes. In my opinion, it is better. First of all, it saves commuting time.', '네. 제 생각엔 더 나아요. 우선 출퇴근 시간이 절약돼요.'),
      B('In addition, I can focus better. For instance, I finished a big report in one day at home.', '게다가 더 집중돼요. 예를 들어 집에서 큰 보고서를 하루 만에 끝냈어요.'),
      B("That's why I prefer working from home.", '그래서 재택근무를 선호해요.'),
    ],
    q: g('What is B’s first reason?', 'B의 첫 번째 이유는?'),
    speaks: [speak(['In my opinion,', 'working from home', 'is better.'], '제 생각에는 재택근무가 더 낫다.'), speak(['For instance,', 'I finished', 'a big report', 'in one day.'], '예를 들어 큰 보고서를 하루 만에 끝냈다.')],
    notes: [
      {
        h: g('60-second plan (prep 45 s)', '60초 계획 (준비 45초)'),
        items: [
          N('Claim (5 s)', 'In my opinion, … / I strongly believe that …', '주장'),
          N('Reason 1 + Reason 2 (30 s)', 'First of all, … In addition, …', '이유 2개'),
          N('Example (20 s)', 'For instance, when I …, I …', '나의 경험 예시'),
          N('Conclusion (5 s)', "That's why I think …", '결론'),
        ],
      },
      {
        h: g('Tip', '팁'),
        items: [N('Pick the side that is easier to explain', 'Not the side you really believe', '진짜 의견보다 말하기 쉬운 쪽')],
      },
    ],
  },
  {
    week: 6,
    title: g('Writing Q8 · 300-word essay outline', 'Writing Q8 300단어 에세이 아웃라인'),
    chapterTitle: 'Writing Q8 · Opinion Essay',
    words: [
      W('introduction', 'ˌɪntrəˈdʌkʃn', 'first paragraph', '서론'), W('body paragraph', 'ˈbɑːdi ˈpærəɡræf', 'reason + support', '본론 문단'),
      W('conclusion', 'kənˈkluːʒn', 'last paragraph', '결론'), W('thesis', 'ˈθiːsɪs', 'your main opinion sentence', '주제문'),
      W('outline', 'ˈaʊtlaɪn', 'plan of the essay', '개요'), W('support', 'səˈpɔːrt', 'details and examples', '뒷받침', pos.noun),
    ],
    listen: [
      P('Some people think that … However, I believe that …', '', '어떤 사람들은 ~라고 생각한다. 하지만 나는 ~라고 믿는다.'),
      P('There are two main reasons for my opinion.', '', '내 의견에는 두 가지 주요 이유가 있다.'),
      P('To begin with, … For example, …', '', '우선, … 예를 들어, …'),
      P('In conclusion, for these reasons, I strongly believe that …', '', '결론적으로, 이러한 이유로 나는 ~라고 굳게 믿는다.'),
    ],
    builds: [
      build('There are two main reasons for my opinion.', '내 의견에는 두 가지 주요 이유가 있다.', ['There are', 'two main reasons', 'for', 'my opinion.'], ['is', 'about']),
      build('In conclusion, I strongly believe that it is helpful.', '결론적으로 나는 그것이 도움이 된다고 굳게 믿는다.', ['In conclusion,', 'I strongly believe', 'that', 'it is helpful.'], ['For example,', 'believing']),
    ],
    fillQ: g('Essay structure:', '에세이 구조:'),
    fill: fill(['Intro (50 words) → Body 1 (', null, 'words) → Body 2 (100 words) →', null, '(50 words)'], ['100', 'Conclusion'], ['300', 'Example']),
    bubble: P('Is it better to work for a large company or a small company?', '', '대기업과 중소기업 중 어디서 일하는 게 더 좋은가?'),
    dialogue: [
      A('I have 30 minutes. How should I plan?', '30분이 있어요. 어떻게 계획해요?'),
      B('Spend 5 minutes on an outline: your opinion and two reasons.', '5분은 개요 짜기: 의견과 이유 두 개요.'),
      A('Then?', '그다음엔요?'),
      B('Write for 22 minutes, then proofread for 3.', '22분 쓰고 3분 교정해요.'),
    ],
    q: g('How long should you spend on the outline?', '개요 작성에 얼마나 써야 하나요?'),
    speaks: [speak(['There are', 'two main reasons', 'for my opinion.'], '내 의견에는 두 가지 이유가 있다.'), speak(['In conclusion,', 'I strongly believe that', 'it is helpful.'], '결론적으로 그것이 도움이 된다고 굳게 믿는다.')],
    notes: [
      {
        h: g('300-word template', '300단어 템플릿'),
        items: [
          N('Intro · Some people think … However, I believe … There are two reasons.', '~50 words', '서론 약 50단어'),
          N('Body 1 · To begin with, … For example, …', '~100 words: reason + explanation + example', '본론 1 약 100단어'),
          N('Body 2 · In addition, … For instance, …', '~100 words', '본론 2 약 100단어'),
          N('Conclusion · In conclusion, for these reasons, …', '~50 words: restate opinion', '결론 약 50단어'),
        ],
      },
      {
        h: g('30-minute plan', '30분 계획'),
        items: [N('Outline 5 · Write 22 · Proofread 3', 'Never skip the outline', '개요 5분 · 작성 22분 · 교정 3분')],
      },
    ],
  },
  /* ---------- Week 7 ---------- */
  {
    week: 7,
    title: g('Speaking Q11 · Efficiency, cost & teamwork reasons', '효율성·비용·팀워크 만능 이유 응용'),
    chapterTitle: 'All-Purpose Reasons',
    words: [
      W('efficient', 'ɪˈfɪʃnt', 'works well without waste', '효율적인', pos.adj), W('cost-effective', 'ˌkɔːst ɪˈfektɪv', 'saves money', '비용 효율적인', pos.adj),
      W('teamwork', 'ˈtiːmwɜːrk', 'working together', '팀워크'), W('productivity', 'ˌproʊdʌkˈtɪvəti', 'how much work gets done', '생산성'),
      W('communication', 'kəˌmjuːnɪˈkeɪʃn', 'sharing information', '소통'), W('motivated', 'ˈmoʊtɪveɪtɪd', 'wanting to work hard', '동기 부여된', pos.adj),
    ],
    listen: [
      P('It is more efficient, so we can finish projects faster.', '', '더 효율적이라 프로젝트를 더 빨리 끝낼 수 있다.'),
      P('It is cost-effective because the company saves money.', '', '회사가 돈을 아끼므로 비용 효율적이다.'),
      P('It improves teamwork and communication.', '', '팀워크와 소통을 향상시킨다.'),
      P('Employees feel more motivated, which increases productivity.', '', '직원들의 동기가 높아져 생산성이 오른다.'),
    ],
    builds: [
      build('It improves teamwork and communication.', '팀워크와 소통을 향상시킨다.', ['It', 'improves', 'teamwork', 'and communication.'], ['improve', 'team']),
      build('It is cost-effective because the company saves money.', '회사가 돈을 아끼므로 비용 효율적이다.', ['It is', 'cost-effective', 'because', 'the company saves money.'], ['so', 'cost']),
    ],
    fillQ: g('Pick the all-purpose reason:', '만능 이유를 고르세요:'),
    fill: fill(['Online meetings are', null, 'because no one travels. Team events improve', null, '.'], ['cost-effective', 'teamwork'], ['motivated', 'efficient']),
    bubble: P('Should companies hold more team-building events?', '', '회사는 팀 빌딩 행사를 더 열어야 하나?'),
    dialogue: [
      A('Should companies hold more team-building events?', '회사가 팀 빌딩 행사를 더 열어야 할까요?'),
      B('Yes. First, they improve teamwork and communication.', '네. 우선 팀워크와 소통이 좋아져요.'),
      B('Second, employees feel more motivated, which increases productivity.', '둘째, 직원들 동기가 높아져 생산성이 올라가요.'),
      B('For example, after a workshop, my team solved problems much faster.', '예를 들어 워크숍 후에 우리 팀은 문제를 훨씬 빨리 해결했어요.'),
    ],
    q: g('What does B say team events improve?', 'B는 팀 행사가 무엇을 향상시킨다고 하나요?'),
    speaks: [speak(['It improves', 'teamwork', 'and communication.'], '팀워크와 소통을 향상시킨다.'), speak(['Employees', 'feel more motivated.'], '직원들의 동기가 높아진다.')],
    notes: [
      {
        h: g('Business reasons that fit almost any topic', '거의 모든 주제에 쓰는 비즈니스 이유'),
        items: [
          N('Efficiency · save time, finish faster', 'Technology, online meetings, new systems', '효율: 기술·온라인 회의'),
          N('Cost · save money, cost-effective', 'Remote work, digital documents', '비용: 재택·전자 문서'),
          N('Teamwork · communication, trust', 'Office work, events, group projects', '팀워크: 사무실·행사'),
          N('Motivation → productivity', 'Benefits, flexible hours, training', '동기 → 생산성'),
        ],
      },
    ],
  },
  {
    week: 7,
    title: g('Writing Q8 · Paraphrasing the body & conclusion', '에세이 본론·결론 패러프레이징'),
    chapterTitle: 'Writing Q8 · Paraphrasing',
    words: [
      W('beneficial', 'ˌbenɪˈfɪʃl', 'good, helpful', '유익한', pos.adj), W('crucial', 'ˈkruːʃl', 'very important', '매우 중요한', pos.adj),
      W('enhance', 'ɪnˈhæns', 'improve', '향상시키다', pos.verb), W('obtain', 'əbˈteɪn', 'get', '얻다', pos.verb),
      W('numerous', 'ˈnuːmərəs', 'many', '수많은', pos.adj), W('To sum up,', 'tə sʌm ʌp', 'In conclusion', '요약하면,', pos.phrase),
    ],
    listen: [
      P('Working in a team is very important. → Teamwork is crucial.', '', '팀으로 일하는 건 아주 중요하다. → 팀워크는 매우 중요하다.'),
      P('It helps people get new skills. → It allows people to obtain new skills.', '', '새 기술을 얻게 돕는다. → 새 기술을 얻을 수 있게 한다.'),
      P('There are many good points. → There are numerous benefits.', '', '좋은 점이 많다. → 수많은 이점이 있다.'),
      P('To sum up, training is beneficial for employees.', '', '요약하면, 교육은 직원들에게 유익하다.'),
    ],
    buildQ: g('Build the paraphrase:', '패러프레이즈를 만드세요:'),
    builds: [
      build('"Training is good for workers." →', '"교육은 직원에게 좋다" →', ['Training', 'is beneficial', 'for employees.'], ['good', 'worker']),
      build('"It makes skills better." →', '"기술을 더 좋게 한다" →', ['It', 'enhances', 'skills.'], ['makes', 'better']),
    ],
    fillQ: g('Upgrade the words:', '어휘를 업그레이드하세요:'),
    fill: fill(['very important →', null, '· many →', null], ['crucial', 'numerous'], ['beneficial', 'obtain']),
    bubble: P("Don't repeat the question — paraphrase it!", '', '질문을 그대로 쓰지 말고 바꿔 쓰세요!'),
    dialogue: [
      A('My conclusion just copies my introduction.', '결론이 서론을 그대로 베껴요.'),
      B('Change the words. "I think training is good" becomes "To sum up, training is beneficial."', '단어를 바꿔요. "I think training is good"을 "To sum up, training is beneficial"로요.'),
      A('And the reasons?', '이유는요?'),
      B('Summarize them in one sentence with new words.', '새 단어로 한 문장에 요약해요.'),
    ],
    q: g('How should you write the conclusion?', '결론은 어떻게 써야 하나요?'),
    speaks: [speak(['To sum up,', 'training', 'is beneficial', 'for employees.'], '요약하면, 교육은 직원들에게 유익하다.'), speak(['There are', 'numerous benefits.'], '수많은 이점이 있다.')],
    notes: [
      {
        h: g('Word upgrades', '어휘 업그레이드'),
        items: [
          N('good → beneficial · important → crucial, essential', 'Adjectives', '형용사'),
          N('get → obtain · improve → enhance · help → allow, enable', 'Verbs', '동사'),
          N('many → numerous · a lot of → a great deal of', 'Quantity', '수량'),
        ],
      },
      {
        h: g('Paraphrasing methods', '바꿔 쓰는 방법'),
        items: [
          N('Synonyms', 'important → crucial', '동의어'),
          N('Change the word form', 'It is beneficial → It benefits', '품사 바꾸기'),
          N('Change the subject', 'People learn a lot → Training teaches people a lot', '주어 바꾸기'),
        ],
      },
    ],
  },
  /* ---------- Week 8 ---------- */
  {
    week: 8,
    title: g('Speaking Q1–11 full recording', 'Speaking 전 문항(Q1–11) 실전 녹음'),
    chapterTitle: 'Speaking · Full Test',
    words: [
      W('20 minutes', 'ˈtwenti ˈmɪnɪts', 'speaking test time', '20분 (말하기 시험)'), W('fluency', 'ˈfluːənsi', 'speaking smoothly', '유창성'),
      W('pronunciation', 'prəˌnʌnsiˈeɪʃn', 'how you say sounds', '발음'), W('relevance', 'ˈreləvəns', 'answering the question', '관련성, 적절성'),
      W('play back', 'pleɪ bæk', 'listen to a recording', '다시 듣다', pos.verb), W('self-check', 'self tʃek', 'grading yourself', '자가 점검'),
    ],
    listen: [
      P('The Speaking test has 11 questions and takes about 20 minutes.', '', '말하기 시험은 11문항, 약 20분이다.'),
      P('Record all 11 answers without stopping.', '', '멈추지 말고 11개 답변을 모두 녹음하라.'),
      P('Play back your recording and check your fluency.', '', '녹음을 다시 듣고 유창성을 점검하라.'),
      P('Did you answer the question directly?', '', '질문에 바로 답했나?'),
    ],
    builds: [
      build('Record all 11 answers without stopping.', '멈추지 말고 11개 답변을 모두 녹음하라.', ['Record', 'all 11 answers', 'without', 'stopping.'], ['with', 'stop']),
      build('Play back your recording.', '녹음을 다시 들어라.', ['Play', 'back', 'your recording.'], ['up', 'record']),
    ],
    fillQ: g('Self-check items:', '자가 점검 항목:'),
    fill: fill(['Check your', null, '(no long pauses) and', null, '(answering the question).'], ['fluency', 'relevance'], ['spelling', 'grammar book']),
    bubble: P('Press record and begin!', '', '녹음 버튼을 누르고 시작하세요!'),
    dialogue: [
      A('I did the full test. My answers sounded nervous.', '전체 시험을 봤어요. 답변이 긴장돼 들려요.'),
      B('Play it back. Where did you stop the most?', '다시 들어 봐요. 어디서 제일 많이 멈췄어요?'),
      A('In Q11. I needed more ideas.', 'Q11이요. 아이디어가 더 필요했어요.'),
      B('Use your all-purpose reasons: time, money, teamwork.', '만능 이유를 써요: 시간, 돈, 팀워크.'),
    ],
    q: g('Where did A stop the most?', 'A는 어디서 가장 많이 멈췄나요?'),
    speaks: [speak(['Record', 'all 11 answers', 'without stopping.'], '멈추지 말고 11개 답변을 모두 녹음하라.'), speak(['Play back', 'your recording.'], '녹음을 다시 들어라.')],
    notes: [
      {
        h: g('Full Speaking test', '말하기 전체 구성'),
        items: [
          N('Q1–2 read aloud · Q3–4 picture', 'Pronunciation & description', '읽기 · 사진 묘사'),
          N('Q5–7 questions · Q8–10 information', 'Quick answers & schedules', '질문 응답 · 정보 제공'),
          N('Q11 opinion · 60 seconds', 'Claim + 2 reasons + example', '의견 말하기'),
        ],
      },
      {
        h: g('Self-check after recording', '녹음 후 자가 점검'),
        items: [
          N('Fluency', 'Count pauses longer than 3 seconds', '3초 이상 침묵 횟수'),
          N('Relevance', 'Did each answer match the question?', '질문에 맞게 답했나'),
          N('Grammar', 'Tense and plural -s', '시제·복수형'),
        ],
      },
    ],
  },
  {
    week: 8,
    title: g('Writing Q1–8 with a 60-minute timer', 'Writing 전 문항(Q1–8) 60분 타이머'),
    chapterTitle: 'Writing · Full Test',
    words: [
      W('60 minutes', 'ˈsɪksti ˈmɪnɪts', 'writing test time', '60분 (쓰기 시험)'), W('word count', 'wɜːrd kaʊnt', 'number of words', '단어 수'),
      W('organization', 'ˌɔːrɡənəˈzeɪʃn', 'clear structure', '구성'), W('grammar', 'ˈɡræmər', 'correct sentences', '문법'),
      W('vocabulary range', 'voʊˈkæbjəleri reɪndʒ', 'variety of words', '어휘 다양성'), W('on time', 'ɑːn taɪm', 'within the time limit', '시간 내에', pos.phrase),
    ],
    listen: [
      P('The Writing test has 8 questions and takes 60 minutes.', '', '쓰기 시험은 8문항, 60분이다.'),
      P('Q1–5 take 8 minutes, Q6–7 take 20 minutes, and Q8 takes 30.', '', 'Q1–5는 8분, Q6–7은 20분, Q8은 30분이다.'),
      P('Check your word count. Aim for 300 words.', '', '단어 수를 확인하라. 300단어를 목표로 하라.'),
      P('Good organization is as important as grammar.', '', '좋은 구성은 문법만큼 중요하다.'),
    ],
    builds: [
      build('Check your word count.', '단어 수를 확인하라.', ['Check', 'your', 'word count.'], ['words', 'counting']),
      build('Good organization is as important as grammar.', '좋은 구성은 문법만큼 중요하다.', ['Good organization', 'is as important', 'as', 'grammar.'], ['than', 'more']),
    ],
    fillQ: g('Writing test timing:', '쓰기 시험 시간:'),
    fill: fill(['Q1–5:', null, 'minutes · Q6–7: 20 minutes · Q8:', null, 'minutes'], ['8', '30'], ['10', '60']),
    bubble: P('Start the 60-minute timer!', '', '60분 타이머를 시작하세요!'),
    dialogue: [
      A('How was the 60-minute test?', '60분 시험 어땠어요?'),
      B('I finished, but my essay was only 220 words.', '끝냈는데 에세이가 220단어밖에 안 됐어요.'),
      A('Add more details to each example.', '예시마다 세부 내용을 더 넣어요.'),
      B("OK. I'll explain what happened and how I felt.", '알겠어요. 무슨 일이 있었고 어떤 기분이었는지 쓸게요.'),
    ],
    q: g('How many words was B’s essay?', 'B의 에세이는 몇 단어였나요?'),
    speaks: [speak(['Check', 'your word count.'], '단어 수를 확인하라.'), speak(['Aim for', '300 words.'], '300단어를 목표로 하라.')],
    notes: [
      {
        h: g('Full Writing test', '쓰기 전체 구성'),
        items: [
          N('Q1–5 · picture sentences · 8 min', 'Grammar & relevance', '사진 문장'),
          N('Q6–7 · emails · 10 min each', 'Do every task item', '이메일 답장'),
          N('Q8 · opinion essay · 30 min', '300+ words, clear structure', '의견 에세이 300단어 이상'),
        ],
      },
      {
        h: g('Making the essay longer', '에세이 분량 늘리기'),
        items: [
          N('Example = who + when + what happened + result', 'Specific stories add words naturally', '예시: 누가 · 언제 · 무슨 일 · 결과'),
          N('Explain why the reason matters', 'This means that … / As a result, …', '이유가 왜 중요한지 덧붙이기'),
        ],
      },
    ],
  },
  /* ---------- Week 9 ---------- */
  {
    week: 9,
    title: g('Speaking · Fewer silences and hesitations', '스피킹 침묵/머뭇거림 줄이기 훈련'),
    chapterTitle: 'Speaking · Fluency',
    words: [
      W('Well,', 'wel', 'filler to start', '음,', pos.phrase), W('Let me see.', 'let miː siː', 'filler to think', '어디 보자.', pos.phrase),
      W('What I mean is', 'wʌt aɪ miːn ɪz', 'rephrasing', '제 말은', pos.phrase), W('Actually,', 'ˈæktʃuəli', 'correcting or adding', '사실,', pos.phrase),
      W('hesitation', 'ˌhezɪˈteɪʃn', 'stopping because you are unsure', '머뭇거림'), W('silence', 'ˈsaɪləns', 'no sound', '침묵'),
    ],
    listen: [
      P("Well, that's an interesting question.", '', '음, 흥미로운 질문이네요.'),
      P('Let me see. I usually go there on weekends.', '', '어디 보자. 저는 보통 주말에 거기 가요.'),
      P('What I mean is, it saves a lot of time.', '', '제 말은, 시간이 많이 절약된다는 거예요.'),
      P('Actually, I tried it last month.', '', '사실 지난달에 해 봤어요.'),
    ],
    builds: [
      build("Well, that's an interesting question.", '음, 흥미로운 질문이네요.', ['Well,', "that's", 'an interesting', 'question.'], ['interested', 'Actually,']),
      build('What I mean is, it saves time.', '제 말은, 시간이 절약된다는 거예요.', ['What I mean', 'is,', 'it saves', 'time.'], ['meaning', 'save']),
    ],
    fillQ: g('Fill the silence:', '침묵을 채우세요:'),
    fill: fill([null, ', let me see. I think it is useful.', null, 'I mean is, it saves time.'], ['Well', 'What'], ['So that', 'Which']),
    bubble: P('Never stay silent for more than 3 seconds!', '', '3초 이상 침묵하지 마세요!'),
    dialogue: [
      A('What is your favorite place to relax?', '쉬기 좋아하는 장소가 어디예요?'),
      B("Well, let me see. I'd say the park near my house.", '음, 어디 보자. 집 근처 공원이요.'),
      A('Why?', '왜요?'),
      B("Actually, it's quiet, and what I mean is, I can forget about work there.", '사실 조용하고, 제 말은 거기서 일을 잊을 수 있다는 거예요.'),
    ],
    q: g('Where does B like to relax?', 'B는 어디서 쉬는 걸 좋아하나요?'),
    speaks: [speak(['Well,', 'let me see.'], '음, 어디 보자.'), speak(['What I mean is,', 'it saves', 'a lot of time.'], '제 말은 시간이 많이 절약된다는 거예요.')],
    notes: [
      {
        h: g('Natural fillers', '자연스러운 추임새'),
        items: [
          N('Starting: Well, … / Let me see. / That’s a good question.', 'Buys 2–3 seconds', '시작할 때'),
          N("Rephrasing: What I mean is, … / In other words, …", 'When a sentence goes wrong', '문장이 꼬였을 때'),
          N('Adding: Actually, … / Also, … / On top of that, …', 'Keeps you talking', '내용 덧붙일 때'),
        ],
      },
      {
        h: g('Drill', '훈련법'),
        items: [
          N('Speak 30 seconds on any topic, no pause > 2 s', 'Record and count', '30초 말하기, 2초 이상 멈춤 금지'),
          N("Don't fix small mistakes", 'Keep going — fluency scores more', '작은 실수는 넘어가기'),
        ],
      },
    ],
  },
  {
    week: 9,
    title: g('Writing · Common spelling, article & tense fixes', '라이팅 빈출 철자·관사·시제 교정'),
    chapterTitle: 'Writing · Accuracy',
    words: [
      W('receive', 'rɪˈsiːv', 'often misspelled "recieve"', '받다 (철자 주의)', pos.verb), W('necessary', 'ˈnesəseri', 'often misspelled "neccessary"', '필요한 (철자 주의)', pos.adj),
      W('schedule', 'ˈskedʒuːl', 'often misspelled "schedual"', '일정 (철자 주의)'), W('a / an / the', 'ə / ən / ðə', 'articles', '관사'),
      W('information', 'ˌɪnfərˈmeɪʃn', 'uncountable: no "s"', '정보 (셀 수 없음)'), W('advice', 'ədˈvaɪs', 'uncountable noun', '조언 (셀 수 없음)'),
    ],
    listen: [
      P('I received your email yesterday.', '', '어제 메일을 받았습니다.'),
      P('Could you give me more information?', '', '정보를 더 주시겠어요?'),
      P('I have a question about the schedule.', '', '일정에 관해 질문이 있습니다.'),
      P('Thank you for your advice.', '', '조언 감사합니다.'),
    ],
    buildQ: g('Build the correct sentence:', '올바른 문장을 만드세요:'),
    builds: [
      build('I received your email yesterday.', '어제 메일을 받았다.', ['I', 'received', 'your email', 'yesterday.'], ['recieved', 'receive']),
      build('Could you give me more information?', '정보를 더 주시겠어요?', ['Could you', 'give me', 'more', 'information?'], ['informations', 'a information']),
    ],
    fillQ: g('Fix the mistakes:', '실수를 고치세요:'),
    fill: fill(['I have', null, 'question about the schedule. Thank you for your', null, '.'], ['a', 'advice'], ['an', 'advices']),
    bubble: P('Find the three mistakes!', '', '실수 세 개를 찾으세요!'),
    dialogue: [
      A('"I recieve your informations yesterday." What’s wrong?', '"I recieve your informations yesterday." 뭐가 틀렸죠?'),
      B('Three things. "Received" — spelling and past tense.', '세 가지요. "received" — 철자와 과거 시제.'),
      A('And?', '그리고요?'),
      B('"Information" has no "s." It’s uncountable.', '"information"은 s가 없어요. 셀 수 없는 명사예요.'),
    ],
    q: g('Why is "informations" wrong?', '"informations"가 틀린 이유는?'),
    speaks: [speak(['I', 'received', 'your email', 'yesterday.'], '어제 메일을 받았습니다.'), speak(['Thank you', 'for your', 'advice.'], '조언 감사합니다.')],
    notes: [
      {
        h: g('Top fixes', '빈출 교정'),
        items: [
          N('Spelling: receive · necessary · schedule · business · convenient', 'i before e except after c', '자주 틀리는 철자'),
          N('Uncountable: information · advice · equipment · furniture', 'No -s, no "a"', '불가산 명사: s와 a 금지'),
          N('Articles: a + consonant sound, an + vowel sound', 'a meeting · an hour · an email', '관사: 소리 기준'),
          N('Tense: yesterday → past · next week → will · since → have p.p.', 'Match time words', '시간 표현과 시제 일치'),
        ],
      },
    ],
  },
  /* ---------- Week 10 ---------- */
  {
    week: 10,
    title: g('Speaking Q3–4 / Q11 · Stronger linking words', 'Q3–4 / Q11 고급 연결어 교체'),
    chapterTitle: 'Linking Words Upgrade',
    words: [
      W('Meanwhile,', 'ˈmiːnwaɪl', 'at the same time (picture)', '한편,', pos.phrase), W('Furthermore,', 'ˈfɜːrðərmɔːr', 'and also (upgrade)', '더욱이,', pos.phrase),
      W('On the other hand,', 'ɑːn ði ˈʌðər hænd', 'contrast', '반면에,', pos.phrase), W('As a result,', 'æz ə rɪˈzʌlt', 'result', '그 결과,', pos.phrase),
      W('Not only that, but', 'nɑːt ˈoʊnli ðæt bʌt', 'adding emphasis', '그뿐만 아니라', pos.phrase), W('Overall,', 'ˌoʊvərˈɔːl', 'summary', '전반적으로,', pos.phrase),
    ],
    listen: [
      P('A man is ordering coffee. Meanwhile, a woman is reading a newspaper.', '', '남자가 커피를 주문하고 있다. 한편 여자는 신문을 읽고 있다.'),
      P('Furthermore, online classes are cheaper.', '', '더욱이 온라인 수업이 더 저렴하다.'),
      P('As a result, students can save money.', '', '그 결과 학생들은 돈을 아낄 수 있다.'),
      P('Overall, it looks like a peaceful morning.', '', '전반적으로 평화로운 아침 같다.'),
    ],
    builds: [
      build('Meanwhile, a woman is reading a newspaper.', '한편, 여자는 신문을 읽고 있다.', ['Meanwhile,', 'a woman', 'is reading', 'a newspaper.'], ['Furthermore,', 'reads']),
      build('As a result, students can save money.', '그 결과 학생들은 돈을 아낄 수 있다.', ['As a result,', 'students', 'can save', 'money.'], ['However,', 'saving']),
    ],
    fillQ: g('Upgrade the linking words:', '연결어를 업그레이드하세요:'),
    fill: fill(['And also →', null, '· So →', null], ['Furthermore', 'As a result'], ['Meanwhile', 'On the other hand']),
    bubble: P('Replace "and," "so," and "but"!', '', '"and", "so", "but"을 바꿔 보세요!'),
    dialogue: [
      A('My answers always use "and" and "so."', '제 답변은 항상 "and"랑 "so"만 써요.'),
      B('In Q3–4, try "Meanwhile" for a second person.', 'Q3–4에서는 두 번째 사람에 "Meanwhile"을 써 봐요.'),
      A('And in Q11?', 'Q11에서는요?'),
      B('Use "Furthermore" for reason two, and "As a result" for the effect.', '두 번째 이유엔 "Furthermore", 결과엔 "As a result"요.'),
    ],
    q: g('Which word does B suggest for a second person in a picture?', 'B가 사진 속 두 번째 인물에 쓰라고 한 단어는?'),
    speaks: [speak(['Meanwhile,', 'a woman', 'is reading', 'a newspaper.'], '한편, 여자는 신문을 읽고 있다.'), speak(['Furthermore,', 'online classes', 'are cheaper.'], '더욱이 온라인 수업이 더 저렴하다.')],
    notes: [
      {
        h: g('Q3–4 picture', 'Q3–4 사진 묘사'),
        items: [
          N('and → Meanwhile, / Next to him, / Behind them,', 'Moving to another person', '다른 인물로 넘어갈 때'),
          N('Finally → Overall, it seems like …', 'Ending', '마무리'),
        ],
      },
      {
        h: g('Q11 opinion', 'Q11 의견'),
        items: [
          N('also → Furthermore, / Not only that, but …', 'Reason 2', '두 번째 이유'),
          N('so → As a result, / Therefore,', 'Effect', '결과'),
          N('but → On the other hand, / However,', 'Contrast', '대조'),
        ],
      },
    ],
  },
  {
    week: 10,
    title: g('Writing · Typing a 300+ word essay comfortably', '에세이 300자 이상 안정적 타이핑'),
    chapterTitle: 'Writing · Speed & Length',
    words: [
      W('typing speed', 'ˈtaɪpɪŋ spiːd', 'words per minute', '타자 속도'), W('words per minute', 'wɜːrdz pər ˈmɪnɪt', 'WPM', '분당 단어 수', pos.phrase),
      W('elaborate', 'ɪˈlæbəreɪt', 'explain in more detail', '자세히 설명하다', pos.verb), W('specific', 'spəˈsɪfɪk', 'exact, detailed', '구체적인', pos.adj),
      W('This means that', 'ðɪs miːnz ðæt', 'explaining more', '이것은 ~라는 뜻이다', pos.phrase), W('memorized sentence', 'ˈmeməraɪzd ˈsentəns', 'ready-made line', '암기 문장', pos.phrase),
    ],
    listen: [
      P('Aim for at least 20 words per minute.', '', '분당 최소 20단어를 목표로 하라.'),
      P('Elaborate on each reason with a specific example.', '', '각 이유를 구체적 예시로 자세히 설명하라.'),
      P('This means that employees can spend more time with their families.', '', '이것은 직원들이 가족과 더 많은 시간을 보낼 수 있다는 뜻이다.'),
      P('Type your memorized sentences first.', '', '암기 문장부터 먼저 타이핑하라.'),
    ],
    builds: [
      build('Elaborate on each reason with a specific example.', '각 이유를 구체적 예시로 자세히 설명하라.', ['Elaborate on', 'each reason', 'with', 'a specific example.'], ['about', 'general']),
      build('This means that employees can save time.', '이것은 직원들이 시간을 아낄 수 있다는 뜻이다.', ['This means', 'that', 'employees', 'can save time.'], ['meaning', 'saves']),
    ],
    fillQ: g('Stretch your essay:', '에세이 늘리기:'),
    fill: fill(['Reason →', null, 'means that … → For example, … → As a', null, ', …'], ['This', 'result'], ['That', 'reason']),
    bubble: P('300 words in 22 minutes!', '', '22분에 300단어!'),
    dialogue: [
      A('I type slowly. My essay is always short.', '타자가 느려서 에세이가 항상 짧아요.'),
      B('Type your memorized intro and conclusion first. That’s about 100 words.', '외운 서론과 결론부터 쳐요. 그게 약 100단어예요.'),
      A('And the body?', '본론은요?'),
      B('For each reason: explain, add "This means that…", then give an example.', '이유마다 설명하고 "This means that…"을 붙이고 예시를 줘요.'),
    ],
    q: g('What should A type first?', 'A는 무엇을 먼저 타이핑해야 하나요?'),
    speaks: [speak(['This means that', 'employees', 'can save time.'], '직원들이 시간을 아낄 수 있다는 뜻이다.'), speak(['Elaborate on', 'each reason.'], '각 이유를 자세히 설명하라.')],
    notes: [
      {
        h: g('Getting to 300 words', '300단어 채우기'),
        items: [
          N('Memorized intro + conclusion ≈ 100 words', 'Type them first, adjust to the topic', '외운 서론·결론 약 100단어'),
          N('Each body paragraph ≈ 100 words', 'Reason → This means that … → For example, … → As a result, …', '본론: 이유 → 의미 → 예시 → 결과'),
        ],
      },
      {
        h: g('Typing practice', '타자 연습'),
        items: [
          N('15 minutes a day of English typing', 'Goal: 20+ words per minute', '하루 15분, 분당 20단어 이상'),
          N('Practice on a QWERTY keyboard with English input', 'Same setup as the test', '시험과 같은 환경으로 연습'),
        ],
      },
    ],
  },
  /* ---------- Week 11 ---------- */
  {
    week: 11,
    title: g('Speaking · Opinions on technology, education & environment', '기술·교육·환경 주제 의견 정리'),
    chapterTitle: 'Speaking · Topic Bank',
    words: [
      W('technology', 'tekˈnɑːlədʒi', 'tech, devices, apps', '기술'), W('education', 'ˌedʒuˈkeɪʃn', 'learning, schools', '교육'),
      W('environment', 'ɪnˈvaɪrənmənt', 'nature, planet', '환경'), W('reduce waste', 'rɪˈduːs weɪst', 'make less trash', '쓰레기를 줄이다', pos.phrase),
      W('access', 'ˈækses', 'ability to use or get', '접근'), W('screen time', 'skriːn taɪm', 'time on devices', '화면 사용 시간'),
    ],
    listen: [
      P('Technology makes our lives more convenient.', '', '기술은 우리 삶을 더 편리하게 만든다.'),
      P('Online education gives everyone access to learning.', '', '온라인 교육은 모두에게 배움의 기회를 준다.'),
      P('Companies should reduce waste to protect the environment.', '', '회사는 환경 보호를 위해 쓰레기를 줄여야 한다.'),
      P('Too much screen time can be bad for children.', '', '과도한 화면 사용은 아이들에게 나쁠 수 있다.'),
    ],
    builds: [
      build('Technology makes our lives more convenient.', '기술은 우리 삶을 더 편리하게 만든다.', ['Technology', 'makes', 'our lives', 'more convenient.'], ['make', 'convenience']),
      build('Companies should reduce waste.', '회사는 쓰레기를 줄여야 한다.', ['Companies', 'should', 'reduce', 'waste.'], ['reduces', 'must to']),
    ],
    fillQ: g('Match the topic idea:', '주제별 아이디어를 넣으세요:'),
    fill: fill(['Environment → reduce', null, '· Education → give everyone', null, 'to learning'], ['waste', 'access'], ['time', 'screen']),
    bubble: P('Should schools teach coding to all students?', '', '학교는 모든 학생에게 코딩을 가르쳐야 하나?'),
    dialogue: [
      A('Should schools teach coding to all students?', '학교가 모든 학생에게 코딩을 가르쳐야 할까요?'),
      B('Yes. Technology is everywhere, so coding is a useful skill.', '네. 기술이 어디에나 있어서 코딩은 유용한 기술이에요.'),
      B('Furthermore, it helps students think logically.', '더욱이 논리적으로 생각하는 데 도움이 돼요.'),
      B('As a result, they will have more job opportunities.', '그 결과 일자리 기회가 더 많아질 거예요.'),
    ],
    q: g('What does B say coding helps students do?', 'B는 코딩이 학생들에게 무엇을 돕는다고 하나요?'),
    speaks: [speak(['Technology', 'makes our lives', 'more convenient.'], '기술은 삶을 더 편리하게 한다.'), speak(['Companies', 'should', 'reduce waste.'], '회사는 쓰레기를 줄여야 한다.')],
    notes: [
      {
        h: g('Topic bank', '주제별 아이디어'),
        items: [
          N('Technology · convenient, saves time · but screen time, privacy', 'For / against', '기술: 편리·시간 절약 / 화면 시간·개인정보'),
          N('Education · access, flexible, cheaper online · but less interaction', 'For / against', '교육: 접근성·유연성·저렴 / 상호작용 부족'),
          N('Environment · reduce waste, public transport, reusable cups', 'Company & personal actions', '환경: 쓰레기 줄이기·대중교통·텀블러'),
        ],
      },
      {
        h: g('One example for many topics', '하나의 예시로 여러 주제'),
        items: [N('"When I took an online course last year, …"', 'Works for technology, education and time questions', '하나의 경험담을 여러 주제에 재활용')],
      },
    ],
  },
  {
    week: 11,
    title: g('Writing · Final all-purpose email & essay sentences', '최종 이메일·에세이 만능 문장 암기'),
    chapterTitle: 'Writing · Memorize',
    words: [
      W('I would appreciate it if', 'aɪ wʊd əˈpriːʃieɪt ɪt ɪf', 'polite request', '~해 주시면 감사하겠습니다', pos.phrase), W('at your earliest convenience', 'æt jʊr ˈɜːrliɪst kənˈviːniəns', 'as soon as possible', '편하실 때 빨리', pos.phrase),
      W('Feel free to', 'fiːl friː tuː', "Don't hesitate to", '편하게 ~하세요', pos.phrase), W('It is undeniable that', 'ɪt ɪz ˌʌndɪˈnaɪəbl ðæt', 'essay opener', '~은 부정할 수 없다', pos.phrase),
      W('From my perspective,', 'frəm maɪ pərˈspektɪv', 'In my opinion', '제 관점에서는,', pos.phrase), W('All things considered,', 'ɔːl θɪŋz kənˈsɪdərd', 'In conclusion', '모든 것을 고려할 때,', pos.phrase),
    ],
    listen: [
      P('I would appreciate it if you could send me the details.', '', '세부 사항을 보내 주시면 감사하겠습니다.'),
      P('Please reply at your earliest convenience.', '', '편하실 때 빨리 답장 부탁드립니다.'),
      P('It is undeniable that technology has changed the workplace.', '', '기술이 직장을 바꿨다는 것은 부정할 수 없다.'),
      P('All things considered, I believe that teamwork is crucial.', '', '모든 것을 고려할 때, 나는 팀워크가 매우 중요하다고 믿는다.'),
    ],
    builds: [
      build('I would appreciate it if you could send me the details.', '세부 사항을 보내 주시면 감사하겠습니다.', ['I would appreciate it', 'if you could', 'send me', 'the details.'], ['appreciate', 'can']),
      build('All things considered, I believe that teamwork is crucial.', '모든 것을 고려할 때, 팀워크가 매우 중요하다고 믿는다.', ['All things considered,', 'I believe that', 'teamwork', 'is crucial.'], ['For example,', 'believing']),
    ],
    fillQ: g('Complete the memorized lines:', '암기 문장을 완성하세요:'),
    fill: fill(['Please reply at your earliest', null, '. Feel', null, 'to contact me.'], ['convenience', 'free'], ['convenient', 'freely']),
    bubble: P('Memorize these and use them every time!', '', '외워서 매번 쓰세요!'),
    dialogue: [
      A('Which email lines should I memorize?', '어떤 이메일 문장을 외워야 해요?'),
      B('"I would appreciate it if you could…" and "Please reply at your earliest convenience."', '"I would appreciate it if you could…"와 "Please reply at your earliest convenience"요.'),
      A('And for the essay?', '에세이는요?'),
      B('"It is undeniable that…" to start and "All things considered…" to finish.', '시작은 "It is undeniable that…", 끝은 "All things considered…"요.'),
    ],
    q: g('Which line does B suggest for ending an essay?', 'B가 에세이 마무리로 제안한 문장은?'),
    speaks: [speak(['I would appreciate it', 'if you could', 'send me the details.'], '세부 사항을 보내 주시면 감사하겠습니다.'), speak(['All things considered,', 'I believe that', 'teamwork is crucial.'], '모든 것을 고려할 때 팀워크가 매우 중요하다고 믿는다.')],
    notes: [
      {
        h: g('Email lines', '이메일 만능 문장'),
        items: [
          N('I am writing in response to your email about …', 'Opening', '시작'),
          N('I would appreciate it if you could …', 'Request', '요청'),
          N('Could you let me know whether …?', 'Question', '질문'),
          N('Please reply at your earliest convenience. Feel free to contact me.', 'Closing', '맺음'),
        ],
      },
      {
        h: g('Essay lines', '에세이 만능 문장'),
        items: [
          N('It is undeniable that … However, from my perspective, …', 'Introduction', '서론'),
          N('The main reason is that … This means that …', 'Body', '본론'),
          N('All things considered, I firmly believe that …', 'Conclusion', '결론'),
        ],
      },
    ],
  },
  /* ---------- Week 12 ---------- */
  {
    week: 12,
    title: g('Speaking · Mic test & time management', '마이크 테스트 및 시간 관리 최종 점검'),
    chapterTitle: 'Final Check',
    words: [
      W('headset', 'ˈhedset', 'headphones with a mic', '헤드셋'), W('microphone', 'ˈmaɪkrəfoʊn', 'mic', '마이크'),
      W('volume', 'ˈvɑːljuːm', 'how loud', '음량'), W('clearly', 'ˈklɪrli', 'easy to understand', '또렷하게', pos.adv),
      W('countdown', 'ˈkaʊntdaʊn', 'timer on the screen', '카운트다운'), W('stay calm', 'steɪ kɑːm', "don't panic", '침착함을 유지하다', pos.phrase),
    ],
    listen: [
      P('Adjust the microphone so it is near your mouth.', '', '마이크를 입 가까이 조정하세요.'),
      P('Speak clearly at a normal volume.', '', '보통 음량으로 또렷하게 말하세요.'),
      P('Watch the countdown on the screen.', '', '화면의 카운트다운을 보세요.'),
      P("If other test takers are loud, stay calm and focus.", '', '다른 응시자가 시끄러워도 침착하게 집중하세요.'),
    ],
    builds: [
      build('Speak clearly at a normal volume.', '보통 음량으로 또렷하게 말하라.', ['Speak', 'clearly', 'at a normal', 'volume.'], ['clear', 'loud']),
      build('Watch the countdown on the screen.', '화면의 카운트다운을 보라.', ['Watch', 'the countdown', 'on', 'the screen.'], ['in', 'count']),
    ],
    fillQ: g('Test-day speaking:', '시험 당일 말하기:'),
    fill: fill(['Keep the', null, 'near your mouth and speak', null, '.'], ['microphone', 'clearly'], ['headset', 'quietly']),
    bubble: P('Please test your microphone now.', '', '지금 마이크를 테스트하세요.'),
    dialogue: [
      A('What if the person next to me is very loud?', '옆 사람이 너무 시끄러우면요?'),
      B("Stay calm. Everyone starts at different times. Focus on your own screen.", '침착하게요. 다들 시작 시간이 달라요. 내 화면에 집중해요.'),
      A('And if time runs out in the middle of a sentence?', '문장 중간에 시간이 끝나면요?'),
      B("That's OK. It's better than finishing too early.", '괜찮아요. 너무 일찍 끝내는 것보다 나아요.'),
    ],
    q: g('What should A do if others are loud?', '다른 사람이 시끄러우면 A는 어떻게 해야 하나요?'),
    speaks: [speak(['Speak', 'clearly', 'at a normal volume.'], '보통 음량으로 또렷하게 말하라.'), speak(['Stay calm', 'and focus.'], '침착하게 집중하라.')],
    notes: [
      {
        h: g('Mic & headset', '마이크와 헤드셋'),
        items: [
          N('Mic about 2–3 cm from your mouth, a little to the side', 'Avoids breathing noise', '입에서 2~3cm, 약간 옆으로'),
          N('Normal volume, clear endings', 'Shouting does not raise your score', '크게 말한다고 점수가 오르지 않음'),
        ],
      },
      {
        h: g('Time management', '시간 관리'),
        items: [
          N('Use all the time', 'Finishing early = less content', '시간을 꽉 채우기'),
          N('Watch the countdown at 10 seconds left', 'Start your conclusion', '10초 남으면 마무리 문장'),
          N('Other test takers', 'Everyone is on a different question — ignore them', '다른 응시자는 무시'),
        ],
      },
    ],
  },
  {
    week: 12,
    title: g('Final mock exam', '최종 실전 모의고사'),
    chapterTitle: 'Final Check',
    words: [
      W('Speaking 200', 'ˈspiːkɪŋ tuː ˈhʌndrəd', 'top speaking score', '말하기 만점 200'), W('Writing 200', 'ˈraɪtɪŋ tuː ˈhʌndrəd', 'top writing score', '쓰기 만점 200'),
      W('level', 'ˈlevl', 'score band (1–8 / 1–9)', '레벨, 등급'), W('mock exam', 'mɑːk ɪɡˈzæm', 'practice test', '모의고사'),
      W('in one sitting', 'ɪn wʌn ˈsɪtɪŋ', 'all at once', '한 번에', pos.phrase), W('final review', 'ˈfaɪnl rɪˈvjuː', 'last check', '최종 복습'),
    ],
    listen: [
      P('Take the Speaking and Writing tests in one sitting.', '', '말하기와 쓰기를 한 번에 보라.'),
      P('Speaking takes 20 minutes; Writing takes 60.', '', '말하기 20분, 쓰기 60분이다.'),
      P('Each test is scored out of 200.', '', '각 시험은 200점 만점이다.'),
      P('Review your recordings and essays after the test.', '', '시험 후 녹음과 에세이를 복습하라.'),
    ],
    builds: [
      build('Take both tests in one sitting.', '두 시험을 한 번에 보라.', ['Take', 'both tests', 'in one', 'sitting.'], ['two', 'sit']),
      build('Each test is scored out of 200.', '각 시험은 200점 만점이다.', ['Each test', 'is scored', 'out of', '200.'], ['are', 'from']),
    ],
    fillQ: g('Know the test:', '시험을 알아 두세요:'),
    fill: fill(['Speaking:', null, 'minutes · Writing:', null, 'minutes'], ['20', '60'], ['45', '75']),
    bubble: P('This is your final rehearsal!', '', '마지막 리허설이에요!'),
    dialogue: [
      A('How should I do the final mock exam?', '최종 모의고사는 어떻게 봐야 해요?'),
      B('Do Speaking and Writing in one sitting, like the real test.', '실제처럼 말하기와 쓰기를 한 번에 봐요.'),
      A('And afterwards?', '그 후에는요?'),
      B('Listen to your recordings and check your essay with the checklist.', '녹음을 듣고 체크리스트로 에세이를 점검해요.'),
    ],
    q: g('How should A take the final mock exam?', 'A는 최종 모의고사를 어떻게 봐야 하나요?'),
    speaks: [speak(['Take', 'both tests', 'in one sitting.'], '두 시험을 한 번에 보라.'), speak(['Review', 'your recordings', 'and essays.'], '녹음과 에세이를 복습하라.')],
    notes: [
      {
        h: g('Final mock routine', '최종 모의고사 루틴'),
        items: [
          N('Speaking 11 Q · 20 min → Writing 8 Q · 60 min', 'Same order as the real test', '실제 순서대로'),
          N('Use a headset and type on a keyboard', 'Real conditions', '헤드셋·키보드 사용'),
          N('Afterwards', 'Listen, check, and fix your top 3 mistakes', '복습 후 가장 큰 실수 3개 교정'),
        ],
      },
      {
        h: g('Last-day checklist', '마지막 날 체크리스트'),
        items: [
          N('ID · arrive 30 minutes early', 'Test-day basics', '신분증 · 30분 일찍 도착'),
          N('Read your memorized lines once', 'Email & essay templates, Q11 frame', '만능 문장 한 번 읽기'),
        ],
      },
    ],
  },
];
