import { describe, expect, it } from 'vitest';
import { timeRange } from '@/lib/schedule';

describe('timeRange', () => {
  it('writes the suffix once when both ends share it', () => {
    expect(timeRange('09:00', '10:00')).toBe('9:00 – 10:00 AM');
    expect(timeRange('13:30', '16:30')).toBe('1:30 – 4:30 PM');
  });
  it('writes both suffixes across noon', () => {
    expect(timeRange('11:30', '12:30')).toBe('11:30 AM – 12:30 PM');
  });
});
