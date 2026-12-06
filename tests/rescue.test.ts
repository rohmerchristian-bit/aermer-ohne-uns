import { describe, expect, it } from 'vitest';
import { parseRescue, rescueCovers } from '../src/lib/rescue.ts';

describe('rescue status', () => {
  it('reads the three dropdown values and the older ones', () => {
    expect(parseRescue('Gerettet')).toBe('saved');
    expect(parseRescue('Kürzung reduziert')).toBe('reduced');
    expect(parseRescue('Reduziert')).toBe('reduced');
    expect(parseRescue('gekürzt')).toBe('cut');
    expect(parseRescue('gerettet bis 2027')).toBe('saved');
    expect(parseRescue('  ')).toBeNull();
    expect(parseRescue('irgendwas')).toBeUndefined();
  });

  it('strikes the amount only when the cut is off the table', () => {
    expect(rescueCovers('saved')).toBe(true);
    expect(rescueCovers('reduced')).toBe(false);
    expect(rescueCovers('cut')).toBe(false);
    expect(rescueCovers(null)).toBe(false);
  });
});
