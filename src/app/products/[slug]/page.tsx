import { publicPage } from '@/lib/seo';
import { ReviewSummary } from '@/features/assistant/review-summary';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header, Footer } from '@/features/storefront/header';
import { ProductGallery, PurchaseControls } from '@/features/commerce/product-detail';
import { ProductCard } from '@/features/storefront/product-card';
import { PiPackage, PiShoppingBag, PiStarFill } from 'react-icons/pi';
import { products, categories } from '@/features/storefront/data';
import { summarizeReviews } from '@/features/assistant/reviews';
import { formatToman } from '@/lib/format';
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((p) => p.id === slug);
  return p
    ? publicPage('/products/' + p.id, p.name, p.description, '/images/product-' + p.image + '.webp')
    : { title: 'محصول پیدا نشد' };
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((p) => p.id === slug);
  if (!p) notFound();
  const category = categories.find((c) => c.id === p.category);
  const reviews = summarizeReviews(p.id);
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora product-detail-page">
        <div className="text-sm text-subtle">
          <Link href="/shop">فروشگاه</Link> /{' '}
          <Link href={`/shop?category=${p.category}`}>{category?.name}</Link>
        </div>
        <div className="detail-top">
          <ProductGallery index={p.image} name={p.name} implant={p.id === 'implant-kit'} />
          <div className="detail-buy-panel">
            <p dir="ltr" className="text-right text-subtle">
              {p.brand}
            </p>
            <h1>{p.name}</h1>
            {reviews.average !== null && <a className="detail-rating" href="#reviews"><PiStarFill /> {reviews.average.toLocaleString('fa-IR', { maximumFractionDigits: 1 })} <span>({reviews.count.toLocaleString('fa-IR')} نظر نمونه)</span></a>}
            <p className="detail-category">{category?.name}</p>
            <p className="text-subtle mt-4">{p.description}</p>
            <p className="detail-price">{formatToman(p.price)}</p>
            {p.oldPrice && <del className="text-sm text-subtle">{formatToman(p.oldPrice)}</del>}
            <PurchaseControls id={p.id} price={p.price} />
            <Link href="/cart" className="section-link mt-5">
              <PiShoppingBag size={20} /> مشاهده سبد خرید
            </Link>
            <div className="detail-meta">
              <PiPackage size={23} />
              <div>
                <strong>روش‌های ارسال</strong>
                <p className="text-xs text-subtle">عادی یا سریع، در مرحله تسویه‌حساب نمایشی</p>
              </div>
            </div>
            <p className="mt-5 text-xs text-subtle">
              اطلاعات و قیمت‌ها برای نمایش عملکرد فروشگاه نمونه هستند.
            </p>
          </div>
        </div>
        <nav className="detail-tabs" aria-label="بخش‌های محصول">
          <a href="#overview">معرفی محصول</a><a href="#specifications">مشخصات فنی</a><a href="#reviews">نظرات کاربران</a>
        </nav>
        <section id="overview" className="detail-overview">
          <h2 className="title-section">معرفی محصول</h2><p>{p.description}</p>
        </section>
        <section id="specifications" className="store-section commerce-panel">
          <h2 className="title-section mb-4">مشخصات محصول</h2>
          <dl className="spec-list">
            <div>
              <dt>نام</dt>
              <dd>{p.name}</dd>
            </div>
            <div>
              <dt>برند</dt>
              <dd>
                <bdi>{p.brand}</bdi>
              </dd>
            </div>
            <div>
              <dt>گروه محصول</dt>
              <dd>{category?.name}</dd>
            </div>
          </dl>
          <p className="text-subtle mt-4">{p.description}</p>
        </section>
        <div className="store-section" id="reviews">
          <ReviewSummary id={p.id} />
          <Link
            className="section-link mt-3"
            href={'/assistant?q=' + encodeURIComponent('نظرات ' + p.name)}
          >
            بررسی بیشتر با دستیار خرید
          </Link>
        </div>
        <section className="store-section">
          <h2 className="title-section mb-4">محصولات مرتبط</h2>
          <div className="product-grid">
            {products
              .filter((x) => x.id !== p.id)
              .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
              .slice(0, 4)
              .map((x) => (
                <ProductCard key={x.id} product={x} />
              ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
