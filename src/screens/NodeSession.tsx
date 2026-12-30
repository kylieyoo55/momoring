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
import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useScreenSize } from '../components/DeviceFrame';
import { MemeCard } from '../components/MemeCard';
import { Person } from '../components/Person';
import { SaveToFirebaseModal } from '../components/SaveToFirebaseModal';
import {
  AudioMatchQuiz,
  ClozeInlineQuiz,
  DialogueReplyQuiz,
  MascotPrompt,
  SpotMistakeQuiz,
  TrueFalseQuiz,
  VocabPictureGridQuiz,
} from '../components/VarietyQuizzes';
import { LANGS, type NL } from '../content';
import { tokSpeech } from '../daily';
import { LOOK_VOICE, type DramaScene, type Look } from '../drama';
import { canRenderAsMeme } from '../lib/memeLibrary';
import { CHAPTER_NODES, emptyNodeProgress, nodeProgressKey, nodeSpecAt } from '../lib/nodeRoadmap';
import { buildNodeSession, evaluateAcceptedAnswer, safeQuizHint, type GrammarMiniCard, type QuizQuestion } from '../lib/quizEngine';
import { shuffle } from '../lib/shuffle';
import { useMatchPairs } from '../lib/useMatchPairs';
import { useQuizSession, type QuizSessionSummary } from '../lib/useQuizSession';
import type { LangCode } from '../lib/upgradeTypes';
import { useAuth } from '../lib/auth';
import { useNav } from '../nav';
import { playSfx } from '../sfx';
import { courseKey, nextStreak, todayStr, useCourseProgress, useStore } from '../store';
import { C, CANDY, shadow } from '../theme';
import { zhPinyinFor } from '../readings';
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
  if (totalSec <= 240) return ko ? 'Speedy!' : 'Speedy!';
  if (totalSec <= 420) return ko ? 'Great!' : 'Great pace!';
  return ko ? 'Thorough!' : 'Careful!';
}

function accTag(acc: number, ko: boolean): string {
  if (acc >= 95) return ko ? 'Perfect!' : 'Perfect!';
  if (acc >= 80) return ko ? 'Well done!' : 'Well done!';
  if (acc >= 60) return ko ? 'Good job!' : 'Good job!';
  return ko ? 'Keep going!' : 'Keep going!';
}

