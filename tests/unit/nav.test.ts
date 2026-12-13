import { describe, expect, it } from 'vitest';
import { buildNav, SECTIONS, sectionNumber } from '@/lib/nav';
import { features, type Features } from '@/content/site';

const allOn: Features = { dates: true, speakers: true, schedule: true, host: true, sponsors: true, collaborators: true, registration: true };

describe('launch flags', () => {
  it('ship with the dates, lineup, schedule, venue, collaborators public, and registration closed after the event', () => {
    if (import.meta.env.ALPHA_FLAGS) return; // build-time override in use
    expect(features).toEqual({ dates: true, speakers: true, schedule: true, host: true, sponsors: false, collaborators: true, registration: false });
  });
});

describe('buildNav', () => {
  it('hides gated sections when their flag is off', () => {
    const ids = buildNav(features).map((s) => s.id);
    expect(ids).toEqual(['hero', 'about', 'speakers', 'schedule', 'venue', 'partners', 'organisers', 'contact']);
  });

  it('shows partners when only collaborators is on', () => {
    const onlyCollab: Features = { ...allOn, sponsors: false };
    expect(buildNav(onlyCollab).map((s) => s.id)).toContain('partners');
    expect(buildNav({ ...onlyCollab, collaborators: false }).map((s) => s.id)).not.toContain('partners');
  });

  it('shows every section when all flags are on, in canonical order', () => {
    expect(buildNav(allOn).map((s) => s.id)).toEqual(SECTIONS.map((s) => s.id));
  });
});

describe('sectionNumber', () => {
  it('numbers only visible sections, skipping the hero', () => {
    expect(sectionNumber('about', features)).toBe('01');
    expect(sectionNumber('speakers', features)).toBe('02');
    expect(sectionNumber('schedule', features)).toBe('03');
    expect(sectionNumber('venue', features)).toBe('04');
    expect(sectionNumber('partners', features)).toBe('05');
    expect(sectionNumber('organisers', features)).toBe('06');
    expect(sectionNumber('organisers', { ...allOn, schedule: false })).toBe('05');
  });

  it('returns 00 for a hidden or unknown section', () => {
    expect(sectionNumber('partners', { ...allOn, sponsors: false, collaborators: false })).toBe('00');
    expect(sectionNumber('nope', features)).toBe('00');
  });
});
