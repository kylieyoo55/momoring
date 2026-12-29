// Shared bidirectional matching-pairs state hook with horizontal shake animation on wrong pair.
// Rules:
// 1. Bidirectional: Left -> Right OR Right -> Left both work seamlessly.
// 2. Same-column re-select: tapping another card in the same column simply switches selection (never penalized).
// 3. Deselect: tapping the already-selected card clears its selection.
// 4. Instant evaluation when 1 left + 1 right are selected:
//    - Correct: add to `matched`, clear both selections, call `onCorrect` / `onAllMatched`.
//    - Wrong: red shake animation (450ms), call `onWrong`, then clear both selections.
import { useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';

export interface UseMatchPairsOptions {
  total: number;
  locked?: boolean;
  resetKey?: string | number;
  onCorrect?: (id: number) => void;
  onWrong?: (leftId: number, rightId: number, mistakes: number) => void;
  onAllMatched?: (mistakes: number) => void;
}

export function useMatchPairs({
  total,
  locked = false,
  resetKey,
  onCorrect,
  onWrong,
  onAllMatched,
}: UseMatchPairsOptions) {
  const [leftSel, setLeftSel] = useState<number | null>(null);
  const [rightSel, setRightSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [badPair, setBadPair] = useState<{ left: number; right: number } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [shakeX] = useState(() => new Animated.Value(0));
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [prevResetKey, setPrevResetKey] = useState(resetKey);
  if (prevResetKey !== resetKey) {
    setPrevResetKey(resetKey);
    setLeftSel(null);
    setRightSel(null);
    setMatched([]);
    setBadPair(null);
    setMistakes(0);
  }

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, [resetKey]);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const triggerShake = () => {
    shakeX.setValue(0);
    Animated.sequence([
      Animated.timing(shakeX, { toValue: -7, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 7, duration: 70, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: -5, duration: 70, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 5, duration: 70, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const evaluatePair = (l: number, r: number) => {
    if (l === r) {
      const next = [...matched, l];
      setMatched(next);
      setLeftSel(null);
      setRightSel(null);
      setBadPair(null);
      onCorrect?.(l);
      if (next.length === total) {
        onAllMatched?.(mistakes);
      }
      return;
    }
    const nextMistakes = mistakes + 1;
    setMistakes(nextMistakes);
    setLeftSel(l);
    setRightSel(r);
    setBadPair({ left: l, right: r });
    triggerShake();
    onWrong?.(l, r, nextMistakes);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setBadPair(null);
      setLeftSel(null);
      setRightSel(null);
      timerRef.current = null;
    }, 450);
  };

  const pickLeft = (id: number) => {
    if (locked || badPair !== null || matched.includes(id)) return;
    if (leftSel === id) {
      setLeftSel(null);
      return;
    }
    if (rightSel !== null) {
      evaluatePair(id, rightSel);
      return;
    }
    setLeftSel(id);
  };

  const pickRight = (id: number) => {
    if (locked || badPair !== null || matched.includes(id)) return;
    if (rightSel === id) {
      setRightSel(null);
      return;
    }
    if (leftSel !== null) {
      evaluatePair(leftSel, id);
      return;
    }
    setRightSel(id);
  };

  return {
    leftSel,
    rightSel,
    matched,
    badPair,
    mistakes,
    shakeX,
    pickLeft,
    pickRight,
    isLeftBad: (id: number) => badPair?.left === id,
    isRightBad: (id: number) => badPair?.right === id,
  };
}
