import { describe, expect, it } from 'vitest';
import { formatToman, normalizePersian } from '../../src/lib/format';

describe('Persian formatting', () => {
  it('formats integer toman amounts using Persian numerals', () =>
    expect(formatToman(4900000)).toBe('۴٬۹۰۰٬۰۰۰ تومان'));
  it('rejects invalid monetary values', () => {
    expect(() => formatToman(-1)).toThrow(RangeError);
    expect(() => formatToman(1.5)).toThrow(RangeError);
  });
  it('normalizes Arabic/Persian characters and digits', () =>
    expect(normalizePersian('  كيتِ   ۱۵٠  ')).toBe('کیت 150'));
  it('normalizes spacing and Latin product names', () =>
    expect(normalizePersian('NSK\u200c  ۲')).toBe('nsk 2'));
});
