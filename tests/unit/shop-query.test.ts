import { describe, expect, it } from 'vitest';
import { filterProducts } from '@/features/storefront/data';
import { readShopFilters, shopQuery, validPricePatch } from '@/features/storefront/shop-query';

describe('live shop query', () => {
  it('round-trips multiple brands, category, sort and search', () => {
    const filters = readShopFilters(new URLSearchParams('brand=Dentora&brand=3M&brand=invalid&brand=3M&category=consumables&sort=price-asc&offers=1&q=کیت'));
    expect(filters.brand).toEqual(['Dentora','3M']);
    expect(readShopFilters(new URLSearchParams(shopQuery(filters)))).toEqual(filters);
    expect(filterProducts(filters).map(p=>p.id)).toEqual(['composite']);
  });
  it('normalizes Persian price input and preserves zero', () => {
    expect(validPricePatch('۰','۱٬۰۰۰٬۰۰۰')).toEqual({min:'0',max:'1000000'});
    expect(validPricePatch('۱٬۰۰۰٬۰۰۰','')).toEqual({min:'1000000',max:''});
  });
  it('rejects invalid price drafts and unknown category and sort', () => {
    expect(validPricePatch('۱۰','۹')).toBeNull();
    expect(validPricePatch('متن','')).toBeNull();
    expect(readShopFilters(new URLSearchParams('category=unknown&sort=unknown&offers=no'))).toMatchObject({category:'',sort:'',offers:''});
  });
});
