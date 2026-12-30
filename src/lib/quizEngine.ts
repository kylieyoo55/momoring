// Zero-Duplication & Retention Quiz Engine for Momoring's 6-Node Roadmap.
// - Enforces `${itemId}::${exerciseType}` unique signatures + Shuffle Bag + `usedInNode` filtering across sessions.
// - Never schedules two identical exercise types consecutively.
// - Strict meme guardrail: `meme_sentence` is ONLY generated when `item.memeTemplateId` exists; otherwise falls back to `listen_blank` or `translation_blank`.
// - Supports `acceptedAnswers` ("Another possible answer") checking.
import { LANGS, type NL } from '../content';
import { daysOfWeek, packOf, tokSpeech, wordSpeech, type PWord, type Pack } from '../daily';
import { MEME_SENTENCES, canRenderAsMeme } from './memeLibrary';
import { nodeSpecAt } from './nodeRoadmap';
import { shuffle } from './shuffle';
import type { ExerciseType, LangCode, NodeKind, SentenceItem } from './upgradeTypes';

export const MEME_EXERCISE_TYPES = ['meme_sentence', 'meme_blank', 'meme_build'] as const;

export function isMemeExerciseType(t: ExerciseType): boolean {
  return t === 'meme_sentence' || t === 'meme_blank' || t === 'meme_build';
}

export type MemeBlankSegment =
  | { kind: 'text'; text: string }
  | { kind: 'blank'; slotIndex: number; answer: string };

export interface QuizQuestion {
  signature: string; // `${itemId}::${exerciseType}`
  type: ExerciseType;
  item: SentenceItem;
  xp: number;
  /** Multiple-choice options for vocab_choice, vocab_picture, sentence_choice, meme_sentence */
  options?: { id: string; text: string; sub?: string; emoji?: string; correct: boolean }[];
  /** Blank-fill data for translation_blank, listen_blank & meme_blank */
  blankPromptParts?: string[]; // text chunks split around blanks
  blankAnswers?: string[]; // target answers for each blank slot
  blankPool?: string[]; // shuffled blocks (targets + distractors)
  /** Inline middle-blank segments for meme_blank */
  memeBlankSegments?: MemeBlankSegment[];
  /** Ordered target blocks & shuffled pool for meme_build */
  buildBlocks?: string[];
  buildPool?: string[];
  /** 5 pairs for matching_pairs */
  matchPairs?: { id: string; target: string; hint: string; meaningKo: string; meaningEn: string }[];
  /** True when re-queued at the end of a session as PREVIOUS MISTAKE */
  isPreviousMistake?: boolean;
}

export interface GrammarMiniCard {
  titleKo: string;
  titleEn: string;
  bodyKo: string;
  bodyEn: string;
  examples: { target: string; hint: string; meaningKo: string; meaningEn: string }[];
  vocabPreview?: { target: string; hint: string; meaningKo: string; meaningEn: string }[];
}

export interface BuiltNodeSession {
  nodeKind: NodeKind;
  week: number;
  sessionNumber: number; // 1-indexed (e.g. 1 of 2)
  totalSessions: number;
  grammarCard: GrammarMiniCard | null;
  questions: QuizQuestion[];
  newSignatures: string[];
}

