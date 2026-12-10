import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { router, useLocalSearchParams, usePathname } from 'expo-router';
import { Platform, Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';

import { STORIES, getStory, type StoryBlock } from '@/data/stories';
import { useAppState } from '@/state/app-state';
import { useTheme } from '@/theme/theme';

import { Header } from './header';
import { Icon } from './icon';
import { Txt } from './txt';

/** Full story, shared by the Home, Explore and Saved stacks. */
export function StoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pathname = usePathname();
  const story = getStory(id);
  const { colors, isDark } = useTheme();
  const { isSaved, toggleSaved } = useAppState();
  const saved = isSaved(story.id);

  const ink = isDark ? '#F4EDE0' : '#1E1E1E';
  const head = isDark ? '#F4EDE0' : '#000000';
  const meta = '#8A8172';
  const base = pathname.replace(/\/story\/[^/]+$/, '');

  const blocks: StoryBlock[] =
    story.body ?? [
      { type: 'standfirst', text: story.brief.split('. ')[0] + '.' },
      { type: 'paragraph', text: story.brief },
    ];
  const more = STORIES.filter((s) => s.id !== story.id).slice(0, 2);

  const onSave = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleSaved(story.id);
  };
  const onShare = () => {
    Share.share({ title: story.headline, message: `${story.headline} — via Dinkum` }).catch(() => {});
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <Header statePicker />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
          accessibilityRole="button"
          accessibilityLabel="Back"
          hitSlop={6}
          style={styles.titleRow}>
          <View style={styles.backIcon}>
            <Icon name="chevronBack" color={ink} />
          </View>
          <Txt f="mr700" s={19} lh={26} c={ink}>
            Full Story
          </Txt>
        </Pressable>

        <View style={styles.labels}>
          {story.breaking ? (
            <>
              <View style={styles.dot} />
              <Txt f="mr700" s={11} lh={15} c="#EF422D" ls={1.4} upper>
                Breaking
              </Txt>
              <View style={[styles.divider, styles.dividerRed]} />
            </>
          ) : null}
          <Txt f="mr700" s={11} lh={15} c="#EF422D" ls={1.4} upper>
            {story.category}
          </Txt>
          <View style={styles.divider} />
          <Txt f="mr600" s={11} lh={15} c={meta} ls={1.2}>
            {story.state}
          </Txt>
        </View>

        <Txt f="nr600" s={31} lh={34.72} ls={-0.6} c={head} style={styles.headline}>
          {story.headline}
        </Txt>

        <View style={styles.meta}>
          <Txt f="mr400" s={12} c={meta}>
            {story.date}
          </Txt>
          <Txt f="dm400" s={12} c="#C4BAAA" style={styles.bullet}>
            •
          </Txt>
          <Txt f="mr400" s={12} c={meta}>
            {story.time}
          </Txt>
          <View style={styles.flex} />
          <View style={[styles.wordsPill, isDark && { borderColor: 'rgba(244,237,224,0.6)' }]}>
            <Txt f="mr700" s={9.5} c={isDark ? '#F4EDE0' : '#636363'} ls={1.2}>
              60 WORDS
            </Txt>
          </View>
        </View>

        <View style={styles.imageWrap}>
          <Image source={story.image} style={styles.image} contentFit="cover" transition={150} />
          <View style={styles.actions}>
            <Pressable
              onPress={onSave}
              accessibilityRole="button"
              accessibilityLabel={saved ? 'Remove from Saved' : 'Save story'}
              style={({ pressed }) => [styles.circle, pressed && styles.circlePressed]}>
              <Icon name={saved ? 'savedFilled' : 'bookmark'} color={saved ? '#EF422D' : '#1E1E1E'} />
            </Pressable>
            <Pressable
              onPress={onShare}
              accessibilityRole="button"
              accessibilityLabel="Share story"
              style={({ pressed }) => [styles.circle, pressed && styles.circlePressed]}>
              <Icon name="share" color="#1E1E1E" />
            </Pressable>
          </View>
        </View>

        <Txt f="dm400" s={15} lh={20} ls={0.35} c={head} style={styles.brief}>
          <Txt f="dm700" s={15} c={head}>
            {story.lead}
          </Txt>{' '}
          {story.brief}
        </Txt>

        <View style={styles.body}>
          {blocks.map((b, i) => {
            if (b.type === 'standfirst') {
              return (
                <Txt key={i} f="nr400" s={19} lh={28.5} c={ink} style={styles.block}>
                  {b.text}
                </Txt>
              );
            }
            if (b.type === 'quote') {
              return (
                <View key={i} style={[styles.block, styles.quote]}>
                  <Txt f="nr400" s={19} lh={27.55} c={ink} style={{ fontStyle: 'italic' }}>
                    {b.text}
                  </Txt>
                  <Txt f="mr600" s={11.5} lh={16} c="#8E8574" style={styles.attribution}>
                    {b.attribution}
                  </Txt>
                </View>
              );
            }
            return (
              <Txt key={i} f="dm400" s={15.5} lh={26.66} c={ink} style={styles.block}>
                {b.text}
              </Txt>
            );
          })}
        </View>

        {story.credit ? (
          <View style={[styles.credit, { borderTopColor: 'rgba(185,175,160,0.16)' }]}>
            <Txt f="dm400" s={12.5} lh={19.38} c="#8E8574">
              {story.credit}
            </Txt>
          </View>
        ) : null}

        <View style={[styles.correction, isDark && { backgroundColor: '#242424' }]}>
          <Txt f="mr700" s={10.5} lh={14} c="#EF422D" ls={1.4} upper>
            Correction policy
          </Txt>
          <Txt
            f="dm400"
            s={12.5}
            lh={20}
            c={isDark ? 'rgba(244,237,224,0.72)' : 'rgba(16,24,39,0.72)'}
            style={styles.correctionBody}>
            Spotted an error? Write to corrections@dinkum.com.au and we will publish a correction in full.
          </Txt>
        </View>

        <View style={styles.moreHead}>
          <Txt f="mr700" s={10.5} lh={14} c="#8E8574" ls={1.4} upper>
            More on this
          </Txt>
          <View style={styles.moreLine} />
        </View>
        {more.map((s) => (
          <Pressable
            key={s.id}
            onPress={() => router.push(`${base}/story/${s.id}` as never)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.moreRow, pressed && { opacity: 0.7 }]}>
            <View style={styles.flex}>
              <Txt f="mr700" s={9.5} lh={13} c="#EF422D" ls={1.2} upper>
                {s.category}
              </Txt>
              <Txt f="nr600" s={15.5} lh={20.77} c={ink} style={styles.moreTitle} numberOfLines={2}>
                {s.headline}
              </Txt>
              <Txt f="dm400" s={11.5} lh={15} c="#8E8574" style={styles.moreMeta}>
                {s.outlet} · {s.ago}
              </Txt>
            </View>
            <Image source={s.image} style={styles.moreThumb} contentFit="cover" />
          </Pressable>
        ))}
      </ScrollView>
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
    paddingBottom: 40,
  },
  titleRow: {
    marginTop: 20,
    height: 26,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  backIcon: {
    marginLeft: 25.5,
    width: 28,
  },
  labels: {
    marginTop: 26,
    marginLeft: 24.2,
    height: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EF422D',
    marginRight: 6,
  },
  divider: {
    width: 1,
    height: 12,
    marginHorizontal: 7.5,
    backgroundColor: 'rgba(185,175,160,0.45)',
  },
  dividerRed: {
    backgroundColor: 'rgba(239,66,45,0.35)',
  },
  headline: {
    marginTop: 12,
    marginHorizontal: 24.2,
  },
  meta: {
    marginTop: 14,
    marginLeft: 24.2,
    marginRight: 24,
    height: 22.6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bullet: {
    marginHorizontal: 8,
  },
  wordsPill: {
    height: 22.6,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#43403D',
    paddingHorizontal: 6.8,
    justifyContent: 'center',
  },
  imageWrap: {
    marginTop: 22,
    height: 213,
  },
  image: {
    width: '100%',
    height: 213,
  },
  actions: {
    position: 'absolute',
    right: 24,
    bottom: -24,
    flexDirection: 'row',
    gap: 10,
  },
  circle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 14px rgba(0,0,0,0.16)',
  },
  circlePressed: {
    transform: [{ scale: 0.94 }],
  },
  brief: {
    marginTop: 30,
    marginLeft: 24.2,
    marginRight: 42,
  },
  body: {
    marginTop: 22,
  },
  block: {
    marginTop: 18,
    marginHorizontal: 20.2,
  },
  quote: {
    borderLeftWidth: 2,
    borderLeftColor: '#EF422D',
    paddingLeft: 15.6,
    paddingVertical: 4,
  },
  attribution: {
    marginTop: 10,
  },
  credit: {
    marginTop: 22,
    marginHorizontal: 20,
    borderTopWidth: 1,
    paddingTop: 20,
  },
  correction: {
    marginTop: 24,
    marginHorizontal: 20.2,
    borderRadius: 10,
    backgroundColor: '#F6EFE1',
    paddingTop: 16,
    paddingHorizontal: 18,
    paddingBottom: 18,
  },
  correctionBody: {
    marginTop: 8,
  },
  moreHead: {
    marginTop: 40,
    marginHorizontal: 20.2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  moreLine: {
    flex: 1,
    height: 1,
    marginLeft: 8,
    backgroundColor: 'rgba(185,175,160,0.16)',
  },
  moreRow: {
    marginTop: 8,
    paddingVertical: 14,
    marginHorizontal: 20.2,
    flexDirection: 'row',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(185,175,160,0.13)',
  },
  moreTitle: {
    marginTop: 6,
  },
  moreMeta: {
    marginTop: 6,
  },
  moreThumb: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
});
