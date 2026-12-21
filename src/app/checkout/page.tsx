import { Header, Footer } from '@/features/storefront/header';
import { Checkout } from '@/features/commerce/checkout';
export const metadata = { title: 'تسویه‌حساب' };
export default function Page() {
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora py-10 min-h-[50vh]">
        <h1 className="title-section mb-6">تسویه‌حساب</h1>
        <Checkout />
      </main>
      <Footer />
    </>
  );
}
