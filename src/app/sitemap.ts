import type { MetadataRoute } from 'next';
import { htmlLang, locales } from '@/lib/i18n';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/cv/'];

  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [htmlLang[l], `${site.url}/${l}${path}`])),
      },
    })),
  );
}
