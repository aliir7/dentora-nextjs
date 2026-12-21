'use client';
import Link from 'next/link';
import { PiHeart, PiScales } from 'react-icons/pi';
import { products } from '@/features/storefront/data';
import { ProductCard } from '@/features/storefront/product-card';
import { ProductCompare } from '@/features/assistant/product-compare';
import { useCommerce, useMounted } from './store';
export function Favorites() {
  const mounted = useMounted(),
    ids = useCommerce((s) => s.favorites);
  const items = products.filter((p) => ids.includes(p.id));
  if (!mounted) return <p>در حال بارگذاری…</p>;
  return items.length ? (
    <div className="product-grid">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  ) : (
    <div className="commerce-empty">
      <PiHeart size={48} />
      <h2>هنوز محصولی ذخیره نکرده‌اید.</h2>
      <p>با لمس قلب روی هر محصول، آن را برای بررسی بعدی ذخیره کنید.</p>
      <Link href="/shop" className="store-button">
        مشاهده محصولات
      </Link>
    </div>
  );
}
export function Compare() {
  const mounted = useMounted(),
    ids = useCommerce((s) => s.compare),
    clear = useCommerce((s) => s.clearCompare);
  const items = products.filter((p) => ids.includes(p.id));
  if (!mounted) return <p>در حال بارگذاری…</p>;
  return (
    <>
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
        <p className="text-subtle">از فروشگاه ۲ یا ۳ محصول برای مقایسه انتخاب کنید.</p>
        {items.length > 0 && (
          <button className="section-link" onClick={clear}>
            پاک کردن انتخاب‌ها
          </button>
        )}
        <Link className="section-link" href="/shop">
          انتخاب محصولات
        </Link>
      </div>
      {items.length ? (
        <>
          <div className="product-grid mb-6">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {items.length >= 2 ? (
            <ProductCompare ids={ids} />
          ) : (
            <p className="commerce-empty">برای شروع مقایسه یک محصول دیگر انتخاب کنید.</p>
          )}
        </>
      ) : (
        <div className="commerce-empty">
          <PiScales size={48} />
          <h2>فهرست مقایسه خالی است.</h2>
          <p>از دکمه مقایسه روی کارت محصولات برای ساخت فهرست استفاده کنید.</p>
          <Link href="/shop" className="store-button">
            انتخاب محصول
          </Link>
        </div>
      )}
    </>
  );
}
