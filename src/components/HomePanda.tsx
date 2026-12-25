// The home header's panda: waves its arm, blinks, breathes, and lets hearts float up. A tap makes it jump and wave again.
// Three layers of one picture (arm behind, body, closed eyes on top), all the same size, so they line up by themselves.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Platform, Pressable, StyleSheet } from 'react-native';
import { Bit, Floaty } from './CutePanda';

const ND = Platform.OS !== 'web'; // the native driver isn't available on web
export const HOME_PANDA_AR = 740 / 655;
const ARM = require('../../assets/img/panda_hi_arm.webp');
const BODY = require('../../assets/img/panda_hi_body.webp');
const EYES = require('../../assets/img/panda_hi_eyes.webp');

const BITS: Bit[] = [
  { icon: 'heart', color: '#FFE1E1', x: 0.02, size: 18, delay: 400, dur: 3000 },
  { icon: 'sparkles', color: '#FFF1C9', x: 0.98, size: 18, delay: 1500, dur: 2800 },
  { icon: 'heart', color: '#FFD0D6', x: 0.9, size: 14, delay: 2700, dur: 3100 },
];

const to = (v: Animated.Value, toValue: number, duration: number, easing = Easing.inOut(Easing.sin)) => Animated.timing(v, { toValue, duration, easing, useNativeDriver: ND });
/** Three friendly waves, then back to rest. */
const waves = (v: Animated.Value) => Animated.sequence([to(v, 1, 220), to(v, -1, 260), to(v, 1, 260), to(v, -1, 260), to(v, 1, 260), to(v, 0, 240)]);

export function HomePanda({ width }: { width: number }) {
  const h = width / HOME_PANDA_AR;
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
    <Pressable onPress={hello} accessibilityRole="image" accessibilityLabel="Panda waving hello" style={{ width, height: h }}>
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
        <Animated.Image source={ARM} style={[layer, { transformOrigin: '69% 75%', transform: [{ rotate: arm.interpolate({ inputRange: [-1, 1], outputRange: ['-14deg', '13deg'] }) }] }]} />
        <Image source={BODY} style={layer} />
        <Animated.Image source={EYES} style={[layer, { opacity: blink }]} />
      </Animated.View>
    </Pressable>
  );
}
