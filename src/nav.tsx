import React, { createContext, useContext } from 'react';

export type Route =
  | { name: 'native' } | { name: 'language' } | { name: 'goal' } | { name: 'level' } | { name: 'levelTest' }
  | { name: 'tabs'; tab?: Tab } | { name: 'path' } | { name: 'lesson'; step: number; mode?: 'lesson' | 'review' | 'mock' }
  | { name: 'complete'; xp: number; acc: number; step: number; mode: 'lesson' | 'review' | 'mock' };
export type Tab = 'learn' | 'review' | 'tryout' | 'profile';

export type Nav = { route: Route; push: (r: Route) => void; back: () => void; reset: (r: Route) => void };
export const NavCtx = createContext<Nav>(null as unknown as Nav);
export const useNav = () => useContext(NavCtx);
