import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';
import type { Certificate } from './certificates';
import { NL, TL } from './content';
import type { CourseTrack } from './daily';
import { KanaProgress, emptyKana } from './kana';
import { useAuth } from './lib/auth';
import { supabase } from './lib/supabase';

// Where an unfinished lesson step stopped: the same question order, resumed at question i.
export type Resume = { key: string; step: number; i: number; items: unknown[] };

export type Level = 'A1' | 'A2' | 'B1' | 'C1';
export type State = {
  nl: NL | null;
  name: string;
  tl: TL | null;
  goal: 'speak' | 'exam' | null;
  exam: string | null;
  level: Level | null;
  onboarded: boolean;
  xp: number;
  weekXp: number[]; // Mon..Sun
  streak: number; // consecutive days with a finished daily-course day
  lastStudy: string | null; // local date of the last finished day, "YYYY-MM-DD"
  progress: Record<string, number>; // steps finished (0-6) per lesson key, see useCourse()
  missed: Record<string, number[]>; // word indexes to review (SRS queue) per lesson key
  unit: Record<string, number>; // lesson picked per course ("zh.speak" -> 2)
  unlocked: Record<string, number>; // furthest lesson opened per course by passing a skip test
  sound: boolean; // sound effects on answers and results
  resume: Resume | null; // lesson step left unfinished, see LessonScreen
  drama: string[]; // C-Drama scenes passed
  kana: KanaProgress; // Japanese letters course, see kana.ts
  mockDone: Record<string, number>; // best accuracy % per mock test key ("ja:0:1" -> 90)
  certificates: Certificate[]; // official level completion certificates issued to this learner
  course: Record<string, CourseProgress>; // placement, progress and skip tests per "zh.exam" / "zh.speak"
};

/** Progress of one course (one language and one track). */
export type CourseProgress = {
  placementBand: number | null; // 0 = from scratch … 5
  placementLabel: string | null; // 'HSK 2급', 'JLPT N4' …
  startWeek: number; // week of the 104-week daily course to start at
  calib: number[]; // accuracy of the first 3 daily lessons after placement
  calibAsked: boolean;
  dayDone: string[]; // finished daily-course days ("zh-w1d3")
  skipTo: number; // week opened by a skip test (1 = none)
  wordsMissed: string[]; // daily-course word ids to review
  testsPassed: string[]; // checkpoint tests passed ("mini-3", "band-1"), see checkpoints() in daily.ts
};
export const emptyCourse: CourseProgress = {
  placementBand: null, placementLabel: null, startWeek: 1, calib: [], calibAsked: false, dayDone: [], skipTo: 1, wordsMissed: [], testsPassed: [],
};
export const trackOf = (goal: State['goal']): CourseTrack => (goal === 'exam' ? 'exam' : 'speak');
export const courseKey = (tl: TL, goal: State['goal']) => `${tl}.${trackOf(goal)}`;
/** True when the course of `tl` (default: the current language) and the current goal has a level set. */
export const isPlaced = (s: State, tl: TL | null = s.tl) => s.course[courseKey(tl ?? 'zh', s.goal)]?.placementBand != null;

const initial: State = {
  nl: null, name: '', tl: null, goal: null, exam: null, level: null, onboarded: false,
  xp: 0, weekXp: [0, 0, 0, 0, 0, 0, 0], streak: 0, lastStudy: null, progress: {}, missed: {}, unit: {}, unlocked: {}, sound: true, resume: null,
  drama: [], kana: emptyKana, mockDone: {}, certificates: [], course: {},
};

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** Today's local date, "YYYY-MM-DD". */
export const todayStr = () => ymd(new Date());
/** The streak after finishing something today: same day keeps it, yesterday adds one, otherwise it restarts at 1. */
export function nextStreak(streak: number, last: string | null, today: string): number {
  if (last === today) return Math.max(1, streak);
  const y = new Date(`${today}T00:00:00`);
  y.setDate(y.getDate() - 1);
  return last === ymd(y) ? streak + 1 : 1;
}

/** Saves from before per-course progress kept one set of fields for the language. Move them once. */
function normalize(raw: Record<string, unknown>): State {
  const old = raw as {
    placementBand?: number | null; placementLabel?: string | null; startWeek?: number; calib?: number[]; calibAsked?: boolean;
    dayDone?: Partial<Record<TL, string[]>>; skipTo?: Partial<Record<TL, number>>; wordsMissed?: Partial<Record<TL, string[]>>;
  };
  const state = { ...initial, ...(raw as Partial<State>) } as State & Record<string, unknown>;
  state.course = { ...((raw.course as Record<string, CourseProgress> | undefined) ?? {}) };
  if ('placementBand' in raw || 'dayDone' in raw) {
    const tl = state.tl ?? 'zh';
    const key = courseKey(tl, state.goal);
    if (!state.course[key]) {
      state.course[key] = {
        placementBand: old.placementBand ?? null, placementLabel: old.placementLabel ?? null, startWeek: old.startWeek ?? 1,
        calib: old.calib ?? [], calibAsked: old.calibAsked ?? false,
        dayDone: old.dayDone?.[tl] ?? [], skipTo: old.skipTo?.[tl] ?? 1, wordsMissed: old.wordsMissed?.[tl] ?? [], testsPassed: [],
      };
    }
    for (const k of ['placementBand', 'placementLabel', 'startWeek', 'calib', 'calibAsked', 'dayDone', 'skipTo', 'wordsMissed']) delete state[k];
  }
  return state;
}

