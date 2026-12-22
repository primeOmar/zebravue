import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ImageSlot from '@/components/ImageSlot';
import CtaBand from '@/components/CtaBand';
import { getDestinations } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Destinations',
  path: '/destinations/',
  description: 'Kenya and Tanzania destination guides: Nairobi, Maasai Mara, Amboseli, Samburu, the Kenya coast, Serengeti, Ngorongoro and Zanzibar.',
});

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Destinations" title="Kenya and Tanzania, with more of East Africa to come" lede="We begin with the places we know best and add destinations progressively as each one is ready." crumbs={[{ label: 'Destinations' }]} />
      <section className="section">
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(3rem,6vw,5rem)' }}>
          {getDestinations().map((d, i) => (
            <article key={d.slug} className={`split split--even${i % 2 ? ' dest-row--flip' : ''}`}>
              <div className="dest-row__media"><ImageSlot brief={`${d.title} — signature landscape`} /></div>
              <div>
                <p className="eyebrow">{d.country}</p>
                <h2>{d.title}</h2>
                <p className="lede">{d.summary}</p>
                <p className="meta">{d.places.join(' · ')}</p>
                <Link className="btn btn--outline" href={`/destinations/${d.slug}/`}>Explore {d.title}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
