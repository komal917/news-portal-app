import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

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
} from '@/components/ui';

const KINDS = ['A fact', 'A name or title', 'A number', 'A quote', 'Something else'];

export default function Corrections() {
  const [kind, setKind] = useState('A fact');
  const [text, setText] = useState('');
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);

  const submit = () => {
    if (!text.trim()) return setError(true);
    setDone(true);
  };

  return (
    <SubPage title="Corrections">
      {done ? (
        <Animated.View entering={FadeIn.duration(250)}>
          <DoneState
            title="Thanks for flagging it"
            body="Two editors will check it. If we got it wrong, the correction appears on the brief."
            onBack={() => router.back()}
          />
        </Animated.View>
      ) : (
        <>
          <FormIntro
            title="Spotted something we got wrong?"
            body="Tell us what needs fixing. We publish every correction in full, usually within 24 hours."
          />
          <Card>
            <Field label="Which brief?" placeholder="Paste the headline or link" />
            <View style={{ marginTop: 14 }}>
              <FieldLabel>What is wrong?</FieldLabel>
              <Chips options={KINDS} selected={[kind]} onToggle={setKind} />
            </View>
            <Field
              label="The correct information"
              placeholder="What should it say?"
              multiline
              rows={4}
              value={text}
              error={error}
              onChangeText={(t) => {
                setText(t);
                if (t.trim()) setError(false);
              }}
            />
            <Field label="Source" placeholder="Optional link or document" autoCapitalize="none" />
            <Field
              label="Your email"
              placeholder="So we can tell you when it is fixed"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </Card>
          <PrimaryButton label="Submit correction" onPress={submit} style={formStyles.btn} />
          <Note>Corrections are reviewed by two editors before they go live.</Note>
        </>
      )}
    </SubPage>
  );
}
