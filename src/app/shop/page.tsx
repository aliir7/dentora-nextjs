import { publicPage } from '@/lib/seo';
import { PriceFields } from '@/features/storefront/price-fields';
import Link from 'next/link';
import Image from 'next/image';
import { PiMagnifyingGlass, PiX, PiSlidersHorizontal } from 'react-icons/pi';
import { Header, Footer } from '@/features/storefront/header';
import { ProductCard } from '@/features/storefront/product-card';
import {
  categories,
  brands,
  filterProducts,
  products,
} from '@/features/storefront/data';

import { ShopFilterPanel } from '@/features/storefront/shop-filter-panel';
import { CompareTray } from '@/features/commerce/saved-controls';

export const metadata = publicPage(
  '/shop',
  'فروشگاه تجهیزات',
  'مرور، فیلتر و مقایسه تجهیزات و مواد مصرفی مطب دندان‌پزشکی در کاتالوگ دنتورا.',
);
export default async function Shop({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  const get = (key: string) =>
    typeof raw[key] === 'string' ? (raw[key] as string) : undefined;
  const params = {
    q: get('q'),
    min: get('min'),
    max: get('max'),
    category: get('category'),
    brand: Array.isArray(raw.brand)
      ? raw.brand.filter((b) => brands.includes(b))
      : get('brand'),
    sort: get('sort'),
    offers: get('offers'),
  };
  const items = filterProducts(params);
  const query = (patch: Record<string, string | string[] | undefined>) => {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...params, ...patch }))
      if (v) {
        if (Array.isArray(v)) v.forEach((x) => qs.append(k, x));
        else qs.set(k, v);
      }
    return '/shop' + (qs.size ? '?' + qs.toString() : '');
  };
  const chips = [
    { key: 'q', label: params.q },
    {
      key: 'category',
      label: categories.find((c) => c.id === params.category)?.name,
    },
    {
      key: 'brand',
      label: Array.isArray(params.brand)
        ? params.brand.join('، ')
        : params.brand,
    },
    { key: 'min', label: params.min ? 'از ' + params.min : '' },
    { key: 'max', label: params.max ? 'تا ' + params.max : '' },
    { key: 'offers', label: params.offers ? 'پیشنهاد ویژه' : '' },
  ].filter((c) => c.label);
  const title =
    categories.find((c) => c.id === params.category)?.name ??
    (params.offers ? 'پیشنهادهای ویژه' : 'فروشگاه تجهیزات');
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora shop-page">
        <Link href="/" className="text-subtle text-sm">
          خانه / فروشگاه
        </Link>
        <section className="shop-hero">
          <div>
            <h1>{title}</h1>
            <p>تجهیزات تخصصی، از ابزار معاینه تا تجهیز کامل مطب</p>
            <Link className="hero-secondary" href="/assistant">
              راهنمای انتخاب محصول <PiSlidersHorizontal />
            </Link>
          </div>
          <div className="product-image shop-hero-image">
            <Image
              src="/images/editorial-clinic.webp"
              alt="یونیت و تجهیزات مطب دندان‌پزشکی"
              fill
              loading="eager"
              sizes="(max-width: 767px) 32vw, 40vw"
              className="object-cover"
            />
          </div>
        </section>
        <nav className="shop-categories" aria-label="دسته‌بندی فروشگاه">
          <Link
            href={query({ category: undefined })}
            aria-current={!params.category ? 'page' : undefined}
          >
            همه محصولات
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={query({ category: c.id })}
              aria-current={params.category === c.id ? 'page' : undefined}
            >
              {c.name}
            </Link>
          ))}
        </nav>
        <div className="shop-layout">
          <ShopFilterPanel key={JSON.stringify(params)}>
            <form action="/shop" className="shop-filters">
              <div className="filter-heading">
                <PiSlidersHorizontal size={21} />
                <h2>فیلتر محصولات</h2>
              </div>
              <label>
                جست‌وجو
                <input
                  name="q"
                  defaultValue={params.q}
                  placeholder="نام محصول"
                />
              </label>
              <label>
                دسته‌بندی
                <select name="category" defaultValue={params.category ?? ''}>
                  <option value="">همه دسته‌ها</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <fieldset className="brand-filter">
                <legend>برندها</legend>
                {brands.map((b) => (
                  <label key={b}>
                    <input
                      type="checkbox"
                      name="brand"
                      value={b}
                      defaultChecked={
                        Array.isArray(params.brand)
                          ? params.brand.includes(b)
                          : params.brand === b
                      }
                    />
                    <bdi>{b}</bdi>
                  </label>
                ))}
              </fieldset>
              <label>
                مرتب‌سازی
                <select name="sort" defaultValue={params.sort ?? ''}>
                  <option value="">پیش‌فرض</option>
                  <option value="price-asc">ارزان‌ترین</option>
                  <option value="price-desc">گران‌ترین</option>
                  <option value="new">تازه‌ترین</option>
                </select>
              </label>
              <PriceFields
                key={JSON.stringify([params.min, params.max])}
                initialMin={params.min}
                initialMax={params.max}
              />
              {params.offers && <input type="hidden" name="offers" value="1" />}
              <button className="store-button" type="submit">
                اعمال فیلتر
              </button>
              <Link href="/shop" className="text-sm text-primary">
                پاک‌کردن
              </Link>
            </form>
          </ShopFilterPanel>
          <section className="shop-results" id="filters">
            <div className="shop-results-heading">
              <h2>محصولات</h2>
              <span>
                {items.length.toLocaleString('fa-IR')} محصول از{' '}
                {products.length.toLocaleString('fa-IR')}
              </span>
            </div>
            {chips.length > 0 && (
              <div className="active-filters">
                {chips.map((c) => (
                  <Link key={c.key} href={query({ [c.key]: undefined })}>
                    {c.label}
                    <PiX size={16} />
                  </Link>
                ))}
                <Link href="/shop">حذف همه</Link>
              </div>
            )}
            {items.length ? (
              <div className="product-grid shop-grid">
                {items.map((p, index) => (
                  <ProductCard eager={index < 4} key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="commerce-empty">
                <PiMagnifyingGlass size={44} />
                <h2 className="font-bold text-xl">محصولی پیدا نشد</h2>
                <p>عبارت جست‌وجو یا فیلترهای انتخابی را تغییر دهید.</p>
                <Link href="/shop" className="store-button mt-4">
                  همه محصولات
                </Link>
              </div>
            )}
          </section>
        </div>
        <CompareTray />
      </main>
      <Footer />
    </>
  );
}
