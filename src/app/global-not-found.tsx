import type { Metadata } from 'next';
import '@fontsource-variable/source-sans-3/wght.css';
import '@fontsource-variable/source-serif-4/wght.css';
import './globals.css';
import { ThemeScript } from '@/components/ThemeScript';
import { getDictionary, htmlLang, locales } from '@/lib/i18n';

export const metadata: Metadata = { title: 'Page not found', icons: { icon: '/favicon.png' } };

// Served for any address that matches no page, in any language, so it says
// the same thing in all three.
export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <main className="mx-auto max-w-[40rem] space-y-10 px-6 py-24">
          {locales.map((locale) => {
            const t = getDictionary(locale).notFound;
            return (
              <section key={locale} lang={htmlLang[locale]}>
                <h1 className="font-serif text-3xl font-semibold text-ink">{t.title}</h1>
                <p className="mt-2">{t.text}</p>
                <p className="mt-2">
                  <a className="link" href={`/${locale}/`}>
                    {t.home}
                  </a>
                </p>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
