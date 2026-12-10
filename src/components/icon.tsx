import { memo, useMemo } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { ICONS, type IconName } from './icon-data';

type Props = {
  name: IconName;
  color?: string;
  /** Scale factor applied to the icon's native (prototype) size. */
  scale?: number;
  style?: StyleProp<ViewStyle>;
};

function readSize(xml: string) {
  const w = Number(/width="([\d.]+)"/.exec(xml)?.[1] ?? 24);
  const h = Number(/height="([\d.]+)"/.exec(xml)?.[1] ?? 24);
  return { w, h };
}

/** Renders an icon exported 1:1 from the prototype at its original size. */
export const Icon = memo(function Icon({ name, color = '#1E1E1E', scale = 1, style }: Props) {
  const source = ICONS[name];
  const xml = useMemo(() => source.split('__C__').join(color), [source, color]);
  const { w, h } = useMemo(() => readSize(source), [source]);
  return <SvgXml xml={xml} width={w * scale} height={h * scale} style={style} />;
});
