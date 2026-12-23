import Link from 'next/link';
import { PiArrowLeft } from 'react-icons/pi';
import { Logo } from '@/features/storefront/header';
import { LoginForm } from '@/features/account/account';
export const metadata = { title: 'ورود و ثبت‌نام' };
export default function LoginPage() {
  return (
    <div className="account-layout">
      <header className="container-dentora account-header"><Logo /><Link href="/shop" className="hero-secondary">بازگشت به فروشگاه <PiArrowLeft /></Link></header>
      <main id="main-content" className="container-dentora account-page"><LoginForm /></main>
    </div>
  );
}
