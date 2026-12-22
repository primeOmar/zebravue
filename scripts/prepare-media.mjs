#!/usr/bin/env node
/**
 * Builds web-ready photo derivatives from the client-supplied originals in assets-source/images/ (kept out of public/ so they are never deployed).
 * Originals are never modified. Output: public/media/photos/<name>.jpg (progressive mozjpeg).
 * next/image then serves responsive AVIF/WebP sizes from these on Vercel.
 *
 * Each crop: src (original file), ratio (w/h), width (output px), focus:
 *   - [x, y] as 0–1 fractions = point to keep centred where possible
 *   - or a sharp strategy: 'attention' | 'entropy'
 * Run: node scripts/prepare-media.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'assets-source/images';
const OUT = 'public/media/photos';

const crops = [
  // Home hero carousel — bright, sharp daylight frames. 16:9 for wide screens (2× retina), 9:16 for phones.
  { name: 'hero-zebra', src: '20655.jpg.jpeg', ratio: 16 / 9, width: 3200, focus: [0.5, 0.5], tone: { brightness: 1.04, saturation: 1.1 } },
  { name: 'hero-zebra-portrait', src: '20655.jpg.jpeg', ratio: 9 / 16, width: 1440, focus: [0.47, 0.55], tone: { brightness: 1.04, saturation: 1.1 } },
  { name: 'hero-lioness', src: '14893.jpg.jpeg', ratio: 16 / 9, width: 3200, focus: [0.5, 0.5], tone: { brightness: 1.03, saturation: 1.06 } },
  { name: 'hero-lioness-portrait', src: '14893.jpg.jpeg', ratio: 9 / 16, width: 1440, focus: [0.58, 0.55], tone: { brightness: 1.03, saturation: 1.06 } },
  { name: 'hero-leopard', src: '13731.jpg.jpeg', ratio: 16 / 9, width: 3200, focus: [0.5, 0.42] },
  { name: 'hero-leopard-portrait', src: '13731.jpg.jpeg', ratio: 9 / 16, width: 1440, focus: [0.56, 0.45] },
  // Division chapters
  { name: 'chapter-academic-baobabs', src: '212.jpg.jpeg', ratio: 16 / 9, width: 3000, focus: [0.55, 0.5] },
  { name: 'chapter-safari-lion', src: '25222.jpg.jpeg', ratio: 16 / 9, width: 3000, focus: [0.5, 0.36] },
  // Destinations
  { name: 'dest-kenya-elephant', src: '163.jpg.jpeg', ratio: 16 / 10, width: 2400, focus: [0.5, 0.45] },
  { name: 'dest-tanzania-river', src: 'IMG_2810.JPG.jpg.jpeg', ratio: 16 / 10, width: 2400, focus: [0.5, 0.55] },
  // Closing
  { name: 'closing-palm-sunset', src: 'IMG_0321.JPG.jpeg', ratio: 16 / 9, width: 3000, focus: [0.5, 0.6] },
  // Journey cards: 4:3 (grids) + 4:5 "tall" (home gallery)
  ...[
    ['journey-lionesses', '14892.jpg.jpeg', [0.5, 0.55], [0.42, 0.55]],
    ['journey-elephant-dusk', 'IMG_9833.JPG.jpeg', [0.4, 0.5], [0.4, 0.5]],
    ['journey-giraffe-golden', '164.jpg.jpeg', [0.55, 0.5], [0.55, 0.5]],
    ['journey-elephant-family', 'IMG_2175.JPG.jpeg', [0.5, 0.55], [0.45, 0.55]],
    ['journey-leopard-rocks', '197.jpg.jpeg', [0.5, 0.55], [0.5, 0.55]],
    ['journey-palm-sunset', 'PXL_20260528_151827212.jpg.jpeg', [0.62, 0.5], [0.66, 0.5]],
  ].flatMap(([name, src, f, ft]) => [
    { name, src, ratio: 4 / 3, width: 1600, focus: f },
    { name: name + '-tall', src, ratio: 4 / 5, width: 1200, focus: ft },
  ]),
];

fs.mkdirSync(OUT, { recursive: true });

for (const c of crops) {
  const input = path.join(SRC, c.src);
  const img = sharp(input).rotate(); // respect EXIF orientation
  const { width: W, height: H } = await img.metadata().then((m) => (m.orientation && m.orientation >= 5 ? { width: m.height, height: m.width } : m));
  let pipeline;
  if (Array.isArray(c.focus)) {
    // Largest box of the target ratio, centred on the focus point, clamped to the image
    let w = W, h = Math.round(W / c.ratio);
    if (h > H) { h = H; w = Math.round(H * c.ratio); }
    const left = Math.min(Math.max(Math.round(c.focus[0] * W - w / 2), 0), W - w);
    const top = Math.min(Math.max(Math.round(c.focus[1] * H - h / 2), 0), H - h);
    pipeline = img.extract({ left, top, width: w, height: h }).resize({ width: c.width, withoutEnlargement: true, kernel: 'lanczos3' }).sharpen({ sigma: 0.6, m1: 0.5, m2: 1.5 });
  } else {
    pipeline = img.resize({ width: c.width, height: Math.round(c.width / c.ratio), fit: 'cover', position: c.focus });
  }
  // Optional exposure lift for dusk shots that read too dark on screen
  if (c.tone) pipeline = pipeline.modulate(c.tone);
  const out = path.join(OUT, `${c.name}.jpg`);
  const info = await pipeline.jpeg({ quality: 84, mozjpeg: true, progressive: true, chromaSubsampling: '4:4:4' }).withMetadata({ orientation: undefined }).toFile(out);
  console.log(`${c.name.padEnd(34)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB  ← ${c.src}`);
}
