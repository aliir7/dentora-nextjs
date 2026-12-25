'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { PiPause, PiPlay, PiCaretLeft, PiCaretRight } from 'react-icons/pi';

export function BrandSlider({ brands }: { brands: readonly string[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const interacting = useRef(false);
  const resumeAt = useRef(0);

  function advance(direction = 1, loop = false) {
    const node = rail.current;
    if (!node) return;
    const max = node.scrollWidth - node.clientWidth;
    const position = Math.abs(node.scrollLeft);
    if (max < 2) return;
    const step = (node.firstElementChild?.getBoundingClientRect().width || 140) + 16;
    const next = loop && position >= max - 2 ? 0 : Math.max(0, Math.min(max, position + direction * step));
    node.scrollTo({ left: -next, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !interacting.current && Date.now() >= resumeAt.current && !matchMedia('(prefers-reduced-motion: reduce)').matches) advance(1, true);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return <div className="brand-slider" onMouseEnter={() => { interacting.current = true; }} onMouseLeave={() => { interacting.current = false; }} onFocusCapture={() => { interacting.current = true; }} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) interacting.current = false; }}>
    <div className="brand-slider-rail" ref={rail} onPointerDown={() => { resumeAt.current = Date.now() + 8000; }} aria-label="برندهای منتخب">
      {brands.map(brand => <Link key={brand} href={'/shop?brand=' + encodeURIComponent(brand)}><bdi>{brand}</bdi></Link>)}
    </div>
    <div className="brand-slider-controls" aria-label="کنترل اسلایدر برندها">
      <button type="button" onClick={() => advance(-1)} aria-label="برند قبلی"><PiCaretRight /></button>
      <button type="button" onClick={() => setPaused(p => !p)} aria-label={paused ? 'پخش خودکار برندها' : 'توقف حرکت خودکار برندها'}>{paused ? <PiPlay /> : <PiPause />}</button>
      <button type="button" onClick={() => advance()} aria-label="برند بعدی"><PiCaretLeft /></button>
    </div>
  </div>;
}
