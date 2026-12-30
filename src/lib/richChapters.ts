// Language-agnostic Rich Chapter blueprint shared by Momoring's HelloChinese-style curriculum.
// Pilot: Chinese Chapters 1–5 (richChaptersZh.ts). Copy this exact schema for ja / en / tr / id next.
import type { DramaScene, Look } from '../drama';
import { CAT_DOG_MEMES } from './catDogMemes';
import type { GrammarMiniCard } from './quizEngine';
import { getRichChapterZh } from './richChaptersZh';
import type { CatDogMemeId, LangCode, SentenceItem } from './upgradeTypes';

export interface RichWordSpec {
  id: string;
  group: 'A' | 'B';
  target: string;
  hint: string;
  meaningKo: string;
  meaningEn: string;
  pos: string;
  emoji?: string;
  confusableIds?: string[];
}

export interface RichConfusableText {
  target: string;
  hint?: string;
  translationKo: string;
  translationEn: string;
}

export interface RichSentenceSpec {
  id: string;
  group: 'A' | 'B';
  target: string;
  hint: string;
  ko: string;
  en: string;
  literalKo: string;
  literalEn: string;
  blocks: string[];
  blankTargets: string[];
  distractors: string[];
  acceptedAnswers?: string[];
  confusableTexts?: RichConfusableText[];
  memeId?: CatDogMemeId;
  memeCaptionKo?: string;
  memeCaptionEn?: string;
}

export interface RichGrammarSpec {
  group: 'A' | 'B';
  titleKo: string;
  titleEn: string;
  bodyKo: string;
  bodyEn: string;
  exampleIds: string[];
}

export interface RichDialogueLine {
  who: string;
  target: string;
  hint: string;
  ko: string;
  en: string;
}

export interface RichChatPair {
  id: string;
  speaker: 'A' | 'B';
  prompt: string;
  promptHint: string;
  promptKo: string;
  promptEn: string;
  reply: string;
  replyHint: string;
  replyKo: string;
  replyEn: string;
  wrongReplies: { text: string; hint: string }[];
}

export interface RichChapterSpec {
  lang: LangCode;
  week: number;
  titleKo: string;
  titleEn: string;
  grammar: RichGrammarSpec[];
  words: RichWordSpec[];
  sentences: RichSentenceSpec[];
  dialogueTitleKo: string;
  dialogueTitleEn: string;
  dialogue: RichDialogueLine[];
  chatPairs?: RichChatPair[];
}

export function getRichChapter(lang: LangCode, week: number): RichChapterSpec | null {
  if (lang === 'zh') return getRichChapterZh(week);
  return null;
}

export function richChapterToData(ch: RichChapterSpec): {
  items: SentenceItem[];
  grammarCards: GrammarMiniCard[];
  chapterMemes: SentenceItem[];
  dialogueScene: DramaScene;
  chatPairs: RichChatPair[];
} {
  const sentById = new Map(ch.sentences.map((s) => [s.id, s]));
  const items: SentenceItem[] = [];
  const chapterMemes: SentenceItem[] = [];

  for (const s of ch.sentences) {
    const memeMeta = s.memeId ? CAT_DOG_MEMES[s.memeId] : undefined;
    const item: SentenceItem = {
      id: s.id,
      group: s.group,
      targetText: s.target,
      hintText: s.hint,
      translationKo: s.ko,
      translationEn: s.en,
      literalKo: s.literalKo,
      literalEn: s.literalEn,
      blocks: s.blocks,
      distractors: s.distractors,
      blankTargets: s.blankTargets,
      acceptedAnswers: s.acceptedAnswers && s.acceptedAnswers.length > 0
        ? s.acceptedAnswers
        : [s.target, s.target.replace(/[。，？！?!.,]/g, '').trim()].filter(Boolean),
      confusableTexts: s.confusableTexts,
      ...(memeMeta
        ? {
            memeTemplateId: memeMeta.id,
            memeTag: memeMeta.id,
            memeImageUrl: memeMeta.src,
            memeOverlaySymbol: memeMeta.overlaySymbol,
            memeCaptionKo: s.memeCaptionKo ?? memeMeta.captionKo,
            memeCaptionEn: s.memeCaptionEn ?? memeMeta.captionEn,
          }
        : {}),
    };
    items.push(item);
    if (memeMeta) chapterMemes.push(item);
  }

  for (const w of ch.words) {
    items.push({
      id: w.id,
      group: w.group,
      targetText: w.target,
      hintText: w.hint,
      translationKo: w.meaningKo,
      translationEn: w.meaningEn,
      blocks: [w.target],
      distractors: ch.words
        .filter((x) => x.id !== w.id && x.pos === w.pos)
        .slice(0, 3)
        .map((x) => x.target),
      blankTargets: [w.target],
      acceptedAnswers: [w.target],
      pictureEmoji: w.emoji,
      pos: w.pos,
      confusableIds: w.confusableIds,
    });
  }

  const grammarCards: GrammarMiniCard[] = ch.grammar.map((g) => ({
    titleKo: g.titleKo,
    titleEn: g.titleEn,
    bodyKo: g.bodyKo,
    bodyEn: g.bodyEn,
    examples: g.exampleIds
      .map((eid) => sentById.get(eid))
      .filter((x): x is RichSentenceSpec => !!x)
      .slice(0, 2)
      .map((ex) => ({
        target: ex.target,
        hint: ex.hint,
        meaningKo: ex.ko,
        meaningEn: ex.en,
      })),
  }));

  const castByLang: Record<LangCode, Record<'A' | 'B', { name: string; look: Look }>> = {
    zh: { A: { name: '小美', look: 'bob' }, B: { name: '老师', look: 'glasses' } },
    ja: { A: { name: 'ゆい', look: 'bob' }, B: { name: 'はると', look: 'shortHair' } },
    en: { A: { name: 'Emma', look: 'ponytail' }, B: { name: 'Liam', look: 'shortHair' } },
    tr: { A: { name: 'Elif', look: 'longHair' }, B: { name: 'Mert', look: 'shortHair' } },
    id: { A: { name: 'Sari', look: 'bob' }, B: { name: 'Budi', look: 'glasses' } },
  };

  const dialogueScene: DramaScene = {
    id: `rich-${ch.lang}-ch${ch.week}`,
    title: ch.dialogueTitleKo,
    sub: { ko: ch.dialogueTitleKo, en: ch.dialogueTitleEn },
    cast: castByLang[ch.lang],
    lines: ch.dialogue.map((l, idx) => ({
      who: l.who === 'B' ? 'B' : l.who === 'A' ? 'A' : (idx % 2 === 0 ? 'A' : 'B'),
      tokens: [{ t: l.target, p: l.hint }],
      meaning: { ko: l.ko, en: l.en },
      note: { ko: '', en: '' },
      words: [],
      grammar: [],
    })),
    words: [],
    grammar: [],
    orders: [],
    story: [],
    situations: [],
  };

  return { items, grammarCards, chapterMemes, dialogueScene, chatPairs: ch.chatPairs ?? [] };
}
