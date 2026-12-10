import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { Txt } from '@/components/txt';
import { useTheme } from '@/theme/theme';

/** Brand splash: holds for 1.5 s, then dissolves into onboarding (as in the prototype). */
export default function Splash() {
  const { isDark, colors } = useTheme();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const t = setTimeout(() => router.replace('/onboarding'), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <Animated.View entering={FadeIn.duration(300)} style={styles.center}>
        <Icon name="splashMark" />
        <Icon name="splashWord" color={isDark ? '#F4EDE0' : '#101827'} style={styles.word} />
        <View style={styles.rule} />
        <Txt f="dm400" s={11} ls={2.35} c={isDark ? '#F4EDE0' : '#7B7F88'} style={styles.tag}>
          AUSTRALIA IN 60 WORDS
        </Txt>
      </Animated.View>
      <Txt
        f="dm400"
        s={11}
        ls={1.62}
        c={isDark ? '#B9AFA0' : '#6E6558'}
        style={[styles.footer, { bottom: 45.4 + Math.max(0, insets.bottom - 34) }]}>
        GENUINE · HONEST · THE REAL THING
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
    // Offsets the group so the mark lands at y = 338 in the 852 pt frame.
    marginTop: 7.7,
  },
  word: {
    marginTop: 21,
  },
  rule: {
    width: 28,
    height: 2,
    marginTop: 7.7,
    backgroundColor: '#EF422D',
  },
  tag: {
    marginTop: 24,
    lineHeight: 14,
  },
  footer: {
    position: 'absolute',
    lineHeight: 14,
  },
});
