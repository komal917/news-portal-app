import { Stack, router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { useHeaderTop } from '@/components/header';
import { Icon } from '@/components/icon';
import { Txt } from '@/components/txt';
import { TRENDING_SEARCHES } from '@/data/explore';
import { STORIES } from '@/data/stories';
import { fonts } from '@/theme/fonts';
import { useTheme } from '@/theme/theme';

export default function Search() {
  const { colors, isDark } = useTheme();
  const top = useHeaderTop();
  const [query, setQuery] = useState('');
  const ink = colors.ink;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const words = q.split(/\s+/);
    return STORIES.filter((s) => {
      const hay = `${s.headline} ${s.category} ${s.state} ${s.outlet} ${s.brief}`.toLowerCase();
      return words.some((w) => w.length > 2 && hay.includes(w)) || hay.includes(q);
    });
  }, [query]);

  const cancel = () => (router.canGoBack() ? router.back() : router.replace('/explore'));

  return (
    <View style={[styles.root, { backgroundColor: colors.bg, paddingTop: top + 64 }]}>
      <Stack.Screen options={{ animation: 'fade', animationDuration: 200 }} />
      <View style={styles.bar}>
        <View style={[styles.field, { backgroundColor: colors.surface, borderColor: 'rgba(124,115,100,0.20)' }]}>
          <Icon name="icSearch" color={isDark ? ink : '#000000'} />
          <TextInput
            autoFocus
            value={query}
            onChangeText={setQuery}
            placeholder="Search Dinkum"
            placeholderTextColor={isDark ? ink : '#000000'}
            selectionColor={colors.red}
            returnKeyType="search"
            style={[styles.input, { color: isDark ? ink : '#000000' }]}
          />
        </View>
        <Pressable onPress={cancel} hitSlop={10} accessibilityRole="button">
          <Txt f="dm400" s={14} c={colors.red}>
            Cancel
          </Txt>
        </Pressable>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" showsVerticalScrollIndicator={false}>
        <View style={styles.head}>
          <Txt f="mr600" s={10.5} lh={14} ls={1.9} c={ink} upper>
            {query.trim() ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'Trending today'}
          </Txt>
          <View style={styles.headLine} />
        </View>

        {query.trim()
          ? results.map((s) => (
              <Animated.View key={s.id} entering={FadeIn.duration(160)}>
                <Pressable
                  onPress={() => router.push({ pathname: '/explore/story/[id]', params: { id: s.id } })}
                  style={({ pressed }) => [styles.row, styles.resultRow, { borderColor: colors.borderSoft }, pressed && styles.pressed]}>
                  <View style={styles.flex}>
                    <Txt f="mr700" s={9.5} lh={13} ls={1.2} c={colors.red} upper>
                      {s.category}
                    </Txt>
                    <Txt f="nr600" s={16} lh={20.32} c={ink} style={styles.resultTitle}>
                      {s.headline}
                    </Txt>
                  </View>
                </Pressable>
              </Animated.View>
            ))
          : TRENDING_SEARCHES.map((t) => (
              <Pressable
                key={t.q}
                onPress={() => setQuery(t.q)}
                style={({ pressed }) => [styles.row, { borderColor: colors.borderSoft }, pressed && styles.pressed]}>
                <Txt f="dm400" s={15.5} lh={20} c={ink}>
                  {t.q}
                </Txt>
                <Txt f="dm400" s={11.5} c="#B9AFA0">
                  {t.n}
                </Txt>
              </Pressable>
            ))}

        {query.trim() && results.length === 0 ? (
          <Txt f="dm400" s={14} lh={22} c={colors.muted} style={styles.empty}>
            No briefs match “{query.trim()}”. Try another word.
          </Txt>
        ) : null}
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
  pressed: {
    opacity: 0.6,
  },
  bar: {
    marginLeft: 20,
    marginRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  field: {
    flex: 1,
    height: 46,
    borderRadius: 30,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 13,
  },
  input: {
    flex: 1,
    height: 46,
    marginLeft: 8,
    fontFamily: fonts.dm400,
    fontSize: 14.5,
  },
  head: {
    marginTop: 29,
    marginHorizontal: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headLine: {
    flex: 1,
    height: 1,
    marginLeft: 12,
    backgroundColor: 'rgba(185,175,160,0.22)',
  },
  row: {
    marginHorizontal: 2.4,
    height: 60.8,
    marginBottom: 3,
    paddingLeft: 19.4,
    paddingRight: 18.6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  resultRow: {
    height: undefined,
    paddingVertical: 16,
  },
  resultTitle: {
    marginTop: 5,
  },
  empty: {
    marginTop: 20,
    marginHorizontal: 20,
  },
});
