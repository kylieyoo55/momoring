// Retention Quiz Runner for Momoring's 6-Node Roadmap:
// - Grammar Mini Card (learn_a / learn_b)
// - 6+ Exercise Types (translation_blank, vocab_choice/picture, listen_blank with 0.7x slow & hint toggle,
//   sentence_choice, 5-pair matching_pairs, 3-format zero-duplication meme quizzes: MCQ, blank, build)
// - Combo x2!, Combo x3! banner starting at 2 streak
// - PREVIOUS MISTAKE forced review queue (first-attempt accuracy!)
// - Another possible answer feedback for acceptedAnswers
// - Mascot retention exit modal ("Oh no! Don't go!")
// - Completion card: Total XP, Time spent ("04:03 Fast!"), Accuracy ("86% Well done!") + Firebase Save Prompt
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useScreenSize } from '../components/DeviceFrame';
import { MemeCard } from '../components/MemeCard';
import { SaveToFirebaseModal } from '../components/SaveToFirebaseModal';
import { LANGS, type NL } from '../content';
import { canRenderAsMeme } from '../lib/memeLibrary';
import { CHAPTER_NODES, emptyNodeProgress, nodeProgressKey, nodeSpecAt } from '../lib/nodeRoadmap';
import { buildNodeSession, evaluateAcceptedAnswer, safeQuizHint, type GrammarMiniCard, type QuizQuestion } from '../lib/quizEngine';
import { shuffle } from '../lib/shuffle';
import { useMatchPairs } from '../lib/useMatchPairs';
import type { LangCode } from '../lib/upgradeTypes';
import { useAuth } from '../lib/auth';
import { useNav } from '../nav';
import { playSfx, preloadSfx } from '../sfx';
import { courseKey, nextStreak, todayStr, useCourseProgress, useStore } from '../store';
import { C, shadow } from '../theme';
import { BigRound, CTA, Card, FullMascot, Mascot, Option, Progress, RoundIcon, Screen, SpeakerBtn, Tap, ZhAnnotatedText, say, stopAllSpeech } from '../ui';

const HINT_LABEL: Record<LangCode, { ko: string; en: string }> = {
  zh: { ko: '병음 힌트', en: 'Pinyin' },
  ja: { ko: '후리가나', en: 'Furigana' },
  en: { ko: '표현 힌트', en: 'Hint' },
  tr: { ko: '접미사 힌트', en: 'Suffixes' },
  id: { ko: '접사 힌트', en: 'Affixes' },
};

