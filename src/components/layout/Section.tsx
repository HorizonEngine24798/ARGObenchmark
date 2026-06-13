import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

type SectionProps = {
  id: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
  return (
    <section id={id} className={cn('scroll-mt-24 py-12 md:py-16', className)}>
      {(eyebrow || title || description) && (
        <div className="mb-7 max-w-3xl">
          {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-300">{eyebrow}</p> : null}
          {title ? <h2 className="mt-2 text-2xl font-semibold tracking-normal text-white md:text-3xl">{title}</h2> : null}
          {description ? <p className="mt-3 text-sm leading-6 text-slate-300 md:text-base">{description}</p> : null}
        </div>
      )}
      {children}
    </section>
  );
}
