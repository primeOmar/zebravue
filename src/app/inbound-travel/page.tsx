import Link from 'next/link';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Inbound Travel to Kenya & East Africa',
  path: '/inbound-travel/',
  description: 'Inbound travel to Kenya and East Africa: arrival support, ground handling, safari, culture, accommodation and custom itineraries from a Kenya-based team.',
});

const services = [
  ['Arrival support', 'Arrival and departure arrangements, including meet-and-greet and transfers, coordinated for you.'],
  ['Ground handling', 'Transport, guiding and logistics on the ground, for individuals and groups.'],
  ['Safari', 'Private and premium wildlife journeys in Kenya and, with licensed partners, Tanzania.'],
  ['Culture & heritage', 'Respectful encounters with the region’s history, heritage and living cultures.'],
  ['Accommodation', 'Accommodation coordination matched to your preferences and programme.'],
  ['Custom itineraries', 'Journeys designed from scratch around your dates, interests and purpose.'],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Inbound travel" title="Welcome to Kenya and East Africa" lede="For visitors coming to Kenya and the region, we provide arrival support, ground handling, safaris, cultural experiences, accommodation and custom itineraries." crumbs={[{ label: 'Inbound Travel' }]} />
      <section className="section">
        <div className="wrap grid grid--3 pillars">{services.map(([t, d]) => <div key={t} className="pillar"><h3>{t}</h3><p className="muted">{d}</p></div>)}</div>
      </section>
      <section className="section section--sand">
        <div className="wrap split">
          <div><p className="eyebrow">How it works</p><h2>Planning an inbound journey</h2></div>
          <div>
            <ul className="ticks">
              <li>Explore our <Link href="/destinations/">destinations</Link> and <Link href="/journeys/">sample journeys</Link>.</li>
              <li>Send a bespoke enquiry, or message us on WhatsApp once our number is published.</li>
              <li>We acknowledge your enquiry, discuss your requirements and check feasibility.</li>
              <li>We send you a tailored proposal, quotation and terms to review.</li>
            </ul>
            <p className="notice">Visa, immigration and health requirements are decided by the relevant authorities and can change. Please check official government sources for your nationality. We can point you to them, but cannot guarantee entry.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
