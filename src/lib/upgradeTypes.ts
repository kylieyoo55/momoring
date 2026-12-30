// Core TypeScript schemas for the Momoring integrated upgrade (Firebase-backed).
export type LangCode = 'zh' | 'ja' | 'en' | 'tr' | 'id';

export type LegacyMemeTemplateId =
  | 'meme_same'
  | 'meme_diff'
  | 'meme_bigger'
  | 'meme_spicy'
  | 'meme_refuse'
  | 'meme_sleepy'
  | 'meme_hungry'
  | 'meme_expensive'
  | 'meme_lost'
  | 'meme_late'
  | 'meme_rain'
  | 'meme_delicious';

export type CatDogMemeId =
  | 'cd_cat_morning'
  | 'cd_dog_sorry'
  | 'cd_cat_thanks'
  | 'cd_cat_nametag'
  | 'cd_dog_cat_students'
  | 'cd_cat_languages'
  | 'cd_cat_iced_coffee'
  | 'cd_dog_hot_tea'
  | 'cd_cat_bread_milk'
  | 'cd_cat_boss_chair'
  | 'cd_dog_phone_who'
  | 'cd_cat_big_house'
  | 'cd_cat_alarm_7am'
  | 'cd_dog_busy_desk'
  | 'cd_cat_sleep_10pm'
  | 'cd_cat_shopping_expensive'
  | 'cd_panda_big_bowl'
  | 'cd_panda_sleepy';

export type MemeTemplateId = LegacyMemeTemplateId | CatDogMemeId;

export type MemeOverlaySymbol = string;

export interface SentenceItem {
  id: string;
  group: 'A' | 'B';
  targetText: string;
  hintText: string; // 병음, 후리가나, 접사 등
  translationEn: string;
  translationKo: string;
  audioStoragePath?: string; // Firebase Storage 캐싱된 Google TTS MP3 경로
  blocks: string[];
  distractors: string[];
  blankTargets: string[];
  acceptedAnswers?: string[]; // 복수 정답 허용
  memeTemplateId?: MemeTemplateId; // 값이 있을 때만 meme_sentence 출제
  memeOverlaySymbol?: MemeOverlaySymbol;
  /** Explicit 1:1 verified meme image asset (required together with `memeTag` for meme quizzes). */
  memeImageUrl?: string | number;
  /** Explicit 1:1 verified meme semantic tag (required together with `memeImageUrl` for meme quizzes). */
  memeTag?: MemeTemplateId;
  /** Optional vocab emoji/icon for vocab_picture questions */
  pictureEmoji?: string;
  /** Optional part-of-speech tag for smart same-POS distractors */
  pos?: string;
  /** Optional IDs of confusable words/sentences (ranked first as distractors) */
  confusableIds?: string[];
  /** Optional explicit HelloChinese-style near-miss sentence distractors */
  confusableTexts?: { target: string; hint?: string; translationKo: string; translationEn: string }[];
  /** Optional literal word-by-word translation shown via toggle in feedback banner */
  literalKo?: string;
  literalEn?: string;
  /** Optional explicit caption override for meme cards */
  memeCaptionKo?: string;
  memeCaptionEn?: string;
}

export type NodeKind =
  | 'learn_a'
  | 'practice_a'
  | 'learn_b'
  | 'practice_b'
  | 'review'
  | 'story';

export type ExerciseType =
  | 'translation_blank'
  | 'vocab_choice'
  | 'vocab_picture'
  | 'listen_blank'
  | 'listen_choice'
  | 'sentence_choice'
  | 'sentence_build'
  | 'matching_pairs'
  | 'true_false'
  | 'audio_match'
  | 'dialogue_reply'
  | 'cloze_inline'
  | 'spot_mistake'
  | 'meme_sentence'
  | 'meme_blank'
  | 'meme_build';

export interface NodeSpec {
  index: number;
  kind: NodeKind;
  icon: 'book' | 'extension-puzzle' | 'chatbubble-ellipses' | 'flash' | 'compass' | 'film';
  sessions: number;
  questionsPerSession: number;
  titleKo: string;
  titleEn: string;
  subKo: string;
  subEn: string;
}

export interface NodeSessionProgress {
  completedSessions: number;
  usedSignatures: string[];
  lastCompletedAt?: string;
}

export type ExamMode = 'full' | 'half';
export type ExamCode = 'HSK' | 'JLPT' | 'TOEIC L&R' | 'TYS' | 'UKBI';

export interface ExamSectionRule {
  id: string;
  nameKo: string;
  nameEn: string;
  skill: 'listening' | 'reading' | 'grammar' | 'vocab';
  durationSecFull: number;
  durationSecHalf: number;
  questionCountFull: number;
  questionCountHalf: number;
  minPassPct?: number; // JLPT 영역별 과락 기준 등
}

export interface ExamRuleConfig {
  code: ExamCode;
  lang: LangCode;
  titleKo: string;
  titleEn: string;
  listeningMaxPlays: (levelIndex: number) => number;
  forceHideHintFromLevel?: number; // e.g. HSK 3급+ (index >= 2) 병음 강제 OFF
  strictSectionOrder: boolean; // e.g. TOEIC LC -> RC 고정
  hasSectionPassFloor: boolean; // JLPT 영역별 과락 체크
  passScorePct: number;
  sections: ExamSectionRule[];
  badgeNoteKo: string;
  badgeNoteEn: string;
}
