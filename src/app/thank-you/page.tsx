import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Thank you', path: '/thank-you/', description: 'Your enquiry has been received.', noindex: true });

/** Fallback destination if a form is submitted without JavaScript. */
export default function Page() {
  return (
    <PageHero eyebrow="Enquiry received" title="Thank you" lede="Your enquiry has been received. Our team will review your requirements and respond by email. Please note that an enquiry is not a confirmed booking.">
      <div className="btn-row"><Link className="btn btn--gold" href="/journeys/">Browse sample journeys</Link><Link className="btn btn--ghost" href="/">Return home</Link></div>
    </PageHero>
  );
}
