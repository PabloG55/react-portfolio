import type { MetadataRoute } from 'next';
import { SITE } from '@/i18n/trainpilot';

// Served as trainpilot.pablogarces.dev/sitemap.xml (rewrite in next.config.ts).
// The legal and support pages are English only.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${SITE}/`, es: `${SITE}/es` };
  return [
    { url: `${SITE}/`, changeFrequency: 'monthly', priority: 1, alternates: { languages } },
    { url: `${SITE}/es`, changeFrequency: 'monthly', priority: 1, alternates: { languages } },
    ...['support', 'privacy', 'terms'].map(page => ({ url: `${SITE}/${page}`, changeFrequency: 'yearly' as const, priority: 0.3 })),
  ];
}
