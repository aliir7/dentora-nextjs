import type { ReactNode } from 'react';
export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="grid justify-items-center gap-3 rounded-dentora-card border border-dashed border-control bg-paper p-6 text-center">
      <div
        className="grid size-12 place-items-center rounded-full bg-panel text-primary"
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3 className="font-bold">{title}</h3>
      <p className="max-w-xs text-sm text-subtle">{description}</p>
      {action}
    </div>
  );
}
