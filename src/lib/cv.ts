import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';
import type { Locale } from './i18n';

const month = z.string().regex(/^\d{4}-\d{2}$/, 'expected "YYYY-MM"');

const schema = z.object({
  name: z.string(),
  altName: z.string(),
  altNameLang: z.string(),
  role: z.string(),
  focus: z.string(),
  lead: z.string(),
  now: z.string(),
  status: z.array(z.string()),
  summary: z.string(),
  highlights: z.array(z.object({ title: z.string(), text: z.string() })),
  experience: z.array(
    z.object({
      org: z.string(),
      // Either one `title`, or `roles` when the title changed over time.
      title: z.string().optional(),
      roles: z
        .array(z.object({ title: z.string(), detail: z.string(), start: month, end: month.nullable() }))
        .optional(),
      start: month,
      end: month.nullable(),
      place: z.string(),
      note: z.string().optional(),
      points: z.array(z.string()),
    }),
  ),
  projects: z.array(
    z.object({ name: z.string(), summary: z.string(), url: z.url(), points: z.array(z.string()) }),
  ),
  skills: z.array(z.object({ group: z.string(), items: z.string() })),
  education: z.array(z.object({ school: z.string(), degree: z.string(), date: z.string() })),
  publication: z.string(),
  languages: z.array(z.object({ name: z.string(), level: z.string() })),
  extra: z.array(
    z.object({ heading: z.string(), points: z.array(z.string()).optional(), text: z.string().optional() }),
  ),
});

export type Cv = z.infer<typeof schema>;

/** Reads and validates content/cv/<locale>.yaml. A bad file fails the build. */
export function getCv(locale: Locale): Cv {
  const file = join(process.cwd(), 'content', 'cv', `${locale}.yaml`);
  return schema.parse(parse(readFileSync(file, 'utf8')));
}
