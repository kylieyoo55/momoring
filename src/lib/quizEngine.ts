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

export interface QuizQuestion {
  signature: string; // `${itemId}::${exerciseType}`
  type: ExerciseType;
  item: SentenceItem;
  xp: number;
  /** Multiple-choice options for vocab_choice, vocab_picture, sentence_choice, meme_sentence */
  options?: { id: string; text: string; sub?: string; emoji?: string; correct: boolean }[];
  /** Blank-fill data for translation_blank & listen_blank */
  blankPromptParts?: string[]; // text chunks split around blanks
  blankAnswers?: string[]; // target answers for each blank slot
  blankPool?: string[]; // shuffled blocks (targets + distractors)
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

    // Mix 20% previous chapter words/sentences for `review` node
    if (includePrevChapterRatio > 0 && week > 1) {
      const prevDays = daysOfWeek(p, week - 1);
      const prevWordIds = Array.from(new Set(prevDays.flatMap((d) => d.newWords))).slice(0, 6);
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
  if (wanted === 'meme_sentence' && !canRenderAsMeme(item)) {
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
): QuizQuestion {
  const safeType = resolveSafeExerciseType(type, item, true);
  const signature = `${item.id}::${safeType}`;
  const others = shuffle(pool.filter((x) => x.id !== item.id && x.translationKo !== item.translationKo)).slice(0, 3);
  const paddedOthers =
    others.length >= 3
      ? others
      : [...others, ...MEME_SENTENCES[lang].filter((m) => m.id !== item.id)].slice(0, 3);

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
      const chosen = [item, ...paddedOthers, ...pool]
        .filter((x, idx, arr) => arr.findIndex((y) => y.targetText === x.targetText) === idx)
        .slice(0, 5);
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
 * - Enforces NO two consecutive questions of the same ExerciseType.
 * - Injects 1–2 matched `meme_sentence` questions in practice_a / practice_b / review.
 * - Ends practice_b / review with a 5-pair `matching_pairs` consolidation card.
 */
export function buildNodeSession({
  lang,
  week,
  nodeIndex,
  completedSessions,
  usedInNode,
  nl,
}: {
  lang: LangCode;
  week: number;
  nodeIndex: number;
  completedSessions: number;
  usedInNode: string[];
  nl: NL;
}): BuiltNodeSession {
  const spec = nodeSpecAt(nodeIndex);
  const sessionNumber = Math.min(spec.sessions, completedSessions + 1);
  const usedSet = new Set(usedInNode);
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
  const memeItems = MEME_SENTENCES[lang].filter((m) => memeGroup === 'ALL' || m.group === memeGroup);

  // Pick 1 grammar mini card for learn_a / learn_b
  let grammarCard: GrammarMiniCard | null = null;
  if (spec.kind === 'learn_a' || spec.kind === 'learn_b') {
    const gIdx = spec.kind === 'learn_a' ? 0 : Math.min(1, grammarCards.length - 1);
    grammarCard = grammarCards[gIdx] ?? {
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
  }

  // Exercise mix tailored to each node kind
  const typePatternByKind: Record<NodeKind, ExerciseType[]> = {
    learn_a: ['vocab_picture', 'translation_blank', 'vocab_choice', 'listen_blank', 'sentence_choice', 'translation_blank', 'vocab_choice'],
    practice_a: ['listen_blank', 'translation_blank', 'meme_sentence', 'sentence_choice', 'listen_blank', 'vocab_choice', 'meme_sentence', 'translation_blank'],
    learn_b: ['vocab_choice', 'translation_blank', 'listen_blank', 'vocab_picture', 'sentence_choice', 'translation_blank', 'listen_blank'],
    practice_b: ['listen_blank', 'sentence_choice', 'meme_sentence', 'translation_blank', 'listen_blank', 'vocab_choice', 'translation_blank', 'matching_pairs'],
    review: ['translation_blank', 'listen_blank', 'meme_sentence', 'sentence_choice', 'vocab_choice', 'listen_blank', 'translation_blank', 'sentence_choice', 'matching_pairs'],
    story: ['listen_blank', 'translation_blank', 'sentence_choice', 'meme_sentence', 'listen_blank', 'translation_blank'],
  };

  const targetCount = spec.questionsPerSession;
  const pattern = typePatternByKind[spec.kind];
  const bag = shuffle(activePool);
  const memeBag = shuffle(memeItems);

  const questions: QuizQuestion[] = [];
  const newSignatures: string[] = [];
  let prevType: ExerciseType | null = null;

  for (let slot = 0; slot < targetCount; slot++) {
    let desired = pattern[slot % pattern.length];

    // Enforce no consecutive identical exercise type
    if (desired === prevType) {
      const alts: ExerciseType[] = ['translation_blank', 'listen_blank', 'sentence_choice', 'vocab_choice'];
      desired = alts.find((t) => t !== prevType) ?? 'translation_blank';
    }

    let pickedItem: SentenceItem | undefined;
    if (desired === 'meme_sentence') {
      pickedItem = memeBag.find((m) => !usedSet.has(`${m.id}::meme_sentence`) && !newSignatures.includes(`${m.id}::meme_sentence`));
      if (!pickedItem) {
        // Guardrail: never force meme_sentence without an unused matched meme item -> fall back cleanly
        desired = prevType === 'listen_blank' ? 'translation_blank' : 'listen_blank';
      }
    }

    if (!pickedItem) {
      const candidatePool = desired === 'vocab_picture'
        ? [...bag.filter((x) => !!x.pictureEmoji), ...bag]
        : bag;
      // Shuffle-bag Zero-Duplication lookup: pick first item whose `${itemId}::${desired}` is unused in this node
      pickedItem = candidatePool.find((x) => !usedSet.has(`${x.id}::${desired}`) && !newSignatures.includes(`${x.id}::${desired}`));
      // If all items used for that type, rotate to another non-consecutive exercise type
      if (!pickedItem) {
        const altTypes: ExerciseType[] = shuffle(['translation_blank', 'listen_blank', 'sentence_choice', 'vocab_choice']);
        for (const alt of altTypes) {
          if (alt === prevType) continue;
          const found = candidatePool.find((x) => !usedSet.has(`${x.id}::${alt}`) && !newSignatures.includes(`${x.id}::${alt}`));
          if (found) {
            desired = alt;
            pickedItem = found;
            break;
          }
        }
      }
      // Final fallback if node was already replayed many times
      if (!pickedItem) pickedItem = candidatePool[slot % candidatePool.length];
    }

    const q = buildQuestion(desired, pickedItem, items, nl, lang);
    // Double-check consecutive type safety after meme fallback resolution
    if (q.type === prevType && q.type !== 'matching_pairs') {
      const swapType: ExerciseType = prevType === 'listen_blank' ? 'translation_blank' : 'listen_blank';
      const swapped = buildQuestion(swapType, pickedItem, items, nl, lang);
      questions.push(swapped);
      newSignatures.push(swapped.signature);
      prevType = swapped.type;
    } else {
      questions.push(q);
      newSignatures.push(q.signature);
      prevType = q.type;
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
