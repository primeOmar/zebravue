/**
 * Content loader for CMS-managed files in src/content (Decap CMS writes these).
 * Every file is validated with zod at build time — a malformed CMS edit fails the build
 * instead of publishing broken pages.
 */
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { z } from 'zod';

const ROOT = path.join(process.cwd(), 'src', 'content');
const division = z.enum(['diplomatic', 'academic', 'mice', 'safari']);
const seo = z.object({ title: z.string().optional(), description: z.string().optional() }).default({});

/** Package data structure — Brief §6. */
const journeySchema = z.object({
  title: z.string(),
  division,
  status: z.enum(['draft', 'published']).default('draft'),
  approved: z.boolean().default(false),
  summary: z.string(),
  durationLabel: z.string(),
  durationMinDays: z.number(),
  durationMaxDays: z.number(),
  destinations: z.array(z.string()),
  countries: z.array(z.enum(['Kenya', 'Tanzania'])),
  travelStyle: z.array(z.string()),
  audience: z.string(),
  highlights: z.array(z.string()),
  itinerary: z.array(z.object({ day: z.string(), title: z.string(), detail: z.string() })).default([]),
  accommodation: z.string().default('Category to be agreed; named properties subject to confirmation.'),
  transportGuide: z.string().optional(),
  inclusions: z.array(z.string()).default([]),
  exclusions: z.array(z.string()).default([]),
  price: z
    .object({
      visible: z.boolean().default(false),
      amount: z.string().optional(),
      currency: z.string().optional(),
      basis: z.string().optional(),
      validity: z.string().optional(),
      notes: z.string().optional(),
    })
    .default({ visible: false }),
  terms: z.string().optional(),
  seo,
  order: z.number().default(100),
});

const destinationSchema = z.object({
  title: z.string(),
  country: z.enum(['Kenya', 'Tanzania']),
  status: z.enum(['draft', 'published']).default('draft'),
  kind: z.enum(['country', 'place']).default('place'),
  summary: z.string(),
  experiences: z.array(z.string()).default([]),
  travellerTypes: z.array(z.string()).default([]),
  suggestedDuration: z.string().optional(),
  /** Must be verified before publication (Brief §6). */
  seasonality: z.string().optional(),
  seasonalityVerified: z.boolean().default(false),
  places: z.array(z.string()).default([]),
  seo,
  order: z.number().default(100),
});

const faqSchema = z.object({
  id: z.string(),
  category: z.string(),
  question: z.string(),
  answer: z.string(),
  order: z.number().default(100),
});

export type Journey = z.infer<typeof journeySchema> & { slug: string; html: string };
export type Destination = z.infer<typeof destinationSchema> & { slug: string; html: string };
export type Faq = z.infer<typeof faqSchema>;

function loadFolder<T extends object>(dir: string, schema: z.ZodType<T>): (T & { slug: string; html: string })[] {
  const full = path.join(ROOT, dir);
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(full, f), 'utf8'));
      const parsed = schema.safeParse(data);
      if (!parsed.success) throw new Error(`Invalid content in ${dir}/${f}:\n${parsed.error.message}`);
      return { ...parsed.data, slug: f.replace(/\.md$/, ''), html: marked.parse(content, { async: false }) as string };
    });
}

const byOrder = (a: { order: number }, b: { order: number }) => a.order - b.order;

/** Published journeys only — drafts are never built into public pages. */
export function getJourneys(): Journey[] {
  return loadFolder('journeys', journeySchema).filter((j) => j.status === 'published').sort(byOrder);
}
export function getJourney(slug: string) {
  return getJourneys().find((j) => j.slug === slug);
}
export function getDestinations(): Destination[] {
  return loadFolder('destinations', destinationSchema).filter((d) => d.status === 'published').sort(byOrder);
}
export function getDestination(slug: string) {
  return getDestinations().find((d) => d.slug === slug);
}
export function getFaqs(): Faq[] {
  const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'faqs', 'faqs.json'), 'utf8'));
  return z.array(faqSchema).parse(raw.faqs).sort(byOrder);
}

/** Price is shown only when Operations/Finance have approved the journey AND made the price visible. */
export const priceVisible = (j: Journey) => Boolean(j.approved && j.price.visible && j.price.amount);
export const priceLabel = (j: Journey) => (priceVisible(j) ? `From ${j.price.currency ?? ''} ${j.price.amount} ${j.price.basis ?? ''}`.replace(/\s+/g, ' ').trim() : null);
