import Link from 'next/link';
import PageHero from '@/components/PageHero';

export const metadata = { title: 'Page not found', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This path leads off the map" lede="The page you are looking for has moved or no longer exists.">
      <div className="btn-row"><Link className="btn btn--gold" href="/">Return home</Link><Link className="btn btn--ghost" href="/contact/">Contact us</Link></div>
    </PageHero>
  );
}
