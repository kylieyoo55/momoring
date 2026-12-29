// 5-Exam Real Mock Test Engine (HSK, JLPT, TOEIC L&R, TYS, UKBI)
// Enforces exam-specific rules, section timers, listening play caps, OMR metadata, and official grade estimation.
import type { Lang, TL, Unit } from '../content';
import { buildMockTest } from '../mockTests';
import type { ExamCode, ExamMode, ExamRuleConfig, LangCode } from './upgradeTypes';

export type MockQuestionKind =
  | 'photo_ox' // HSK 사진 O·X
  | 'word_order' // HSK 어순 배열
  | 'jlpt_star' // JLPT ★ 문장 배열
  | 'jlpt_instant_3' // JLPT 텍스트 없는 즉시 응답 3지선다
  | 'toeic_part2_audio' // TOEIC Part 2 텍스트 없는 음성 전용
  | 'toeic_part7_split' // TOEIC Part 7 좌우 화면 분할 (지문 + 문제)
  | 'tys_cloze' // TYS 접미사·모음조화 빈칸
  | 'tys_notice' // TYS 실생활 공고문 독해
  | 'ukbi_underline_error' // UKBI Seksi II 밑줄 친 부분 문법·맞춤법 오류 찾기 (EYD/KBBI)
  | 'standard_listen'
  | 'standard_read';

export interface MockQuestion {
  id: string;
  sectionId: string;
  sectionIndex: number;
  kind: MockQuestionKind;
  promptKo: string;
  promptEn: string;
  /** Primary target-language text (hidden for audio-only items!) */
  stemText?: string;
  /** Optional hint (pinyin/furigana); automatically stripped when exam rule forces hint OFF */
  hintText?: string;
  /** Audio text to speak via cached TTS */
  audioText?: string;
  /** Optional reading passage (TOEIC Part 7 split-screen, TYS public notice, UKBI Seksi III) */
  passageTitle?: string;
  passageBody?: string;
  /** Visual icon/caption for HSK photo O·X */
  photoEmoji?: string;
  photoCaptionKo?: string;
  photoCaptionEn?: string;
  /** UKBI Seksi II underlined segments (A/B/C/D) */
  underlinedSentence?: { parts: { label?: string; text: string; underlined?: boolean }[] };
  /** Multiple choice options (3 for JLPT instant, 2 for O/X, 4 for standard) */
  options: { id: string; label: string; text: string; sub?: string }[];
  correctIndex: number;
  explanationKo: string;
  explanationEn: string;
}

export interface BuiltRealMockExam {
  examCode: ExamCode;
  lang: LangCode;
  levelIndex: number;
  levelLabel: string;
  setNum: number;
  mode: ExamMode;
  storageKey: string;
  rule: ExamRuleConfig;
  questions: MockQuestion[];
}

