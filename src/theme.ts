// Locked palette from the Momoring showcase mockups (cream / peach / coral, emerald for correct).
export const C = {
  bg: '#FDF1EB',
  bgTop: '#FFF7F3',
  bgBottom: '#FBE3D9',
  card: '#FFFFFF',
  ivory: '#FFFCFA',
  line: '#F1E4DE',
  lineSoft: '#F6ECE7',
  text: '#2A211F',
  sub: '#7E726E',
  muted: '#A79B97',
  coral: '#F2675F',
  coralText: '#EE5A50',
  coralSoft: '#FDE4DF',
  salmon: '#F6897A', // flat onboarding CTA
  ctaFrom: '#FF9A68',
  ctaTo: '#F7677C',
  headerFrom: '#FA8E7D',
  headerTo: '#F36F70',
  track: '#EDE3DF',
  green: '#39B36A',
  greenBg: '#EAF8EF',
  greenLine: '#6CCB8F',
  heart: '#F0434F',
  orange: '#F39A3D',
  dotOff: '#E4DCD9',
  shadow: '#C9796A',
};

export const R = { card: 18, chip: 10, btn: 28 };

export const shadow = {
  shadowColor: C.shadow,
  shadowOpacity: 0.13,
  shadowRadius: 14,
  shadowOffset: { width: 0, height: 6 },
  elevation: 4,
};

export const examChip: Record<string, { bg: string; fg: string }> = {
  red: { bg: '#FDE4E1', fg: '#E04B45' },
  coral: { bg: '#FDE7E2', fg: '#EC6150' },
  yellow: { bg: '#FFF0D2', fg: '#C68A10' },
  purple: { bg: '#EDE5FB', fg: '#7A55D4' },
  blue: { bg: '#E2EEFC', fg: '#3A78D6' },
};