/** Auto-playing Real Dialogue Stage for Node 6 (`story` — 실전 대화). */
function StoryDialogueStage({
  scene,
  lang,
  tts,
  nl,
  onStartQuiz,
}: {
  scene: DramaScene;
  lang: LangCode;
  tts: string;
  nl: NL;
  onStartQuiz: () => void;
}) {
  const ko = nl === 'ko';
  const [n, setN] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [showMeaning, setShowMeaning] = useState(true);
  const runIdRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const end = n >= scene.lines.length;
  const titleText =
    typeof scene.title === 'string'
      ? scene.title
      : ((scene.title as unknown as Record<string, string>)?.[nl] ?? scene.sub?.[nl] ?? '');
  const subText = scene.sub?.[nl] ?? '';
  const castOf = useCallback(
    (who: 'A' | 'B') =>
      scene.cast?.[who] ?? {
        name: who === 'A' ? (ko ? '친구 A' : 'Friend A') : (ko ? '친구 B' : 'Friend B'),
        look: (who === 'A' ? 'bob' : 'shortHair') as Look,
      },
    [scene.cast, ko],
  );

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) { clearTimeout(timerRef.current); timerRef.current = null; }
    if (safetyRef.current !== null) { clearTimeout(safetyRef.current); safetyRef.current = null; }
  }, []);

  const stopAuto = useCallback(() => {
    runIdRef.current += 1;
    clearTimers();
    setAutoPlay(false);
    setSpeakingIdx(null);
    stopAllSpeech();
  }, [clearTimers]);

  const runAutoFrom = useCallback((startIdx: number, id: number) => {
    const step = (idx: number) => {
      if (id !== runIdRef.current) return;
      if (idx >= scene.lines.length) {
        setSpeakingIdx(null);
        setAutoPlay(false);
        return;
      }
      setN((prev) => Math.max(prev, idx + 1));
      setSpeakingIdx(idx);
      const line = scene.lines[idx];
      const text = tokSpeech(lang, line.tokens);
      const voice = LOOK_VOICE[castOf(line.who).look];

      let done = false;
      const advanceOnce = () => {
        if (done || id !== runIdRef.current) return;
        done = true;
        if (safetyRef.current !== null) { clearTimeout(safetyRef.current); safetyRef.current = null; }
        setSpeakingIdx((cur) => (cur === idx ? null : cur));
        timerRef.current = setTimeout(() => step(idx + 1), 650);
      };

      const safetyMs = Math.max(5000, Math.min(12000, text.length * 140 + 2500));
      safetyRef.current = setTimeout(advanceOnce, safetyMs);
      say(text, tts, 0.85, voice, advanceOnce);
    };
    step(startIdx);
  }, [scene, lang, tts, castOf]);

  const startAutoFrom = useCallback((startIdx: number, resetVisible = false) => {
    clearTimers();
    stopAllSpeech();
    const id = ++runIdRef.current;
    if (resetVisible) setN(0);
    setAutoPlay(true);
    timerRef.current = setTimeout(() => runAutoFrom(startIdx, id), startIdx === 0 ? 450 : 120);
  }, [clearTimers, runAutoFrom]);

  useEffect(() => {
    clearTimers();
    stopAllSpeech();
    const id = ++runIdRef.current;
    timerRef.current = setTimeout(() => runAutoFrom(0, id), 450);
    return () => {
      runIdRef.current += 1;
      clearTimers();
      stopAllSpeech();
    };
  }, [scene.id, clearTimers, runAutoFrom]);

  const speakSingle = (i: number) => {
    runIdRef.current += 1;
    clearTimers();
    setAutoPlay(false);
    setSpeakingIdx(i);
    const id = runIdRef.current;
    const line = scene.lines[i];
    say(tokSpeech(lang, line.tokens), tts, 0.85, LOOK_VOICE[castOf(line.who).look], () => {
      if (runIdRef.current === id) setSpeakingIdx((cur) => (cur === i ? null : cur));
    });
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        ref={scrollRef}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        contentContainerStyle={{ padding: 18, paddingBottom: 16 }}
      >
        <Card style={{ padding: 16, marginBottom: 14, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 11.5, fontWeight: '900', color: C.coralText }}>
              🎬 {ko ? '실전 상황 드라마 · 자동 재생' : 'Real Situation Dialogue · Auto-play'}
            </Text>
            <Text style={{ fontSize: 17, fontWeight: '900', color: C.text, marginTop: 2 }}>{titleText}</Text>
            {subText && subText !== titleText ? (
              <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 1 }}>{subText}</Text>
            ) : null}
          </View>
          <Pressable
            onPress={() => setShowMeaning((v) => !v)}
            style={{ backgroundColor: '#FFF2EC', borderWidth: 1.5, borderColor: '#FFC9B5', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6 }}
          >
            <Text style={{ fontSize: 11.5, fontWeight: '800', color: C.coralText }}>
              {showMeaning ? (ko ? '뜻 숨기기' : 'Hide') : (ko ? '뜻 보기' : 'Show')}
            </Text>
          </Pressable>
        </Card>

        {n === 0 ? (
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 26, marginTop: 26 }}>
            {(['A', 'B'] as const).map((k) => (
              <View key={k} style={{ alignItems: 'center' }}>
                <Person look={castOf(k).look} tl={lang} size={112} ring={k === 'B' ? C.coral : '#fff'} />
                <ZhAnnotatedText
                  text={castOf(k).name}
                  showPinyin={lang === 'zh'}
                  style={{ fontSize: 15.5, fontWeight: '800', color: C.text, marginTop: 10, textAlign: 'center' }}
                  pinyinStyle={{ fontSize: 11.5, color: C.coralText }}
                />
              </View>
            ))}
          </View>
        ) : null}

        {scene.lines.slice(0, n).map((line, i) => {
          const isB = line.who === 'B';
          const active = speakingIdx === i;
          const lineText = tokSpeech(lang, line.tokens);
          const face = (
            <View style={{ marginLeft: isB ? 8 : 0, marginRight: isB ? 0 : 8 }}>
              <Person look={castOf(line.who).look} tl={lang} size={52} ring={active || isB ? C.coral : '#fff'} />
            </View>
          );
          return (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-start', alignSelf: isB ? 'flex-end' : 'flex-start', maxWidth: '94%', marginBottom: 12 }}>
              {!isB ? face : null}
              <View style={{ flexShrink: 1, alignItems: isB ? 'flex-end' : 'flex-start' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 3, gap: 4 }}>
                  <ZhAnnotatedText
                    text={castOf(line.who).name}
                    showPinyin={lang === 'zh'}
                    style={{ fontSize: 12, fontWeight: active ? '800' : '600', color: active ? C.coralText : C.sub }}
                    pinyinStyle={{ fontSize: 10.5, color: C.coralText }}
                  />
                  {active ? <Text style={{ fontSize: 12 }}>🔊</Text> : null}
                </View>
                <Tap onPress={() => speakSingle(i)}>
                  <View
                    style={{
                      backgroundColor: isB ? '#FFE4DD' : '#fff',
                      borderRadius: 18,
                      borderWidth: 2,
                      borderBottomWidth: 4,
                      borderColor: active ? C.coral : isB ? '#FFC9B5' : '#F3DFD6',
                      borderBottomColor: active ? '#DC5850' : isB ? '#F5A58A' : '#E8CFC4',
                      paddingHorizontal: 14,
                      paddingVertical: 11,
                    }}
                  >
                    <Text style={{ fontSize: 17, fontWeight: '800', color: C.text }}>{lineText}</Text>
                    {lang === 'zh' && zhPinyinFor('zh', lineText, line.tokens.map((t) => t.p).filter(Boolean).join(' ')) ? (
                      <Text style={{ fontSize: 13, fontWeight: '600', color: C.coralText, marginTop: 2 }}>
                        {zhPinyinFor('zh', lineText, line.tokens.map((t) => t.p).filter(Boolean).join(' '))}
                      </Text>
                    ) : null}
                    {showMeaning ? <Text style={{ fontSize: 13, fontWeight: '600', color: C.sub, marginTop: 3 }}>{line.meaning[nl]}</Text> : null}
                  </View>
                </Tap>
              </View>
              {isB ? face : null}
            </View>
          );
        })}
      </ScrollView>

      <View style={{ paddingHorizontal: 18, paddingBottom: 18, gap: 8 }}>
        {!end && autoPlay ? (
          <Pressable
            onPress={stopAuto}
            style={{ alignItems: 'center', paddingVertical: 9, borderRadius: 14, backgroundColor: '#FFF5F1', borderWidth: 1.5, borderColor: '#FFC9B5', borderBottomWidth: 3, borderBottomColor: '#F5A58A' }}
          >
            <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.coralText }}>
              {ko ? `⏸ 일시정지 · 자동 재생 중 (${n}/${scene.lines.length})` : `⏸ Pause auto-play (${n}/${scene.lines.length})`}
            </Text>
          </Pressable>
        ) : end ? (
          <Pressable
            onPress={() => startAutoFrom(0, true)}
            style={{ alignItems: 'center', paddingVertical: 9, borderRadius: 14, backgroundColor: '#FFF5F1', borderWidth: 1.5, borderColor: '#FFC9B5', borderBottomWidth: 3, borderBottomColor: '#F5A58A' }}
          >
            <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.coralText }}>
              {ko ? '🔁 처음부터 다시 듣기' : '🔁 Replay dialogue'}
            </Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={() => startAutoFrom(n)}
            style={{ alignItems: 'center', paddingVertical: 9, borderRadius: 14, backgroundColor: '#FFF5F1', borderWidth: 1.5, borderColor: '#FFC9B5', borderBottomWidth: 3, borderBottomColor: '#F5A58A' }}
          >
            <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.coralText }}>
              {ko ? `▶ 자동 재생 이어하기 (${n}/${scene.lines.length})` : `▶ Resume auto-play (${n}/${scene.lines.length})`}
            </Text>
          </Pressable>
        )}
        <CTA
          label={ko ? '🎬 역할극 퀴즈 시작' : '🎬 Start Roleplay Quiz'}
          onPress={() => { stopAuto(); onStartQuiz(); }}
        />
      </View>
    </View>
  );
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
  const L = LANGS[lang];
  const inlinePy = lang === 'zh';
  const rawTitle = ko ? card.titleKo : card.titleEn;
  const friendlyTitle = rawTitle.replace(/^Group\s+[AB]\s*/i, '').trim() || rawTitle;
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 16 }}>
        {/* Main Grammar Card with Mascot Speech Bubble Header */}
        <Card style={{ padding: 0, overflow: 'hidden', borderRadius: 26 }}>
          <LinearGradient
            colors={[L.tint, '#FFFFFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{ padding: 18, paddingBottom: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}
          >
            <View
              style={{
                width: 72,
                height: 72,
                borderRadius: 36,
                backgroundColor: L.tint,
                borderWidth: 3,
                borderColor: '#fff',
                alignItems: 'center',
                justifyContent: 'flex-end',
                overflow: 'hidden',
                ...shadow,
              }}
            >
              <Mascot k={L.img.peek} width={72} style={{ marginBottom: -4 }} />
            </View>
            <View style={{ flex: 1 }}>
              <View
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: '#fff',
                  borderWidth: 1.5,
                  borderColor: '#FFC9B5',
                  borderBottomWidth: 3,
                  borderBottomColor: '#F5A58A',
                  borderRadius: 999,
                  paddingHorizontal: 11,
                  paddingVertical: 4,
                  marginBottom: 6,
                }}
              >
                <Text style={{ fontSize: 11.5, fontWeight: '900', color: C.coralText }}>
                  ✨ {ko ? '오늘의 핵심 포인트!' : 'Quick Grammar Tip!'}
                </Text>
              </View>
              <ZhAnnotatedText
                text={friendlyTitle}
                showPinyin={inlinePy}
                style={{ fontSize: 16.5, fontWeight: '900', color: C.text, lineHeight: 22 }}
                pinyinStyle={{ fontSize: 12.5, color: C.coralText }}
              />
            </View>
          </LinearGradient>

          <View style={{ paddingHorizontal: 18, paddingBottom: 20 }}>
            {/* Prominent Grammar Explanation Box (bold lead rule + divider + aligned detail bullets) */}
            {(() => {
              const rawLines = (ko ? card.bodyKo : card.bodyEn)
                .trim()
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean);
              const leadLine = rawLines[0] ?? '';
              const detailLines = rawLines.slice(1);
              return (
                <View
                  style={{
                    backgroundColor: '#FFF6F1',
                    borderRadius: 18,
                    borderWidth: 1.5,
                    borderColor: '#FAD3C6',
                    borderLeftWidth: 5,
                    borderLeftColor: C.coral,
                    padding: 16,
                  }}
                >
                  <ZhAnnotatedText
                    text={leadLine}
                    showPinyin={inlinePy}
                    style={{ fontSize: 16, fontWeight: '800', color: C.text, lineHeight: 25 }}
                    pinyinStyle={{ fontSize: 13.5, color: C.coralText, fontWeight: '600' }}
                  />
                  {detailLines.length > 0 ? (
                    <>
                      <View style={{ height: 1, backgroundColor: '#F5DCD2', marginVertical: 11 }} />
                      <View style={{ gap: 7 }}>
                        {detailLines.map((line, i) => {
                          const cleanLine = line.replace(/^[•·\-]\s*/, '');
                          return (
                            <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
                              <View
                                style={{
                                  width: 6,
                                  height: 6,
                                  borderRadius: 3,
                                  backgroundColor: C.coral,
                                  marginTop: 8,
                                }}
                              />
                              <View style={{ flex: 1 }}>
                                <ZhAnnotatedText
                                  text={cleanLine}
                                  showPinyin={inlinePy}
                                  style={{ fontSize: 14, fontWeight: '600', color: '#5A4A46', lineHeight: 22 }}
                                  pinyinStyle={{ fontSize: 12.5, color: C.coralText, fontWeight: '600' }}
                                />
                              </View>
                            </View>
                          );
                        })}
                      </View>
                    </>
                  ) : null}
                </View>
              );
            })()}

            {/* Unified Soft Peach-Coral Example Sentence Cards */}
            <View style={{ marginTop: 15, gap: 11 }}>
              {card.examples.map((ex, idx) => {
                const c = CANDY[0];
                return (
                  <Tap key={idx} onPress={() => say(ex.target, tts)}>
                    <View
                      style={{
                        backgroundColor: '#FFF9F6',
                        borderWidth: 2,
                        borderColor: c.border,
                        borderBottomWidth: 4.5,
                        borderBottomColor: c.lip,
                        borderRadius: 20,
                        padding: 14,
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 11,
                      }}
                    >
                      <View
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          backgroundColor: '#fff',
                          borderWidth: 1.5,
                          borderColor: c.border,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Text style={{ fontSize: 13, fontWeight: '900', color: c.fg }}>{idx + 1}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 20, fontWeight: '700', color: C.text }}>{ex.target}</Text>
                        {(lang === 'zh' ? zhPinyinFor('zh', ex.target, ex.hint) : (showHint ? ex.hint : undefined)) ? (
                          <Text style={{ fontSize: 13.5, fontWeight: '600', color: c.fg, marginTop: 3 }}>
                            {lang === 'zh' ? zhPinyinFor('zh', ex.target, ex.hint) : ex.hint}
                          </Text>
                        ) : null}
                        <Text style={{ fontSize: 14, fontWeight: '600', color: C.sub, marginTop: 3 }}>
                          {ko ? ex.meaningKo : ex.meaningEn}
                        </Text>
                      </View>
                      <SpeakerBtn onPress={() => say(ex.target, tts)} size={36} />
                    </View>
                  </Tap>
                );
              })}
            </View>
          </View>
        </Card>

        {/* Candy Pastel Vocab Warm-up Grid */}
        {card.vocabPreview && card.vocabPreview.length > 0 ? (
          <Card style={{ padding: 18, marginTop: 16, borderRadius: 26 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 13 }}>
              <View
                style={{
                  backgroundColor: CANDY[0].bg,
                  borderWidth: 1.5,
                  borderColor: CANDY[0].border,
                  borderBottomWidth: 3,
                  borderBottomColor: CANDY[0].lip,
                  borderRadius: 999,
                  paddingHorizontal: 12,
                  paddingVertical: 5,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '900', color: CANDY[0].fg }}>
                  🎧 {ko ? '핵심 단어 미리 듣기 · 톡 눌러 들어봐요!' : 'Key Vocab Warm-up · Tap to listen!'} ({card.vocabPreview.length})
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 }}>
              {card.vocabPreview.map((w, idx) => {
                const c = CANDY[0];
                return (
                  <Tap key={`${w.target}-${idx}`} onPress={() => say(w.target, tts)} style={{ width: '48.3%' }}>
                    <View
                      style={{
                        backgroundColor: '#FFF9F6',
                        borderWidth: 2,
                        borderColor: c.border,
                        borderBottomWidth: 4,
                        borderBottomColor: c.lip,
                        borderRadius: 20,
                        padding: 16,
                        minHeight: 96,
                        justifyContent: 'center',
                      }}
                    >
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                        <Text style={{ fontSize: lang === 'zh' || lang === 'ja' ? 21 : 17.5, fontWeight: '700', color: C.text, flexShrink: 1 }}>{w.target}</Text>
                        <View
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 14,
                            backgroundColor: '#fff',
                            borderWidth: 1.5,
                            borderColor: c.border,
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Ionicons name="volume-high" size={14} color={c.fg} />
                        </View>
                      </View>
                      {(lang === 'zh' ? zhPinyinFor('zh', w.target, w.hint) : (showHint ? w.hint : undefined)) ? (
                        <Text style={{ fontSize: 13, fontWeight: '600', color: c.fg, marginTop: 4 }}>
                          {lang === 'zh' ? zhPinyinFor('zh', w.target, w.hint) : w.hint}
                        </Text>
                      ) : null}
                      <Text style={{ fontSize: 13.5, fontWeight: '600', color: C.sub, marginTop: 4 }}>
                        {ko ? w.meaningKo : w.meaningEn}
                      </Text>
                    </View>
                  </Tap>
                );
              })}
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
  const cardHeight = maxLen > 32 ? 120 : maxLen > 18 ? 104 : 98;

  const pairMeanings = pairs.map((x) => (ko ? x.meaningKo : x.meaningEn));

  return (
    <View style={{ flex: 1 }}>
      <MascotPrompt
        lang={lang}
        text={ko ? '5쌍 짝맞추기 · 왼쪽 원어와 오른쪽 뜻을 톡톡 연결해요!' : 'Match all 5 pairs · Tap left and right in any order!'}
      />
      <View style={{ flex: 1, gap: 12 }}>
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
            <View key={`row-${p.id}`} style={{ flex: 1, flexDirection: 'row', gap: 12 }}>
              {/* Left: target + hint */}
              <Animated.View style={{ flex: 1, transform: [{ translateX: leftBad ? shakeX : 0 }] }}>
                <Tap
                  style={{ flex: 1 }}
                  onPress={leftDone || locked ? undefined : () => { say(p.target, tts); pickLeft(rowIdx); }}
                >
                  <View
                    style={{
                      flex: 1,
                      minHeight: cardHeight,
                      overflow: 'hidden',
                      borderRadius: 20,
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: leftDone ? '#E8FAEF' : leftBad ? '#FFF0F0' : leftActive ? '#F1F5FA' : '#FFFBF9',
                      borderWidth: 2,
                      borderBottomWidth: 4.5,
                      borderColor: leftDone ? '#58C984' : leftBad ? '#F79D96' : leftActive ? '#9DB8D6' : '#F2CFC2',
                      borderBottomColor: leftDone ? '#35A663' : leftBad ? '#E56B62' : leftActive ? '#7899BE' : '#E7B4A2',
                      opacity: leftDone ? 0.6 : 1,
                    }}
                  >
                    <Text selectable={false} numberOfLines={3} style={{ fontSize: lang === 'zh' || lang === 'ja' ? 22 : 18, fontWeight: '700', color: C.text, textAlign: 'center' }}>
                      {p.target}
                    </Text>
                    {(lang === 'zh' ? zhPinyinFor('zh', p.target, safeHint) : (showHint ? safeHint : undefined)) ? (
                      <Text selectable={false} numberOfLines={1} style={{ fontSize: 13.5, fontWeight: '600', color: C.coralText, marginTop: 4, textAlign: 'center' }}>
                        {lang === 'zh' ? zhPinyinFor('zh', p.target, safeHint) : safeHint}
                      </Text>
                    ) : null}
                  </View>
                </Tap>
              </Animated.View>
              {/* Right: meaning */}
              <Animated.View style={{ flex: 1, transform: [{ translateX: rightBad ? shakeX : 0 }] }}>
                <Tap style={{ flex: 1 }} onPress={rightDone || locked ? undefined : () => pickRight(rightIdx)}>
                  <View
                    style={{
                      flex: 1,
                      minHeight: cardHeight,
                      overflow: 'hidden',
                      borderRadius: 20,
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: rightDone ? '#E8FAEF' : rightBad ? '#FFF0F0' : rightActive ? '#F1F5FA' : '#FFFFFF',
                      borderWidth: 2,
                      borderBottomWidth: 4.5,
                      borderColor: rightDone ? '#58C984' : rightBad ? '#F79D96' : rightActive ? '#9DB8D6' : '#F2CFC2',
                      borderBottomColor: rightDone ? '#35A663' : rightBad ? '#E56B62' : rightActive ? '#7899BE' : '#E7B4A2',
                      opacity: rightDone ? 0.6 : 1,
                    }}
                  >
                    <Text selectable={false} numberOfLines={3} style={{ fontSize: 16.5, fontWeight: '700', color: C.text, textAlign: 'center' }}>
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
      <MascotPrompt
        lang={lang}
        text={
          isListen
            ? ko ? '음성을 듣고 빈칸을 단어 블럭으로 채워요!' : 'Listen and fill the blanks with word blocks!'
            : ko ? '원어 문장을 듣고 해석의 빈칸을 채워요!' : 'Fill in the missing translation blocks!'
        }
      />

      <Card style={{ padding: 18, marginBottom: 16, alignItems: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <BigRound icon="volume-high" size={58} onPress={() => say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath)} />
          {/* 0.7x slow playback reuses cached MP3 via audio.playbackRate = 0.7 */}
          <Pressable
            onPress={() => say(q.item.targetText, tts, 0.7, false, undefined, q.item.audioStoragePath)}
            style={{ backgroundColor: '#FFF8F4', borderWidth: 2, borderColor: '#F2CFC2', borderBottomWidth: 3.5, borderBottomColor: '#E7B4A2', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 6 }}
          >
            <Text style={{ fontSize: 15 }}>🐢</Text>
            <Text style={{ fontSize: 13.5, fontWeight: '900', color: C.sub }}>0.7x</Text>
          </Pressable>
        </View>

        {!isListen ? (
          <>
            <Text style={{ fontSize: 22, fontWeight: '800', color: C.text, textAlign: 'center', marginTop: 12 }}>
              {q.item.targetText}
            </Text>
            {(lang === 'zh' ? zhPinyinFor('zh', q.item.targetText, safeItemHint) : (showHint ? safeItemHint : undefined)) ? (
              <Text style={{ fontSize: 13.5, color: C.coralText, marginTop: 4, textAlign: 'center' }}>
                {lang === 'zh' ? zhPinyinFor('zh', q.item.targetText, safeItemHint) : safeItemHint}
              </Text>
            ) : null}
          </>
        ) : (
          <>
            {lang !== 'zh' && showHint && safeItemHint ? (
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
          borderWidth: 2,
          borderColor: '#F3DFD6',
          borderBottomWidth: 4,
          borderBottomColor: '#EAD0C4',
          borderRadius: 20,
          padding: 16,
          marginBottom: 16,
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 8,
        }}
      >
        {prefix ? (
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 17, fontWeight: '800', color: C.text }}>{prefix}</Text>
            {lang === 'zh' && zhPinyinFor('zh', prefix) ? (
              <Text style={{ fontSize: 11.5, fontWeight: '600', color: C.coralText, marginTop: 1 }}>
                {zhPinyinFor('zh', prefix)}
              </Text>
            ) : null}
          </View>
        ) : null}
        {targets.map((_, slotIdx) => {
          const pickedIdx = chosen[slotIdx];
          const text = pickedIdx !== undefined ? pool[pickedIdx] : '______';
          const slotPy = pickedIdx !== undefined && lang === 'zh' ? zhPinyinFor('zh', text) : undefined;
          return (
            <Pressable
              key={slotIdx}
              onPress={() => {
                if (locked || pickedIdx === undefined) return;
                setChosen(chosen.filter((_, k) => k !== slotIdx));
              }}
              style={{
                backgroundColor: pickedIdx !== undefined ? '#F1F5FA' : '#FFF7F2',
                borderWidth: 2,
                borderBottomWidth: pickedIdx !== undefined ? 3.5 : 2,
                borderStyle: pickedIdx !== undefined ? 'solid' : 'dashed',
                borderColor: pickedIdx !== undefined ? '#9DB8D6' : '#E0C0B5',
                borderBottomColor: pickedIdx !== undefined ? '#7899BE' : '#E0C0B5',
                borderRadius: 13,
                paddingHorizontal: 13,
                paddingVertical: 7,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '800', color: pickedIdx !== undefined ? '#365578' : C.muted }}>
                {text}
              </Text>
              {slotPy ? (
                <Text style={{ fontSize: 11.5, fontWeight: '600', color: '#365578', marginTop: 1 }}>{slotPy}</Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>

      {/* Word blocks pool */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 9 }}>
        {pool.map((word, idx) => {
          const used = chosen.includes(idx);
          const wordPy = lang === 'zh' ? zhPinyinFor('zh', word) : undefined;
          return (
            <Tap key={`${word}-${idx}`} onPress={used || locked ? undefined : () => togglePick(idx)}>
              <View
                style={{
                  backgroundColor: used ? '#F3ECE9' : '#fff',
                  borderWidth: 2,
                  borderColor: used ? '#E7DDD9' : '#FFC9B5',
                  borderBottomWidth: used ? 2 : 4,
                  borderBottomColor: used ? '#E7DDD9' : '#F5A58A',
                  borderRadius: 15,
                  paddingHorizontal: 15,
                  paddingVertical: 10,
                  opacity: used ? 0.35 : 1,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: '800', color: used ? C.muted : C.text }}>{word}</Text>
                {wordPy ? (
                  <Text style={{ fontSize: 11.5, fontWeight: '600', color: used ? C.muted : C.coralText, marginTop: 1 }}>{wordPy}</Text>
                ) : null}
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
      <MemeCard
        lang={lang}
        templateId={q.item.memeTemplateId}
        imageSource={q.item.memeImageUrl}
        overlaySymbol={q.item.memeOverlaySymbol}
        captionOverride={ko ? q.item.memeCaptionKo : q.item.memeCaptionEn}
        onPlay={() => say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath)}
        onPlaySlow={() => say(q.item.targetText, tts, 0.7, false, undefined, q.item.audioStoragePath)}
        nl={nl}
      />
      <Text style={{ fontSize: 15, fontWeight: '700', color: C.text, textAlign: 'center', marginVertical: 12 }}>
        “{ko ? q.item.translationKo : q.item.translationEn}”
      </Text>
      {lang !== 'zh' && showHint && safeItemHint ? (
        <Text style={{ fontSize: 13, color: C.coralText, textAlign: 'center', marginBottom: 10, fontWeight: '600' }}>
          💡 {safeItemHint}
        </Text>
      ) : null}

      <View
        style={{
          backgroundColor: '#fff',
          borderWidth: 2,
          borderColor: '#F3DFD6',
          borderBottomWidth: 4,
          borderBottomColor: '#EAD0C4',
          borderRadius: 20,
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
            const segPy = lang === 'zh' ? zhPinyinFor('zh', seg.text) : undefined;
            return (
              <View key={`t-${i}`} style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 18, fontWeight: '800', color: C.text }}>
                  {seg.text}
                </Text>
                {segPy ? (
                  <Text style={{ fontSize: 11.5, fontWeight: '600', color: C.coralText, marginTop: 1 }}>{segPy}</Text>
                ) : null}
              </View>
            );
          }
          const pickedIdx = chosen[seg.slotIndex];
          const text = pickedIdx !== null ? pool[pickedIdx] : '______';
          const slotPy = pickedIdx !== null && lang === 'zh' ? zhPinyinFor('zh', text) : undefined;
          return (
            <Pressable
              key={`b-${seg.slotIndex}`}
              onPress={() => {
                if (locked || pickedIdx === null) return;
                setChosen((prev) => prev.map((v, k) => (k === seg.slotIndex ? null : v)));
              }}
              style={{
                backgroundColor: pickedIdx !== null ? '#F1F5FA' : '#FFF7F2',
                borderWidth: 2,
                borderBottomWidth: pickedIdx !== null ? 3.5 : 2,
                borderStyle: pickedIdx !== null ? 'solid' : 'dashed',
                borderColor: pickedIdx !== null ? '#9DB8D6' : '#E0C0B5',
                borderBottomColor: pickedIdx !== null ? '#7899BE' : '#E0C0B5',
                borderRadius: 13,
                paddingHorizontal: 13,
                paddingVertical: 7,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 16.5, fontWeight: '800', color: pickedIdx !== null ? '#365578' : C.muted }}>
                {text}
              </Text>
              {slotPy ? (
                <Text style={{ fontSize: 11.5, fontWeight: '600', color: '#365578', marginTop: 1 }}>{slotPy}</Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 9 }}>
        {pool.map((word, idx) => {
          const used = chosen.includes(idx);
          const wordPy = lang === 'zh' ? zhPinyinFor('zh', word) : undefined;
          return (
            <Tap key={`${word}-${idx}`} onPress={used || locked ? undefined : () => togglePick(idx)}>
              <View
                style={{
                  backgroundColor: used ? '#F3ECE9' : '#fff',
                  borderWidth: 2,
                  borderColor: used ? '#E7DDD9' : '#FFC9B5',
                  borderBottomWidth: used ? 2 : 4,
                  borderBottomColor: used ? '#E7DDD9' : '#F5A58A',
                  borderRadius: 15,
                  paddingHorizontal: 15,
                  paddingVertical: 10,
                  opacity: used ? 0.35 : 1,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: '800', color: used ? C.muted : C.text }}>{word}</Text>
                {wordPy ? (
                  <Text style={{ fontSize: 11.5, fontWeight: '600', color: used ? C.muted : C.coralText, marginTop: 1 }}>{wordPy}</Text>
                ) : null}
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
      <MemeCard
        lang={lang}
        templateId={q.item.memeTemplateId}
        imageSource={q.item.memeImageUrl}
        overlaySymbol={q.item.memeOverlaySymbol}
        captionOverride={ko ? q.item.memeCaptionKo : q.item.memeCaptionEn}
        onPlay={() => say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath)}
        onPlaySlow={() => say(q.item.targetText, tts, 0.7, false, undefined, q.item.audioStoragePath)}
        nl={nl}
      />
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
          minHeight: 64,
          backgroundColor: '#fff',
          borderWidth: 2,
          borderBottomWidth: 4,
          borderColor: chosen.length ? C.coral : '#F3DFD6',
          borderBottomColor: chosen.length ? '#E56D60' : '#EAD0C4',
          borderRadius: 20,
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
          <Text style={{ fontSize: 13.5, color: C.muted, fontWeight: '700' }}>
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
                backgroundColor: '#F1F5FA',
                borderWidth: 2,
                borderColor: '#9DB8D6',
                borderBottomWidth: 3.5,
                borderBottomColor: '#7899BE',
                borderRadius: 14,
                paddingHorizontal: 13,
                paddingVertical: 8,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '800', color: '#365578' }}>{pool[pIdx]}</Text>
              {lang === 'zh' && zhPinyinFor('zh', pool[pIdx]) ? (
                <Text style={{ fontSize: 11.5, fontWeight: '600', color: '#365578', marginTop: 1 }}>{zhPinyinFor('zh', pool[pIdx])}</Text>
              ) : null}
            </Pressable>
          ))
        )}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 9 }}>
        {pool.map((word, idx) => {
          const used = chosen.includes(idx);
          const wordPy = lang === 'zh' ? zhPinyinFor('zh', word) : undefined;
          return (
            <Tap key={`${word}-${idx}`} onPress={used || locked ? undefined : () => togglePick(idx)}>
              <View
                style={{
                  backgroundColor: used ? '#F3ECE9' : '#fff',
                  borderWidth: 2,
                  borderColor: used ? '#E7DDD9' : '#FFC9B5',
                  borderBottomWidth: used ? 2 : 4,
                  borderBottomColor: used ? '#E7DDD9' : '#F5A58A',
                  borderRadius: 15,
                  paddingHorizontal: 15,
                  paddingVertical: 10,
                  opacity: used ? 0.35 : 1,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: '800', color: used ? C.muted : C.text }}>{word}</Text>
                {wordPy ? (
                  <Text style={{ fontSize: 11.5, fontWeight: '600', color: used ? C.muted : C.coralText, marginTop: 1 }}>{wordPy}</Text>
                ) : null}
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
      <MascotPrompt
        lang={lang}
        text={ko ? '단어 블럭을 순서대로 눌러 문장을 완성해요!' : 'Arrange the word blocks to build the sentence!'}
      />
      <Card style={{ padding: 20, marginBottom: 16, alignItems: 'center' }}>
        <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, textAlign: 'center' }}>
          “{ko ? q.item.translationKo : q.item.translationEn}”
        </Text>
        {showHint && safeItemHint ? (
          <Text style={{ fontSize: 13, color: C.coralText, marginTop: 6, textAlign: 'center', fontWeight: '600' }}>
            💡 {safeItemHint}
          </Text>
        ) : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 }}>
          <SpeakerBtn onPress={() => say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath)} size={38} />
          <Pressable
            onPress={() => say(q.item.targetText, tts, 0.7, false, undefined, q.item.audioStoragePath)}
            style={{ backgroundColor: '#FFF8F4', borderWidth: 2, borderColor: '#F2CFC2', borderBottomWidth: 3.5, borderBottomColor: '#E7B4A2', borderRadius: 14, paddingHorizontal: 11, paddingVertical: 6 }}
          >
            <Text style={{ fontSize: 12.5, fontWeight: '900', color: C.sub }}>🐢 0.7x</Text>
          </Pressable>
        </View>
      </Card>

      <View
        style={{
          minHeight: 64,
          backgroundColor: '#fff',
          borderWidth: 2,
          borderBottomWidth: 4,
          borderColor: chosen.length ? C.coral : '#F3DFD6',
          borderBottomColor: chosen.length ? '#E56D60' : '#EAD0C4',
          borderRadius: 20,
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
          <Text style={{ fontSize: 13.5, color: C.muted, fontWeight: '700' }}>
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
                backgroundColor: '#F1F5FA',
                borderWidth: 2,
                borderColor: '#9DB8D6',
                borderBottomWidth: 3.5,
                borderBottomColor: '#7899BE',
                borderRadius: 14,
                paddingHorizontal: 13,
                paddingVertical: 8,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '800', color: '#365578' }}>{pool[pIdx]}</Text>
              {lang === 'zh' && zhPinyinFor('zh', pool[pIdx]) ? (
                <Text style={{ fontSize: 11.5, fontWeight: '600', color: '#365578', marginTop: 1 }}>{zhPinyinFor('zh', pool[pIdx])}</Text>
              ) : null}
            </Pressable>
          ))
        )}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 9 }}>
        {pool.map((word, idx) => {
          const used = chosen.includes(idx);
          const wordPy = lang === 'zh' ? zhPinyinFor('zh', word) : undefined;
          return (
            <Tap key={`sb-${word}-${idx}`} onPress={used || locked ? undefined : () => togglePick(idx)}>
              <View
                style={{
                  backgroundColor: used ? '#F3ECE9' : '#fff',
                  borderWidth: 2,
                  borderColor: used ? '#E7DDD9' : '#FFC9B5',
                  borderBottomWidth: used ? 2 : 4,
                  borderBottomColor: used ? '#E7DDD9' : '#F5A58A',
                  borderRadius: 15,
                  paddingHorizontal: 15,
                  paddingVertical: 10,
                  opacity: used ? 0.35 : 1,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: '800', color: used ? C.muted : C.text }}>{word}</Text>
                {wordPy ? (
                  <Text style={{ fontSize: 11.5, fontWeight: '600', color: used ? C.muted : C.coralText, marginTop: 1 }}>{wordPy}</Text>
                ) : null}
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
      (p.usedSignatures ?? []).filter((sig) => sig.startsWith('meme-') || sig.includes('::meme_')),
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
  const [showDialogue, setShowDialogue] = useState(!!built.dialogueScene);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [completed, setCompleted] = useState<(QuizSessionSummary & { doneCount: number }) | null>(null);
  const [showLiteral, setShowLiteral] = useState(false);
  const completedRef = useRef(false);

  const session = useQuizSession({
    built,
    soundOn: s.sound,
    defaultHintsSetting: s.showHintsDefault ?? true,
    ko,
    skipInitialStages: showGrammar || showDialogue || !!completed,
  });
  const {
    queue,
    idx,
    current,
    picked,
    setPicked,
    result,
    combo,
    feverActive,
    xpBonusToast,
    showHint,
    setShowHint,
    handleAnswer,
  } = session;

  const moodIcon = result?.ok ? '🎉' : current?.isPreviousMistake ? '💪' : feverActive ? '🔥' : '✨';
  const effectiveShowHint = lang === 'zh' ? true : showHint;

  useEffect(() => {
    if (
      !showGrammar &&
      !showDialogue &&
      !completed &&
      current &&
      (current.type === 'vocab_choice' || current.type === 'vocab_picture' || current.type === 'listen_choice')
    ) {
      say(current.item.targetText, L.tts, 0.85, false, undefined, current.item.audioStoragePath);
    }
  }, [idx, showGrammar, showDialogue, completed]); // eslint-disable-line react-hooks/exhaustive-deps

  const finishSession = (summary: QuizSessionSummary) => {
    if (completedRef.current) return;
    completedRef.current = true;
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
    weekXp[(new Date().getDay() + 6) % 7] += summary.xp;

    const newMemeSigs = built.newSignatures.filter((sig) => sig.startsWith('meme-') || sig.includes('::meme_'));
    const mergedMemes = Array.from(new Set([...globalUsedMemes, ...newMemeSigs]));

    set({
      xp: s.xp + summary.xp,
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

    playSfx(summary.acc >= 95 ? 'perfect' : 'complete', s.sound);
    setCompleted({ ...summary, doneCount: nextCompletedSessions });

    // Trigger soft Firebase signup prompt after first lesson if not signed in yet
    if (auth.enabled && !auth.session && (!s.signupPromptSeen || isFirstOnboardingLesson)) {
      setTimeout(() => setSaveModalOpen(true), 650);
    }
  };

  const advance = () => session.advance(finishSession);

  /* ---------- Completion Summary Screen ---------- */
  if (completed) {
    const nextNodeIdx = nodeIndex + 1 < CHAPTER_NODES.length ? nodeIndex + 1 : null;
    const doneCount = completed.doneCount;
    const moreSessionsInNode = doneCount < spec.sessions;

    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <FullMascot k={L.img.done} maxH={height * 0.34} />
        <Text style={{ fontSize: 26, fontWeight: '900', color: C.coralText, textAlign: 'center', marginTop: -20 }}>
          {ko ? '세션 완료! 최고예요!' : 'Lesson Complete!'} {L.done}
        </Text>
        <Text style={{ fontSize: 14.5, color: C.sub, textAlign: 'center', marginTop: 4, marginBottom: 16 }}>
          {ko
            ? `챕터 ${week} · ${nodeIndex + 1}번 ${spec.titleKo} (${doneCount}/${spec.sessions})`
            : `Chapter ${week} · Node ${nodeIndex + 1} ${spec.titleEn} (${doneCount}/${spec.sessions})`}
        </Text>

        {/* 4 Cute Spec Summary Cards: Total XP · Time · Accuracy · Max Combo */}
        <View style={{ flexDirection: 'row', paddingHorizontal: 14, gap: 7 }}>
          <Card style={{ flex: 1, paddingVertical: 13, paddingHorizontal: 6, alignItems: 'center' }}>
            <Text style={{ fontSize: 18 }}>⚡</Text>
            <Text style={{ fontSize: 18, fontWeight: '900', color: C.text, marginTop: 3 }}>+{completed.xp}</Text>
            <Text style={{ fontSize: 10.5, fontWeight: '800', color: C.sub, marginTop: 2 }}>XP</Text>
          </Card>
          <Card style={{ flex: 1, paddingVertical: 13, paddingHorizontal: 6, alignItems: 'center' }}>
            <Text style={{ fontSize: 18 }}>⏱️</Text>
            <Text style={{ fontSize: 16.5, fontWeight: '900', color: C.text, marginTop: 4 }}>
              {formatMMSS(completed.durationSec)}
            </Text>
            <Text style={{ fontSize: 10.5, fontWeight: '800', color: C.coralText, marginTop: 2 }}>
              {paceTag(completed.durationSec, ko)}
            </Text>
          </Card>
          <Card style={{ flex: 1, paddingVertical: 13, paddingHorizontal: 6, alignItems: 'center' }}>
            <Text style={{ fontSize: 18 }}>🎯</Text>
            <Text style={{ fontSize: 18, fontWeight: '900', color: C.text, marginTop: 3 }}>{completed.acc}%</Text>
            <Text style={{ fontSize: 10.5, fontWeight: '800', color: C.green, marginTop: 2 }}>
              {accTag(completed.acc, ko)}
            </Text>
          </Card>
          <Card style={{ flex: 1, paddingVertical: 13, paddingHorizontal: 6, alignItems: 'center' }}>
            <Text style={{ fontSize: 18 }}>🔥</Text>
            <Text style={{ fontSize: 18, fontWeight: '900', color: '#D97706', marginTop: 3 }}>x{completed.maxCombo}</Text>
            <Text style={{ fontSize: 10.5, fontWeight: '800', color: '#B45309', marginTop: 2 }}>Max Combo</Text>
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
              label={ko ? `같은 레슨 다음 파트 (${doneCount + 1}/${spec.sessions})` : `Next part (${doneCount + 1}/${spec.sessions})`}
              arrow={false}
              onPress={() => nav.reset({ name: 'nodeSession', week, nodeIndex, nonce: Date.now() })}
            />
          ) : nextNodeIdx !== null ? (
            <CTA
              label={ko ? '다음 레슨으로' : 'Next lesson'}
              arrow={false}
              onPress={() => nav.reset({ name: 'nodeSession', week, nodeIndex: nextNodeIdx, nonce: Date.now() })}
            />
          ) : (
            <CTA
              label={ko ? '다음 챕터로' : 'Next chapter'}
              arrow={false}
              onPress={() => nav.reset({ name: 'nodeSession', week: week + 1, nodeIndex: 0, nonce: Date.now() })}
            />
          )}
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
            <Progress value={showGrammar || showDialogue ? 0.06 : (idx + (result ? 1 : 0)) / Math.max(1, queue.length)} />
          </View>
          {lang === 'zh' ? (
            <View
              style={{
                backgroundColor: '#FFE6DF',
                borderWidth: 1.5,
                borderColor: '#FFC2B3',
                borderBottomWidth: 3,
                borderBottomColor: '#F29F8A',
                borderRadius: 14,
                paddingHorizontal: 10,
                paddingVertical: 5,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Ionicons name="eye" size={13} color={C.coralText} />
              <Text style={{ fontSize: 11.5, fontWeight: '900', color: C.coralText }}>
                {ko ? '병음 ON' : 'Pinyin ON'}
              </Text>
            </View>
          ) : (
            <Pressable
              onPress={() => setShowHint((h) => !h)}
              style={{
                backgroundColor: showHint ? '#FFE6DF' : '#F6EFEC',
                borderWidth: 1.5,
                borderColor: showHint ? '#FFC2B3' : '#E8DBD6',
                borderBottomWidth: 3,
                borderBottomColor: showHint ? '#F29F8A' : '#D8C7C0',
                borderRadius: 14,
                paddingHorizontal: 10,
                paddingVertical: 5,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Ionicons name={showHint ? 'eye' : 'eye-off'} size={13} color={showHint ? C.coralText : C.sub} />
              <Text style={{ fontSize: 11.5, fontWeight: '900', color: showHint ? C.coralText : C.sub }}>
                {HINT_LABEL[lang][nl]}
              </Text>
            </Pressable>
          )}
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
          <Text style={{ fontSize: 12.5, color: C.sub, fontWeight: '700' }}>
            {ko ? `챕터 ${week} · ${nodeIndex + 1}. ${spec.titleKo} (${built.sessionNumber}/${built.totalSessions})` : `Ch ${week} · ${spec.titleEn} (${built.sessionNumber}/${built.totalSessions})`}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
            {!showGrammar && !showDialogue ? (
              <View style={{ backgroundColor: '#FFF3EC', borderRadius: 999, borderWidth: 1.5, borderColor: '#F3DFD6', paddingHorizontal: 9, paddingVertical: 2.5 }}>
                <Text style={{ fontSize: 11.5, color: C.coralText, fontWeight: '800' }}>
                  {Math.min(idx + 1, queue.length)} / {queue.length}
                </Text>
              </View>
            ) : null}
            {lang !== 'zh' && !built.defaultShowHint && !showGrammar && !showDialogue ? (
              <View style={{ backgroundColor: '#F3EEFF', borderWidth: 1.5, borderColor: '#D7C2FF', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2.5 }}>
                <Text style={{ fontSize: 10.5, fontWeight: '900', color: '#6E44C9' }}>
                  {ko ? '⚡ 실전 OFF' : '⚡ No Hint'}
                </Text>
              </View>
            ) : null}
            {combo >= 2 ? (
              <View style={{ backgroundColor: '#FFF4E6', borderWidth: 1.5, borderColor: '#F0C99A', borderBottomWidth: 3, borderBottomColor: '#D9A46B', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 2.5 }}>
                <Text style={{ fontSize: 12, fontWeight: '900', color: '#9A5A1A' }}>
                  {feverActive ? `🔥 FEVER x${combo}! (+5)` : `🔥 Combo x${combo}!`}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        {xpBonusToast && !showGrammar && !showDialogue ? (
          <View style={{ alignSelf: 'center', marginTop: 8, backgroundColor: '#FFF4E6', borderWidth: 1.5, borderColor: '#F0C99A', borderBottomWidth: 3, borderBottomColor: '#D9A46B', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 4 }}>
            <Text style={{ fontSize: 12.5, fontWeight: '900', color: '#9A5A1A' }}>{xpBonusToast}</Text>
          </View>
        ) : null}

        {/* Red PREVIOUS MISTAKE badge */}
        {!showGrammar && !showDialogue && current?.isPreviousMistake ? (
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
          showHint={effectiveShowHint}
          onStart={() => setShowGrammar(false)}
        />
      ) : showDialogue && built.dialogueScene ? (
        <StoryDialogueStage
          scene={built.dialogueScene}
          lang={lang}
          tts={L.tts}
          nl={nl}
          onStartQuiz={() => setShowDialogue(false)}
        />
      ) : current ? (
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20, paddingBottom: 12 }} key={`${idx}-${current.signature}`}>
          {(current.type === 'translation_blank' || current.type === 'listen_blank') ? (
            <BlankBlockQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={effectiveShowHint}
              locked={!!result}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'true_false' ? (
            <TrueFalseQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={effectiveShowHint}
              locked={!!result}
              mood={moodIcon}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'audio_match' && current.matchPairs ? (
            <AudioMatchQuiz
              pairs={current.matchPairs}
              lang={lang}
              tts={L.tts}
              nl={nl}
              locked={!!result}
              onComplete={handleAnswer}
            />
          ) : current.type === 'dialogue_reply' && current.dialogueTurn ? (
            <DialogueReplyQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={effectiveShowHint}
              locked={!!result}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'cloze_inline' ? (
            <ClozeInlineQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={effectiveShowHint}
              locked={!!result}
              mood={moodIcon}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'spot_mistake' && current.spotData ? (
            <SpotMistakeQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              locked={!!result}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'matching_pairs' && current.matchPairs ? (
            <FivePairMatcher
              pairs={current.matchPairs}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={effectiveShowHint}
              locked={!!result}
              onComplete={handleAnswer}
            />
          ) : current.type === 'sentence_build' ? (
            <SentenceBuildQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={effectiveShowHint}
              locked={!!result}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'listen_choice' ? (
            <>
              <MascotPrompt
                lang={lang}
                mood={moodIcon}
                text={ko ? '원어 음성을 듣고 알맞은 뜻을 골라봐요!' : 'Listen carefully and choose the right meaning!'}
              />
              <Card style={{ padding: 22, marginBottom: 16, alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                  <BigRound
                    icon="volume-high"
                    size={62}
                    onPress={() => say(current.item.targetText, L.tts, 0.85, false, undefined, current.item.audioStoragePath)}
                  />
                  <Pressable
                    onPress={() => say(current.item.targetText, L.tts, 0.7, false, undefined, current.item.audioStoragePath)}
                    style={{ backgroundColor: '#FFF8F4', borderWidth: 2, borderColor: '#F2CFC2', borderBottomWidth: 3.5, borderBottomColor: '#E7B4A2', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 6 }}
                  >
                    <Text style={{ fontSize: 15 }}>🐢</Text>
                    <Text style={{ fontSize: 13.5, fontWeight: '900', color: C.sub }}>0.7x</Text>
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
                  return (lang === 'zh' ? zhPinyinFor('zh', current.item.targetText, safeListenHint) : (effectiveShowHint ? safeListenHint : undefined)) ? (
                    <Text style={{ fontSize: 13.5, color: C.coralText, marginTop: 8, textAlign: 'center', fontWeight: '600' }}>
                      💡 {lang === 'zh' ? zhPinyinFor('zh', current.item.targetText, safeListenHint) : safeListenHint}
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
              showHint={effectiveShowHint}
              locked={!!result}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'meme_build' && canRenderAsMeme(current.item) ? (
            <MemeBuildQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={effectiveShowHint}
              locked={!!result}
              onSubmit={handleAnswer}
            />
          ) : current.type === 'meme_sentence' && canRenderAsMeme(current.item) ? (
            <>
              <Text style={{ fontSize: 15.5, fontWeight: '800', color: C.coralText, textAlign: 'center', marginBottom: 10 }}>
                🐾 {ko ? '이 웃긴 상황에 딱 맞는 문장은?' : 'Which sentence matches this meme?'}
              </Text>
              <MemeCard
                lang={lang}
                templateId={current.item.memeTemplateId}
                imageSource={current.item.memeImageUrl}
                overlaySymbol={current.item.memeOverlaySymbol}
                captionOverride={ko ? current.item.memeCaptionKo : current.item.memeCaptionEn}
                onPlay={() => say(current.item.targetText, L.tts, 0.85, false, undefined, current.item.audioStoragePath)}
                onPlaySlow={() => say(current.item.targetText, L.tts, 0.7, false, undefined, current.item.audioStoragePath)}
                nl={nl}
              />
              <Text style={{ fontSize: 15, fontWeight: '700', color: C.text, textAlign: 'center', marginVertical: 12 }}>
                “{ko ? current.item.translationKo : current.item.translationEn}”
              </Text>
              {(current.options ?? []).map((o, k) => (
                <Option
                  key={o.id}
                  n={k + 1}
                  title={o.text}
                  sub={lang === 'zh' ? zhPinyinFor('zh', o.text, o.sub) : (effectiveShowHint ? safeQuizHint(o.sub, lang, [ko ? current.item.translationKo : current.item.translationEn, o.text], false) : undefined)}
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
              <MascotPrompt
                lang={lang}
                mood={moodIcon}
                text={ko ? '번역문에 딱 맞는 원어 문장을 찾아볼까요?' : 'Pick the sentence that matches best!'}
              />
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
                  sub={lang === 'zh' ? zhPinyinFor('zh', o.text, o.sub) : (effectiveShowHint ? safeQuizHint(o.sub, lang, [ko ? current.item.translationKo : current.item.translationEn, o.text], false) : undefined)}
                  state={!result ? 'idle' : o.correct ? 'correct' : picked === k ? 'wrong' : 'dim'}
                  onPress={result ? undefined : () => {
                    setPicked(k);
                    say(o.text, L.tts);
                    handleAnswer(o.correct, current.item.targetText);
                  }}
                />
              ))}
            </>
          ) : current.type === 'vocab_picture' ? (
            <VocabPictureGridQuiz
              q={current}
              lang={lang}
              tts={L.tts}
              nl={nl}
              showHint={effectiveShowHint}
              locked={!!result}
              picked={picked}
              mood={moodIcon}
              onPick={(k, ok, ans) => {
                setPicked(k);
                handleAnswer(ok, ans);
              }}
            />
          ) : (
            /* vocab_choice */
            <>
              <MascotPrompt
                lang={lang}
                mood={moodIcon}
                text={ko ? '단어를 듣고 알맞은 뜻을 톡 눌러봐요!' : 'Choose the correct meaning!'}
              />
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
                  return (lang === 'zh' ? zhPinyinFor('zh', current.item.targetText, safeVocabHint) : (effectiveShowHint ? safeVocabHint : undefined)) ? (
                    <Text style={{ fontSize: 14, color: C.coralText, marginTop: 4 }}>
                      {lang === 'zh' ? zhPinyinFor('zh', current.item.targetText, safeVocabHint) : safeVocabHint}
                    </Text>
                  ) : null;
                })()}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14 }}>
                  <SpeakerBtn onPress={() => say(current.item.targetText, L.tts, 0.85, false, undefined, current.item.audioStoragePath)} size={42} />
                  <Pressable
                    onPress={() => say(current.item.targetText, L.tts, 0.7, false, undefined, current.item.audioStoragePath)}
                    style={{ backgroundColor: '#FFF8F4', borderWidth: 2, borderColor: '#F2CFC2', borderBottomWidth: 3.5, borderBottomColor: '#E7B4A2', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 7 }}
                  >
                    <Text style={{ fontSize: 13, fontWeight: '900', color: C.sub }}>🐢 0.7x</Text>
                  </Pressable>
                </View>
              </Card>
              {(current.options ?? []).map((o, k) => (
                <Option
                  key={o.id}
                  n={k + 1}
                  title={o.emoji && !current.item.pictureEmoji ? `${o.emoji}  ${o.text}` : o.text}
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
      {!showGrammar && !showDialogue && result ? (
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), paddingTop: 6 }}>
          {result.ok ? (
            <View style={{ backgroundColor: '#E8FAEF', borderWidth: 2, borderColor: '#58C984', borderBottomWidth: 4, borderBottomColor: '#35A663', borderRadius: 18, paddingVertical: 11, paddingHorizontal: 14, marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 18, marginRight: 6 }}>🎉</Text>
                <Text style={{ color: '#1E8E57', fontWeight: '900', fontSize: 15.5 }}>
                  {ko ? '정답이에요! 최고예요!' : 'Awesome! Correct!'}
                </Text>
              </View>
              {result.alternate ? (
                <ZhAnnotatedText
                  text={`Another possible answer: ${result.alternate}`}
                  showPinyin={lang === 'zh'}
                  style={{ color: '#166534', fontSize: 12.5, fontWeight: '700', textAlign: 'center', marginTop: 4 }}
                  pinyinStyle={{ color: '#15803D', fontSize: 11.5 }}
                />
              ) : null}
              {current?.item.literalKo || current?.item.literalEn ? (
                <View style={{ alignItems: 'center', marginTop: 6 }}>
                  <Pressable onPress={() => setShowLiteral((v) => !v)}>
                    <Text style={{ color: '#0F766E', fontSize: 12.5, fontWeight: '800' }}>
                      {showLiteral
                        ? (ko ? '▴ 직역 숨기기' : '▴ Hide literal translation')
                        : (ko ? '▾ 직역 보기' : '▾ View literal translation')}
                    </Text>
                  </Pressable>
                  {showLiteral ? (
                    <Text style={{ color: '#115E59', fontSize: 12.5, fontWeight: '700', textAlign: 'center', marginTop: 3 }}>
                      {ko ? current.item.literalKo : current.item.literalEn}
                    </Text>
                  ) : null}
                </View>
              ) : null}
            </View>
          ) : (
            <View style={{ backgroundColor: '#FFF0F0', borderWidth: 2, borderColor: '#F79D96', borderBottomWidth: 4, borderBottomColor: '#E56B62', borderRadius: 18, paddingVertical: 11, paddingHorizontal: 14, marginBottom: 10 }}>
              <ZhAnnotatedText
                text={ko ? `💪 아쉬워요! 정답: ${result.answer}` : `💪 Answer: ${result.answer}`}
                showPinyin={lang === 'zh'}
                style={{ color: C.coralText, fontWeight: '900', fontSize: 14.5, textAlign: 'center' }}
                pinyinStyle={{ color: '#B91C1C', fontSize: 12.5 }}
              />
              <Text style={{ color: '#B91C1C', fontSize: 12, fontWeight: '700', textAlign: 'center', marginTop: 3 }}>
                {ko ? '세션 마지막에 PREVIOUS MISTAKE로 다시 복습해요!' : 'Queued for PREVIOUS MISTAKE review at the end!'}
              </Text>
              {current?.item.literalKo || current?.item.literalEn ? (
                <View style={{ alignItems: 'center', marginTop: 5 }}>
                  <Pressable onPress={() => setShowLiteral((v) => !v)}>
                    <Text style={{ color: '#991B1B', fontSize: 12, fontWeight: '800' }}>
                      {showLiteral
                        ? (ko ? '▴ 직역 숨기기' : '▴ Hide literal translation')
                        : (ko ? '▾ 직역 보기' : '▾ View literal translation')}
                    </Text>
                  </Pressable>
                  {showLiteral ? (
                    <Text style={{ color: '#7F1D1D', fontSize: 12, fontWeight: '700', textAlign: 'center', marginTop: 2 }}>
                      {ko ? current.item.literalKo : current.item.literalEn}
                    </Text>
                  ) : null}
                </View>
              ) : null}
            </View>
          )}
          <CTA label={ko ? '계속하기' : 'Continue'} arrow={false} onPress={() => { setShowLiteral(false); advance(); }} />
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
