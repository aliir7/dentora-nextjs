import { describe, expect, it } from 'vitest';
import { filterProducts } from '@/features/storefront/data';
import { priceBound, priceRangeError } from '@/features/storefront/price-range';

describe('catalog price range', () => {
  it('accepts grouped Persian and Arabic numerals', () => {
    expect(priceBound('۱٬۸۹۰٬۰۰۰')).toBe(1890000);
    expect(priceBound('١,٢٣٤')).toBe(1234);
    expect(priceBound('')).toBeUndefined();
  });
  it('includes exact discounted prices and composes filters', () => {
    expect(filterProducts({ min: '۸۹۰۰۰۰۰', max: '8900000', brand: 'NSK', offers: '1' }).map(p => p.id)).toEqual(['turbine']);
    expect(filterProducts({ max: '0' })).toEqual([]);
  });
  it('rejects reversed, negative and unsafe limits', () => {
    expect(priceRangeError(2, 1)).toBeTruthy();
    for (const raw of ['-2', '1e9', 'not a price', '99999999999999999999']) {
      expect(filterProducts({ min: raw })).toEqual([]);
    }
  });
});
