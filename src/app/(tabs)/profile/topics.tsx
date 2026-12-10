import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Txt } from '@/components/txt';
import { Card, Chips, FieldLabel, FormIntro, PrimaryButton, SubPage, formStyles, useFormColors } from '@/components/ui';
import { useAppState } from '@/state/app-state';

const DESKS = [
  'National',
  'Politics',
  'Business',
  'Sport',
  'Environment',
  'Technology',
  'Health',
  'Culture',
  'World',
  'Property',
  'Weather',
  'Education',
];

export default function Topics() {
  const c = useFormColors();
  const { topics, setTopics, showToast } = useAppState();
  const [picked, setPicked] = useState<string[]>(topics);

  const save = () => {
    setTopics(picked);
    showToast('Topics saved');
    router.back();
  };

  return (
    <SubPage title="Topics">
      <FormIntro
        title="Desks you follow"
        body="Pick what lands in your feed. Breaking news always comes through, whatever you choose."
      />
      <View style={styles.count}>
        <Txt f="mr700" s={15} c={c.red}>
          {picked.length}
        </Txt>
        <Txt f="dm400" s={13} lh={18} c={c.mut}>
          {' '}
          following
        </Txt>
      </View>
      <Card>
        <View style={styles.fld}>
          <FieldLabel>Pick your desks</FieldLabel>
          <Chips
            options={DESKS}
            selected={picked}
            onToggle={(v) => setPicked((l) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]))}
          />
        </View>
      </Card>
      <PrimaryButton label="Save topics" onPress={save} style={formStyles.btn} />
    </SubPage>
  );
}

const styles = StyleSheet.create({
  count: {
    marginTop: 14,
    marginHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  fld: {
    marginTop: 14,
  },
});
