import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';

import { Txt } from '@/components/txt';
import {
  Card,
  Chips,
  Field,
  FieldLabel,
  Note,
  PrimaryButton,
  SectionLabel,
  SmallChevron,
  SubPage,
  formStyles,
  useFormColors,
} from '@/components/ui';
import { useAppState } from '@/state/app-state';

const STATES = ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'NT', 'ACT'];

export default function Account() {
  const c = useFormColors();
  const { showToast } = useAppState();
  const [home, setHome] = useState('VIC');
  const [sheet, setSheet] = useState(false);

  const save = () => {
    showToast('Changes saved');
    router.back();
  };

  const remove = () => {
    setSheet(false);
    router.dismissAll();
    router.replace('/auth?mode=login');
  };

  return (
    <SubPage title="Account">
      <View style={[styles.who, { borderColor: c.line, backgroundColor: c.card }]}>
        <View style={[styles.av, { backgroundColor: c.chip, borderColor: c.chipLine }]}>
          <Txt f="mr700" s={19} c={c.ink}>
            EM
          </Txt>
        </View>
        <View>
          <Txt f="mr700" s={17} lh={22} c={c.ink}>
            Ellie Marsh
          </Txt>
          <Txt f="dm400" s={12} lh={17} c={c.mut}>
            Reader since March 2026
          </Txt>
          <Pressable hitSlop={8} style={styles.link} accessibilityRole="button">
            <Txt f="mr600" s={12.5} c={c.red}>
              Change photo
            </Txt>
          </Pressable>
        </View>
      </View>

      <Card>
        <Field label="Full name" defaultValue="Ellie Marsh" autoComplete="name" />
        <Field
          label="Email"
          defaultValue="ellie.marsh@example.com.au"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Field label="City" defaultValue="Melbourne" />
        <View style={styles.fld}>
          <FieldLabel>Home state</FieldLabel>
          <Chips options={STATES} selected={[home]} onToggle={setHome} />
        </View>
      </Card>

      <SectionLabel>Sign-in</SectionLabel>
      <Card pad="flush">
        <View style={styles.row}>
          <View>
            <Txt f="mr600" s={14.5} lh={20} c={c.ink}>
              Signed in with Apple
            </Txt>
            <Txt f="dm400" s={12} lh={17} c={c.mut} style={styles.small}>
              ellie.marsh@example.com.au
            </Txt>
          </View>
        </View>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.row, { borderTopWidth: 0.8, borderTopColor: c.line }, pressed && { opacity: 0.6 }]}>
          <View>
            <Txt f="mr600" s={14.5} lh={20} c={c.ink}>
              Change password
            </Txt>
            <Txt f="dm400" s={12} lh={17} c={c.mut} style={styles.small}>
              Last changed in March 2026
            </Txt>
          </View>
          <SmallChevron color={c.mut} />
        </Pressable>
      </Card>

      <PrimaryButton label="Save changes" onPress={save} style={formStyles.btn} />
      <PrimaryButton label="Delete account" variant="danger" onPress={() => setSheet(true)} style={styles.del} />
      <Note>Deleting your account removes your saved briefs and history within thirty days.</Note>

      <Modal visible={sheet} transparent animationType="none" onRequestClose={() => setSheet(false)} statusBarTranslucent>
        {sheet ? (
          <View style={styles.sheetRoot}>
            <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(150)} style={StyleSheet.absoluteFill}>
              <Pressable style={styles.backdrop} onPress={() => setSheet(false)} accessibilityLabel="Close" />
            </Animated.View>
            <Animated.View
              entering={SlideInDown.duration(280)}
              exiting={SlideOutDown.duration(200)}
              style={[styles.sheet, { backgroundColor: c.card }]}>
              <Txt f="nr500" s={21} lh={28} c={c.ink} align="center" style={styles.sheetTitle}>
                Delete your account?
              </Txt>
              <Txt f="dm400" s={13.5} lh={21} c={c.mut} align="center" style={styles.sheetBody}>
                This removes your saved briefs, reading history and settings. It cannot be undone.
              </Txt>
              <PrimaryButton label="Delete account" onPress={remove} style={styles.sheetBtn} />
              <PrimaryButton label="Keep my account" variant="ghost" onPress={() => setSheet(false)} style={styles.sheetBtn} />
            </Animated.View>
          </View>
        ) : null}
      </Modal>
    </SubPage>
  );
}

const styles = StyleSheet.create({
  who: {
    marginTop: 22,
    marginHorizontal: 16,
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderWidth: 0.8,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  av: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  link: {
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  fld: {
    marginTop: 14,
  },
  row: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  small: {
    marginTop: 2,
  },
  del: {
    marginTop: 12,
    marginHorizontal: 16,
  },
  sheetRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  sheet: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingTop: 24,
    paddingBottom: 34,
  },
  sheetTitle: {
    marginHorizontal: 20,
  },
  sheetBody: {
    marginTop: 8,
    marginHorizontal: 24,
  },
  sheetBtn: {
    marginTop: 14,
    marginHorizontal: 16,
  },
});
