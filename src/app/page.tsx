import { publicPage } from '@/lib/seo';
import { Reveal } from '@/features/storefront/motion';
import { ImplantViewer } from '@/features/implant/viewer';
import { Showroom } from '@/features/showroom/viewer';
import Link from 'next/link';
import {
  PiArrowLeft,
  PiSparkle,
  PiShieldCheck,
  PiPackage,
  PiHeadset,
  PiPaperPlaneTiltFill,
} from 'react-icons/pi';
import { Header, Footer } from '@/features/storefront/header';
import { ArticleCard } from '@/features/editorial/article-card';
import { articles } from '@/features/editorial/articles';
import { Stories } from '@/features/storefront/stories';
import { ProductImage } from '@/features/storefront/product-image';
import { ProductCard } from '@/features/storefront/product-card';
import { brands, categories, products } from '@/features/storefront/data';

export const metadata = publicPage(
  '/',
  'تجهیزات دندان‌پزشکی',
  'کاتالوگ فارسی تجهیزات دندان‌پزشکی با نمایشگاه سه‌بعدی، مقایسه محصولات و دستیار انتخاب دنتورا.',
);
function Heading({ title, subtitle, href }: { title: string; subtitle?: string; href?: string }) {
  return (
    <div className="store-section-heading">
      <div>
        <h2 className="title-section">{title}</h2>
        {subtitle && <p className="text-sm text-subtle mt-1">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="section-link">
          مشاهده همه <PiArrowLeft size={18} />
        </Link>
      )}
    </div>
  );
}
export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="dentora-home">
        <div className="container-dentora">
          <Stories />
          <section className="store-hero">
            <div className="hero-copy">
              <h1>دقت در هر انتخاب</h1>
              <p>تجهیزات تخصصی دندان‌پزشکی</p>
              <Link className="store-button" href="/shop">مشاهده محصولات <PiArrowLeft size={20} /></Link>
            </div>
            <ImplantViewer />
          </section>
          <Reveal className="store-section">
            <Heading
              title="تجهیزات مورد نیاز مطب"
              
              href="/shop"
            />
            <div className="category-grid">
              {categories.slice(0, 5).map((c) => (
                <Link className="category-card" href={`/shop?category=${c.id}`} key={c.id}>
                  <ProductImage src={`/images/category-${c.id}.webp`} index={c.image} alt="" className="category-photo" />
                  <div className="category-label">
                    <span>{c.name}</span>
                    <PiArrowLeft size={18} />
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal className="offers-panel" id="offers">
            <div className="offers-intro">
              <h2>پیشنهادهای ویژه</h2>
              <Link className="section-link" href="/shop?offers=1">همه پیشنهادها <PiArrowLeft /></Link>
            </div>
            <div className="offer-products">
              {products
                .filter((p) => p.oldPrice)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </Reveal>
          <Reveal className="assistant-panel store-section" id="assistant">
            <div>
              <span className="inline-flex items-center gap-2 text-primary font-bold text-sm">
                <PiSparkle size={23} /> راهنمای خرید
              </span>
              <h2 className="title-section mt-2">دستیار هوشمند دنتورا</h2>
              <p className="text-subtle mt-2 max-w-lg">
                بر اساس نیاز و بودجهٔ شما
              </p>
              <form action="/assistant" className="assistant-search mt-4">
                <input
                  name="q"
                  aria-label="نیاز خود را وارد کنید"
                  maxLength={300}
                  placeholder="مثلاً مواد مصرفی تا ۲ میلیون"
                />
                <button className="store-button" type="submit">
                  <PiPaperPlaneTiltFill size={20} /> دریافت پیشنهاد
                </button>
              </form>
              <Link className="section-link mt-2" href="/assistant">
                گفت‌وگو با دستیار و خلاصه نظرات <PiArrowLeft size={16} />
              </Link>
            </div>
            <div className="assistant-picks">
              {[products[4], products[5]].map((p) => (
                <Link href={`/products/${p.id}`} key={p.id}>
                  <ProductImage index={p.image} alt="" className="rounded-2xl" />
                  <span>{p.name}</span>
                  <small>{p.id === "chair" ? "برای تجهیز مطب" : "برای استریل ابزار"}</small>
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal className="store-section">
            <Heading
              title="محصولات پرفروش"
              
              href="/shop"
            />
            <div className="product-grid">
              {[products[4], products[9], products[1], products[5]].map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </Reveal>
          <Showroom />
          <Reveal className="store-section" id="brands">
            <Heading title="برندهای منتخب" />
            <div className="brand-row">
              {brands.map((b) => (
                <Link key={b} href={`/shop?brand=${encodeURIComponent(b)}`} dir="ltr">
                  {b}
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal className="store-section" id="guide">
            <Heading
              title="مجله دنتورا"
              
              href="/magazine"
            />
            <div className="editorial-grid">
              {articles.slice(0, 3).map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </Reveal>
          <Reveal className="assurance-row store-section">
            {[
              { Icon: PiShieldCheck, title: 'اطلاعات شفاف محصولات' },
              { Icon: PiPackage, title: 'دسته‌بندی تخصصی' },
              { Icon: PiHeadset, title: 'راهنمای انتخاب تجهیزات' },
            ].map(({ Icon, title }) => (
              <div key={title}>
                <Icon size={28} />
                <strong>{title}</strong>
              </div>
            ))}
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
