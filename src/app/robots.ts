import type { MetadataRoute } from 'next';
import { SITE_URL, STAGING } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // Staging: block everything. Production: allow, except admin and utility pages.
  if (STAGING) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/thank-you/', '/__forms.html'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
