import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { FadeIn, runOnJS } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DinkumLogo } from '@/components/header';
import { PrimaryButton } from '@/components/ui';
import { Txt } from '@/components/txt';
import { useTheme } from '@/theme/theme';

const PAGES = [
  {
    eyebrow: 'WELCOME TO DINKUM',
    title: 'Australia in 60 words.',
    body: 'Every story worth knowing, written to be understood in under a minute. No autoplay, no infinite scroll, no noise.',
    cta: 'Next',
  },
  {
    eyebrow: 'YOUR AUSTRALIA',
    title: 'Follow your state &\nyour desk.',
    body: 'Filter the feed by state and topic. We only send a notification when something genuinely breaks.',
    cta: 'Start Reading',
  },
];

const IMAGES = {
  football: require('../../assets/images/onboarding/football.webp'),
  opera: require('../../assets/images/onboarding/opera-house.webp'),
  parliament: require('../../assets/images/onboarding/parliament.webp'),
  fans: require('../../assets/images/onboarding/fans.webp'),
};

export default function Onboarding() {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const [page, setPage] = useState(0);
  const p = PAGES[page];

  const skip = () => router.replace('/home');
  const next = () => (page === 0 ? setPage(1) : router.replace('/auth?mode=signup'));

  const swipe = Gesture.Pan()
    .activeOffsetX([-20, 20])
    .onEnd((e) => {
      if (e.translationX < -40) runOnJS(setPage)(1);
      else if (e.translationX > 40) runOnJS(setPage)(0);
    });

  const ink = isDark ? '#F4EDE0' : '#1E1E1E';
  const body = isDark ? '#A79B88' : '#525252';

  return (
    <GestureDetector gesture={swipe}>
      <View style={[styles.root, { backgroundColor: colors.bg, paddingTop: Math.max(insets.top, 10) }]}>
        <View style={styles.top}>
          <DinkumLogo color={ink} />
          <Pressable onPress={skip} hitSlop={12} accessibilityRole="button">
            <Txt f="dm400" s={13} c={isDark ? '#A79B88' : '#525252'}>
              Skip
            </Txt>
          </Pressable>
        </View>

        <View style={styles.collage}>
          <View style={styles.col}>
            <Image source={IMAGES.football} style={[styles.img, styles.tall]} contentFit="cover" />
            <Image source={IMAGES.fans} style={[styles.img, styles.short]} contentFit="cover" contentPosition="top" />
          </View>
          <View style={styles.col}>
            <Image source={IMAGES.opera} style={[styles.img, styles.short]} contentFit="cover" />
            <Image source={IMAGES.parliament} style={[styles.img, styles.tall]} contentFit="cover" />
          </View>
        </View>

        <View style={styles.copy}>
          <Animated.View key={page} entering={FadeIn.duration(220)} style={styles.copyInner}>
            <View style={styles.eyebrowRow}>
              <View style={styles.eyebrowRule} />
              <Txt f="mr600" s={9.5} c={colors.red} ls={1.55} style={styles.eyebrow}>
                {p.eyebrow}
              </Txt>
              <View style={styles.eyebrowRule} />
            </View>
            <Txt f="mr800" s={26} lh={30.16} c={ink} ls={-0.23} align="center" style={styles.title}>
              {p.title}
            </Txt>
            <Txt
              f="dm400"
              s={14.5}
              lh={23.49}
              c={body}
              align="center"
              style={[styles.body, page === 1 && styles.bodyWide]}>
              {p.body}
            </Txt>
          </Animated.View>
        </View>

        <View style={styles.dots} accessibilityLabel={`Page ${page + 1} of 2`}>
          {PAGES.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === page ? styles.dotOn : styles.dotOff, i === 0 && { marginRight: 7 }]}
            />
          ))}
        </View>

        <View style={styles.cta}>
          <PrimaryButton label={p.cta} onPress={next} height={50} font="mr600" />
        </View>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  top: {
    height: 67.6,
    paddingLeft: 24,
    paddingRight: 27,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  collage: {
    marginTop: 41.2,
    paddingHorizontal: 20.8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  col: {
    width: '48.6%',
    gap: 10,
  },
  img: {
    width: '100%',
    borderRadius: 15,
  },
  tall: {
    height: 202,
  },
  short: {
    height: 96,
  },
  copy: {
    marginTop: 72,
    height: 183,
  },
  copyInner: {
    alignItems: 'center',
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 13,
  },
  eyebrowRule: {
    width: 16,
    height: 1,
    backgroundColor: 'rgba(239,66,45,0.5)',
  },
  eyebrow: {
    marginHorizontal: 8,
    lineHeight: 13,
  },
  title: {
    marginTop: 14,
  },
  body: {
    marginTop: 12,
    paddingHorizontal: 33,
  },
  bodyWide: {
    marginTop: 5,
    paddingHorizontal: 10,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotOn: {
    width: 20,
    backgroundColor: '#EF422D',
  },
  dotOff: {
    width: 12,
    backgroundColor: 'rgba(185,175,160,0.35)',
  },
  cta: {
    marginTop: 39,
    marginHorizontal: 22,
  },
});
