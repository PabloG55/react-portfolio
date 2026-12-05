import type { MetadataRoute } from 'next';

// One robots.txt for every host this app serves (pablogarces.dev and the app subdomains).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: ['https://trainpilot.pablogarces.dev/sitemap.xml'],
  };
}
