import type { ReactNode } from 'react';
export function SectionHeading({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 id={id} className="title-section flex items-center gap-3">
        <span aria-hidden="true" className="h-7 w-1.5 rounded-full bg-highlight" />
        {title}
      </h2>
      {children}
    </div>
  );
}
