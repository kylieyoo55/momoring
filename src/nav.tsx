import React, { createContext, useContext } from 'react';

export type Route =
  | { name: 'native' } | { name: 'language' } | { name: 'goal' } | { name: 'exam' } | { name: 'level' } | { name: 'levelTest' }
  | { name: 'tabs'; tab?: Tab } | { name: 'daily' } | { name: 'day'; id: string } | { name: 'dailySkip'; week: number } | { name: 'dailyTest'; id: string } | { name: 'dailyReview' } | { name: 'path' } | { name: 'lesson'; step: number; mode?: Mode; target?: number }
  | { name: 'complete'; xp: number; acc: number; step: number; mode: Mode };
export type Mode = 'lesson' | 'review' | 'mock' | 'skip'; // skip: test on all earlier lessons to open lesson `target`
export type Tab = 'learn' | 'review' | 'tryout' | 'profile';

export type Nav = { route: Route; push: (r: Route) => void; back: () => void; reset: (r: Route) => void };
export const NavCtx = createContext<Nav>(null as unknown as Nav);
export const useNav = () => useContext(NavCtx);
