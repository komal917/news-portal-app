import { router } from 'expo-router';
import { useEffect, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, interpolateColor } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import type { FontKey } from '@/theme/fonts';
import { fonts } from '@/theme/fonts';
import { useTheme } from '@/theme/theme';

import { Header } from './header';
import { Icon } from './icon';
import { Txt } from './txt';

/** Colour tokens used by the prototype's form screens (tips, support, account…). */
export function useFormColors() {
  const { isDark, colors } = useTheme();
  return {
    ink: isDark ? '#F4EDE0' : '#1E1E1E',
    mut: '#8E8574',
    line: 'rgba(185,175,160,0.16)',
    card: isDark ? '#1A1A1A' : '#FFFFFF',
    field: isDark ? '#232221' : '#F5F3EF',
    chip: isDark ? '#232221' : '#F3F1EC',
    chipLine: isDark ? 'rgba(185,175,160,0.22)' : 'rgba(185,175,160,0.35)',
    red: colors.red,
    bg: colors.bg,
  };
}

type ButtonProps = {
  label: string;
  onPress?: () => void;
  height?: number;
  font?: FontKey;
  size?: number;
  variant?: 'solid' | 'ghost' | 'danger';
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
};

export function PrimaryButton({
  label,
  onPress,
  height = 50,
  font = 'mr700',
  size = 15,
  variant = 'solid',
  style,
  disabled,
}: ButtonProps) {
  const c = useFormColors();
  const bg = variant === 'solid' ? c.red : 'transparent';
  const fg = variant === 'solid' ? '#FFFFFF' : variant === 'danger' ? c.red : c.ink;
  const border = variant === 'ghost' ? c.chipLine : variant === 'danger' ? c.red : 'transparent';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.btn,
        { height, backgroundColor: bg, borderColor: border, opacity: pressed ? 0.85 : 1 },
        pressed && styles.pressed,
        style,
      ]}>
      <Txt f={font} s={size} c={fg} ls={-0.2}>
        {label}
      </Txt>
    </Pressable>
  );
}

/** Logo row + back chevron + title, used by every pushed profile page. */
export function BackTitleBar({ title }: { title: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ backgroundColor: colors.header }}>
      <Header compact />
      <Pressable
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/profile'))}
        accessibilityRole="button"
        accessibilityLabel={`Back. ${title}`}
        hitSlop={6}
        style={styles.titleRow}>
        <View style={styles.backIcon}>
          <Icon name="chevronBack" color={colors.ink} />
        </View>
        <Txt f="mr700" s={19} c={colors.ink} style={styles.titleText} numberOfLines={1}>
          {title}
        </Txt>
      </Pressable>
    </View>
  );
}

/** Pushed sub page: compact header, title bar and a scrolling body. */
export function SubPage({
  title,
  children,
  contentStyle,
  scroll = true,
}: {
  title: string;
  children: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
  scroll?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <View style={[styles.flex, { backgroundColor: colors.bg }]}>
      <BackTitleBar title={title} />
      {scroll ? (
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[styles.subContent, contentStyle]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag">
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, contentStyle]}>{children}</View>
      )}
    </View>
  );
}

export function Card({
  children,
  style,
  pad = 'form',
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  pad?: 'form' | 'flush' | 'pad';
}) {
  const c = useFormColors();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: c.card, borderColor: c.line },
        pad === 'flush' ? styles.cardFlush : pad === 'pad' ? styles.cardPad : styles.cardForm,
        style,
      ]}>
      {children}
    </View>
  );
}

export function FieldLabel({ children }: { children: string }) {
  const c = useFormColors();
  return (
    <Txt f="mr700" s={12} lh={16} ls={0.4} c={c.mut} upper style={styles.label}>
      {children}
    </Txt>
  );
}

export function Field({
  label,
  multiline,
  rows = 3,
  error,
  ...input
}: TextInputProps & { label: string; rows?: number; error?: boolean }) {
  const c = useFormColors();
  return (
    <View style={styles.fld}>
      <FieldLabel>{label}</FieldLabel>
      <TextInput
        {...input}
        multiline={multiline}
        placeholderTextColor="rgba(142,133,116,0.85)"
        selectionColor={c.red}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[
          styles.input,
          {
            backgroundColor: c.field,
            borderColor: error ? c.red : c.line,
            color: c.ink,
            minHeight: multiline ? 26 + rows * 20 : 46,
          },
        ]}
      />
    </View>
  );
}

