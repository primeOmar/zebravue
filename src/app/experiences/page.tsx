import Link from 'next/link';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { divisions } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Experiences',
  path: '/experiences/',
  description: 'Four signature divisions under one house: Diplomatic Journeys, Academic Expeditions, MICE & Executive Travel and Signature Luxury Safaris across Kenya and East Africa.',
});

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Experiences" title="Four signature divisions" lede="Each division has its own focus, and every journey is designed with the same care for quality, knowledge and discretion." crumbs={[{ label: 'Experiences' }]} />
      <section className="section section--dark">
        <div className="wrap grid grid--2">
          {Object.values(divisions).map((d, i) => (
            <Link key={d.href} className="division" href={d.href}>
              <span className="division__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{d.name}</h3>
              <p>{d.summary}</p>
              <p><em>For: {d.audience}</em></p>
              <span className="link-arrow">Discover {d.short}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="wrap grid grid--2">
          <div><p className="eyebrow">Inbound</p><h2>Travelling into East Africa</h2><p className="muted">Arrival support, ground handling, safari, culture, accommodation and custom itineraries for visitors to Kenya and the region.</p><Link className="link-arrow" href="/inbound-travel/">Inbound travel</Link></div>
          <div><p className="eyebrow">Outbound</p><h2>Travelling from Kenya</h2><p className="muted">Tailor-made arrangements for Kenya-based travellers heading abroad, where we can supply them lawfully.</p><Link className="link-arrow" href="/outbound-travel/">Outbound travel</Link></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
