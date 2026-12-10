'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { htmlLang, localeName, locales, type Locale } from '@/lib/i18n';

/** Links to the page being read, in each language. */
export function LangSwitch({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}/`;
  const rest = pathname.replace(/^\/[^/]+/, '') || '/';

  return (
    <nav aria-label={label}>
      <ul className="flex gap-x-4 text-base">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={`/${locale}${rest}`}
              lang={htmlLang[locale]}
              hrefLang={htmlLang[locale]}
              aria-current={locale === current ? 'true' : undefined}
              className={
                locale === current
                  ? 'font-sans font-semibold text-ink'
                  : 'font-sans text-muted underline-offset-4 hover:text-ink hover:underline'
              }
            >
              {localeName[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
