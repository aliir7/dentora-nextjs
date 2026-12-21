import { publicPage } from '@/lib/seo';
import { PriceFields } from '@/features/storefront/price-fields';
import Link from 'next/link';
import { PiMagnifyingGlass } from 'react-icons/pi';
import { Header, Footer } from '@/features/storefront/header';
import { ProductCard } from '@/features/storefront/product-card';
import { categories, brands, filterProducts } from '@/features/storefront/data';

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
  const get = (key: string) => (typeof raw[key] === 'string' ? (raw[key] as string) : undefined);
  const params = {
    q: get('q'),
    min: get('min'),
    max: get('max'),
    category: get('category'),
    brand: get('brand'),
    sort: get('sort'),
    offers: get('offers'),
  };
  const items = filterProducts(params);
  const title =
    categories.find((c) => c.id === params.category)?.name ??
    (params.offers ? 'پیشنهادهای ویژه' : 'فروشگاه تجهیزات');
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora py-10">
        <Link href="/" className="text-subtle text-sm">
          خانه / فروشگاه
        </Link>
        <h1 className="title-section mt-3">{title}</h1>
        <form action="/shop" id="filters" className="shop-filters">
          <label>
            جست‌وجو
            <input name="q" defaultValue={params.q} placeholder="نام محصول" />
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
          <label>
            برند
            <select name="brand" defaultValue={params.brand ?? ''}>
              <option value="">همه برندها</option>
              {brands.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <label>
            مرتب‌سازی
            <select name="sort" defaultValue={params.sort ?? ''}>
              <option value="">پیش‌فرض</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
              <option value="new">تازه‌ترین</option>
            </select>
          </label>
          <PriceFields key={JSON.stringify([params.min, params.max])} initialMin={params.min} initialMax={params.max} />
          {params.offers && <input type="hidden" name="offers" value="1" />}
          <button className="store-button" type="submit">
            اعمال فیلتر
          </button>
          <Link href="/shop" className="text-sm text-primary">
            پاک‌کردن
          </Link>
        </form>
        <p className="text-subtle mb-4">{items.length.toLocaleString('fa-IR')} محصول</p>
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
      </main>
      <Footer />
    </>
  );
}
