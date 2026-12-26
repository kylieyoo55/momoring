// The people of C-Drama, J-Drama, I-Drama, T-Drama & E-Drama scenes: one still portrait each, in a circle.
import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';
import type { DramaTL, Look } from '../drama';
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

const ID_FACES: Record<Look, Face> = {
  longHair: { bg: '#CBE2DD', picture: require('../../assets/img/people/id_longHair.jpg') },
  bob: { bg: '#D0E6F0', picture: require('../../assets/img/people/id_bob.jpg') },
  ponytail: { bg: '#F6DCD0', picture: require('../../assets/img/people/id_ponytail.jpg') },
  mom: { bg: '#F7EBD5', picture: require('../../assets/img/people/id_mom.jpg') },
  shortHair: { bg: '#F1DFA9', picture: require('../../assets/img/people/id_shortHair.jpg') },
  glasses: { bg: '#FAF0D0', picture: require('../../assets/img/people/id_glasses.jpg') },
  boss: { bg: '#B6C9D4', picture: require('../../assets/img/people/id_boss.jpg') },
  dad: { bg: '#DFE0C2', picture: require('../../assets/img/people/id_dad.jpg') },
};

const WEST_FACES: Record<Look, Face> = {
  longHair: { bg: '#CBE2DD', picture: require('../../assets/img/people/west_longHair.jpg') },
  bob: { bg: '#CBE0EE', picture: require('../../assets/img/people/west_bob.jpg') },
  ponytail: { bg: '#F5D8CC', picture: require('../../assets/img/people/west_ponytail.jpg') },
  mom: { bg: '#F7EBD5', picture: require('../../assets/img/people/west_mom.jpg') },
  shortHair: { bg: '#F1DFA9', picture: require('../../assets/img/people/west_shortHair.jpg') },
  glasses: { bg: '#FAF0D0', picture: require('../../assets/img/people/west_glasses.jpg') },
  boss: { bg: '#B6C9D4', picture: require('../../assets/img/people/west_boss.jpg') },
  dad: { bg: '#DFE0C2', picture: require('../../assets/img/people/west_dad.jpg') },
};

export function Person({ look, size, ring = '#fff', tl }: { look: Look; size: number; ring?: string; tl?: DramaTL }) {
  const d = (tl === 'id' ? ID_FACES : tl === 'tr' || tl === 'en' ? WEST_FACES : FACES)[look];
  const full = { width: size, height: size, borderRadius: size / 2 };
  return (
    <View accessibilityRole="image" style={{ ...full, backgroundColor: d.bg, ...shadow }}>
      <Image source={d.picture} style={full} />
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: size / 2, borderWidth: 2, borderColor: ring }]} />
    </View>
  );
}
