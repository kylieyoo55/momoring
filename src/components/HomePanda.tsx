// The home header's mascot (panda for Chinese, Shiba for Japanese): waves its arm, blinks, breathes, and lets hearts float up. A tap makes it jump and wave again.
// Three layers of one picture (arm behind, body, closed eyes on top), all the same size, so they line up by themselves.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Platform, Pressable, StyleSheet } from 'react-native';
import { Bit, Floaty } from './CutePanda';

const ND = Platform.OS !== 'web'; // the native driver isn't available on web
/** Layers, their proportions, the shoulder the arm turns around, how far it swings, and how wide the mascot may get. */
const MASCOTS = {
  zh: { arm: require('../../assets/img/panda_hi_arm.webp'), body: require('../../assets/img/panda_hi_body.webp'), eyes: require('../../assets/img/panda_hi_eyes.webp'), ar: 740 / 655, pivot: '69% 75%', swing: ['-14deg', '13deg'], label: 'Panda', share: 0.56, max: 212, maxTablet: 248 },
  ja: { arm: require('../../assets/img/shiba_hi_arm.webp'), body: require('../../assets/img/shiba_hi_body.webp'), eyes: require('../../assets/img/shiba_hi_eyes.webp'), ar: 824 / 844, pivot: '74% 78.4%', swing: ['-8deg', '8deg'], label: 'Shiba', share: 0.5, max: 186, maxTablet: 218 },
  id: { arm: null, body: require('../../assets/img/wave_id.png'), eyes: null, ar: 401 / 282, pivot: '50% 80%', swing: ['-3deg', '3deg'], label: 'Komodo Dragon', share: 0.62, max: 242, maxTablet: 280 },
  tr: { arm: null, body: require('../../assets/img/wave_tr.png'), eyes: null, ar: 0.9733, pivot: '50% 80%', swing: ['-3deg', '3deg'], label: 'Flamingo', share: 0.52, max: 196, maxTablet: 230 },
  en: { arm: null, body: require('../../assets/img/wave_en.png'), eyes: null, ar: 1.3396, pivot: '50% 80%', swing: ['-3deg', '3deg'], label: 'Wombat', share: 0.58, max: 228, maxTablet: 266 },
};
export type WavingTL = keyof typeof MASCOTS;
export const hasWaving = (tl: string): tl is WavingTL => tl in MASCOTS;

const BITS: Bit[] = [
  { icon: 'heart', color: '#FFE1E1', x: 0.02, size: 18, delay: 400, dur: 3000 },
  { icon: 'sparkles', color: '#FFF1C9', x: 0.98, size: 18, delay: 1500, dur: 2800 },
  { icon: 'heart', color: '#FFD0D6', x: 0.9, size: 14, delay: 2700, dur: 3100 },
];

const to = (v: Animated.Value, toValue: number, duration: number, easing = Easing.inOut(Easing.sin)) => Animated.timing(v, { toValue, duration, easing, useNativeDriver: ND });
/** Three friendly waves, then back to rest. */
const waves = (v: Animated.Value) => Animated.sequence([to(v, 1, 220), to(v, -1, 260), to(v, 1, 260), to(v, -1, 260), to(v, 1, 260), to(v, 0, 240)]);

/** `space` is the width of the header it stands in. */
export function HomePanda({ tl, space }: { tl: WavingTL; space: number }) {
  const M = MASCOTS[tl], cap = space >= 560 ? M.maxTablet : M.max, width = Math.min(space * M.share, cap), h = width / M.ar;
  const [enter] = useState(() => new Animated.Value(0));
  const [arm] = useState(() => new Animated.Value(0));
  const [breath] = useState(() => new Animated.Value(0));
  const [tilt] = useState(() => new Animated.Value(0));
  const [blink] = useState(() => new Animated.Value(0));
  const [jump] = useState(() => new Animated.Value(0));
  const waving = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    Animated.spring(enter, { toValue: 1, friction: 5, tension: 60, useNativeDriver: ND }).start();
    waving.current = Animated.loop(Animated.sequence([Animated.delay(500), waves(arm), Animated.delay(1600)]));
    const idle = [
      waving.current,
      Animated.loop(Animated.sequence([to(breath, 1, 1500), to(breath, 0, 1500)])),
      Animated.loop(Animated.sequence([to(tilt, 1, 1900), to(tilt, -1, 1900)])),
      Animated.loop(Animated.sequence([Animated.delay(2600), to(blink, 1, 60), Animated.delay(90), to(blink, 0, 80), Animated.delay(160), to(blink, 1, 60), Animated.delay(90), to(blink, 0, 80)])),
    ];
    idle.forEach((a) => a.start());
    return () => { idle.forEach((a) => a.stop()); waving.current?.stop(); };
  }, [enter, arm, breath, tilt, blink]);

  const hello = () => {
    waving.current?.stop();
    waving.current = Animated.loop(Animated.sequence([waves(arm), Animated.delay(2100)]));
    waving.current.start();
    jump.setValue(0);
    Animated.sequence([to(jump, 1, 200, Easing.out(Easing.quad)), Animated.spring(jump, { toValue: 0, friction: 4, tension: 120, useNativeDriver: ND })]).start();
  };

  const layer = [StyleSheet.absoluteFill, { width, height: h }];
  return (
    <Pressable onPress={hello} accessibilityRole="image" accessibilityLabel={`${M.label} waving hello`} style={{ width, height: h }}>
      {BITS.map((b, i) => <Floaty key={i} bit={b} w={width} h={h} />)}
      <Animated.View style={{
        width, height: h, transformOrigin: 'bottom',
        transform: [
          { translateY: enter.interpolate({ inputRange: [0, 1], outputRange: [h * 0.6, 0] }) },
          { translateY: jump.interpolate({ inputRange: [0, 1], outputRange: [0, -h * 0.08] }) },
          { rotate: tilt.interpolate({ inputRange: [-1, 1], outputRange: ['-1.8deg', '1.8deg'] }) },
          { scaleY: breath.interpolate({ inputRange: [0, 1], outputRange: [1, 1.022] }) },
        ],
      }}>
        {/* turns around the shoulder */}
        {M.arm ? <Animated.Image source={M.arm} style={[layer, { transformOrigin: M.pivot, transform: [{ rotate: arm.interpolate({ inputRange: [-1, 1], outputRange: M.swing }) }] }]} /> : null}
        <Image source={M.body} style={layer} />
        {M.eyes ? <Animated.Image source={M.eyes} style={[layer, { opacity: blink }]} /> : null}
      </Animated.View>
    </Pressable>
  );
}
