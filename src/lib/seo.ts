import type { Metadata } from 'next';
import { site, STAGING, SITE_URL } from './site';

/** Per-page metadata: unique title/description, canonical URL, robots and social previews (Brief §7 SEO). */
export function pageMeta({ title, description, path, noindex = false, absoluteTitle = false }: {
  title: string; description: string; path: string; noindex?: boolean; absoluteTitle?: boolean;
}): Metadata {
  const index = !STAGING && !noindex;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: { index, follow: index },
    openGraph: { type: 'website', siteName: site.legalName, title, description, url: path, images: ['/images/og-default.png'] },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export const metadataBase = new URL(SITE_URL);

/** Organisation structured data — only verified facts; contact fields appear once supplied. */
export function orgJsonLd() {
  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: site.legalName,
    slogan: site.tagline,
    url: SITE_URL,
    areaServed: ['Kenya', 'Tanzania', 'East Africa'],
  };
  if (site.logo) org.logo = new URL(site.logo, SITE_URL).href;
  if (site.contact.email) org.email = site.contact.email;
  if (site.contact.phone) org.telephone = site.contact.phone;
  const sameAs = Object.values(site.social).filter(Boolean);
  if (sameAs.length) org.sameAs = sameAs;
  return org;
}
