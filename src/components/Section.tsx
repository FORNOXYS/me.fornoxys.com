import type { ReactNode } from 'react';

/** A titled block: the heading sits in a left rail on wide screens. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[11rem_minmax(0,42rem)] md:py-10 print:block print:py-3">
      <h2 className="font-serif text-xl leading-snug font-semibold text-ink md:pt-0.5 print:mb-1">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
