// Big, bouncy waving panda for the login hero: pops in, hops with a little squash and stretch,
// sways side to side, and lets hearts and sparkles float up around it.
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { IMG, ImgKey } from '../images';

const ND = Platform.OS !== 'web'; // the native driver isn't available on web

export type Bit = { icon: keyof typeof Ionicons.glyphMap; color: string; x: number; size: number; delay: number; dur: number };
const BITS: Bit[] = [
  { icon: 'heart', color: '#F6A5A0', x: 0.08, size: 26, delay: 0, dur: 2800 },
  { icon: 'sparkles', color: '#FFD08A', x: 0.86, size: 24, delay: 500, dur: 2600 },
  { icon: 'heart', color: '#F9B8C4', x: 0.78, size: 20, delay: 1300, dur: 3000 },
  { icon: 'star', color: '#FFDC9A', x: 0.16, size: 18, delay: 1800, dur: 2700 },
  { icon: 'heart', color: '#F2909A', x: 0.92, size: 16, delay: 2400, dur: 2900 },
  { icon: 'sparkles', color: '#FFC9A3', x: 0.04, size: 20, delay: 3000, dur: 2600 },
];

export function Floaty({ bit, w, h }: { bit: Bit; w: number; h: number }) {
  const [t] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.delay(bit.delay),
      Animated.timing(t, { toValue: 1, duration: bit.dur, easing: Easing.out(Easing.quad), useNativeDriver: ND }),
      Animated.timing(t, { toValue: 0, duration: 0, useNativeDriver: ND }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [bit, t]);
  const translateY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -h * 0.55] });
  const translateX = t.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, 8, 0, -8, 0] });
  const opacity = t.interpolate({ inputRange: [0, 0.15, 0.7, 1], outputRange: [0, 1, 1, 0] });
  const scale = t.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0.4, 1.1, 0.8] });
  return (
    <Animated.View style={{ position: 'absolute', left: bit.x * w - bit.size / 2, top: h * 0.62, opacity, transform: [{ translateY }, { translateX }, { scale }] }}>
      <Ionicons name={bit.icon} size={bit.size} color={bit.color} />
    </Animated.View>
  );
}

/** Fills a box of width w and height h; the panda sits on the bottom edge, as big as the box allows. */
export function CutePanda({ k, w, h }: { k: ImgKey; w: number; h: number }) {
  const [enter] = useState(() => new Animated.Value(0));
  const [hop] = useState(() => new Animated.Value(0));
  const [sway] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.spring(enter, { toValue: 1, friction: 4, tension: 60, useNativeDriver: ND }).start();
    const hopLoop = Animated.loop(Animated.sequence([
      Animated.timing(hop, { toValue: 1, duration: 380, easing: Easing.out(Easing.quad), useNativeDriver: ND }),
      Animated.timing(hop, { toValue: 0, duration: 380, easing: Easing.in(Easing.quad), useNativeDriver: ND }),
      Animated.timing(hop, { toValue: -1, duration: 140, easing: Easing.out(Easing.quad), useNativeDriver: ND }), // squash on landing
      Animated.timing(hop, { toValue: 0, duration: 160, easing: Easing.out(Easing.back(3)), useNativeDriver: ND }),
      Animated.delay(700),
    ]));
    const swayLoop = Animated.loop(Animated.sequence([
      Animated.timing(sway, { toValue: 1, duration: 1300, easing: Easing.inOut(Easing.sin), useNativeDriver: ND }),
      Animated.timing(sway, { toValue: -1, duration: 1300, easing: Easing.inOut(Easing.sin), useNativeDriver: ND }),
    ]));
    hopLoop.start();
    swayLoop.start();
    return () => { hopLoop.stop(); swayLoop.stop(); };
  }, [enter, hop, sway]);

  const size = Math.min(w * 0.96, h * 1.02 * IMG[k].ar);
  const enterY = enter.interpolate({ inputRange: [0, 1], outputRange: [h * 0.5, 0] });
  const enterS = enter.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] });
  const hopY = hop.interpolate({ inputRange: [-1, 0, 1], outputRange: [0, 0, -h * 0.06] });
  const scaleX = hop.interpolate({ inputRange: [-1, 0, 1], outputRange: [1.07, 1, 0.97] });
  const scaleY = hop.interpolate({ inputRange: [-1, 0, 1], outputRange: [0.92, 1, 1.04] });
  const rotate = sway.interpolate({ inputRange: [-1, 1], outputRange: ['-4deg', '4deg'] });

  return (
    <>
      {w > 0 ? BITS.map((b, i) => <Floaty key={i} bit={b} w={w} h={h} />) : null}
      <Animated.View style={{
        position: 'absolute', bottom: -size * 0.04, left: (w - size) / 2, width: size, height: size / IMG[k].ar,
        transform: [{ translateY: enterY }, { scale: enterS }, { translateY: hopY }, { rotate }, { scaleX }, { scaleY }],
        transformOrigin: 'bottom',
      }}>
        <Animated.Image source={IMG[k].src} resizeMode="contain" style={{ width: '100%', height: '100%' }} />
      </Animated.View>
    </>
  );
}
