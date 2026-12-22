import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import JourneyFilters from '@/components/JourneyFilters';
import { toCardData } from '@/components/JourneyCard';
import { getJourneys, priceLabel } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Sample Journeys',
  path: '/journeys/',
  description: 'Sample journeys and programme concepts across Kenya and Tanzania: diplomatic retreats, academic expeditions, executive summits and private luxury safaris. Enquire about a bespoke programme.',
});

export default function Page() {
  const cards = getJourneys().map((j) => toCardData(j, priceLabel(j)));
  return (
    <>
      <PageHero eyebrow="Sample journeys" title="Programme concepts, designed around you" lede="These are starting points, not fixed departures. Filter to find a concept close to what you have in mind, then let us tailor it." crumbs={[{ label: 'Sample Journeys' }]} />
      <section className="section">
        <div className="wrap">
          <JourneyFilters journeys={cards} />
          <p className="notice"><strong>About these concepts:</strong> these are product-development concepts, not confirmed bookable departures. Itineraries, accommodation, inclusions and prices are prepared individually after we have reviewed your enquiry.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
