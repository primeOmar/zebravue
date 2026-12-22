/**
 * Media registry — every clip/image used on the site, with its provenance.
 * Mirror each entry in ASSET_REGISTER.md. `licenceVerified: false` blocks launch
 * (checked by scripts/launch-check.mjs).
 */
export type Media = {
  /** Looping clip (optional). Without it, `poster` is shown as a responsive photo via next/image. */
  video?: string;
  poster: string;
  /** Optional 9:16 portrait crop of the poster (1440×2560), served on narrow screens. */
  portrait?: string;
  /** Optional 4:5 crop (1200×1500) for tall gallery cards. */
  tall?: string;
  /** Intrinsic size of `poster` (photos). */
  width?: number;
  height?: number;
  /** Where the subject sits, as CSS object-position (default centre). */
  position?: string;
  alt: string;
  source: string;
  licenceVerified: boolean;
};

export const media = {
  nairobiSkyline: {
    video: '/media/nairobi-skyline.mp4',
    poster: '/media/nairobi-skyline.jpg', position: '38% 50%',
    alt: 'Nairobi skyline with the Kenyatta International Convention Centre under a bright sky',
    source: 'Downloads/12659644-hd_1920_1080_30fps.mp4 (stock-style ID — confirm source & licence)',
    licenceVerified: false,
  },
  nairobiCity: {
    video: '/media/nairobi-city.mp4',
    poster: '/media/nairobi-city.jpg',
    alt: 'Central Nairobi with tree-lined avenues and the city skyline',
    source: 'Downloads/12659642-hd_1920_1080_30fps.mp4 (stock-style ID — confirm source & licence)',
    licenceVerified: false,
  },
  aboveClouds: {
    video: '/media/above-clouds.mp4',
    poster: '/media/above-clouds.jpg',
    alt: 'View from an aircraft window over clouds',
    source: 'Downloads/13642664-hd_1080_1920_30fps.mp4 (stock-style ID — confirm source & licence)',
    licenceVerified: false,
  },
  sunsetHorizon: {
    video: '/media/sunset-horizon.mp4',
    poster: '/media/sunset-horizon.jpg',
    alt: 'The sun setting over a dark ridge at dusk',
    source: 'Downloads/14737316_1080_1920_30fps.mp4 (stock-style ID — confirm source & licence)',
    licenceVerified: false,
  },

  // ── Client-supplied photographs (originals in assets-source/images → scripts/prepare-media.mjs) ──
  // Locations are NOT confirmed for any of these: do not caption them with a place name.
  // Home hero carousel (bright daylight frames; 9:16 crops for phones)
  heroZebra: {
    poster: '/media/photos/hero-zebra.jpg', portrait: '/media/photos/hero-zebra-portrait.jpg', width: 3200, height: 1800,
    alt: 'A zebra standing alert in tall golden grass',
    source: 'Client-supplied: assets-source/images/20655.jpg.jpeg (confirm photographer & licence)', licenceVerified: false,
  },
  heroLioness: {
    poster: '/media/photos/hero-lioness.jpg', portrait: '/media/photos/hero-lioness-portrait.jpg', width: 3200, height: 1800,
    alt: 'A lioness standing in golden savanna with palms and hills behind',
    source: 'Client-supplied: assets-source/images/14893.jpg.jpeg (confirm photographer & licence)', licenceVerified: false,
  },
  heroLeopard: {
    poster: '/media/photos/hero-leopard.jpg', portrait: '/media/photos/hero-leopard-portrait.jpg', width: 3200, height: 1800,
    alt: 'A leopard walking along a broad tree branch against a blue sky',
    source: 'Client-supplied: assets-source/images/13731.jpg.jpeg (confirm photographer & licence)', licenceVerified: false,
  },
  baobabGiraffes: {
    poster: '/media/photos/chapter-academic-baobabs.jpg', width: 3000, height: 1688,
    alt: 'Three giraffes beneath ancient baobab trees in dry-season savanna',
    source: 'Client-supplied: assets-source/images/212.jpg.jpeg (confirm photographer & licence)',
    licenceVerified: false,
  },
  lionGrass: {
    poster: '/media/photos/chapter-safari-lion.jpg', width: 3000, height: 1688, position: '50% 35%',
    alt: 'A male lion walking towards the camera through tall golden grass',
    source: 'Client-supplied: assets-source/images/25222.jpg.jpeg (confirm photographer & licence)',
    licenceVerified: false,
  },
  elephantPlains: {
    poster: '/media/photos/dest-kenya-elephant.jpg', width: 2400, height: 1500,
    alt: 'An elephant bull standing in open grassland under a clear sky',
    source: 'Client-supplied: assets-source/images/163.jpg.jpeg (confirm licence; CONFIRM SHOT IN KENYA — used on the Kenya panel)',
    licenceVerified: false,
  },
  riverElephants: {
    poster: '/media/photos/dest-tanzania-river.jpg', width: 2400, height: 1500,
    alt: 'A line of elephants crossing a shallow, rocky river between wooded banks',
    source: 'Client-supplied: assets-source/images/IMG_2810.JPG.jpg.jpeg (camera original — confirm photographer; CONFIRM SHOT IN TANZANIA — used on the Tanzania panel)',
    licenceVerified: false,
  },
  palmSunset: {
    poster: '/media/photos/closing-palm-sunset.jpg', width: 3000, height: 1688, position: '50% 70%',
    alt: 'A lone palm silhouetted against a deep orange sunset',
    source: 'Client-supplied: assets-source/images/IMG_0321.JPG.jpeg (camera original — confirm photographer)',
    licenceVerified: false,
  },
  cardLionesses: { poster: '/media/photos/journey-lionesses.jpg', tall: '/media/photos/journey-lionesses-tall.jpg', width: 1600, height: 1200, alt: 'Two lionesses walking across dry grassland', source: 'Client-supplied: assets-source/images/14892.jpg.jpeg (confirm licence)', licenceVerified: false },
  cardElephantDusk: { poster: '/media/photos/journey-elephant-dusk.jpg', tall: '/media/photos/journey-elephant-dusk-tall.jpg', width: 1600, height: 1200, alt: 'An elephant backlit by low evening sun among palms', source: 'Client-supplied: assets-source/images/IMG_9833.JPG.jpeg (confirm photographer)', licenceVerified: false },
  cardGiraffe: { poster: '/media/photos/journey-giraffe-golden.jpg', tall: '/media/photos/journey-giraffe-golden-tall.jpg', width: 1600, height: 1200, alt: 'A giraffe in golden evening light among palms', source: 'Client-supplied: assets-source/images/164.jpg.jpeg (confirm licence)', licenceVerified: false },
  cardElephantFamily: { poster: '/media/photos/journey-elephant-family.jpg', tall: '/media/photos/journey-elephant-family-tall.jpg', width: 1600, height: 1200, alt: 'An elephant and calf in green grass among palms', source: 'Client-supplied: assets-source/images/IMG_2175.JPG.jpeg (confirm photographer)', licenceVerified: false },
  cardLeopardRocks: { poster: '/media/photos/journey-leopard-rocks.jpg', tall: '/media/photos/journey-leopard-rocks-tall.jpg', width: 1600, height: 1200, alt: 'A leopard stepping down across pale rocks', source: 'Client-supplied: assets-source/images/197.jpg.jpeg (confirm licence)', licenceVerified: false },
  cardPalmDusk: { poster: '/media/photos/journey-palm-sunset.jpg', tall: '/media/photos/journey-palm-sunset-tall.jpg', width: 1600, height: 1200, alt: 'Palms silhouetted against a soft sunset sky', source: 'Client-supplied: assets-source/images/PXL_20260528_151827212.jpg.jpeg (phone original — confirm photographer)', licenceVerified: false },
} satisfies Record<string, Media>;

export type MediaKey = keyof typeof media;

/** Interim card imagery per journey, until programme-specific photography is supplied. */
export const journeyCovers: Partial<Record<string, MediaKey>> = {
  'african-diplomatic-retreat': 'cardPalmDusk',
  'origins-of-humanity-expedition': 'cardGiraffe',
  'executive-safari-leadership-summit': 'cardElephantDusk',
  'east-african-grand-luxury-circuit': 'cardElephantFamily',
  'east-african-future-leaders-programme': 'cardLeopardRocks',
  'conference-to-coast-experience': 'cardLionesses',
};
