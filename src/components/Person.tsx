// The people of the C-Drama scenes: one still portrait each, in a circle.
import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';
import type { Look } from '../drama';
import { shadow } from '../theme';

type Face = { bg: string; picture: ImageSourcePropType };
const FACES: Record<Look, Face> = {
  longHair: { bg: '#BAD9D3', picture: require('../../assets/img/people/longHair.webp') },
  bob: { bg: '#C2DEE9', picture: require('../../assets/img/people/bob.webp') },
  ponytail: { bg: '#F5D1C5', picture: require('../../assets/img/people/ponytail.webp') },
  mom: { bg: '#F5E4C8', picture: require('../../assets/img/people/mom.webp') },
  shortHair: { bg: '#E9C98C', picture: require('../../assets/img/people/shortHair.webp') },
  glasses: { bg: '#F8EAC5', picture: require('../../assets/img/people/glasses.webp') },
  boss: { bg: '#9EB7BE', picture: require('../../assets/img/people/boss.webp') },
  dad: { bg: '#D1CDA7', picture: require('../../assets/img/people/dad.webp') },
};

export function Person({ look, size, ring = '#fff' }: { look: Look; size: number; ring?: string }) {
  const d = FACES[look];
  const full = { width: size, height: size, borderRadius: size / 2 };
  return (
    <View accessibilityRole="image" style={{ ...full, backgroundColor: d.bg, ...shadow }}>
      <Image source={d.picture} style={full} />
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: size / 2, borderWidth: 2, borderColor: ring }]} />
    </View>
  );
}
