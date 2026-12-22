'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  PiArrowLeft,
  PiSparkle,
  PiCube,
  PiCaretRight,
  PiCaretLeft,
} from 'react-icons/pi';
import { ImplantViewer } from '@/features/implant/viewer';
export function StoreHero() {
  const [slide, setSlide] = useState(0);
  return (
    <section
      className="store-hero"
      aria-roledescription="اسلایدر"
      aria-label="معرفی تجهیزات دنتورا"
    >
      <div className="hero-copy" key={slide}>
        <div className="hero-eyebrow">
          <PiCube size={20} /> تجهیزات تخصصی دندان‌پزشکی
        </div>
        {slide === 0 ? (
          <>
            <h1>
              دقت در هر <span>انتخاب.</span>
            </h1>
            <p>
              از کوچک‌ترین جزء ایمپلنت تا تجهیز کامل مطب؛ تجهیزات را از نزدیک
              ببینید، مقایسه کنید و انتخاب کنید.
            </p>
          </>
        ) : (
          <>
            <h1>
              مطب شما، <span>انتخاب شما.</span>
            </h1>
            <p>
              یونیت و تجهیزات مطب را بر اساس نیاز خود بررسی کنید و در نمایشگاه
              سه‌بعدی با جزئیات آشنا شوید.
            </p>
          </>
        )}
        <div className="hero-actions">
          <Link
            className="store-button"
            href={slide === 0 ? '/shop' : '/#showroom'}
          >
            {slide === 0 ? 'مشاهده محصولات' : 'نمایشگاه یونیت'}{' '}
            <PiArrowLeft size={20} />
          </Link>
          <Link href="/assistant" className="hero-secondary">
            <PiSparkle size={20} /> راهنمای خرید
          </Link>
        </div>
        <div className="hero-slide-nav" role="group" aria-label="انتخاب اسلاید">
          <button
            type="button"
            aria-label="اسلاید قبلی"
            onClick={() => setSlide((s) => (s + 1) % 2)}
          >
            <PiCaretRight />
          </button>
          <span aria-live="polite">
            {(slide + 1).toLocaleString('fa-IR')} / ۲
          </span>
          <button
            type="button"
            aria-label="اسلاید بعدی"
            onClick={() => setSlide((s) => (s + 1) % 2)}
          >
            <PiCaretLeft />
          </button>
        </div>
      </div>
      {slide === 0 ? (
        <ImplantViewer />
      ) : (
        <div className="hero-visual hero-chair">
          <Image
            src="/images/showroom.webp"
            alt="یونیت دندان‌پزشکی در استودیو"
            fill
            sizes="(max-width:767px) 100vw, 54vw"
            className="object-cover"
          />
        </div>
      )}
    </section>
  );
}
