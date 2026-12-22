import type { Metadata, Viewport } from 'next';
import { Cinzel, Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import './motion.css';
import './brand.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Logo from '@/components/Logo';
import JsonLd from '@/components/JsonLd';
import SmoothScroll from '@/components/motion/SmoothScroll';
import MotionDirector from '@/components/motion/MotionDirector';
import Intro from '@/components/motion/Intro';
import { nav, site, STAGING } from '@/lib/site';
import { metadataBase, orgJsonLd } from '@/lib/seo';

// Fonts are downloaded at build time and self-hosted (no requests to Google from visitors' browsers).
const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
// Display capitals echoing the logo's engraved wordmark — big display words only, never body text.
const display = Cinzel({ subsets: ['latin'], weight: ['500', '700', '900'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  metadataBase,
  title: { default: `${site.legalName} | ${site.tagline}`, template: `%s | ${site.shortName}` },
  description: 'Bespoke journeys across Kenya and East Africa.',
  openGraph: { images: [{ url: '/images/og-default.png', width: 1200, height: 630, alt: 'ZEBRAVUE Expeditions' }] },
};
export const viewport: Viewport = { themeColor: '#0a0a0b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        {/* Before first paint: mark JS as available (animated sections hide their end state without a flash) and decide whether the logo intro plays. */}
        <script dangerouslySetInnerHTML={{ __html: "(function(d){d.classList.add('js');try{if(!sessionStorage.getItem('zv-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('intro-active')}catch(e){}})(document.documentElement)" }} />
      </head>
      <body>
        <SmoothScroll />
        <MotionDirector />
        <Intro />
        <a className="skip-link" href="#main">Skip to content</a>
        {STAGING && (
          <div className="staging-bar" role="note">
            STAGING PREVIEW — not for publication. Red markers show items awaiting client input. See OPEN_ITEMS.md.
          </div>
        )}
        <Header nav={nav} logo={<Logo />} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <JsonLd data={orgJsonLd()} />
      </body>
    </html>
  );
}
