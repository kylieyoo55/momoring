import { createContext, useContext } from 'react';
import type { ClaimSpec } from './certificates';
import type { PaywallReason } from './lib/accessControl';

export type Route =
  | { name: 'native' } | { name: 'language' } | { name: 'goal' } | { name: 'exam' } | { name: 'level' } | { name: 'levelTest' }
  | { name: 'tabs'; tab?: Tab } | { name: 'daily' } | { name: 'day'; id: string } | { name: 'dailySkip'; week: number } | { name: 'dailyTest'; id: string } | { name: 'dailyReview' } | { name: 'drama'; id: string } | { name: 'dramaGroup'; group: number } | { name: 'path' } | { name: 'kana' } | { name: 'kanaLesson'; id: string } | { name: 'kanaReview' } | { name: 'idAlphaLesson'; id: string } | { name: 'trAlphaLesson'; id: string } | { name: 'enAlpha'; id: string } | { name: 'certificates'; admin?: boolean; claim?: ClaimSpec } | { name: 'pricing'; reason?: PaywallReason; recommended?: 'pro' | 'plus' } | { name: 'parentReport' } | { name: 'lesson'; step: number; mode?: Mode; target?: number; mockLevel?: number; mockSet?: number }
  | { name: 'complete'; xp: number; acc: number; step: number; mode: Mode };
export type Mode = 'lesson' | 'review' | 'mock' | 'skip'; // skip: test on all earlier lessons to open lesson `target`
export type Tab = 'learn' | 'review' | 'drama' | 'tryout' | 'profile';

export type Nav = { route: Route; push: (r: Route) => void; back: () => void; reset: (r: Route) => void };
export const NavCtx = createContext<Nav>(null as unknown as Nav);
export const useNav = () => useContext(NavCtx);
