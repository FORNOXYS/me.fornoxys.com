import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import '@fontsource-variable/source-sans-3/wght.css';
import '@fontsource-variable/source-serif-4/wght.css';
import '../globals.css';
import { ThemeScript } from '@/components/ThemeScript';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { getCv } from '@/lib/cv';
import { getDictionary, htmlLang, isLocale, locales, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.siteTitle, template: `%s | ${t.siteTitle}` },
    description: t.siteDescription,
    icons: { icon: '/favicon.png' },
    openGraph: { type: 'website', siteName: t.siteTitle, locale: htmlLang[lang] },
  };
}

// The heading serif for Chinese and Japanese is ~110 KB of @font-face rules
// per language, so each is linked only where it is read. scripts/fonts.mjs
// writes these files.
const cjkFont: Partial<Record<Locale, string>> = {
  'zh-tw': '/fonts/noto-serif-tc/600.css',
  ja: '/fonts/noto-serif-jp/600.css',
};

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const fontHref = cjkFont[lang];

  return (
    <html lang={htmlLang[lang]} suppressHydrationWarning>
      <head>
        <ThemeScript />
        {fontHref && <link rel="stylesheet" href={fontHref} precedence="default" />}
      </head>
      <body>
        <div className="mx-auto max-w-[70rem] px-[clamp(1.25rem,5vw,4rem)]">
          <Header lang={lang} />
          <main>{children}</main>
          <Footer lang={lang} name={getCv(lang).name} />
        </div>
      </body>
    </html>
  );
}
