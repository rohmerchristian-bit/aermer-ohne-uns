import { describe, expect, it } from 'vitest';
import { noticeCurrent } from '../src/lib/notice.ts';

const at = (iso: string) => new Date(iso);

describe('notice bar', () => {
  const demo = 'Demo: Mittwoch, 18.11., 15:00 Uhr · Rathausplatz, Erlangen';

  it('shows a dated notice up to and including that day', () => {
    expect(noticeCurrent(demo, at('2026-11-10T12:00:00'))).toBe(true);
    expect(noticeCurrent(demo, at('2026-11-18T23:00:00'))).toBe(true);
  });

  it('hides it from the day after', () => {
    expect(noticeCurrent(demo, at('2026-11-19T00:30:00'))).toBe(false);
    expect(noticeCurrent(demo, at('2026-12-06T12:00:00'))).toBe(false);
    expect(noticeCurrent(demo, at('2027-01-10T12:00:00'))).toBe(false);
  });

  it('keeps notices without a date, and handles full dates', () => {
    expect(noticeCurrent('Jetzt spenden!', at('2026-12-06T12:00:00'))).toBe(true);
    expect(noticeCurrent('Stadtrat am 21.01.2027', at('2026-12-06T12:00:00'))).toBe(true);
    expect(noticeCurrent('Stadtrat am 21.01.2027', at('2027-01-22T08:00:00'))).toBe(false);
    expect(noticeCurrent(null)).toBe(false);
  });
});
