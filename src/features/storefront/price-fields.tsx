'use client';
import { useState, useId } from 'react';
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

function formatted(raw: string) {
  const amount = priceBound(raw);
  return amount !== undefined && Number.isFinite(amount)
    ? amount.toLocaleString('fa-IR')
    : raw;
}

export function PriceFields({ initialMin = '', initialMax = '' }) {
  const messageId = useId();
  const [min, setMin] = useState(formatted(initialMin));
  const [max, setMax] = useState(formatted(initialMax));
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
            onChange={(event) => setMin(event.target.value)}
            onBlur={() => setMin(formatted(min))}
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
            onChange={(event) => setMax(event.target.value)}
            onBlur={() => setMax(formatted(max))}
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
            aria-valuetext={formatted(min) || 'بدون حداقل'}
            onChange={(e) => {
              const amount = priceStops[Number(e.target.value)];
              setMin(amount ? formatted(String(amount)) : '');
              if (max && amount > Number(priceBound(max)))
                setMax(formatted(String(amount)));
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
            aria-valuetext={formatted(max) || 'بدون حداکثر'}
            onChange={(e) => {
              const i = Number(e.target.value),
                amount = priceStops[i];
              setMax(
                i === priceStops.length - 1 ? '' : formatted(String(amount)),
              );
              if (
                i !== priceStops.length - 1 &&
                amount < Number(priceBound(min))
              )
                setMin(formatted(String(amount)));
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
              setMin(formatted(low));
              setMax(formatted(high));
            }}
          >
            {label}
          </button>
        ))}
        {(min || max) && (
          <button
            type="button"
            onClick={() => {
              setMin('');
              setMax('');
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
