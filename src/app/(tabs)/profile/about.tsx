import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { InfoPage } from '@/components/info-page';
import { Txt } from '@/components/txt';
import { useTheme } from '@/theme/theme';

export default function About() {
  const { colors } = useTheme();
  return (
    <InfoPage
      title="About Dinkum"
      top={
        <View style={styles.brand}>
          <Icon name="logoMark" scale={1.6} />
          <Txt f="mr800" s={20} lh={27} ls={-0.4} c={colors.ink} style={styles.word}>
            Dinkum
          </Txt>
        </View>
      }
      lead="Australia in 60 words. A brief you can finish before the kettle boils."
      meta="Version 1.5 · September 2026"
      sections={[
        {
          heading: 'Why we exist',
          body: 'Australians read more news than ever and finish less of it. Dinkum was built for the gap in between: eight briefs a day, each one written to sixty words, each one enough to hold a conversation about what happened.',
        },
        {
          heading: 'How a brief is made',
          body: 'Every brief is written by a journalist from the original reporting, not generated from a headline. Two editors sign off before it publishes, and the outlet that broke the story is credited on every card.',
        },
        {
          heading: 'What we will not do',
          body: 'No infinite scroll, no outrage metrics, no notification unless something has genuinely happened. The app is finished when the briefing is finished — that is the point of it.',
        },
        {
          heading: 'Who we are',
          body: 'A team of eleven in Melbourne and Sydney: seven journalists, two editors, two engineers. We are independently owned and we publish our funding sources each financial year.',
        },
      ]}
      callout={{
        heading: 'Editorial independence',
        body: 'No advertiser, investor or political party has any say over what appears in a Dinkum brief. If that ever changes, this page changes first.',
      }}
    />
  );
}

const styles = StyleSheet.create({
  brand: {
    marginTop: 23,
    marginLeft: 21.5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  word: {
    marginLeft: 13,
  },
});
