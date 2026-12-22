import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import JourneyCard, { toCardData } from '@/components/JourneyCard';
import CtaBand from '@/components/CtaBand';
import Pending from '@/components/Pending';
import { STAGING } from '@/lib/site';
import { getDestination, getDestinations, getJourneys, priceLabel } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getDestinations().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props) {
  const d = getDestination((await params).slug);
  if (!d) return {};
  return pageMeta({ title: d.seo.title ?? d.title, description: d.seo.description ?? d.summary, path: `/destinations/${d.slug}/` });
}

export default async function Page({ params }: Props) {
  const d = getDestination((await params).slug);
  if (!d) notFound();
  const journeys = getJourneys().filter((j) => j.countries.includes(d.country));
  // Seasonality is shown publicly only once verified (Brief §6); staging shows the draft with a marker.
  const showSeason = d.seasonality && (d.seasonalityVerified || STAGING);
  return (
    <>
      <PageHero eyebrow="Destination" title={d.title} lede={d.summary} imageBrief={`${d.title} hero landscape`} crumbs={[{ label: 'Destinations', href: '/destinations/' }, { label: d.title }]} />
      <section className="section">
        <div className="wrap split">
          <div><p className="eyebrow">Overview</p><h2>Why {d.title}</h2></div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: d.html }} />
        </div>
      </section>
      <section className="section section--sand">
        <div className="wrap grid grid--3">
          <div><h3>Experiences</h3><ul className="ticks">{d.experiences.map((e) => <li key={e}>{e}</li>)}</ul></div>
          <div><h3>Well suited to</h3><ul className="ticks">{d.travellerTypes.map((e) => <li key={e}>{e}</li>)}</ul></div>
          <div><h3>Places we plan for</h3><ul className="ticks">{d.places.map((e) => <li key={e}>{e}</li>)}</ul></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid grid--2">
          {d.suggestedDuration && <div><h3>Suggested duration &amp; combinations</h3><p className="muted">{d.suggestedDuration}</p></div>}
          <div>
            <h3>Seasons &amp; planning</h3>
            {showSeason
              ? <p className="muted">{d.seasonality} {!d.seasonalityVerified && <Pending label="VERIFY BEFORE PUBLICATION" />}</p>
              : <p className="muted">The best time to travel depends on your interests. Ask us, and we will advise on seasons, conditions and planning for your dates.</p>}
            <p className="small muted">Visa, entry and health requirements are set by the authorities and can change. Always check official sources before you travel.</p>
          </div>
        </div>
        <div className="wrap"><p className="notice"><strong>Travelling responsibly:</strong> we encourage respectful wildlife viewing, cultural consent before photographing people, and support for conservation and local communities. <Link href="/responsible-travel/">Read our approach</Link>.</p></div>
      </section>
      {journeys.length > 0 && (
        <section className="section section--sand">
          <div className="wrap">
            <div className="section-head"><p className="eyebrow">Related journeys</p><h2>Programme concepts in {d.title}</h2></div>
            <div className="grid grid--3">{journeys.map((j) => <JourneyCard key={j.slug} journey={toCardData(j, priceLabel(j))} />)}</div>
          </div>
        </section>
      )}
      <CtaBand title={`Plan your journey in ${d.title}`} />
    </>
  );
}
