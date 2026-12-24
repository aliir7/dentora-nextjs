import type { ReactNode } from 'react';

const tones = {
  neutral: 'bg-panel text-primary',
  accent: 'bg-highlight text-ink',
  success: 'bg-positive-bg text-positive',
  warning: 'bg-caution-bg text-caution',
  error: 'bg-negative-bg text-negative',
};
export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
