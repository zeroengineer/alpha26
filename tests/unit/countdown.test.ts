import { describe, expect, it } from 'vitest';
import { remaining, short, pad } from '@/lib/countdown';
import { site } from '@/content/site';

const deadline = Date.parse(site.registration.closes);

describe('registration deadline', () => {
  it('is midnight at the end of 9 Dec 2026 IST (18:30 UTC)', () => {
    expect(new Date(deadline).toISOString()).toBe('2026-12-09T18:30:00.000Z');
  });
});

describe('remaining', () => {
  it('splits the time left into days, hours, minutes and seconds', () => {
    const now = deadline - ((2 * 86400 + 14 * 3600 + 37 * 60 + 8) * 1000 + 400);
    expect(remaining(now, deadline)).toMatchObject({ closed: false, d: 2, h: 14, m: 37, s: 8 });
  });

  it('rolls a full day over to 1d 00:00:00', () => {
    expect(remaining(deadline - 86400_000, deadline)).toMatchObject({ d: 1, h: 0, m: 0, s: 0 });
  });

  it('stays open in the last second and closes exactly at the deadline', () => {
    expect(remaining(deadline - 500, deadline)).toMatchObject({ closed: false, s: 0 });
    expect(remaining(deadline, deadline)).toMatchObject({ closed: true, d: 0, h: 0, m: 0, s: 0, ms: 0 });
    expect(remaining(deadline + 60_000, deadline).closed).toBe(true);
  });
});

describe('short', () => {
  const at = (sec: number) => remaining(deadline - sec * 1000, deadline);
  it('reads naturally at each scale', () => {
    expect(short(at(2 * 86400 + 14 * 3600 + 5))).toBe('2d 14h left');
    expect(short(at(3 * 3600 + 5 * 60))).toBe('3h 05m left');
    expect(short(at(12 * 60 + 30))).toBe('12m left');
    expect(short(at(30))).toBe('under a minute left');
    expect(short(at(0))).toBe('Registrations closed');
  });
  it('pads to two digits', () => {
    expect(pad(7)).toBe('07');
    expect(pad(12)).toBe('12');
  });
});
