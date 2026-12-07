/**
 * The page's registration clock. One timer, aligned to the second, drives:
 *   [data-countdown]        the hero countdown (days / hrs / min / sec)
 *   [data-countdown-short]  inline "2d 14h left" notes (footer CTA)
 *   [data-register]         every Register link — turned into "Registrations closed" at the deadline
 * Pages built after the deadline already render the closed state; this only matters for visitors
 * who have the page open (or a cached copy) when registrations close.
 */
import { site } from '@/content/site';
import { remaining, pad, short } from './countdown';

let started = false;

export function closeRegistration(root: ParentNode = document): void {
  root.querySelectorAll<HTMLAnchorElement>('a[data-register]').forEach((a) => {
    a.removeAttribute('href');
    a.setAttribute('aria-disabled', 'true');
    a.classList.add('is-closed');
    const label = a.querySelector<HTMLElement>('[data-register-label]') ?? a;
    label.textContent = 'Registrations closed';
  });
  root.querySelectorAll<HTMLElement>('[data-countdown]').forEach((el) => {
    el.toggleAttribute('data-closed', true);
    const eyebrow = el.querySelector('[data-countdown-eyebrow]');
    if (eyebrow) eyebrow.textContent = 'Registrations closed';
  });
  document.dispatchEvent(new CustomEvent('alpha:registration-closed'));
}

export function startRegistrationClock(): void {
  if (started) return;
  started = true;
  let deadline = Date.parse(site.registration.closes);
  // Local preview only (stripped from production builds): ?registration=closed shows the closed state,
  // ?registration=soon closes 10 s after load so the live switch can be watched.
  if (import.meta.env.DEV) {
    const preview = new URLSearchParams(location.search).get('registration');
    if (preview === 'closed') deadline = Date.now();
    if (preview === 'soon') deadline = Date.now() + 10_000;
  }
  const clocks = Array.from(document.querySelectorAll<HTMLElement>('[data-countdown]')).map((el) => ({
    d: el.querySelector<HTMLElement>('[data-unit="d"]'),
    h: el.querySelector<HTMLElement>('[data-unit="h"]'),
    m: el.querySelector<HTMLElement>('[data-unit="m"]'),
    s: el.querySelector<HTMLElement>('[data-unit="s"]'),
  }));
  const notes = Array.from(document.querySelectorAll<HTMLElement>('[data-countdown-short]'));
  const set = (el: HTMLElement | null, v: string) => { if (el && el.textContent !== v) el.textContent = v; };

  const tick = () => {
    const r = remaining(Date.now(), deadline);
    clocks.forEach((c) => { set(c.d, pad(r.d)); set(c.h, pad(r.h)); set(c.m, pad(r.m)); set(c.s, pad(r.s)); });
    notes.forEach((n) => set(n, r.closed ? '' : `Closes ${site.registration.displayShort} · ${short(r)}`));
    if (r.closed) { closeRegistration(); return; }
    setTimeout(tick, 1000 - (Date.now() % 1000) + 10); // next whole second
  };
  tick();
}
