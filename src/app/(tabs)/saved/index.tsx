import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';

import { Header } from '@/components/header';
import { Icon } from '@/components/icon';
import { Txt } from '@/components/txt';
import { getStory } from '@/data/stories';
import { useAppState } from '@/state/app-state';
import { useTheme } from '@/theme/theme';

export default function Saved() {
  const { colors } = useTheme();
  const { saved, removeSaved } = useAppState();
  const count = saved.length;

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <Header />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Txt f="nr800" s={27} lh={32} ls={-0.5} c={colors.ink} style={styles.title}>
          Saved
        </Txt>
        <Txt f="dm400" s={14} lh={18} c={colors.subtle} style={styles.count}>
          {count === 0 ? 'Nothing here yet' : `${count} ${count === 1 ? 'story' : 'stories'} on your list`}
        </Txt>

        <View style={styles.list}>
          {saved.map((id) => {
            const s = getStory(id);
            return (
              <Animated.View
                key={id}
                entering={FadeIn.duration(220)}
                exiting={FadeOut.duration(180)}
                layout={LinearTransition.duration(240)}>
                <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.borderSoft }]}>
                  <Pressable
                    onPress={() => router.push({ pathname: '/saved/story/[id]', params: { id } })}
                    accessibilityRole="button"
                    style={({ pressed }) => [styles.text, pressed && styles.pressed]}>
                    <Txt f="mr600" s={10} lh={14} ls={1.5} c={colors.red} upper>
                      {s.category}
                    </Txt>
                    <Txt f="nr500" s={17.5} lh={21.76} ls={-0.2} c={colors.ink} style={styles.headline}>
                      {s.headline}
                    </Txt>
                    <Txt f="dm400" s={12} lh={16} c={colors.subtle} style={styles.meta}>
                      {s.outlet} · {s.ago}
                    </Txt>
                  </Pressable>
                  <Pressable
                    onPress={() => removeSaved(id)}
                    hitSlop={14}
                    accessibilityRole="button"
                    accessibilityLabel={`Remove ${s.headline} from Saved`}
                    style={styles.mark}>
                    <Icon name="savedFilled" color={colors.red} />
                  </Pressable>
                </View>
              </Animated.View>
            );
          })}
        </View>

        {count === 0 ? (
          <Animated.View entering={FadeIn.duration(220)}>
            <Txt f="dm400" s={14} lh={22} c={colors.muted} style={styles.empty}>
              Nothing saved yet. Tap the bookmark on any story to keep it here.
            </Txt>
          </Animated.View>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    paddingBottom: 40,
  },
  title: {
    marginTop: 25,
    marginLeft: 20.8,
  },
  count: {
    marginTop: 3,
    marginLeft: 21,
  },
  list: {
    marginTop: 15,
  },
  row: {
    marginHorizontal: 2.4,
    paddingTop: 24,
    paddingBottom: 22,
    paddingLeft: 25.2,
    paddingRight: 28,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  pressed: {
    opacity: 0.75,
  },
  text: {
    flex: 1,
    paddingRight: 16,
  },
  headline: {
    marginTop: 7,
  },
  meta: {
    marginTop: 8,
  },
  mark: {
    marginTop: 2,
  },
  empty: {
    marginTop: 30,
    marginHorizontal: 21,
  },
});
