import type { Metadata } from 'next';
import { defaultLocale, htmlLang, localeName, locales } from '@/lib/i18n';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Raymond Huang',
  icons: { icon: '/favicon.png' },
  alternates: {
    canonical: `/${defaultLocale}/`,
    languages: Object.fromEntries(locales.map((locale) => [htmlLang[locale], `/${locale}/`])),
  },
};

// A static export has no server to read Accept-Language, so the browser picks:
// the first of the reader's languages that the site has, English otherwise.
const redirect = `(function () {
  var want = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  var to = '${defaultLocale}';
  for (var i = 0; i < want.length; i++) {
    var l = String(want[i]).toLowerCase();
    if (l.indexOf('ja') === 0) { to = 'ja'; break; }
    if (l.indexOf('zh') === 0) { to = 'zh-tw'; break; }
    if (l.indexOf('en') === 0) { to = 'en'; break; }
  }
  location.replace('/' + to + '/');
})();`;

export default function RootPage() {
  return (
    <main className="mx-auto max-w-[40rem] px-6 py-24">
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}/`} />
      </noscript>
      <h1 className="font-serif text-4xl font-semibold text-ink">Raymond Huang</h1>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xl">
        {locales.map((locale) => (
          <li key={locale}>
            <a className="link" href={`/${locale}/`} lang={htmlLang[locale]} hrefLang={htmlLang[locale]}>
              {localeName[locale]}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
