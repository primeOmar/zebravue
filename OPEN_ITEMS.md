# ZEBRAVUE — Open Items Register

Working register per Brief §13: unresolved inputs are requested in **one consolidated batch**.
Status as of 22 Dec 2026. `npm run check:launch` enforces the blocking items automatically.

## A. Client inputs: consolidated request

| # | Item | Brief ref | Where it goes | Blocks launch? |
|---|------|-----------|---------------|----------------|
| 1 | Official logo: ~~transparent PNG~~ **received 2026-12-22** (1534×979 PNG, in use). Still wanted: vector master (SVG/AI/EPS) and a version for light backgrounds (current artwork has black outlines, so it only works on dark grounds) | §2, §11 | CMS → Settings → Company → Logo | Partly |
| 2 | Production domain + DNS access | §11 | CMS Settings + `SITE_URL` env var (canonical URLs, sitemap, robots) | Yes |
| 3 | Public business email (enquiry routing + displayed) | §7, §11 | CMS Settings + Netlify form notifications | Yes |
| 4 | Company telephone / WhatsApp (not a personal number) | §7, §11 | CMS Settings | Yes (at least one) |
| 5 | Social profile URLs | §9, §11 | CMS Settings | No (omitted if blank) |
| 6 | Licensed/owned photography + licence records | §2, §6 | `public/images/`, `ASSET_REGISTER.md` | Yes |
| 7 | Director names, roles, bios, photos (approved) | §5, §11 | About page (section hidden until supplied) | No |
| 8 | Registration number (only if public display wanted) | §11 | CMS Settings | No |
| 9 | Approve mission/vision wording on About page | §5 | `src/pages/about.astro` | Yes (approval) |
| 10 | Confirm outbound destinations/services currently offered | §5 | `src/pages/outbound-travel.astro` | Yes (approval) |
| 11 | Payment milestones, cancellation schedule, refund process | §6, §10 | Booking Terms, Cancellation policy | Yes |
| 12 | Legal review of all six policy drafts (Kenya DPA 2019 & consumer law) | §10 | `src/pages/policies/*`; then CMS → policiesApproved | Yes |
| 13 | Package itineraries, inclusions, prices (Operations/Finance) | §6, §11 | CMS → Journeys (set `approved`) | No (concepts are enquiry-only) |
| 14 | Verified partners + logo permissions; genuine permissioned testimonials | §11 | Not built; add only when supplied | No (omit) |
| 15 | Launch languages / currencies | §11 | Future phase | No |

## B. Pending verification (do NOT publish until confirmed)

- **Office address:** The Working Centre, Pension Towers. Leave blank until the agreement exists and premises suitability is confirmed. No map pin.
- **TRA Class C licence:** leave blank until the licence is issued and verified. The site currently makes no licensing claim.
- **Destination seasonality:** draft text in `src/content/destinations/*.md` shows on staging only. Verify it from official sources, date it, remove the `[DRAFT — VERIFY]` prefix, then tick "Seasonality verified" in the CMS.
- **Tanzania delivery:** confirm licensed local partners before any Tanzania itinerary is marked `approved`.

## C. Discovery decisions made by the developer (Brief §12 Phase 1): confirm or change

| Decision | Default chosen | Why |
|---|---|---|
| Stack | **Next.js 16 (App Router, TypeScript)** — confirmed by developer, 22 Dec 2026. All pages statically prerendered | Fast, secure, strong SEO; server routes available later (e.g. enquiry acknowledgement email, booking integrations) |
| CMS | Decap CMS at `/admin/` (git-based, editorial workflow) | Non-technical editing of journeys, destinations, FAQs, contact details; draft → review → publish |
| Hosting | **Vercel** — confirmed by developer, 22 Dec 2026 (company-owned account) | HTTPS, CDN, image optimisation. Netlify Forms, netlify.toml and Decap git-gateway must be replaced before launch (next: Contact page) |
| Forms | Netlify Forms + honeypot (definitions in `public/__forms.html`) | Validation, spam filtering, email notification to client inbox |
| Customer auto-acknowledgement email | **Not yet built** | Netlify Forms sends internal notifications only. Can be added as a Next.js route handler or Netlify function with a transactional email provider once the business email/domain exists |
| Analytics | **Not installed** | Install only after client-owned accounts exist and the cookie consent approach is approved |


### Brand refinements from the supplied logo (2026-12-22) — need client WRITTEN approval (Brief §2, §12)
| Change | Detail | Why |
|---|---|---|
| Palette re-sampled from the logo | Gold #ebb647 / #c8943a / #814c0d (metallic gradients), chrome silver #f1efea / #b2afad, black #0a0a0b, **white** light grounds (replaces the suggested #B88A3B gold and #F7F4EE ivory) | Matches the logo exactly; developer asked for "logo colours with white" |
| Added display typeface | Cinzel (SIL OFL), used only for big display words (hero wordmark, destination names, numerals, tagline band), echoing the logo's engraved capitals | Cormorant + Inter remain for headings and body |
| Favicon from part of the logo | Zebra-in-ring portion only (full lockup is unreadable at 32px). Brief §2 forbids cropping: approve or supply an official icon | `faviconApproved` in company.json; launch check blocks until true |
| Opening logo intro | ~2.5s logo reveal, once per visit, skippable, off for reduced-motion users | "Eye-catching" luxury first impression; brief warns against excessive animation, so it is kept short |

## D. Manual pre-launch checklist (Brief §12 acceptance criteria)

- [ ] `NEXT_PUBLIC_STAGING=false SITE_URL=https://<domain> npm run build && NEXT_PUBLIC_STAGING=false SITE_URL=https://<domain> npm run check:launch` passes
- [ ] Test every form variant: it arrives at the client inbox, success/error states work, and the honeypot blocks bots
- [ ] WhatsApp/phone/email links tested on a phone
- [ ] Cross-browser/device pass (Chrome, Safari iOS, Firefox, Edge, Android)
- [ ] Keyboard-only pass and contrast check; Lighthouse ≥ 90 on all categories
- [ ] Netlify Identity: invite-only, company admin + separate developer account, MFA
- [ ] Domain, hosting and analytics accounts owned by the company
- [ ] Client sign-off on homepage, sitemap, copy, contact details and policies
- [ ] Handover: CMS training, source, asset licences, DNS notes, backup/restore (git history = content backup)
