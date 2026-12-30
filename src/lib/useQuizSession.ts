// Shared quiz session hook for Momoring's unified 6-Node / 15-Session Roadmap.
// Manages:
// - `queue` / `idx` / `current` / `picked` / `result`
// - `showHint` (honors session's `defaultShowHint`, e.g. OFF on Drill S3 real-mode)
// - `combo` / `maxCombo` / `feverActive` (combo >= 3 awards +5 bonus XP!)
// - `xpBonusToast` (cheerful milestone & combo encouragement messages)
// - Forced `PREVIOUS MISTAKE` re-queue at session end (strict first-attempt accuracy %)
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { playSfx, preloadSfx } from '../sfx';
import { stopAllSpeech } from '../ui';
import type { BuiltNodeSession, QuizQuestion } from './quizEngine';

export interface QuizSessionSummary {
  xp: number;
  acc: number;
  durationSec: number;
  maxCombo: number;
}

export function useQuizSession({
  built,
  soundOn,
  defaultHintsSetting,
  ko,
  skipInitialStages,
}: {
  built: BuiltNodeSession;
  soundOn: boolean;
  defaultHintsSetting: boolean;
  ko: boolean;
  skipInitialStages: boolean;
}) {
  const [queue, setQueue] = useState<QuizQuestion[]>(built.questions);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<{ ok: boolean; answer: string; alternate?: string } | null>(null);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [xpBonusToast, setXpBonusToast] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(built.defaultShowHint ? defaultHintsSetting : false);

  const initialCount = built.questions.length;
  const firstAttemptSeen = useRef<Set<string>>(new Set());
  const firstAttemptRight = useRef(0);
  const xpEarned = useRef(0);
  const startedAt = useRef(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    if (soundOn) preloadSfx();
  }, [soundOn]);

  useLayoutEffect(() => {
    stopAllSpeech();
  }, [idx, skipInitialStages]);

  const showToastMsg = (msg: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setXpBonusToast(msg);
    toastTimer.current = setTimeout(() => {
      setXpBonusToast(null);
      toastTimer.current = null;
    }, 1800);
  };

  const current = queue[idx];
  const feverActive = combo >= 3;

  const handleAnswer = (ok: boolean, answerText: string, matchedAlternate?: string) => {
    if (!current || result) return;
    playSfx(ok ? 'correct' : 'wrong', soundOn);

    if (!firstAttemptSeen.current.has(current.signature)) {
      firstAttemptSeen.current.add(current.signature);
      if (ok) firstAttemptRight.current += 1;
    }

    if (ok) {
      const nextCombo = combo + 1;
      const feverBonus = nextCombo >= 3 ? 5 : 0;
      xpEarned.current += (current.isPreviousMistake ? Math.ceil(current.xp / 2) : current.xp) + feverBonus;
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));

      if (nextCombo === 3) {
        showToastMsg(ko ? '🔥 FEVER 모드! 정답마다 +5 XP' : '🔥 FEVER Mode! +5 XP bonus');
      } else if (nextCombo === 5) {
        showToastMsg(ko ? '✨ 5연속 정답! 대단해요!' : '✨ 5 in a row! Amazing!');
      } else if (nextCombo === 8) {
        showToastMsg(ko ? '👑 8연속 퍼펙트 흐름!' : '👑 8-streak champion!');
      } else if (idx + 1 === Math.ceil(initialCount / 2) && initialCount >= 6) {
        showToastMsg(ko ? '🌟 벌써 절반 돌파! 파이팅!' : '🌟 Halfway there! Keep going!');
      }
    } else {
      setCombo(0);
      setXpBonusToast(null);
      // Force re-queue at session end with red PREVIOUS MISTAKE badge
      setQueue((prev) => [...prev, { ...current, isPreviousMistake: true }]);
    }

    setResult({ ok, answer: answerText, alternate: matchedAlternate });
  };

  const advance = (onComplete: (summary: QuizSessionSummary) => void) => {
    setResult(null);
    setPicked(null);
    if (idx + 1 < queue.length) {
      setIdx(idx + 1);
      return;
    }
    const durationSec = Math.max(5, Math.round(startedAt.current ? (Date.now() - startedAt.current) / 1000 : 10));
    const acc = initialCount ? Math.round((firstAttemptRight.current / initialCount) * 100) : 100;
    const totalXp = xpEarned.current + (acc === 100 ? 15 : 0);
    onComplete({ xp: totalXp, acc, durationSec, maxCombo });
  };

  return {
    queue,
    idx,
    current,
    picked,
    setPicked,
    result,
    combo,
    maxCombo,
    feverActive,
    xpBonusToast,
    showHint,
    setShowHint,
    handleAnswer,
    advance,
  };
}
