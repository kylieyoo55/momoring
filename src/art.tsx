// Mascot scenes built from cut-out art, so the animal can pop out of its card.
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { Lang, NL } from './content';
import { IMG, ImgKey } from './images';
import { C } from './theme';
import { Mascot } from './ui';

export function Flag({ k, h = 14 }: { k: ImgKey; h?: number }) {
  if (k === 'flag_kr') return <KoreaFlag h={h} />;
  return <Image source={IMG[k].src} style={{ height: h, width: h * IMG[k].ar, borderRadius: 2 }} />;
}

/** Taegukgi drawn to the official proportions (3:2), so it stays sharp at every size. */
const BARS = ['M-6-25H6', 'M-6-22H6', 'M-6-19H6', 'M-6 19H6', 'M-6 22H6', 'M-6 25H6'].join('');
function KoreaFlag({ h }: { h: number }) {
  return (
    <View style={{ height: h, width: h * 1.5, borderRadius: 2, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: '#D5D5D5' }}>
      <Svg width="100%" height="100%" viewBox="-36 -24 72 48">
        <Rect x={-36} y={-24} width={72} height={48} fill="#fff" />
        {/* ☰ top-left, ☷ bottom-right, taegeuk */}
        <G transform="rotate(-56.3099325)">
          <Path d={BARS} stroke="#000" strokeWidth={2} />
          <Path d="M0 17v10" stroke="#fff" strokeWidth={1} />
          <Circle r={12} fill="#CD2E3A" />
          <Path d="M0-12A6 6 0 0 0 0 0A6 6 0 0 1 0 12A12 12 0 0 1 0-12Z" fill="#0047A0" />
        </G>
        {/* ☵ bottom-left, ☲ top-right */}
        <G transform="rotate(-123.6900675)">
          <Path d={BARS} stroke="#000" strokeWidth={2} />
          <Path d="M0-23.5v3M0 17v3.5M0 23.5v3" stroke="#fff" strokeWidth={1} />
        </G>
      </Svg>
    </View>
  );
}

export function Bubble({ text, style, big }: { text: string; style: object; big?: boolean }) {
  return (
    <View style={[{ position: 'absolute', backgroundColor: '#fff', borderRadius: 16, paddingHorizontal: 11, paddingVertical: 6,
      shadowColor: '#B86A5A', shadowOpacity: 0.18, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 3, zIndex: 5 }, style]}>
      <Text style={{ fontSize: big ? 17 : 15, fontWeight: '700', color: C.text }}>{text}</Text>
    </View>
  );
}

const Deco = ({ name, color, size, style }: { name: keyof typeof Ionicons.glyphMap; color: string; size: number; style: object }) => (
  <Ionicons name={name} size={size} color={color} style={[{ position: 'absolute', zIndex: 4 }, style]} />
);

/** Peach stage with the mascot standing in it and its head rising above the card top. */
export function Stage({ height, pop, children, tint }: { height: number; pop: number; children: React.ReactNode; tint?: string }) {
  return (
    <View style={{ height }}>
      <LinearGradient colors={tint ? [tint, tint] : ['#FFE5DA', '#FBD3C4']} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderTopLeftRadius: 18, borderTopRightRadius: 18 }} />
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: -pop, alignItems: 'center', justifyContent: 'flex-end' }}>{children}</View>
    </View>
  );
}

/** "Speak with Locals": waving mascot with greetings in the target and native language. */
export function SpeakArt({ L, nl, height = 170, pop = 46 }: { L: Lang; nl: NL; height?: number; pop?: number }) {
  const mine = nl === 'ko' ? '안녕하세요!' : 'Hello!';
  return (
    <Stage height={height} pop={pop}>
      <Mascot k={L.img.wave} width={(height + pop) * IMG[L.img.wave].ar * 0.98} />
      <Bubble text={`${L.hello}!`} big style={{ right: 10, top: 6 }} />
      {L.code !== 'en' || nl !== 'en' ? <Bubble text={mine} style={{ left: 10, top: pop + 30 }} /> : null}
      <Deco name="heart" color="#F45B69" size={26} style={{ left: 24, top: 8 }} />
      <Deco name="heart" color="#F7838D" size={16} style={{ left: 18, bottom: 26 }} />
      <Deco name="musical-note" color="#F3A23A" size={24} style={{ right: 90, top: 4 }} />
      <Deco name="musical-notes" color="#7C8FE0" size={24} style={{ right: 14, bottom: 14 }} />
    </Stage>
  );
}

/** "Exam Prep": peeking mascot wearing the graduation cap, with books. */
export function ExamArt({ L, height = 170, pop = 46 }: { L: Lang; height?: number; pop?: number }) {
  const w = (height + pop - 20) * IMG[L.img.peek].ar;
  return (
    <Stage height={height} pop={pop}>
      <View style={{ width: w, alignItems: 'center' }}>
        <Mascot k={L.img.peek} width={w} />
        <Image source={IMG.prop_cap.src} style={{ position: 'absolute', top: -w * 0.12, width: w * 0.5, aspectRatio: IMG.prop_cap.ar, transform: [{ rotate: '-8deg' }] }} />
      </View>
      <Image source={IMG.prop_books.src} style={{ position: 'absolute', left: 18, bottom: 8, width: 64, aspectRatio: IMG.prop_books.ar }} />
      <Deco name="pencil" color="#F3A23A" size={26} style={{ right: 24, bottom: 18 }} />
      <Deco name="star" color="#F7C548" size={18} style={{ right: 40, top: pop + 10 }} />
    </Stage>
  );
}
