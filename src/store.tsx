import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';
import { NL, TL } from './content';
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
  streak: number;
  progress: Record<string, number>; // steps finished (0-6) per lesson key, see useCourse()
  missed: Record<string, number[]>; // word indexes to review (SRS queue) per lesson key
  unit: Record<string, number>; // lesson picked per course ("zh.speak" -> 2)
  unlocked: Record<string, number>; // furthest lesson opened per course by passing a skip test
  sound: boolean; // sound effects on answers and results
  resume: Resume | null; // lesson step left unfinished, see LessonScreen
  /* placement test + daily course (src/placement.ts, src/daily.ts) */
  placementBand: number | null; // 0 = from scratch … 5
  placementLabel: string | null; // 'HSK 2급', 'JLPT N4' …
  startWeek: number; // week of the 104-week daily course to start at
  calib: number[]; // accuracy of the first 3 daily lessons after placement
  calibAsked: boolean;
  dayDone: Partial<Record<TL, string[]>>; // finished daily-course days ("zh-w1d3")
  skipTo: Partial<Record<TL, number>>; // weeks opened by a daily-course skip test
  wordsMissed: Partial<Record<TL, string[]>>; // daily-course word ids to review
};

const initial: State = {
  nl: null, name: '', tl: null, goal: null, exam: null, level: null, onboarded: false,
  xp: 0, weekXp: [60, 90, 40, 120, 160, 70, 0], streak: 3, progress: {}, missed: {}, unit: {}, unlocked: {}, sound: true, resume: null,
  placementBand: null, placementLabel: null, startWeek: 1, calib: [], calibAsked: false, dayDone: {}, skipTo: {}, wordsMissed: {},
};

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
      .then((raw) => { if (raw) { local.current = { ...initial, ...JSON.parse(raw) }; setS(local.current!); } })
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
        if (data?.state && Object.keys(data.state).length) setS({ ...initial, ...(data.state as Partial<State>) });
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

/** Mon=0 … Sun=6 */
export const todayIdx = () => (new Date().getDay() + 6) % 7;
