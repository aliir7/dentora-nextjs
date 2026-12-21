import { Header, Footer } from '@/features/storefront/header';
import { CartContents } from '@/features/storefront/cart-controls';
export const metadata = { title: 'سبد خرید' };
export default function Cart() {
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora py-10 min-h-[50vh]">
        <h1 className="title-section mb-6">سبد خرید</h1>
        <CartContents />
      </main>
      <Footer />
    </>
  );
}
