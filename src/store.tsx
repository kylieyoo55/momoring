import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { NL, TL } from './content';
import { ensureUser, supabase } from './lib/supabase';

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
};

const initial: State = {
  nl: null, name: '', tl: null, goal: null, exam: null, level: null, onboarded: false,
  xp: 0, weekXp: [60, 90, 40, 120, 160, 70, 0], streak: 3, progress: {}, missed: {}, unit: {},
};

type Ctx = { s: State; set: (p: Partial<State>) => void; reset: () => void; ready: boolean };
const StoreCtx = createContext<Ctx>({ s: initial, set: () => {}, reset: () => {}, ready: false });
const KEY = 'momoring.v2';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<State>(initial);
  const [ready, setReady] = useState(false);

  const userId = useRef<string | null>(null);

  useEffect(() => {
    (async () => {
      let local: State | null = null;
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) local = { ...initial, ...JSON.parse(raw) };
      } catch {}
      if (local) setS(local);
      setReady(true);

      // Cloud sync with the jalakorea Supabase project. The cloud copy wins when it exists.
      try {
        const uid = await ensureUser();
        if (!supabase || !uid) return;
        const { data, error } = await supabase
          .from('momoring_progress').select('state').eq('user_id', uid).maybeSingle();
        if (error) throw error;
        if (data?.state && Object.keys(data.state).length) setS({ ...initial, ...(data.state as Partial<State>) });
        else await supabase.from('momoring_progress').upsert({ user_id: uid, state: local ?? initial });
        userId.current = uid;
      } catch (e) {
        console.warn('[supabase] sync failed:', (e as Error).message);
      }
    })();
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {});
    const uid = userId.current;
    const sb = supabase;
    if (!sb || !uid) return;
    const t = setTimeout(() => {
      sb.from('momoring_progress')
        .upsert({ user_id: uid, state: s, updated_at: new Date().toISOString() })
        .then(({ error }) => { if (error) console.warn('[supabase] save failed:', error.message); });
    }, 1000);
    return () => clearTimeout(t);
  }, [s, ready]);

  const set = (p: Partial<State>) => setS((prev) => ({ ...prev, ...p }));
  const reset = () => setS(initial);
  return <StoreCtx.Provider value={{ s, set, reset, ready }}>{children}</StoreCtx.Provider>;
}

export const useStore = () => useContext(StoreCtx);

/** Mon=0 … Sun=6 */
export const todayIdx = () => (new Date().getDay() + 6) % 7;
