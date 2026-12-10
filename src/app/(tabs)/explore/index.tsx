import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Header } from '@/components/header';
import { Icon } from '@/components/icon';
import { Txt } from '@/components/txt';
import { BREAKING, LATEST, NEWSROOMS, TOPIC_CHIPS, featuredFor, type ExploreItem, type TopicChip } from '@/data/explore';
import { STORIES } from '@/data/stories';
import { useTheme } from '@/theme/theme';

function openStory(id: string) {
  router.push({ pathname: '/explore/story/[id]', params: { id } });
}

export default function Explore() {
  const { colors, isDark } = useTheme();
  const [room, setRoom] = useState('all');
  const [chip, setChip] = useState<TopicChip>('Trending');
  const featured = featuredFor(chip);
  const ink = colors.ink;
  const cardBorder = isDark ? 'rgba(185,175,160,0.13)' : 'rgba(10,10,10,0.14)';
  const roomLabel = room === 'all' ? 'All Australian newsrooms' : `${NEWSROOMS.find((r) => r.id === room)?.label} newsroom`;

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <Header statePicker />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Search */}
        <View style={styles.searchRow}>
          <Pressable
            onPress={() => router.push('/explore/search')}
            accessibilityRole="search"
            accessibilityLabel="Search Dinkum"
            style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Icon name="icSearch" color={ink} />
            <Txt f="dm400" s={14.5} c={isDark ? ink : '#000000'} style={styles.searchText}>
              Search Dinkum
            </Txt>
          </Pressable>
          <Pressable
            onPress={() => router.push('/explore/search')}
            accessibilityRole="button"
            accessibilityLabel="Voice search"
            style={[styles.mic, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Icon name="icMic" color={ink} />
          </Pressable>
        </View>

        {/* Newsrooms */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.rooms}
          style={styles.roomsScroll}>
          {NEWSROOMS.map((r) => {
            const on = r.id === room;
            return (
              <Pressable
                key={r.id}
                onPress={() => setRoom(r.id)}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                accessibilityLabel={r.label}
                style={styles.room}>
                <View style={[styles.ring, on && { borderColor: colors.red }]}>
                  {r.logo ? (
                    <Image source={r.logo} style={styles.logo} contentFit="contain" />
                  ) : r.id === 'all' ? (
                    <View
                      style={[
                        styles.logoCircle,
                        { backgroundColor: colors.surface, borderColor: isDark ? 'rgba(185,175,160,0.16)' : 'rgba(16,24,39,0.12)' },
                      ]}>
                      <Txt f="mr800" s={11} c={colors.red}>
                        ALL
                      </Txt>
                    </View>
                  ) : (
                    <View style={[styles.logoCircle, { backgroundColor: '#242424', borderColor: 'rgba(185,175,160,0.16)' }]}>
                      <Txt f="mr800" s={11} c="#F4EDE0">
                        •••
                      </Txt>
                    </View>
                  )}
                </View>
                <Txt
                  f={on ? 'mr700' : 'mr500'}
                  s={10.5}
                  lh={14}
                  c={on ? colors.red : ink}
                  style={styles.roomLabel}
                  numberOfLines={1}>
                  {r.label}
                </Txt>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.roomsHead}>
          <Txt f="mr700" s={10.5} lh={14} ls={1.9} c={ink} upper>
            {roomLabel}
          </Txt>
          <Txt f="dm400" s={11.5} c={ink}>
            {STORIES.length} stories
          </Txt>
        </View>

        {/* Topic chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {TOPIC_CHIPS.map((c) => {
            const on = c === chip;
            return (
              <Pressable
                key={c}
                onPress={() => setChip(c)}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                style={[
                  styles.chip,
                  on
                    ? { backgroundColor: colors.red, borderColor: colors.red }
                    : { backgroundColor: colors.surface, borderColor: colors.border },
                ]}>
                <Txt f="mr600" s={12.5} lh={17} c={on ? '#FFFFFF' : ink}>
                  {c}
                </Txt>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Featured */}
        <Txt f="nr500" s={22} lh={22} ls={-0.3} c={ink} style={styles.sectionTitle}>
          Featured News
        </Txt>
        <Animated.View key={chip} entering={FadeIn.duration(200)}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featured}
            snapToInterval={306}
            decelerationRate="fast">
            {featured.map((it) => (
              <FeaturedCard key={it.story.id + it.category} item={it} border={cardBorder} />
            ))}
          </ScrollView>
        </Animated.View>

        {/* Breaking */}
        {chip === 'Trending' ? (
          <>
            <View style={styles.breakingHead}>
              <Txt f="nr500" s={22} lh={22} ls={-0.3} c={ink}>
                Breaking News
              </Txt>
              <Pressable onPress={() => router.navigate('/home')} hitSlop={8} accessibilityRole="button">
                <Txt f="mr600" s={12.5} c={colors.red}>
                  View more
                </Txt>
              </Pressable>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.breaking}>
              {BREAKING.map((it) => (
                <Pressable
                  key={it.story.id}
                  onPress={() => openStory(it.story.id)}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.bCard, pressed && styles.pressed]}>
                  <Image source={it.image} style={styles.bImage} contentFit="cover" transition={150} />
                  <View style={styles.bMeta}>
                    <Txt f="mr700" s={10} lh={14} ls={1.2} c={colors.red} upper>
                      {it.category}
                    </Txt>
                    <Txt f="dm400" s={11} lh={14} c={ink}>
                      {it.ago}
                    </Txt>
                  </View>
                  <Txt f="nr600" s={16} lh={20.16} c={ink} style={styles.bTitle} numberOfLines={3}>
                    {it.story.headline}
                  </Txt>
                  <Outlet name={it.outlet} size={11} style={styles.bOutlet} />
                </Pressable>
              ))}
            </ScrollView>
          </>
        ) : null}

        {/* Latest */}
        <View style={styles.latestHead}>
          <Txt f="nr500" s={22} lh={22} ls={-0.3} c={ink}>
            Latest news
          </Txt>
          <Txt f="mr600" s={11} lh={15} ls={1.2} c={ink} upper>
            60-word briefs
          </Txt>
        </View>
        {LATEST.map((it, i) => (
          <Pressable
            key={it.story.id}
            onPress={() => openStory(it.story.id)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.lRow, i > 0 && styles.lRowGap, pressed && styles.pressed]}>
            <Image source={it.image} style={styles.lImage} contentFit="cover" transition={150} />
            <View style={styles.lText}>
              <View style={styles.lMeta}>
                <Txt f="mr700" s={9.5} lh={13} ls={1.2} c={colors.red} upper>
                  {it.category}
                </Txt>
                <Txt f="dm400" s={11} lh={14} c={isDark ? ink : '#000000'} style={styles.lAgo}>
                  {it.ago}
                </Txt>
              </View>
              <Txt f="nr600" s={16} lh={20.32} c={ink} style={styles.lTitle}>
                {it.story.headline}
              </Txt>
              <Txt f="mr600" s={11} lh={15} c={ink} style={styles.lOutlet}>
                {it.outlet}
              </Txt>
            </View>
          </Pressable>
        ))}

        <Txt f="dm400" s={12} lh={16} c={isDark ? colors.subtle : '#000000'} style={styles.footer}>
          Dinkum publishes six times a day, seven days a week.
        </Txt>
      </ScrollView>
    </View>
  );
}