export const EXAM_RULE_CONFIGS: Record<ExamCode, ExamRuleConfig> = {
  HSK: {
    code: 'HSK',
    lang: 'zh',
    titleKo: 'HSK 실전 모의고사',
    titleEn: 'HSK Real Mock Exam',
    listeningMaxPlays: (lvIdx) => (lvIdx <= 2 ? 2 : 1), // 1~3급 2회, 4~6급+ 1회
    forceHideHintFromLevel: 2, // 3급+ (index >= 2) 병음 강제 OFF
    strictSectionOrder: true,
    hasSectionPassFloor: false,
    passScorePct: 60,
    badgeNoteKo: '1~3급 듣기 2회 · 4~6급 1회 · 3급+ 병음 강제 OFF · 사진 O·X & 어순 배열',
    badgeNoteEn: 'Lvl 1–3: 2 plays, Lvl 4–6: 1 play · Pinyin forced OFF from Lvl 3+ · Photo T/F & Word Order',
    sections: [
      { id: 'hsk_lc', nameKo: '듣기 (听力)', nameEn: 'Listening (听力)', skill: 'listening', durationSecFull: 1500, durationSecHalf: 720, questionCountFull: 8, questionCountHalf: 5 },
      { id: 'hsk_rc', nameKo: '독해·어순 (阅读·书写)', nameEn: 'Reading & Order (阅读·书写)', skill: 'reading', durationSecFull: 1800, durationSecHalf: 900, questionCountFull: 8, questionCountHalf: 5 },
    ],
  },
  JLPT: {
    code: 'JLPT',
    lang: 'ja',
    titleKo: 'JLPT 실전 모의고사',
    titleEn: 'JLPT Real Mock Exam',
    listeningMaxPlays: () => 1, // 청해 단 1회 재생 (재재생 불가!)
    strictSectionOrder: false,
    hasSectionPassFloor: true, // 영역별 과락 체크 (각 영역 최소 32%)
    passScorePct: 55,
    badgeNoteKo: '청해 단 1회 재생(재재생 불가) · 영역별 과락 체크 · 별표(★) & 즉시 응답(3지선다)',
    badgeNoteEn: 'Listening 1 play only (no replay) · Section pass-floor check · Star (★) & 3-choice Instant Response',
    sections: [
      { id: 'jlpt_lang', nameKo: '언어지식·독해 (文字·語彙·文法)', nameEn: 'Language & Reading', skill: 'grammar', durationSecFull: 2400, durationSecHalf: 900, questionCountFull: 8, questionCountHalf: 5, minPassPct: 32 },
      { id: 'jlpt_lc', nameKo: '청해 (聴解 · 1회 재생)', nameEn: 'Listening (1 play only)', skill: 'listening', durationSecFull: 1800, durationSecHalf: 600, questionCountFull: 6, questionCountHalf: 4, minPassPct: 32 },
    ],
  },
  'TOEIC L&R': {
    code: 'TOEIC L&R',
    lang: 'en',
    titleKo: 'TOEIC L&R 실전 모의고사',
    titleEn: 'TOEIC L&R Real Mock Exam',
    listeningMaxPlays: () => 1,
    strictSectionOrder: true, // LC -> RC 고정 흐름
    hasSectionPassFloor: false,
    passScorePct: 60,
    badgeNoteKo: 'LC → RC 고정 흐름 · Part 2 텍스트 없는 음성 전용 · Part 7 좌우 화면 분할',
    badgeNoteEn: 'Fixed LC → RC flow · Part 2 audio-only · Part 7 split-screen passage + question',
    sections: [
      { id: 'toeic_lc', nameKo: 'LC Listening (Part 1–4)', nameEn: 'LC Listening (Part 1–4)', skill: 'listening', durationSecFull: 2700, durationSecHalf: 900, questionCountFull: 8, questionCountHalf: 5 },
      { id: 'toeic_rc', nameKo: 'RC Reading (Part 5–7)', nameEn: 'RC Reading (Part 5–7)', skill: 'reading', durationSecFull: 4500, durationSecHalf: 1200, questionCountFull: 8, questionCountHalf: 5 },
    ],
  },
  TYS: {
    code: 'TYS',
    lang: 'tr',
    titleKo: 'TYS 실전 모의고사',
    titleEn: 'TYS Real Mock Exam',
    listeningMaxPlays: () => 2,
    strictSectionOrder: true,
    hasSectionPassFloor: true,
    passScorePct: 55,
    badgeNoteKo: '읽기(Okuma)·듣기(Dinleme) 영역별 타이머 · 접미사/모음조화 Cloze · 실생활 공고문',
    badgeNoteEn: 'Okuma & Dinleme section timers · Suffix & Vowel Harmony Cloze · Real Public Notices',
    sections: [
      { id: 'tys_okuma', nameKo: 'Okuma (읽기 · Cloze & 공고문)', nameEn: 'Okuma (Reading & Cloze)', skill: 'reading', durationSecFull: 3600, durationSecHalf: 1080, questionCountFull: 8, questionCountHalf: 5, minPassPct: 40 },
      { id: 'tys_dinleme', nameKo: 'Dinleme (듣기)', nameEn: 'Dinleme (Listening)', skill: 'listening', durationSecFull: 2700, durationSecHalf: 720, questionCountFull: 6, questionCountHalf: 4, minPassPct: 40 },
    ],
  },
  UKBI: {
    code: 'UKBI',
    lang: 'id',
    titleKo: 'UKBI 실전 모의고사',
    titleEn: 'UKBI Real Mock Exam',
    listeningMaxPlays: () => 1,
    strictSectionOrder: true,
    hasSectionPassFloor: false,
    passScorePct: 60,
    badgeNoteKo: 'Seksi I(듣기) · Seksi II(EYD/KBBI 밑줄 오류 찾기) · Seksi III(독해)',
    badgeNoteEn: 'Seksi I (Listening) · Seksi II (EYD/KBBI Underlined Error) · Seksi III (Reading)',
    sections: [
      { id: 'ukbi_s1', nameKo: 'Seksi I · Mendengarkan (듣기)', nameEn: 'Seksi I · Listening', skill: 'listening', durationSecFull: 1800, durationSecHalf: 600, questionCountFull: 5, questionCountHalf: 3 },
      { id: 'ukbi_s2', nameKo: 'Seksi II · Merespons Kaidah (문법·맞춤법)', nameEn: 'Seksi II · EYD/KBBI Grammar', skill: 'grammar', durationSecFull: 1500, durationSecHalf: 600, questionCountFull: 5, questionCountHalf: 3 },
      { id: 'ukbi_s3', nameKo: 'Seksi III · Membaca (독해)', nameEn: 'Seksi III · Reading', skill: 'reading', durationSecFull: 2400, durationSecHalf: 720, questionCountFull: 5, questionCountHalf: 3 },
    ],
  },
};

