// Real Exam-Hall Mock Test Screen (White / Deep Navy Official Exam Sheet UI — hides pastel pink & mascots).
// Supports:
// - Full & Half modes
// - Per-section countdown timer
// - OMR question navigation modal/grid
// - Exam-specific audio replay limits (HSK 2x/1x, JLPT 1x no replay, TOEIC LC->RC strict order, Part 7 split-screen, TYS Cloze/Notice, UKBI Seksi II underlined error)
// - Auto-save in-progress state to Store/Firestore
// - Estimated Grade/Pass Report + One-click "오답만 다시 풀기" (Retry Mistakes Only)
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useScreenSize } from '../components/DeviceFrame';
import { LANGS, type NL } from '../content';
import { useCourse } from '../course';
import { buildRealMockExam, evaluateRealMockExam, type MockQuestion } from '../lib/examEngine';
import { safeQuizHint } from '../lib/quizEngine';
import type { ExamMode } from '../lib/upgradeTypes';
import { useNav } from '../nav';
import { playSfx } from '../sfx';
import { useStore } from '../store';
import { zhPinyinFor } from '../readings';
import { ZhAnnotatedText, say, stopAllSpeech } from '../ui';

const NAVY = '#0F2140';
const NAVY_SOFT = '#1E3A63';
const PAPER = '#F8FAFC';
const CARD = '#FFFFFF';
const BORDER = '#D7E0EC';
const INK = '#0F172A';
const MUTED = '#64748B';
const ACCENT = '#1D4ED8';
const GREEN = '#15803D';
const RED = '#B91C1C';

