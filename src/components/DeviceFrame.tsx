// Responsive viewport container.
// Phones (< 600px): full-bleed as is.
// Tablets & wider screens (>= 600px): full-height, sharp native-scale layout (no phone bezel, no transform scale zoom)
// centered in a comfortable reading column so iPad, Android tablets, and desktop web all look crisp and balanced.
import React, { createContext, useContext, useMemo } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { C } from '../theme';

export type LayoutMode = {
  width: number;
  height: number;
  isTablet: boolean;
  isLandscape: boolean;
};

const LayoutCtx = createContext<LayoutMode | null>(null);

/** Breakpoint where tablet / wide layout activates. */
const TABLET = 600;
const MAX_PORTRAIT_W = 760;
const MAX_LANDSCAPE_W = 860;

/** The size a screen has to lay itself out in. */
export function useScreenSize() {
  const win = useWindowDimensions();
  const ctx = useContext(LayoutCtx);
  return ctx ? { width: ctx.width, height: ctx.height } : win;
}

/** Layout info including tablet and orientation flags. */
export function useLayoutMode(): LayoutMode {
  const win = useWindowDimensions();
  const ctx = useContext(LayoutCtx);
  if (ctx) return ctx;
  return { width: win.width, height: win.height, isTablet: win.width >= TABLET, isLandscape: win.width > win.height };
}

export function DeviceFrame({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= TABLET;
  const isLandscape = width > height;
  const maxCol = isLandscape ? MAX_LANDSCAPE_W : MAX_PORTRAIT_W;
  const colW = isTablet ? Math.min(width, maxCol) : width;
  const hasGutters = isTablet && width > colW;
  const layout = useMemo<LayoutMode>(
    () => ({ width: colW, height, isTablet, isLandscape }),
    [colW, height, isTablet, isLandscape],
  );
  // Keep the same view hierarchy in every mode so rotating a tablet does not remount the app.
  return (
    <LayoutCtx.Provider value={layout}>
      <View style={{ flex: 1, backgroundColor: hasGutters ? '#F7EDE8' : C.bg, alignItems: 'center' }}>
        <View style={{
          flex: 1,
          width: colW,
          backgroundColor: C.bg,
          borderLeftWidth: hasGutters ? 1 : 0,
          borderRightWidth: hasGutters ? 1 : 0,
          borderColor: '#F0DFD8',
        }}>
          {children}
        </View>
      </View>
    </LayoutCtx.Provider>
  );
}
