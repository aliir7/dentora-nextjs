import { brands, categories } from './data';
import { priceBound, priceRangeError } from './price-range';

export type ShopFilters = {
  q: string;
  category: string;
  brand: string[];
  sort: string;
  min: string;
  max: string;
  offers: string;
};
export const emptyShopFilters = (): ShopFilters => ({
  q: '', category: '', brand: [], sort: '', min: '', max: '', offers: '',
});

export function readShopFilters(query: URLSearchParams): ShopFilters {
  const category = query.get('category') || '';
  const sort = query.get('sort') || '';
  return {
    q: query.get('q') || '',
    category: categories.some(c => c.id === category) ? category : '',
    brand: [...new Set(query.getAll('brand').filter(b => brands.includes(b)))],
    sort: ['price-asc', 'price-desc', 'new'].includes(sort) ? sort : '',
    min: query.get('min') || '',
    max: query.get('max') || '',
    offers: query.get('offers') === '1' ? '1' : '',
  };
}

export function validPricePatch(min: string, max: string) {
  const low = priceBound(min);
  const high = priceBound(max);
  if (priceRangeError(low, high)) return null;
  return { min: low === undefined ? '' : String(low), max: high === undefined ? '' : String(high) };
}

export function shopQuery(filters: ShopFilters) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (Array.isArray(value)) value.forEach(v => query.append(key, v));
    else if (value) query.set(key, value);
  }
  return query.toString();
}
