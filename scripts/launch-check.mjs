#!/usr/bin/env node
/**
 * Launch gate — Brief §11, §12 (acceptance criteria), §13.
 * Fails (exit 1) while launch-blocking items remain. Run: npm run check:launch
 * Build first with NEXT_PUBLIC_STAGING=false so the built-HTML checks run on the public build.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const blockers = [];
const warnings = [];
const blank = (x) => x === null || x === undefined || (typeof x === 'string' && !x.trim());

// 1. Company facts (CMS settings)
const company = JSON.parse(read('src/content/settings/company.json'));
const required = {
  'domain': company.domain,
  'logo (official master file)': company.logo,
  'contact.email': company.contact?.email,
  'contact.phone or contact.whatsapp': company.contact?.phone || company.contact?.whatsapp,
};
for (const [k, val] of Object.entries(required)) if (blank(val)) blockers.push(`Company setting missing: ${k} [CLIENT TO SUPPLY]`);
if (!company.policiesApproved) blockers.push('Policies not marked as legally reviewed/approved (Settings → policiesApproved)');
if (!blank(company.traLicence)) warnings.push(`TRA licence number is set (${company.traLicence}) — confirm the licence has been issued AND verified before launch`);
if (!blank(company.contact?.address)) warnings.push('Office address is set — confirm agreement exists and premises suitability is confirmed');
if (Object.values(company.social || {}).every(blank)) warnings.push('No social links supplied (footer will omit them)');

// 2. Content controls
const jDir = path.join(root, 'src/content/journeys');
for (const f of fs.readdirSync(jDir).filter((f) => f.endsWith('.md'))) {
  const t = fs.readFileSync(path.join(jDir, f), 'utf8');
  const fm = t.split('---')[1] || '';
  if (/visible:\s*true/.test(fm) && !/approved:\s*true/.test(fm)) blockers.push(`journeys/${f}: price set visible but journey not approved by Operations/Finance`);
  if (/approved:\s*false/.test(fm) && /status:\s*published/.test(fm)) warnings.push(`journeys/${f}: published as enquiry-only concept (OK per brief §4 — confirm intended)`);
}
const dDir = path.join(root, 'src/content/destinations');
for (const f of fs.readdirSync(dDir).filter((f) => f.endsWith('.md'))) {
  const t = fs.readFileSync(path.join(dDir, f), 'utf8');
  if (/seasonalityVerified:\s*true/.test(t) && /VERIFY BEFORE PUBLICATION/.test(t)) blockers.push(`destinations/${f}: marked verified but still contains a VERIFY marker`);
}

// 3. Deployment config
if (!process.env.SITE_URL || process.env.SITE_URL.includes('example.invalid')) blockers.push('SITE_URL not set to the production domain (used for canonical URLs, sitemap, robots, OG images)');
if (process.env.NEXT_PUBLIC_STAGING !== 'false') blockers.push('NEXT_PUBLIC_STAGING is not "false" — this would be a staging (noindex) build');
// Every clip/photo in the media registry must have its licence (and, where relevant, location) confirmed
{
  const reg = read('src/lib/media.ts');
  const re = /(\w+):\s*\{[^{}]*?licenceVerified:\s*false/g;
  for (const m of reg.matchAll(re)) blockers.push(`Media "${m[1]}" not licence-verified (src/lib/media.ts + ASSET_REGISTER.md)`);
}
if (!fs.existsSync(path.join(root, 'src/app/icon.png'))) blockers.push('Missing favicon src/app/icon.png (run node scripts/prepare-brand.mjs)');
if (!company.faviconApproved) blockers.push('Favicon is a crop of the logo (zebra mark) — needs client written approval (Brief §2); then set faviconApproved: true in company.json');
if (!fs.existsSync(path.join(root, 'public/images/og-default.png'))) blockers.push('Missing social sharing image public/images/og-default.png (from approved logo/photography)');

// 4. Built output (if present)
const dist = path.join(root, '.next', 'server', 'app');
if (fs.existsSync(dist)) {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  const html = walk(dist).filter((f) => f.endsWith('.html') && !f.includes('_not-found') && !f.includes('_global-error'));
  let pendingPages = 0, slotPages = 0, stagingPages = 0;
  const lorem = /lorem ipsum|TODO|TBC|xxx-xxx|example\.com/i;
  for (const f of html) {
    const t = fs.readFileSync(f, 'utf8');
    if (t.includes('class="pending"')) pendingPages++;
    if (t.includes('class="imgslot')) slotPages++;
    if (t.includes('staging-bar')) stagingPages++;
    if (lorem.test(t.replace(/<script[\s\S]*?<\/script>/g, ''))) blockers.push(`Dummy text pattern found in ${path.relative(dist, f)}`);
  }
  if (stagingPages) blockers.push(`The last build is a STAGING build (${stagingPages} pages). Rebuild with NEXT_PUBLIC_STAGING=false to check the public output.`);
  if (pendingPages) blockers.push(`${pendingPages} built pages still render [CLIENT TO SUPPLY] markers`);
  if (slotPages) blockers.push(`${slotPages} built pages still use image placeholders — supply licensed photography (record in ASSET_REGISTER.md)`);
} else {
  warnings.push('No build found — run `NEXT_PUBLIC_STAGING=false npm run build` first for full checks');
}

// Report
const line = '─'.repeat(64);
console.log(`\nZEBRAVUE launch check\n${line}`);
if (blockers.length) { console.log(`\n✖ ${blockers.length} launch blocker(s):`); blockers.forEach((b) => console.log(`  • ${b}`)); }
if (warnings.length) { console.log(`\n! ${warnings.length} item(s) to confirm:`); warnings.forEach((w) => console.log(`  • ${w}`)); }
console.log(`\n${line}`);
if (blockers.length) { console.log('NOT READY FOR LAUNCH. See OPEN_ITEMS.md.\n'); process.exit(1); }
console.log('All automated launch checks passed. Complete the manual checklist in OPEN_ITEMS.md.\n');
