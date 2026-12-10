import { router, type Href } from 'expo-router';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { Txt } from '@/components/txt';
import { FormIntro, PrimaryButton, SmallChevron, SubPage, useFormColors } from '@/components/ui';

const DESKS: { label: string; email: string; note: string; href: Href }[] = [
  { label: 'Newsroom tips', email: 'tips@dinkum.com.au', note: 'Confidential. We read everything.', href: '/profile/tips' },
  {
    label: 'Corrections',
    email: 'corrections@dinkum.com.au',
    note: 'We publish every correction in full.',
    href: '/profile/corrections',
  },
  {
    label: 'Advertising',
    email: 'partners@dinkum.com.au',
    note: 'Sponsorship and brand enquiries.',
    href: '/profile/advertising',
  },
  { label: 'Support', email: 'help@dinkum.com.au', note: 'Accounts, billing, app problems.', href: '/profile/support' },
];

export default function Contact() {
  const c = useFormColors();
  return (
    <SubPage title="Contact">
      <FormIntro
        light
        title="Tell us what we got wrong, or what we missed."
        body="A duty editor reads every message between 6am and 10pm AEST."
      />
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.line }]}>
        {DESKS.map((d, i) => (
          <Pressable
            key={d.label}
            onPress={() => router.push(d.href)}
            accessibilityRole="button"
            accessibilityLabel={`${d.label}, ${d.email}`}
            style={({ pressed }) => [
              styles.row,
              i > 0 && { borderTopWidth: 0.8, borderTopColor: c.line },
              pressed && styles.pressed,
            ]}>
            <View style={styles.chev}>
              <SmallChevron color={c.mut} />
            </View>
            <Txt f="mr700" s={12} lh={16} ls={0.4} c={c.mut} upper>
              {d.label}
            </Txt>
            <Txt f="mr600" s={14.5} lh={20} c={c.ink} style={styles.email}>
              {d.email}
            </Txt>
            <Txt f="dm400" s={12} lh={16} c={c.mut} style={styles.note}>
              {d.note}
            </Txt>
          </Pressable>
        ))}
      </View>
      <PrimaryButton
        label="Email the newsroom"
        onPress={() => Linking.openURL('mailto:tips@dinkum.com.au').catch(() => {})}
        style={styles.btn}
      />
      <View style={[styles.office, { borderTopColor: c.line }]}>
        <Txt f="mr700" s={10.5} lh={14} ls={1.5} c={c.mut} upper>
          Registered office
        </Txt>
        <Txt f="dm400" s={14} lh={22.4} c="rgba(142,133,116,0.82)" style={styles.address}>
          {'Dinkum Media Pty Ltd\nLevel 4, 129 Collins Street\nMelbourne VIC 3000'}
        </Txt>
      </View>
    </SubPage>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 22,
    marginHorizontal: 16,
    borderRadius: 14,
    borderWidth: 0.8,
    overflow: 'hidden',
  },
  row: {
    height: 90.8,
    paddingHorizontal: 16,
    paddingTop: 15.8,
  },
  pressed: {
    opacity: 0.6,
  },
  chev: {
    position: 'absolute',
    right: 16,
    top: 37,
  },
  email: {
    marginTop: 5,
  },
  note: {
    marginTop: 3,
  },
  btn: {
    marginTop: 20,
    marginHorizontal: 16,
  },
  office: {
    marginTop: 22,
    marginHorizontal: 20,
    borderTopWidth: 0.8,
    paddingTop: 20.8,
  },
  address: {
    marginTop: 9,
  },
});
