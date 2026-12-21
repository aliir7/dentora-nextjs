import { AssistantChat } from '@/features/assistant/chat';
import { Header, Footer } from '@/features/storefront/header';
import Link from 'next/link';
import { PiSparkle } from 'react-icons/pi';

export const metadata = {
  title: 'دستیار خرید دنتورا',
  description: 'تجربه نمایشی پیشنهاد محصولات و خلاصه نظرات در دنتورا',
};

export default async function AssistantPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const query = (await searchParams).q;
  const initialQuery = typeof query === 'string' ? query.trim().slice(0, 300) : '';
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora smart-page">
        <nav aria-label="مسیر صفحه" className="text-sm text-subtle mb-4">
          <Link href="/">خانه</Link> / دستیار خرید
        </nav>
        <div className="smart-heading">
          <span className="flex items-center gap-2 text-primary font-bold text-sm">
            <PiSparkle size={22} /> انتخاب آگاهانه با دنتورا
          </span>
          <h1 className="title-hero !text-4xl">دستیار هوشمند خرید</h1>
          <p className="text-subtle">محصولات را بر اساس نیاز و بودجه بررسی کنید و مقایسه کنید.</p>
        </div>
        <AssistantChat key={initialQuery} initialQuery={initialQuery} />
      </main>
      <Footer />
    </>
  );
}
