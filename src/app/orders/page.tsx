import { Header, Footer } from '@/features/storefront/header';
import { Orders } from '@/features/commerce/orders';
export const metadata = { title: 'سفارش‌های من' };
export default async function Page({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora py-10 min-h-[50vh]">
        <h1 className="title-section mb-6">سفارش‌های من</h1>
        <Orders selected={order} />
      </main>
      <Footer />
    </>
  );
}