function fmtTimer(sec: number): string {
  const s = Math.max(0, sec);
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${m}:${r}`;
}

export function MockExamScreen({
  levelIndex,
  setNum,
  mode,
}: {
  levelIndex: number;
  setNum: number;
  mode: ExamMode;
}) {
  const { s, set } = useStore();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const { width } = useScreenSize();
  const nl: NL = s.nl ?? 'ko';
  const ko = nl === 'ko';
  const { L, units } = useCourse();

  const exam = useMemo(
    () =>
      buildRealMockExam({
        tl: s.tl,
        exam: s.exam,
        levelIndex,
        setNum,
        mode,
        fallbackUnits: units,
        fallbackLang: L,
        nl,
      }),
    [s.tl, s.exam, levelIndex, setNum, mode], // eslint-disable-line react-hooks/exhaustive-deps
  );

  // Restore saved progress from Firestore-backed Store if available for this exact exam key
  const saved = s.mockInProgress && s.mockInProgress.storageKey === exam.storageKey ? s.mockInProgress : null;

  const [sectionIdx, setSectionIdx] = useState(saved?.sectionIdx ?? 0);
  const [qIdx, setQIdx] = useState(saved?.qIdx ?? 0);
  const [answers, setAnswers] = useState<Record<string, number>>(saved?.answers ?? {});
  const [flagged, setFlagged] = useState<string[]>(saved?.flagged ?? []);
  const [playCounts, setPlayCounts] = useState<Record<string, number>>(saved?.playCounts ?? {});
  const [omrOpen, setOmrOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [retryMistakesMode, setRetryMistakesMode] = useState(false);
  const [retryIds, setRetryIds] = useState<string[]>([]);

  const activeSection = exam.rule.sections[sectionIdx] ?? exam.rule.sections[0];
  const sectionDur = mode === 'full' ? activeSection.durationSecFull : activeSection.durationSecHalf;
  const [secondsLeft, setSecondsLeft] = useState(saved?.secondsLeft ?? sectionDur);

  const visibleQuestions: MockQuestion[] = useMemo(() => {
    if (retryMistakesMode) {
      return exam.questions.filter((q) => retryIds.includes(q.id));
    }
    if (exam.rule.strictSectionOrder) {
      return exam.questions.filter((q) => q.sectionIndex === sectionIdx);
    }
    return exam.questions;
  }, [exam.questions, exam.rule.strictSectionOrder, sectionIdx, retryMistakesMode, retryIds]);

  const curQ = visibleQuestions[Math.min(qIdx, Math.max(0, visibleQuestions.length - 1))];
  const maxPlays = exam.rule.listeningMaxPlays(levelIndex);
  const curPlays = curQ ? playCounts[curQ.id] ?? 0 : 0;

  useLayoutEffect(() => { stopAllSpeech(); }, [qIdx, sectionIdx, submitted]);

  const finishExam = () => {
    const report = evaluateRealMockExam(exam, answers);
    playSfx(report.passed ? 'complete' : 'fail', s.sound);
    const nextMockDone = {
      ...(s.mockDone ?? {}),
      [exam.storageKey]: Math.max(s.mockDone?.[exam.storageKey] ?? 0, report.overallPct),
    };
    set({ mockDone: nextMockDone, mockInProgress: null });
    setSubmitted(true);
  };

  // Countdown timer per section
  useEffect(() => {
    if (submitted || retryMistakesMode) return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          if (sectionIdx + 1 < exam.rule.sections.length) {
            const nextSec = exam.rule.sections[sectionIdx + 1];
            setSectionIdx(sectionIdx + 1);
            setQIdx(0);
            return mode === 'full' ? nextSec.durationSecFull : nextSec.durationSecHalf;
          }
          finishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [sectionIdx, submitted, retryMistakesMode]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-save exam progress to Store (syncs to Firestore `momoring_progress/{uid}`)
  useEffect(() => {
    if (submitted || retryMistakesMode) return;
    set({
      mockInProgress: {
        storageKey: exam.storageKey,
        sectionIdx,
        qIdx,
        answers,
        flagged,
        playCounts,
        secondsLeft,
        updatedAt: new Date().toISOString(),
      },
    });
  }, [sectionIdx, qIdx, answers, flagged, playCounts]); // eslint-disable-line react-hooks/exhaustive-deps

  const playQuestionAudio = () => {
    if (!curQ?.audioText) return;
    if (curPlays >= maxPlays) return;
    setPlayCounts((prev) => ({ ...prev, [curQ.id]: (prev[curQ.id] ?? 0) + 1 }));
    say(curQ.audioText, LANGS[exam.lang].tts, 0.9);
  };

  const toggleFlag = () => {
    if (!curQ) return;
    setFlagged((prev) => (prev.includes(curQ.id) ? prev.filter((x) => x !== curQ.id) : [...prev, curQ.id]));
  };

  const nextSectionOrFinish = () => {
    if (retryMistakesMode) {
      setRetryMistakesMode(false);
      setSubmitted(true);
      return;
    }
    if (exam.rule.strictSectionOrder && sectionIdx + 1 < exam.rule.sections.length) {
      const nextSec = exam.rule.sections[sectionIdx + 1];
      setSectionIdx(sectionIdx + 1);
      setQIdx(0);
      setSecondsLeft(mode === 'full' ? nextSec.durationSecFull : nextSec.durationSecHalf);
      return;
    }
    finishExam();
  };

  /* ---------- Official Score Report Screen ---------- */
  if (submitted) {
    const report = evaluateRealMockExam(exam, answers);
    return (
      <View style={{ flex: 1, backgroundColor: PAPER }}>
        <View style={{ backgroundColor: NAVY, paddingTop: Math.max(ins.top, 14) + 8, paddingBottom: 20, paddingHorizontal: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ color: '#93C5FD', fontSize: 12, fontWeight: '800', letterSpacing: 1 }}>
              OFFICIAL MOCK SCORE REPORT
            </Text>
            <Pressable onPress={() => nav.back()}>
              <Ionicons name="close" size={24} color="#fff" />
            </Pressable>
          </View>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: '900', marginTop: 6 }}>
            {exam.examCode} · {exam.levelLabel} ({mode === 'full' ? 'Full' : 'Half'} #{setNum})
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 }}>
            <View style={{ backgroundColor: report.passed ? '#16A34A' : '#DC2626', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 5 }}>
              <Text style={{ color: '#fff', fontSize: 13, fontWeight: '900' }}>
                {report.passed ? (ko ? '합격 예상 (PASS)' : 'PASS') : (ko ? '불합격 (FAIL)' : 'FAIL')}
              </Text>
            </View>
            <Text style={{ color: '#E2E8F0', fontSize: 15, fontWeight: '800' }}>
              {ko ? report.estimatedGradeKo : report.estimatedGradeEn}
            </Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 30, gap: 14 }}>
          {/* Overall summary */}
          <View style={{ backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 16, padding: 18, flexDirection: 'row', justifyContent: 'space-around' }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 28, fontWeight: '900', color: NAVY }}>{report.overallPct}%</Text>
              <Text style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>{ko ? '총점 환산' : 'Score'}</Text>
            </View>
            <View style={{ width: 1, backgroundColor: BORDER }} />
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 28, fontWeight: '900', color: GREEN }}>{report.totalCorrect}/{report.totalQuestions}</Text>
              <Text style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>{ko ? '정답 수' : 'Correct'}</Text>
            </View>
            <View style={{ width: 1, backgroundColor: BORDER }} />
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 28, fontWeight: '900', color: RED }}>{report.wrongQuestionIds.length}</Text>
              <Text style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>{ko ? '오답 수' : 'Mistakes'}</Text>
            </View>
          </View>

          {/* Section breakdown + JLPT floor check */}
          <View style={{ backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 16, padding: 16 }}>
            <Text style={{ fontSize: 14.5, fontWeight: '800', color: NAVY, marginBottom: 10 }}>
              {ko ? '영역별 성적 분석' : 'Section Breakdown'}
            </Text>
            {report.sectionResults.map((sr) => (
              <View key={sr.sectionId} style={{ marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={{ fontSize: 13.5, fontWeight: '700', color: INK }}>{ko ? sr.nameKo : sr.nameEn}</Text>
                  <Text style={{ fontSize: 13, fontWeight: '800', color: sr.floorFailed ? RED : NAVY }}>
                    {sr.correct}/{sr.total} ({sr.pct}%){sr.floorFailed ? (ko ? ' · 과락!' : ' · Floor fail') : ''}
                  </Text>
                </View>
                <View style={{ height: 8, borderRadius: 4, backgroundColor: '#E2E8F0', overflow: 'hidden' }}>
                  <View style={{ width: `${sr.pct}%`, height: '100%', backgroundColor: sr.floorFailed ? RED : sr.pct >= 60 ? GREEN : ACCENT }} />
                </View>
              </View>
            ))}
          </View>

          {/* Wrong answer explanations */}
          {report.wrongQuestionIds.length > 0 ? (
            <View style={{ backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 16, padding: 16 }}>
              <Text style={{ fontSize: 14.5, fontWeight: '800', color: RED, marginBottom: 10 }}>
                {ko ? `오답 노트 (${report.wrongQuestionIds.length}문항)` : `Mistake Review (${report.wrongQuestionIds.length})`}
              </Text>
              {exam.questions
                .filter((q) => report.wrongQuestionIds.includes(q.id))
                .map((q, idx) => (
                  <View key={q.id} style={{ paddingVertical: 10, borderTopWidth: idx ? 1 : 0, borderTopColor: '#EEF2F7' }}>
                    <ZhAnnotatedText
                      text={q.stemText || q.audioText || q.promptKo}
                      showPinyin={s.tl === 'zh'}
                      style={{ fontSize: 13.5, fontWeight: '700', color: INK }}
                      pinyinStyle={{ fontSize: 11.5, color: NAVY_SOFT }}
                    />
                    <ZhAnnotatedText
                      text={`✓ ${q.options[q.correctIndex]?.text ?? ''}`}
                      showPinyin={s.tl === 'zh'}
                      style={{ fontSize: 12.5, color: GREEN, fontWeight: '700', marginTop: 4 }}
                      pinyinStyle={{ fontSize: 11.5, color: GREEN }}
                    />
                    <Text style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>
                      {ko ? q.explanationKo : q.explanationEn}
                    </Text>
                  </View>
                ))}
            </View>
          ) : null}
        </ScrollView>

        <View style={{ padding: 16, paddingBottom: Math.max(ins.bottom, 16), backgroundColor: CARD, borderTopWidth: 1, borderTopColor: BORDER, gap: 10 }}>
          {report.wrongQuestionIds.length > 0 ? (
            <Pressable
              onPress={() => {
                setRetryIds(report.wrongQuestionIds);
                setRetryMistakesMode(true);
                setSubmitted(false);
                setQIdx(0);
                // Clear previous wrong selections so user re-solves cleanly
                setAnswers((prev) => {
                  const next = { ...prev };
                  report.wrongQuestionIds.forEach((id) => delete next[id]);
                  return next;
                });
              }}
              style={{ backgroundColor: NAVY, borderRadius: 12, paddingVertical: 15, alignItems: 'center' }}
            >
              <Text style={{ color: '#fff', fontSize: 15.5, fontWeight: '800' }}>
                🔁 {ko ? `오답만 다시 풀기 (${report.wrongQuestionIds.length}문항)` : `Retry Mistakes Only (${report.wrongQuestionIds.length})`}
              </Text>
            </Pressable>
          ) : null}
          <Pressable
            onPress={() => nav.back()}
            style={{ backgroundColor: '#EDF2F7', borderRadius: 12, paddingVertical: 14, alignItems: 'center' }}
          >
            <Text style={{ color: NAVY, fontSize: 15, fontWeight: '800' }}>
              {ko ? '모의고사 탭으로 돌아가기' : 'Back to Mock Test Tab'}
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  /* ---------- Official White/Navy Exam-Hall Runner ---------- */
  const isSplitPart7 = curQ?.kind === 'toeic_part7_split' && width >= 620;
  const questionPanel = curQ ? (
    <View style={{ flex: 1 }}>
      {/* Prompt header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <View style={{ backgroundColor: '#E8EEF7', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4 }}>
          <Text style={{ fontSize: 12, fontWeight: '800', color: NAVY }}>
            Q{qIdx + 1} / {visibleQuestions.length}
          </Text>
        </View>
        <Pressable onPress={toggleFlag} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name={flagged.includes(curQ.id) ? 'flag' : 'flag-outline'} size={17} color={flagged.includes(curQ.id) ? '#D97706' : MUTED} />
          <Text style={{ fontSize: 12.5, fontWeight: '700', color: flagged.includes(curQ.id) ? '#D97706' : MUTED }}>
            {ko ? '검토 표시' : 'Flag'}
          </Text>
        </Pressable>
      </View>

      <Text style={{ fontSize: 14.5, fontWeight: '700', color: NAVY, marginBottom: 12, lineHeight: 21 }}>
        {ko ? curQ.promptKo : curQ.promptEn}
      </Text>

      {/* Audio player with strict play limit */}
      {curQ.audioText ? (
        <View style={{ backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 12, padding: 16, marginBottom: 14, alignItems: 'center' }}>
          <Pressable
            disabled={curPlays >= maxPlays}
            onPress={playQuestionAudio}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: curPlays >= maxPlays ? '#CBD5E1' : NAVY,
              borderRadius: 10,
              paddingHorizontal: 18,
              paddingVertical: 11,
              gap: 8,
            }}
          >
            <Ionicons name="volume-high" size={20} color="#fff" />
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 14.5 }}>
              {curPlays >= maxPlays
                ? ko ? `재생 완료 (${curPlays}/${maxPlays}회 제한)` : `Replay limit reached (${curPlays}/${maxPlays})`
                : ko ? `음성 재생 (${curPlays}/${maxPlays}회)` : `Play Audio (${curPlays}/${maxPlays})`}
            </Text>
          </Pressable>
          {(curQ.kind === 'jlpt_instant_3' || curQ.kind === 'toeic_part2_audio') ? (
            <Text style={{ fontSize: 12, color: MUTED, marginTop: 8 }}>
              {ko ? '실전 규정: 지문 텍스트 없이 음성만 제공됩니다.' : 'Official rule: Audio only, no transcript.'}
            </Text>
          ) : null}
        </View>
      ) : null}

      {/* HSK Photo O/X card */}
      {curQ.kind === 'photo_ox' && curQ.photoEmoji ? (
        <View style={{ backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 12, padding: 18, marginBottom: 14, alignItems: 'center' }}>
          <Text style={{ fontSize: 54 }}>{curQ.photoEmoji}</Text>
          <Text style={{ fontSize: 13.5, color: MUTED, fontWeight: '600', marginTop: 6 }}>
            {ko ? curQ.photoCaptionKo : curQ.photoCaptionEn}
          </Text>
        </View>
      ) : null}

      {/* Non-split Passage (TYS Public Notice or mobile Part 7) */}
      {curQ.passageBody && !isSplitPart7 ? (
        <View style={{ backgroundColor: '#F1F5F9', borderLeftWidth: 4, borderLeftColor: NAVY, borderRadius: 8, padding: 14, marginBottom: 14 }}>
          {curQ.passageTitle ? <Text style={{ fontSize: 13.5, fontWeight: '800', color: NAVY, marginBottom: 6 }}>{curQ.passageTitle}</Text> : null}
          <Text style={{ fontSize: 13.5, color: INK, lineHeight: 21 }}>{curQ.passageBody}</Text>
        </View>
      ) : null}

      {/* UKBI Seksi II Underlined Error Sentence */}
      {curQ.underlinedSentence ? (
        <View style={{ backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 12, padding: 16, marginBottom: 14 }}>
          <Text style={{ fontSize: 16.5, lineHeight: 28, color: INK }}>
            {curQ.underlinedSentence.parts.map((part, i) => (
              <Text
                key={i}
                style={part.underlined ? { textDecorationLine: 'underline', fontWeight: '800', color: NAVY } : undefined}
              >
                {part.label ? `(${part.label}) ` : ''}
                {part.text}
              </Text>
            ))}
          </Text>
        </View>
      ) : null}

      {/* Standard / Cloze / Star Stem */}
      {curQ.stemText ? (
        <View style={{ backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 12, padding: 16, marginBottom: 14 }}>
          <Text style={{ fontSize: 18, fontWeight: '800', color: INK, lineHeight: 26 }}>{curQ.stemText}</Text>
          {(() => {
            const safeHint = s.tl === 'zh'
              ? zhPinyinFor('zh', curQ.stemText || curQ.audioText, curQ.hintText)
              : safeQuizHint(curQ.hintText, s.tl, curQ.options.map((o) => o.text), false);
            return safeHint ? <Text style={{ fontSize: 13, color: MUTED, marginTop: 6 }}>{safeHint}</Text> : null;
          })()}
        </View>
      ) : null}

      {/* OMR Choice Buttons */}
      <View style={{ gap: 9 }}>
        {curQ.options.map((o, idx) => {
          const picked = answers[curQ.id] === idx;
          return (
            <Pressable
              key={o.id}
              onPress={() => setAnswers((prev) => ({ ...prev, [curQ.id]: idx }))}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: picked ? '#EFF6FF' : CARD,
                borderWidth: picked ? 2 : 1,
                borderColor: picked ? NAVY : BORDER,
                borderRadius: 12,
                padding: 14,
              }}
            >
              <View
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  backgroundColor: picked ? NAVY : '#F1F5F9',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: '800', color: picked ? '#fff' : NAVY }}>{o.label}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: picked ? '800' : '600', color: INK }}>{o.text}</Text>
                {s.tl === 'zh' && zhPinyinFor('zh', o.text) ? (
                  <Text style={{ fontSize: 12, fontWeight: '600', color: NAVY_SOFT, marginTop: 2 }}>
                    {zhPinyinFor('zh', o.text)}
                  </Text>
                ) : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  ) : null;

  return (
    <View style={{ flex: 1, backgroundColor: PAPER }}>
      {/* Deep Navy Official Exam-Hall Top Header (no pink, no mascot!) */}
      <View style={{ backgroundColor: NAVY, paddingTop: Math.max(ins.top, 10) + 6, paddingBottom: 12, paddingHorizontal: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Pressable onPress={() => nav.back()} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="close" size={22} color="#CBD5E1" />
            <Text style={{ color: '#fff', fontSize: 14.5, fontWeight: '800' }}>
              {exam.examCode} · {exam.levelLabel}
            </Text>
          </Pressable>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            {!retryMistakesMode ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: secondsLeft < 120 ? '#991B1B' : NAVY_SOFT, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5, gap: 5 }}>
                <Ionicons name="time-outline" size={15} color="#fff" />
                <Text style={{ color: '#fff', fontWeight: '900', fontSize: 13.5, fontVariant: ['tabular-nums'] }}>
                  {fmtTimer(secondsLeft)}
                </Text>
              </View>
            ) : (
              <View style={{ backgroundColor: '#B91C1C', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 }}>
                <Text style={{ color: '#fff', fontWeight: '800', fontSize: 12 }}>{ko ? '오답 재풀이 모드' : 'Mistakes Only'}</Text>
              </View>
            )}
            <Pressable
              onPress={() => setOmrOpen(true)}
              style={{ backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5, flexDirection: 'row', alignItems: 'center', gap: 4 }}
            >
              <Ionicons name="grid-outline" size={14} color={NAVY} />
              <Text style={{ color: NAVY, fontSize: 12, fontWeight: '900' }}>OMR</Text>
            </Pressable>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
          <Text style={{ color: '#93C5FD', fontSize: 12.5, fontWeight: '700' }}>
            {retryMistakesMode
              ? ko ? '오답 집중 복습' : 'Retrying Missed Questions'
              : `${ko ? activeSection.nameKo : activeSection.nameEn} (${sectionIdx + 1}/${exam.rule.sections.length})`}
          </Text>
          <Text style={{ color: '#94A3B8', fontSize: 11.5 }}>
            {ko ? 'Firestore 자동 저장 중' : 'Auto-saved to Firestore'}
          </Text>
        </View>
      </View>

      {/* Main Exam Body (Split-screen for TOEIC Part 7 on wide viewports) */}
      {isSplitPart7 && curQ?.passageBody ? (
        <View style={{ flex: 1, flexDirection: 'row', padding: 16, gap: 14 }}>
          <ScrollView style={{ flex: 1, backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 12, padding: 16 }}>
            {curQ.passageTitle ? <Text style={{ fontSize: 15, fontWeight: '800', color: NAVY, marginBottom: 8 }}>{curQ.passageTitle}</Text> : null}
            <Text style={{ fontSize: 14.5, color: INK, lineHeight: 23 }}>{curQ.passageBody}</Text>
          </ScrollView>
          <ScrollView style={{ flex: 1 }}>{questionPanel}</ScrollView>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 24 }}>{questionPanel}</ScrollView>
      )}

      {/* Bottom Exam Navigation Bar */}
      <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingTop: 10, paddingBottom: Math.max(ins.bottom, 14), backgroundColor: CARD, borderTopWidth: 1, borderTopColor: BORDER }}>
        <Pressable
          disabled={qIdx === 0}
          onPress={() => setQIdx(Math.max(0, qIdx - 1))}
          style={{ paddingHorizontal: 16, paddingVertical: 13, borderRadius: 10, borderWidth: 1, borderColor: BORDER, opacity: qIdx === 0 ? 0.4 : 1 }}
        >
          <Text style={{ color: NAVY, fontWeight: '800' }}>{ko ? '이전' : 'Prev'}</Text>
        </Pressable>
        {qIdx + 1 < visibleQuestions.length ? (
          <Pressable
            onPress={() => setQIdx(qIdx + 1)}
            style={{ flex: 1, backgroundColor: NAVY, borderRadius: 10, paddingVertical: 13, alignItems: 'center' }}
          >
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15 }}>{ko ? '다음 문항 →' : 'Next →'}</Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={nextSectionOrFinish}
            style={{ flex: 1, backgroundColor: GREEN, borderRadius: 10, paddingVertical: 13, alignItems: 'center' }}
          >
            <Text style={{ color: '#fff', fontWeight: '900', fontSize: 15 }}>
              {retryMistakesMode
                ? ko ? '오답 재채점하기' : 'Grade Retry'
                : exam.rule.strictSectionOrder && sectionIdx + 1 < exam.rule.sections.length
                  ? ko ? `다음 영역으로 (${exam.rule.sections[sectionIdx + 1].nameKo}) →` : 'Next Section →'
                  : ko ? '답안지 제출 및 채점하기' : 'Submit Exam Sheet'}
            </Text>
          </Pressable>
        )}
      </View>

      {/* OMR Navigation Sheet Modal */}
      <Modal visible={omrOpen} transparent animationType="slide" onRequestClose={() => setOmrOpen(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(15,33,64,0.55)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: CARD, borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 20, maxHeight: '72%' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <Text style={{ fontSize: 17, fontWeight: '900', color: NAVY }}>
                OMR {ko ? '답안 마킹 현황' : 'Answer Sheet'}
              </Text>
              <Pressable onPress={() => setOmrOpen(false)}>
                <Ionicons name="close" size={24} color={NAVY} />
              </Pressable>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {visibleQuestions.map((q, i) => {
                const ans = answers[q.id];
                const isFlagged = flagged.includes(q.id);
                const active = i === qIdx;
                return (
                  <Pressable
                    key={q.id}
                    onPress={() => { setQIdx(i); setOmrOpen(false); }}
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 12,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: active ? NAVY : ans !== undefined ? '#DCFCE7' : '#F1F5F9',
                      borderWidth: isFlagged ? 2 : 1,
                      borderColor: isFlagged ? '#D97706' : active ? NAVY : BORDER,
                    }}
                  >
                    <Text style={{ fontSize: 13, fontWeight: '900', color: active ? '#fff' : NAVY }}>{i + 1}</Text>
                    <Text style={{ fontSize: 10.5, fontWeight: '700', color: active ? '#93C5FD' : ans !== undefined ? GREEN : MUTED }}>
                      {ans !== undefined ? q.options[ans]?.label : '—'}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Pressable
              onPress={() => { setOmrOpen(false); nextSectionOrFinish(); }}
              style={{ marginTop: 18, backgroundColor: NAVY, borderRadius: 12, paddingVertical: 14, alignItems: 'center' }}
            >
              <Text style={{ color: '#fff', fontWeight: '800', fontSize: 14.5 }}>
                {ko ? '현재 영역 완료 / 제출' : 'Finish Section / Submit'}
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
