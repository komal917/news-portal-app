import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, Easing } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { DinkumLogo, useHeaderTop } from '@/components/header';
import { Icon } from '@/components/icon';
import { Txt } from '@/components/txt';
import { fonts } from '@/theme/fonts';
import { useTheme } from '@/theme/theme';

type Mode = 'signup' | 'login';

const PILL_WIDTH = 167.7;

export default function Auth() {
  const params = useLocalSearchParams<{ mode?: string }>();
  const [mode, setMode] = useState<Mode>(params.mode === 'login' ? 'login' : 'signup');
  const { colors, isDark } = useTheme();
  const top = useHeaderTop();

  const pill = useSharedValue(mode === 'login' ? 1 : 0);
  const segWidth = useSharedValue(350);
  useEffect(() => {
    pill.value = withTiming(mode === 'login' ? 1 : 0, { duration: 260, easing: Easing.out(Easing.cubic) });
  }, [mode, pill]);
  const pillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: pill.value * (segWidth.value - PILL_WIDTH - 9.6) }],
  }));

  const ink = isDark ? '#F4EDE0' : '#1A1A1A';
  const body = isDark ? '#A79B88' : '#525252';
  const fieldBg = isDark ? '#232221' : '#F4F2F0';
  const fieldText = isDark ? '#B9AFA0' : '#757575';
  const socialBorder = isDark ? 'rgba(185,175,160,0.26)' : '#E3E3DE';

  const enter = () => router.replace('/home');

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.top, { marginTop: top }]}>
        <DinkumLogo color={isDark ? '#F4EDE0' : '#000000'} />
        <Pressable onPress={enter} hitSlop={12} accessibilityRole="button">
          <Txt f="dm400" s={13} c={body}>
            Skip
          </Txt>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}>
        <View style={styles.rule} />
        <Txt f="nr500" s={30} lh={34.8} ls={-0.6} c={ink} style={styles.title}>
          Your briefing, every morning.
        </Txt>
        <Txt f="dm400" s={14.5} lh={23.2} c={body} style={styles.body}>
          Log in to keep your saved briefs, follow the outlets you trust, and get one notification a day at most.
        </Txt>

        <View
          style={styles.seg}
          accessibilityRole="tablist"
          onLayout={(e) => {
            segWidth.value = e.nativeEvent.layout.width;
          }}>
          <Animated.View style={[styles.segPill, pillStyle]} />
          {(['signup', 'login'] as const).map((m) => (
            <Pressable
              key={m}
              onPress={() => setMode(m)}
              style={styles.segItem}
              accessibilityRole="tab"
              accessibilityState={{ selected: mode === m }}>
              <Txt f="mr700" s={13.5} c={mode === m ? ink : '#757575'}>
                {m === 'signup' ? (mode === 'signup' ? 'Sign up' : 'Sign Up') : 'Log In'}
              </Txt>
            </Pressable>
          ))}
        </View>

        <View style={styles.fields}>
          {mode === 'signup' ? (
            <AuthField label="name" placeholder="John" bg={fieldBg} color={fieldText} autoComplete="name" />
          ) : null}
          <AuthField
            label="Email"
            placeholder="you@example.com.au"
            bg={fieldBg}
            color={fieldText}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <AuthField
            label="password"
            placeholder="************"
            bg={fieldBg}
            color={fieldText}
            secureTextEntry
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
          />
        </View>

        {mode === 'login' ? (
          <Pressable style={styles.forgot} accessibilityRole="button" hitSlop={6}>
            <Txt f="dm400" s={13} lh={24} c={colors.red}>
              Forgot Password?
            </Txt>
          </Pressable>
        ) : null}

        <Pressable
          onPress={enter}
          accessibilityRole="button"
          style={({ pressed }) => [styles.cta, { opacity: pressed ? 0.88 : 1, transform: [{ scale: pressed ? 0.985 : 1 }] }]}>
          <Txt f="mr700" s={15.5} c="#FFFFFF">
            {mode === 'signup' ? 'Create account' : 'Log In'}
          </Txt>
        </Pressable>

        <View style={styles.orRow}>
          <View style={styles.orLine} />
          <Txt f="mr700" s={10} c="#8E8574" upper ls={1.5} style={styles.orText}>
            Or
          </Txt>
          <View style={styles.orLine} />
        </View>

        <View style={styles.social}>
          <Pressable
            onPress={enter}
            accessibilityRole="button"
            accessibilityLabel="Continue with Apple"
            style={({ pressed }) => [styles.socialBtn, styles.apple, { borderColor: socialBorder, opacity: pressed ? 0.7 : 1 }]}>
            <Icon name="apple" color={isDark ? '#F4EDE0' : '#000000'} />
            <Txt f="mr800" s={12.5} c="#757575" style={styles.socialLabel}>
              Apple
            </Txt>
          </Pressable>
          <Pressable
            onPress={enter}
            accessibilityRole="button"
            accessibilityLabel="Continue with Google"
            style={({ pressed }) => [styles.socialBtn, styles.google, { borderColor: socialBorder, opacity: pressed ? 0.7 : 1 }]}>
            <GoogleG />
            <Txt f="mr500" s={12.5} c="#757575" style={styles.socialLabel}>
              Google
            </Txt>
          </Pressable>
        </View>

        <Txt f="dm400" s={11.5} lh={18.4} c={body} style={styles.legal}>
          By continuing you agree to our{' '}
          <Txt f="dm700" s={11.5} c={ink}>
            Terms
          </Txt>{' '}
          and{' '}
          <Txt f="dm700" s={11.5} c={ink}>
            Privacy Policy
          </Txt>
          . We will never sell your reading history.
        </Txt>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function AuthField({
  label,
  bg,
  color,
  ...input
}: React.ComponentProps<typeof TextInput> & { label: string; bg: string; color: string }) {
  return (
    <View>
      <Txt f="mr700" s={10.5} c="#8E8574" upper ls={1.6} lh={14} style={styles.fieldLabel}>
        {label}
      </Txt>
      <TextInput
        {...input}
        placeholderTextColor={color}
        selectionColor="#EF422D"
        style={[styles.input, { backgroundColor: bg, color }]}
      />
    </View>
  );
}

