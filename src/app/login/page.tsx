import { Header, Footer } from '@/features/storefront/header';
import { LoginForm } from '@/features/account/account';
export const metadata = { title: 'ورود و ثبت‌نام' };
export default function LoginPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora account-page">
        <LoginForm />
      </main>
      <Footer />
    </>
  );
}
