'use client';
import { useId } from 'react';
import { priceBound, priceRangeError } from './price-range';

const priceStops = [
  0, 100000, 250000, 500000, 1000000, 2000000, 5000000, 10000000, 20000000,
  50000000, 100000000, 200000000, 500000000, 1000000000,
];
const closest = (value: number) =>
  priceStops.reduce(
    (best, p, i) =>
      Math.abs(p - value) < Math.abs(priceStops[best] - value) ? i : best,
    0,
  );
const presets = [
  ['زیر ۱ میلیون', '', '999999'],
  ['۱ تا ۱۰ میلیون', '1000000', '10000000'],
  ['۱۰ تا ۵۰ میلیون', '10000000', '50000000'],
  ['بیش از ۵۰ میلیون', '50000001', ''],
];

export function formattedPrice(raw: string) {
  const amount = priceBound(raw);
  return amount !== undefined && Number.isFinite(amount)
    ? amount.toLocaleString('fa-IR')
    : raw;
}

export function PriceFields({ min, max, onChange }: {
  min: string;
  max: string;
  onChange: (range: {min: string; max: string}, immediate?: boolean) => void;
}) {
  const messageId = useId();
  const error = priceRangeError(priceBound(min), priceBound(max));
  return (
    <fieldset className="price-fields">
      <legend>محدودهٔ قیمت (تومان)</legend>
      <div className="price-inputs">
        <label>
          از مبلغ
          <input
            name="min"
            dir="ltr"
            inputMode="numeric"
            value={min}
            onChange={(event) => onChange({min: event.target.value, max})}
            onBlur={() => onChange({min: formattedPrice(min), max}, true)}
            aria-invalid={Boolean(error)}
            aria-describedby={messageId}
          />
        </label>
        <label>
          تا مبلغ
          <input
            name="max"
            dir="ltr"
            inputMode="numeric"
            value={max}
            onChange={(event) => onChange({min, max: event.target.value})}
            onBlur={() => onChange({min, max: formattedPrice(max)}, true)}
            ref={(input) => {
              input?.setCustomValidity(error);
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={messageId}
          />
        </label>
      </div>
      <div className="price-sliders">
        <label>
          حداقل قیمت
          <input
            type="range"
            min={0}
            max={priceStops.length - 1}
            value={closest(priceBound(min) || 0)}
            aria-valuetext={formattedPrice(min) || 'بدون حداقل'}
            onChange={(e) => {
              const amount = priceStops[Number(e.target.value)];
              onChange({
                min: amount ? formattedPrice(String(amount)) : '',
                max: max && (Number.isNaN(priceBound(max)) || amount > Number(priceBound(max))) ? formattedPrice(String(amount)) : max,
              }, true);
            }}
          />
        </label>
        <label>
          حداکثر قیمت
          <input
            type="range"
            min={0}
            max={priceStops.length - 1}
            value={max ? closest(priceBound(max) || 0) : priceStops.length - 1}
            aria-valuetext={formattedPrice(max) || 'بدون حداکثر'}
            onChange={(e) => {
              const i = Number(e.target.value),
                amount = priceStops[i];
              onChange({
                max: i === priceStops.length - 1 ? '' : formattedPrice(String(amount)),
                min: Number.isNaN(priceBound(min)) || (i !== priceStops.length - 1 && amount < Number(priceBound(min))) ? formattedPrice(String(amount)) : min,
              }, true);
            }}
          />
        </label>
      </div>
      <div className="price-presets">
        {presets.map(([label, low, high]) => (
          <button
            type="button"
            key={label}
            aria-pressed={
              priceBound(min) === priceBound(low) &&
              priceBound(max) === priceBound(high)
            }
            onClick={() => {
              onChange({min: formattedPrice(low), max: formattedPrice(high)}, true);
            }}
          >
            {label}
          </button>
        ))}
        {(min || max) && (
          <button
            type="button"
            onClick={() => {
              onChange({min: '', max: ''}, true);
            }}
          >
            حذف بازه
          </button>
        )}
      </div>
      <span id={messageId} className="price-message" role="status">
        {error}
      </span>
    </fieldset>
  );
}