export function Chips({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  const c = useFormColors();
  return (
    <View style={styles.chips}>
      {options.map((o) => {
        const on = selected.includes(o);
        return (
          <Pressable
            key={o}
            onPress={() => onToggle(o)}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            style={[
              styles.chip,
              on
                ? { backgroundColor: c.red, borderColor: c.red }
                : { backgroundColor: c.chip, borderColor: c.chipLine },
            ]}>
            <Txt f="mr600" s={12.5} lh={14} c={on ? '#FFFFFF' : c.mut}>
              {o}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Toggle({
  value,
  onChange,
  label,
  large,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  /** Profile uses a slightly larger 46×27 switch. */
  large?: boolean;
}) {
  const travel = large ? 19 : 18;
  const p = useSharedValue(value ? 1 : 0);
  useEffect(() => {
    p.value = withTiming(value ? 1 : 0, { duration: 200 });
  }, [value, p]);
  const track = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(p.value, [0, 1], ['rgba(142,133,116,0.35)', '#EF422D']),
  }));
  const knob = useAnimatedStyle(() => ({ transform: [{ translateX: p.value * travel }] }));
  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={label}
      hitSlop={8}>
      <Animated.View style={[styles.tgl, large && styles.tglLarge, track]}>
        <Animated.View style={[styles.knob, large && styles.knobLarge, knob]} />
      </Animated.View>
    </Pressable>
  );
}

export function ToggleRow({
  title,
  sub,
  value,
  onChange,
}: {
  title: string;
  sub: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  const c = useFormColors();
  return (
    <View style={styles.tglRow}>
      <View style={styles.flex}>
        <Txt f="mr600" s={14.5} lh={20} c={c.ink}>
          {title}
        </Txt>
        <Txt f="dm400" s={12} lh={17} c={c.mut} style={styles.small}>
          {sub}
        </Txt>
      </View>
      <Toggle value={value} onChange={onChange} label={title} />
    </View>
  );
}

/** The red rule + serif heading + muted intro at the top of each form screen. */
export function FormIntro({ title, body, light }: { title: string; body: string; light?: boolean }) {
  const c = useFormColors();
  return (
    <View style={styles.intro}>
      <View style={[styles.xbar, { backgroundColor: c.red }]} />
      <Txt f={light ? 'nr400' : 'nr500'} s={21} lh={28.6} ls={light ? -0.3 : -0.4} c={c.ink} style={[styles.introTitle, light && styles.introNarrow]}>
        {title}
      </Txt>
      <Txt f="dm400" s={13.5} lh={21.6} c={c.mut} style={styles.introBody}>
        {body}
      </Txt>
    </View>
  );
}

export function SectionLabel({ children }: { children: string }) {
  const c = useFormColors();
  return (
    <Txt f="mr700" s={10.5} lh={14} ls={1.5} c={c.mut} upper style={styles.sec}>
      {children}
    </Txt>
  );
}

export function Note({ children }: { children: string }) {
  const c = useFormColors();
  return (
    <Txt f="dm400" s={12} lh={17} c={c.mut} align="center" style={styles.note}>
      {children}
    </Txt>
  );
}

export function TickCircle() {
  return (
    <View style={styles.tick}>
      <Svg width={30} height={30} viewBox="0 0 30 30">
        <Path
          d="M8 15.5l4.5 4.5L22 10"
          fill="none"
          stroke="#fff"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

export function DoneState({ title, body, onBack }: { title: string; body: string; onBack: () => void }) {
  const c = useFormColors();
  return (
    <View style={styles.done}>
      <TickCircle />
      <Txt f="nr500" s={22} lh={28} c={c.ink} align="center" style={styles.doneTitle}>
        {title}
      </Txt>
      <Txt f="dm400" s={13.5} lh={21} c={c.mut} align="center" style={styles.doneBody}>
        {body}
      </Txt>
      <PrimaryButton label="Back to Contact" variant="ghost" onPress={onBack} style={styles.doneBtn} />
    </View>
  );
}

export function SmallChevron({ color, rotate = 0 }: { color: string; rotate?: number }) {
  return (
    <Svg width={17} height={17} viewBox="0 0 17 17" style={{ transform: [{ rotate: `${rotate}deg` }] }}>
      <Path d="M7 4l5 4.5L7 13" fill="none" stroke={color} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export const formStyles = StyleSheet.create({
  /** `.btn` inside forms: 16pt side margins, 22pt above. */
  btn: {
    marginHorizontal: 16,
    marginTop: 22,
  },
});

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  btn: {
    borderRadius: 30,
    borderWidth: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    transform: [{ scale: 0.985 }],
  },
  titleRow: {
    height: 81.8,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingRight: 20,
  },
  backIcon: {
    marginLeft: 32.3,
    width: 29.3,
  },
  titleText: {
    lineHeight: 26,
  },
  subContent: {
    paddingBottom: 40,
  },
  card: {
    marginTop: 18,
    marginHorizontal: 16,
    borderWidth: 0.8,
    borderRadius: 14,
    overflow: 'hidden',
  },
  cardForm: {
    paddingTop: 6,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  cardFlush: {
    padding: 0,
  },
  cardPad: {
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  label: {
    marginBottom: 8,
  },
  fld: {
    marginTop: 14,
  },
  input: {
    borderWidth: 0.8,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingTop: 13,
    paddingBottom: 13,
    fontFamily: fonts.dm400,
    fontSize: 14.5,
    lineHeight: 20,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderWidth: 0.8,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 13,
  },
  tgl: {
    width: 44,
    height: 26,
    borderRadius: 13,
  },
  knob: {
    position: 'absolute',
    top: 3,
    left: 3,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
  },
  tglLarge: {
    width: 46,
    height: 27,
    borderRadius: 14,
  },
  knobLarge: {
    width: 21,
    height: 21,
    borderRadius: 10.5,
  },
  tglRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  small: {
    marginTop: 2,
  },
  intro: {
    paddingTop: 26,
    paddingHorizontal: 20,
    paddingBottom: 4,
  },
  xbar: {
    width: 34,
    height: 2,
  },
  introTitle: {
    marginTop: 16,
  },
  introNarrow: {
    maxWidth: 292,
  },
  introBody: {
    marginTop: 10,
  },
  sec: {
    marginTop: 26,
    marginHorizontal: 20,
  },
  note: {
    marginTop: 12,
    marginHorizontal: 20,
  },
  tick: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#EF422D',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 20,
  },
  done: {
    paddingTop: 40,
    paddingHorizontal: 24,
  },
  doneTitle: {
    marginTop: 20,
  },
  doneBody: {
    marginTop: 10,
    maxWidth: 290,
    alignSelf: 'center',
  },
  doneBtn: {
    marginTop: 26,
    alignSelf: 'stretch',
    marginHorizontal: -8,
  },
});
