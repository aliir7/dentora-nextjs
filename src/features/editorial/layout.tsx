import Link from 'next/link';
import { PiCaretLeft } from 'react-icons/pi';
import type { ReactNode } from 'react';
export function Breadcrumbs({ items }: { items: { title: string; href?: string }[] }) {
  return (
    <nav aria-label="مسیر صفحه" className="editorial-breadcrumb">
      <ol>
        <li>
          <Link href="/">خانه</Link>
        </li>
        {items.map((item, i) => (
          <li key={i}>
            <PiCaretLeft size={14} aria-hidden="true" />
            {item.href ? (
              <Link href={item.href}>{item.title}</Link>
            ) : (
              <span aria-current="page">{item.title}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function EditorialSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="store-section">
      <h2 className="title-section mb-6">{title}</h2>
      {children}
    </section>
  );
}