function GoogleG() {
  return (
    <Svg width={18} height={18} viewBox="0 0 48 48">
      <Path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"
      />
      <Path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <Path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <Path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  top: {
    height: 57,
    paddingLeft: 21,
    paddingRight: 20.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: {
    paddingHorizontal: 20.7,
    paddingBottom: 40,
  },
  rule: {
    marginTop: 29.8,
    width: 34,
    height: 2,
    backgroundColor: '#EF422D',
  },
  title: {
    marginTop: 12,
    maxWidth: 300,
  },
  body: {
    marginTop: 20,
  },
  seg: {
    marginTop: 29,
    height: 49.6,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(185,175,160,0.16)',
    backgroundColor: 'rgba(185,175,160,0.16)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 3.8,
  },
  segPill: {
    position: 'absolute',
    left: 3.8,
    top: 3.8,
    width: PILL_WIDTH,
    height: 40,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(185,175,160,0.16)',
    backgroundColor: 'rgba(185,175,160,0.16)',
  },
  segItem: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fields: {
    marginTop: 19,
    gap: 10,
  },
  fieldLabel: {
    marginBottom: 7,
  },
  input: {
    height: 50,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(185,175,160,0.30)',
    paddingHorizontal: 15.8,
    fontFamily: fonts.mr400,
    fontSize: 15,
  },
  forgot: {
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  cta: {
    marginTop: 14,
    height: 52,
    borderRadius: 30,
    backgroundColor: '#EF422D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orRow: {
    marginTop: 19,
    flexDirection: 'row',
    alignItems: 'center',
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(185,175,160,0.16)',
  },
  orText: {
    marginHorizontal: 12,
    lineHeight: 14,
  },
  social: {
    marginTop: 17,
    flexDirection: 'row',
    paddingLeft: 3.7,
    gap: 9,
  },
  socialBtn: {
    height: 42,
    borderRadius: 30,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  apple: {
    flex: 162,
  },
  google: {
    flex: 171.5,
  },
  socialLabel: {
    marginLeft: 8,
  },
  legal: {
    marginTop: 29,
  },
});
