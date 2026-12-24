'use client';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { PiCheckCircle, PiWarningCircle, PiStarFill, PiSparkle, PiUserCircle } from 'react-icons/pi';
import { summarizeReviews } from './reviews';
const number = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 });
export function ReviewSummary({ id, compact = false }: { id: string; compact?: boolean }) {
  const summary = summarizeReviews(id);
  const [expanded, setExpanded] = useState(compact);
  const [sort, setSort] = useState('default');
  const [writing, setWriting] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [own, setOwn] = useState<{ rating: number; text: string } | null>(null);
  useEffect(() => {
    if (compact) return;
    const frame = requestAnimationFrame(() => {
      try {
        const saved = sessionStorage.getItem('dentora-review-' + id);
        setOwn(saved ? JSON.parse(saved) : null);
      } catch { setOwn(null); }
    });
    return () => cancelAnimationFrame(frame);
  }, [id, compact]);
  if (!summary.count) return <p>هنوز نظر نمونه‌ای ثبت نشده است.</p>;
  const reviews = [...summary.reviews].sort((a,b) => sort === 'high' ? b.rating-a.rating : sort === 'low' ? a.rating-b.rating : 0);
  return (
    <section className={compact ? 'review-panel compact' : 'review-panel review-redesign'} aria-label="خلاصه نظرات نمونه">
      <div className="review-top">
        <div><h2 className={compact ? 'text-lg font-bold' : 'title-section'}>نظرات کاربران</h2><p className="text-sm text-subtle">{number.format(summary.count)} دیدگاه نمونه</p></div>
        {!compact && <button className="review-ai-button" type="button" aria-expanded={expanded} onClick={() => setExpanded(v => !v)}><PiSparkle size={22} /> {expanded ? 'بستن خلاصه هوشمند' : 'خلاصه نظرات با هوش مصنوعی'}</button>}
        {!compact && <button className="hero-secondary" type="button" aria-expanded={writing} onClick={() => { if (!writing && own) { setComment(own.text); setRating(own.rating); } setWriting(v => !v); }}>{writing ? 'بستن فرم' : own ? 'ویرایش نظر من' : 'ثبت نظر'}</button>}
      </div>
      {!compact && writing && <form className="local-review-form" onSubmit={e => {
        e.preventDefault();
        if (!comment.trim()) return;
        const entry = { rating, text: comment.trim() };
        try { sessionStorage.setItem('dentora-review-' + id, JSON.stringify(entry)); } catch {}
        setOwn(entry);setWriting(false);toast.success('نظر آزمایشی شما ثبت شد');
      }}><label>امتیاز <select value={rating} onChange={e=>setRating(Number(e.target.value))}>{[5,4,3,2,1].map(n=><option key={n} value={n}>{number.format(n)} از ۵</option>)}</select></label><label>متن نظر<textarea required maxLength={500} value={comment} onChange={e=>setComment(e.target.value)} placeholder="تجربه خود را بنویسید" /></label><small>دیدگاه فقط در نشست مرورگر ثبت می‌شود و در خلاصه نظرات نمونه محاسبه نمی‌شود.</small><button className="store-button" type="submit">ثبت نظر آزمایشی</button></form>}
      {!compact && own && <div className="review-quote"><div className="review-author"><PiUserCircle size={28}/><strong>نظر شما (آزمایشی)</strong><span>{number.format(own.rating)} از ۵</span></div><blockquote>{own.text}</blockquote></div>}
      {expanded && <div className="review-insight"><h3><PiSparkle /> خلاصه نظرات نمونه</h3><p className="text-sm text-subtle">جمع‌بندی شبیه‌سازی‌شده بر اساس {number.format(summary.count)} دیدگاه موجود</p>
        <div className="review-columns">{([{title:'نکات مثبت',Icon:PiCheckCircle,items:summary.positive},{title:'موارد قابل بهبود',Icon:PiWarningCircle,items:summary.negative}]).map(({title,Icon,items}) => <div key={title}><h3><Icon aria-hidden="true" /> {title}</h3><ul>{items.slice(0,4).map(t => <li key={t.label}><span>{t.label}</span><small>{number.format(t.count)} نظر</small></li>)}</ul>{!items.length && <p className="text-sm text-subtle">در داده نمونه موردی ذکر نشده است.</p>}</div>)}</div>
      </div>}
      <div className={compact ? '' : 'review-body'}>
        <div className="review-distribution">
          <strong>{number.format(summary.average!)}</strong><span className="rating-stars" role="img" aria-label={number.format(summary.average!)+' از پنج'}>{[1,2,3,4,5].map(i => <PiStarFill key={i} style={{opacity:i <= Math.round(summary.average!) ? 1 : .25}} />)}</span><small>{number.format(summary.count)} نظر نمونه</small>
          {!compact && [5,4,3,2,1].map(rating => { const count=reviews.filter(r=>r.rating===rating).length; return <div key={rating} className="rating-bar"><span>{number.format(rating)} ستاره</span><meter min={0} max={summary.count} value={count} aria-label={number.format(rating)+' ستاره'} /><small>{number.format(count)}</small></div>; })}
        </div>
        <details className="review-details" open={!compact || undefined}>
          <summary>مشاهدهٔ {number.format(summary.count)} نظر و امتیاز نمونه</summary>
          {!compact && <label className="review-sort">مرتب‌سازی <select value={sort} onChange={e=>setSort(e.target.value)}><option value="default">پیش‌فرض</option><option value="high">بیشترین امتیاز</option><option value="low">کمترین امتیاز</option></select></label>}
          {reviews.map((r,i)=><div key={i} className="review-quote"><div className="review-author"><PiUserCircle size={28}/><strong>دیدگاه نمونه</strong><span><PiStarFill aria-hidden="true" /> {number.format(r.rating)} از ۵</span></div><blockquote>{r.text}</blockquote></div>)}
        </details>
      </div>
    </section>
  );
}
