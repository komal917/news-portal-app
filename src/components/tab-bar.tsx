import { router, usePathname } from 'expo-router';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

import { useTheme } from '@/theme/theme';

import { Icon } from './icon';
import type { IconName } from './icon-data';
import { Txt } from './txt';

const TABS: { key: string; label: string; icon: IconName; href: '/home' | '/explore' | '/saved' | '/profile' }[] = [
  { key: 'home', label: 'Home', icon: 'tabHome', href: '/home' },
  { key: 'explore', label: 'Explore', icon: 'tabExplore', href: '/explore' },
  { key: 'saved', label: 'Saved', icon: 'tabSaved', href: '/saved' },
  { key: 'profile', label: 'Profile', icon: 'tabProfile', href: '/profile' },
];

/** Bar height in the prototype frame, home indicator area included. */
export const TAB_BAR_HEIGHT = 78.2;
const CONTENT_HEIGHT = 56;

export function useTabBarHeight() {
  const insets = useSafeAreaInsets();
  return CONTENT_HEIGHT + Math.max(TAB_BAR_HEIGHT - CONTENT_HEIGHT, insets.bottom - 12);
}

export function TabBar() {
  const { colors } = useTheme();
  const pathname = usePathname();
  const height = useTabBarHeight();
  const active = TABS.find((t) => pathname.startsWith(t.href))?.key ?? 'home';
  // On the news card and the full story the bar sits flat on the page.
  const flat = active === 'home';
  const onFeed = pathname === '/home';
  // The search screen takes over the whole page, as in the prototype.
  if (pathname === '/explore/search') return null;

  return (
    <View
      style={[
        styles.bar,
        { height },
        flat
          ? { backgroundColor: onFeed ? '#FFFFFF' : colors.bg }
          : [styles.raised, { backgroundColor: colors.tabBar, borderColor: colors.tabBorder }],
      ]}>
      {TABS.map((tab) => {
        const focused = tab.key === active;
        const color = focused ? colors.red : '#8E8574';
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={tab.label}
            onPress={() => {
              if (Platform.OS === 'ios') Haptics.selectionAsync();
              router.navigate(tab.href);
            }}
            style={styles.tab}>
            <View style={styles.iconBox}>
              <Icon name={tab.icon} color={color} />
            </View>
            <Txt f="mr600" s={10.5} c={color} ls={0.25} style={styles.label}>
              {tab.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingTop: 9.8,
  },
  raised: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderWidth: 1,
    borderBottomWidth: 0,
    marginHorizontal: 0.8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    height: 52.4,
  },
  iconBox: {
    width: 21,
    height: 21,
    marginTop: 6,
  },
  label: {
    marginTop: 5,
    lineHeight: 14,
  },
});
