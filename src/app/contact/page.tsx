import { publicPage } from '@/lib/seo';
import Link from 'next/link';
import { PiArrowLeft, PiPackage, PiSparkle, PiBookOpen, PiCaretDown } from 'react-icons/pi';
import { Header, Footer } from '@/features/storefront/header';
import { Breadcrumbs, EditorialSection } from '@/features/editorial/layout';
import { ContactForm } from '@/features/editorial/contact-form';
export const metadata = publicPage(
  '/contact',
  'تماس با ما',
  'راهنمای استفاده از دنتورا، دستیار خرید، سفارش‌های آزمایشی و پرسش‌های متداول.',
);
const faqs = [
  {
    q: 'آیا می‌توانم از دنتورا خرید واقعی انجام دهم؟',
    a: 'خیر. دنتورا یک فروشگاه آزمایشی است و پرداخت، ارسال یا سفارش تجاری واقعی ندارد.',
  },
  {
    q: 'چطور سفارش آزمایشی را پیگیری کنم؟',
    a: 'پس از ثبت سفارش از سبد خرید، در صفحه سفارش‌های من می‌توانید مرحله‌های نمایشی آماده‌سازی تا تحویل را تغییر دهید.',
  },
  {
    q: 'دستیار خرید چگونه پیشنهاد می‌دهد؟',
    a: 'بر اساس کلمات نیاز، دسته و بودجه، در داده‌های نمونه جست‌وجو می‌کند؛ از سرویس هوش مصنوعی خارجی استفاده نمی‌کند.',
  },
  {
    q: 'اطلاعات فرم تماس چه می‌شود؟',
    a: 'فرم فقط اعتبارسنجی سمت مرورگر را نمایش می‌دهد و پیام به هیچ سرور یا پایگاه داده‌ای ارسال نمی‌شود.',
  },
];
export default function Contact() {
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora editorial-main">
        <Breadcrumbs items={[{ title: 'تماس با ما' }]} />
        <div className="contact-heading">
          <h1 className="title-hero">چطور کمکتان کنیم؟</h1>
          <p>راه‌های دسترسی به راهنمای خرید، پیگیری سفارش و پرسش‌های متداول.</p>
        </div>
        <div className="contact-layout">
          <div>
            <div className="contact-links">
              {[
                {
                  icon: PiSparkle,
                  title: 'دستیار خرید',
                  text: 'برای یافتن محصول از کاتالوگ کمک بگیرید.',
                  href: '/assistant',
                },
                {
                  icon: PiPackage,
                  title: 'سفارش‌های من',
                  text: 'تاریخچه و وضعیت سفارش آزمایشی را ببینید.',
                  href: '/orders',
                },
                {
                  icon: PiBookOpen,
                  title: 'راهنمای خرید',
                  text: 'مطالب مرتبط با انتخاب و مقایسه تجهیزات.',
                  href: '/magazine',
                },
              ].map(({ icon: Icon, ...a }) => (
                <Link key={a.href} href={a.href}>
                  <div className="contact-link-icon">
                    <Icon size={28} />
                  </div>
                  <span>
                    <strong>{a.title}</strong>
                    <small>{a.text}</small>
                  </span>
                  <PiArrowLeft aria-hidden="true" />
                </Link>
              ))}
            </div>
            <p className="article-note mt-5">
              اطلاعات تماس تجاری یا نشانی واقعی برای این نسخه تعریف نشده است.
            </p>
          </div>
          <ContactForm />
        </div>
        <EditorialSection title="پرسش‌های متداول">
          <div className="contact-faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <PiCaretDown size={20} aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </EditorialSection>
      </main>
      <Footer />
    </>
  );
}
