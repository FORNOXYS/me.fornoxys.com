import type { Locale } from './i18n';

const intl: Record<Locale, string> = { en: 'en-US', 'zh-tw': 'zh-TW', ja: 'ja-JP' };

function parts(ym: string): [number, number] {
  const [y, m] = ym.split('-').map(Number);
  return [y, m];
}

/** "2023-04" → "Apr 2023" / "2023/04" / "2023年4月". */
export function formatMonth(ym: string, locale: Locale): string {
  const [y, m] = parts(ym);
  if (locale === 'en') {
    return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(Date.UTC(y, m - 1, 1)),
    );
  }
  if (locale === 'zh-tw') return `${y}/${String(m).padStart(2, '0')}`;
  return `${y}年${m}月`;
}

export function formatRange(start: string, end: string | null, locale: Locale, present: string): string {
  const separator = locale === 'ja' ? '～' : ' – ';
  return `${formatMonth(start, locale)}${separator}${end ? formatMonth(end, locale) : present}`;
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(intl[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(date);
}

/** Every month from `start` to `end` inclusive, as "YYYY-MM". */
export function monthsBetween(start: string, end: string): string[] {
  const [sy, sm] = parts(start);
  const [ey, em] = parts(end);
  const out: string[] = [];
  for (let y = sy, m = sm; y < ey || (y === ey && m <= em); m === 12 ? (y++, (m = 1)) : m++) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
  }
  return out;
}

export function currentMonth(): string {
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
}
