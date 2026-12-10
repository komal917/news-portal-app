import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { memo, useCallback, useMemo, useState } from 'react';
import { FlatList, Platform, Pressable, Share, StyleSheet, View, type ListRenderItem } from 'react-native';

import { Header } from '@/components/header';
import { Icon } from '@/components/icon';
import { Txt } from '@/components/txt';
import { STORIES, type Story } from '@/data/stories';
import { useAppState } from '@/state/app-state';
import { useTheme } from '@/theme/theme';

/** Space between two cards while one slides over the other. */
const GAP = 9.6;

export default function Home() {
  const { colors } = useTheme();
  const { stateFilter } = useAppState();
  const [height, setHeight] = useState(0);

  const stories = useMemo(
    () => (stateFilter === 'All' ? STORIES : STORIES.filter((s) => s.state === stateFilter)),
    [stateFilter],
  );

  const renderItem: ListRenderItem<Story> = useCallback(
    ({ item }) => <NewsCard story={item} height={height} />,
    [height],
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.header }]}>
      <Header statePicker />
      <View
        style={[styles.feed, { backgroundColor: colors.feedBg }]}
        onLayout={(e) => setHeight(Math.round(e.nativeEvent.layout.height))}>
        {height > 0 && stories.length > 0 ? (
          <FlatList
            key={stateFilter}
            data={stories}
            keyExtractor={(s) => s.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            snapToInterval={height + GAP}
            snapToAlignment="start"
            decelerationRate="fast"
            disableIntervalMomentum
            ItemSeparatorComponent={Separator}
            getItemLayout={(_, index) => ({ length: height + GAP, offset: (height + GAP) * index, index })}
            initialNumToRender={2}
            windowSize={3}
          />
        ) : null}
        {height > 0 && stories.length === 0 ? (
          <View style={[styles.empty, { backgroundColor: '#FFFFFF' }]}>
            <Txt f="nr500" s={22} lh={28} c="#1E1E1E" align="center">
              No briefs from {stateFilter} yet.
            </Txt>
            <Txt f="dm400" s={13.5} lh={21} c="#8E8574" align="center" style={styles.emptyBody}>
              Pick another state from the menu above, or choose All Australia.
            </Txt>
          </View>
        ) : null}
      </View>
    </View>
  );
}

function Separator() {
  return <View style={{ height: GAP }} />;
}

const NewsCard = memo(function NewsCard({ story, height }: { story: Story; height: number }) {
  const { isSaved, toggleSaved } = useAppState();
  const saved = isSaved(story.id);

  const onSave = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleSaved(story.id);
  };

  const onShare = () => {
    Share.share({ title: story.headline, message: `${story.headline} — via Dinkum` }).catch(() => {});
  };

  const openStory = () => router.push({ pathname: '/home/story/[id]', params: { id: story.id } });

  return (
    <View style={[styles.card, { height }]}>
      <View style={styles.labels}>
        {story.breaking ? (
          <>
            <View style={styles.dot} />
            <Txt f="mr700" s={11} c="#EF422D" ls={1.4} upper style={styles.labelText}>
              Breaking
            </Txt>
            <View style={[styles.divider, styles.dividerRed]} />
          </>
        ) : null}
        <Txt f="mr700" s={11} c="#EF422D" ls={1.4} upper style={styles.labelText}>
          {story.category}
        </Txt>
        <View style={styles.divider} />
        <Txt f="mr600" s={11} c="#8A8172" ls={1.2} style={styles.labelText}>
          {story.state}
        </Txt>
      </View>

      <Txt f="nr600" s={31} lh={34.72} ls={-0.6} c="#1E1E1E" style={styles.headline} numberOfLines={3}>
        {story.headline}
      </Txt>

      <View style={styles.meta}>
        <Txt f="mr400" s={12} c="#8A8172">
          {story.date}
        </Txt>
        <Txt f="dm400" s={12} c="#C4BAAA" style={styles.bullet}>
          •
        </Txt>
        <Txt f="mr400" s={12} c="#8A8172">
          {story.time}
        </Txt>
        <View style={styles.flex} />
        <View style={styles.wordsPill}>
          <Txt f="mr700" s={9.5} c="#636363" ls={1.2}>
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

      <View style={styles.briefWrap}>
        <Txt f="dm400" s={15} lh={20} ls={0.35} c="#000000" align="justify" style={styles.brief}>
          <Txt f="dm700" s={15} c="#000000">
            {story.lead}
          </Txt>{' '}
          {story.brief}
        </Txt>
      </View>

      <View style={styles.bottom}>
        <View style={styles.swipe}>
          <Icon name="swipeUp" color="#6A6152" />
          <Txt f="mr700" s={9.5} c="#6A6152" ls={1.6} upper style={styles.swipeText}>
            Swipe up for next
          </Txt>
        </View>
        <Pressable
          onPress={openStory}
          accessibilityRole="button"
          style={({ pressed }) => [styles.readBtn, pressed && styles.readPressed]}>
          <Txt f="mr600" s={12} c="#FFFFFF">
            Read full story
          </Txt>
        </Pressable>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  feed: {
    flex: 1,
    overflow: 'hidden',
  },
  flex: {
    flex: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  labels: {
    marginTop: 26,
    marginLeft: 24,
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
  labelText: {
    lineHeight: 15,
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
    marginTop: 10,
    marginLeft: 24,
    marginRight: 24,
  },
  meta: {
    marginTop: 12.8,
    marginLeft: 24,
    marginRight: 25.4,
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
    marginTop: 12.8,
    height: 213,
  },
  image: {
    width: '100%',
    height: 213,
  },
  actions: {
    position: 'absolute',
    right: 21,
    bottom: -24.4,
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
  briefWrap: {
    flex: 1,
    marginTop: 36,
    marginLeft: 24.2,
    marginRight: 43,
    overflow: 'hidden',
  },
  brief: {},
  bottom: {
    height: 59,
    paddingBottom: 10,
    paddingLeft: 32,
    paddingRight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  swipe: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  swipeText: {
    marginLeft: 9,
  },
  readBtn: {
    width: 131,
    height: 39,
    borderRadius: 30,
    backgroundColor: '#EF422D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  readPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.97 }],
  },
  empty: {
    flex: 1,
    paddingHorizontal: 40,
    justifyContent: 'center',
  },
  emptyBody: {
    marginTop: 10,
  },
});
