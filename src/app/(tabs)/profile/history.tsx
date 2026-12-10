import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Txt } from '@/components/txt';
import { SubPage } from '@/components/ui';
import { getStory } from '@/data/stories';
import { useTheme } from '@/theme/theme';

const DAYS = [
  {
    day: 'Today',
    count: '8 briefs this week',
    items: [
      { id: 'reserve-bank-holds', time: '7:12 am' },
      { id: 'senate-energy-bill', time: '7:09 am' },
      { id: 'iron-ore-asx', time: 'Yesterday, 9:41 pm' },
    ],
  },
  {
    day: 'Yesterday',
    items: [
      { id: 'negative-dipole', time: '8:20 pm' },
      { id: 'housing-measures', time: '1:15 pm' },
      { id: 'iron-ore-asx', time: 'Yesterday, 9:41 pm' },
    ],
  },
];

export default function History() {
  const { colors } = useTheme();
  return (
    <SubPage title="Reading History" contentStyle={styles.content}>
      {DAYS.map((d, di) => (
        <View key={d.day}>
          <View style={[styles.dayHead, di > 0 && styles.dayGap]}>
            <Txt f="mr700" s={12.5} lh={17} c={colors.ink}>
              {d.day}
            </Txt>
            {d.count ? (
              <Txt f="mr700" s={10.5} lh={14} ls={1.2} c={colors.muted} upper>
                {d.count}
              </Txt>
            ) : null}
          </View>
          {d.items.map((it, i) => {
            const s = getStory(it.id);
            return (
              <Pressable
                key={`${it.id}-${i}`}
                onPress={() => router.push({ pathname: '/home/story/[id]', params: { id: s.id } })}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.row,
                  { backgroundColor: colors.card, borderColor: colors.border },
                  pressed && styles.pressed,
                ]}>
                <View style={styles.text}>
                  <View style={styles.meta}>
                    <Txt f="mr700" s={9.5} lh={13} ls={1.2} c={colors.red} upper>
                      {s.category}
                    </Txt>
                    <View style={[styles.dot, { backgroundColor: colors.muted }]} />
                    <Txt f="dm400" s={11} lh={14} c={colors.muted}>
                      {it.time}
                    </Txt>
                  </View>
                  <Txt f="nr600" s={15.5} lh={20.77} c={colors.ink} style={styles.title} numberOfLines={2}>
                    {s.headline}
                  </Txt>
                  <Txt f="dm400" s={11.5} lh={15} c={colors.muted} style={styles.outlet}>
                    {s.outlet}
                  </Txt>
                </View>
                <Image source={s.image} style={styles.thumb} contentFit="cover" />
              </Pressable>
            );
          })}
        </View>
      ))}
    </SubPage>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 0,
  },
  dayHead: {
    marginTop: 8,
    marginLeft: 27.9,
    marginRight: 20,
    height: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dayGap: {
    marginTop: 23,
  },
  row: {
    height: 111.8,
    paddingTop: 14,
    paddingLeft: 20,
    paddingRight: 20,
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
    paddingRight: 12,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    marginHorizontal: 7,
  },
  title: {
    marginTop: 6,
  },
  outlet: {
    marginTop: 6,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
});
