'use client';
import { useState } from 'react';
import { priceBound, priceRangeError } from './price-range';

const presets = [
  ['زیر ۱ میلیون', '', '999999'],
  ['۱ تا ۱۰ میلیون', '1000000', '10000000'],
  ['۱۰ تا ۵۰ میلیون', '10000000', '50000000'],
  ['بیش از ۵۰ میلیون', '50000001', ''],
];

function formatted(raw: string) {
  const amount = priceBound(raw);
  return amount !== undefined && Number.isFinite(amount) ? amount.toLocaleString('fa-IR') : raw;
}

export function PriceFields({ initialMin = '', initialMax = '' }) {
  const [min, setMin] = useState(formatted(initialMin));
  const [max, setMax] = useState(formatted(initialMax));
  const error = priceRangeError(priceBound(min), priceBound(max));
  return (
    <fieldset className="price-fields">
      <legend>محدودهٔ قیمت (تومان)</legend>
      <div className="price-inputs">
        <label>از مبلغ<input name="min" dir="ltr" inputMode="numeric" value={min}
          onChange={event => setMin(event.target.value)} onBlur={() => setMin(formatted(min))}
          aria-invalid={Boolean(error)} aria-describedby="price-message" /></label>
        <label>تا مبلغ<input name="max" dir="ltr" inputMode="numeric" value={max}
          onChange={event => setMax(event.target.value)} onBlur={() => setMax(formatted(max))}
          ref={input => { input?.setCustomValidity(error); }}
          aria-invalid={Boolean(error)} aria-describedby="price-message" /></label>
      </div>
      <div className="price-presets">
        {presets.map(([label, low, high]) => (
          <button type="button" key={label} aria-pressed={priceBound(min) === priceBound(low) && priceBound(max) === priceBound(high)}
            onClick={() => { setMin(formatted(low)); setMax(formatted(high)); }}>{label}</button>
        ))}
        {(min || max) && <button type="button" onClick={() => { setMin(''); setMax(''); }}>حذف بازه</button>}
      </div>
      <span id="price-message" role="status">{error}</span>
    </fieldset>
  );
}
