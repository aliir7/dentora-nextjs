'use client';
import { useId, type ComponentProps, type ReactNode } from 'react';

type InputProps = ComponentProps<'input'> & {
  label: string;
  description?: string;
  error?: string;
  icon?: ReactNode;
};
export function Input({ label, description, error, id, icon, className = '', ...props }: InputProps) {
  const generated = useId();
  const fieldId = id ?? generated;
  const describedBy =
    [description && `${fieldId}-description`, error && `${fieldId}-error`].filter(Boolean).join(' ') ||
    undefined;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={fieldId} className="text-sm font-bold">
        {label}
      </label>
      <div
        className={`flex min-h-12 items-center gap-3 rounded-dentora-control border px-3 shadow-[var(--shadow-inset)] ${error ? 'border-negative bg-negative-bg' : 'border-control bg-panel'} focus-within:ring-2 focus-within:ring-primary/40`}
      >
        {icon && (
          <span aria-hidden="true" className="text-subtle">
            {icon}
          </span>
        )}
        <input
          {...props}
          id={fieldId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-subtle ${className}`}
        />
      </div>
      {description && (
        <p id={`${fieldId}-description`} className="text-xs text-subtle">
          {description}
        </p>
      )}
      {error && (
        <p id={`${fieldId}-error`} role="alert" className="text-sm text-negative">
          {error}
        </p>
      )}
    </div>
  );
}
