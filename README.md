# ZEBRAVUE EXPEDITIONS LTD.: Website

*Luxury. Diplomacy. Knowledge.*

**Next.js 16** (App Router, TypeScript), built to the **Website Design & Development Brief v1.0 (10 Dec 2026)**. Open inputs are listed in [OPEN_ITEMS.md](OPEN_ITEMS.md), and image and font licences in [ASSET_REGISTER.md](ASSET_REGISTER.md).

## Quick start

```bash
npm install
npm run dev            # http://localhost:3000 (staging mode: red markers show missing inputs)
npm run build          # every page is statically prerendered
npm run start          # serve the production build locally
npm run typecheck
npm run check:launch   # launch gate; fails while placeholders or unverified facts remain
```

Public (production) build and launch check:
```bash
export NEXT_PUBLIC_STAGING=false SITE_URL=https://www.<confirmed-domain>
npm run build && npm run check:launch
```

## The "no invented facts" system

- **Staging mode (default):** every unconfirmed item renders a red `[CLIENT TO SUPPLY]` / `[VERIFY]` marker, image slots show their shot-list, a staging banner appears, every page is `noindex`, and `robots.txt` disallows everything.
- **Public mode** (`NEXT_PUBLIC_STAGING=false`): markers disappear and unconfirmed items are **omitted**, never shown as dummy values.
- Company facts live in [src/content/settings/company.json](src/content/settings/company.json), which can be edited in the CMS. A `null` or blank value means unconfirmed, and it is read through [src/lib/site.ts](src/lib/site.ts).
- Journeys default to `approved: false`. They appear as **enquiry-only programme concepts**, with no price, no named lodges and no fixed itinerary. A price shows only when `approved: true` **and** `price.visible: true`.
- Destination seasonality is hidden on the public site until `seasonalityVerified: true`.
- All content is validated with zod at build time ([src/lib/content.ts](src/lib/content.ts)), so a malformed CMS edit fails the build instead of publishing a broken page.

## Structure

```
src/app/                     Routes: every page in the Brief §5 sitemap, plus sitemap.ts, robots.ts, not-found.tsx
src/components/              Header, Footer, EnquiryForm, JourneyFilters, ContactTabs, DivisionPage, PolicyPage, ...
src/lib/site.ts              Confirmed facts (legal name, tagline), divisions, navigation, staging flag
src/lib/content.ts           Markdown/JSON content loader + schemas (package data model per Brief §6)
src/lib/seo.ts               Per-page metadata (canonical, robots, Open Graph) + organisation JSON-LD
src/content/                 CMS-editable content: journeys/, destinations/, faqs/, settings/
public/admin/                Decap CMS (content manager)
public/__forms.html          Netlify Forms definitions (keep in sync with EnquiryForm.tsx)
scripts/launch-check.mjs     Launch gate
```

## Content management (Decap CMS)

1. Push the repository to GitHub and connect it to Netlify. Netlify detects Next.js automatically.
2. In Netlify, enable **Identity** (invite-only, so registration is closed) and **Git Gateway**.
3. Invite the company admin, and add a separate developer account.
4. Staff sign in at `/admin/`. The editorial workflow (Draft → In review → Ready) means nothing goes live without approval. Each publish commits to git and triggers a rebuild.
5. To edit locally, run `npx decap-server` alongside `npm run dev` and open `/admin/`.

## Forms

Four forms are available: `enquiry-bespoke`, `enquiry-institutional`, `enquiry-trade` and `enquiry-general`. The React form posts to `/__forms.html`. Netlify reads the form definitions from that static file at deploy, which is the approach Netlify requires for Next.js sites. **If you add or rename a field in `EnquiryForm.tsx`, update `public/__forms.html` to match.**

In Netlify → Forms → Notifications, add an email notification for each form to the client-approved inbox. Spam protection comes from a honeypot field plus Netlify's spam filter. The customer acknowledgement email still needs to be built (see OPEN_ITEMS §C).

Local `next start` / `next dev` cannot process form submissions, because only Netlify can. Test them on a Netlify deploy preview.

## Adding photography

Put licensed images in `public/images/`, record each one in `ASSET_REGISTER.md`, then pass `src` and `alt` to the relevant `<ImageSlot>` / `<PageHero image=...>`. Use descriptive alt text. Once final assets exist, `ImageSlot` can move to `next/image` for automatic resizing.