/** Normalize answers for fair comparison across CJK, Turkish, Indonesian, and English. */
export function normalizeAnswer(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[.,?!。，？！、;:'"“”‘’()（）\[\]\s]+/g, ' ')
    .trim();
}

export function normalizeCompact(text: string): string {
  return normalizeAnswer(text).replace(/\s+/g, '');
}

/**
 * Sanitizes pronunciation/reading hints shown during quizzes and tests.
 * - Never shows Korean Hangul transliterations (e.g. `케밥`, `커피`, `소파`) during quizzes.
 * - Never shows hints for en/tr/id word quizzes (they spoil loanwords & cognates).
 * - Never shows hints that match or substantially overlap any answer/option text.
 */
export function safeQuizHint(
  hint: string | undefined | null,
  lang: string,
  answerTexts: (string | undefined | null)[] = [],
  isWordQuiz = false,
): string | undefined {
  const h = hint?.trim();
  if (!h) return undefined;
  if (isWordQuiz && (lang === 'en' || lang === 'tr' || lang === 'id')) return undefined;
  if (/[가-힣]/.test(h)) return undefined;
  const hNorm = normalizeCompact(h);
  if (!hNorm) return undefined;
  for (const ans of answerTexts) {
    if (!ans) continue;
    const aNorm = normalizeCompact(ans);
    if (!aNorm) continue;
    if (
      hNorm === aNorm ||
      (hNorm.length >= 2 && aNorm.includes(hNorm)) ||
      (aNorm.length >= 2 && hNorm.includes(aNorm))
    ) {
      return undefined;
    }
  }
  return h;
}

/** Checks primary answer + `acceptedAnswers[]` and flags when an alternative accepted answer matched. */
export function evaluateAcceptedAnswer(
  userInput: string,
  primaryTarget: string,
  acceptedAnswers?: string[],
): { ok: boolean; matchedAlternate?: string } {
  const uNorm = normalizeAnswer(userInput);
  const uCompact = normalizeCompact(userInput);
  if (!uNorm) return { ok: false };

  const pNorm = normalizeAnswer(primaryTarget);
  const pCompact = normalizeCompact(primaryTarget);
  if (uNorm === pNorm || uCompact === pCompact) {
    return { ok: true };
  }

  for (const alt of acceptedAnswers ?? []) {
    const aNorm = normalizeAnswer(alt);
    const aCompact = normalizeCompact(alt);
    if (uNorm === aNorm || uCompact === aCompact) {
      return { ok: true, matchedAlternate: primaryTarget };
    }
  }
  return { ok: false };
}

/** Splits a phrase into natural word blocks for blank exercises. */
function tokenizeForBlocks(text: string, lang: LangCode): string[] {
  const clean = text.replace(/[。，？！?!.,]+$/g, '').trim();
  if (lang === 'zh' || lang === 'ja') {
    const bySpace = clean.split(/\s+/).filter(Boolean);
    if (bySpace.length >= 3) return bySpace;
    const chars = [...clean.replace(/\s+/g, '')];
    const chunks: string[] = [];
    for (let i = 0; i < chars.length; i += 2) {
      chunks.push(chars.slice(i, i + 2).join(''));
    }
    return chunks.length >= 2 ? chunks : chars;
  }
  const words = clean.split(/\s+/).filter(Boolean);
  return words.length >= 2 ? words : [clean];
}

const isWordItem = (x: SentenceItem): boolean =>
  x.id.startsWith('word-') || (x.id.startsWith('prev-') && !x.id.startsWith('prev-s-'));

/** Builds SentenceItem[] from a chapter's Pack sentences & words (split cleanly into Group A and Group B). */
export function extractChapterItems(
  lang: LangCode,
  week: number,
  includePrevChapterRatio = 0,
): { items: SentenceItem[]; words: PWord[]; grammarCards: GrammarMiniCard[] } {
  const p: Pack | undefined = packOf(lang);
  const items: SentenceItem[] = [];
  const words: PWord[] = [];
  const grammarCards: GrammarMiniCard[] = [];

  if (p) {
    const days = daysOfWeek(p, week);
    const daySentenceIds = Array.from(new Set(days.flatMap((d) => d.sentences)));
    const dayWordIds = Array.from(new Set(days.flatMap((d) => d.newWords)));

    const rawSentences = daySentenceIds.map((id) => p.sentences[id]).filter(Boolean);
    const rawWords = dayWordIds.map((id) => p.words[id]).filter(Boolean);
    words.push(...rawWords);

    const allDistractorWords = rawWords.map((w) => w.hanzi).filter(Boolean);
    const halfSent = Math.max(1, Math.ceil(rawSentences.length / 2));

    rawSentences.forEach((s, idx) => {
      const target = tokSpeech(lang, s.tokens) || s.hanzi;
      const blocks = s.tokens
        .map((t) => t.t.replace(/[。，？！?!.,]/g, '').trim())
        .filter(Boolean);
      const finalBlocks = blocks.length >= 2 ? blocks : tokenizeForBlocks(target, lang);
      const blankCount = Math.min(2, Math.max(1, Math.floor(finalBlocks.length / 2)));
      const blankTargets = finalBlocks.slice(Math.max(0, finalBlocks.length - blankCount));
      const distractors = shuffle(
        allDistractorWords.filter((d) => d && !finalBlocks.includes(d)),
      ).slice(0, 3);
      const altCompact = target.replace(/[。，？！?!.,]/g, '').trim();
      items.push({
        id: s.id,
        group: idx < halfSent ? 'A' : 'B',
        targetText: s.hanzi,
        hintText: s.pinyin || s.tokens.map((t) => t.p).filter(Boolean).join(' '),
        translationKo: s.meaning.ko,
        translationEn: s.meaning.en,
        blocks: finalBlocks,
        distractors: distractors.length >= 2 ? distractors : ['…', '—'],
        blankTargets,
        acceptedAnswers: Array.from(new Set([s.hanzi, target, altCompact].filter(Boolean))),
      });
    });

    // Also turn chapter vocabulary into SentenceItems for vocab_choice / vocab_picture
    const halfWord = Math.max(1, Math.ceil(rawWords.length / 2));
    rawWords.forEach((w, idx) => {
      const blocks = tokenizeForBlocks(w.hanzi, lang);
      items.push({
        id: `word-${w.id}`,
        group: idx < halfWord ? 'A' : 'B',
        targetText: w.hanzi,
        hintText: w.pinyin,
        translationKo: w.meaning.ko,
        translationEn: w.meaning.en,
        blocks,
        distractors: shuffle(allDistractorWords.filter((d) => d !== w.hanzi)).slice(0, 3),
        blankTargets: blocks.slice(0, 1),
        acceptedAnswers: [w.hanzi, wordSpeech(lang, w.hanzi, w.pinyin)].filter(Boolean),
        pictureEmoji: w.image || undefined,
      });
    });

    // Grammar cards for learn_a and learn_b
    const gKeys = Object.keys(p.grammar).filter((k) => p.grammar[k]?.week === week);
    gKeys.forEach((k, idx) => {
      const g = p.grammar[k];
      grammarCards.push({
        titleKo: idx === 0 ? 'Group A 핵심 문법 미니 카드' : 'Group B 핵심 문법 미니 카드',
        titleEn: idx === 0 ? 'Group A Grammar Mini-Card' : 'Group B Grammar Mini-Card',
        bodyKo: g.text.ko,
        bodyEn: g.text.en,
        examples: g.examples
          .map((eid) => p.sentences[eid])
          .filter(Boolean)
          .slice(0, 2)
          .map((ex) => ({
            target: ex.hanzi,
            hint: ex.pinyin,
            meaningKo: ex.meaning.ko,
            meaningEn: ex.meaning.en,
          })),
      });
    });

    // Helper to convert a pack sentence into a SentenceItem with clean distractors.
    const toSentenceItem = (s: Pack['sentences'][string], id: string, group: 'A' | 'B'): SentenceItem => {
      const target = tokSpeech(lang, s.tokens) || s.hanzi;
      const blocks = s.tokens
        .map((t) => t.t.replace(/[。，？！?!.,]/g, '').trim())
        .filter(Boolean);
      const finalBlocks = blocks.length >= 2 ? blocks : tokenizeForBlocks(target, lang);
      const blankCount = Math.min(2, Math.max(1, Math.floor(finalBlocks.length / 2)));
      const blankTargets = finalBlocks.slice(Math.max(0, finalBlocks.length - blankCount));
      const distractors = shuffle(
        allDistractorWords.filter((d) => d && !finalBlocks.includes(d)),
      ).slice(0, 3);
      const altCompact = target.replace(/[。，？！?!.,]/g, '').trim();
      return {
        id,
        group,
        targetText: s.hanzi,
        hintText: s.pinyin || s.tokens.map((t) => t.p).filter(Boolean).join(' '),
        translationKo: s.meaning.ko,
        translationEn: s.meaning.en,
        blocks: finalBlocks,
        distractors: distractors.length >= 2 ? distractors : ['…', '—'],
        blankTargets,
        acceptedAnswers: Array.from(new Set([s.hanzi, target, altCompact].filter(Boolean))),
      };
    };

    // Mix previous chapter words (up to 8) and sentences (up to 6) for `review` node
    if (includePrevChapterRatio > 0 && week > 1) {
      const prevDays = daysOfWeek(p, week - 1);
      const prevWordIds = Array.from(new Set(prevDays.flatMap((d) => d.newWords))).slice(0, 8);
      prevWordIds.forEach((wid) => {
        const w = p.words[wid];
        if (!w) return;
        const blocks = tokenizeForBlocks(w.hanzi, lang);
        items.push({
          id: `prev-${w.id}`,
          group: 'A',
          targetText: w.hanzi,
          hintText: w.pinyin,
          translationKo: w.meaning.ko,
          translationEn: w.meaning.en,
          blocks,
          distractors: shuffle(allDistractorWords.filter((d) => d !== w.hanzi)).slice(0, 3),
          blankTargets: blocks.slice(0, 1),
          acceptedAnswers: [w.hanzi],
          pictureEmoji: w.image || undefined,
        });
      });

      const prevSentIds = Array.from(new Set(prevDays.flatMap((d) => d.sentences))).slice(0, 6);
      prevSentIds.forEach((sid, idx) => {
        const s = p.sentences[sid];
        if (!s) return;
        items.push(toSentenceItem(s, `prev-s-${s.id}`, idx < 3 ? 'A' : 'B'));
      });
    } else if (rawSentences.length < 20) {
      // Ensure every chapter has 20+ distinct sentences across all 5 languages (rich variety, zero repetition)
      const adjWeek = week > 1 ? week - 1 : 2;
      const adjDays = daysOfWeek(p, adjWeek);
      const existingTargets = new Set(rawSentences.map((s) => s.hanzi));
      const adjSentIds = Array.from(new Set(adjDays.flatMap((d) => d.sentences)))
        .filter((sid) => p.sentences[sid] && !existingTargets.has(p.sentences[sid].hanzi))
        .slice(0, 6);
      adjSentIds.forEach((sid, idx) => {
        const s = p.sentences[sid];
        if (!s) return;
        items.push(toSentenceItem(s, `adj-s-${s.id}`, idx < 3 ? 'A' : 'B'));
      });
    }
  }

  // Fallback starter items from LANGS if pack week is empty
  if (items.length < 4) {
    const L = LANGS[lang];
    L.words.forEach((w, idx) => {
      const blocks = tokenizeForBlocks(w.t, lang);
      items.push({
        id: `fallback-${lang}-w${idx}`,
        group: idx < 3 ? 'A' : 'B',
        targetText: w.t,
        hintText: w.r,
        translationKo: w.m.ko,
        translationEn: w.m.en,
        blocks,
        distractors: L.words.filter((_, j) => j !== idx).slice(0, 3).map((x) => x.t),
        blankTargets: blocks.slice(0, 1),
        acceptedAnswers: [w.t],
      });
    });
  }

  return { items, words, grammarCards };
}

/**
 * Guardrail resolver: guarantees general sentences without `memeTemplateId`
 * NEVER render as `meme_sentence`, automatically falling back to `listen_blank` or `translation_blank`.
 */
export function resolveSafeExerciseType(wanted: ExerciseType, item: SentenceItem, preferListen = true): ExerciseType {
  if (isMemeExerciseType(wanted) && !canRenderAsMeme(item)) {
    return preferListen ? 'listen_blank' : 'translation_blank';
  }
  return wanted;
}

function buildQuestion(
  type: ExerciseType,
  item: SentenceItem,
  pool: SentenceItem[],
  nl: NL,
  lang: LangCode,
  usedMatchIds?: Set<string>,
): QuizQuestion {
  const safeType = resolveSafeExerciseType(type, item, true);
  const signature = `${item.id}::${safeType}`;
  const itemIsWord = isWordItem(item);
  // Keep distractors strictly same-kind: full sentences only for sentence Qs, single words only for word Qs
  const sameKindPool = pool.filter(
    (x) =>
      x.id !== item.id &&
      x.translationKo !== item.translationKo &&
      isWordItem(x) === itemIsWord,
  );
  const others = shuffle(sameKindPool).slice(0, 3);
  const paddedOthers =
    others.length >= 3
      ? others
      : [
          ...others,
          ...(itemIsWord
            ? shuffle(pool.filter((x) => x.id !== item.id && x.translationKo !== item.translationKo && !others.some((o) => o.id === x.id)))
            : shuffle(MEME_SENTENCES[lang].filter((m) => m.id !== item.id))),
        ].slice(0, 3);

  switch (safeType) {
    case 'vocab_choice':
    case 'vocab_picture': {
      const options = shuffle([item, ...paddedOthers.slice(0, 3)]).map((x) => ({
        id: x.id,
        text: nl === 'ko' ? x.translationKo : x.translationEn,
        sub: undefined,
        emoji: x.pictureEmoji,
        correct: x.id === item.id,
      }));
      return { signature, type: safeType, item, xp: 10, options };
    }
    case 'listen_choice': {
      const options = shuffle([item, ...paddedOthers.slice(0, 3)]).map((x) => ({
        id: x.id,
        text: nl === 'ko' ? x.translationKo : x.translationEn,
        sub: undefined,
        correct: x.id === item.id,
      }));
      return { signature, type: 'listen_choice', item, xp: 15, options };
    }
    case 'sentence_build': {
      const buildBlocks = item.blocks.length >= 2 ? item.blocks : tokenizeForBlocks(item.targetText, lang);
      const extraDistractors = [
        ...item.distractors,
        ...paddedOthers.flatMap((x) => x.blocks.slice(0, 1)),
      ].filter((d) => d && !buildBlocks.includes(d));
      const uniqueDistractors = Array.from(new Set(extraDistractors)).slice(0, 2);
      return {
        signature,
        type: 'sentence_build',
        item,
        xp: 15,
        buildBlocks,
        buildPool: shuffle([...buildBlocks, ...uniqueDistractors]),
      };
    }
    case 'sentence_choice': {
      const options = shuffle([item, ...paddedOthers.slice(0, 3)]).map((x) => ({
        id: x.id,
        text: x.targetText,
        sub: x.hintText || undefined,
        correct: x.id === item.id,
      }));
      return { signature, type: 'sentence_choice', item, xp: 15, options };
    }
    case 'meme_sentence': {
      const memePool = MEME_SENTENCES[lang].filter((m) => m.id !== item.id);
      const memeChoices = shuffle([item, ...shuffle(memePool).slice(0, 3)]).map((x) => ({
        id: x.id,
        text: x.targetText,
        sub: x.hintText || undefined,
        correct: x.id === item.id,
      }));
      return { signature, type: 'meme_sentence', item, xp: 15, options: memeChoices };
    }
    case 'meme_blank': {
      const blocks = item.blocks.length >= 2 ? item.blocks : tokenizeForBlocks(item.targetText, lang);
      const targetSet = new Set(item.blankTargets.filter((t) => blocks.includes(t)));
      if (targetSet.size === 0) {
        targetSet.add(blocks[Math.floor(blocks.length / 2)]);
      }
      const memeBlankSegments: MemeBlankSegment[] = [];
      const blankAnswers: string[] = [];
      const usedTarget = new Set<string>();
      for (const block of blocks) {
        if (targetSet.has(block) && !usedTarget.has(block)) {
          usedTarget.add(block);
          memeBlankSegments.push({ kind: 'blank', slotIndex: blankAnswers.length, answer: block });
          blankAnswers.push(block);
        } else {
          memeBlankSegments.push({ kind: 'text', text: block });
        }
      }
      const extraDistractors = [
        ...item.distractors,
        ...shuffle(MEME_SENTENCES[lang].filter((m) => m.id !== item.id).flatMap((m) => m.blocks)),
      ].filter((d) => d && !blankAnswers.includes(d));
      const uniqueDistractors = Array.from(new Set(extraDistractors)).slice(0, 3);
      return {
        signature,
        type: 'meme_blank',
        item,
        xp: 15,
        memeBlankSegments,
        blankAnswers,
        blankPool: shuffle([...blankAnswers, ...uniqueDistractors]),
      };
    }
    case 'meme_build': {
      const buildBlocks = item.blocks.length >= 2 ? item.blocks : tokenizeForBlocks(item.targetText, lang);
      const extraDistractors = [
        ...item.distractors,
        ...shuffle(MEME_SENTENCES[lang].filter((m) => m.id !== item.id).flatMap((m) => m.blocks)),
      ].filter((d) => d && !buildBlocks.includes(d));
      const uniqueDistractors = Array.from(new Set(extraDistractors)).slice(0, 2);
      return {
        signature,
        type: 'meme_build',
        item,
        xp: 15,
        buildBlocks,
        buildPool: shuffle([...buildBlocks, ...uniqueDistractors]),
      };
    }
    case 'translation_blank': {
      const trans = nl === 'ko' ? item.translationKo : item.translationEn;
      const words = trans.replace(/[.,?!]/g, '').split(/\s+/).filter(Boolean);
      const blankCount = words.length >= 4 ? 2 : 1;
      const blankAnswers = words.slice(Math.max(0, words.length - blankCount));
      const keptPrefix = words.slice(0, Math.max(0, words.length - blankCount)).join(' ');
      const distractorTranslations = paddedOthers
        .map((x) => (nl === 'ko' ? x.translationKo : x.translationEn).replace(/[.,?!]/g, '').split(/\s+/).slice(-1)[0])
        .filter((w) => w && !blankAnswers.includes(w));
      const blankPool = shuffle([...blankAnswers, ...distractorTranslations.slice(0, 3)]);
      return {
        signature,
        type: 'translation_blank',
        item,
        xp: 15,
        blankPromptParts: [keptPrefix],
        blankAnswers,
        blankPool,
      };
    }
    case 'listen_blank': {
      const blocks = item.blocks.length >= 2 ? item.blocks : tokenizeForBlocks(item.targetText, lang);
      const takeCount = Math.min(3, Math.max(1, blocks.length >= 4 ? 2 : 1));
      const blankAnswers = blocks.slice(Math.max(0, blocks.length - takeCount));
      const prefix = blocks.slice(0, Math.max(0, blocks.length - takeCount)).join(lang === 'zh' || lang === 'ja' ? '' : ' ');
      const extraDistractors = [
        ...item.distractors,
        ...paddedOthers.flatMap((x) => x.blocks.slice(0, 1)),
      ].filter((d) => d && !blankAnswers.includes(d));
      const uniqueDistractors = Array.from(new Set(extraDistractors)).slice(0, 3);
      return {
        signature,
        type: 'listen_blank',
        item,
        xp: 15,
        blankPromptParts: [prefix],
        blankAnswers,
        blankPool: shuffle([...blankAnswers, ...uniqueDistractors]),
      };
    }
    case 'matching_pairs': {
      // Strictly keep 5-pair matching rounds vocabulary-only when >= 5 words exist
      // so every card has crisp, uniform length (never mixing 1-word cards with 3-line sentences).
      const wordPool = pool.filter(isWordItem);
      const uniqueByTarget = (arr: SentenceItem[]) =>
        arr.filter((x, idx, list) => list.findIndex((y) => y.targetText === x.targetText) === idx);
      let chosen: SentenceItem[];
      if (wordPool.length >= 5) {
        const baseWords = isWordItem(item) ? [item, ...shuffle(wordPool)] : shuffle(wordPool);
        const freshWords = uniqueByTarget(baseWords.filter((x) => !usedMatchIds || !usedMatchIds.has(x.id)));
        const allWords = uniqueByTarget(baseWords);
        chosen = (
          freshWords.length >= 5
            ? freshWords
            : [...freshWords, ...allWords.filter((x) => !freshWords.some((y) => y.id === x.id))]
        ).slice(0, 5);
      } else {
        const sameKindCandidates = pool.filter((x) => isWordItem(x) === itemIsWord);
        const allCandidates = uniqueByTarget([
          item,
          ...shuffle(sameKindCandidates),
          ...shuffle(pool.filter((x) => isWordItem(x) !== itemIsWord)),
          ...paddedOthers,
        ]);
        const fresh = allCandidates.filter((x) => !usedMatchIds || !usedMatchIds.has(x.id));
        chosen = (
          fresh.length >= 5
            ? fresh
            : [...fresh, ...allCandidates.filter((x) => !fresh.some((y) => y.id === x.id))]
        ).slice(0, 5);
      }
      if (usedMatchIds) {
        chosen.forEach((x) => usedMatchIds.add(x.id));
      }
      return {
        signature,
        type: 'matching_pairs',
        item,
        xp: 20,
        matchPairs: chosen.map((x) => ({
          id: x.id,
          target: x.targetText,
          hint: x.hintText,
          meaningKo: x.translationKo,
          meaningEn: x.translationEn,
        })),
      };
    }
  }
}

/**
 * Generates a Zero-Duplication session for any of the 6 roadmap nodes.
 * - Filters out signatures already in `usedInNode`.
 * - Enforces global zero-duplication for meme quizzes across all chapters/nodes via `usedMemeSignatures`.
 * - Reuses each meme image up to 3 distinct formats (MCQ `meme_sentence`, middle-blank `meme_blank`, sentence builder `meme_build`).
 * - Enforces NO two consecutive questions of the same ExerciseType.
 * - Ends practice_b / review with a 5-pair `matching_pairs` consolidation card.
 */
export function buildNodeSession({
  lang,
  week,
  nodeIndex,
  completedSessions,
  usedInNode,
  usedMemeSignatures = [],
  nl,
}: {
  lang: LangCode;
  week: number;
  nodeIndex: number;
  completedSessions: number;
  usedInNode: string[];
  usedMemeSignatures?: string[];
  nl: NL;
}): BuiltNodeSession {
  const spec = nodeSpecAt(nodeIndex);
  const sessionNumber = Math.min(spec.sessions, completedSessions + 1);
  const usedSet = new Set(usedInNode);
  const globalMemeUsed = new Set([...usedInNode, ...usedMemeSignatures]);
  const usedMemeIdsInSession = new Set<string>();
  const { items, grammarCards } = extractChapterItems(lang, week, spec.kind === 'review' ? 0.2 : 0);

  const groupItems =
    spec.kind === 'learn_a' || spec.kind === 'practice_a'
      ? items.filter((x) => x.group === 'A')
      : spec.kind === 'learn_b' || spec.kind === 'practice_b'
        ? items.filter((x) => x.group === 'B')
        : items;

  const activePool = groupItems.length >= 4 ? groupItems : items;
  const memeGroup: 'A' | 'B' | 'ALL' =
    spec.kind === 'practice_a' ? 'A' : spec.kind === 'practice_b' ? 'B' : 'ALL';
  const primaryMemes = shuffle(MEME_SENTENCES[lang].filter((m) => memeGroup === 'ALL' || m.group === memeGroup));
  const secondaryMemes = shuffle(MEME_SENTENCES[lang].filter((m) => memeGroup !== 'ALL' && m.group !== memeGroup));
  const allMemes = [...primaryMemes, ...secondaryMemes];

  // Pick 1 grammar mini card + key vocabulary warm-up (6-8 words) for learn_a / learn_b
  let grammarCard: GrammarMiniCard | null = null;
  if (spec.kind === 'learn_a' || spec.kind === 'learn_b') {
    const gIdx = spec.kind === 'learn_a' ? 0 : Math.min(1, grammarCards.length - 1);
    const baseCard = grammarCards[gIdx] ?? {
      titleKo: spec.kind === 'learn_a' ? '핵심 문법 미니 카드 · Group A' : '핵심 문법 미니 카드 · Group B',
      titleEn: spec.kind === 'learn_a' ? 'Grammar Mini-Card · Group A' : 'Grammar Mini-Card · Group B',
      bodyKo: '오늘 배울 핵심 어순과 표현 패턴을 먼저 익히고 바로 퀴즈로 연습해요.',
      bodyEn: 'Review today’s core pattern and examples before jumping into quick drills.',
      examples: activePool.slice(0, 2).map((x) => ({
        target: x.targetText,
        hint: x.hintText,
        meaningKo: x.translationKo,
        meaningEn: x.translationEn,
      })),
    };
    const previewWords = activePool
      .filter((x) => x.id.startsWith('word-') || x.blocks.length <= 1)
      .slice(0, 8)
      .map((w) => ({
        target: w.targetText,
        hint: w.hintText,
        meaningKo: w.translationKo,
        meaningEn: w.translationEn,
      }));
    grammarCard = {
      ...baseCard,
      vocabPreview: previewWords.length > 0 ? previewWords : activePool.slice(0, 6).map((w) => ({
        target: w.targetText,
        hint: w.hintText,
        meaningKo: w.translationKo,
        meaningEn: w.translationEn,
      })),
    };
  }

  // Rich 24–28 slot exercise patterns (~10–15 min active study per session)
  // - Zero consecutive identical exercise types
  // - 2 non-overlapping 5-pair matching rounds (mid-session & finale)
  // - 2 zero-duplication meme slots (auto-rotated across MCQ / blank / build) in practice_a, practice_b, review, story
  const typePatternByKind: Record<NodeKind, ExerciseType[]> = {
    learn_a: [
      'vocab_picture', 'vocab_choice', 'listen_choice', 'translation_blank', 'sentence_choice', 'listen_blank',
      'vocab_choice', 'sentence_build', 'listen_choice', 'translation_blank', 'sentence_choice', 'matching_pairs',
      'vocab_picture', 'listen_blank', 'sentence_build', 'vocab_choice', 'listen_choice', 'translation_blank',
      'sentence_choice', 'sentence_build', 'listen_blank', 'vocab_choice', 'translation_blank', 'matching_pairs',
    ],
    practice_a: [
      'listen_blank', 'sentence_build', 'translation_blank', 'listen_choice', 'meme_sentence', 'sentence_choice',
      'vocab_choice', 'sentence_build', 'listen_blank', 'translation_blank', 'listen_choice', 'sentence_choice',
      'matching_pairs', 'listen_blank', 'sentence_build', 'translation_blank', 'meme_sentence', 'vocab_choice',
      'listen_choice', 'sentence_build', 'sentence_choice', 'listen_blank', 'translation_blank', 'listen_choice',
      'sentence_build', 'matching_pairs',
    ],
    learn_b: [
      'vocab_choice', 'vocab_picture', 'listen_choice', 'translation_blank', 'listen_blank', 'sentence_choice',
      'vocab_choice', 'sentence_build', 'listen_choice', 'translation_blank', 'sentence_choice', 'matching_pairs',
      'vocab_picture', 'sentence_build', 'listen_blank', 'vocab_choice', 'listen_choice', 'translation_blank',
      'sentence_choice', 'listen_blank', 'sentence_build', 'vocab_choice', 'translation_blank', 'matching_pairs',
    ],
    practice_b: [
      'sentence_build', 'listen_blank', 'listen_choice', 'translation_blank', 'meme_sentence', 'sentence_choice',
      'sentence_build', 'vocab_choice', 'listen_blank', 'translation_blank', 'listen_choice', 'sentence_build',
      'matching_pairs', 'translation_blank', 'listen_blank', 'sentence_choice', 'meme_sentence', 'sentence_build',
      'listen_choice', 'vocab_choice', 'translation_blank', 'sentence_build', 'listen_blank', 'sentence_choice',
      'listen_choice', 'matching_pairs',
    ],
    review: [
      'translation_blank', 'sentence_build', 'listen_choice', 'vocab_choice', 'listen_blank', 'meme_sentence',
      'sentence_choice', 'sentence_build', 'translation_blank', 'listen_choice', 'vocab_picture', 'listen_blank',
      'sentence_build', 'matching_pairs', 'listen_choice', 'translation_blank', 'sentence_choice', 'listen_blank',
      'meme_sentence', 'sentence_build', 'vocab_choice', 'translation_blank', 'listen_choice', 'sentence_choice',
      'listen_blank', 'sentence_build', 'translation_blank', 'matching_pairs',
    ],
    story: [
      'listen_choice', 'sentence_build', 'listen_blank', 'translation_blank', 'meme_sentence', 'sentence_choice',
      'listen_choice', 'sentence_build', 'vocab_choice', 'listen_blank', 'translation_blank', 'matching_pairs',
      'sentence_choice', 'listen_choice', 'sentence_build', 'meme_sentence', 'listen_blank', 'translation_blank',
      'sentence_choice', 'listen_choice', 'sentence_build', 'listen_blank', 'translation_blank', 'matching_pairs',
    ],
  };

  const targetCount = spec.questionsPerSession;
  const pattern = typePatternByKind[spec.kind];
  const groupBag = shuffle(activePool);
  const fullBag = shuffle(items);
  const usedMatchIds = new Set<string>();
  // Track how many times each sentence/word appears across ALL exercise types in this session
  // so every session spans 10+ distinct sentences and never drills one sentence 5+ times.
  const itemUseCount = new Map<string, number>();
  let prevItemId: string | null = null;

  const questions: QuizQuestion[] = [];
  const newSignatures: string[] = [];
  let prevType: ExerciseType | null = null;

  const isCoreSentence = (x: SentenceItem) =>
    !isWordItem(x) && !x.id.startsWith('adj-s-') && !x.id.startsWith('prev-s-') && x.blocks.length >= 2;
  const isReinfSentence = (x: SentenceItem) =>
    (x.id.startsWith('adj-s-') || x.id.startsWith('prev-s-')) && x.blocks.length >= 2;

  const poolsForType = (t: ExerciseType): SentenceItem[][] => {
    const isWordType = t === 'vocab_picture' || t === 'vocab_choice';
    const isSentType =
      t === 'sentence_build' || t === 'translation_blank' || t === 'listen_blank' || t === 'sentence_choice';
    if (isWordType) {
      return [
        t === 'vocab_picture' ? groupBag.filter((x) => !!x.pictureEmoji) : [],
        groupBag.filter(isWordItem),
        fullBag.filter(isWordItem),
      ];
    }
    if (isSentType) {
      return [
        groupBag.filter(isCoreSentence),
        fullBag.filter(isCoreSentence),
        fullBag.filter(isReinfSentence),
      ];
    }
    if (t === 'listen_choice') {
      return [
        groupBag.filter(isCoreSentence),
        fullBag.filter(isCoreSentence),
        fullBag.filter(isReinfSentence),
        groupBag.filter(isWordItem),
        fullBag.filter(isWordItem),
      ];
    }
    // matching_pairs: prefer fresh words not yet used in a matching round, then fresh sentences
    return [
      groupBag.filter((x) => isWordItem(x) && !usedMatchIds.has(x.id)),
      fullBag.filter((x) => isWordItem(x) && !usedMatchIds.has(x.id)),
      fullBag.filter((x) => !isWordItem(x) && !usedMatchIds.has(x.id)),
      fullBag,
    ];
  };

  const pickUnusedForType = (t: ExerciseType, maxUsesAllowed = 1): SentenceItem | undefined => {
    const pools = poolsForType(t);
    // Pass 1: strictly prefer brand-new items never seen in this session (uses === 0)
    for (const p of pools) {
      const fresh = p.find(
        (x) =>
          (itemUseCount.get(x.id) ?? 0) === 0 &&
          x.id !== prevItemId &&
          !usedSet.has(`${x.id}::${t}`) &&
          !newSignatures.includes(`${x.id}::${t}`),
      );
      if (fresh) return fresh;
    }
    // Pass 2: allow at most a 2nd appearance (uses <= maxUsesAllowed) on a different exercise type & non-consecutive
    for (const p of pools) {
      const second = p.find(
        (x) =>
          (itemUseCount.get(x.id) ?? 0) <= maxUsesAllowed &&
          x.id !== prevItemId &&
          !usedSet.has(`${x.id}::${t}`) &&
          !newSignatures.includes(`${x.id}::${t}`),
      );
      if (second) return second;
    }
    return undefined;
  };

  for (let slot = 0; slot < targetCount; slot++) {
    let desired = pattern[slot % pattern.length];

    // Enforce no consecutive identical exercise type
    if (desired === prevType) {
      const alts: ExerciseType[] = ['sentence_build', 'listen_choice', 'translation_blank', 'listen_blank', 'sentence_choice', 'vocab_choice'];
      desired = alts.find((t) => t !== prevType) ?? 'translation_blank';
    }

    let pickedItem: SentenceItem | undefined;
    if (isMemeExerciseType(desired)) {
      const fmtOrder = [0, 1, 2].map((o) => MEME_EXERCISE_TYPES[(week + nodeIndex + slot + o) % 3]);
      outer: for (const fmt of fmtOrder) {
        if (fmt === prevType) continue;
        for (const m of allMemes) {
          if (usedMemeIdsInSession.has(m.id)) continue;
          const sig = `${m.id}::${fmt}`;
          if (!globalMemeUsed.has(sig) && !newSignatures.includes(sig)) {
            desired = fmt;
            pickedItem = m;
            usedMemeIdsInSession.add(m.id);
            break outer;
          }
        }
      }
      if (!pickedItem) {
        // Guardrail: never repeat a meme quiz once exhausted -> fall back cleanly to chapter drill
        desired = prevType === 'listen_blank' ? 'translation_blank' : 'listen_blank';
      }
    }

    if (!pickedItem) {
      pickedItem = pickUnusedForType(desired, 1);
      if (!pickedItem) {
        const altTypes: ExerciseType[] = shuffle([
          'sentence_build',
          'listen_choice',
          'translation_blank',
          'listen_blank',
          'sentence_choice',
          'vocab_choice',
        ]);
        for (const alt of altTypes) {
          if (alt === prevType) continue;
          const found = pickUnusedForType(alt, 1);
          if (found) {
            desired = alt;
            pickedItem = found;
            break;
          }
        }
      }
      // Emergency fallback ONLY for tiny stub chapters: pick least-used non-consecutive item
      if (!pickedItem) {
        const sorted = [...fullBag]
          .filter((x) => x.id !== prevItemId)
          .sort((a, b) => (itemUseCount.get(a.id) ?? 0) - (itemUseCount.get(b.id) ?? 0));
        pickedItem = sorted[0] ?? fullBag[slot % fullBag.length];
      }
    }

    const q = buildQuestion(desired, pickedItem, items, nl, lang, desired === 'matching_pairs' ? usedMatchIds : undefined);
    const finalQ =
      q.type === prevType && q.type !== 'matching_pairs'
        ? buildQuestion(prevType === 'listen_blank' ? 'translation_blank' : 'listen_blank', pickedItem, items, nl, lang)
        : q;

    questions.push(finalQ);
    newSignatures.push(finalQ.signature);
    prevType = finalQ.type;
    if (finalQ.type !== 'matching_pairs') {
      itemUseCount.set(finalQ.item.id, (itemUseCount.get(finalQ.item.id) ?? 0) + 1);
      prevItemId = finalQ.item.id;
    }
  }

  return {
    nodeKind: spec.kind,
    week,
    sessionNumber,
    totalSessions: spec.sessions,
    grammarCard,
    questions,
    newSignatures,
  };
}
