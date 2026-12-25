// Fits the phone layout to the device. Phones: as it is. Tablets: the whole screen, with everything enlarged in proportion.
// PC browsers: inside a phone-sized frame. Screens must take their size from useScreenSize(), not useWindowDimensions().
import React, { createContext, useContext, useMemo } from 'react';
import { Platform, View, useWindowDimensions } from 'react-native';
import { C } from '../theme';

const SizeCtx = createContext<{ width: number; height: number } | null>(null);

/** The size a screen has to lay itself out in. */
export function useScreenSize() {
  const win = useWindowDimensions();
  return useContext(SizeCtx) ?? win;
}

/** The narrower side of a tablet is at least this wide. */
const TABLET = 600;
/** Layout widths on a tablet: a little wider than a phone, so there is more room but text still grows. */
const PORTRAIT_W = 540, LANDSCAPE_W = 620;

/** A touch device rather than a PC. Tablets often ask for the desktop site, so the pointer alone is not enough. */
const isTouch = () => {
  if (Platform.OS !== 'web') return true;
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(pointer: coarse)').matches || (navigator.maxTouchPoints > 1 && /Android|iPad|Macintosh|Linux/.test(navigator.userAgent));
};

export function DeviceFrame({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const mode = width < TABLET ? 'phone' : !isTouch() ? 'pc' : Math.min(width, height) < TABLET ? 'phone' : 'tablet';
  // On its side a tablet shows one centred column, so lines do not become too long.
  const col = Math.min(width, height * 0.95);
  const scale = mode === 'tablet' ? col / (width > height ? LANDSCAPE_W : PORTRAIT_W) : 1;
  const w = mode === 'tablet' ? col / scale : mode === 'pc' ? 370 : width;
  const h = mode === 'tablet' ? height / scale : mode === 'pc' ? Math.min(844, height - 32) - 20 : height;
  const size = useMemo(() => ({ width: w, height: h }), [w, h]);
  // The same three views in every mode: turning the device must not restart the app inside.
  return (
    <SizeCtx.Provider value={size}>
      <View style={[{ flex: 1 }, mode === 'pc' ? { backgroundColor: '#E9E4E2', alignItems: 'center', justifyContent: 'center' } : mode === 'tablet' ? { backgroundColor: C.bg, alignItems: 'center', overflow: 'hidden' } : null]}>
        <View style={mode === 'pc' ? { width: 390, height: h + 20, borderRadius: 40, overflow: 'hidden', borderWidth: 10, borderColor: '#1F1B1A', backgroundColor: C.bg,
          shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 30, shadowOffset: { width: 0, height: 12 } } : mode === 'tablet' ? { width: col, height } : { flex: 1 }}>
          <View style={mode === 'tablet' ? { width: w, height: h, transformOrigin: 'top left', transform: [{ scale }] } : { flex: 1 }}>{children}</View>
        </View>
      </View>
    </SizeCtx.Provider>
  );
}
