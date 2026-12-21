import { PiCheckCircle, PiWarningCircle, PiStarFill, PiSparkle } from 'react-icons/pi';
import { summarizeReviews } from './reviews';
const number = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 });

export function ReviewSummary({ id, compact = false }: { id: string; compact?: boolean }) {
  const summary = summarizeReviews(id);
  if (!summary.count) return <p>هنوز نظر نمونه‌ای ثبت نشده است.</p>;
  return (
    <section
      className={compact ? 'review-panel compact' : 'review-panel'}
      aria-label="خلاصه نظرات نمونه"
    >
      <div className="review-top">
        <div>
          <h2 className={compact ? 'text-lg font-bold' : 'title-section'}>
            <PiSparkle aria-hidden="true" /> خلاصه نظرات کاربران
          </h2>
          <p className="text-sm text-subtle">
            جمع‌بندی خودکار {number.format(summary.count)} نظر ساختگی برای نمایش قابلیت
          </p>
        </div>
        <span className="review-rating" aria-label={number.format(summary.average!) + ' از پنج'}>
          <PiStarFill aria-hidden="true" />
          <strong>{number.format(summary.average!)}</strong>
          <small>از ۵</small>
        </span>
      </div>
      <div className="review-columns">
        <div>
          <h3>
            <PiCheckCircle aria-hidden="true" /> نکات مثبت
          </h3>
          <ul>
            {summary.positive.slice(0, 4).map((t) => (
              <li key={t.label}>
                <span>{t.label}</span>
                <small>{number.format(t.count)} نظر</small>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>
            <PiWarningCircle aria-hidden="true" /> موارد قابل بهبود
          </h3>
          <ul>
            {summary.negative.slice(0, 4).map((t) => (
              <li key={t.label}>
                <span>{t.label}</span>
                <small>{number.format(t.count)} نظر</small>
              </li>
            ))}
          </ul>
          {!summary.negative.length && (
            <p className="text-sm text-subtle">در دادهٔ نمونه موردی ذکر نشده است.</p>
          )}
        </div>
      </div>
      <details className="review-details">
        <summary>مشاهدهٔ {number.format(summary.count)} نظر و امتیاز نمونه</summary>
        {summary.reviews.map((r, i) => (
          <div key={i} className="review-quote">
            <span>
              <PiStarFill aria-hidden="true" /> {number.format(r.rating)} از ۵
            </span>
            <blockquote>{r.text}</blockquote>
          </div>
        ))}
      </details>
    </section>
  );
}
