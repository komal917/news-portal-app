import { STORY_IMAGES, getStory, type Story } from './stories';

export type Newsroom = { id: string; label: string; logo?: number };

export const NEWSROOMS: Newsroom[] = [
  { id: 'all', label: 'All' },
  { id: 'abc', label: 'ABC', logo: require('../../assets/images/newsrooms/abc.png') },
  { id: 'news24', label: 'News 24', logo: require('../../assets/images/newsrooms/news24.png') },
  { id: '9now', label: '9Now', logo: require('../../assets/images/newsrooms/ninenow.png') },
  { id: '7news', label: '7NEWS', logo: require('../../assets/images/newsrooms/sevennews.png') },
  { id: 'sbc', label: 'SBC', logo: require('../../assets/images/newsrooms/sbc.png') },
  { id: 'sky', label: 'Sky News', logo: require('../../assets/images/newsrooms/skynews.png') },
  { id: '7sunrise', label: '7 Sunrise', logo: require('../../assets/images/newsrooms/sevensunrise.png') },
  { id: '10news', label: '10News', logo: require('../../assets/images/newsrooms/tennews.png') },
  { id: 'nbn', label: 'NBN', logo: require('../../assets/images/newsrooms/nbn.png') },
  { id: 'others', label: 'Others' },
];

export const TOPIC_CHIPS = [
  'Trending',
  'Australia',
  'Politics',
  'Business',
  'Technology',
  'Sport',
  'Culture',
  'Science',
  'Environment',
] as const;
export type TopicChip = (typeof TOPIC_CHIPS)[number];

/** A story as it appears on an Explore card (the prototype relabels some of them). */
export type ExploreItem = {
  story: Story;
  category: string;
  ago: string;
  outlet: string;
  image: number;
};

function item(id: string, over: Partial<Omit<ExploreItem, 'story'>> = {}): ExploreItem {
  const story = getStory(id);
  return {
    story,
    category: over.category ?? story.category,
    ago: over.ago ?? story.ago,
    outlet: over.outlet ?? story.outlet,
    image: over.image ?? story.image,
  };
}

const BY_CATEGORY: Record<string, string[]> = {
  Politics: ['senate-energy-bill'],
  Business: ['iron-ore-asx', 'reserve-bank-holds'],
  Technology: ['under-16-social-media'],
  Sport: ['matildas-squad'],
  Culture: ['biennale-2027'],
  Science: ['negative-dipole'],
  Environment: ['negative-dipole'],
};

export function featuredFor(chip: TopicChip): ExploreItem[] {
  if (chip === 'Trending') {
    return [
      item('reserve-bank-holds', { category: 'Business', ago: '41 min ago', outlet: 'Sydney Morning Herald' }),
      item('senate-energy-bill'),
      item('matildas-squad'),
    ];
  }
  if (chip === 'Australia') {
    return [
      item('housing-measures'),
      item('biennale-2027', { outlet: 'ABC News', image: STORY_IMAGES.biennaleInstallation }),
    ];
  }
  return (BY_CATEGORY[chip] ?? []).map((id) => item(id));
}

export const BREAKING: ExploreItem[] = [item('reserve-bank-holds'), item('housing-measures')];

export const LATEST: ExploreItem[] = [
  item('negative-dipole'),
  item('under-16-social-media'),
  item('biennale-2027'),
];

export const TRENDING_SEARCHES = [
  { q: 'Australian economy', n: '2.4k reading' },
  { q: 'Federal budget', n: '1.9k reading' },
  { q: 'Melbourne weather', n: '1.5k reading' },
  { q: 'NRL finals', n: '1.2k reading' },
  { q: 'Housing affordability', n: '980 reading' },
  { q: 'Technology', n: '640 reading' },
];
