'use client';
import { useState, type FormEvent } from 'react';
import { PiCheckCircle, PiPaperPlaneTilt } from 'react-icons/pi';
export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = event.currentTarget;
    const next: Record<string, string> = {};
    if (!fields.querySelector<HTMLInputElement>('#contact-name')!.value.trim())
      next.name = 'نام نمایشی را وارد کنید.';
    if (!fields.querySelector<HTMLSelectElement>('#contact-subject')!.value)
      next.subject = 'موضوع پیام را انتخاب کنید.';
    if (fields.querySelector<HTMLTextAreaElement>('#contact-message')!.value.trim().length < 10)
      next.message = 'پیام باید دست‌کم ۱۰ نویسه داشته باشد.';
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      fields.querySelector<HTMLElement>('#contact-' + first)?.focus();
      return;
    }
    setSubmitted(true);
  }
  function error(field: string) {
    return errors[field] ? (
      <p className="text-sm text-negative" role="alert" id={'error-' + field}>
        {errors[field]}
      </p>
    ) : null;
  }
  return (
    <section className="commerce-panel contact-form-panel">
      <h2>فرم تماس آزمایشی</h2>
      <p className="text-sm text-subtle mb-6">
        برای امتحان فرم از اطلاعات ساختگی استفاده کنید. پیام ارسال یا ذخیره نمی‌شود.
      </p>
      {submitted ? (
        <div className="contact-success" role="status">
          <PiCheckCircle size={48} />
          <h3>فرم با موفقیت اعتبارسنجی شد.</h3>
          <p>این فقط یک پیش‌نمایش است؛ پیامی ارسال نشده است.</p>
          <button className="store-button" type="button" onClick={() => setSubmitted(false)}>
            نوشتن پیام دیگر
          </button>
        </div>
      ) : (
        <form className="contact-form" noValidate onSubmit={submit}>
          <div className="contact-field">
            <label htmlFor="contact-name">نام نمایشی</label>
            <input
              id="contact-name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'error-name' : undefined}
              onChange={() => setErrors((e) => ({ ...e, name: '' }))}
              required
              autoComplete="off"
              maxLength={70}
              placeholder="مثلاً کاربر آزمایشی"
            />
            {error('name')}
          </div>
          <div className="contact-field">
            <label htmlFor="contact-subject">موضوع</label>
            <select
              id="contact-subject"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'error-subject' : undefined}
              onChange={() => setErrors((e) => ({ ...e, subject: '' }))}
              required
              defaultValue=""
            >
              <option value="" disabled>
                انتخاب موضوع
              </option>
              <option>راهنمای انتخاب محصول</option>
              <option>پرسش درباره سفارش نمایشی</option>
              <option>پیشنهاد بهبود تجربه کاربری</option>
            </select>
            {error('subject')}
          </div>
          <div className="contact-field">
            <label htmlFor="contact-message">پیام</label>
            <textarea
              id="contact-message"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'error-message' : undefined}
              onChange={() => setErrors((e) => ({ ...e, message: '' }))}
              rows={5}
              minLength={10}
              maxLength={600}
              required
              placeholder="پیام آزمایشی خود را بنویسید."
            />
            {error('message')}
          </div>
          <button className="store-button" type="submit">
            <PiPaperPlaneTilt size={20} /> بررسی پیام نمایشی
          </button>
        </form>
      )}
    </section>
  );
}
