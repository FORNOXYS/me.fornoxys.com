import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PrintButton } from '@/components/PrintButton';
import { Rich } from '@/components/Rich';
import { Section } from '@/components/Section';
import { getCv } from '@/lib/cv';
import { formatRange } from '@/lib/format';
import { getDictionary, isLocale } from '@/lib/i18n';
import { alternates } from '@/lib/metadata';
import { site } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  const cv = getCv(lang);
  return {
    title: t.cv.title,
    description: cv.summary.replaceAll('**', ''),
    alternates: alternates(lang, '/cv/'),
  };
}

const bullets = 'list-disc space-y-2 pl-5 marker:text-muted print:space-y-1';

export default async function CvPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang).cv;
  const cv = getCv(lang);
  const latin = lang === 'en';

  return (
    <>
      <section className="pt-[clamp(2rem,6vh,4rem)] pb-6 print:pt-0">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
          <div>
            <h1
              className={`font-serif text-5xl leading-tight font-semibold text-ink print:text-3xl ${
                latin ? 'tracking-[-0.01em]' : 'tracking-[0.04em]'
              }`}
            >
              {cv.name}
            </h1>
            <p lang={cv.altNameLang} className="mt-1 font-serif text-lg text-muted">
              {cv.altName}
            </p>
          </div>
          <PrintButton label={t.print} />
        </div>
        <p className="mt-6 text-xl font-medium text-ink print:mt-3">{cv.role}</p>
        <p className="text-muted">{cv.focus}</p>
        {cv.status.length > 0 && (
          <ul className="mt-4 space-y-1">
            {cv.status.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )}
        <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
          <li>
            <a className="link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          <li>
            <a className="link" href={site.github.url}>
              {site.github.label}
            </a>
          </li>
          <li>
            <a className="link" href={site.linkedin.url}>
              {site.linkedin.label}
            </a>
          </li>
        </ul>
      </section>

      <Section title={t.summary}>
        <p>
          <Rich text={cv.summary} />
        </p>
      </Section>

      <Section title={t.experience}>
        <div className="space-y-10 print:space-y-4">
          {cv.experience.map((job) => (
            <article key={job.org}>
              <h3 className="font-serif text-xl leading-snug font-semibold text-ink">{job.org}</h3>
              {job.title && <p className="text-ink">{job.title}</p>}
              <p className="flex flex-wrap gap-x-4 text-base text-muted">
                <span>{formatRange(job.start, job.end, lang, t.present)}</span>
                <span>{job.place}</span>
              </p>
              {job.roles && (
                <ul className="mt-2">
                  {job.roles.map((role) => (
                    <li key={role.title} className="flex flex-wrap gap-x-3">
                      <span>
                        <strong className="font-semibold text-ink">{role.title}</strong>
                        {latin ? ` (${role.detail})` : `（${role.detail}）`}
                      </span>
                      <span className="text-muted">{formatRange(role.start, role.end, lang, t.present)}</span>
                    </li>
                  ))}
                </ul>
              )}
              {job.note && <p className="mt-2 text-muted">{job.note}</p>}
              <ul className={`mt-3 ${bullets}`}>
                {job.points.map((point) => (
                  <li key={point}>
                    <Rich text={point} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title={t.projects}>
        <div className="space-y-10 print:space-y-4">
          {cv.projects.map((project) => (
            <article key={project.name}>
              <h3 className="font-serif text-xl leading-snug font-semibold text-ink">{project.name}</h3>
              <p className="text-ink">{project.summary}</p>
              <p className="text-base">
                <a className="link" href={project.url}>
                  {project.url.replace('https://', '')}
                </a>
              </p>
              <ul className={`mt-3 ${bullets}`}>
                {project.points.map((point) => (
                  <li key={point}>
                    <Rich text={point} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title={t.skills}>
        <dl className="space-y-4 print:space-y-1">
          {cv.skills.map((skill) => (
            <div key={skill.group}>
              <dt className="font-semibold text-ink">{skill.group}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={t.education}>
        {cv.education.map((item) => (
          <div key={item.school}>
            <h3 className="font-serif text-xl leading-snug font-semibold text-ink">{item.school}</h3>
            <p className="text-ink">{item.degree}</p>
            <p className="text-base text-muted">{item.date}</p>
          </div>
        ))}
        <p className="mt-5">
          <Rich text={cv.publication} />
        </p>
      </Section>

      <Section title={t.languages}>
        <dl className="space-y-1">
          {cv.languages.map((item) => (
            <div key={item.name} className="flex flex-wrap gap-x-3">
              <dt className="font-semibold text-ink">{item.name}</dt>
              <dd>{item.level}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {cv.extra.map((block) => (
        <Section key={block.heading} title={block.heading}>
          {block.text && <p>{block.text}</p>}
          {block.points && (
            <ul className={bullets}>
              {block.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </Section>
      ))}
    </>
  );
}
