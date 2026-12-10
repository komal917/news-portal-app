// Colour tokens measured from the Dinkum prototype (light and dark frames).

export const palette = {
  red: '#EF422D',
  white: '#FFFFFF',
  black: '#000000',
  cream: '#F6EFE1',
  navy: '#101827',
} as const;

export type ThemeColors = {
  scheme: 'light' | 'dark';
  bg: string;
  header: string;
  surface: string;
  surfaceStrong: string;
  card: string;
  tabBar: string;
  tabBorder: string;
  ink: string;
  inkStrong: string;
  muted: string;
  meta: string;
  subtle: string;
  faint: string;
  border: string;
  borderSoft: string;
  borderChip: string;
  pillBorder: string;
  pillText: string;
  red: string;
  feedBg: string;
  overlay: string;
  toastBg: string;
  toastText: string;
};

export const lightColors: ThemeColors = {
  scheme: 'light',
  bg: '#FFFFFF',
  header: '#FFFFFF',
  surface: '#F4F2F0',
  surfaceStrong: '#E9E6E1',
  card: '#FFFFFF',
  tabBar: '#FFFFFF',
  tabBorder: 'rgba(185,175,160,0.26)',
  ink: '#1E1E1E',
  inkStrong: '#101827',
  muted: '#8E8574',
  meta: '#8A8172',
  subtle: '#A79B88',
  faint: '#C4BAAA',
  border: 'rgba(185,175,160,0.20)',
  borderSoft: 'rgba(185,175,160,0.13)',
  borderChip: 'rgba(185,175,160,0.35)',
  pillBorder: '#E2DED8',
  pillText: '#686868',
  red: palette.red,
  feedBg: '#EDEAE7',
  overlay: 'rgba(0,0,0,0.35)',
  toastBg: '#1B1B1B',
  toastText: '#FFFFFF',
};

export const darkColors: ThemeColors = {
  scheme: 'dark',
  bg: '#1A1A1A',
  header: '#1A1A1A',
  surface: '#1F1F1F',
  surfaceStrong: '#242424',
  card: '#1A1A1A',
  tabBar: '#1F1F1F',
  tabBorder: 'rgba(185,175,160,0.26)',
  ink: '#F4EDE0',
  inkStrong: '#F4EDE0',
  muted: '#8E8574',
  meta: '#8A8172',
  subtle: '#A79B88',
  faint: '#6A6152',
  border: 'rgba(185,175,160,0.13)',
  borderSoft: 'rgba(185,175,160,0.13)',
  borderChip: 'rgba(185,175,160,0.22)',
  pillBorder: 'rgba(185,175,160,0.26)',
  pillText: '#F4EDE0',
  red: palette.red,
  feedBg: '#101010',
  overlay: 'rgba(0,0,0,0.5)',
  toastBg: '#F3EFE8',
  toastText: '#1B1B1B',
};
