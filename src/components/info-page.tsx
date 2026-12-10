import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme/theme';

import { Txt } from './txt';
import { SubPage } from './ui';

export type InfoSection = { heading: string; body: string };

/** About / Privacy / Terms: serif intro, red section labels, cream callout at the end. */
export function InfoPage({
  title,
  lead,
  meta,
  sections,
  callout,
  top,
}: {
  title: string;
  lead: string;
  meta: string;
  sections: InfoSection[];
  callout: InfoSection;
  top?: ReactNode;
}) {
  const { colors, isDark } = useTheme();
  return (
    <SubPage title={title}>
      {top}
      <View style={[styles.rule, { marginTop: top ? 16 : 26 }]} />
      <Txt f="nr400" s={21} lh={28.56} ls={-0.3} c={colors.ink} style={styles.lead}>
        {lead}
      </Txt>
      <Txt f="mr600" s={11} lh={15} ls={1.2} c={colors.muted} upper style={styles.meta}>
        {meta}
      </Txt>
      {sections.map((s) => (
        <View key={s.heading} style={styles.section}>
          <Txt f="mr700" s={10.5} lh={14} ls={1.4} c={colors.red} upper>
            {s.heading}
          </Txt>
          <Txt f="dm400" s={14.5} lh={23.49} ls={0.2} c={colors.ink} style={styles.body}>
            {s.body}
          </Txt>
        </View>
      ))}
      <Callout title={callout.heading} body={callout.body} dark={isDark} />
    </SubPage>
  );
}

export function Callout({ title, body, dark }: { title: string; body: string; dark?: boolean }) {
  return (
    <View style={[styles.callout, dark && { backgroundColor: '#242424' }]}>
      <Txt f="mr700" s={12.5} lh={17} c={dark ? '#F4EDE0' : '#101827'}>
        {title}
      </Txt>
      <Txt
        f="dm400"
        s={12.5}
        lh={19.38}
        c={dark ? 'rgba(244,237,224,0.72)' : 'rgba(16,24,39,0.72)'}
        style={styles.calloutBody}>
        {body}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  rule: {
    marginLeft: 20.8,
    width: 34,
    height: 2,
    backgroundColor: '#EF422D',
  },
  lead: {
    marginTop: 16,
    marginHorizontal: 20.8,
  },
  meta: {
    marginTop: 14,
    marginHorizontal: 20.8,
  },
  section: {
    marginTop: 30,
    marginHorizontal: 20.8,
  },
  body: {
    marginTop: 9,
  },
  callout: {
    marginTop: 30,
    marginHorizontal: 20.8,
    borderRadius: 10,
    backgroundColor: '#F6EFE1',
    paddingTop: 16,
    paddingHorizontal: 18,
    paddingBottom: 18,
  },
  calloutBody: {
    marginTop: 5,
  },
});
