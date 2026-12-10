import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Section } from '@/components/Section';
import { Uptime } from '@/components/Uptime';
import { getCv } from '@/lib/cv';
import { getDictionary, isLocale } from '@/lib/i18n';
import { alternates } from '@/lib/metadata';
import { site } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const cv = getCv(lang);
  return { title: { absolute: `${cv.name} | ${cv.role}` }, alternates: alternates(lang, '/') };
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const cv = getCv(lang);
  const latin = lang === 'en';

  return (
    <>
      <section className="pt-[clamp(2.5rem,9vh,6rem)] pb-10">
        <h1
          className={`font-serif text-[clamp(3rem,2rem+6vw,6rem)] leading-[1.05] font-semibold text-ink ${
            latin ? 'tracking-[-0.02em]' : 'tracking-[0.04em]'
          }`}
        >
          {cv.name}
        </h1>
        <p lang={cv.altNameLang} className="mt-3 font-serif text-xl text-muted">
          {cv.altName}
        </p>
        <p className="mt-8 text-2xl leading-snug font-medium text-ink">{cv.role}</p>
        <p className="text-xl text-muted">{cv.focus}</p>
        <p className="mt-5 max-w-[40rem] text-xl">{cv.lead}</p>

        <Uptime lang={lang} />

        <ul className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <li>
            <Link
              href={`/${lang}/cv/`}
              className="inline-block rounded-md bg-ink px-5 py-3 font-medium text-paper hover:bg-ink-hover"
            >
              {t.home.readCv}
            </Link>
          </li>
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
      </section>

      <Section title={t.home.now}>
        <p>{cv.now}</p>
      </Section>

      <Section title={t.home.work}>
        <ul className="space-y-7">
          {cv.highlights.map((item) => (
            <li key={item.title}>
              <h3 className="font-serif text-xl leading-snug font-semibold text-ink">{item.title}</h3>
              <p className="mt-1">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

    </>
  );
}