function formatMMSS(totalSec: number): string {
  const s = Math.max(1, Math.round(totalSec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function paceTag(totalSec: number, ko: boolean): string {
  if (totalSec <= 600) return ko ? 'Fast!' : 'Fast!';
  if (totalSec <= 960) return ko ? 'Steady!' : 'Great pace!';
  return ko ? 'Thorough!' : 'Careful!';
}

function accTag(acc: number, ko: boolean): string {
  if (acc >= 95) return ko ? 'Perfect!' : 'Perfect!';
  if (acc >= 80) return ko ? 'Well done!' : 'Well done!';
  if (acc >= 60) return ko ? 'Good job!' : 'Good job!';
  return ko ? 'Keep going!' : 'Keep going!';
}

function GrammarMiniView({
  card,
  lang,
  tts,
  nl,
  showHint,
  onStart,
}: {
  card: GrammarMiniCard;
  lang: LangCode;
  tts: string;
  nl: NL;
  showHint: boolean;
  onStart: () => void;
}) {
  const ko = nl === 'ko';
  const inlinePy = showHint && lang === 'zh';
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 16 }}>
        <Card style={{ padding: 22 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
            <View style={{ backgroundColor: C.coralSoft, borderRadius: 999, paddingHorizontal: 11, paddingVertical: 4 }}>
              <ZhAnnotatedText
                text={`📖 ${ko ? card.titleKo : card.titleEn}`}
                showPinyin={inlinePy}
                style={{ fontSize: 11.5, fontWeight: '800', color: C.coralText }}
                pinyinStyle={{ fontSize: 10.5, color: C.coralText }}
              />
            </View>
          </View>
          <ZhAnnotatedText
            text={ko ? card.bodyKo : card.bodyEn}
            showPinyin={inlinePy}
            style={{ fontSize: 17.5, fontWeight: '700', color: C.text, lineHeight: 27 }}
            pinyinStyle={{ fontSize: 14.5, color: C.coralText, fontWeight: '600' }}
          />
          <View style={{ marginTop: 18, gap: 10 }}>
            {card.examples.map((ex, idx) => (
              <Tap key={idx} onPress={() => say(ex.target, tts)}>
                <View style={{ backgroundColor: '#FFF7F3', borderWidth: 1, borderColor: C.lineSoft, borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 18, fontWeight: '800', color: C.text }}>{ex.target}</Text>
                    {showHint && ex.hint ? <Text style={{ fontSize: 13, color: C.coralText, marginTop: 2 }}>{ex.hint}</Text> : null}
                    <Text style={{ fontSize: 13.5, color: C.sub, marginTop: 4 }}>{ko ? ex.meaningKo : ex.meaningEn}</Text>
                  </View>
                  <SpeakerBtn onPress={() => say(ex.target, tts)} size={34} />
                </View>
              </Tap>
            ))}
          </View>
        </Card>
        {card.vocabPreview && card.vocabPreview.length > 0 ? (
          <Card style={{ padding: 18, marginTop: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <View style={{ backgroundColor: '#FFF4E6', borderRadius: 999, paddingHorizontal: 11, paddingVertical: 4 }}>
                <Text style={{ fontSize: 11.5, fontWeight: '800', color: '#C2410C' }}>
                  🎧 {ko ? '핵심 단어 미리 듣기' : 'Key Vocabulary Warm-up'} ({card.vocabPreview.length})
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {card.vocabPreview.map((w, idx) => (
                <Tap key={`${w.target}-${idx}`} onPress={() => say(w.target, tts)} style={{ width: '48.5%' }}>
                  <View style={{ backgroundColor: '#FFF9F6', borderWidth: 1, borderColor: C.lineSoft, borderRadius: 14, padding: 11 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                      <Text style={{ fontSize: 15.5, fontWeight: '800', color: C.text, flexShrink: 1 }}>{w.target}</Text>
                      <Ionicons name="volume-medium" size={16} color={C.coral} />
                    </View>
                    {showHint && w.hint ? (
                      <Text style={{ fontSize: 11.5, color: C.coralText, marginTop: 2 }}>{w.hint}</Text>
                    ) : null}
                    <Text style={{ fontSize: 12, color: C.sub, marginTop: 3 }}>{ko ? w.meaningKo : w.meaningEn}</Text>
                  </View>
                </Tap>
              ))}
            </View>
          </Card>
        ) : null}
      </ScrollView>
      <View style={{ paddingHorizontal: 20, paddingBottom: 18 }}>
        <CTA label={ko ? '이해했어요 · 퀴즈 시작' : 'Got it · Start quiz'} onPress={onStart} />
      </View>
    </View>
  );
}

/** 5-Pair Matching Widget */
function FivePairMatcher({
  pairs,
  lang,
  tts,
  nl,
  showHint,
  locked,
  onComplete,
}: {
  pairs: NonNullable<QuizQuestion['matchPairs']>;
  lang: LangCode;
  tts: string;
  nl: NL;
  showHint: boolean;
  locked: boolean;
  onComplete: (ok: boolean, answer: string) => void;
}) {
  const ko = nl === 'ko';
  const { s } = useStore();
  const [rightOrder] = useState(() => shuffle(pairs.map((_, idx) => idx)));
  const { leftSel, rightSel, matched, shakeX, pickLeft, pickRight, isLeftBad, isRightBad } = useMatchPairs({
    total: pairs.length,
    locked,
    onCorrect: () => playSfx('correct', s.sound),
    onWrong: () => playSfx('wrong', s.sound),
    onAllMatched: (mistakes) => onComplete(mistakes <= 1, ko ? '5쌍 짝맞추기 완료!' : 'All 5 pairs matched!'),
  });

  const maxLen = Math.max(
    0,
    ...pairs.map((p) => Math.max(p.target.length, (ko ? p.meaningKo : p.meaningEn).length)),
  );
  const cardHeight = maxLen > 32 ? 104 : maxLen > 18 ? 84 : 76;

  const pairMeanings = pairs.map((x) => (ko ? x.meaningKo : x.meaningEn));

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.text, textAlign: 'center', marginBottom: 12 }}>
        {ko ? '5쌍 짝맞추기 · 왼쪽 원어와 오른쪽 뜻을 연결하세요' : 'Match all 5 pairs · Tap in any order'}
      </Text>
      <View style={{ gap: 9 }}>
        {pairs.map((p, rowIdx) => {
          const rightIdx = rightOrder[rowIdx];
          const rp = pairs[rightIdx];
          const leftDone = matched.includes(rowIdx);
          const leftActive = leftSel === rowIdx;
          const leftBad = isLeftBad(rowIdx);
          const rightDone = matched.includes(rightIdx);
          const rightActive = rightSel === rightIdx;
          const rightBad = isRightBad(rightIdx);
          const safeHint = safeQuizHint(p.hint, lang, pairMeanings, true);
          return (
            <View key={`row-${p.id}`} style={{ flexDirection: 'row', gap: 10 }}>
              {/* Left: target + hint */}
              <Animated.View style={{ flex: 1, transform: [{ translateX: leftBad ? shakeX : 0 }] }}>
                <Tap
                  onPress={leftDone || locked ? undefined : () => { say(p.target, tts); pickLeft(rowIdx); }}
                >
                  <View
                    style={{
                      height: cardHeight,
                      overflow: 'hidden',
                      borderRadius: 15,
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: leftDone ? C.greenBg : leftBad ? '#FFF0EE' : leftActive ? '#FCDCD5' : '#fff',
                      borderWidth: 1.5,
                      borderColor: leftDone ? C.greenLine : leftBad ? '#DC2626' : leftActive ? C.coral : C.line,
                      opacity: leftDone ? 0.55 : 1,
                    }}
                  >
                    <Text selectable={false} numberOfLines={3} style={{ fontSize: 15.5, fontWeight: '800', color: C.text, textAlign: 'center' }}>
                      {p.target}
                    </Text>
                    {showHint && safeHint ? (
                      <Text selectable={false} numberOfLines={1} style={{ fontSize: 11, color: C.sub, marginTop: 2, textAlign: 'center' }}>
                        {safeHint}
                      </Text>
                    ) : null}
                  </View>
                </Tap>
              </Animated.View>
              {/* Right: meaning */}
              <Animated.View style={{ flex: 1, transform: [{ translateX: rightBad ? shakeX : 0 }] }}>
                <Tap onPress={rightDone || locked ? undefined : () => pickRight(rightIdx)}>
                  <View
                    style={{
                      height: cardHeight,
                      overflow: 'hidden',
                      borderRadius: 15,
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: rightDone ? C.greenBg : rightBad ? '#FFF0EE' : rightActive ? '#FCDCD5' : '#fff',
                      borderWidth: 1.5,
                      borderColor: rightDone ? C.greenLine : rightBad ? '#DC2626' : rightActive ? C.coral : C.line,
                      opacity: rightDone ? 0.55 : 1,
                    }}
                  >
                    <Text selectable={false} numberOfLines={3} style={{ fontSize: 14, fontWeight: '700', color: C.text, textAlign: 'center' }}>
                      {ko ? rp.meaningKo : rp.meaningEn}
                    </Text>
                  </View>
                </Tap>
              </Animated.View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

/** Blank-block builder for `translation_blank` and `listen_blank` */
function BlankBlockQuiz({
  q,
  lang,
  tts,
  nl,
  showHint,
  locked,
  onSubmit,
}: {
  q: QuizQuestion;
  lang: LangCode;
  tts: string;
  nl: NL;
  showHint: boolean;
  locked: boolean;
  onSubmit: (ok: boolean, answer: string, matchedAlternate?: string) => void;
}) {
  const ko = nl === 'ko';
  const targets = q.blankAnswers ?? [];
  const pool = q.blankPool ?? [];
  const [chosen, setChosen] = useState<number[]>([]);
  const isListen = q.type === 'listen_blank';
  const prefix = q.blankPromptParts?.[0] ?? '';
  const safeItemHint = safeQuizHint(
    q.item.hintText,
    lang,
    [ko ? q.item.translationKo : q.item.translationEn, ...(q.blankAnswers ?? [])],
    q.item.id.startsWith('word-'),
  );

  useEffect(() => {
    say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath);
  }, [q.signature, q.item.targetText, q.item.audioStoragePath, tts]);

  const togglePick = (idx: number) => {
    if (locked) return;
    if (chosen.includes(idx)) {
      setChosen(chosen.filter((x) => x !== idx));
    } else if (chosen.length < targets.length) {
      setChosen([...chosen, idx]);
    }
  };

  const check = () => {
    const pickedWords = chosen.map((idx) => pool[idx]);
    const joiner = isListen && (lang === 'zh' || lang === 'ja') ? '' : ' ';
    const userFull = [prefix, ...pickedWords].filter(Boolean).join(joiner);
    const expectedFull = isListen
      ? q.item.targetText
      : ko ? q.item.translationKo : q.item.translationEn;
    const expectedBlanks = targets.join(joiner);
    const userBlanks = pickedWords.join(joiner);

    // Check exact blank match OR full-sentence acceptedAnswers match
    const direct = evaluateAcceptedAnswer(userBlanks, expectedBlanks);
    if (direct.ok) {
      onSubmit(true, expectedFull);
      return;
    }
    const fullCheck = evaluateAcceptedAnswer(userFull, expectedFull, isListen ? q.item.acceptedAnswers : undefined);
    onSubmit(fullCheck.ok, expectedFull, fullCheck.matchedAlternate);
  };

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.text, textAlign: 'center', marginBottom: 12 }}>
        {isListen
          ? ko ? '음성을 듣고 빈칸을 단어 블록으로 채우세요' : 'Listen and fill the blanks with word blocks'
          : ko ? '원어 문장을 듣고 해석의 핵심 빈칸을 채우세요' : 'Fill in the missing translation blocks'}
      </Text>

      <Card style={{ padding: 18, marginBottom: 16, alignItems: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <BigRound icon="volume-high" size={58} onPress={() => say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath)} />
          {/* 0.7x slow playback reuses cached MP3 via audio.playbackRate = 0.7 */}
          <Pressable
            onPress={() => say(q.item.targetText, tts, 0.7, false, undefined, q.item.audioStoragePath)}
            style={{ backgroundColor: '#FFF4EE', borderWidth: 1.5, borderColor: '#F2D5C8', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 6 }}
          >
            <Text style={{ fontSize: 15 }}>🐢</Text>
            <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.coralText }}>0.7x</Text>
          </Pressable>
        </View>

        {!isListen ? (
          <>
            <Text style={{ fontSize: 22, fontWeight: '800', color: C.text, textAlign: 'center', marginTop: 12 }}>
              {q.item.targetText}
            </Text>
            {showHint && safeItemHint ? (
              <Text style={{ fontSize: 13.5, color: C.coralText, marginTop: 4, textAlign: 'center' }}>
                {safeItemHint}
              </Text>
            ) : null}
          </>
        ) : (
          <>
            {showHint && safeItemHint ? (
              <Text style={{ fontSize: 13.5, color: C.coralText, marginTop: 10, textAlign: 'center', fontWeight: '600' }}>
                💡 {safeItemHint}
              </Text>
            ) : null}
            <Text style={{ fontSize: 14, color: C.sub, marginTop: 8, textAlign: 'center' }}>
              {ko ? q.item.translationKo : q.item.translationEn}
            </Text>
          </>
        )}
      </Card>

      {/* Sentence with blank slots */}
      <View
        style={{
          backgroundColor: '#fff',
          borderWidth: 1.5,
          borderColor: C.line,
          borderRadius: 16,
          padding: 16,
          marginBottom: 16,
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 8,
        }}
      >
        {prefix ? <Text style={{ fontSize: 17, fontWeight: '700', color: C.text }}>{prefix}</Text> : null}
        {targets.map((_, slotIdx) => {
          const pickedIdx = chosen[slotIdx];
          const text = pickedIdx !== undefined ? pool[pickedIdx] : '______';
          return (
            <Pressable
              key={slotIdx}
              onPress={() => {
                if (locked || pickedIdx === undefined) return;
                setChosen(chosen.filter((_, k) => k !== slotIdx));
              }}
              style={{
                backgroundColor: pickedIdx !== undefined ? '#FCDCD5' : '#F8F2F0',
                borderWidth: 1.5,
                borderStyle: pickedIdx !== undefined ? 'solid' : 'dashed',
                borderColor: pickedIdx !== undefined ? C.coral : '#D6C4BE',
                borderRadius: 11,
                paddingHorizontal: 12,
                paddingVertical: 7,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '800', color: pickedIdx !== undefined ? C.coralText : C.muted }}>
                {text}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Word blocks pool */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 9 }}>
        {pool.map((word, idx) => {
          const used = chosen.includes(idx);
          return (
            <Tap key={`${word}-${idx}`} onPress={used || locked ? undefined : () => togglePick(idx)}>
              <View
                style={{
                  backgroundColor: used ? '#F3ECE9' : '#fff',
                  borderWidth: 1.5,
                  borderColor: used ? '#E7DDD9' : C.line,
                  borderRadius: 13,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  opacity: used ? 0.35 : 1,
                  ...shadow,
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: '700', color: C.text }}>{word}</Text>
              </View>
            </Tap>
          );
        })}
      </View>

      <View style={{ flex: 1, minHeight: 14 }} />
      {!locked ? (
        <CTA
          label={ko ? '정답 확인' : 'Check'}
          arrow={false}
          disabled={chosen.length !== targets.length}
          onPress={check}
        />
      ) : null}
    </View>
  );
}

/** Meme Format 2: Middle word-block fill (`meme_blank`) */
function MemeBlankQuiz({
  q,
  lang,
  tts,
  nl,
  showHint,
  locked,
  onSubmit,
}: {
  q: QuizQuestion;
  lang: LangCode;
  tts: string;
  nl: NL;
  showHint: boolean;
  locked: boolean;
  onSubmit: (ok: boolean, answer: string, matchedAlternate?: string) => void;
}) {
  const ko = nl === 'ko';
  const segments = q.memeBlankSegments ?? [];
  const targets = q.blankAnswers ?? [];
  const pool = q.blankPool ?? [];
  const [chosen, setChosen] = useState<(number | null)[]>(() => targets.map(() => null));
  const joiner = lang === 'zh' || lang === 'ja' ? '' : ' ';

  const filledCount = chosen.filter((x) => x !== null).length;

  const togglePick = (poolIdx: number) => {
    if (locked) return;
    const existingSlot = chosen.indexOf(poolIdx);
    if (existingSlot !== -1) {
      setChosen((prev) => prev.map((v, k) => (k === existingSlot ? null : v)));
      return;
    }
    const emptySlot = chosen.indexOf(null);
    if (emptySlot === -1) return;
    setChosen((prev) => prev.map((v, k) => (k === emptySlot ? poolIdx : v)));
  };

  const check = () => {
    const pickedWords = chosen.map((pIdx) => (pIdx !== null ? pool[pIdx] : ''));
    const userBlanks = pickedWords.join(joiner);
    const expectedBlanks = targets.join(joiner);
    const userFull = segments
      .map((seg) => (seg.kind === 'text' ? seg.text : pickedWords[seg.slotIndex] ?? ''))
      .filter(Boolean)
      .join(joiner);

    say(q.item.targetText, tts);
    const direct = evaluateAcceptedAnswer(userBlanks, expectedBlanks);
    if (direct.ok) {
      onSubmit(true, q.item.targetText);
      return;
    }
    const fullCheck = evaluateAcceptedAnswer(userFull, q.item.targetText, q.item.acceptedAnswers);
    onSubmit(fullCheck.ok, q.item.targetText, fullCheck.matchedAlternate);
  };

  if (!canRenderAsMeme(q.item)) return null;
  const safeItemHint = safeQuizHint(
    q.item.hintText,
    lang,
    [ko ? q.item.translationKo : q.item.translationEn, ...(q.blankAnswers ?? [])],
    false,
  );

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 15.5, fontWeight: '800', color: C.coralText, textAlign: 'center', marginBottom: 10 }}>
        🐾 {ko ? '그림을 보고 중간 빈칸에 단어 블럭을 채우세요!' : 'Fill the blank with the right word block!'}
      </Text>
      <MemeCard lang={lang} templateId={q.item.memeTemplateId} overlaySymbol={q.item.memeOverlaySymbol} nl={nl} />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginVertical: 12 }}>
        <Text style={{ fontSize: 15, fontWeight: '700', color: C.text, textAlign: 'center', flexShrink: 1 }}>
          “{ko ? q.item.translationKo : q.item.translationEn}”
        </Text>
        <SpeakerBtn onPress={() => say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath)} size={34} />
      </View>
      {showHint && safeItemHint ? (
        <Text style={{ fontSize: 13, color: C.coralText, textAlign: 'center', marginBottom: 10, fontWeight: '600' }}>
          💡 {safeItemHint}
        </Text>
      ) : null}

      <View
        style={{
          backgroundColor: '#fff',
          borderWidth: 1.5,
          borderColor: C.line,
          borderRadius: 16,
          padding: 16,
          marginBottom: 16,
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        {segments.map((seg, i) => {
          if (seg.kind === 'text') {
            return (
              <Text key={`t-${i}`} style={{ fontSize: 18, fontWeight: '800', color: C.text }}>
                {seg.text}
              </Text>
            );
          }
          const pickedIdx = chosen[seg.slotIndex];
          const text = pickedIdx !== null ? pool[pickedIdx] : '______';
          return (
            <Pressable
              key={`b-${seg.slotIndex}`}
              onPress={() => {
                if (locked || pickedIdx === null) return;
                setChosen((prev) => prev.map((v, k) => (k === seg.slotIndex ? null : v)));
              }}
              style={{
                backgroundColor: pickedIdx !== null ? '#FCDCD5' : '#F8F2F0',
                borderWidth: 1.5,
                borderStyle: pickedIdx !== null ? 'solid' : 'dashed',
                borderColor: pickedIdx !== null ? C.coral : '#D6C4BE',
                borderRadius: 11,
                paddingHorizontal: 12,
                paddingVertical: 7,
              }}
            >
              <Text style={{ fontSize: 16.5, fontWeight: '800', color: pickedIdx !== null ? C.coralText : C.muted }}>
                {text}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 9 }}>
        {pool.map((word, idx) => {
          const used = chosen.includes(idx);
          return (
            <Tap key={`${word}-${idx}`} onPress={used || locked ? undefined : () => togglePick(idx)}>
              <View
                style={{
                  backgroundColor: used ? '#F3ECE9' : '#fff',
                  borderWidth: 1.5,
                  borderColor: used ? '#E7DDD9' : C.line,
                  borderRadius: 13,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  opacity: used ? 0.35 : 1,
                  ...shadow,
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: '700', color: C.text }}>{word}</Text>
              </View>
            </Tap>
          );
        })}
      </View>

      <View style={{ flex: 1, minHeight: 14 }} />
      {!locked ? (
        <CTA
          label={ko ? '정답 확인' : 'Check'}
          arrow={false}
          disabled={filledCount !== targets.length}
          onPress={check}
        />
      ) : null}
    </View>
  );
}

/** Meme Format 3: Full sentence builder (`meme_build`) */
function MemeBuildQuiz({
  q,
  lang,
  tts,
  nl,
  showHint,
  locked,
  onSubmit,
}: {
  q: QuizQuestion;
  lang: LangCode;
  tts: string;
  nl: NL;
  showHint: boolean;
  locked: boolean;
  onSubmit: (ok: boolean, answer: string, matchedAlternate?: string) => void;
}) {
  const ko = nl === 'ko';
  const pool = q.buildPool ?? [];
  const [chosen, setChosen] = useState<number[]>([]);
  const joiner = lang === 'zh' || lang === 'ja' ? '' : ' ';

  const togglePick = (poolIdx: number) => {
    if (locked) return;
    if (chosen.includes(poolIdx)) {
      setChosen((prev) => prev.filter((x) => x !== poolIdx));
    } else {
      setChosen((prev) => [...prev, poolIdx]);
    }
  };

  const check = () => {
    const assembled = chosen.map((pIdx) => pool[pIdx]).join(joiner);
    say(q.item.targetText, tts);
    const res = evaluateAcceptedAnswer(assembled, q.item.targetText, q.item.acceptedAnswers);
    onSubmit(res.ok, q.item.targetText, res.matchedAlternate);
  };

  if (!canRenderAsMeme(q.item)) return null;
  const safeItemHint = safeQuizHint(
    q.item.hintText,
    lang,
    [ko ? q.item.translationKo : q.item.translationEn, q.item.targetText],
    false,
  );

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 15.5, fontWeight: '800', color: C.coralText, textAlign: 'center', marginBottom: 10 }}>
        🐾 {ko ? '그림에 맞는 문장을 단어 블럭으로 만드세요!' : 'Build the sentence that matches this meme!'}
      </Text>
      <MemeCard lang={lang} templateId={q.item.memeTemplateId} overlaySymbol={q.item.memeOverlaySymbol} nl={nl} />
      <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.text, textAlign: 'center', marginTop: 12, marginBottom: showHint && safeItemHint ? 4 : 12 }}>
        “{ko ? q.item.translationKo : q.item.translationEn}”
      </Text>
      {showHint && safeItemHint ? (
        <Text style={{ fontSize: 13, color: C.coralText, textAlign: 'center', marginBottom: 12, fontWeight: '600' }}>
          💡 {safeItemHint}
        </Text>
      ) : null}

      <View
        style={{
          minHeight: 62,
          backgroundColor: '#fff',
          borderWidth: 1.5,
          borderColor: chosen.length ? C.coral : C.line,
          borderRadius: 16,
          padding: 12,
          marginBottom: 16,
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: chosen.length ? 'flex-start' : 'center',
          gap: 8,
        }}
      >
        {chosen.length === 0 ? (
          <Text style={{ fontSize: 13.5, color: C.muted, fontWeight: '600' }}>
            {ko ? '아래 단어 블럭을 순서대로 눌러 문장을 만드세요' : 'Tap word blocks in order to build the sentence'}
          </Text>
        ) : (
          chosen.map((pIdx, orderIdx) => (
            <Pressable
              key={`tray-${pIdx}-${orderIdx}`}
              onPress={() => {
                if (locked) return;
                setChosen((prev) => prev.filter((_, k) => k !== orderIdx));
              }}
              style={{
                backgroundColor: '#FCDCD5',
                borderWidth: 1.5,
                borderColor: C.coral,
                borderRadius: 12,
                paddingHorizontal: 13,
                paddingVertical: 8,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '800', color: C.coralText }}>{pool[pIdx]}</Text>
            </Pressable>
          ))
        )}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 9 }}>
        {pool.map((word, idx) => {
          const used = chosen.includes(idx);
          return (
            <Tap key={`${word}-${idx}`} onPress={used || locked ? undefined : () => togglePick(idx)}>
              <View
                style={{
                  backgroundColor: used ? '#F3ECE9' : '#fff',
                  borderWidth: 1.5,
                  borderColor: used ? '#E7DDD9' : C.line,
                  borderRadius: 13,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  opacity: used ? 0.35 : 1,
                  ...shadow,
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: '700', color: C.text }}>{word}</Text>
              </View>
            </Tap>
          );
        })}
      </View>

      <View style={{ flex: 1, minHeight: 14 }} />
      {!locked ? (
        <CTA
          label={ko ? '정답 확인' : 'Check'}
          arrow={false}
          disabled={chosen.length === 0}
          onPress={check}
        />
      ) : null}
    </View>
  );
}

