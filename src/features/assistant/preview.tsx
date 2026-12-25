'use client';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { PiPaperPlaneTiltFill, PiSparkle, PiArrowLeft } from 'react-icons/pi';
import Link from 'next/link';

const examples = ['مواد مصرفی تا ۲ میلیون', 'مقایسه توربین و ست آینه', 'خلاصه نظرات توربین'];

export function AssistantPreview() {
  const [draft, setDraft] = useState('');
  const router = useRouter();
  function submit(e: FormEvent) {
    e.preventDefault();
    const message = draft.trim();
    if (message) router.push('/assistant?q=' + encodeURIComponent(message));
  }

  return <section className="assistant-preview" aria-label="شروع گفت‌وگو با دستیار">
    <div className="assistant-preview-header">
      <span className="smart-icon"><PiSparkle size={24} /></span>
      <div><h3>دستیار خرید دنتورا</h3><p>نسخه آزمایشی · پردازش محلی</p></div>
      <Link href="/assistant" aria-label="ورود به گفت‌وگوی کامل"><PiArrowLeft size={22} /></Link>
    </div>
    <div className="assistant-preview-message">سلام! 👋 برای پیدا کردن تجهیزات مناسب، نام محصول یا بودجه‌تان را بگویید.</div>
    <div className="assistant-preview-examples">
      {examples.map(query => <Link key={query} href={'/assistant?q=' + encodeURIComponent(query)}>{query}</Link>)}
    </div>
    <form className="assistant-preview-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="assistant-preview-query">پیام به دستیار</label>
      <input id="assistant-preview-query" value={draft} onChange={e => setDraft(e.target.value)} maxLength={300} placeholder="پیام خود را بنویسید…" enterKeyHint="send" />
      <button type="submit" aria-label="ارسال پیام" disabled={!draft.trim()}><PiPaperPlaneTiltFill size={23} /></button>
    </form>
  </section>;
}
