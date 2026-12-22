import Link from 'next/link';
import { site } from '@/lib/site';

/**
 * The official logo, used whole (Brief §2: never redrawn, recoloured or cropped).
 * The artwork has black outlines, so it is only ever placed on dark grounds.
 */
export default function Logo({ variant = 'header' }: { variant?: 'header' | 'footer' | 'intro' }) {
  const img = site.logo ? (
    <picture>
      <source srcSet={site.logo.replace(/\.png$/, '.webp')} type="image/webp" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={site.logo} alt={variant === 'intro' ? '' : `${site.shortName} Expeditions`} width={1200} height={757} decoding="async" fetchPriority={variant === 'header' ? 'high' : undefined} />
    </picture>
  ) : (
    <span className="logo__word" aria-hidden="true">
      <span className="logo__main">ZEBRAVUE</span>
      <span className="logo__sub">Expeditions Ltd.</span>
    </span>
  );
  if (variant === 'intro') return <span className="logo logo--intro">{img}</span>;
  return (
    <Link href="/" className={`logo logo--${variant}`} aria-label={`${site.shortName} Expeditions — home`}>
      {img}
    </Link>
  );
}
