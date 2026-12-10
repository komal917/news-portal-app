import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from '@expo-google-fonts/manrope';
import {
  Newsreader_400Regular,
  Newsreader_500Medium,
  Newsreader_600SemiBold,
  Newsreader_700Bold,
  Newsreader_800ExtraBold,
} from '@expo-google-fonts/newsreader';

// The prototype uses three families, identified by matching its glyph outlines:
// Manrope for UI labels, DM Sans for body copy and Newsreader for headlines.
export const fontAssets = {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
  Newsreader_400Regular,
  Newsreader_500Medium,
  Newsreader_600SemiBold,
  Newsreader_700Bold,
  Newsreader_800ExtraBold,
};

export const fonts = {
  dm400: 'DMSans_400Regular',
  dm500: 'DMSans_500Medium',
  dm600: 'DMSans_600SemiBold',
  dm700: 'DMSans_700Bold',
  mr400: 'Manrope_400Regular',
  mr500: 'Manrope_500Medium',
  mr600: 'Manrope_600SemiBold',
  mr700: 'Manrope_700Bold',
  mr800: 'Manrope_800ExtraBold',
  nr400: 'Newsreader_400Regular',
  nr500: 'Newsreader_500Medium',
  nr600: 'Newsreader_600SemiBold',
  nr700: 'Newsreader_700Bold',
  nr800: 'Newsreader_800ExtraBold',
} as const;

export type FontKey = keyof typeof fonts;
