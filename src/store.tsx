import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';
import type { Certificate } from './certificates';
import { NL, TL } from './content';
import type { CourseTrack } from './daily';
import { emptyEnAlpha } from './enAlpha';
import { AlphaProgress, emptyIdAlpha } from './idAlpha';
import { emptyTrAlpha } from './trAlpha';
import { KanaProgress, emptyKana } from './kana';
import { TRIAL_DAYS, canUsePaidAudioApi, defaultSubscription, detectPricingTier, effectivePlan, isTrialActive, isUnrestrictedAdmin, trialDaysLeft, type BillingCycle, type CurriculumTrack, type PlanType, type PricingTier, type SubscriptionState } from './lib/accessControl';
import { setAllowPaidTtsApi } from './googleTts';
import type { NodeSessionProgress } from './lib/upgradeTypes';
import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { useAuth } from './lib/auth';
import { firestoreDb } from './lib/firebase';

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
  drama: string[]; // C-Drama / J-Drama / I-Drama / T-Drama scenes passed
  kana: KanaProgress; // Japanese letters course, see kana.ts
  idAlpha: AlphaProgress; // Indonesian alphabet & pronunciation course, see idAlpha.ts
  trAlpha: AlphaProgress; // Turkish alphabet & vowel harmony course, see trAlpha.ts
  enAlpha: AlphaProgress; // English phonics & pronunciation course, see enAlpha.ts
  mockDone: Record<string, number>; // best accuracy % per mock test key ("ja:0:1" -> 90)
  certificates: Certificate[]; // official level completion certificates issued to this learner
  sub: SubscriptionState; // subscription tier, PPP pricing region, track lock & admin preview state
  course: Record<string, CourseProgress>; // placement, progress and skip tests per "zh.exam" / "zh.speak"
  dailyMinutes?: 5 | 10 | 15 | 20; // onboarding daily goal preference
  showHintsDefault?: boolean; // pronunciation hint toggle default (pinyin/furigana/affixes)
  signupPromptSeen?: boolean; // soft post-lesson Firebase signup prompt state
  nodeSessions?: Record<string, NodeSessionProgress>; // 6-node multi-session progress + usedInNode signatures
  usedMemeSignatures?: string[]; // global `${memeItemId}::${memeFormat}` signatures across all chapters/nodes
  chestsClaimed?: Record<string, boolean>; // chapter reward chests claimed
  mockInProgress?: {
    storageKey: string;
    sectionIdx: number;
    qIdx: number;
    answers: Record<string, number>;
    flagged: string[];
    playCounts: Record<string, number>;
    secondsLeft: number;
    updatedAt: string;
  } | null;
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
export const courseKey = (tl: TL, goal: State['goal'], exam?: string | null) => {
  if (tl === 'id' && goal === 'exam') return exam === 'OPI' ? 'id.opi' : 'id.ukbi';
  if (tl === 'tr' && goal === 'exam') return exam === 'TYS' ? 'tr.tys' : 'tr.flex';
  if (tl === 'en' && goal === 'exam') return exam === 'TOEIC S&W' ? 'en.toeic_sw' : 'en.toeic_lr';
  return `${tl}.${trackOf(goal)}`;
};
/** True when the course of `tl` (default: the current language) and the current goal has a level set. */
export const isPlaced = (s: State, tl: TL | null = s.tl) => s.course[courseKey(tl ?? 'zh', s.goal, s.exam)]?.placementBand != null;

