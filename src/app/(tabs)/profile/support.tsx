import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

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
  SectionLabel,
  SmallChevron,
  SubPage,
  ToggleRow,
  formStyles,
  useFormColors,
} from '@/components/ui';

const FAQ = [
  {
    q: 'I did not get my morning briefing',
    a: 'Check that notifications are on in Profile, then in your phone settings. Briefings go out at 7am in your state.',
  },
  {
    q: 'How do I change my state or topics?',
    a: 'Tap All Australia at the top of Home to pick a state, or go to Profile, Topics to choose your desks.',
  },
  { q: 'Moving to a new phone', a: 'Log in with the same account and your saved briefs and history come with you.' },
  {
    q: 'How do I delete my account?',
    a: 'Go to Profile, tap your name, then Delete account. Everything is removed within thirty days.',
  },
];

export default function Support() {
  const [topic, setTopic] = useState('App problem');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [device, setDevice] = useState(true);
  const [done, setDone] = useState(false);
  const c = useFormColors();

  const submit = () => {
    if (!message.trim()) return setError(true);
    setDone(true);
  };

  return (
    <SubPage title="Support">
      {done ? (
        <Animated.View entering={FadeIn.duration(250)}>
          <DoneState
            title="Message sent"
            body="We reply within one working day, usually much sooner."
            onBack={() => router.back()}
          />
        </Animated.View>
      ) : (
        <>
          <FormIntro
            title="How can we help?"
            body="Most answers are right here. If yours is not, send us a message and a real person will reply."
          />
          <SectionLabel>Common questions</SectionLabel>
          <Card pad="flush">
            {FAQ.map((f, i) => (
              <FaqItem key={f.q} q={f.q} a={f.a} first={i === 0} line={c.line} />
            ))}
          </Card>
          <SectionLabel>Still stuck?</SectionLabel>
          <Card>
            <View style={styles.fld}>
              <FieldLabel>Topic</FieldLabel>
              <Chips options={['Account', 'Billing', 'App problem', 'Other']} selected={[topic]} onToggle={setTopic} />
            </View>
            <Field
              label="Message"
              placeholder="Tell us what happened"
              multiline
              rows={4}
              value={message}
              error={error}
              onChangeText={(t) => {
                setMessage(t);
                if (t.trim()) setError(false);
              }}
            />
          </Card>
          <Card pad="pad">
            <ToggleRow
              title="Include device info"
              sub="Helps us fix app problems faster"
              value={device}
              onChange={setDevice}
            />
          </Card>
          <PrimaryButton label="Send message" onPress={submit} style={formStyles.btn} />
          <Note>Or write to help@dinkum.com.au</Note>
        </>
      )}
    </SubPage>
  );
}

function FaqItem({ q, a, first, line }: { q: string; a: string; first: boolean; line: string }) {
  const c = useFormColors();
  const [open, setOpen] = useState(false);
  const [h, setH] = useState(0);
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withTiming(open ? 1 : 0, { duration: 250 });
  }, [open, p]);
  const body = useAnimatedStyle(() => ({ height: p.value * h, opacity: p.value }));
  const chev = useAnimatedStyle(() => ({ transform: [{ rotate: `${p.value * 90}deg` }] }));

  return (
    <View style={!first && { borderTopWidth: 0.8, borderTopColor: line }}>
      <Pressable
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={styles.q}>
        <Txt f="mr600" s={14} lh={20} c={c.ink} style={styles.flex}>
          {q}
        </Txt>
        <Animated.View style={chev}>
          <SmallChevron color={c.mut} />
        </Animated.View>
      </Pressable>
      <Animated.View style={[styles.aWrap, body]}>
        <View style={styles.aMeasure} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
          <Txt f="dm400" s={13} lh={20} c={c.mut}>
            {a}
          </Txt>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  fld: {
    marginTop: 14,
  },
  q: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  aWrap: {
    overflow: 'hidden',
  },
  aMeasure: {
    position: 'absolute',
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});
