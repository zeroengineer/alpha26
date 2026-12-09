import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const image = z.object({ src: z.string(), alt: z.string(), credit: z.string().optional() });

const speakers = defineCollection({
  loader: file('src/content/data/speakers.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    role: z.string(),
    org: z.string().optional(),
    /** position: CSS object-position for the 4:5 crop, e.g. "50% 30%". */
    photo: image.extend({ position: z.string().optional() }),
    /** The session this speaker leads, shown on their card until the timed schedule is public. */
    session: z.object({
      kind: z.enum(['keynote', 'workshop', 'panel', 'talk']),
      label: z.string(),
      title: z.string(),
      subtitle: z.string().optional(),
    }),
    highlights: z.array(z.string()).optional(),
    links: z.object({ linkedin: z.string().url().optional(), x: z.string().url().optional() }).optional(),
  }),
});

/** The two-day timetable (flag: schedule). Times are 24-hour IST; rows sharing a start time are parallel. */
const hhmm = z.string().regex(/^\d{2}:\d{2}$/);
const sessions = defineCollection({
  loader: file('src/content/data/sessions.json'),
  schema: z.object({
    id: z.string(),
    day: z.number().int().min(1).max(2),
    start: hhmm,
    end: hhmm,
    /** session = a lineup session; break = tea/meals (shown dimmed); activity / ceremony = everything else. */
    kind: z.enum(['session', 'break', 'activity', 'ceremony']),
    label: z.string().optional(),
    title: z.string(),
    subtitle: z.string().optional(),
    /** ids from speakers.json; names are taken from there */
    speakerIds: z.array(z.string()).optional(),
    /** people not in the lineup (ice-breaker hosts, the band) */
    hosts: z.array(z.string()).optional(),
  }),
});

const sponsors = defineCollection({
  loader: file('src/content/data/sponsors.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    tier: z.enum(['title', 'gold', 'silver', 'community']),
    logo: image,
    url: z.string().url().optional(),
  }),
});

const collaborators = defineCollection({
  loader: file('src/content/data/collaborators.json'),
  /** `role` (e.g. "Registration Partner") lists the entry under Partners with that title; without it, under Collaborators. */
  schema: z.object({ id: z.string(), name: z.string(), role: z.string().optional(), logo: image, url: z.string().url().optional() }),
});

const pastEvents = defineCollection({
  loader: file('src/content/data/past-events.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    year: z.string().optional(),
    tagline: z.string(),
    summary: z.string(),
    cover: image,
    stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
  }),
});

const gallery = defineCollection({
  loader: file('src/content/data/gallery.json'),
  schema: z.object({ id: z.string(), image, eventId: z.string().optional(), span: z.enum(['1', '2']).default('1') }),
});

export const collections = { speakers, sessions, sponsors, collaborators, pastEvents, gallery };
