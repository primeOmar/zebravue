import type { MetadataRoute } from 'next';
import { getDestinations, getJourneys } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

const staticPaths = [
  '/', '/about/', '/experiences/', '/experiences/diplomatic-journeys/', '/experiences/academic-expeditions/',
  '/experiences/mice-executive-travel/', '/experiences/signature-luxury-safaris/', '/destinations/', '/journeys/',
  '/inbound-travel/', '/outbound-travel/', '/travel-trade/', '/responsible-travel/', '/contact/', '/faqs/',
  '/policies/', '/policies/privacy/', '/policies/terms-of-use/', '/policies/booking-terms/', '/policies/cancellation/',
  '/policies/cookies/', '/policies/accessibility/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...getDestinations().map((d) => `/destinations/${d.slug}/`),
    ...getJourneys().map((j) => `/journeys/${j.slug}/`),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