const initial: State = {
  nl: null, name: '', tl: null, goal: null, exam: null, level: null, onboarded: false,
  xp: 0, weekXp: [0, 0, 0, 0, 0, 0, 0], streak: 0, lastStudy: null, progress: {}, missed: {}, unit: {}, unlocked: {}, sound: true, resume: null,
  drama: [], kana: emptyKana, idAlpha: emptyIdAlpha, trAlpha: emptyTrAlpha, enAlpha: emptyEnAlpha, mockDone: {}, certificates: [], sub: defaultSubscription(), course: {},
  dailyMinutes: 10, showHintsDefault: true, signupPromptSeen: false, nodeSessions: {}, usedMemeSignatures: [], chestsClaimed: {}, mockInProgress: null,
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
  const rawSub = (raw.sub as Partial<SubscriptionState> | undefined) ?? {};
  const mergedSub: SubscriptionState = { ...defaultSubscription(), ...rawSub };
  mergedSub.simPlan = null;
  if (rawSub.trialStartedAt === undefined && rawSub.trialEndsAt === undefined && mergedSub.planType === 'free') {
    const now = Date.now();
    mergedSub.trialStartedAt = new Date(now).toISOString();
    mergedSub.trialEndsAt = new Date(now + TRIAL_DAYS * 24 * 60 * 60 * 1000).toISOString();
  }
  if (!mergedSub.pricingTierManual) mergedSub.pricingTier = detectPricingTier();
  if (state.tl && !mergedSub.activeLanguage) mergedSub.activeLanguage = state.tl;
  if (state.goal && !mergedSub.activeTrack) mergedSub.activeTrack = state.goal === 'exam' ? 'exam' : 'general';
  state.sub = mergedSub;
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
  const { session, isAdmin } = useAuth();
  const uid = session?.user.id ?? null;

  // Enforce Free-tier paid TTS API guardrail (Free plays cached MP3s only)
  useEffect(() => {
    setAllowPaidTtsApi(canUsePaidAudioApi(s.sub, isAdmin));
  }, [s.sub, isAdmin]);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => { if (raw) { local.current = normalize(JSON.parse(raw)); setS(local.current!); } })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  // Cloud sync with Cloud Firestore for the signed-in user. The cloud copy wins when it exists.
  useEffect(() => {
    if (!ready) return;
    if (!uid) {
      if (userId.current) { userId.current = null; setS(initial); } // signed out: clear this device
      return;
    }
    if (!firestoreDb || userId.current === uid) return;
    const db = firestoreDb;
    (async () => {
      try {
        const progRef = doc(db, 'momoring_progress', uid);
        const snap = await getDoc(progRef);
        const rawState = snap.exists() ? (snap.data().state as Record<string, unknown> | undefined) : undefined;
        let nextState = rawState && Object.keys(rawState).length ? normalize(rawState) : null;
        if (!nextState) {
          const clean = JSON.parse(JSON.stringify(local.current ?? initial));
          await setDoc(progRef, { state: clean, updatedAt: new Date().toISOString() });
          nextState = local.current ? normalize(local.current as unknown as Record<string, unknown>) : null;
        }
        // Sync subscription profile from Firestore `momoring_profiles/{uid}`
        try {
          const profSnap = await getDoc(doc(db, 'momoring_profiles', uid));
          if (profSnap.exists()) {
            const p = profSnap.data() as {
              planType?: PlanType;
              pricingTier?: PricingTier;
              activeLanguage?: TL | null;
              activeTrack?: CurriculumTrack | null;
              lastLanguageChangedAt?: string | null;
              trialStartedAt?: string | null;
              trialEndsAt?: string | null;
              stripeCustomerId?: string | null;
              subscriptionStatus?: string;
            };
            const base = nextState ?? initial;
            nextState = {
              ...base,
              sub: {
                ...base.sub,
                planType: p.planType ?? base.sub.planType,
                pricingTier: p.pricingTier ?? base.sub.pricingTier,
                activeLanguage: p.activeLanguage ?? base.sub.activeLanguage,
                activeTrack: p.activeTrack ?? base.sub.activeTrack,
                lastLanguageChangedAt: p.lastLanguageChangedAt ?? base.sub.lastLanguageChangedAt,
                trialStartedAt: p.trialStartedAt ?? base.sub.trialStartedAt,
                trialEndsAt: p.trialEndsAt ?? base.sub.trialEndsAt,
                stripeCustomerId: p.stripeCustomerId ?? base.sub.stripeCustomerId,
                subscriptionStatus: p.subscriptionStatus ?? base.sub.subscriptionStatus,
              },
            };
          }
        } catch { /* ignore if profile doc does not exist or rules restrict read */ }
        if (nextState) setS(nextState);
        userId.current = uid;
      } catch (e) {
        console.warn('[firestore] sync failed:', (e as Error).message);
      }
    })();
  }, [uid, ready]);

  // Live-sync billing status from Firestore `momoring_profiles/{uid}` so Stripe webhook updates reflect immediately.
  useEffect(() => {
    if (!ready || !uid || !firestoreDb) return;
    const unsub = onSnapshot(
      doc(firestoreDb, 'momoring_profiles', uid),
      (profSnap) => {
        if (!profSnap.exists()) return;
        const p = profSnap.data() as {
          planType?: PlanType;
          pricingTier?: PricingTier;
          billingCycle?: BillingCycle;
          stripeCustomerId?: string | null;
          subscriptionStatus?: string;
        };
        setS((prev) => {
          const cur = prev.sub;
          const nextPlan = p.planType ?? cur.planType;
          const nextTier = p.pricingTier ?? cur.pricingTier;
          const nextCycle = p.billingCycle ?? cur.billingCycle;
          const nextCustomer = p.stripeCustomerId ?? cur.stripeCustomerId;
          const nextStatus = p.subscriptionStatus ?? cur.subscriptionStatus;
          if (
            nextPlan === cur.planType &&
            nextTier === cur.pricingTier &&
            nextCycle === cur.billingCycle &&
            nextCustomer === cur.stripeCustomerId &&
            nextStatus === cur.subscriptionStatus
          ) {
            return prev;
          }
          return {
            ...prev,
            sub: {
              ...cur,
              planType: nextPlan,
              pricingTier: nextTier,
              billingCycle: nextCycle,
              stripeCustomerId: nextCustomer,
              subscriptionStatus: nextStatus,
            },
          };
        });
      },
      () => { /* ignore if rules restrict read */ },
    );
    return unsub;
  }, [uid, ready]);

  // Clean Stripe return query params (?checkout=success / ?portal=done) on web so refreshes do not replay them.
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.has('checkout') || params.has('portal')) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  // Progress waiting to be saved to Firestore. Flushed right away when the app leaves the screen,
  // so the last answer is not lost if the app is closed within the 1-second save delay.
  const pending = useRef<{ id: string; state: State } | null>(null);
  const flush = () => {
    const p = pending.current;
    const db = firestoreDb;
    if (!p || !db) return;
    pending.current = null;
    const clean = JSON.parse(JSON.stringify(p.state));
    setDoc(doc(db, 'momoring_progress', p.id), { state: clean, updatedAt: new Date().toISOString() })
      .catch((e) => console.warn('[firestore] save failed:', (e as Error).message));
  };

  useEffect(() => {
    if (!ready) return;
    local.current = s;
    AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {});
    const id = userId.current;
    if (!firestoreDb || !id) return;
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
  const key = courseKey(tl, s.goal, s.exam);
  const cp: CourseProgress = { ...emptyCourse, ...(s.course[key] ?? {}) };
  const setCp = (p: Partial<CourseProgress>) => set({ course: { ...s.course, [key]: { ...cp, ...p } } });
  return { tl, track: trackOf(s.goal), cp, setCp };
}

/** Subscription state & helpers for gating nodes, tracks, drama, parent report, and language changes. */
export function useSubscription() {
  const { s, set } = useStore();
  const { isAdmin } = useAuth();
  const sub: SubscriptionState = { ...defaultSubscription(), ...(s.sub ?? {}) };
  if (!sub.pricingTierManual) sub.pricingTier = detectPricingTier();
  const setSub = (p: Partial<SubscriptionState>) => set({ sub: { ...sub, ...p } });
  return {
    sub,
    setSub,
    isAdmin,
    bypassAdmin: isUnrestrictedAdmin(sub, isAdmin),
    plan: effectivePlan(sub, isAdmin),
    trialActive: isTrialActive(sub, isAdmin),
    trialDaysLeft: trialDaysLeft(sub, isAdmin),
    pricingTier: sub.pricingTier as PricingTier,
    billingCycle: sub.billingCycle as BillingCycle,
  };
}

/** Mon=0 … Sun=6 */
export const todayIdx = () => (new Date().getDay() + 6) % 7;
