import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { stateLabel } from '@/data/stories';
import { useAppState } from '@/state/app-state';
import { useTheme } from '@/theme/theme';

import { Icon } from './icon';
import { useStateMenu } from './state-menu';
import { Txt } from './txt';

/** Logo row height in the prototype frame (status bar excluded). */
export const HEADER_HEIGHT = 76.6;
export const HEADER_HEIGHT_COMPACT = 67;
/** Gap kept above the logo row when the device has no top inset. */
const MIN_TOP = 10;

export function useHeaderTop() {
  const insets = useSafeAreaInsets();
  return Math.max(insets.top, MIN_TOP);
}

export function DinkumLogo({ color }: { color: string }) {
  return (
    <View style={styles.logo} accessible accessibilityRole="header" accessibilityLabel="Dinkum">
      <Icon name="logoMark" style={styles.mark} />
      <Txt f="mr800" s={16.5} c={color} ls={-0.35}>
        Dinkum
      </Txt>
    </View>
  );
}

type Props = {
  /** Show the "All Australia" state picker on the right. */
  statePicker?: boolean;
  compact?: boolean;
};

export function Header({ statePicker, compact }: Props) {
  const { colors } = useTheme();
  const top = useHeaderTop();
  const height = (compact ? HEADER_HEIGHT_COMPACT : HEADER_HEIGHT) - MIN_TOP;

  return (
    <View style={[styles.header, { paddingTop: top, backgroundColor: colors.header }]}>
      <View style={[styles.row, { height }]}>
        <DinkumLogo color={colors.ink} />
        {statePicker ? <StatePill /> : null}
      </View>
    </View>
  );
}

function StatePill() {
  const { colors } = useTheme();
  const { stateFilter } = useAppState();
  const { anchorRef, open } = useStateMenu();

  return (
    <Pressable
      ref={anchorRef}
      onPress={open}
      accessibilityRole="button"
      accessibilityLabel={`Region: ${stateLabel(stateFilter)}. Change region`}
      style={({ pressed }) => [styles.pill, { borderColor: colors.pillBorder, opacity: pressed ? 0.7 : 1 }]}>
      <Txt f="mr600" s={12} c={colors.pillText} ls={0.18}>
        {stateLabel(stateFilter)}
      </Txt>
      <Icon name="chevronDown" color={colors.pillText} style={styles.chev} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    zIndex: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 20,
    paddingRight: 18.6,
    paddingBottom: 3,
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mark: {
    marginRight: 1.5,
    marginTop: 1,
  },
  pill: {
    height: 35.6,
    borderRadius: 20,
    borderWidth: 1,
    paddingLeft: 12.8,
    paddingRight: 10.6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chev: {
    marginLeft: 3,
    marginTop: 1,
  },
});
