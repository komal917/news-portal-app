import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Txt } from '@/components/txt';
import {
  Card,
  Chips,
  DoneState,
  Field,
  FieldLabel,
  FormIntro,
  Note,
  PrimaryButton,
  SubPage,
  formStyles,
  useFormColors,
} from '@/components/ui';

const STATS = [
  { n: '60', t: 'words per brief' },
  { n: '8', t: 'states and territories' },
  { n: '1', t: 'alert a day, at most' },
];

export default function Advertising() {
  const c = useFormColors();
  const [budget, setBudget] = useState('$5k to $20k');
  const [interest, setInterest] = useState<string[]>(['Sponsored briefs']);
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);

  const submit = () => {
    if (!/.+@.+\..+/.test(email.trim())) return setError(true);
    setDone(true);
  };

  return (
    <SubPage title="Advertising">
      {done ? (
        <Animated.View entering={FadeIn.duration(250)}>
          <DoneState
            title="Enquiry sent"
            body="Our partnerships team replies within two working days."
            onBack={() => router.back()}
          />
        </Animated.View>
      ) : (
        <>
          <FormIntro
            title="Reach Australians who read to the end."
            body="Sponsored briefs sit in the feed in the same 60-word format, clearly labelled. Tell us what you have in mind."
          />
          <View style={styles.stats}>
            {STATS.map((s) => (
              <View key={s.t} style={[styles.stat, { borderColor: c.line, backgroundColor: c.card }]}>
                <Txt f="nr600" s={26} lh={26} c={c.red}>
                  {s.n}
                </Txt>
                <Txt f="dm400" s={11.5} lh={15} c={c.mut} style={styles.statText}>
                  {s.t}
                </Txt>
              </View>
            ))}
          </View>
          <Card>
            <Field label="Company" placeholder="Brand or agency name" />
            <Field label="Your name" placeholder="Full name" autoComplete="name" />
            <Field
              label="Work email"
              placeholder="name@company.com.au"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              error={error}
              onChangeText={(t) => {
                setEmail(t);
                setError(false);
              }}
            />
            <View style={styles.fld}>
              <FieldLabel>Monthly budget</FieldLabel>
              <Chips options={['Under $5k', '$5k to $20k', '$20k+']} selected={[budget]} onToggle={setBudget} />
            </View>
            <View style={styles.fld}>
              <FieldLabel>Interested in</FieldLabel>
              <Chips
                options={['Sponsored briefs', 'State takeovers', 'Newsletter']}
                selected={interest}
                onToggle={(v) => setInterest((l) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]))}
              />
            </View>
            <Field label="Anything else?" placeholder="Dates, audience, goals" multiline rows={3} />
          </Card>
          <PrimaryButton label="Send enquiry" onPress={submit} style={formStyles.btn} />
          <Note>Or write to partners@dinkum.com.au</Note>
        </>
      )}
    </SubPage>
  );
}

const styles = StyleSheet.create({
  stats: {
    marginTop: 18,
    marginHorizontal: 16,
    flexDirection: 'row',
    gap: 8,
  },
  stat: {
    flex: 1,
    borderWidth: 0.8,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
  statText: {
    marginTop: 6,
  },
  fld: {
    marginTop: 14,
  },
});
