import Link from 'next/link';
import { PiTooth, PiMagnifyingGlass, PiArrowLeft } from 'react-icons/pi';
import { Header, Footer } from '@/features/storefront/header';
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora editorial-main">
        <section className="not-found-panel">
          <div className="not-found-number" aria-hidden="true">
            <span>۴</span>
            <PiTooth />
            <span>۴</span>
          </div>
          <h1 className="title-section">صفحه پیدا نشد</h1>
          <p>به نظر می‌رسد نشانی موردنظر تغییر کرده یا وجود ندارد.</p>
          <form action="/shop" className="editorial-search">
            <label htmlFor="lost-search" className="sr-only">
              جست‌وجوی محصول
            </label>
            <input id="lost-search" name="q" placeholder="جست‌وجوی محصول" />
            <button aria-label="جست‌وجوی محصول">
              <PiMagnifyingGlass size={22} />
            </button>
          </form>
          <div className="flex flex-wrap justify-center gap-3">
            <Link className="store-button" href="/">
              بازگشت به خانه <PiArrowLeft />
            </Link>
            <Link className="store-button secondary-button" href="/shop">
              مشاهده فروشگاه
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
