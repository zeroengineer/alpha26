/**
 * Single source of truth for event copy, links and launch flags.
 * Sections whose flag below is false are hidden: the matching section and its nav link are not
 * rendered at all. To launch a section, set its flag to true and fill in the
 * data under src/content/data/. Nothing else needs to change.
 */
/**
 * Build-time override for previews and tests: `ALPHA_FLAGS=all npm run build` (or a comma list such
 * as `speakers,host`) forces flags on without editing this file. Unset in production.
 */
const forced = String(import.meta.env.ALPHA_FLAGS ?? '')
  .split(',')
  .map((f) => f.trim())
  .filter(Boolean);
const on = (key: string, value: boolean) => value || forced.includes('all') || forced.includes(key);

export const features = {
  /** Event dates in the structured data (JSON-LD) and the schedule header. The hero always shows them. */
  dates: on('dates', true),
  /** "The Lineup" — announced speakers plus "Revealing soon" cards up to site.lineup.total. */
  speakers: on('speakers', true),
  /** "The Schedule" — the two-day timetable (data/sessions.json), its own section after the lineup. */
  schedule: on('schedule', true),
  /** "The Venue" — host institution. */
  host: on('host', true),
  /** "Powered Together" — sponsors tiers. */
  sponsors: on('sponsors', false),
  /** Collaborators inside the partners section (the section shows if this or `sponsors` is on). */
  collaborators: on('collaborators', true),
  /** Registration CTA in the hero and footer. */
  registration: on('registration', true),
} satisfies Record<string, boolean>;

export type FeatureKey = keyof typeof features;
export type Features = Record<FeatureKey, boolean>;

export const site = {
  name: "ALPHA '26",
  tagline: 'Built to Become',
  edition: '2026',
  organiser: 'IEEE Malabar Subsection',
  committee: 'Industry Relations Committee',
  shortOrganiser: 'IEEE MSS',
  url: 'https://alpha.ieeekerala.org',
  theme: 'Careers and Ventures in the Age of AI',
  description:
    "ALPHA '26 is a two-day residential programme by the Industry Relations Committee of IEEE Malabar Subsection, preparing engineering students for careers and ventures in a job market that AI is reshaping.",
  /** Search: <title> (≤60 chars) and meta description (≤155 chars). */
  seoTitle: "ALPHA '26 | IEEE Malabar Subsection · 12–13 Dec, Kozhikode",
  seoDescription:
    "IEEE Malabar Subsection's two-day residential programme on engineering careers and ventures in the age of AI. 12–13 Dec 2026, KMCT IETM, Kozhikode.",
  /** Event hours in IST, for structured data. */
  hours: { start: '09:00:00+05:30', end: '17:00:00+05:30' },
  /** Ticket prices (early bird) in INR and when sales opened. */
  tickets: { currency: 'INR', validFrom: '2026-11-25T00:00:00+05:30', items: [{ name: 'IEEE Member', price: 700 }, { name: 'Non-IEEE Member', price: 900 }] },
  /** Speakers announced one by one: the lineup shows this many cards, unannounced ones as "Revealing soon". */
  lineup: { total: 9 },
  dates: { start: '2026-12-12', end: '2026-12-13', display: '12 – 13 December 2026' },
  /** Snaptiqz permanent event link (never changes, unlike the custom-handle link). */
  registrationUrl: 'https://discover.snaptiqz.com/event/V6XxPRDV7w0rbfWiMa3rF',
  /** Registrations close at this moment (IST). The hero counts down to it; afterwards every Register
   *  link turns into "Registrations closed" (in the browser, and at build time for later builds). */
  registration: { closes: '2026-12-10T00:00:00+05:30', display: '9 December 2026, 12:00 midnight IST', displayShort: '9 Dec, midnight IST' },
  socials: {
    instagram: { handle: 'ieeemalabarsubsection', url: 'https://www.instagram.com/ieeemalabarsubsection/' },
    linkedin: { handle: 'IEEE MSS', url: 'https://www.linkedin.com/company/ieee-mss/' },
  },
  about: {
    heading: 'The Programme',
    eyebrow: 'Careers and Ventures in the Age of AI',
    paragraphs: [
      'Industry-led talks, hands-on workshops and an overnight build sprint bring 100 engineering students from all branches and years together with the people who hire, build and lead — preparing them for ventures, AI-shaped job roles and careers that stay relevant.',
      'Everyone leaves with an AI-powered project and venture pitch, a personal career map and a network of professionals, founders and peers.',
    ],
    /** The five chapters of the programme (kept short on purpose: less scroll before the lineup, user request 2026-12-09). */
    pillars: [
      { title: 'Entrepreneurship with AI', text: 'Use AI to find problems, validate ideas and build lean ventures.' },
      { title: 'Job roles evolved with AI', text: 'How roles work today, and hands-on training in the AI skills they demand.' },
      { title: 'Careers that stay relevant', text: 'Core and field engineering: what employers look for and how to prepare.' },
      { title: 'AI Venture Sprint', text: 'An overnight, mentored build on a real industry problem, pitched to a jury.' },
      { title: 'Industry meetup & networking', text: 'Meet professionals and founders, and map your target role and next steps.' },
    ],
    facts: [
      { value: '02', label: 'Days' },
      { value: 'Residential', label: 'Format' },
      { value: '100', label: 'Students' },
      { value: '03', label: 'Tracks' },
    ],
  },
} as const;
