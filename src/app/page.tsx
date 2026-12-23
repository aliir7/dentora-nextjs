import { publicPage } from '@/lib/seo';
import { Reveal } from '@/features/storefront/motion';
import { StoreHero } from '@/features/storefront/hero';
import { Showroom } from '@/features/showroom/viewer';
import Link from 'next/link';
import {
  PiArrowLeft,
  PiSparkle,
  PiShieldCheck,
  PiPackage,
  PiHeadset,
} from 'react-icons/pi';
import { Header, Footer } from '@/features/storefront/header';
import { ArticleCard } from '@/features/editorial/article-card';
import { articles } from '@/features/editorial/articles';
import { Stories } from '@/features/storefront/stories';
import { AssistantChat } from '@/features/assistant/chat';
import { ProductImage } from '@/features/storefront/product-image';
import { ProductCard } from '@/features/storefront/product-card';
import { brands, categories, products } from '@/features/storefront/data';

export const metadata = publicPage(
  '/',
  'تجهیزات دندان‌پزشکی',
  'کاتالوگ فارسی تجهیزات دندان‌پزشکی با نمایشگاه سه‌بعدی، مقایسه محصولات و دستیار انتخاب دنتورا.',
);
function Heading({
  title,
  subtitle,
  href,
}: {
  title: string;
  subtitle?: string;
  href?: string;
}) {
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
          <StoreHero />
          <Reveal className="store-section">
            <Heading
              title="تجهیزات مورد نیاز مطب"

              href="/shop"
            />
            <div className="category-grid">
              {categories.map((c) => (
                <Link
                  className="category-card"
                  href={`/shop?category=${c.id}`}
                  key={c.id}
                >
                  <ProductImage
                    src={c.id === 'endo' ? undefined : `/images/category-${c.id}.webp`}
                    index={c.image}
                    alt=""
                    className="category-photo"
                  />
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
              <Link className="section-link" href="/shop?offers=1">
                همه پیشنهادها <PiArrowLeft />
              </Link>
            </div>
            <div className="offer-products">
              {products
                .filter((p) => p.oldPrice)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </Reveal>
          <Reveal className="home-ai store-section" id="assistant">
            <div className="home-ai-copy">
              <div className="ai-orb">
                <PiSparkle size={44} />
              </div>
              <h2>
                با دنتورا
                <br />
                هوشمندانه انتخاب کنید.
              </h2>
              <p>
                نیاز و بودجه‌تان را بگویید. دستیار خرید، کاتالوگ را بررسی و
                گزینه‌های مرتبط را معرفی می‌کند.
              </p>
              <Link href="/assistant" className="hero-secondary">
                ورود به گفت‌وگوی کامل <PiArrowLeft />
              </Link>
            </div>
            <AssistantChat initialQuery="" embedded />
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
                <Link
                  key={b}
                  href={`/shop?brand=${encodeURIComponent(b)}`}
                  dir="ltr"
                >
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
