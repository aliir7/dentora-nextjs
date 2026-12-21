'use client';
import Link from 'next/link';
import { PiPackage, PiCheckCircle, PiCircle, PiTruck } from 'react-icons/pi';
import { useCommerce, useMounted, orderStages } from './store';
import { Amounts } from './checkout';
import { formatToman } from '@/lib/format';
import { delivery } from './pricing';
export function Orders({ selected }: { selected?: string }) {
  const mounted = useMounted(),
    orders = useCommerce((s) => s.orders),
    advance = useCommerce((s) => s.advance);
  if (!mounted) return <p>در حال بارگذاری…</p>;
  const order = selected ? orders.find((o) => o.id === selected) : orders[0];
  if (selected && !order)
    return (
      <div className="commerce-empty">
        <PiPackage size={48} />
        <h2>این سفارش در مرورگر شما پیدا نشد.</h2>
        <Link href="/orders" className="store-button">
          نمایش سفارش‌های من
        </Link>
      </div>
    );
  if (!order)
    return (
      <div className="commerce-empty">
        <PiPackage size={48} />
        <h2>سفارشی ثبت نشده است.</h2>
        <p>پس از تکمیل خرید آزمایشی، وضعیت سفارش از اینجا قابل پیگیری است.</p>
        <Link href="/shop" className="store-button">
          مشاهده محصولات
        </Link>
      </div>
    );
  return (
    <>
      <p className="text-sm text-subtle mb-5">سفارش‌های آزمایشی تنها در همین مرورگر ذخیره می‌شوند.</p>
      <div className="checkout-grid">
        <section className="commerce-panel">
          <h2>
            <PiTruck size={25} /> پیگیری سفارش
          </h2>
          <div className="order-banner">
            <PiCheckCircle size={30} />
            <div>
              <strong>سفارش نمایشی ثبت شد</strong>
              <p>
                شناسه: <bdi>{order.id.slice(0, 8).toUpperCase()}</bdi> ·{' '}
                {new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium' }).format(
                  new Date(order.createdAt),
                )}
              </p>
            </div>
          </div>
          <ol className="order-timeline">
            {orderStages.map((stage, i) => (
              <li
                key={stage}
                data-active={i <= order.stage}
                aria-current={i === order.stage ? 'step' : undefined}
              >
                {i <= order.stage ? <PiCheckCircle size={25} /> : <PiCircle size={25} />}
                <span>{stage}</span>
              </li>
            ))}
          </ol>
          <button
            className="store-button secondary-button"
            onClick={() => advance(order.id)}
            disabled={order.stage >= orderStages.length - 1}
          >
            شبیه‌سازی مرحله بعد
          </button>
          <div className="mt-6">
            <h2>اقلام سفارش</h2>
            <ul className="checkout-lines">
              {order.lines.map((line) => (
                <li key={line.id}>
                  <Link href={'/products/' + line.id}>
                    {line.name} × {line.quantity.toLocaleString('fa-IR')}
                  </Link>
                  <strong>{formatToman(line.unitPrice * line.quantity)}</strong>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">{order.address}</p>
            <p className="text-sm text-subtle">
              روش ارسال: {delivery.find((d) => d.id === order.method)?.name}
            </p>
            <Amounts amounts={order.amounts} />
          </div>
        </section>
        <aside className="commerce-panel">
          <h2>تاریخچه سفارش‌ها</h2>
          <ul className="grid gap-2">
            {orders.map((o) => (
              <li key={o.id}>
                <Link
                  className="order-list-link"
                  aria-current={o.id === order.id ? 'page' : undefined}
                  href={'/orders?order=' + encodeURIComponent(o.id)}
                >
                  <bdi>{o.id.slice(0, 8).toUpperCase()}</bdi>
                  <span>{formatToman(o.amounts.total)}</span>
                  <small>{orderStages[o.stage]}</small>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/shop" className="section-link mt-4">
            ادامه خرید
          </Link>
        </aside>
      </div>
    </>
  );
}
