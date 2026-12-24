import { publicPage } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { PiArrowLeft, PiMagnifyingGlass, PiBookOpen } from 'react-icons/pi';
import { Header, Footer } from '@/features/storefront/header';
import { articles, topics, filterArticles } from '@/features/editorial/articles';
import { ArticleCard, ArticleMeta } from '@/features/editorial/article-card';
import { Breadcrumbs } from '@/features/editorial/layout';
export const metadata = publicPage(
  '/magazine',
  'مجله دنتورا',
  'راهنمای انتخاب و مقایسه تجهیزات دندان‌پزشکی و برنامه‌ریزی خرید مطب.',
);
export default async function Magazine({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; topic?: string }>;
}) {
  const params = await searchParams;
  const q = typeof params.q === 'string' ? params.q.slice(0, 120) : '';
  const topic = typeof params.topic === 'string' ? params.topic : '';
  const filtered = Boolean(q || topic);
  const list = filterArticles(q, topic);
  const featured = articles[0];
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora editorial-main">
        <Breadcrumbs items={[{ title: 'مجله دنتورا' }]} />
        <div className="editorial-page-heading">
          <div>
            <h1 className="title-hero">
              مجله دنتورا<span>.</span>
            </h1>
            <p>از انتخاب تجهیزات تا برنامه‌ریزی خرید؛ آگاهانه‌تر تصمیم بگیرید.</p>
          </div>
          <form className="editorial-search" action="/magazine">
            <label className="sr-only" htmlFor="magazine-query">
              جست‌وجوی مجله
            </label>
            <input
              id="magazine-query"
              name="q"
              defaultValue={q}
              maxLength={120}
              placeholder="عنوان یا موضوع مقاله"
            />
            {topic && <input type="hidden" name="topic" value={topic} />}
            <button aria-label="جست‌وجوی مقاله">
              <PiMagnifyingGlass size={22} />
            </button>
          </form>
        </div>
        {!filtered && (
          <section className="editorial-feature">
            <div className="editorial-feature-copy">
              <ArticleMeta article={featured} />
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
              <Link className="store-button accent-button" href={'/magazine/' + featured.slug}>
                مطالعه مقاله <PiArrowLeft size={20} />
              </Link>
            </div>
            <div className="editorial-feature-photo">
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                sizes="(max-width:767px) 96vw, 55vw"
                priority
              />
            </div>
          </section>
        )}
        <section className="store-section">
          <div className="store-section-heading">
            <h2 className="title-section">{filtered ? 'نتایج جست‌وجو' : 'تازه‌های مجله'}</h2>
            {filtered && (
              <Link className="section-link" href="/magazine">
                پاک‌کردن فیلتر
              </Link>
            )}
          </div>
          <nav className="editorial-topics" aria-label="موضوع مقالات">
            {[{ id: '', title: 'همه مقالات' }, ...topics].map((t) => {
              const search = new URLSearchParams();
              if (t.id) search.set('topic', t.id);
              if (q) search.set('q', q);
              return (
                <Link
                  key={t.id}
                  href={'/magazine' + (search.size ? '?' + search.toString() : '')}
                  aria-current={topic === t.id ? 'true' : undefined}
                >
                  {t.title}
                </Link>
              );
            })}
          </nav>
          {list.length ? (
            <div className="editorial-grid">
              {(filtered ? list : list.slice(1)).map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          ) : (
            <div className="commerce-empty">
              <PiBookOpen size={44} />
              <h3>مقاله‌ای پیدا نشد</h3>
              <p>عبارت دیگری جست‌وجو کنید یا همه موضوع‌ها را ببینید.</p>
              <Link className="store-button" href="/magazine">
                همه مقالات
              </Link>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
