import { router, type Href } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';

import { Header } from '@/components/header';
import { Icon } from '@/components/icon';
import type { IconName } from '@/components/icon-data';
import { Txt } from '@/components/txt';
import { Toggle } from '@/components/ui';
import { useAppState } from '@/state/app-state';
import { useTheme, type ThemeMode } from '@/theme/theme';

const MODES: { label: string; value: ThemeMode }[] = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
  { label: 'System', value: 'system' },
];

export default function Profile() {
  const { colors, mode, setMode } = useTheme();
  const { saved, notifications, setNotifications, topics } = useAppState();
  const [appearanceOpen, setAppearanceOpen] = useState(false);

  const logOut = () => {
    router.dismissAll();
    router.replace('/auth?mode=login');
  };

  const modeLabel = MODES.find((m) => m.value === mode)?.label ?? 'Light';

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <Header />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Txt f="mr700" s={17} lh={23} c={colors.ink} align="center" style={styles.title}>
          Profile
        </Txt>

        <Pressable
          onPress={() => router.push('/profile/account')}
          accessibilityRole="button"
          accessibilityLabel="Ellie Marsh. Edit account"
          style={({ pressed }) => [
            styles.card,
            styles.userCard,
            { backgroundColor: colors.card, borderColor: colors.border },
            pressed && styles.pressed,
          ]}>
          <View style={[styles.avatar, { backgroundColor: colors.surface }]}>
            <Txt f="mr700" s={16} c={colors.ink}>
              EM
            </Txt>
          </View>
          <View style={styles.flex}>
            <Txt f="mr700" s={16} lh={22} c={colors.ink}>
              Ellie Marsh
            </Txt>
            <Txt f="dm400" s={12} lh={16} c={colors.muted} style={styles.sub}>
              Reader since March 2026 · Melbourne
            </Txt>
          </View>
          <Icon name="chevronRight" color={colors.muted} />
        </Pressable>

        <Section label="Your Dinkum" />
        <Group>
          <Row
            icon="icBookmark"
            title="Saved stories"
            sub="Briefs you kept to read again"
            value={saved.length ? `${saved.length} saved` : 'None yet'}
            onPress={() => router.navigate('/saved')}
          />
          <Row
            icon="icClock"
            title="Reading history"
            sub="What you have read this month"
            value="48 briefs"
            onPress={() => router.push('/profile/history')}
          />
          <Row
            icon="icBell"
            title="Notifications"
            sub="Breaking news alerts only"
            onPress={() => router.push('/profile/notifications')}
            right={<Toggle large value={notifications} onChange={setNotifications} label="Notifications" />}
          />
        </Group>

        <Section label="Preferences" />
        <Group>
          <Row
            icon="icGrid"
            title="Topics"
            sub="Desks you follow"
            value={`${topics.length} following`}
            onPress={() => router.push('/profile/topics')}
          />
          <Row
            icon="icMoon"
            title="Appearance"
            sub={mode === 'dark' ? 'Dark by default' : modeLabel}
            onPress={() => setAppearanceOpen((o) => !o)}
            expanded={appearanceOpen}>
            {appearanceOpen ? (
              <Animated.View entering={FadeIn.duration(220)} style={styles.modes}>
                {MODES.map((m) => {
                  const on = m.value === mode;
                  return (
                    <Pressable
                      key={m.value}
                      onPress={() => setMode(m.value)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: on }}
                      style={[
                        styles.mode,
                        on
                          ? { backgroundColor: colors.red, borderColor: colors.red }
                          : { backgroundColor: colors.surface, borderColor: 'rgba(185,175,160,0.16)' },
                      ]}>
                      <Txt f="mr600" s={12.5} lh={17} c={on ? '#FFFFFF' : colors.muted}>
                        {m.label}
                      </Txt>
                    </Pressable>
                  );
                })}
              </Animated.View>
            ) : null}
          </Row>
        </Group>

        <Section label="About" />
        <Group>
          <Row icon="icCircle" title="About Dinkum" sub="Who writes the briefs" chevron href="/profile/about" />
          <Row icon="icShield" title="Privacy" sub="How we handle your data" chevron href="/profile/privacy" />
          <Row icon="icFile" title="Terms" sub="Terms of use" chevron href="/profile/terms" />
          <Row icon="icMail" title="Contact" sub="Reach the newsroom" chevron href="/profile/contact" />
        </Group>

        <Animated.View layout={LinearTransition.duration(260)}>
          <Pressable
            onPress={logOut}
            accessibilityRole="button"
            style={({ pressed }) => [styles.logout, pressed && styles.logoutPressed]}>
            <Txt f="mr700" s={15} c="#FFFFFF">
              Log out
            </Txt>
          </Pressable>
          <Txt f="dm400" s={11.5} lh={15} c={colors.muted} align="center" style={styles.version}>
            Dinkum 1.4.0 · Published in Australia
          </Txt>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

