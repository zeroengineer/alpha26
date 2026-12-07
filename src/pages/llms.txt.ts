/** /llms.txt — a plain-text summary for AI search and answer engines, rebuilt with every deploy. */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, features } from '@/content/site';
import { host } from '@/content/organisers';

export const GET: APIRoute = async () => {
  const speakers = features.speakers ? (await getCollection('speakers')).map((s) => s.data) : [];
  const lines = [
    `# ${site.name} — ${site.tagline}`,
    '',
    `> ${site.description}`,
    '',
    `- Theme: ${site.theme}`,
    `- Organiser: ${site.committee}, ${site.organiser} (${site.shortOrganiser})`,
    features.dates ? `- Dates: ${site.dates.display}, 9:00 AM (12 Dec) to 5:00 PM (13 Dec) IST` : '',
    features.host ? `- Venue: ${host.name}, ${host.address}` : '',
    '- Format: two-day residential programme for 100 pre-final and final-year engineering students from all branches',
    `- Programme: ${site.about.pillars.map((p) => p.title).join('; ')}`,
    features.registration
      ? `- Tickets: ${site.tickets.items.map((t) => `${t.name} ₹${t.price}`).join(', ')} — register at ${site.registrationUrl}`
      : '',
    '',
    speakers.length ? `## Speakers announced (${speakers.length} of ${site.lineup.total})` : '',
    ...speakers.map((s) => `- ${s.name}, ${s.role}${s.org ? `, ${s.org}` : ''} — ${s.session.label}: "${s.session.title}"${s.session.subtitle ? ` (${s.session.subtitle})` : ''}`),
    '',
    '## Links',
    `- Website: ${site.url}/`,
    `- Instagram: ${site.socials.instagram.url}`,
    `- LinkedIn: ${site.socials.linkedin.url}`,
  ];
  return new Response(lines.filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
