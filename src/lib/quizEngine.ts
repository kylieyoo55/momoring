// Zero-Duplication & Retention Quiz Engine for Momoring's 6-Node / 15-Session Roadmap.
// - Enforces `${itemId}::${exerciseType}` unique signatures + Shuffle Bag + `usedInNode` filtering across sessions.
// - Strict 1:1 meme guardrail: ONLY renders meme exercises when `item` explicitly carries BOTH `memeImageUrl` AND `memeTag`.
// - Never recycles global meme sentences across chapters; unmapped items automatically fall back to `listen_blank` or `translation_blank`.
// - Supports `acceptedAnswers` ("Another possible answer") checking.
import { LANGS, type NL } from '../content';
import { daysOfWeek, packOf, tokSpeech, wordSpeech, type PWord, type Pack } from '../daily';
import { DRAMA, type DramaScene } from '../drama';
import { canRenderAsMeme, curatedMemeForChapter } from './memeLibrary';
import { nodeSpecAt } from './nodeRoadmap';
import { getRichChapter, richChapterToData } from './richChapters';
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
  sessionNumber: number; // 1-indexed (e.g. 1 of 3)
  totalSessions: number;
  grammarCard: GrammarMiniCard | null;
  dialogueScene?: DramaScene | null;
  defaultShowHint: boolean;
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
  x.id.startsWith('word-') ||
  (x.id.startsWith('prev-') && !x.id.startsWith('prev-s-')) ||
  /^[a-z]{2}\d+-w\d+$/.test(x.id);

/** Token-overlap similarity score so smart distractors share 1–2 tokens with the target (HelloChinese-style). */
function overlapScore(a: SentenceItem, b: SentenceItem): number {
  if (a.id === b.id || a.targetText === b.targetText) return -1;
  const setA = new Set(a.blocks.length ? a.blocks : [...a.targetText]);
  const tokensB = b.blocks.length ? b.blocks : [...b.targetText];
  let shared = 0;
  for (const t of tokensB) {
    if (setA.has(t)) shared += 1;
  }
  // Prefer partial similarity (1–3 shared tokens) over exact clones or zero overlap
  if (shared === 0) return 0;
  if (shared >= setA.size && tokensB.length === setA.size) return -1;
  return 10 - Math.abs(shared - 2);
}

/** Ranks distractor candidates: explicit confusableIds -> same POS -> partial token overlap. */
function rankSmartDistractors(item: SentenceItem, candidates: SentenceItem[]): SentenceItem[] {
  const confusableSet = new Set(item.confusableIds ?? []);
  const isWord = isWordItem(item);
  return candidates
    .map((c) => {
      let score = 0;
      if (confusableSet.has(c.id)) score += 100;
      if (isWord && item.pos && c.pos === item.pos) score += 40;
      if (!isWord) score += overlapScore(item, c) * 5;
      // Tiny deterministic jitter so identical scores still diversify
      return { c, score: score + Math.random() * 4 };
    })
    .sort((a, b) => b.score - a.score)
    .map((e) => e.c);
}

