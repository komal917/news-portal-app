export type Category =
  | 'National'
  | 'Business'
  | 'Politics'
  | 'Sport'
  | 'Environment'
  | 'Technology'
  | 'Culture';

export type AustralianState =
  | 'NSW'
  | 'Victoria'
  | 'Queensland'
  | 'WA'
  | 'SA'
  | 'Tasmania'
  | 'ACT'
  | 'NT';

export type StoryBlock =
  | { type: 'standfirst'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'quote'; text: string; attribution: string };

export type Story = {
  id: string;
  category: Category;
  state: AustralianState;
  breaking?: boolean;
  headline: string;
  date: string;
  time: string;
  outlet: string;
  outletInitials: string;
  byline: string;
  ago: string;
  /** Location lead shown in bold before the brief, e.g. "NSW:". */
  lead: string;
  brief: string;
  image: number;
  body?: StoryBlock[];
  credit?: string;
};

export const STORIES: Story[] = [
  {
    id: 'reserve-bank-holds',
    category: 'National',
    state: 'NSW',
    breaking: true,
    headline: 'Reserve Bank holds the cash rate as households wait for relief',
    date: '3 September 2026',
    time: '7:58 AM AEST',
    outlet: 'Dinkum Desk',
    outletInitials: 'DD',
    byline: 'Rachel Kinsella · Economy',
    ago: '2 min ago',
    lead: 'NSW:',
    brief:
      'The Reserve Bank has left the cash rate unchanged, ending speculation of an early cut and leaving mortgage holders waiting until at least November for relief. The board said inflation was easing more slowly than hoped in services and rents. Treasury expects household spending to stay soft through spring as savings buffers thin across the east coast.',
    image: require('../../assets/images/stories/reserve-bank.webp'),
    body: [
      {
        type: 'standfirst',
        text: 'The board held the cash rate for a third consecutive meeting, but the language in its statement shifted in a way economists say matters more than the decision itself.',
      },
      {
        type: 'paragraph',
        text: 'The Reserve Bank left the cash rate unchanged this morning, a decision widely expected across the market, but removed a line about being prepared to tighten further if required — wording that had appeared in every statement since March.',
      },
      {
        type: 'paragraph',
        text: 'Governor Michele Bullock told reporters the board wanted to see two more quarters of inflation data before moving, and rejected the suggestion that a cut had been discussed in any detail at this meeting.',
      },
      {
        type: 'paragraph',
        text: 'Underlying inflation is now running at 2.9 per cent, inside the target band for the first time in three years, while the unemployment rate has drifted up ten basis points since June.',
      },
      {
        type: 'quote',
        text: 'We are close to the point where the debate stops being about how high and starts being about how long.',
        attribution: 'Michele Bullock, Reserve Bank governor',
      },
      {
        type: 'paragraph',
        text: 'Three of the four major banks now have a cut pencilled in for the first quarter of next year, with one holding out for May. Money markets moved to price a February cut at better than even odds within minutes of the statement.',
      },
      {
        type: 'paragraph',
        text: 'For households, the practical effect is another quarter of the same. Roughly a third of mortgage holders who fixed during the pandemic have now rolled onto variable rates at close to double their old repayments.',
      },
    ],
    credit: 'Reported by Dinkum Desk. Dinkum brief written by Rachel Kinsella.',
  },
  {
    id: 'housing-measures',
    category: 'National',
    state: 'Victoria',
    headline: 'New housing measures announced across Australia',
    date: '3 September 2026',
    time: '7:58 AM AEST',
    outlet: 'ABC News',
    outletInitials: 'AN',
    byline: 'Tom Kelleher · National',
    ago: '24 min ago',
    lead: 'Victoria:',
    brief:
      'The federal government has announced a package aimed at easing pressure on housing affordability, with changes expected to affect buyers, renters and developers. Ministers say the measures are designed to increase supply while making it easier for Australians to enter the market. States will administer the scheme, with the first approvals expected before Christmas.',
    image: require('../../assets/images/stories/housing.webp'),
    credit: 'Reported by ABC News. Dinkum brief written by Tom Kelleher.',
  },
  {
    id: 'iron-ore-asx',
    category: 'Business',
    state: 'NSW',
    headline: 'Iron ore lifts the ASX as miners lead a cautious rally',
    date: '3 September 2026',
    time: '7:41 AM AEST',
    outlet: 'Sydney Morning Herald',
    outletInitials: 'SM',
    byline: 'Priya Raman · Markets',
    ago: '41 min ago',
    lead: 'NSW:',
    brief:
      'The ASX 200 closed higher, with the major miners doing most of the lifting after iron ore steadied above expectations in overnight trade. Banks were flat and retail slipped as investors waited for household spending figures. Analysts described the session as cautious rather than confident, with volumes below the August average.',
    image: require('../../assets/images/stories/iron-ore.webp'),
    credit: 'Reported by the Sydney Morning Herald. Dinkum brief written by Priya Raman.',
  },
  {
    id: 'senate-energy-bill',
    category: 'Politics',
    state: 'ACT',
    headline: 'Senate crossbench signals support for the energy bill',
    date: '3 September 2026',
    time: '7:10 AM AEST',
    outlet: 'Guardian Australia',
    outletInitials: 'GA',
    byline: 'Angus Reid · Canberra',
    ago: '1 hr ago',
    lead: 'ACT:',
    brief:
      'Two crossbench senators have indicated they will back the government energy bill if transmission funding for regional communities is guaranteed in writing. Negotiations continued late in Canberra, with a vote expected this week. The opposition maintains the scheme will raise costs before it lowers them, and has asked for modelling to be released.',
    image: require('../../assets/images/stories/senate.webp'),
    credit: 'Reported by Guardian Australia. Dinkum brief written by Angus Reid.',
  },
  {
    id: 'matildas-squad',
    category: 'Sport',
    state: 'WA',
    headline: 'Matildas name a young squad for the Asian Cup qualifiers',
    date: '3 September 2026',
    time: '6:55 AM AEST',
    outlet: 'SBS',
    outletInitials: 'S',
    byline: 'Mei Tanaka · Sport',
    ago: '1 hr ago',
    lead: 'WA:',
    brief:
      'The Matildas have named three uncapped players in a 23-player squad for next month qualifiers, with two senior defenders rested after a long European season. The coach said the window was the right time to test depth before a congested year. Matches will be played in Perth and Newcastle, with tickets released on Friday.',
    image: require('../../assets/images/stories/matildas.webp'),
    credit: 'Reported by SBS. Dinkum brief written by Mei Tanaka.',
  },
  {
    id: 'negative-dipole',
    category: 'Environment',
    state: 'Victoria',
    headline: 'Bureau declares a negative dipole, wetter spring likely in the south-east',
    date: '3 September 2026',
    time: '6:20 AM AEST',
    outlet: 'The Age',
    outletInitials: 'TA',
    byline: 'Sarah O’Dea · Environment',
    ago: '2 hr ago',
    lead: 'Victoria:',
    brief:
      'The Bureau of Meteorology has declared a negative Indian Ocean Dipole, raising the odds of above-average spring rainfall across the south-east. Forecasters warned catchments in Victoria and southern New South Wales are already wet, which increases flood risk in October. Farmers welcomed the outlook after a dry finish to winter in the Riverina.',
    image: require('../../assets/images/stories/bureau.webp'),
    credit: 'Reported by The Age. Dinkum brief written by Sarah O’Dea.',
  },
  {
    id: 'under-16-social-media',
    category: 'Technology',
    state: 'Queensland',
    headline: 'Under-16 social media rules move to the enforcement phase',
    date: '3 September 2026',
    time: '5:48 AM AEST',
    outlet: 'news.com.au',
    outletInitials: 'N',
    byline: 'Dylan Cooke · Technology',
    ago: '3 hr ago',
    lead: 'Queensland:',
    brief:
      'The eSafety Commissioner has confirmed platforms will face compliance checks from next month under the under-16 social media rules, with age assurance trials now complete. Two major platforms have asked for extra time to roll out verification. Privacy advocates want limits on how identity data is stored, and how long providers may keep it.',
    image: require('../../assets/images/stories/social-media.webp'),
    credit: 'Reported by news.com.au. Dinkum brief written by Dylan Cooke.',
  },
  {
    id: 'biennale-2027',
    category: 'Culture',
    state: 'NSW',
    headline: 'Biennale of Sydney announces its 2027 program',
    date: '3 September 2026',
    time: '5:05 AM AEST',
    outlet: 'ABC Arts',
    outletInitials: 'AA',
    byline: 'Nadia Freeman · Culture',
    ago: '4 hr ago',
    lead: 'NSW:',
    brief:
      'The Biennale of Sydney has announced a 2027 program spanning six venues, with almost half the artists from the Asia-Pacific and a commissioned work on Cockatoo Island. Organisers said free entry would be maintained across all sites. The festival returns in March after a record attendance year driven by school and regional visits.',
    image: require('../../assets/images/stories/biennale.webp'),
    credit: 'Reported by ABC Arts. Dinkum brief written by Nadia Freeman.',
  },
];

export const STORY_IMAGES = {
  housingStreet: require('../../assets/images/stories/housing-street.webp'),
  biennaleInstallation: require('../../assets/images/stories/biennale-installation.webp'),
};

export function getStory(id: string | undefined) {
  return STORIES.find((s) => s.id === id) ?? STORIES[0];
}

export type StateFilter = AustralianState | 'All';

/** Order and labels of the "All Australia" dropdown in the prototype. */
export const STATES: { label: string; value: StateFilter }[] = [
  { label: 'Australia', value: 'All' },
  { label: 'NSW', value: 'NSW' },
  { label: 'Victoria', value: 'Victoria' },
  { label: 'Queensland', value: 'Queensland' },
  { label: 'WA', value: 'WA' },
  { label: 'SA', value: 'SA' },
  { label: 'Tasmania', value: 'Tasmania' },
  { label: 'NT', value: 'NT' },
  { label: 'ACT', value: 'ACT' },
];

export function stateLabel(value: StateFilter) {
  return value === 'All' ? 'All Australia' : value;
}