export function examCodeForLang(tl: TL | null, exam?: string | null): ExamCode {
  if (tl === 'ja') return 'JLPT';
  if (tl === 'en') return 'TOEIC L&R';
  if (tl === 'tr') return 'TYS';
  if (tl === 'id') return 'UKBI';
  if (exam && exam in EXAM_RULE_CONFIGS) return exam as ExamCode;
  return 'HSK';
}

/** Curated signature exam-specific items that showcase each of the 5 exams' authentic formats. */
function signatureExamItems(code: ExamCode, hideHint: boolean): MockQuestion[] {
  switch (code) {
    case 'HSK':
      return [
        {
          id: 'hsk-sig-ox-1',
          sectionId: 'hsk_lc',
          sectionIndex: 0,
          kind: 'photo_ox',
          promptKo: '사진과 들려주는 문장이 일치하면 O, 다르면 X를 고르세요.',
          promptEn: 'Listen and decide whether the audio matches the photo (O / X).',
          audioText: '他正在图书馆看书。',
          hintText: hideHint ? undefined : 'Tā zhèngzài túshūguǎn kànshū.',
          photoEmoji: '📚🏛️',
          photoCaptionKo: '도서관에서 책을 읽는 학생',
          photoCaptionEn: 'Student reading a book at the library',
          options: [
            { id: 'o', label: 'O', text: '✓ 일치해요 (True)' },
            { id: 'x', label: 'X', text: '✕ 달라요 (False)' },
          ],
          correctIndex: 0,
          explanationKo: '"他正在图书馆看书"는 도서관에서 책을 읽고 있다는 뜻으로 사진과 일치합니다.',
          explanationEn: '"He is reading in the library" matches the photo.',
        },
        {
          id: 'hsk-sig-ox-2',
          sectionId: 'hsk_lc',
          sectionIndex: 0,
          kind: 'photo_ox',
          promptKo: '사진과 들려주는 문장이 일치하면 O, 다르면 X를 고르세요.',
          promptEn: 'Listen and decide whether the audio matches the photo (O / X).',
          audioText: '今天外面下大雨了。',
          hintText: hideHint ? undefined : 'Jīntiān wàimiàn xià dàyǔ le.',
          photoEmoji: '☀️🏖️',
          photoCaptionKo: '화창하게 맑은 해변',
          photoCaptionEn: 'Sunny beach with clear skies',
          options: [
            { id: 'o', label: 'O', text: '✓ 일치해요 (True)' },
            { id: 'x', label: 'X', text: '✕ 달라요 (False)' },
          ],
          correctIndex: 1,
          explanationKo: '음성은 "오늘 밖에 큰비가 내린다"이므로 화창한 해변 사진과 다릅니다 (X).',
          explanationEn: 'Audio says it is raining heavily outside, contradicting the sunny beach (X).',
        },
        {
          id: 'hsk-sig-order-1',
          sectionId: 'hsk_rc',
          sectionIndex: 1,
          kind: 'word_order',
          promptKo: '주어진 단어를 올바른 중국어 어순(书写)으로 배열한 문장을 고르세요.',
          promptEn: 'Choose the sentence with the correct Chinese word order.',
          stemText: '[ 已经 / 作业 / 写完了 / 我 / 把 ]',
          hintText: hideHint ? undefined : '把자문: 주어 + 已经 + 把 + 목적어 + 동사+결과보어',
          options: [
            { id: 'a', label: 'A', text: '我已经把作业写完了。' },
            { id: 'b', label: 'B', text: '我把已经作业写完了。' },
            { id: 'c', label: 'C', text: '把作业我已经写完了。' },
            { id: 'd', label: 'D', text: '我已经写完了把作业。' },
          ],
          correctIndex: 0,
          explanationKo: '부사 已经은 把 앞에 위치합니다: 我已经把作业写完了。',
          explanationEn: 'The adverb 已经 precedes 把: 我已经把作业写完了。',
        },
      ];
    case 'JLPT':
      return [
        {
          id: 'jlpt-sig-star-1',
          sectionId: 'jlpt_lang',
          sectionIndex: 0,
          kind: 'jlpt_star',
          promptKo: '★ 자리에 들어갈 가장 알맞은 말을 고르세요. (JLPT 문장 배열)',
          promptEn: 'Choose the word that belongs in the ★ slot.',
          stemText: 'きのう 買った ＿＿＿  ＿＿＿  ★  ＿＿＿  とても おいしかったです。',
          hintText: '배열 조각: ① ケーキ ② 駅の前で ③ は ④ 店の',
          options: [
            { id: 'a', label: '1', text: 'ケーキ' },
            { id: 'b', label: '2', text: '駅の前で' },
            { id: 'c', label: '3', text: 'は' },
            { id: 'd', label: '4', text: '店の' },
          ],
          correctIndex: 0,
          explanationKo: '올바른 순서: きのう [駅の前で] [店の] [★ケーキ] [は] とても おいしかったです。',
          explanationEn: 'Correct order places ケーキ in the ★ slot before the topic particle は.',
        },
        {
          id: 'jlpt-sig-instant-1',
          sectionId: 'jlpt_lc',
          sectionIndex: 1,
          kind: 'jlpt_instant_3',
          promptKo: '[즉시 응답 · 텍스트 없음] 음성을 한 번만 듣고 가장 자연스러운 대답(3지선다)을 고르세요.',
          promptEn: '[Immediate Response · Audio only] Listen once and choose the best reply (3 choices).',
          audioText: 'すみません、この 席、あいて いますか。',
          options: [
            { id: 'a', label: '1', text: 'はい、どうぞ おすわり ください。' },
            { id: 'b', label: '2', text: 'いいえ、きのう 食べました。' },
            { id: 'c', label: '3', text: 'ありがとうございます、行きます。' },
          ],
          correctIndex: 0,
          explanationKo: '"실례합니다, 이 자리 비어 있나요?" → "네, 앉으세요(はい、どうぞ おすわり ください)"가 자연스럽습니다.',
          explanationEn: '"Excuse me, is this seat free?" → "Yes, please go ahead and sit down."',
        },
        {
          id: 'jlpt-sig-instant-2',
          sectionId: 'jlpt_lc',
          sectionIndex: 1,
          kind: 'jlpt_instant_3',
          promptKo: '[즉시 응답 · 텍스트 없음] 음성을 한 번만 듣고 가장 자연스러운 대답(3지선다)을 고르세요.',
          promptEn: '[Immediate Response · Audio only] Listen once and choose the best reply (3 choices).',
          audioText: '会議の 資料、もう コピー しましたか。',
          options: [
            { id: 'a', label: '1', text: 'はい、今 終わった ところです。' },
            { id: 'b', label: '2', text: 'いいえ、明日は 雨です。' },
            { id: 'c', label: '3', text: 'コーヒーを 二つ お願いします。' },
          ],
          correctIndex: 0,
          explanationKo: '"회의 자료 벌써 복사했나요?" → "네, 방금 막 끝났습니다."',
          explanationEn: '"Did you copy the meeting handouts?" → "Yes, I just finished."',
        },
      ];
    case 'TOEIC L&R':
      return [
        {
          id: 'toeic-sig-p2-1',
          sectionId: 'toeic_lc',
          sectionIndex: 0,
          kind: 'toeic_part2_audio',
          promptKo: '[Part 2 · 음성 전용] 질문을 듣고 가장 적절한 응답을 고르세요. (질문 텍스트 비공개)',
          promptEn: '[Part 2 · Audio Only] Listen to the question and select the best response.',
          audioText: 'Where will the quarterly budget review be held this Friday?',
          options: [
            { id: 'a', label: 'A', text: '(A) In Conference Room B on the fourth floor.' },
            { id: 'b', label: 'B', text: '(B) Yes, I reviewed the budget yesterday.' },
            { id: 'c', label: 'C', text: '(C) Around three hundred dollars.' },
          ],
          correctIndex: 0,
          explanationKo: 'Where 의문문이므로 장소를 답하는 (A) In Conference Room B가 정답입니다.',
          explanationEn: 'A "Where" question requires a location: (A) In Conference Room B.',
        },
        {
          id: 'toeic-sig-p2-2',
          sectionId: 'toeic_lc',
          sectionIndex: 0,
          kind: 'toeic_part2_audio',
          promptKo: '[Part 2 · 음성 전용] 질문을 듣고 가장 적절한 응답을 고르세요. (질문 텍스트 비공개)',
          promptEn: '[Part 2 · Audio Only] Listen to the question and select the best response.',
          audioText: 'Who is responsible for updating the client onboarding schedule?',
          options: [
            { id: 'a', label: 'A', text: '(A) Next Tuesday afternoon.' },
            { id: 'b', label: 'B', text: '(B) Mina from the operations team handles that.' },
            { id: 'c', label: 'C', text: '(C) The software update is complete.' },
          ],
          correctIndex: 1,
          explanationKo: 'Who 질문에 담당자를 답한 (B) Mina from the operations team이 정답입니다.',
          explanationEn: '"Who" asks for a person: (B) Mina from the operations team.',
        },
        {
          id: 'toeic-sig-p7-1',
          sectionId: 'toeic_rc',
          sectionIndex: 1,
          kind: 'toeic_part7_split',
          promptKo: '[Part 7 · 화면 분할 독해] 왼쪽/상단 이메일 지문을 읽고 질문에 답하세요.',
          promptEn: '[Part 7 · Split Reading] Read the email and answer the question.',
          passageTitle: 'MEMO · Office Renovation Notice (Oct 14)',
          passageBody:
            'To: All Seoul Branch Staff\nFrom: Facilities Management\nDate: October 14\n\nPlease be advised that the 5th-floor cafeteria will be closed for equipment upgrades from Monday, October 19, through Wednesday, October 21. During this three-day period, complimentary lunch vouchers will be distributed at the reception desk starting at 11:30 A.M. each day. Normal cafeteria service will resume on Thursday at 8:00 A.M.',
          stemText: 'Where can employees pick up their complimentary lunch vouchers?',
          options: [
            { id: 'a', label: 'A', text: 'Inside the 5th-floor cafeteria' },
            { id: 'b', label: 'B', text: 'At the reception desk' },
            { id: 'c', label: 'C', text: 'In the Facilities Management office' },
            { id: 'd', label: 'D', text: 'On the company intranet portal' },
          ],
          correctIndex: 1,
          explanationKo: '지문에 "distributed at the reception desk starting at 11:30 A.M."이라고 명시되어 있습니다.',
          explanationEn: 'The memo states vouchers are distributed at the reception desk.',
        },
      ];
    case 'TYS':
      return [
        {
          id: 'tys-sig-cloze-1',
          sectionId: 'tys_okuma',
          sectionIndex: 0,
          kind: 'tys_cloze',
          promptKo: '[TYS Cloze Test] 튀르키예어 모음조화·접미사 규칙에 맞는 빈칸 어미를 고르세요.',
          promptEn: '[TYS Cloze Test] Choose the suffix that follows Turkish vowel harmony.',
          stemText: 'Yarın sabah İstanbul\'___ erken saatte uçağım var.',
          hintText: 'İstanbul 마지막 모음은 후설 모음 "u" → 탈격(-dan/-den/-tan/-ten) 적용',
          options: [
            { id: 'a', label: 'A', text: "İstanbul'dan" },
            { id: 'b', label: 'B', text: "İstanbul'den" },
            { id: 'c', label: 'C', text: "İstanbul'ten" },
            { id: 'd', label: 'D', text: "İstanbul'tan" },
          ],
          correctIndex: 0,
          explanationKo: 'İstanbul의 마지막 모음 u는 후설 모음이고 끝 자음 l은 유성음이므로 -dan이 붙습니다.',
          explanationEn: 'Back vowel "u" + voiced consonant "l" takes -dan (İstanbul\'dan).',
        },
        {
          id: 'tys-sig-notice-1',
          sectionId: 'tys_okuma',
          sectionIndex: 0,
          kind: 'tys_notice',
          promptKo: '[TYS 실생활 공고문 독해] 아래 도서관 안내문을 읽고 맞는 내용을 고르세요.',
          promptEn: '[TYS Public Notice] Read the library notice and choose the true statement.',
          passageTitle: 'DUYURU · Şehir Kütüphanesi Çalışma Saatleri',
          passageBody:
            'Sayın okuyucular,\nKütüphanemiz hafta içi 09.00–21.00 saatleri arasında açıktır. Cumartesi günleri 10.00–17.00 arası hizmet verilmektedir. Pazar günleri ve resmî tatillerde kütüphane kapalıdır. Kitap ödünç alma süresi 15 gündür.',
          stemText: 'Bu duyuruya göre kütüphane ile ilgili hangisi doğrudur?',
          options: [
            { id: 'a', label: 'A', text: 'Pazar günleri saat 10.00’da açılır.' },
            { id: 'b', label: 'B', text: 'Hafta içi akşam 21.00’e kadar açıktır.' },
            { id: 'c', label: 'C', text: 'Kitaplar en fazla 7 gün ödünç alınabilir.' },
            { id: 'd', label: 'D', text: 'Cumartesi günleri tamamen kapalıdır.' },
          ],
          correctIndex: 1,
          explanationKo: '공고문에 "평일(hafta içi) 09.00–21.00 개관"이라고 적혀 있습니다.',
          explanationEn: 'The notice states the library is open until 21:00 on weekdays.',
        },
      ];
    case 'UKBI':
      return [
        {
          id: 'ukbi-sig-s2-1',
          sectionId: 'ukbi_s2',
          sectionIndex: 1,
          kind: 'ukbi_underline_error',
          promptKo: '[Seksi II · Merespons Kaidah] EYD/KBBI 표준어 기준으로 밑줄 친 부분 중 틀린 곳을 고르세요.',
          promptEn: '[Seksi II · EYD/KBBI Standard] Identify the underlined segment with a grammar or spelling error.',
          underlinedSentence: {
            parts: [
              { label: 'A', text: 'Para peserta', underlined: true },
              { text: ' ' },
              { label: 'B', text: 'harus', underlined: true },
              { text: ' ' },
              { label: 'C', text: 'merubah', underlined: true },
              { text: ' jadwal ' },
              { label: 'D', text: 'sebelum rapat dimulai.', underlined: true },
            ],
          },
          options: [
            { id: 'a', label: 'A', text: 'Para peserta' },
            { id: 'b', label: 'B', text: 'harus' },
            { id: 'c', label: 'C', text: 'merubah  (→ mengubah)' },
            { id: 'd', label: 'D', text: 'sebelum rapat dimulai' },
          ],
          correctIndex: 2,
          explanationKo: '어근은 ubah이므로 KBBI 표준어 접두사 결합형은 merubah가 아니라 "mengubah"입니다.',
          explanationEn: 'Under KBBI standard rules, meN- + ubah = "mengubah" (not "merubah").',
        },
        {
          id: 'ukbi-sig-s2-2',
          sectionId: 'ukbi_s2',
          sectionIndex: 1,
          kind: 'ukbi_underline_error',
          promptKo: '[Seksi II · Merespons Kaidah] EYD V 표기법 기준으로 밑줄 친 부분 중 틀린 곳을 고르세요.',
          promptEn: '[Seksi II · EYD V Spelling] Find the underlined spelling mistake.',
          underlinedSentence: {
            parts: [
              { text: 'Laporan tersebut ' },
              { label: 'A', text: 'sudah diserahkan', underlined: true },
              { text: ' ' },
              { label: 'B', text: 'di kantor', underlined: true },
              { text: ' ' },
              { label: 'C', text: 'sekedar', underlined: true },
              { text: ' untuk ' },
              { label: 'D', text: 'pemeriksaan awal.', underlined: true },
            ],
          },
          options: [
            { id: 'a', label: 'A', text: 'sudah diserahkan' },
            { id: 'b', label: 'B', text: 'di kantor' },
            { id: 'c', label: 'C', text: 'sekedar  (→ sekadar)' },
            { id: 'd', label: 'D', text: 'pemeriksaan awal' },
          ],
          correctIndex: 2,
          explanationKo: 'KBBI 표준 표기는 sekedar가 아니라 "sekadar"입니다.',
          explanationEn: 'The KBBI standard spelling is "sekadar", not "sekedar".',
        },
      ];
  }
}