/** Sentence Builder for regular chapter sentences (`sentence_build`) */
function SentenceBuildQuiz({
  q,
  lang,
  tts,
  nl,
  showHint,
  locked,
  onSubmit,
}: {
  q: QuizQuestion;
  lang: LangCode;
  tts: string;
  nl: NL;
  showHint: boolean;
  locked: boolean;
  onSubmit: (ok: boolean, answer: string, matchedAlternate?: string) => void;
}) {
  const ko = nl === 'ko';
  const pool = q.buildPool ?? [];
  const [chosen, setChosen] = useState<number[]>([]);
  const joiner = lang === 'zh' || lang === 'ja' ? '' : ' ';

  const togglePick = (poolIdx: number) => {
    if (locked) return;
    if (chosen.includes(poolIdx)) {
      setChosen((prev) => prev.filter((x) => x !== poolIdx));
    } else {
      setChosen((prev) => [...prev, poolIdx]);
    }
  };

  const check = () => {
    const assembled = chosen.map((pIdx) => pool[pIdx]).join(joiner);
    say(q.item.targetText, tts);
    const res = evaluateAcceptedAnswer(assembled, q.item.targetText, q.item.acceptedAnswers);
    onSubmit(res.ok, q.item.targetText, res.matchedAlternate);
  };

  const safeItemHint = safeQuizHint(
    q.item.hintText,
    lang,
    [ko ? q.item.translationKo : q.item.translationEn, q.item.targetText],
    false,
  );

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.text, textAlign: 'center', marginBottom: 12 }}>
        {ko ? '단어 블럭을 순서대로 눌러 문장을 완성하세요' : 'Arrange the word blocks to build the sentence'}
      </Text>
      <Card style={{ padding: 20, marginBottom: 16, alignItems: 'center' }}>
        <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, textAlign: 'center' }}>
          “{ko ? q.item.translationKo : q.item.translationEn}”
        </Text>
        {showHint && safeItemHint ? (
          <Text style={{ fontSize: 13, color: C.coralText, marginTop: 6, textAlign: 'center', fontWeight: '600' }}>
            💡 {safeItemHint}
          </Text>
        ) : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 }}>
          <SpeakerBtn onPress={() => say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath)} size={36} />
          <Pressable onPress={() => say(q.item.targetText, tts, 0.7, false, undefined, q.item.audioStoragePath)}>
            <Text style={{ fontSize: 12.5, fontWeight: '700', color: C.sub }}>🐢 0.7x</Text>
          </Pressable>
        </View>
      </Card>

      <View
        style={{
          minHeight: 62,
          backgroundColor: '#fff',
          borderWidth: 1.5,
          borderColor: chosen.length ? C.coral : C.line,
          borderRadius: 16,
          padding: 12,
          marginBottom: 16,
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: chosen.length ? 'flex-start' : 'center',
          gap: 8,
        }}
      >
        {chosen.length === 0 ? (
          <Text style={{ fontSize: 13.5, color: C.muted, fontWeight: '600' }}>
            {ko ? '아래 단어 블럭을 순서대로 눌러 문장을 만드세요' : 'Tap word blocks in order to build the sentence'}
          </Text>
        ) : (
          chosen.map((pIdx, orderIdx) => (
            <Pressable
              key={`sb-tray-${pIdx}-${orderIdx}`}
              onPress={() => {
                if (locked) return;
                setChosen((prev) => prev.filter((_, k) => k !== orderIdx));
              }}
              style={{
                backgroundColor: '#FCDCD5',
                borderWidth: 1.5,
                borderColor: C.coral,
                borderRadius: 12,
                paddingHorizontal: 13,
                paddingVertical: 8,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '800', color: C.coralText }}>{pool[pIdx]}</Text>
            </Pressable>
          ))
        )}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 9 }}>
        {pool.map((word, idx) => {
          const used = chosen.includes(idx);
          return (
            <Tap key={`sb-${word}-${idx}`} onPress={used || locked ? undefined : () => togglePick(idx)}>
              <View
                style={{
                  backgroundColor: used ? '#F3ECE9' : '#fff',
                  borderWidth: 1.5,
                  borderColor: used ? '#E7DDD9' : C.line,
                  borderRadius: 13,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  opacity: used ? 0.35 : 1,
                  ...shadow,
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: '700', color: C.text }}>{word}</Text>
              </View>
            </Tap>
          );
        })}
      </View>

      <View style={{ flex: 1, minHeight: 14 }} />
      {!locked ? (
        <CTA
          label={ko ? '정답 확인' : 'Check'}
          arrow={false}
          disabled={chosen.length === 0}
          onPress={check}
        />
      ) : null}
    </View>
  );
}

