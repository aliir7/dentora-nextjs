'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useSyncExternalStore, type ComponentProps } from 'react';
import { PiCaretDown, PiSparkle, PiSquaresFour, PiUserCircle } from 'react-icons/pi';
import { ACCOUNT_KEY, ACCOUNT_EVENT } from '@/features/account/session';
import { categories } from './data';

export function NavLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const exact = pathname === href;
  const section = href !== '/' && (
    pathname.startsWith(href + '/') ||
    (href === '/shop' && pathname.startsWith('/products/')) ||
    (href === '/cart' && pathname === '/checkout')
  );
  return <Link href={href} aria-current={exact ? 'page' : section ? 'location' : undefined} {...props} />;
}

export function CategoryMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) {
        menu.current.open = false;
      }
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus();
        event.preventDefault();
      }
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);
  return (
    <details className="category-menu" ref={menu}>
      <summary><PiSquaresFour size={20} /> دسته‌بندی محصولات <PiCaretDown size={15} /></summary>
      <div className="menu-popover">
        {categories.map(c => (
          <Link key={c.id} href={`/shop?category=${c.id}`} onClick={() => { if (menu.current) menu.current.open = false; }}>
            {c.name}
          </Link>
        ))}
      </div>
    </details>
  );
}

export function FloatingAssistant() {
  const pathname = usePathname();
  if (pathname === '/assistant') return null;
  return (
    <Link href="/assistant" className="floating-ai" aria-label="گفت‌وگو با دستیار خرید">
      <PiSparkle size={25} /><span>دستیار خرید</span>
    </Link>
  );
}

function subscribeAccount(callback: () => void) {
  window.addEventListener(ACCOUNT_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(ACCOUNT_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}
function accountSnapshot() {
  try { return Boolean(sessionStorage.getItem(ACCOUNT_KEY)); } catch { return false; }
}
export function MobileAccountLink() {
  const loggedIn = useSyncExternalStore(subscribeAccount, accountSnapshot, () => false);
  return <NavLink href={loggedIn ? '/profile' : '/login'} aria-label={loggedIn ? 'حساب من' : 'ورود و ثبت‌نام'}>
    <PiUserCircle size={24} aria-hidden="true" />
    {loggedIn ? 'حساب من' : 'ورود'}
  </NavLink>;
}
