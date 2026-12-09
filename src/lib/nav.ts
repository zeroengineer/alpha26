import type { Features } from '@/content/site';

export interface NavItem {
  id: string;
  label: string;
  /** Which flag(s) gate this item (shown if any is on); undefined = always visible. */
  flag?: keyof Features | readonly (keyof Features)[];
}

/** Canonical section order of the single page. Nav labels stay plain; headings are set per section. */
export const SECTIONS: readonly NavItem[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'speakers', label: 'Speakers', flag: 'speakers' },
  { id: 'schedule', label: 'Schedule', flag: 'schedule' },
  { id: 'venue', label: 'Venue', flag: 'host' },
  { id: 'partners', label: 'Partners', flag: ['sponsors', 'collaborators'] },
  { id: 'organisers', label: 'Organisers' },
  { id: 'contact', label: 'Contact' },
] as const;

/** Returns nav items whose gating flag is on (or that have no flag). */
export function buildNav(features: Features, sections: readonly NavItem[] = SECTIONS): NavItem[] {
  return sections.filter((s) => !s.flag || (Array.isArray(s.flag) ? s.flag : [s.flag]).some((f) => features[f as keyof Features]));
}

/** Zero-padded section number for the "01 ——" labels, counted only over visible sections. */
export function sectionNumber(id: string, features: Features): string {
  const visible = buildNav(features).filter((s) => s.id !== 'hero');
  const index = visible.findIndex((s) => s.id === id);
  return index < 0 ? '00' : String(index + 1).padStart(2, '0');
}
