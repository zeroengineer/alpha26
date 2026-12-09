/** "13:30" → { h: 1, m: "30", pm: true } */
function parse(hhmm: string): { h: number; m: string; pm: boolean } {
  const [hs, m] = hhmm.split(':');
  const h24 = Number(hs);
  return { h: h24 % 12 || 12, m, pm: h24 >= 12 };
}

/** 24-hour range → 12-hour text, the suffix written once when both ends share it: "9:00 – 10:00 AM", "11:30 AM – 12:30 PM". */
export function timeRange(start: string, end: string): string {
  const a = parse(start);
  const b = parse(end);
  const sfx = (pm: boolean) => (pm ? 'PM' : 'AM');
  const left = `${a.h}:${a.m}${a.pm === b.pm ? '' : ` ${sfx(a.pm)}`}`;
  return `${left} – ${b.h}:${b.m} ${sfx(b.pm)}`;
}
