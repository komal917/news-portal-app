import { InfoPage } from '@/components/info-page';

export default function Terms() {
  return (
    <InfoPage
      title="Terms"
      lead="The short version: read what you like, do not republish it as your own."
      meta="Effective 1 July 2026"
      sections={[
        {
          heading: 'Using Dinkum',
          body: 'You may read, save and share briefs for personal use. You may not scrape the app, resell access, or republish briefs in full without written permission.',
        },
        {
          heading: 'Our content',
          body: 'Briefs, headlines and the Dinkum name are our copyright. Photographs are licensed from the credited photographer or agency and are not covered by that permission.',
        },
        {
          heading: 'Accuracy',
          body: 'We work hard to get every brief right and correct errors quickly. Dinkum is a summary service and is not a substitute for professional, legal or financial advice.',
        },
        {
          heading: 'Accounts',
          body: 'You are responsible for activity on your account. We may suspend accounts used to redistribute content at scale or to interfere with the service.',
        },
      ]}
      callout={{
        heading: 'Governing law',
        body: 'These terms are governed by the laws of Victoria, Australia. Nothing here limits your rights under Australian Consumer Law.',
      }}
    />
  );
}
