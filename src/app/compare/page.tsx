import { Header, Footer } from '@/features/storefront/header';
import { Compare } from '@/features/commerce/saved-pages';
export const metadata = { title: 'مقایسه محصولات' };
export default function Page() {
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora py-10 min-h-[50vh]">
        <h1 className="title-section mb-6">مقایسه محصولات</h1>
        <Compare />
      </main>
      <Footer />
    </>
  );
}
