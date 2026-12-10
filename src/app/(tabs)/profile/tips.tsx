import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { Txt } from '@/components/txt';
import {
  Card,
  DoneState,
  Field,
  FieldLabel,
  FormIntro,
  Note,
  PrimaryButton,
  SubPage,
  ToggleRow,
  formStyles,
  useFormColors,
} from '@/components/ui';

export default function Tips() {
  const c = useFormColors();
  const [tip, setTip] = useState('');
  const [error, setError] = useState(false);
  const [file, setFile] = useState(false);
  const [anon, setAnon] = useState(true);
  const [done, setDone] = useState(false);

  const submit = () => {
    if (!tip.trim()) return setError(true);
    setDone(true);
  };

  return (
    <SubPage title="Newsroom tips">
      {done ? (
        <Animated.View entering={FadeIn.duration(250)}>
          <DoneState
            title="Tip received"
            body="A duty editor reads every tip. If we follow it up, we will be in touch."
            onBack={() => router.back()}
          />
        </Animated.View>
      ) : (
        <>
          <FormIntro
            title="Got a story Australia should hear?"
            body="Send it straight to the duty editor. We protect our sources and never publish your name without your permission."
          />
          <Card>
            <Field label="Your name" placeholder="Optional" autoComplete="name" />
            <Field
              label="Email or phone"
              placeholder="So we can reach you"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Field
              label="What is the tip?"
              placeholder="Tell us what happened, where and when"
              multiline
              rows={5}
              value={tip}
              error={error}
              onChangeText={(t) => {
                setTip(t);
                if (t.trim()) setError(false);
              }}
            />
            <View style={styles.fld}>
              <FieldLabel>Photos or documents</FieldLabel>
              <Pressable
                onPress={() => setFile(true)}
                accessibilityRole="button"
                style={[styles.upload, { borderColor: c.chipLine, borderStyle: file ? 'solid' : 'dashed' }]}>
                <Svg width={18} height={18} viewBox="0 0 18 18">
                  <Path
                    d="M9 12V3M5 7l4-4 4 4M3 12v2.5h12V12"
                    fill="none"
                    stroke={file ? c.ink : c.mut}
                    strokeWidth={1.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
                <Txt f="mr600" s={13} c={file ? c.ink : c.mut}>
                  {file ? 'harbour-photo.jpg added' : 'Add a file'}
                </Txt>
              </Pressable>
            </View>
          </Card>
          <Card pad="pad">
            <ToggleRow
              title="Keep me anonymous"
              sub="Only the duty editor sees your details"
              value={anon}
              onChange={setAnon}
            />
          </Card>
          <PrimaryButton label="Send tip" onPress={submit} style={formStyles.btn} />
          <Note>Prefer email? Write to tips@dinkum.com.au</Note>
        </>
      )}
    </SubPage>
  );
}

const styles = StyleSheet.create({
  fld: {
    marginTop: 14,
  },
  upload: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});
