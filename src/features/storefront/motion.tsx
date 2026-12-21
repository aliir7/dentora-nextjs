'use client';
import { useRef, type ReactNode } from 'react';
import { useInView } from 'motion/react';

type SectionProps = { children: ReactNode; className: string; id?: string };

export function Reveal({ children, ...props }: SectionProps) {
  const section = useRef<HTMLElement>(null);
  const entered = useInView(section, { once: true, margin: '0px 0px -24px 0px' });
  // The unenhanced server HTML remains visible even if JS never loads.
  return (
    <section ref={section} data-entered={entered} {...props}>
      {children}
    </section>
  );
}
