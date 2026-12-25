'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  PiArrowLeft,
  PiPhone,
  PiUserCircle,
  PiHeart,
  PiPackage,
  PiSignOut,
  PiScales,
  PiHouse,
  PiPencilSimple,
} from 'react-icons/pi';
import { normalizePersian } from '@/lib/format';
import { toast } from 'sonner';
import { useCommerce, useMounted } from '@/features/commerce/store';
import { ACCOUNT_KEY as KEY, ACCOUNT_EVENT } from './session';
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
          src="/images/editorial-clinic-plum.webp"
          alt="مطب مجهز دندان‌پزشکی"
          fill
          sizes="(max-width:767px) 100vw, 45vw"
          className="object-cover"
        />
        <div>
          <h2>همراه دندان‌پزشکان</h2>
          <p>تجهیزات تخصصی برای مطب شما</p>
        </div>
      </div>
      <div className="login-content">

        <h1>{step ? 'کد تأیید را وارد کنید' : 'ورود یا ثبت‌نام'}</h1>
        <p>
          {step
            ? 'کد نمونه شش‌رقمی را برای شماره ' + phone + ' وارد کنید.'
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
                window.dispatchEvent(new Event(ACCOUNT_EVENT));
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
          <div className={step ? 'otp-wrap' : 'phone-wrap'}>
          {step ? <div className="otp-cells" dir="ltr" aria-hidden="true">{Array.from({ length: 6 }, (_, index) => <span key={index} data-current={index === otp.length}>{otp[index]?.replace(/\d/, d => Number(d).toLocaleString('fa-IR')) || '–'}</span>)}</div> : null}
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
            className={step ? 'otp-field otp-native' : ''}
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
          </div>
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
  const mounted = useMounted();
  const orders = useCommerce(s => s.orders);
  const favorites = useCommerce(s => s.favorites.length);
  const compare = useCommerce(s => s.compare.length);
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
  const links = [
    { href: '/orders', Icon: PiPackage, name: 'سفارش‌های من', count: orders.length },
    { href: '/favorites', Icon: PiHeart, name: 'علاقه‌مندی‌ها', count: favorites },
    { href: '/compare', Icon: PiScales, name: 'مقایسه محصولات', count: compare },
  ];
  return (
    <section className="profile-dashboard">
      <aside className="profile-sidebar">
        <div className="profile-person"><PiUserCircle size={54} /><div><strong>کاربر دنتورا</strong><p dir="ltr">{phone}</p></div></div>
        <Link href="/profile" aria-current="page"><PiHouse /> پیشخوان</Link>
        {links.map(({href,Icon,name}) => <Link key={href} href={href}><Icon /> {name}</Link>)}
        <a href="#account-info"><PiPhone /> اطلاعات حساب</a>
        <button type="button" className="profile-logout" onClick={() => {
          try { sessionStorage.removeItem(KEY); window.dispatchEvent(new Event(ACCOUNT_EVENT)); } catch {}
          setPhone(null); router.push('/login');
        }}><PiSignOut /> خروج</button>
      </aside>
      <div className="profile-main">
        <h1 className="title-section">حساب کاربری من</h1>
        <div className="profile-welcome"><div><h2>به دنتورا خوش آمدید</h2><p>سفارش‌ها و انتخاب‌های خود را مدیریت کنید.</p></div><Image src="/images/editorial-clinic-plum.webp" alt="" fill loading="eager" sizes="(max-width:767px) 100vw, 65vw" className="object-cover" /></div>
        <div className="profile-quick">{links.map(({href,Icon,name,count}) => <Link key={href} href={href}><Icon size={28}/><div><strong>{name}</strong><p>{mounted ? count.toLocaleString('fa-IR') : '–'}</p></div><PiArrowLeft /></Link>)}</div>
        <div className="profile-panels">
          <section className="profile-recent"><h2>سفارش‌های اخیر</h2>{mounted && orders.length ? <ul>{orders.slice(0,3).map(o => <li key={o.id}><Link href={'/orders?order='+encodeURIComponent(o.id)}>سفارش {o.id} <PiArrowLeft /></Link></li>)}</ul> : <div className="profile-empty"><PiPackage size={44}/><strong>هنوز سفارشی ثبت نکرده‌اید.</strong><Link href="/shop" className="store-button">مشاهده فروشگاه</Link></div>}</section>
          <section id="account-info" className="profile-info"><h2>شماره موبایل حساب</h2><p dir="ltr">{phone}</p><Link className="section-link" href="/login"><PiPencilSimple /> ویرایش شماره با ورود مجدد</Link><small>حساب نمایشی؛ اطلاعات فقط در مرورگر نگهداری می‌شوند.</small></section>
        </div>
      </div>
    </section>
  );
}
