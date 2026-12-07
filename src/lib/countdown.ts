/**
 * Registration countdown maths. Pure, so it runs at build time (initial markup) and in the browser
 * (the ticking island) alike. Deadlines carry an explicit offset (+05:30), so the result is the same
 * in every visitor's timezone.
 */
export interface Remaining {
  closed: boolean;
  /** Whole milliseconds left (0 once closed). */
  ms: number;
  d: number;
  h: number;
  m: number;
  s: number;
}

export function remaining(now: number, deadline: number): Remaining {
  const ms = Math.max(0, deadline - now);
  const total = Math.floor(ms / 1000);
  return {
    closed: ms <= 0,
    ms,
    d: Math.floor(total / 86400),
    h: Math.floor((total % 86400) / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
  };
}

export const pad = (n: number) => String(n).padStart(2, '0');

/** Short form for inline use: "2d 14h left", "3h 05m left", "12m left", "under a minute left". */
export function short(r: Remaining): string {
  if (r.closed) return 'Registrations closed';
  if (r.d > 0) return `${r.d}d ${r.h}h left`;
  if (r.h > 0) return `${r.h}h ${pad(r.m)}m left`;
  if (r.m > 0) return `${r.m}m left`;
  return 'under a minute left';
}
