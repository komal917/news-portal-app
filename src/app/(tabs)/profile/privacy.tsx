import { InfoPage } from '@/components/info-page';

export default function Privacy() {
  return (
    <InfoPage
      title="Privacy"
      lead="We collect the least we can get away with, and we do not sell any of it."
      meta="Last updated 12 August 2026"
      sections={[
        {
          heading: 'What we collect',
          body: 'An email address if you create an account, the topics and outlets you follow, and which briefs you have read so we do not show them twice. That is the whole list.',
        },
        {
          heading: 'Where it lives',
          body: 'Reading history and saved briefs stay on your device unless you turn on sync. Account data is stored in Sydney and never leaves Australia.',
        },
        {
          heading: 'What we never do',
          body: 'We do not sell or share personal information with advertisers, data brokers or political organisations. We do not use third-party trackers inside the app.',
        },
        {
          heading: 'Your choices',
          body: 'You can clear your reading history at any time from Profile, and deleting your account removes everything associated with it within thirty days.',
        },
      ]}
      callout={{
        heading: 'Questions about your data',
        body: 'Write to privacy@dinkum.com.au and a person — not a form — will answer within five business days.',
      }}
    />
  );
}
