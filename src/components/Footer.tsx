import { getDictionary, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';

export function Footer({ lang, name }: { lang: Locale; name: string }) {
  const t = getDictionary(lang);
  const year = new Date().getUTCFullYear();

  return (
    <footer className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-rule py-8 text-base text-muted print:hidden">
      <p>
        © {year} {name}. {t.footer.site}.
      </p>
      <ul className="flex flex-wrap gap-x-6">
        <li>
          <a className="link" href={`mailto:${site.email}`}>
            {t.home.email}
          </a>
        </li>
        <li>
          <a className="link" href={site.github.url}>
            GitHub
          </a>
        </li>
        <li>
          <a className="link" href={site.linkedin.url}>
            LinkedIn
          </a>
        </li>
      </ul>
    </footer>
  );
}
