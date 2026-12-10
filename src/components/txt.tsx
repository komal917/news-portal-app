import { Text, type TextProps, type TextStyle } from 'react-native';

import { fonts, type FontKey } from '@/theme/fonts';

type Props = TextProps & {
  f: FontKey;
  s: number;
  c: string;
  lh?: number;
  ls?: number;
  upper?: boolean;
  align?: TextStyle['textAlign'];
};

/** Text with the exact family/size/colour/tracking values measured from the prototype. */
export function Txt({ f, s, c, lh, ls, upper, align, style, ...rest }: Props) {
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: fonts[f],
          fontSize: s,
          color: c,
          lineHeight: lh,
          letterSpacing: ls,
          textTransform: upper ? 'uppercase' : undefined,
          textAlign: align,
        },
        style,
      ]}
    />
  );
}