export function NodeSessionScreen({
  week,
  nodeIndex,
  isFirstOnboardingLesson = false,
}: {
  week: number;
  nodeIndex: number;
  isFirstOnboardingLesson?: boolean;
}) {
  const { s, set } = useStore();
  const auth = useAuth();
  const { cp, setCp, tl } = useCourseProgress();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const { height } = useScreenSize();
  const nl: NL = s.nl ?? 'ko';
  const ko = nl === 'ko';
  const lang: LangCode = tl;
  const L = LANGS[lang];
  const ck = courseKey(lang, s.goal, s.exam);
  const spec = nodeSpecAt(nodeIndex);
  const pKey = nodeProgressKey(ck, week, nodeIndex);
  const prevProg = s.nodeSessions?.[pKey] ?? emptyNodeProgress;

  const globalUsedMemes = useMemo(() => {
    const fromNodes = Object.values(s.nodeSessions ?? {}).flatMap((p) =>
      (p.usedSignatures ?? []).filter((sig) => sig.startsWith('meme-')),
    );
    return Array.from(new Set([...(s.usedMemeSignatures ?? []), ...fromNodes]));
  }, [s.usedMemeSignatures, s.nodeSessions]);

  const built = useMemo(
    () =>
      buildNodeSession({
        lang,
        week,
        nodeIndex,
        completedSessions: prevProg.completedSessions,
        usedInNode: prevProg.usedSignatures,
        usedMemeSignatures: globalUsedMemes,
        nl,
      }),
    [lang, week, nodeIndex], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const [showGrammar, setShowGrammar] = useState(!!built.grammarCard);
  const [queue, setQueue] = useState<QuizQuestion[]>(built.questions);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<{ ok: boolean; answer: string; alternate?: string } | null>(null);
  const [combo, setCombo] = useState(0);
  const [showHint, setShowHint] = useState(s.showHintsDefault ?? true);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [completed, setCompleted] = useState<{ xp: number; acc: number; durationSec: number } | null>(null);

  // First-attempt tracking: final accuracy (%) is strictly based on initial attempts!
  const initialCount = built.questions.length;
  const firstAttemptSeen = useRef<Set<string>>(new Set());
  const firstAttemptRight = useRef(0);
  const xpEarned = useRef(0);
  const startedAt = useRef(0);
  useEffect(() => { startedAt.current = Date.now(); }, []);

  const current = queue[idx];

  useEffect(() => { if (s.sound) preloadSfx(); }, [s.sound]);
  useLayoutEffect(() => { stopAllSpeech(); }, [idx, showGrammar, completed]);

  useEffect(() => {
    if (
      !showGrammar &&
      !completed &&
      current &&
      (current.type === 'vocab_choice' || current.type === 'vocab_picture' || current.type === 'listen_choice')
    ) {
      say(current.item.targetText, L.tts, 0.85, false, undefined, current.item.audioStoragePath);
    }
  }, [idx, showGrammar, completed]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAnswer = (ok: boolean, answerText: string, matchedAlternate?: string) => {
    if (!current || result) return;
    playSfx(ok ? 'correct' : 'wrong', s.sound);

    if (!firstAttemptSeen.current.has(current.signature)) {
      firstAttemptSeen.current.add(current.signature);
      if (ok) firstAttemptRight.current += 1;
    }

    if (ok) {
      xpEarned.current += current.isPreviousMistake ? Math.ceil(current.xp / 2) : current.xp;
      setCombo((c) => c + 1);
    } else {
      setCombo(0);
      // Force re-queue at the end of the session with red PREVIOUS MISTAKE badge
      setQueue((prev) => [...prev, { ...current, isPreviousMistake: true }]);
    }
    setResult({ ok, answer: answerText, alternate: matchedAlternate });
  };

  const finishSession = () => {
    const durationSec = Math.max(5, Math.round(startedAt.current ? (Date.now() - startedAt.current) / 1000 : 10));
    const acc = initialCount ? Math.round((firstAttemptRight.current / initialCount) * 100) : 100;
    const totalXp = xpEarned.current + (acc === 100 ? 15 : 0);

    const nextCompletedSessions = Math.min(spec.sessions, prevProg.completedSessions + 1);
    const mergedSigs = Array.from(new Set([...prevProg.usedSignatures, ...built.newSignatures]));
    const nextNodeSessions = {
      ...(s.nodeSessions ?? {}),
      [pKey]: {
        completedSessions: nextCompletedSessions,
        usedSignatures: mergedSigs,
        lastCompletedAt: new Date().toISOString(),
      },
    };

    const today = todayStr();
    const weekXp = [...s.weekXp];
    weekXp[(new Date().getDay() + 6) % 7] += totalXp;

    const newMemeSigs = built.newSignatures.filter((sig) => sig.startsWith('meme-'));
    const mergedMemes = Array.from(new Set([...globalUsedMemes, ...newMemeSigs]));

    set({
      xp: s.xp + totalXp,
      weekXp,
      streak: nextStreak(s.streak, s.lastStudy, today),
      lastStudy: today,
      nodeSessions: nextNodeSessions,
      usedMemeSignatures: mergedMemes,
    });

    // Also mark corresponding daily pack day done when all sessions of this node complete
    if (nextCompletedSessions >= spec.sessions) {
      const dayId = `${lang}-w${week}d${nodeIndex + 1}`;
      if (!cp.dayDone.includes(dayId)) {
        setCp({ dayDone: [...cp.dayDone, dayId] });
      }
    }

    playSfx(acc >= 95 ? 'perfect' : 'complete', s.sound);
    setCompleted({ xp: totalXp, acc, durationSec });

    // Trigger soft Firebase signup prompt after first lesson if not signed in yet
    if (auth.enabled && !auth.session && (!s.signupPromptSeen || isFirstOnboardingLesson)) {
      setTimeout(() => setSaveModalOpen(true), 650);
    }
  };

  const advance = () => {
    setResult(null);
    setPicked(null);
    if (idx + 1 < queue.length) {
      setIdx(idx + 1);
    } else {
      finishSession();
    }
  };

  /* ---------- Completion Summary Screen ---------- */
  if (completed) {
    const nextNodeIdx = nodeIndex + 1 < CHAPTER_NODES.length ? nodeIndex + 1 : null;
    const moreSessionsInNode = prevProg.completedSessions + 1 < spec.sessions;

    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <FullMascot k={L.img.done} maxH={height * 0.34} />
        <Text style={{ fontSize: 26, fontWeight: '900', color: C.coralText, textAlign: 'center', marginTop: -20 }}>
          {ko ? '세션 완료!' : 'Lesson Complete!'} {L.done}
        </Text>
        <Text style={{ fontSize: 14.5, color: C.sub, textAlign: 'center', marginTop: 4, marginBottom: 16 }}>
          {ko
            ? `챕터 ${week} · ${nodeIndex + 1}번 ${spec.titleKo} (${Math.min(spec.sessions, prevProg.completedSessions + 1)}/${spec.sessions})`
            : `Chapter ${week} · Node ${nodeIndex + 1} ${spec.titleEn} (${Math.min(spec.sessions, prevProg.completedSessions + 1)}/${spec.sessions})`}
        </Text>

        {/* 3 Spec Summary Cards: Total XP · Time (04:03 Fast!) · Accuracy (86% Well done!) */}
        <View style={{ flexDirection: 'row', paddingHorizontal: 16, gap: 8 }}>
          <Card style={{ flex: 1, paddingVertical: 14, paddingHorizontal: 10, alignItems: 'center' }}>
            <Ionicons name="flash" size={20} color="#F59E0B" />
            <Text style={{ fontSize: 21, fontWeight: '900', color: C.text, marginTop: 4 }}>+{completed.xp}</Text>
            <Text style={{ fontSize: 11.5, fontWeight: '700', color: C.sub, marginTop: 2 }}>Total XP</Text>
          </Card>
          <Card style={{ flex: 1, paddingVertical: 14, paddingHorizontal: 10, alignItems: 'center' }}>
            <Ionicons name="time" size={20} color="#3B82F6" />
            <Text style={{ fontSize: 19, fontWeight: '900', color: C.text, marginTop: 4 }}>
              {formatMMSS(completed.durationSec)}
            </Text>
            <Text style={{ fontSize: 11.5, fontWeight: '800', color: '#2563EB', marginTop: 2 }}>
              {paceTag(completed.durationSec, ko)}
            </Text>
          </Card>
          <Card style={{ flex: 1, paddingVertical: 14, paddingHorizontal: 10, alignItems: 'center' }}>
            <Ionicons name="checkmark-circle" size={20} color={C.green} />
            <Text style={{ fontSize: 21, fontWeight: '900', color: C.text, marginTop: 4 }}>{completed.acc}%</Text>
            <Text style={{ fontSize: 11.5, fontWeight: '800', color: C.green, marginTop: 2 }}>
              {accTag(completed.acc, ko)}
            </Text>
          </Card>
        </View>

        <Card style={{ marginHorizontal: 18, marginTop: 14, padding: 14 }}>
          <Text style={{ fontSize: 13, color: C.sub, textAlign: 'center', lineHeight: 19 }}>
            {ko
              ? '정확도는 최초 시도 기준으로 계산되며, 틀린 문제는 마지막 PREVIOUS MISTAKE 복습으로 완벽하게 소화했어요!'
              : 'Accuracy is scored on first attempts, and every missed item was mastered in PREVIOUS MISTAKE review!'}
          </Text>
        </Card>

        {auth.enabled && !auth.session ? (
          <Pressable
            onPress={() => setSaveModalOpen(true)}
            style={{ marginHorizontal: 18, marginTop: 12, backgroundColor: '#FFF0F2', borderWidth: 1, borderColor: '#FFC8CF', borderRadius: 14, padding: 13, flexDirection: 'row', alignItems: 'center' }}
          >
            <Ionicons name="cloud-upload" size={20} color={C.coralText} style={{ marginRight: 10 }} />
            <Text style={{ flex: 1, fontSize: 13.5, fontWeight: '800', color: C.coralText }}>
              {ko ? '방금 쌓은 학습 기록을 Firebase에 저장할까요?' : 'Save your learning record to Firebase?'}
            </Text>
            <Ionicons name="chevron-forward" size={16} color={C.coralText} />
          </Pressable>
        ) : null}

        <View style={{ flex: 1 }} />
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 16), gap: 10 }}>
          {moreSessionsInNode ? (
            <CTA
              label={ko ? `같은 레슨 다음 파트 (${prevProg.completedSessions + 2}/${spec.sessions})` : `Next part of this lesson (${prevProg.completedSessions + 2}/${spec.sessions})`}
              onPress={() => nav.reset({ name: 'nodeSession', week, nodeIndex })}
            />
          ) : nextNodeIdx !== null ? (
            <CTA
              label={ko ? `다음 레슨으로 · ${nextNodeIdx + 1}. ${CHAPTER_NODES[nextNodeIdx].titleKo}` : `Next lesson · ${CHAPTER_NODES[nextNodeIdx].titleEn}`}
              onPress={() => nav.reset({ name: 'nodeSession', week, nodeIndex: nextNodeIdx })}
            />
          ) : null}
          <CTA label={ko ? '로드맵으로 돌아가기' : 'Back to Roadmap'} arrow={false} onPress={() => nav.reset({ name: 'tabs', tab: 'learn' })} />
        </View>

        <SaveToFirebaseModal visible={saveModalOpen} onClose={() => setSaveModalOpen(false)} context="lesson" />
      </View>
    );
  }

  return (
    <Screen>
      {/* Top Progress Bar + Hint Toggle + Combo Banner */}
      <View style={{ paddingHorizontal: 18, paddingTop: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <RoundIcon name="close" size={34} onPress={() => setExitModalOpen(true)} />
          <View style={{ flex: 1, marginHorizontal: 10 }}>
            <Progress value={showGrammar ? 0.06 : (idx + (result ? 1 : 0)) / Math.max(1, queue.length)} />
          </View>
          <Pressable
            onPress={() => setShowHint((h) => !h)}
            style={{
              backgroundColor: showHint ? C.coralSoft : '#F3ECE9',
              borderRadius: 12,
              paddingHorizontal: 9,
              paddingVertical: 5,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Ionicons name={showHint ? 'eye' : 'eye-off'} size={13} color={showHint ? C.coralText : C.sub} />
            <Text style={{ fontSize: 11.5, fontWeight: '800', color: showHint ? C.coralText : C.sub }}>
              {HINT_LABEL[lang][nl]}
            </Text>
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
          <Text style={{ fontSize: 12.5, color: C.sub, fontWeight: '600' }}>
            {ko ? `챕터 ${week} · ${nodeIndex + 1}. ${spec.titleKo} (${built.sessionNumber}/${built.totalSessions})` : `Ch ${week} · ${spec.titleEn} (${built.sessionNumber}/${built.totalSessions})`}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            {!showGrammar ? (
              <Text style={{ fontSize: 12, color: C.muted, fontWeight: '700' }}>
                {Math.min(idx + 1, queue.length)} / {queue.length}
              </Text>
            ) : null}
            {combo >= 2 ? (
              <View style={{ backgroundColor: '#FFF3D6', borderWidth: 1, borderColor: '#F5C451', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 2.5 }}>
                <Text style={{ fontSize: 12, fontWeight: '900', color: '#B45309' }}>🔥 Combo x{combo}!</Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* Red PREVIOUS MISTAKE badge */}
        {!showGrammar && current?.isPreviousMistake ? (
          <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEE2E2', borderWidth: 1, borderColor: '#FCA5A5', borderRadius: 999, paddingHorizontal: 11, paddingVertical: 4, marginTop: 8 }}>
            <Ionicons name="refresh-circle" size={15} color="#DC2626" style={{ marginRight: 5 }} />
            <Text style={{ fontSize: 11.5, fontWeight: '900', color: '#DC2626', letterSpacing: 0.4 }}>
              PREVIOUS MISTAKE
            </Text>
          </View>
        ) : null}
      </View>

      {/* Main Content */}
      {showGrammar && built.grammarCard ? (
        <GrammarMiniView
          card={built.grammarCard}
          lang={lang}
          tts={L.tts}
          nl={nl}
          showHint={showHint}
          onStart={() => setShowGrammar(false)}
        />
      ) : current ? (
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20, paddingBottom: 12 }} key={`${idx}-${current.signature}`}>
          {(current.type === 'translation_blank' || current.type === 'listen_blank') ? (
            <BlankBlockQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={showHint}
              locked={!!result}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'matching_pairs' && current.matchPairs ? (
            <FivePairMatcher
              pairs={current.matchPairs}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={showHint}
              locked={!!result}
              onComplete={handleAnswer}
            />
          ) : current.type === 'sentence_build' ? (
            <SentenceBuildQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={showHint}
              locked={!!result}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'listen_choice' ? (
            <>
              <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.text, textAlign: 'center', marginBottom: 12 }}>
                {ko ? '원어 음성을 듣고 알맞은 뜻을 고르세요' : 'Listen carefully and choose the right meaning'}
              </Text>
              <Card style={{ padding: 22, marginBottom: 16, alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                  <BigRound
                    icon="volume-high"
                    size={62}
                    onPress={() => say(current.item.targetText, L.tts, 0.85, false, undefined, current.item.audioStoragePath)}
                  />
                  <Pressable
                    onPress={() => say(current.item.targetText, L.tts, 0.7, false, undefined, current.item.audioStoragePath)}
                    style={{ backgroundColor: '#FFF4EE', borderWidth: 1.5, borderColor: '#F2D5C8', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 6 }}
                  >
                    <Text style={{ fontSize: 15 }}>🐢</Text>
                    <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.coralText }}>0.7x</Text>
                  </Pressable>
                </View>
                {result ? (
                  <Text style={{ fontSize: 21, fontWeight: '800', color: C.text, textAlign: 'center', marginTop: 14 }}>
                    {current.item.targetText}
                  </Text>
                ) : null}
                {(() => {
                  const safeListenHint = safeQuizHint(
                    current.item.hintText,
                    lang,
                    [ko ? current.item.translationKo : current.item.translationEn, ...(current.options ?? []).map((o) => o.text)],
                    current.item.id.startsWith('word-'),
                  );
                  return showHint && safeListenHint ? (
                    <Text style={{ fontSize: 13.5, color: C.coralText, marginTop: 8, textAlign: 'center', fontWeight: '600' }}>
                      💡 {safeListenHint}
                    </Text>
                  ) : null;
                })()}
              </Card>
              {(current.options ?? []).map((o, k) => (
                <Option
                  key={o.id}
                  n={k + 1}
                  title={o.text}
                  state={!result ? 'idle' : o.correct ? 'correct' : picked === k ? 'wrong' : 'dim'}
                  onPress={result ? undefined : () => {
                    setPicked(k);
                    handleAnswer(o.correct, ko ? current.item.translationKo : current.item.translationEn);
                  }}
                />
              ))}
            </>
          ) : current.type === 'meme_blank' && canRenderAsMeme(current.item) ? (
            <MemeBlankQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={showHint}
              locked={!!result}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'meme_build' && canRenderAsMeme(current.item) ? (
            <MemeBuildQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={showHint}
              locked={!!result}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'meme_sentence' && canRenderAsMeme(current.item) ? (
            <>
              <Text style={{ fontSize: 15.5, fontWeight: '800', color: C.coralText, textAlign: 'center', marginBottom: 10 }}>
                🐾 {ko ? '이 웃긴 상황에 딱 맞는 문장은?' : 'Which sentence matches this meme?'}
              </Text>
              <MemeCard lang={lang} templateId={current.item.memeTemplateId} overlaySymbol={current.item.memeOverlaySymbol} nl={nl} />
              <Text style={{ fontSize: 15, fontWeight: '700', color: C.text, textAlign: 'center', marginVertical: 12 }}>
                “{ko ? current.item.translationKo : current.item.translationEn}”
              </Text>
              {(current.options ?? []).map((o, k) => (
                <Option
                  key={o.id}
                  n={k + 1}
                  title={o.text}
                  sub={showHint ? safeQuizHint(o.sub, lang, [ko ? current.item.translationKo : current.item.translationEn, o.text], false) : undefined}
                  state={!result ? 'idle' : o.correct ? 'correct' : picked === k ? 'wrong' : 'dim'}
                  onPress={result ? undefined : () => {
                    setPicked(k);
                    say(o.text, L.tts);
                    handleAnswer(o.correct, current.item.targetText);
                  }}
                />
              ))}
            </>
          ) : current.type === 'sentence_choice' ? (
            <>
              <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.text, textAlign: 'center', marginBottom: 12 }}>
                {ko ? '번역문에 알맞은 원어 문장을 고르세요' : 'Choose the matching sentence'}
              </Text>
              <Card style={{ padding: 22, marginBottom: 16, alignItems: 'center' }}>
                <Text style={{ fontSize: 20, fontWeight: '800', color: C.text, textAlign: 'center' }}>
                  “{ko ? current.item.translationKo : current.item.translationEn}”
                </Text>
              </Card>
              {(current.options ?? []).map((o, k) => (
                <Option
                  key={o.id}
                  n={k + 1}
                  title={o.text}
                  sub={showHint ? safeQuizHint(o.sub, lang, [ko ? current.item.translationKo : current.item.translationEn, o.text], false) : undefined}
                  state={!result ? 'idle' : o.correct ? 'correct' : picked === k ? 'wrong' : 'dim'}
                  onPress={result ? undefined : () => {
                    setPicked(k);
                    say(o.text, L.tts);
                    handleAnswer(o.correct, current.item.targetText);
                  }}
                />
              ))}
            </>
          ) : (
            /* vocab_choice & vocab_picture */
            <>
              <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.text, textAlign: 'center', marginBottom: 12 }}>
                {current.type === 'vocab_picture'
                  ? ko ? '그림과 음성을 듣고 알맞은 뜻을 고르세요' : 'Listen and pick the meaning'
                  : ko ? '단어를 듣고 알맞은 뜻을 고르세요' : 'Choose the correct meaning'}
              </Text>
              <Card style={{ padding: 22, marginBottom: 16, alignItems: 'center' }}>
                {current.item.pictureEmoji ? <Text style={{ fontSize: 52, marginBottom: 6 }}>{current.item.pictureEmoji}</Text> : null}
                <Text style={{ fontSize: 28, fontWeight: '800', color: C.text, textAlign: 'center' }}>{current.item.targetText}</Text>
                {(() => {
                  const safeVocabHint = safeQuizHint(
                    current.item.hintText,
                    lang,
                    [ko ? current.item.translationKo : current.item.translationEn, ...(current.options ?? []).map((o) => o.text)],
                    true,
                  );
                  return showHint && safeVocabHint ? (
                    <Text style={{ fontSize: 14, color: C.coralText, marginTop: 4 }}>{safeVocabHint}</Text>
                  ) : null;
                })()}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 }}>
                  <SpeakerBtn onPress={() => say(current.item.targetText, L.tts, 0.85, false, undefined, current.item.audioStoragePath)} size={40} />
                  <Pressable onPress={() => say(current.item.targetText, L.tts, 0.7, false, undefined, current.item.audioStoragePath)}>
                    <Text style={{ fontSize: 13, fontWeight: '700', color: C.sub }}>🐢 0.7x</Text>
                  </Pressable>
                </View>
              </Card>
              {(current.options ?? []).map((o, k) => (
                <Option
                  key={o.id}
                  n={k + 1}
                  title={o.emoji ? `${o.emoji}  ${o.text}` : o.text}
                  state={!result ? 'idle' : o.correct ? 'correct' : picked === k ? 'wrong' : 'dim'}
                  onPress={result ? undefined : () => {
                    setPicked(k);
                    handleAnswer(o.correct, ko ? current.item.translationKo : current.item.translationEn);
                  }}
                />
              ))}
            </>
          )}
        </ScrollView>
      ) : null}

      {/* Bottom Answer Feedback + Continue */}
      {!showGrammar && result ? (
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), paddingTop: 6 }}>
          {result.ok ? (
            <View style={{ backgroundColor: C.greenBg, borderWidth: 1, borderColor: '#BFE8CD', borderRadius: 14, paddingVertical: 10, paddingHorizontal: 14, marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="checkmark-circle" size={20} color={C.green} />
                <Text style={{ color: C.green, fontWeight: '800', fontSize: 15, marginLeft: 6 }}>
                  {ko ? '정답이에요!' : 'Correct!'}
                </Text>
              </View>
              {result.alternate ? (
                <Text style={{ color: '#166534', fontSize: 12.5, fontWeight: '600', textAlign: 'center', marginTop: 4 }}>
                  {ko ? `Another possible answer: ${result.alternate}` : `Another possible answer: ${result.alternate}`}
                </Text>
              ) : null}
            </View>
          ) : (
            <View style={{ backgroundColor: '#FFF0EE', borderWidth: 1, borderColor: '#F6C2BA', borderRadius: 14, paddingVertical: 10, paddingHorizontal: 14, marginBottom: 10 }}>
              <Text style={{ color: C.coralText, fontWeight: '800', fontSize: 14, textAlign: 'center' }}>
                {ko ? `정답: ${result.answer}` : `Answer: ${result.answer}`}
              </Text>
              <Text style={{ color: '#B91C1C', fontSize: 12, textAlign: 'center', marginTop: 3 }}>
                {ko ? '세션 마지막에 PREVIOUS MISTAKE로 다시 출제돼요!' : 'Queued for PREVIOUS MISTAKE review at the end!'}
              </Text>
            </View>
          )}
          <CTA label={ko ? '계속하기' : 'Continue'} arrow={false} onPress={advance} />
        </View>
      ) : null}

      {/* Retention Exit Modal ("Oh no! Don't go!") with language mascot */}
      <Modal visible={exitModalOpen} transparent animationType="fade" onRequestClose={() => setExitModalOpen(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(30,20,20,0.52)', justifyContent: 'center', padding: 24 }}>
          <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 22, alignItems: 'center', ...shadow }}>
            <View style={{ position: 'relative', alignItems: 'center' }}>
              <Mascot k={L.img.peek} width={132} />
              <Text style={{ position: 'absolute', right: 8, top: 6, fontSize: 28 }}>🥺</Text>
            </View>
            <Text style={{ fontSize: 22, fontWeight: '900', color: C.coralText, marginTop: 8, textAlign: 'center' }}>
              Oh no! Don&apos;t go!
            </Text>
            <Text style={{ fontSize: 14, color: C.sub, textAlign: 'center', marginTop: 6, lineHeight: 20 }}>
              {ko
                ? `지금 나가면 방금 진행한 세션 진행률이 사라져요.\n${Math.max(1, queue.length - idx)}문제만 더 풀면 완료예요!`
                : `Wait! You’re only ${Math.max(1, queue.length - idx)} questions away from finishing this session!`}
            </Text>
            <View style={{ width: '100%', marginTop: 18, gap: 10 }}>
              <CTA label={ko ? '계속 풀기' : 'Keep learning'} onPress={() => setExitModalOpen(false)} />
              <Pressable
                onPress={() => {
                  setExitModalOpen(false);
                  nav.back();
                }}
                style={{ alignItems: 'center', paddingVertical: 10 }}
              >
                <Text style={{ fontSize: 14, fontWeight: '700', color: C.sub }}>
                  {ko ? '그래도 나가기' : 'Leave session'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
