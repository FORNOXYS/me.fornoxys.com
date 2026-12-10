import Link from 'next/link';
import { getDictionary, type Locale } from '@/lib/i18n';
import { LangSwitch } from './LangSwitch';
import { ThemeToggle } from './ThemeToggle';

export function Header({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const navLink = 'text-ink underline-offset-4 hover:underline';

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-6 print:hidden">
      <Link href={`/${lang}/`} className="flex items-center gap-3 font-serif text-xl font-semibold text-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/fornoxys-mark-black.png" alt="" width={629} height={458} className="brand-mark h-7 w-auto" />
        {t.siteTitle}
      </Link>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
        <nav aria-label={t.nav.main}>
          <ul className="flex gap-x-6">
            <li>
              <Link href={`/${lang}/cv/`} className={navLink}>
                {t.nav.cv}
              </Link>
            </li>
          </ul>
        </nav>
        <LangSwitch current={lang} label={t.nav.language} />
        <ThemeToggle label={t.nav.theme} />
      </div>
    </header>
  );
}
