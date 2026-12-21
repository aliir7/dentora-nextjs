'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { PiMapPin, PiTruck, PiReceipt, PiShieldCheck } from 'react-icons/pi';
import { useCart } from '@/features/storefront/cart-store';
import { formatToman } from '@/lib/format';
import { addresses, delivery, cartLines, calculateTotal, couponCode, type DeliveryId } from './pricing';
import { useCommerce, useMounted } from './store';
export function Amounts({ amounts }: { amounts: ReturnType<typeof calculateTotal> }) {
  return (
    <dl className="amount-list">
      <div>
        <dt>جمع محصولات</dt>
        <dd>{formatToman(amounts.subtotal)}</dd>
      </div>
      <div>
        <dt>هزینه ارسال</dt>
        <dd>{formatToman(amounts.shipping)}</dd>
      </div>
      <div>
        <dt>تخفیف</dt>
        <dd>{formatToman(amounts.discount)}</dd>
      </div>
      <div className="amount-total">
        <dt>مبلغ نهایی</dt>
        <dd>{formatToman(amounts.total)}</dd>
      </div>
    </dl>
  );
}
export function Checkout() {
  const mounted = useMounted(),
    quantities = useCart((s) => s.quantities),
    router = useRouter();
  const [address, setAddress] = useState<string>(addresses[0].id),
    [method, setMethod] = useState<DeliveryId>('standard'),
    [draft, setDraft] = useState(''),
    [code, setCode] = useState(''),
    [couponError, setCouponError] = useState(''),
    [confirmed, setConfirmed] = useState(false);
  const submitting = useRef(false);
  const lines = cartLines(quantities),
    amounts = calculateTotal(lines, method, code);
  if (!mounted) return <p>در حال بارگذاری…</p>;
  if (!lines.length)
    return (
      <div className="commerce-empty">
        <h2>سبد خرید شما خالی است</h2>
        <Link href="/shop" className="store-button">
          مشاهده محصولات
        </Link>
        <Link href="/orders" className="section-link">
          مشاهده سفارش‌ها
        </Link>
      </div>
    );
  function applyCoupon() {
    if (draft.trim().toUpperCase() === couponCode) {
      setCode(couponCode);
      setCouponError('');
    } else {
      setCouponError('کد تخفیف معتبر نیست.');
      setCode('');
    }
  }
  function submit() {
    if (submitting.current || !confirmed || !lines.length) return;
    const destination = addresses.find((a) => a.id === address);
    if (!destination) return;
    submitting.current = true;
    const id = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)), (b) =>
      b.toString(16).padStart(2, '0'),
    ).join('');
    useCommerce
      .getState()
      .register({
        id,
        createdAt: new Date().toISOString(),
        lines,
        address: destination.name + ' — ' + destination.address,
        method,
        amounts,
        coupon: code,
        stage: 0,
      });
    useCart.getState().clear();
    router.push('/orders?order=' + encodeURIComponent(id));
  }
  return (
    <div className="checkout-grid">
      <div className="grid gap-4">
        <section className="commerce-panel">
          <h2>
            <PiMapPin size={24} /> نشانی دریافت
          </h2>
          <p className="text-subtle text-sm mb-3">
            یکی از نشانی‌های آزمایشی را انتخاب کنید؛ اطلاعات شخصی دریافت نمی‌شود.
          </p>
          <fieldset>
            <legend className="sr-only">نشانی دریافت</legend>
            {addresses.map((a) => (
              <label key={a.id} className="choice-row">
                <input
                  type="radio"
                  name="address"
                  checked={address === a.id}
                  onChange={() => setAddress(a.id)}
                />
                <span>
                  <strong>{a.name}</strong>
                  <small>{a.address}</small>
                </span>
              </label>
            ))}
          </fieldset>
        </section>
        <section className="commerce-panel">
          <h2>
            <PiTruck size={24} /> روش ارسال
          </h2>
          <fieldset>
            <legend className="sr-only">روش ارسال</legend>
            {delivery.map((d) => (
              <label key={d.id} className="choice-row">
                <input
                  type="radio"
                  name="delivery"
                  checked={method === d.id}
                  onChange={() => setMethod(d.id)}
                />
                <span>
                  <strong>{d.name}</strong>
                  <small>{d.time}</small>
                </span>
                <b className="ms-auto">{formatToman(d.price)}</b>
              </label>
            ))}
          </fieldset>
        </section>
        <section className="commerce-panel">
          <h2>
            <PiShieldCheck size={24} /> ثبت آزمایشی سفارش
          </h2>
          <p className="text-subtle text-sm">
            هیچ وجهی دریافت نمی‌شود و سفارشی برای ارسال واقعی ثبت نخواهد شد.
          </p>
          <label className="choice-row">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
            />
            <span>می‌دانم این فرایند صرفاً نمایشی است.</span>
          </label>
        </section>
      </div>
      <aside className="commerce-panel checkout-summary">
        <h2>
          <PiReceipt size={24} /> خلاصه سفارش
        </h2>
        <ul className="checkout-lines">
          {lines.map((line) => (
            <li key={line.id}>
              <span>
                {line.name}
                <small> × {line.quantity.toLocaleString('fa-IR')}</small>
              </span>
              <strong>{formatToman(line.unitPrice * line.quantity)}</strong>
            </li>
          ))}
        </ul>
        <label className="block font-bold text-sm mt-4" htmlFor="coupon">
          کد تخفیف
        </label>
        <div className="coupon-row">
          <input
            id="coupon"
            dir="ltr"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setCode('');
              setCouponError('');
            }}
            placeholder={couponCode}
          />
          <button type="button" className="store-button secondary-button" onClick={applyCoupon}>
            اعمال
          </button>
        </div>
        <p className="text-xs text-subtle">
          کد آزمایشی: <bdi>{couponCode}</bdi> — ۱۰٪ تا سقف یک میلیون تومان
        </p>
        <p aria-live="polite" className="text-sm mt-2">
          {couponError || (code ? 'کد تخفیف اعمال شد.' : '')}
        </p>
        {code && (
          <button
            className="section-link"
            onClick={() => {
              setCode('');
              setDraft('');
            }}
          >
            حذف کد
          </button>
        )}
        <Amounts amounts={amounts} />
        <button className="store-button w-full" disabled={!confirmed} onClick={submit}>
          ثبت سفارش نمایشی
        </button>
        <Link className="section-link mt-4" href="/cart">
          بازگشت به سبد خرید
        </Link>
      </aside>
    </div>
  );
}
