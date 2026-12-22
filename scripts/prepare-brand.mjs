#!/usr/bin/env node
/**
 * Brand derivatives from the client logo (assets-source/zebravue-logo-original.png, transparent PNG).
 *   public/brand/logo-full.png / .webp   full lockup, trimmed (dark grounds only — it has black outlines)
 *   src/app/icon.png, src/app/apple-icon.png   favicons (Next file convention). The full lockup is
 *     unreadable at 32px, so the favicon uses the zebra-in-ring part only — Brief §2 forbids cropping
 *     the logo: CLIENT APPROVAL REQUIRED for this favicon (see OPEN_ITEMS.md). The crop is used nowhere else.
 *   public/images/og-default.png         1200×630 social sharing image
 * Run: node scripts/prepare-brand.mjs
 */
import fs from 'node:fs';
import sharp from 'sharp';

const SRC = 'assets-source/zebravue-logo-original.png';
const INK = '#0a0a0b';
fs.mkdirSync('public/brand', { recursive: true });
fs.mkdirSync('public/images', { recursive: true });

const full = await sharp(SRC).trim({ threshold: 1 }).toBuffer();
const fm = await sharp(full).metadata();
await sharp(full).resize({ width: 1200 }).png({ palette: true, quality: 95, compressionLevel: 9 }).toFile('public/brand/logo-full.png');
await sharp(full).resize({ width: 1200 }).webp({ quality: 90, alphaQuality: 100 }).toFile('public/brand/logo-full.webp');

// Favicon mark: the zebra + ring above the wordmark (coordinates in the 1534×979 original)
const emblem = await sharp(SRC).extract({ left: 395, top: 20, width: 780, height: 556 }).trim({ threshold: 1 }).toBuffer();

// Favicons: emblem centred on ink
const square = async (size, pad) => {
  const inner = await sharp(emblem).resize({ width: size - pad * 2, height: size - pad * 2, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: INK } }).composite([{ input: inner }]).png();
};
await (await square(256, 14)).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile('src/app/icon.png');
await (await square(180, 12)).toFile('src/app/apple-icon.png');

// OG image
const logoOg = await sharp(full).resize({ width: 760 }).toBuffer();
const lm = await sharp(logoOg).metadata();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: INK } })
  .composite([{ input: logoOg, left: Math.round((1200 - lm.width) / 2), top: Math.round((630 - lm.height) / 2) }])
  .png().toFile('public/images/og-default.png');

console.log('lockup', fm.width, 'x', fm.height, '→ public/brand, src/app/icon.png, apple-icon.png, public/images/og-default.png');
