'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PiMagnifyingGlass, PiX, PiSlidersHorizontal } from 'react-icons/pi';
import { categories, brands, filterProducts, products } from './data';
import { ProductCard } from './product-card';
import { ShopFilterPanel } from './shop-filter-panel';
import { PriceFields, formattedPrice } from './price-fields';
import { CompareTray } from '@/features/commerce/saved-controls';
import { emptyShopFilters, readShopFilters, shopQuery, validPricePatch, type ShopFilters } from './shop-query';

const delay = 250;
const priceDraft = (filters: ShopFilters) => ({
  min: formattedPrice(filters.min), max: formattedPrice(filters.max),
});
const validInitial = (filters: ShopFilters) => ({
  ...filters, ...(validPricePatch(filters.min, filters.max) ?? { min: '', max: '' }),
});

export function ShopCatalog({ initial }: { initial: ShopFilters }) {
  const [filters, setFilters] = useState(() => validInitial(initial));
  const current = useRef(filters);
  const [search, setSearch] = useState(initial.q);
  const [prices, setPrices] = useState(() => priceDraft(initial));
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const priceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function commit(patch: Partial<ShopFilters>) {
    if (window.location.pathname !== "/shop") return;
    const next = { ...current.current, ...patch };
    current.current = next;
    setFilters(next);
    const query = shopQuery(next);
    const href = window.location.pathname + (query ? '?' + query : '') + window.location.hash;
    if (href !== window.location.pathname + window.location.search + window.location.hash)
      window.history.replaceState(null, '', href);
  }

  useEffect(() => {
    function restore() {
      if (searchTimer.current) clearTimeout(searchTimer.current);
      if (priceTimer.current) clearTimeout(priceTimer.current);
      const incoming = readShopFilters(new URLSearchParams(window.location.search));
      current.current = validInitial(incoming);
      setFilters(current.current);
      setSearch(incoming.q);
      setPrices(priceDraft(incoming));
    }
    window.addEventListener('popstate', restore);
    return () => {
      window.removeEventListener('popstate', restore);
      if (searchTimer.current) clearTimeout(searchTimer.current);
      if (priceTimer.current) clearTimeout(priceTimer.current);
    };
  }, []);

  function updateSearch(value: string) {
    setSearch(value);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => commit({ q: value.trim() }), delay);
  }
  function updatePrices(next: {min: string; max: string}, immediate = false) {
    setPrices(next);
    if (priceTimer.current) clearTimeout(priceTimer.current);
    const valid = validPricePatch(next.min, next.max);
    if (!valid) return; // Keep the last valid results while the user corrects a range.
    if (immediate) commit(valid);
    else priceTimer.current = setTimeout(() => commit(valid), delay);
  }
  function reset() {
    if (searchTimer.current) clearTimeout(searchTimer.current);
    if (priceTimer.current) clearTimeout(priceTimer.current);
    setSearch('');
    setPrices({min: '', max: ''});
    commit(emptyShopFilters());
  }
  function clearFilter(key: keyof ShopFilters) {
    if (key === 'q') {
      if (searchTimer.current) clearTimeout(searchTimer.current);
      setSearch('');
      commit({q: ''});
    } else if (key === 'min' || key === 'max') {
      if (priceTimer.current) clearTimeout(priceTimer.current);
      const next = {...priceDraft(current.current), [key]: ''};
      updatePrices(next, true);
    } else if (key === 'brand') commit({brand: []});
    else commit({[key]: ''});
  }
  const items = filterProducts(filters);
  const displayPrice = (v: string) => Number(v).toLocaleString('fa-IR');
  const chips: {key: keyof ShopFilters; label?: string}[] = [
    {key:'q',label:filters.q},
    {key:'category',label:categories.find(c=>c.id===filters.category)?.name},
    {key:'brand',label:filters.brand.join('، ')},
    {key:'min',label:filters.min ? 'از '+displayPrice(filters.min)+' تومان' : ''},
    {key:'max',label:filters.max ? 'تا '+displayPrice(filters.max)+' تومان' : ''},
    {key:'offers',label:filters.offers ? 'پیشنهاد ویژه' : ''},
    {key:'sort',label:({'price-asc':'ارزان‌ترین','price-desc':'گران‌ترین','new':'تازه‌ترین'} as Record<string,string>)[filters.sort]},
  ];
  const active = chips.filter(c => c.label);
  const title = categories.find(c=>c.id===filters.category)?.name ??
    (filters.offers ? 'پیشنهادهای ویژه' : 'فروشگاه تجهیزات');
  const resultCount = items.length.toLocaleString('fa-IR')+' محصول';
  return (
    <main id="main-content" className="container-dentora shop-page">
      <Link href="/" className="text-subtle text-sm">خانه / فروشگاه</Link>
      <section className="shop-hero">
        <div>
          <h1>{title}</h1>
          <p>تجهیزات تخصصی، از ابزار معاینه تا تجهیز کامل مطب</p>
          <Link className="hero-secondary" href="/assistant">راهنمای انتخاب محصول <PiSlidersHorizontal /></Link>
        </div>
        <div className="product-image shop-hero-image">
          <Image src="/images/editorial-clinic-plum.webp" alt="یونیت و تجهیزات مطب دندان‌پزشکی" fill loading="eager" sizes="(max-width: 767px) 32vw, 40vw" className="object-cover" />
        </div>
      </section>
      <nav className="shop-categories" aria-label="دسته‌بندی فروشگاه">
        <button type="button" aria-pressed={!filters.category} onClick={()=>commit({category:''})}>همه محصولات</button>
        {categories.map(c=><button type="button" key={c.id} aria-pressed={filters.category===c.id} onClick={()=>commit({category:c.id})}>{c.name}</button>)}
      </nav>
      <div className="shop-layout">
        <ShopFilterPanel resultCount={resultCount} activeCount={active.length}>
          <div className="shop-filters">
            <div className="filter-heading"><PiSlidersHorizontal size={21}/><h2>فیلتر محصولات</h2></div>
            <label>جست‌وجو<input name="q" value={search} onChange={e=>updateSearch(e.target.value)} placeholder="نام محصول" /></label>
            <label>دسته‌بندی<select name="category" value={filters.category} onChange={e=>commit({category:e.target.value})}><option value="">همه دسته‌ها</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
            <fieldset className="brand-filter"><legend>برندها</legend>{brands.map(b=><label key={b}><input type="checkbox" name="brand" value={b} checked={filters.brand.includes(b)} onChange={e=>commit({brand:e.target.checked ? [...current.current.brand,b] : current.current.brand.filter(v=>v!==b)})}/><bdi>{b}</bdi></label>)}</fieldset>
            <label>مرتب‌سازی<select name="sort" value={filters.sort} onChange={e=>commit({sort:e.target.value})}><option value="">پیش‌فرض</option><option value="price-asc">ارزان‌ترین</option><option value="price-desc">گران‌ترین</option><option value="new">تازه‌ترین</option></select></label>
            <PriceFields {...prices} onChange={updatePrices}/>
            <label className="offers-filter"><input type="checkbox" checked={Boolean(filters.offers)} onChange={e=>commit({offers:e.target.checked ? '1' : ''})}/> فقط پیشنهادهای ویژه</label>
            <button type="button" className="filter-reset" onClick={reset}>پاک‌کردن همه فیلترها</button>
          </div>
        </ShopFilterPanel>
        <section className="shop-results" id="filters">
          <div className="shop-results-heading">
            <h2>محصولات</h2>
            <span role="status">{resultCount} از {products.length.toLocaleString('fa-IR')}</span>
          </div>
          {!!active.length && <div className="active-filters">{active.map(c=><button key={c.key} type="button" onClick={()=>clearFilter(c.key)} aria-label={'حذف فیلتر '+c.label}>{c.label}<PiX size={16}/></button>)}<button type="button" onClick={reset}>حذف همه</button></div>}
          {items.length ? <div className="product-grid shop-grid">{items.map((p,index)=><ProductCard eager={index<4} key={p.id} product={p}/>)}</div> : <div className="commerce-empty"><PiMagnifyingGlass size={44}/><h2 className="font-bold text-xl">محصولی پیدا نشد</h2><p>عبارت جست‌وجو یا فیلترهای انتخابی را تغییر دهید.</p><button type="button" onClick={reset} className="store-button mt-4">همه محصولات</button></div>}
        </section>
      </div>
      <CompareTray/>
    </main>
  );
}
