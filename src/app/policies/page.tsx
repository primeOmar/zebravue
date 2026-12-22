import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Policies', path: '/policies/', description: 'Privacy, terms of use, booking terms, cancellation, cookie and accessibility policies for ZEBRAVUE EXPEDITIONS LTD.' });

const pages = [
  ['Privacy & Data Protection Notice', '/policies/privacy/'],
  ['Website Terms of Use', '/policies/terms-of-use/'],
  ['Booking Terms & Conditions', '/policies/booking-terms/'],
  ['Cancellation, Amendment & Refund Policy', '/policies/cancellation/'],
  ['Cookie Notice', '/policies/cookies/'],
  ['Accessibility Statement', '/policies/accessibility/'],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Policies" title="Policies" crumbs={[{ label: 'Policies' }]} />
      <section className="section"><div className="wrap wrap--narrow"><ul className="ticks">{pages.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div></section>
    </>
  );
}
