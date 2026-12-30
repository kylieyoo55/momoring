// Cheerful Candy-Pop Kawaii palette (cream / peach / coral + pastel candy accents).
export const C = {
  bg: '#FFF3EC',
  bgTop: '#FFF9F5',
  bgBottom: '#FCE4DA',
  card: '#FFFFFF',
  ivory: '#FFFCFA',
  line: '#F3DFD6',
  lineSoft: '#F8EAE3',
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

export const R = { card: 24, chip: 14, btn: 28 };

export const shadow = {
  shadowColor: C.shadow,
  shadowOpacity: 0.14,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 7 },
  elevation: 4,
};

/** 6 cheerful pastel candy palettes for bouncy tactile tiles, badges, and vocab cards. */
export const CANDY = [
  { bg: '#FFF2EC', border: '#FFC9B5', lip: '#F5A58A', fg: '#E05A3F' }, // Peach
  { bg: '#EEF8FF', border: '#B9E0FF', lip: '#84C5FA', fg: '#2474C4' }, // Sky
  { bg: '#EDFAF3', border: '#ADE8C6', lip: '#76D39F', fg: '#1E8E57' }, // Mint
  { bg: '#FFF9E6', border: '#FFE08A', lip: '#F3C247', fg: '#B87708' }, // Butter
  { bg: '#F4EEFF', border: '#D7C2FF', lip: '#B391FA', fg: '#6E44C9' }, // Lavender
  { bg: '#FFF0F6', border: '#FFC2DC', lip: '#F792BC', fg: '#D13B78' }, // Berry
] as const;

export const examChip: Record<string, { bg: string; fg: string }> = {
  red: { bg: '#FDE4E1', fg: '#E04B45' },
  coral: { bg: '#FDE7E2', fg: '#EC6150' },
  yellow: { bg: '#FFF0D2', fg: '#C68A10' },
  purple: { bg: '#EDE5FB', fg: '#7A55D4' },
  blue: { bg: '#E2EEFC', fg: '#3A78D6' },
};
