import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Txt } from '@/components/txt';
import { SubPage } from '@/components/ui';
import { useTheme } from '@/theme/theme';

const ITEMS = [
  { tag: 'Breaking', ago: '2 min', title: 'Reserve Bank holds the cash rate as households wait for relief', id: 'reserve-bank-holds', breaking: true },
  { tag: 'Just in', ago: '41 min', title: 'Markets react to the latest economic figures', id: 'iron-ore-asx' },
  { tag: 'Sport', ago: '1 hr', title: 'Australia advances to the next stage of qualifying', id: 'matildas-squad' },
  { tag: 'Environment', ago: '2 hr', title: 'Wetter spring forecast for the south-east', id: 'negative-dipole' },
];

export default function Notifications() {
  const { colors } = useTheme();
  return (
    <SubPage title="Notifications">
      {ITEMS.map((n) => (
        <Pressable
          key={n.id}
          onPress={() => router.push({ pathname: '/home/story/[id]', params: { id: n.id } })}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.row,
            { backgroundColor: colors.card, borderColor: colors.border },
            n.breaking && styles.rowBreaking,
            pressed && styles.pressed,
          ]}>
          <View style={styles.head}>
            {n.breaking ? <View style={styles.dot} /> : null}
            <Txt f="mr600" s={10} lh={14} ls={1.5} c={n.breaking ? colors.red : colors.ink} upper style={styles.flex}>
              {n.tag}
            </Txt>
            <Txt f="dm400" s={11.5} lh={15} c="#B9AFA0">
              {n.ago}
            </Txt>
          </View>
          <Txt f="nr600" s={16.5} lh={21.78} c={colors.ink} style={styles.title}>
            {n.title}
          </Txt>
        </Pressable>
      ))}
    </SubPage>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  row: {
    paddingTop: 20,
    paddingBottom: 22,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  rowBreaking: {
    paddingBottom: 20,
  },
  pressed: {
    opacity: 0.75,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EF422D',
    marginRight: 7,
  },
  title: {
    marginTop: 9,
  },
});
