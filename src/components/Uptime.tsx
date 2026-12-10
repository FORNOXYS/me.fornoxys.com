import type { CSSProperties } from 'react';
import { currentMonth, formatMonth, monthsBetween } from '@/lib/format';
import { getDictionary, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';

/**
 * A status-page bar: one tick per month on call for production. Every tick is
 * "up" because the claim it draws is "zero major outages"; if that ever stops
 * being true, this component has to change, not just its label.
 */
export function Uptime({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).uptime;
  const months = monthsBetween(site.oncall.start, site.oncall.end ?? currentMonth());
  const first = months[0];
  const last = months[months.length - 1];

  return (
    <figure role="img" aria-label={t.summary(months.length)} className="mt-12 max-w-[58rem]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="font-medium text-ink">{t.title}</span>
        <span className="font-semibold text-up-ink">{t.count}</span>
      </div>
      <div className="mt-3 flex h-11 gap-[2px] sm:gap-[3px]">
        {months.map((month, i) => (
          <span
            key={month}
            title={t.month(formatMonth(month, lang))}
            style={{ '--i': i } as CSSProperties}
            className="tick flex-1 rounded-[2px] bg-up"
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-sm text-muted">
        <span>{formatMonth(first, lang)}</span>
        <span>{formatMonth(last, lang)}</span>
      </div>
    </figure>
  );
}
