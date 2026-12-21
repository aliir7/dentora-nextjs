import { Header, Footer } from '@/features/storefront/header';
import { Favorites } from '@/features/commerce/saved-pages';
export const metadata = { title: 'علاقه‌مندی‌ها' };
export default function Page() {
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora py-10 min-h-[50vh]">
        <h1 className="title-section mb-6">علاقه‌مندی‌ها</h1>
        <Favorites />
      </main>
      <Footer />
    </>
  );
}