type Ctx = { s: State; set: (p: Partial<State>) => void; reset: () => void; ready: boolean };
const StoreCtx = createContext<Ctx>({ s: initial, set: () => {}, reset: () => {}, ready: false });
const KEY = 'momoring.v2';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<State>(initial);
  const [ready, setReady] = useState(false);

  const userId = useRef<string | null>(null);
  const local = useRef<State | null>(null);
  const { session } = useAuth();
  const uid = session?.user.id ?? null;

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => { if (raw) { local.current = normalize(JSON.parse(raw)); setS(local.current!); } })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  // Cloud sync with the jalakorea Supabase project for the signed-in user. The cloud copy wins when it exists.
  useEffect(() => {
    if (!ready) return;
    if (!uid) {
      if (userId.current) { userId.current = null; setS(initial); } // signed out: clear this device
      return;
    }
    if (!supabase || userId.current === uid) return;
    const sb = supabase;
    (async () => {
      try {
        const { data, error } = await sb.from('momoring_progress').select('state').eq('user_id', uid).maybeSingle();
        if (error) throw error;
        if (data?.state && Object.keys(data.state).length) setS(normalize(data.state as Record<string, unknown>));
        else await sb.from('momoring_progress').upsert({ user_id: uid, state: local.current ?? initial });
        userId.current = uid;
      } catch (e) {
        console.warn('[supabase] sync failed:', (e as Error).message);
      }
    })();
  }, [uid, ready]);

  // Progress waiting to be saved to the cloud. It is flushed right away when the app leaves the screen,
  // so the last answer is not lost if the app is closed within the 1-second save delay.
  const pending = useRef<{ id: string; state: State } | null>(null);
  const flush = () => {
    const p = pending.current;
    const sb = supabase;
    if (!p || !sb) return;
    pending.current = null;
    sb.from('momoring_progress')
      .upsert({ user_id: p.id, state: p.state, updated_at: new Date().toISOString() })
      .then(({ error }) => { if (error) console.warn('[supabase] save failed:', error.message); });
  };

  useEffect(() => {
    if (!ready) return;
    local.current = s;
    AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {});
    const id = userId.current;
    if (!supabase || !id) return;
    pending.current = { id, state: s };
    const t = setTimeout(flush, 1000);
    return () => clearTimeout(t);
  }, [s, ready]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => { if (st !== 'active') flush(); });
    const onHide = () => flush();
    if (Platform.OS === 'web' && typeof window !== 'undefined') window.addEventListener('pagehide', onHide);
    return () => {
      sub.remove();
      if (Platform.OS === 'web' && typeof window !== 'undefined') window.removeEventListener('pagehide', onHide);
    };
  }, []);

  const set = (p: Partial<State>) => setS((prev) => ({ ...prev, ...p }));
  const reset = () => setS(initial);
  return <StoreCtx.Provider value={{ s, set, reset, ready }}>{children}</StoreCtx.Provider>;
}

export const useStore = () => useContext(StoreCtx);

/**
 * The learner's name: the one they typed, else the name on the signed-in account (Google / Apple), else the start of
 * their email. Saves made before this held the placeholder "Kris", which counts as no name.
 */
export function useDisplayName() {
  const { s } = useStore();
  const user = useAuth().session?.user;
  const meta = user?.user_metadata as { full_name?: string; name?: string } | undefined;
  const typed = s.name === 'Kris' ? '' : s.name.trim();
  return typed || meta?.full_name || meta?.name || user?.email?.split('@')[0] || (s.nl === 'ko' ? '친구' : 'friend');
}

/** Progress of the course the learner is in now (language + goal). `setCp` saves a change to it. */
export function useCourseProgress() {
  const { s, set } = useStore();
  const tl: TL = s.tl ?? 'zh';
  const key = courseKey(tl, s.goal);
  const cp: CourseProgress = { ...emptyCourse, ...(s.course[key] ?? {}) };
  const setCp = (p: Partial<CourseProgress>) => set({ course: { ...s.course, [key]: { ...cp, ...p } } });
  return { tl, track: trackOf(s.goal), cp, setCp };
}

/** Mon=0 … Sun=6 */
export const todayIdx = () => (new Date().getDay() + 6) % 7;
