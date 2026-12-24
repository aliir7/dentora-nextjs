import { publicPage } from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import { PiArrowLeft, PiCube, PiListMagnifyingGlass, PiSparkle, PiShoppingBag } from 'react-icons/pi';
import { Header, Footer } from '@/features/storefront/header';
import { Breadcrumbs, EditorialSection } from '@/features/editorial/layout';
export const metadata = publicPage(
  '/about',
  'درباره دنتورا',
  'با رویکرد دنتورا در طراحی تجربه انتخاب و مقایسه تجهیزات دندان‌پزشکی آشنا شوید.',
);
export default function About() {
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora editorial-main">
        <Breadcrumbs items={[{ title: 'درباره ما' }]} />
        <section className="about-hero">
          <div>
            <h1 className="title-hero">
              انتخاب دقیق،
              <br />
              <span>تجربه‌ای متفاوت.</span>
            </h1>
            <p>
              دنتورا تجربه‌ای دیجیتال برای مرور، مقایسه و کشف تجهیزات دندان‌پزشکی است؛ جایی که طراحی
              صنعتی، اطلاعات محصول و تعامل سه‌بعدی در کنار یکدیگر قرار می‌گیرند.
            </p>
            <Link className="store-button" href="/shop">
              کشف محصولات <PiArrowLeft size={20} />
            </Link>
          </div>
          <div className="about-photo">
            <Image
              src="/images/editorial-clinic-plum.webp"
              alt="فضای نمایش تجهیزات دندان‌پزشکی و یونیت"
              fill
              priority
              sizes="(max-width:767px) 95vw, 55vw"
            />
          </div>
        </section>
        <EditorialSection title="دنتورا چگونه به انتخاب شما کمک می‌کند؟">
          <div className="about-values">
            {[
              {
                icon: PiListMagnifyingGlass,
                title: 'کاتالوگ تخصصی',
                text: 'جست‌وجو، فیلتر و مقایسه محصولات بر اساس دسته و قیمت.',
                href: '/shop',
              },
              {
                icon: PiCube,
                title: 'نمایشگاه تعاملی',
                text: 'بررسی مدل مفهومی ایمپلنت و یونیت با چرخش و بزرگ‌نمایی.',
                href: '/#showroom',
              },
              {
                icon: PiSparkle,
                title: 'پیشنهاد محصول',
                text: 'پیشنهاد بر پایه نیاز و بودجه از اطلاعات نمونه فروشگاه.',
                href: '/assistant',
              },
            ].map(({ icon: Icon, ...v }) => (
              <Link className="about-value" href={v.href} key={v.title}>
                <Icon size={34} aria-hidden="true" />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
                <PiArrowLeft aria-hidden="true" size={20} />
              </Link>
            ))}
          </div>
        </EditorialSection>
        <section className="about-manifesto store-section">
          <div>
            <h2 className="title-section">از کشف محصول تا تصمیم خرید</h2>
            <p>
              این پروژه یک نمونه‌کار طراحی و توسعه است. اطلاعات کاتالوگ، نظرات، قیمت‌ها و سفارش‌ها
              آزمایشی‌اند و هیچ فروش یا پرداخت واقعی انجام نمی‌شود. هدف، نمایش یک مسیر کامل خرید فارسی با
              تجربه بصری متفاوت است.
            </p>
          </div>
          <Link href="/magazine" className="store-button accent-button">
            مجله دنتورا <PiArrowLeft />
          </Link>
        </section>
        <EditorialSection title="این تجربه را امتحان کنید">
          <div className="contact-shortcuts">
            <Link href="/shop">
              <PiShoppingBag size={25} /> مرور فروشگاه <PiArrowLeft />
            </Link>
            <Link href="/contact">
              راهنما و تماس با ما <PiArrowLeft />
            </Link>
          </div>
        </EditorialSection>
      </main>
      <Footer />
    </>
  );
}