function Outlet({ name, size, style }: { name: string; size: number; style?: object }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.outlet, style]}>
      <View style={[styles.avatar, { backgroundColor: colors.surface }]}>
        <Txt f="mr800" s={8} c={colors.ink}>
          SMH
        </Txt>
      </View>
      <Txt f="mr600" s={size} c={colors.ink} style={styles.outletName} numberOfLines={1}>
        {name}
      </Txt>
    </View>
  );
}

function FeaturedCard({ item, border }: { item: ExploreItem; border: string }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={() => openStory(item.story.id)}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.fCard,
        { backgroundColor: colors.surface, borderColor: border },
        pressed && styles.pressed,
      ]}>
      <View style={styles.fImageWrap}>
        <Image source={item.image} style={styles.fImage} contentFit="cover" transition={150} />
        <View style={[styles.tag, styles.tagLeft]}>
          <Txt f="mr700" s={9.5} lh={13} ls={1.5} c="#1E1E1E" upper>
            {item.category}
          </Txt>
        </View>
        <View style={[styles.tag, styles.tagRight]}>
          <Icon name="icClockSm" color="#1E1E1E" />
          <Txt f="mr600" s={10} lh={14} c="#1E1E1E" style={styles.tagTime}>
            {item.ago}
          </Txt>
        </View>
      </View>
      <Txt f="nr500" s={18} lh={22.32} ls={-0.2} c={colors.ink} style={styles.fTitle} numberOfLines={2}>
        {item.story.headline}
      </Txt>
      <Outlet name={item.outlet} size={11.5} style={styles.fOutlet} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    paddingBottom: 36,
  },
  pressed: {
    opacity: 0.8,
  },
  searchRow: {
    marginTop: 20,
    marginHorizontal: 20,
    flexDirection: 'row',
    gap: 12,
  },
  search: {
    flex: 1,
    height: 46,
    borderRadius: 30,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 13,
  },
  searchText: {
    marginLeft: 8,
  },
  mic: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roomsScroll: {
    marginTop: 21,
  },
  rooms: {
    paddingLeft: 12,
    paddingRight: 8,
  },
  room: {
    width: 74,
    alignItems: 'center',
  },
  ring: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 41,
    height: 41,
  },
  logoCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roomLabel: {
    marginTop: 7,
  },
  roomsHead: {
    marginTop: 34,
    marginHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chips: {
    marginTop: 21,
    paddingHorizontal: 17.5,
    gap: 8.6,
  },
  chip: {
    height: 37.2,
    borderRadius: 9,
    borderWidth: 1,
    paddingHorizontal: 15,
    justifyContent: 'center',
  },
  sectionTitle: {
    marginTop: 26,
    marginLeft: 20,
  },
  featured: {
    paddingTop: 12,
    paddingHorizontal: 20,
    gap: 14,
  },
  fCard: {
    width: 292,
    height: 278,
    borderRadius: 30,
    borderWidth: 1,
    overflow: 'hidden',
  },
  fImageWrap: {
    height: 168,
    marginTop: 0.5,
  },
  fImage: {
    width: '100%',
    height: 168,
  },
  tag: {
    position: 'absolute',
    top: 12,
    height: 23.5,
    borderRadius: 6,
    backgroundColor: '#F4F2F0',
    paddingHorizontal: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagLeft: {
    left: 12,
  },
  tagRight: {
    right: 23.5,
  },
  tagTime: {
    marginLeft: 3,
  },
  fTitle: {
    marginTop: 13,
    marginLeft: 15,
    width: 252,
  },
  fOutlet: {
    position: 'absolute',
    left: 15,
    top: 238.5,
  },
  outlet: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outletName: {
    marginLeft: 8,
    flexShrink: 1,
  },
  breakingHead: {
    marginTop: 32,
    marginLeft: 20,
    marginRight: 25.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  breaking: {
    paddingTop: 12.6,
    paddingHorizontal: 20,
    gap: 14,
  },
  bCard: {
    width: 186,
  },
  bImage: {
    width: 186,
    height: 132,
    borderRadius: 14,
  },
  bMeta: {
    marginTop: 11,
    paddingRight: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bTitle: {
    marginTop: 7,
    width: 174,
    minHeight: 60.5,
  },
  bOutlet: {
    marginTop: 13.4,
  },
  latestHead: {
    marginTop: 27.4,
    marginHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lRow: {
    marginTop: 21.6,
    marginHorizontal: 20,
    flexDirection: 'row',
  },
  lRowGap: {
    marginTop: 32.8,
  },
  lImage: {
    width: 96,
    height: 72,
    borderRadius: 14,
  },
  lText: {
    flex: 1,
    marginLeft: 14,
  },
  lMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lAgo: {
    marginLeft: 17,
  },
  lTitle: {
    marginTop: 7,
  },
  lOutlet: {
    marginTop: 7,
  },
  footer: {
    marginTop: 42.8,
    marginHorizontal: 20,
  },
});
