import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import JourneyCard, { toCardData } from '@/components/JourneyCard';
import EnquiryForm from '@/components/EnquiryForm';
import Pending from '@/components/Pending';
import JsonLd from '@/components/JsonLd';
import { divisions, site } from '@/lib/site';
import { getJourney, getJourneys, priceLabel } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getJourneys().map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Props) {
  const j = getJourney((await params).slug);
  if (!j) return {};
  return pageMeta({ title: j.seo.title ?? j.title, description: j.seo.description ?? j.summary, path: `/journeys/${j.slug}/` });
}

export default async function Page({ params }: Props) {
  const d = getJourney((await params).slug);
  if (!d) notFound();
  const div = divisions[d.division];
  const price = priceLabel(d);
  const related = getJourneys().filter((j) => j.slug !== d.slug && (j.division === d.division || j.countries.some((c) => d.countries.includes(c)))).slice(0, 3);
  const ld = {
    '@context': 'https://schema.org', '@type': 'TouristTrip', name: d.title, description: d.summary, touristType: d.audience,
    itinerary: { '@type': 'ItemList', itemListElement: d.destinations.map((n, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Place', name: n } })) },
  };

  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={div.name} title={d.title} lede={d.summary} imageBrief={`${d.destinations.slice(0, 3).join(' / ')} — editorial`} crumbs={[{ label: 'Sample Journeys', href: '/journeys/' }, { label: d.title }]}>
        <p className="meta" style={{ color: 'var(--text-on-dark-muted)', marginTop: '1.5rem' }}><span>{d.durationLabel}</span><span>{d.destinations.join(' · ')}</span></p>
        <div className="btn-row"><a className="btn btn--gold" href="#enquire">Enquire about a bespoke programme</a></div>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Overview</p>
            <h2>Highlights</h2>
            <ul className="ticks">{d.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
          <div className="prose">
            <div dangerouslySetInnerHTML={{ __html: d.html }} />
            <table className="facts">
              <tbody>
                <tr><th scope="row">Division</th><td><Link href={div.href}>{div.name}</Link></td></tr>
                <tr><th scope="row">Duration</th><td>{d.durationLabel}</td></tr>
                <tr><th scope="row">Destinations</th><td>{d.destinations.join(', ')}</td></tr>
                <tr><th scope="row">Suited to</th><td>{d.audience}</td></tr>
                <tr><th scope="row">Accommodation</th><td>{d.accommodation}</td></tr>
                {d.transportGuide && <tr><th scope="row">Transport &amp; guiding</th><td>{d.transportGuide}</td></tr>}
                <tr><th scope="row">Price</th><td>{price ? <>{price}{d.price.validity && `. Valid ${d.price.validity}.`}{d.price.notes && ` ${d.price.notes}`}</> : 'Prepared individually on enquiry.'}</td></tr>
                <tr><th scope="row">Booking</th><td>Enquiry-led. A tailored proposal and terms are sent to you for review.</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {d.itinerary.length > 0 ? (
        <section className="section section--sand">
          <div className="wrap wrap--narrow">
            <p className="eyebrow">Itinerary</p><h2>Day by day</h2>
            <ol className="itin">{d.itinerary.map((s) => <li key={s.day}><span className="itin__day">{s.day}</span><h3>{s.title}</h3><p className="muted">{s.detail}</p></li>)}</ol>
          </div>
        </section>
      ) : (
        <section className="section--tight section--sand">
          <div className="wrap wrap--narrow" style={{ paddingBlock: '3rem' }}>
            <h2 style={{ fontSize: '1.75rem' }}>Itinerary, inclusions and terms</h2>
            <p className="muted">We design a realistic, day-by-day itinerary around your dates and objectives. Your proposal will set out accommodation, transport and guiding, explicit inclusions and exclusions, price, payment schedule, cancellation terms and insurance advice. <Pending label="OPERATIONS TO APPROVE: itinerary, inclusions, price" /></p>
          </div>
        </section>
      )}

      {(d.inclusions.length > 0 || d.exclusions.length > 0) && (
        <section className="section">
          <div className="wrap grid grid--2">
            <div><h3>Included</h3><ul className="ticks">{d.inclusions.map((i) => <li key={i}>{i}</li>)}</ul></div>
            <div><h3>Not included</h3><ul className="ticks">{d.exclusions.map((i) => <li key={i}>{i}</li>)}</ul></div>
          </div>
          {d.terms && <div className="wrap"><p className="notice">{d.terms}</p></div>}
        </section>
      )}

      <section className="section section--dark" id="enquire">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Enquire</p>
            <h2>Enquire about a bespoke programme</h2>
            <p className="lede">Tell us your dates and requirements. Your enquiry will reference <em>{d.title}</em>.</p>
            <p className="small" style={{ color: 'var(--text-on-dark-muted)' }}>Wildlife sightings, visas, border admission, flight punctuality and institutional access are never guaranteed.</p>
          </div>
          <div className="form-panel"><EnquiryForm variant={d.division === 'safari' ? 'bespoke' : 'institutional'} journey={d.title} shortName={site.shortName} /></div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head"><p className="eyebrow">Related</p><h2>You may also consider</h2></div>
            <div className="grid grid--3">{related.map((j) => <JourneyCard key={j.slug} journey={toCardData(j, priceLabel(j))} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
