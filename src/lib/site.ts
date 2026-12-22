/**
 * ZEBRAVUE EXPEDITIONS LTD. — single source of company facts for the website.
 *
 * RULE (Brief §1, §10, §11, §13): never invent facts. Any value that is `null`
 * is UNCONFIRMED. Components hide null values on the public site and show a
 * "[CLIENT TO SUPPLY]" marker on staging builds. `npm run check:launch`
 * fails while any launch-blocking value is still null.
 */
import company from '../content/settings/company.json';

/** Staging is ON unless the build sets NEXT_PUBLIC_STAGING=false (production only, after the launch check). */
export const STAGING = process.env.NEXT_PUBLIC_STAGING !== 'false';

/** Base URL for canonical links, sitemap and OG images. Set SITE_URL in production. */
export const SITE_URL = (process.env.SITE_URL || 'https://staging.example.invalid').replace(/\/$/, '');

/** Treat null, undefined and blank strings (as saved by the CMS) as "not supplied". */
const v = (x: unknown): string | null => (typeof x === 'string' && x.trim() ? x.trim() : null);

export const site = {
  /** CONFIRMED (Brief §1) */
  legalName: 'ZEBRAVUE EXPEDITIONS LTD.',
  shortName: 'Zebravue Expeditions',
  /** CONFIRMED — exact order and punctuation (Brief §1, §2). */
  tagline: 'Luxury. Diplomacy. Knowledge.',
  jurisdiction: 'Registered in Kenya',

  /* Everything below is edited in the CMS (Settings → Company details),
     stored in src/content/settings/company.json. null = NOT CONFIRMED. */
  domain: v(company.domain),
  /** Official logo path, e.g. /images/zebravue-logo.svg. Never redraw/recolour/crop (Brief §2). */
  logo: v(company.logo),
  contact: {
    email: v(company.contact?.email),
    phone: v(company.contact?.phone),
    /** Company WhatsApp number incl. country code — never a personal number without approval. */
    whatsapp: v(company.contact?.whatsapp),
    /** PENDING — Pension Towers office is unconfirmed; publish only after agreement + suitability (Brief §10). */
    address: v(company.contact?.address),
  },
  registrationNumber: v(company.registrationNumber),
  /** TRA Class C licence — keep null until issued AND verified (Brief §10). */
  traLicence: v(company.traLicence),
  social: {
    instagram: v(company.social?.instagram),
    facebook: v(company.social?.facebook),
    linkedin: v(company.social?.linkedin),
    youtube: v(company.social?.youtube),
    tiktok: v(company.social?.tiktok),
  },
  /** Policies are drafts until reviewed for Kenya data-protection & consumer law. */
  policiesApproved: company.policiesApproved === true,
};

export type Division = 'diplomatic' | 'academic' | 'mice' | 'safari';

export const divisions: Record<Division, { name: string; short: string; href: string; summary: string; audience: string }> = {
  diplomatic: {
    name: 'Diplomatic Journeys',
    short: 'Diplomatic',
    href: '/experiences/diplomatic-journeys/',
    summary: 'Curated travel and learning on diplomacy, international relations, governance, regional integration, history and cultural exchange.',
    audience: 'Diplomatic missions, government delegations, international organisations and diplomacy schools.',
  },
  academic: {
    name: 'Academic Expeditions',
    short: 'Academic',
    href: '/experiences/academic-expeditions/',
    summary: 'Educational, research and field-based journeys with substantive content and appropriate facilitation.',
    audience: 'Universities, colleges, researchers, visiting scholars and student groups.',
  },
  mice: {
    name: 'MICE & Executive Travel',
    short: 'MICE & Executive',
    href: '/experiences/mice-executive-travel/',
    summary: 'Meetings, incentives, conferences and exhibitions support, corporate retreats, executive travel and post-event extensions.',
    audience: 'Corporations, associations and conference organisers.',
  },
  safari: {
    name: 'Signature Luxury Safaris',
    short: 'Luxury Safaris',
    href: '/experiences/signature-luxury-safaris/',
    summary: 'Private and premium wildlife, cultural, photographic, beach and multi-destination journeys, tailored throughout.',
    audience: 'Private travellers, families, couples and specialist travel advisors.',
  },
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };
export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Experiences', href: '/experiences/', children: Object.values(divisions).map((d) => ({ label: d.name, href: d.href })) },
  { label: 'Destinations', href: '/destinations/' },
  { label: 'Travel Trade', href: '/travel-trade/' },
  { label: 'Responsible Travel', href: '/responsible-travel/' },
  { label: 'Contact', href: '/contact/' },
];

export function whatsappLink(message?: string): string | null {
  if (!site.contact.whatsapp) return null;
  const base = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, '')}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
