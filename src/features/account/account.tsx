'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  PiArrowLeft,
  PiArrowRight,
  PiPhone,
  PiUserCircle,
  PiHeart,
  PiPackage,
  PiSignOut,
} from 'react-icons/pi';
import { normalizePersian } from '@/lib/format';
import { toast } from 'sonner';
const KEY = 'dentora-demo-account';
export function LoginForm() {
  const [phone, setPhone] = useState(''),
    [otp, setOtp] = useState(''),
    [step, setStep] = useState(false),
    [error, setError] = useState(''),
    [seconds, setSeconds] = useState(0);
  const field = useRef<HTMLInputElement>(null),
    router = useRouter();
  useEffect(() => {
    if (!seconds) return;
    const timeout = setTimeout(
      () => setSeconds((s) => Math.max(0, s - 1)),
      1000,
    );
    return () => clearTimeout(timeout);
  }, [seconds]);
  function send() {
    setError('');
    setOtp('');
    setStep(true);
    setSeconds(60);
    requestAnimationFrame(() => field.current?.focus());
  }
  return (
    <section className="login-shell">
      <div className="login-visual">
        <Image
          src="/images/hero.webp"
          alt="نمای تفکیک‌شده ایمپلنت"
          fill
          sizes="(max-width:767px) 100vw, 45vw"
          className="object-cover"
        />
        <div>
          <h2>دقت در هر انتخاب.</h2>
          <p>حساب کاربری دنتورا</p>
        </div>
      </div>
      <div className="login-content">
        <Link href="/" className="section-link">
          <PiArrowRight /> بازگشت به خانه
        </Link>
        <span className="account-symbol">
          <PiPhone size={32} />
        </span>
        <h1>{step ? 'تأیید شماره موبایل' : 'ورود یا ثبت‌نام'}</h1>
        <p>
          {step
            ? 'کد نمونه شش‌رقمی را وارد کنید.'
            : 'برای ادامه، شماره موبایل خود را وارد کنید.'}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!step) {
              if (!/^09\d{9}$/.test(phone)) {
                setError('شماره موبایل را با ۰۹ و ۱۱ رقم وارد کنید.');
                return;
              }
              send();
            } else if (otp === '123456') {
              try {
                sessionStorage.setItem(KEY, phone);
              } catch {
                setError('ذخیره حساب در مرورگر امکان‌پذیر نیست.');
                return;
              }
              toast.success('ورود آزمایشی موفق بود');
              router.push('/profile');
            } else setError('کد وارد شده صحیح نیست.');
          }}
        >
          <label htmlFor="account-input">
            {step ? 'کد ورود' : 'شماره موبایل'}
          </label>
          <input
            ref={field}
            id="account-input"
            dir="ltr"
            type="text"
            inputMode={step ? 'numeric' : 'tel'}
            autoComplete={step ? 'one-time-code' : 'tel-national'}
            value={step ? otp : phone}
            maxLength={step ? 6 : 11}
            aria-invalid={Boolean(error)}
            aria-describedby="account-error"
            className={step ? 'otp-field' : ''}
            onChange={(e) => {
              const val = normalizePersian(e.target.value)
                .replace(/\D/g, '')
                .slice(0, step ? 6 : 11);
              if (step) setOtp(val);
              else setPhone(val);
              setError('');
            }}
            placeholder={step ? '123456' : '09xxxxxxxxx'}
          />
          <span id="account-error" role="alert">
            {error}
          </span>
          {step && (
            <div className="otp-actions">
              <button
                type="button"
                onClick={() => {
                  setStep(false);
                  setError('');
                }}
              >
                ویرایش شماره
              </button>
              <button type="button" disabled={seconds > 0} onClick={send}>
                {seconds
                  ? seconds.toLocaleString('fa-IR') + ' ثانیه تا ارسال مجدد'
                  : 'دریافت مجدد'}
              </button>
            </div>
          )}
          <button className="store-button" type="submit">
            {step ? 'تأیید و ورود' : 'دریافت کد ورود'} <PiArrowLeft />
          </button>
        </form>
        <small>
          ورود نمایشی است؛ پیامکی ارسال نمی‌شود.{step && ' کد آزمایشی: ۱۲۳۴۵۶'}
        </small>
      </div>
    </section>
  );
}
export function Profile() {
  const [phone, setPhone] = useState<string | null | undefined>(undefined),
    router = useRouter();
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        setPhone(sessionStorage.getItem(KEY));
      } catch {
        setPhone(null);
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);
  if (phone === undefined) return <p role="status">در حال بارگذاری حساب…</p>;
  if (!phone)
    return (
      <section className="commerce-empty">
        <PiUserCircle size={54} />
        <h1 className="title-section">حساب کاربری</h1>
        <p>برای مشاهده حساب آزمایشی وارد شوید.</p>
        <Link href="/login" className="store-button">
          ورود با شماره موبایل
        </Link>
      </section>
    );
  return (
    <section className="profile-shell">
      <div className="profile-heading">
        <PiUserCircle size={60} />
        <div>
          <h1>حساب کاربری من</h1>
          <p dir="ltr">{phone}</p>
        </div>
        <button
          className="hero-secondary"
          onClick={() => {
            try {
              sessionStorage.removeItem(KEY);
            } catch {}
            setPhone(null);
            router.push('/login');
          }}
        >
          <PiSignOut /> خروج
        </button>
      </div>
      <p>حساب نمایشی؛ اطلاعات فقط در نشست مرورگر نگهداری می‌شوند.</p>
      <div className="profile-links">
        <Link href="/orders">
          <PiPackage size={32} /> سفارش‌های من <PiArrowLeft />
        </Link>
        <Link href="/favorites">
          <PiHeart size={32} /> علاقه‌مندی‌ها <PiArrowLeft />
        </Link>
      </div>
    </section>
  );
}
