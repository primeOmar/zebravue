# Asset Rights Register (Brief §6, §10)

Record **every** image, font, icon and logo used on the site. Do not publish an asset without a licence entry.

| Asset / file | Used on | Source / creator | Licence type | Proof stored at | Expiry / renewal | Model/property release |
|---|---|---|---|---|---|---|
| Cormorant Garamond (self-hosted at build via next/font) | Site-wide headings | Christian Thalmann / Google Fonts | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Cormorant+Garamond/license | None | n/a |
| Inter (self-hosted at build via next/font) | Site-wide body | Rasmus Andersson / Google Fonts | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Inter/license | None | n/a |
| ZEBRAVUE logo (`assets-source/zebravue-logo-original.png` → `public/brand/logo-full.*`) | Header, footer, intro, OG image, favicon (crop — approval pending) | Client (supplied 2026-12-22) | Client-owned — [VERIFY: confirm the client holds rights to the artwork, incl. the zebra illustration] | — | n/a | n/a |
| Cinzel (self-hosted via next/font) | Display words | Natanael Gama / Google Fonts | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Cinzel/license | None | n/a |
| Interim favicon (`public/favicon.svg`) | Browser tab | Developer (plain monogram) | Temporary — replace before launch | n/a | Replace | n/a |
| Video: nairobi-city.mp4 (from Downloads 12659642) | Home — Diplomatic chapter | Unknown (stock-style ID) | [VERIFY BEFORE PUBLICATION] | — | — | n/a |
| Video: above-clouds.mp4 (from Downloads 13642664) | Home — MICE chapter | Unknown (stock-style ID) | [VERIFY BEFORE PUBLICATION] | — | — | n/a |
| Video: nairobi-skyline.mp4 ← Downloads/12659644 | Home hero carousel, slide 3 (Diplomacy) | Unknown (stock-style ID) | [VERIFY BEFORE PUBLICATION] | — | — | n/a |
| Video: sunset-horizon.mp4 | Currently unused | Unknown (stock-style ID) | [VERIFY] or delete | — | — | n/a |
| Photos: hero-zebra / hero-lioness / hero-leopard (+portrait) ← 20655, 14893, 13731 | Home hero carousel, slides 1, 2, 4 | [CLIENT TO CONFIRM photographer] | [VERIFY BEFORE PUBLICATION] | — | — | n/a |
| Photo: chapter-academic-baobabs.jpg ← 212 | Home — Academic chapter | [CLIENT TO CONFIRM] | [VERIFY] | — | — | n/a |
| Photo: chapter-safari-lion.jpg ← 25222 | Home — Safari chapter | [CLIENT TO CONFIRM] | [VERIFY] | — | — | n/a |
| Photo: dest-kenya-elephant.jpg ← 163 | Home — Kenya panel | [CLIENT TO CONFIRM] | [VERIFY] — **also confirm shot in Kenya** | — | — | n/a |
| Photo: dest-tanzania-river.jpg ← IMG_2810 | Home — Tanzania panel | [CLIENT TO CONFIRM] | [VERIFY] — **also confirm shot in Tanzania** | — | — | n/a |
| Photo: closing-palm-sunset.jpg ← IMG_0321 | Home — closing | [CLIENT TO CONFIRM] | [VERIFY] | — | — | n/a |
| Photos: journey-*.jpg ← 14892, IMG_9833, 164, IMG_2175, 197, PXL_20260528_151827212 | Journey cards (interim) | [CLIENT TO CONFIRM] | [VERIFY] | — | — | n/a |
| Unused originals in assets-source/images (WhatsApp images/videos, others) | Not used | Client | — | — | — | WhatsApp set has no people; fine if used later |

Originals: `assets-source/images/` (not deployed). Derivatives: `node scripts/prepare-media.mjs` → `public/media/photos/`.

## Image slots awaiting photography (shot list)

Each slot shows an "Image needed: …" label on staging. Key slots:
- Home hero: golden-hour East African savannah, wide editorial landscape
- Division heroes: Nairobi/institutional setting; field-study group (consented); executive retreat/conference setting; private safari with wildlife at a respectful distance
- Kenya and Tanzania signature landscapes
- One image per sample journey card
- `public/images/og-default.png` (1200×630) social sharing image from the approved logo/photography