function Section({ label }: { label: string }) {
  const { colors } = useTheme();
  return (
    <Animated.View layout={LinearTransition.duration(260)}>
      <Txt f="mr700" s={10.5} lh={14} ls={1.9} c={colors.muted} upper style={styles.section}>
        {label}
      </Txt>
    </Animated.View>
  );
}

function Group({ children }: { children: ReactNode }) {
  const { colors } = useTheme();
  return (
    <Animated.View
      layout={LinearTransition.duration(260)}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {children}
    </Animated.View>
  );
}

function Row({
  icon,
  title,
  sub,
  value,
  right,
  chevron,
  href,
  onPress,
  expanded,
  children,
}: {
  icon: IconName;
  title: string;
  sub: string;
  value?: string;
  right?: ReactNode;
  chevron?: boolean;
  href?: Href;
  onPress?: () => void;
  expanded?: boolean;
  children?: ReactNode;
}) {
  const { colors } = useTheme();
  const press = onPress ?? (href ? () => router.push(href) : undefined);
  return (
    <View style={[styles.row, { borderTopColor: colors.borderSoft }]}>
      <View style={styles.rowMain}>
        <Pressable
          onPress={press}
          accessibilityRole="button"
          accessibilityState={expanded === undefined ? undefined : { expanded }}
          style={({ pressed }) => [styles.rowPress, pressed && styles.rowPressed]}>
          <View style={[styles.iconCircle, { backgroundColor: colors.surface }]}>
            <Icon name={icon} color={colors.ink} />
          </View>
          <View style={styles.flex}>
            <Txt f="mr600" s={14.5} lh={20} c={colors.ink}>
              {title}
            </Txt>
            <Txt f="dm400" s={12} lh={16} c={colors.muted} style={styles.rowSub}>
              {sub}
            </Txt>
          </View>
          {value ? (
            <Txt f="dm400" s={12.5} c={colors.muted}>
              {value}
            </Txt>
          ) : null}
          {chevron ? <Icon name="chevronRight" color={colors.muted} /> : null}
        </Pressable>
        {right}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingBottom: 30,
  },
  pressed: {
    opacity: 0.8,
  },
  title: {
    marginTop: 20,
  },
  card: {
    marginHorizontal: 16.8,
    borderRadius: 30,
    borderWidth: 1,
    overflow: 'hidden',
  },
  userCard: {
    marginTop: 18.2,
    height: 85.6,
    paddingLeft: 16,
    paddingRight: 22,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  sub: {
    marginTop: 3,
  },
  section: {
    marginTop: 14,
    marginBottom: 8,
    marginLeft: 20.8,
  },
  row: {
    borderTopWidth: 1,
    marginTop: -1,
    paddingLeft: 16,
    paddingRight: 16,
  },
  rowPress: {
    flex: 1,
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowPressed: {
    opacity: 0.7,
  },
  rowMain: {
    height: 67.8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rowSub: {
    marginTop: 3,
  },
  modes: {
    marginLeft: 52,
    marginTop: -4,
    marginBottom: 18,
    flexDirection: 'row',
    gap: 8,
  },
  mode: {
    height: 35.2,
    borderRadius: 9,
    borderWidth: 1,
    paddingHorizontal: 13.8,
    justifyContent: 'center',
  },
  logout: {
    marginTop: 22,
    marginHorizontal: 16.8,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#EF422D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },
  version: {
    marginTop: 18,
  },
});
