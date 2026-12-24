'use client';
import Image from 'next/image';
import { useState } from 'react';
import { PiMagnifyingGlassPlus, PiMagnifyingGlassMinus, PiPlus, PiMinus, PiCube } from 'react-icons/pi';
import { ImplantViewer } from '@/features/implant/viewer';
import { formatToman } from '@/lib/format';
import { AddButton } from '@/features/storefront/cart-controls';
import { FavoriteButton, CompareButton } from './saved-controls';
export function ProductGallery({ index, name, implant = false }: { index: number; name: string; implant?: boolean }) {
  const [detail, setDetail] = useState(false),
    [zoom, setZoom] = useState(false);
  const [threeD, setThreeD] = useState(false);
  const image = implant ? '/images/implant-gallery-plum.webp' : '/images/product-' + index + '.webp';
  return (
    <section aria-label="تصاویر محصول">
      <div className="gallery-stage">
        {threeD ? <ImplantViewer activateOnMount posterSrc="/images/implant-hero-plum.webp" /> : <Image
          src={image}
          alt={name}
          loading="eager"
          fetchPriority="high"
          fill
          sizes="(max-width: 900px) 90vw, 48vw"
          className="object-contain gallery-image"
          style={{ transform: 'scale(' + (zoom ? 2.2 : detail ? 1.55 : 1) + ')' }}
        />}
        {implant && <button className="gallery-model" type="button" onClick={() => setThreeD((v) => !v)}><PiCube /> {threeD ? 'بازگشت به تصاویر' : 'نمایش سه‌بعدی'}</button>}
        {!threeD && <button
          type="button"
          className="icon-action gallery-zoom"
          aria-label={zoom ? 'کاهش بزرگ‌نمایی' : 'بزرگ‌نمایی تصویر'}
          onClick={() => setZoom(!zoom)}
        >
          {zoom ? <PiMagnifyingGlassMinus size={23} /> : <PiMagnifyingGlassPlus size={23} />}
        </button>}
      </div>
      <div className="flex gap-3 mt-4">
        {[false, true].map((crop) => (
          <button
            type="button"
            key={String(crop)}
            className="gallery-thumb"
            aria-pressed={detail === crop}
            onClick={() => {
              setThreeD(false);
              setDetail(crop);
              setZoom(false);
            }}
          >
            <span>
              <Image
                src={image}
                alt=""
                fill
                sizes="96px"
                style={{ objectFit: 'contain', transform: crop ? 'scale(1.55)' : 'none' }}
              />
            </span>
            {crop ? 'نمای نزدیک' : 'نمای اصلی'}
          </button>
        ))}
      </div>
      <p className="text-xs text-subtle mt-3">نمای نزدیک، برش بزرگ‌نمایی‌شده از تصویر اصلی است.</p>
    </section>
  );
}
export function PurchaseControls({ id, price }: { id: string; price: number }) {
  const [amount, setAmount] = useState(1);
  return (
    <>
      <div className="detail-purchase">
        <div className="purchase-quantity" role="group" aria-label="تعداد محصول">
          <button
            className="icon-action"
            type="button"
            disabled={amount >= 99}
            aria-label="افزایش تعداد انتخابی"
            onClick={() => setAmount((a) => a + 1)}
          >
            <PiPlus />
          </button>
          <span aria-live="polite">{amount.toLocaleString('fa-IR')}</span>
          <button
            className="icon-action"
            type="button"
            aria-label="کاهش تعداد انتخابی"
            disabled={amount <= 1}
            onClick={() => setAmount((a) => a - 1)}
          >
            <PiMinus />
          </button>
        </div>
        <div className="detail-purchase-action"><span className="mobile-total">{formatToman(price * amount)}</span><AddButton id={id} full amount={amount} /></div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <FavoriteButton id={id} />
        <span className="text-sm">ذخیره محصول</span>
        <CompareButton id={id} />
        <span className="text-sm">مقایسه</span>
      </div>
    </>
  );
}
