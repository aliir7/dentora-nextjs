import { origin, publicPage } from '@/lib/seo';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { PiArrowLeft } from 'react-icons/pi';
import { Header, Footer } from '@/features/storefront/header';
import { articles } from '@/features/editorial/articles';
import { ArticleCard, ArticleMeta } from '@/features/editorial/article-card';
import { Breadcrumbs, EditorialSection } from '@/features/editorial/layout';
import { products } from '@/features/storefront/data';
import { ProductCard } from '@/features/storefront/product-card';
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  return a
    ? publicPage('/magazine/' + a.slug, a.title, a.description, a.image, true)
    : { title: 'مقاله پیدا نشد' };
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) notFound();
  const related = articles
    .filter((x) => x.slug !== slug)
    .sort((x, y) => Number(y.topic === a.topic) - Number(x.topic === a.topic))
    .slice(0, 3);
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora editorial-main">
        <Breadcrumbs items={[{ title: 'مجله', href: '/magazine' }, { title: a.title }]} />
        <article>
          {origin && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  '@context': 'https://schema.org',
                  '@type': 'Article',
                  headline: a.title,
                  description: a.description,
                  inLanguage: 'fa',
                  image: origin + a.image,
                  mainEntityOfPage: origin + '/magazine/' + a.slug,
                }).replace(/</g, '\\u003c'),
              }}
            />
          )}
          <header className="article-heading">
            <ArticleMeta article={a} />
            <h1 className="title-hero">{a.title}</h1>
            <p>{a.description}</p>
          </header>
          <div className="article-cover">
            <Image src={a.image} alt={a.alt} fill sizes="(max-width:767px) 95vw, 1100px" priority />
          </div>
          <div className="article-layout">
            <aside className="article-index">
              <h2>در این مقاله</h2>
              <ol>
                {a.sections.map((s, i) => (
                  <li key={s.title}>
                    <a href={'#section-' + i}>{s.title}</a>
                  </li>
                ))}
              </ol>
              <Link className="section-link" href="/magazine">
                بازگشت به مجله <PiArrowLeft />
              </Link>
            </aside>
            <div className="article-prose">
              {a.sections.map((s, i) => (
                <section id={'section-' + i} key={s.title}>
                  <h2>{s.title}</h2>
                  <p>{s.body}</p>
                </section>
              ))}
              <p className="article-note">
                این مطلب برای راهنمایی در مرور کاتالوگ نمونه نوشته شده است و توصیه درمانی یا تأیید مشخصات
                تجاری نیست.
              </p>
            </div>
          </div>
        </article>
        <EditorialSection title="محصولات مرتبط">
          <div className="product-grid">
            {products
              .filter((p) => a.productIds.includes(p.id))
              .map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
          </div>
        </EditorialSection>
        <EditorialSection title="مطالب پیشنهادی">
          <div className="editorial-grid">
            {related.map((x) => (
              <ArticleCard key={x.slug} article={x} />
            ))}
          </div>
        </EditorialSection>
      </main>
      <Footer />
    </>
  );
}