/** Builds SentenceItem[] from RichChapterSpec (if piloted) or a chapter's Pack sentences, words & missions. */
export function extractChapterItems(
  lang: LangCode,
  week: number,
  includePrevChapterRatio = 0,
): {
  items: SentenceItem[];
  words: PWord[];
  grammarCards: GrammarMiniCard[];
  chapterMemes: SentenceItem[];
  dialogueScene: DramaScene | null;
} {
  const rich = getRichChapter(lang, week);
  if (rich) {
    const data = richChapterToData(rich);
    const items = [...data.items];
    if (includePrevChapterRatio > 0 && week > 1) {
      const prevRich = getRichChapter(lang, week - 1);
      if (prevRich) {
        const prevData = richChapterToData(prevRich);
        const prevSents = prevData.items
          .filter((x) => !isWordItem(x) && !x.memeTag)
          .slice(0, Math.max(6, Math.round(rich.sentences.length * includePrevChapterRatio)));
        prevSents.forEach((s) => items.push({ ...s, id: `prev-s-${s.id}` }));
        const prevWords = prevData.items
          .filter(isWordItem)
          .slice(0, Math.max(4, Math.round(rich.words.length * includePrevChapterRatio)));
        prevWords.forEach((w) => items.push({ ...w, id: `prev-${w.id}` }));
      }
    }
    return {
      items,
      words: [],
      grammarCards: data.grammarCards,
      chapterMemes: data.chapterMemes,
      dialogueScene: data.dialogueScene,
    };
  }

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
        pos: w.pos || undefined,
      });
    });

    // Pull unused pack.missions dialogue lines for this week across ALL 5 languages (~12–18 extra unique sentences/chapter!)
    const seenMissionTargets = new Set(items.map((x) => x.targetText));
    const missionIds = new Set<string>();
    for (const d of days) {
      const blocks = [
        ...(d.tracks?.conversation?.blocks ?? []),
        ...(d.tracks?.exam?.blocks ?? []),
      ];
      for (const b of blocks) {
        if (b.mission && p.missions[b.mission]) missionIds.add(b.mission);
      }
    }
    let mIdx = 0;
    for (const mid of missionIds) {
      const mission = p.missions[mid];
      if (!mission) continue;
      for (const step of mission.steps) {
        if ('choose' in step || !step.hanzi) continue;
        if (seenMissionTargets.has(step.hanzi)) continue;
        seenMissionTargets.add(step.hanzi);
        const target = tokSpeech(lang, step.tokens) || step.hanzi;
        const blocks = step.tokens
          .map((t) => t.t.replace(/[。，？！?!.,]/g, '').trim())
          .filter(Boolean);
        const finalBlocks = blocks.length >= 2 ? blocks : tokenizeForBlocks(target, lang);
        const blankCount = Math.min(2, Math.max(1, Math.floor(finalBlocks.length / 2)));
        items.push({
          id: `msn-${mid}-${mIdx}`,
          group: mIdx % 2 === 0 ? 'A' : 'B',
          targetText: step.hanzi,
          hintText: step.pinyin || step.tokens.map((t) => t.p).filter(Boolean).join(' '),
          translationKo: step.meaning.ko,
          translationEn: step.meaning.en,
          blocks: finalBlocks,
          distractors: shuffle(allDistractorWords.filter((d) => d && !finalBlocks.includes(d))).slice(0, 3),
          blankTargets: finalBlocks.slice(Math.max(0, finalBlocks.length - blankCount)),
          acceptedAnswers: Array.from(new Set([step.hanzi, target, target.replace(/[。，？！?!.,]/g, '').trim()].filter(Boolean))),
        });
        mIdx += 1;
      }
    }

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

    // Mix previous chapter (exact 25% target ratio) for `review` node
    if (includePrevChapterRatio > 0 && week > 1) {
      const prevDays = daysOfWeek(p, week - 1);
      const prevSentTarget = Math.max(4, Math.round(rawSentences.length * includePrevChapterRatio));
      const prevWordTarget = Math.max(4, Math.round(rawWords.length * includePrevChapterRatio));
      const prevWordIds = Array.from(new Set(prevDays.flatMap((d) => d.newWords))).slice(0, prevWordTarget);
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

      const prevSentIds = Array.from(new Set(prevDays.flatMap((d) => d.sentences))).slice(0, prevSentTarget);
      prevSentIds.forEach((sid, idx) => {
        const s = p.sentences[sid];
        if (!s) return;
        items.push(toSentenceItem(s, `prev-s-${s.id}`, idx % 2 === 0 ? 'A' : 'B'));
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

  const fallbackMeme = curatedMemeForChapter(lang, week);
  return { items, words, grammarCards, chapterMemes: fallbackMeme ? [fallbackMeme] : [], dialogueScene: null };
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
      x.targetText !== item.targetText &&
      isWordItem(x) === itemIsWord,
  );
  // HelloChinese-style smart distractors: confusableIds -> same POS -> partial token overlap
  const others = rankSmartDistractors(item, sameKindPool).slice(0, 3);
  const paddedOthers =
    others.length >= 3
      ? others
      : [
          ...others,
          ...shuffle(
            pool.filter(
              (x) =>
                x.id !== item.id &&
                x.translationKo !== item.translationKo &&
                !others.some((o) => o.id === x.id),
            ),
          ),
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
      const explicit = (item.confusableTexts ?? [])
        .filter((c) => c.target && c.target !== item.targetText)
        .slice(0, 3)
        .map((c, i) => ({
          id: `${item.id}-conf-${i}`,
          text: c.target,
          sub: c.hint || undefined,
          correct: false,
        }));
      const fillers = paddedOthers
        .filter((x) => !explicit.some((e) => e.text === x.targetText))
        .slice(0, Math.max(0, 3 - explicit.length))
        .map((x) => ({
          id: x.id,
          text: x.targetText,
          sub: x.hintText || undefined,
          correct: false,
        }));
      const options = shuffle([
        { id: item.id, text: item.targetText, sub: item.hintText || undefined, correct: true },
        ...explicit,
        ...fillers,
      ]);
      return { signature, type: 'sentence_choice', item, xp: 15, options };
    }
    case 'meme_sentence': {
      const explicit = (item.confusableTexts ?? [])
        .filter((c) => c.target && c.target !== item.targetText)
        .slice(0, 3)
        .map((c, i) => ({
          id: `${item.id}-mconf-${i}`,
          text: c.target,
          sub: c.hint || undefined,
          correct: false,
        }));
      const fillers = paddedOthers
        .filter((x) => !explicit.some((e) => e.text === x.targetText))
        .slice(0, Math.max(0, 3 - explicit.length))
        .map((x) => ({
          id: x.id,
          text: x.targetText,
          sub: x.hintText || undefined,
          correct: false,
        }));
      const memeChoices = shuffle([
        { id: item.id, text: item.targetText, sub: item.hintText || undefined, correct: true },
        ...explicit,
        ...fillers,
      ]);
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
        ...paddedOthers.flatMap((x) => x.blocks.slice(0, 1)),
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
        ...paddedOthers.flatMap((x) => x.blocks.slice(0, 1)),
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
      // Preserve '?' and '!' so questions keep their meaning (e.g. "지내요?" vs "지내요").
      const words = trans.replace(/[.,。，]/g, '').split(/\s+/).filter(Boolean);
      const blankCount = words.length >= 4 ? 2 : 1;
      const blankAnswers = words.slice(Math.max(0, words.length - blankCount));
      const keptPrefix = words.slice(0, Math.max(0, words.length - blankCount)).join(' ');
      const baseWord = (w: string) => w.replace(/[.,?!。，？！]/g, '').trim().toLowerCase();
      const synonymClusters: string[][] = [
        ['고마', '고맙', '감사'],
        ['미안', '죄송'],
        ['괜찮', '천만'],
        ['지내', '잘'],
        ['안녕', '반가'],
        ['먹', '드세', '드시'],
        ['마시', '마셔'],
        ['자요', '자세', '주무'],
        ['일하', '일해'],
        ['바빠', '바쁘'],
        ['thank', 'thanks'],
        ['sorry', 'apolog'],
        ['fine', 'well', 'good', 'okay'],
      ];
      const matchesStem = (bw: string, stem: string) => {
        if (/[가-힣]/.test(stem)) return bw.startsWith(stem);
        return (
          bw === stem ||
          bw === `${stem}s` ||
          bw === `${stem}ed` ||
          bw === `${stem}ing` ||
          (stem.length >= 5 && bw.startsWith(stem))
        );
      };
      const isSimilarMeaningWord = (a: string, b: string) => {
        const ba = baseWord(a);
        const bb = baseWord(b);
        if (!ba || !bb) return false;
        if (ba === bb) return true;
        if (ba.length >= 2 && bb.length >= 2 && ba.slice(0, 2) === bb.slice(0, 2)) return true;
        for (const cluster of synonymClusters) {
          if (cluster.some((s) => matchesStem(ba, s)) && cluster.some((s) => matchesStem(bb, s))) {
            return true;
          }
        }
        return false;
      };
      const itemTargets = new Set(item.blankTargets.map((t) => normalizeCompact(t)).filter(Boolean));
      const hasTargetOverlap = (x: SentenceItem) =>
        itemTargets.size > 0 && x.blankTargets.some((t) => itemTargets.has(normalizeCompact(t)));
      const shuffledPool = shuffle(pool.filter((x) => x.id !== item.id));
      // Prioritize sentences that don't share blankTargets (e.g. skip other 谢谢* when quizzing 谢谢你们!).
      const candidateSources = [
        ...paddedOthers.filter((x) => !hasTargetOverlap(x)),
        ...shuffledPool.filter((x) => !hasTargetOverlap(x)),
        ...paddedOthers.filter((x) => hasTargetOverlap(x)),
        ...shuffledPool.filter((x) => hasTargetOverlap(x)),
      ];
      const existingWords: string[] = [...blankAnswers];
      const distractorTranslations: string[] = [];
      for (const x of candidateSources) {
        const toks = (nl === 'ko' ? x.translationKo : x.translationEn)
          .replace(/[.,。，]/g, '')
          .split(/\s+/)
          .filter(Boolean);
        for (const w of toks.slice(-2).reverse()) {
          const bw = baseWord(w);
          if (!bw) continue;
          if (existingWords.some((ex) => isSimilarMeaningWord(w, ex))) continue;
          existingWords.push(w);
          distractorTranslations.push(w);
          break;
        }
        if (distractorTranslations.length >= 3) break;
      }
      const blankPool = shuffle([...blankAnswers, ...distractorTranslations]);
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
 * Generates a Zero-Duplication session for any of the 6 roadmap nodes (15 sessions/chapter: 3-3-3-3-2-1).
 * - Filters out `${itemId}::${exerciseType}` signatures already in `usedInNode`.
 * - Strict 1:1 meme guardrail: ONLY uses this chapter's single explicitly bound meme item (if any) once per chapter.
 * - Progressive difficulty: Learn S1(vocab) -> S2(listen) -> S3(blank); Drill S1(listen blank) -> S2(build) -> S3(hint OFF + 5-pair match).
 * - Node 5 (`review`): mixes current chapter + 25% previous chapter items.
 * - Node 6 (`story`): attaches a real dialogue scene (`dialogueScene`) for auto-play listening before roleplay drills.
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
  const { items, grammarCards, chapterMemes, dialogueScene: richDialogue } = extractChapterItems(
    lang,
    week,
    spec.kind === 'review' ? 0.25 : 0,
  );
  // Node-level prior item usage counts so S1 -> S2 -> S3 always serve fresh items first!
  const nodeItemUseCount = new Map<string, number>();
  for (const sig of usedInNode) {
    const id = sig.split('::')[0];
    if (id) nodeItemUseCount.set(id, (nodeItemUseCount.get(id) ?? 0) + 1);
  }
  const usedMemeIdsGlobal = new Set(
    [...usedInNode, ...usedMemeSignatures]
      .filter((sig) => sig.startsWith('meme-') || sig.includes('::meme_'))
      .map((sig) => sig.split('::')[0]),
  );

  // Node 6 (`story` — 실전 대화): prefer chapter-native rich dialogue, else fall back to DRAMA scene
  let dialogueScene: DramaScene | null = null;
  if (spec.kind === 'story') {
    if (richDialogue) {
      dialogueScene = richDialogue;
    } else {
      const scenes = DRAMA[lang].scenes;
      if (scenes.length > 0) {
        dialogueScene = scenes[(Math.max(1, week) - 1) % scenes.length];
      }
    }
    if (dialogueScene) {
      dialogueScene.lines.forEach((line, li) => {
        const lineText = tokSpeech(lang, line.tokens);
        const blocks = line.tokens
          .map((t) => t.t.replace(/[。，？！?!.,]/g, '').trim())
          .filter(Boolean);
        const finalBlocks = blocks.length >= 2 ? blocks : tokenizeForBlocks(lineText, lang);
        const blankCount = Math.min(2, Math.max(1, Math.floor(finalBlocks.length / 2)));
        items.unshift({
          id: `dlg-${dialogueScene!.id}-${li}`,
          group: li % 2 === 0 ? 'A' : 'B',
          targetText: lineText,
          hintText: line.tokens.map((t) => t.p).filter(Boolean).join(' '),
          translationKo: line.meaning.ko,
          translationEn: line.meaning.en,
          blocks: finalBlocks,
          distractors: finalBlocks.slice(0, 2),
          blankTargets: finalBlocks.slice(Math.max(0, finalBlocks.length - blankCount)),
          acceptedAnswers: [lineText, lineText.replace(/[。，？！?!.,]/g, '').trim()].filter(Boolean),
        });
      });
    }
  }

  const groupItems =
    spec.kind === 'learn_a' || spec.kind === 'practice_a'
      ? items.filter((x) => x.group === 'A')
      : spec.kind === 'learn_b' || spec.kind === 'practice_b'
        ? items.filter((x) => x.group === 'B')
        : items;

  const activePool = groupItems.length >= 4 ? groupItems : items;

  // Strict zero-repeat meme scheduling: each meme image appears AT MOST ONCE per chapter.
  // With rich chapters (3 unique Cat & Dog memes): Practice A S1 -> meme_sentence, Practice B S1 -> meme_blank, Review S1 -> meme_build.
  const eligibleMemes = chapterMemes.filter(
    (m) => canRenderAsMeme(m) && !usedMemeIdsGlobal.has(m.id),
  );
  const memeSlotActive =
    eligibleMemes.length > 0 &&
    sessionNumber === 1 &&
    (spec.kind === 'practice_a' || spec.kind === 'practice_b' || spec.kind === 'review');
  const preferredMeme = memeSlotActive
    ? (spec.kind === 'practice_a'
        ? eligibleMemes.find((m) => m.group === 'A') ?? eligibleMemes[0]
        : spec.kind === 'practice_b'
          ? eligibleMemes.find((m) => m.group === 'B') ?? eligibleMemes[0]
          : eligibleMemes[0])
    : null;
  let usedChapterMemeInSession = false;

  // Grammar mini card + 8-word warm-up ONLY on Session 1 of learn_a / learn_b
  let grammarCard: GrammarMiniCard | null = null;
  if ((spec.kind === 'learn_a' || spec.kind === 'learn_b') && sessionNumber === 1) {
    const gIdx = spec.kind === 'learn_a' ? 0 : Math.min(1, grammarCards.length - 1);
    const baseCard = grammarCards[gIdx] ?? {
      titleKo: spec.kind === 'learn_a' ? '핵심 문법 미니 카드' : '심화 문법 미니 카드',
      titleEn: spec.kind === 'learn_a' ? 'Grammar Mini-Card' : 'Grammar Mini-Card 2',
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

  // Drill S3 defaults hints OFF for authentic real-world recall!
  const defaultShowHint = !(
    (spec.kind === 'practice_a' || spec.kind === 'practice_b') &&
    sessionNumber === 3
  );

  // Progressive 15-session exercise patterns (16–18 Qs/session = 244 Qs/chapter, zero consecutive identical types)
  const patternFor = (kind: NodeKind, sNum: number): ExerciseType[] => {
    if (kind === 'learn_a' || kind === 'learn_b') {
      if (sNum === 1) {
        return [
          'vocab_picture', 'vocab_choice', 'listen_choice', 'vocab_picture',
          'sentence_choice', 'vocab_choice', 'listen_choice', 'sentence_choice',
          'vocab_picture', 'listen_choice', 'vocab_choice', 'sentence_choice',
          'listen_choice', 'vocab_choice', 'sentence_choice', 'matching_pairs',
        ];
      }
      if (sNum === 2) {
        return [
          'listen_choice', 'vocab_choice', 'listen_blank', 'sentence_choice',
          'listen_choice', 'listen_blank', 'translation_blank', 'listen_choice',
          'sentence_choice', 'listen_blank', 'vocab_choice', 'listen_choice',
          'translation_blank', 'listen_blank', 'sentence_choice', 'listen_choice',
        ];
      }
      return [
        'translation_blank', 'sentence_choice', 'listen_blank', 'sentence_build',
        'translation_blank', 'listen_choice', 'sentence_build', 'translation_blank',
        'listen_blank', 'sentence_choice', 'translation_blank', 'sentence_build',
        'listen_choice', 'translation_blank', 'sentence_build', 'matching_pairs',
      ];
    }
    if (kind === 'practice_a' || kind === 'practice_b') {
      if (sNum === 1) {
        return [
          'listen_blank', 'listen_choice', 'translation_blank', kind === 'practice_a' ? 'meme_sentence' : 'meme_blank',
          'listen_blank', 'sentence_choice', 'listen_choice', 'listen_blank',
          'translation_blank', 'sentence_build', 'listen_choice', 'listen_blank',
          'translation_blank', 'sentence_choice', 'listen_blank', 'translation_blank',
        ];
      }
      if (sNum === 2) {
        return [
          'sentence_build', 'translation_blank', 'sentence_build', 'listen_blank',
          'sentence_choice', 'sentence_build', 'listen_choice', 'sentence_build',
          'translation_blank', 'listen_blank', 'sentence_build', 'sentence_choice',
          'translation_blank', 'sentence_build', 'listen_blank', 'sentence_build',
        ];
      }
      // S3: Hint OFF real-mode sentence build + 5-pair matching finale
      return [
        'sentence_build', 'listen_blank', 'translation_blank', 'sentence_build',
        'listen_choice', 'sentence_build', 'translation_blank', 'listen_blank',
        'sentence_build', 'sentence_choice', 'listen_blank', 'sentence_build',
        'translation_blank', 'listen_blank', 'sentence_build', 'matching_pairs',
      ];
    }
    if (kind === 'review') {
      if (sNum === 1) {
        return [
          'translation_blank', 'sentence_build', 'listen_choice', 'meme_build',
          'vocab_choice', 'listen_blank', 'sentence_choice', 'sentence_build',
          'translation_blank', 'listen_choice', 'listen_blank', 'sentence_build',
          'vocab_choice', 'sentence_choice', 'translation_blank', 'listen_choice',
          'sentence_build', 'matching_pairs',
        ];
      }
      return [
        'sentence_build', 'listen_blank', 'sentence_choice', 'translation_blank',
        'listen_choice', 'sentence_build', 'listen_blank', 'vocab_choice',
        'translation_blank', 'sentence_build', 'listen_choice', 'listen_blank',
        'sentence_choice', 'translation_blank', 'sentence_build', 'listen_blank',
        'translation_blank', 'matching_pairs',
      ];
    }
    // story (Node 6: real dialogue roleplay drills)
    return [
      'listen_choice', 'sentence_build', 'listen_blank', 'translation_blank',
      'sentence_choice', 'listen_choice', 'sentence_build', 'listen_blank',
      'translation_blank', 'sentence_choice', 'sentence_build', 'listen_blank',
      'listen_choice', 'translation_blank', 'sentence_build', 'matching_pairs',
    ];
  };

  const targetCount = spec.questionsPerSession;
  const pattern = patternFor(spec.kind, sessionNumber);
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
    // Pass 1: strictly prefer items NEVER seen in this session OR earlier sessions of this node!
    for (const p of pools) {
      const brandNew = p.find(
        (x) =>
          (itemUseCount.get(x.id) ?? 0) === 0 &&
          (nodeItemUseCount.get(x.id) ?? 0) === 0 &&
          x.id !== prevItemId &&
          !usedSet.has(`${x.id}::${t}`) &&
          !newSignatures.includes(`${x.id}::${t}`),
      );
      if (brandNew) return brandNew;
    }
    // Pass 2: prefer items never seen in THIS session (lowest prior node usage first)
    for (const p of pools) {
      const freshInSession = p
        .filter(
          (x) =>
            (itemUseCount.get(x.id) ?? 0) === 0 &&
            x.id !== prevItemId &&
            !usedSet.has(`${x.id}::${t}`) &&
            !newSignatures.includes(`${x.id}::${t}`),
        )
        .sort((a, b) => (nodeItemUseCount.get(a.id) ?? 0) - (nodeItemUseCount.get(b.id) ?? 0))[0];
      if (freshInSession) return freshInSession;
    }
    // Pass 3: allow at most a 2nd appearance (uses <= maxUsesAllowed) on a different exercise type & non-consecutive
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
      if (preferredMeme && !usedChapterMemeInSession) {
        const sig = `${preferredMeme.id}::${desired}`;
        if (!usedSet.has(sig) && !newSignatures.includes(sig)) {
          pickedItem = preferredMeme;
          usedChapterMemeInSession = true;
        }
      }
      if (!pickedItem) {
        // Strict guardrail: never recycle global memes or show unmapped images -> fall back to listen_blank / translation_blank
        desired = prevType === 'listen_blank' ? 'translation_blank' : 'listen_blank';
      }
    }

    if (!pickedItem) {
      // Node 5 (`review`): actively schedule ~25% previous-chapter items (every 4th slot) when week > 1
      if (spec.kind === 'review' && week > 1 && slot % 4 === 0 && desired !== 'matching_pairs') {
        const isWordSlot = desired === 'vocab_choice' || desired === 'vocab_picture';
        const prevPool = fullBag.filter((x) =>
          isWordSlot
            ? x.id.startsWith('prev-') && !x.id.startsWith('prev-s-')
            : x.id.startsWith('prev-s-'),
        );
        pickedItem = prevPool.find(
          (x) =>
            (itemUseCount.get(x.id) ?? 0) === 0 &&
            x.id !== prevItemId &&
            !usedSet.has(`${x.id}::${desired}`) &&
            !newSignatures.includes(`${x.id}::${desired}`),
        );
      }
      if (!pickedItem) {
        pickedItem = pickUnusedForType(desired, 2);
      }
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
          const found = pickUnusedForType(alt, 2);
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
    dialogueScene,
    defaultShowHint,
    questions,
    newSignatures,
  };
}
