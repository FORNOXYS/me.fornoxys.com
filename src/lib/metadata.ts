import type { Metadata } from 'next';
import { defaultLocale, htmlLang, locales, type Locale } from './i18n';

/** Canonical URL plus hreflang alternates for a page that exists in every language. */
export function alternates(lang: Locale, path: string): Metadata['alternates'] {
  return {
    canonical: `/${lang}${path}`,
    languages: {
      ...Object.fromEntries(locales.map((locale) => [htmlLang[locale], `/${locale}${path}`])),
      'x-default': `/${defaultLocale}${path}`,
    },
  };
}