/** Builds a full or half real mock exam combining authentic signature questions + level-matched course pool. */
export function buildRealMockExam({
  tl,
  exam,
  levelIndex,
  setNum,
  mode,
  fallbackUnits,
  fallbackLang,
  nl,
}: {
  tl: TL | null;
  exam?: string | null;
  levelIndex: number;
  setNum: number;
  mode: ExamMode;
  fallbackUnits: Unit[] | null;
  fallbackLang: Lang;
  nl: 'ko' | 'en';
}): BuiltRealMockExam {
  const code = examCodeForLang(tl, exam);
  const rule = EXAM_RULE_CONFIGS[code];
  const hideHint = rule.forceHideHintFromLevel !== undefined && levelIndex >= rule.forceHideHintFromLevel;

  const baseMock = buildMockTest(tl, levelIndex, setNum, fallbackUnits, fallbackLang, exam);
  const units = baseMock.units;
  const sigItems = signatureExamItems(code, hideHint);

  const questions: MockQuestion[] = [];

  rule.sections.forEach((sec, secIdx) => {
    const targetCount = mode === 'full' ? sec.questionCountFull : sec.questionCountHalf;
    const secSigs = sigItems.filter((x) => x.sectionId === sec.id);
    const secQuestions: MockQuestion[] = [...secSigs.slice(0, targetCount)];

    let cursor = secIdx * 3;
    let safety = 0;
    while (secQuestions.length < targetCount && safety < 40) {
      safety++;
      const ex = baseMock.items[cursor % baseMock.items.length];
      cursor++;
      const unit: Lang = ex?.u !== undefined && units?.[ex.u] ? { ...fallbackLang, ...units[ex.u] } : fallbackLang;

      if (sec.skill === 'listening') {
        const aIdx = ex.k === 'listen' ? ex.a : cursor % Math.max(1, unit.listen.length);
        const listenItem = unit.listen[aIdx];
        if (listenItem) {
          const optCount = code === 'JLPT' ? 3 : 4;
          const otherList = unit.listen.filter((_, idx) => idx !== aIdx);
          const distractors = otherList.slice(0, optCount - 1);
          const allListen = [listenItem, ...distractors];
          // Pad if unit.listen had fewer items than optCount
          let padIdx = 0;
          while (allListen.length < optCount && fallbackLang.listen.length > 0) {
            const cand = fallbackLang.listen[padIdx % fallbackLang.listen.length];
            padIdx++;
            if (!allListen.some((x) => x.m.en === cand.m.en)) allListen.push(cand);
            else if (padIdx > fallbackLang.listen.length) break;
          }
          const rot = (setNum + secQuestions.length) % Math.max(1, allListen.length);
          const rotated = [...allListen.slice(rot), ...allListen.slice(0, rot)];
          const correctIndex = Math.max(0, rotated.findIndex((x) => x.t === listenItem.t && x.m.en === listenItem.m.en));
          secQuestions.push({
            id: `${sec.id}-q${secQuestions.length + 1}`,
            sectionId: sec.id,
            sectionIndex: secIdx,
            kind: code === 'TOEIC L&R' ? 'toeic_part2_audio' : code === 'JLPT' ? 'jlpt_instant_3' : 'standard_listen',
            promptKo:
              code === 'JLPT'
                ? '청해 음성을 듣고 가장 알맞은 뜻/응답을 고르세요. (1회 재생)'
                : code === 'TOEIC L&R'
                  ? 'LC 음성을 듣고 알맞은 응답을 고르세요.'
                  : '듣고 가장 알맞은 뜻을 고르세요.',
            promptEn:
              code === 'JLPT'
                ? 'Listen once and choose the correct answer.'
                : 'Listen carefully and choose the correct answer.',
            audioText: listenItem.t,
            hintText: hideHint ? undefined : listenItem.r || undefined,
            options: rotated.map((item, idx) => ({
              id: `opt-${idx}`,
              label: String.fromCharCode(65 + idx),
              text: item.m[nl],
            })),
            correctIndex,
            explanationKo: `${listenItem.t} → ${listenItem.m.ko}`,
            explanationEn: `${listenItem.t} → ${listenItem.m.en}`,
          });
          continue;
        }
      }

      // Reading / Grammar / Vocab item from real course unit
      const wIdx = ex.k === 'word' ? ex.w : cursor % Math.max(1, unit.words.length);
      const word = unit.words[wIdx] ?? fallbackLang.words[0];
      const distractors = unit.words
        .filter((_, idx) => idx !== wIdx)
        .slice(0, 3);
      const allOpts = [word, ...distractors];
      const rot = (setNum + secQuestions.length) % allOpts.length;
      const rotated = [...allOpts.slice(rot), ...allOpts.slice(0, rot)];
      const correctIndex = rotated.findIndex((x) => x.t === word.t);

      secQuestions.push({
        id: `${sec.id}-q${secQuestions.length + 1}`,
        sectionId: sec.id,
        sectionIndex: secIdx,
        kind: 'standard_read',
        promptKo: '다음 표현의 가장 정확한 의미를 고르세요.',
        promptEn: 'Choose the most accurate meaning of the expression below.',
        stemText: word.t,
        hintText: hideHint ? undefined : word.r || undefined,
        options: rotated.map((o, idx) => ({
          id: `opt-${idx}`,
          label: String.fromCharCode(65 + idx),
          text: o.m[nl],
        })),
        correctIndex: Math.max(0, correctIndex),
        explanationKo: `${word.t}${word.r && !hideHint ? ` (${word.r})` : ''} = ${word.m.ko}`,
        explanationEn: `${word.t}${word.r && !hideHint ? ` (${word.r})` : ''} = ${word.m.en}`,
      });
    }

    questions.push(...secQuestions);
  });

  return {
    examCode: code,
    lang: rule.lang,
    levelIndex,
    levelLabel: baseMock.label,
    setNum,
    mode,
    storageKey: `${baseMock.key}:${mode}`,
    rule,
    questions,
  };
}

