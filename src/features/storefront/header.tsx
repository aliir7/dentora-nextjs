import Link from 'next/link';
import {
  PiTooth,
  PiUserCircle,
  PiCreditCard,
  PiShieldCheck,
  PiWallet,
  PiLightning,
  PiHouse,
  PiSquaresFour,
  PiCaretDown,
  PiShoppingBag,
  PiSparkle,
  PiBookOpen,
  PiHeadset,
  PiArrowLeft,
  PiArrowUp,
} from 'react-icons/pi';
import { SavedLinks } from '@/features/commerce/saved-controls';
import { CartLink } from './cart-controls';
import { categories } from './data';
import { LiveSearch } from './live-search';

export function Logo() {
  return (
    <Link href="/" className="dentora-logo" aria-label="دنتورا، صفحه اصلی">
      <span className="logo-mark">
        <PiTooth size={29} />
      </span>
      <span className="leading-none">
        <strong className="block text-[27px] font-black">دنتورا</strong>
      </span>
    </Link>
  );
}
export function Header() {
  return (
    <header id="site-header" className="store-header">
      <div className="container-dentora header-top">
        <Logo />
        <LiveSearch />
        <div className="header-actions">
          <SavedLinks />
          <CartLink />
          <Link
            className="icon-action account-link"
            href="/profile"
            aria-label="ورود و حساب کاربری"
          >
            <PiUserCircle size={25} />
          </Link>
        </div>
      </div>
      <div className="desktop-nav">
        <div className="container-dentora nav-inner">
          <details className="category-menu">
            <summary>
              <PiSquaresFour size={20} /> دسته‌بندی محصولات{' '}
              <PiCaretDown size={15} />
            </summary>
            <div className="menu-popover">
              {categories.map((c) => (
                <Link key={c.id} href={`/shop?category=${c.id}`}>
                  {c.name}
                </Link>
              ))}
            </div>
          </details>
          <Link href="/#brands">برندها</Link>
          <Link href="/shop?category=equipment">تجهیز مطب</Link>
          <Link href="/magazine">مجله دنتورا</Link>
          <Link href="/orders">سفارش‌های من</Link>
          <Link href="/assistant" className="smart-nav">
            <PiSparkle size={18} /> دستیار خرید
          </Link>
          <Link className="nav-offer" href="/contact">
            <PiHeadset size={18} /> پشتیبانی تخصصی
          </Link>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="ناوبری موبایل">
        <Link href="/">
          <PiHouse size={24} />
          خانه
        </Link>
        <Link href="/shop">
          <PiSquaresFour size={24} />
          فروشگاه
        </Link>
        <Link href="/assistant">
          <PiSparkle size={24} />
          دستیار خرید
        </Link>
        <Link href="/cart">
          <PiShoppingBag size={24} />
          سبد خرید
        </Link>
        <Link href="/magazine">
          <PiBookOpen size={24} />
          مجله
        </Link>
      </nav>
      <Link
        href="/assistant"
        className="floating-ai"
        aria-label="گفت‌وگو با دستیار خرید"
      >
        <PiSparkle size={25} />
        <span>دستیار خرید</span>
      </Link>
    </header>
  );
}
export function Footer() {
  return (
    <footer id="support" className="store-footer dentora-footer">
      <div className="container-dentora">
        <div className="footer-main">
          <div className="footer-intro">
            <Logo />
            <p>تجربه‌ای متفاوت برای کشف و مقایسه تجهیزات دندان‌پزشکی.</p>
            <Link className="footer-inline" href="/about">
              درباره دنتورا <PiArrowLeft size={16} />
            </Link>
          </div>
          <div>
            <h3>دسته‌بندی محصولات</h3>
            {categories.map((c) => (
              <Link key={c.id} href={`/shop?category=${c.id}`}>
                {c.name}
              </Link>
            ))}
          </div>
          <div>
            <h3>مسیر خرید</h3>
            <Link href="/shop">همه محصولات</Link>
            <Link href="/cart">سبد خرید</Link>
            <Link href="/favorites">علاقه‌مندی‌ها</Link>
            <Link href="/compare">مقایسه محصولات</Link>
            <Link href="/orders">سفارش‌های من</Link>
            <Link href="/#brands">برندها</Link>
          </div>
          <div>
            <h3>دنتورا</h3>
            <Link href="/magazine">مجله دنتورا</Link>
            <Link href="/about">درباره ما</Link>
            <Link href="/contact">تماس با ما</Link>
            <Link href="/#showroom">نمایشگاه سه‌بعدی</Link>
          </div>
        </div>
        <div className="footer-trust">
          <div>
            <h3>نمادها و روش‌های پرداخت</h3>
            <p>نمایشی؛ بدون مجوز یا اتصال واقعی</p>
          </div>
          <div className="trust-grid">
            {[
              { Icon: PiShieldCheck, label: 'اینماد' },
              { Icon: PiWallet, label: 'ترب‌پی' },
              { Icon: PiLightning, label: 'اسنپ‌پی' },
              { Icon: PiCreditCard, label: 'درگاه پرداخت' },
            ].map(({ Icon, label }) => (
              <div className="trust-box" key={label}>
                <Icon size={30} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>دنتورا — تجربه خرید آزمایشی</p>
          <p>
            طراحی و توسعه:{' '}
            <a
              href="https://www.alirezaeii.ir/fa"
              className="underline underline-offset-4"
            >
              علی رضایی
            </a>
          </p>
          <a
            className="footer-top-link"
            href="#site-header"
            aria-label="بازگشت به بالای صفحه"
          >
            <PiArrowUp size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
