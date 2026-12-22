import { Header, Footer } from '@/features/storefront/header';
import { Profile } from '@/features/account/account';
export const metadata = { title: 'حساب کاربری' };
export default function ProfilePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="container-dentora account-page">
        <Profile />
      </main>
      <Footer />
    </>
  );
}