/** Computes official-style exam report (pass/fail, estimated grade/score, JLPT section floor check). */
export function evaluateRealMockExam(
  exam: BuiltRealMockExam,
  answers: Record<string, number>,
): {
  totalCorrect: number;
  totalQuestions: number;
  overallPct: number;
  passed: boolean;
  failedSectionFloor: boolean;
  estimatedGradeKo: string;
  estimatedGradeEn: string;
  sectionResults: {
    sectionId: string;
    nameKo: string;
    nameEn: string;
    correct: number;
    total: number;
    pct: number;
    floorFailed: boolean;
  }[];
  wrongQuestionIds: string[];
} {
  const wrongQuestionIds: string[] = [];
  let totalCorrect = 0;

  const sectionResults = exam.rule.sections.map((sec) => {
    const qs = exam.questions.filter((q) => q.sectionId === sec.id);
    let correct = 0;
    qs.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correct++;
        totalCorrect++;
      } else {
        wrongQuestionIds.push(q.id);
      }
    });
    const pct = qs.length ? Math.round((correct / qs.length) * 100) : 100;
    const floorFailed = !!exam.rule.hasSectionPassFloor && sec.minPassPct !== undefined && pct < sec.minPassPct;
    return {
      sectionId: sec.id,
      nameKo: sec.nameKo,
      nameEn: sec.nameEn,
      correct,
      total: qs.length,
      pct,
      floorFailed,
    };
  });

  const totalQuestions = exam.questions.length;
  const overallPct = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const failedSectionFloor = sectionResults.some((s) => s.floorFailed);
  const passed = overallPct >= exam.rule.passScorePct && !failedSectionFloor;

  let estimatedGradeKo = passed ? `${exam.levelLabel} 합격권` : `${exam.levelLabel} 불합격 (보완 필요)`;
  let estimatedGradeEn = passed ? `${exam.levelLabel} Pass` : `${exam.levelLabel} Needs Review`;

  if (exam.examCode === 'TOEIC L&R') {
    const estScore = Math.min(990, Math.max(200, Math.round((overallPct / 100) * 990 / 5) * 5));
    estimatedGradeKo = `예상 TOEIC ${estScore}점 / 990점`;
    estimatedGradeEn = `Est. TOEIC ${estScore} / 990`;
  } else if (exam.examCode === 'UKBI') {
    const predikat =
      overallPct >= 90 ? 'Istimewa (1등급)' : overallPct >= 80 ? 'Sangat Unggul (2등급)' : overallPct >= 70 ? 'Unggul (3등급)' : overallPct >= 60 ? 'Madya (4등급)' : 'Semenjana (5등급)';
    estimatedGradeKo = `UKBI 예상 등급: ${predikat}`;
    estimatedGradeEn = `Est. UKBI: ${predikat}`;
  } else if (exam.examCode === 'TYS') {
    const cefr = overallPct >= 85 ? 'C1' : overallPct >= 70 ? 'B2' : overallPct >= 55 ? 'B1' : 'A2';
    estimatedGradeKo = `TYS 예상 등급: ${cefr} ${passed ? '(합격)' : '(미달)'}`;
    estimatedGradeEn = `Est. TYS: ${cefr} ${passed ? '(Pass)' : '(Below Pass)'}`;
  } else if (exam.examCode === 'JLPT' && failedSectionFloor) {
    estimatedGradeKo = `${exam.levelLabel} 영역 과락 (불합격)`;
    estimatedGradeEn = `${exam.levelLabel} Section Floor Failed`;
  }

  return {
    totalCorrect,
    totalQuestions,
    overallPct,
    passed,
    failedSectionFloor,
    estimatedGradeKo,
    estimatedGradeEn,
    sectionResults,
    wrongQuestionIds,
  };
}
