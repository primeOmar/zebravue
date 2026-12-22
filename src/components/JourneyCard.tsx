import Link from 'next/link';
import ImageSlot from './ImageSlot';
import MediaFill from './media/MediaFill';
import { divisions } from '@/lib/site';
import { media, journeyCovers } from '@/lib/media';
import type { Journey } from '@/lib/content';

/** Card data is passed in plain form so client-side filters can use the same markup. */
export type JourneyCardData = Pick<Journey, 'slug' | 'title' | 'division' | 'summary' | 'durationLabel' | 'durationMinDays' | 'durationMaxDays' | 'destinations' | 'countries' | 'travelStyle'> & { priceLabel: string | null };

export function toCardData(j: Journey, priceLabel: string | null): JourneyCardData {
  const { slug, title, division, summary, durationLabel, durationMinDays, durationMaxDays, destinations, countries, travelStyle } = j;
  return { slug, title, division, summary, durationLabel, durationMinDays, durationMaxDays, destinations, countries, travelStyle, priceLabel };
}

export default function JourneyCard({ journey: d, imageLabel }: { journey: JourneyCardData; imageLabel?: React.ReactNode }) {
  const cover = journeyCovers[d.slug];
  return (
    <article className="card">
      <div className="card__media">{imageLabel ?? (cover
        ? <MediaFill media={media[cover]} sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw" />
        : <ImageSlot brief={d.destinations.slice(0, 2).join(' / ')} />)}</div>
      <div className="card__body">
        <p><span className="chip">{divisions[d.division].name}</span></p>
        <h3><Link href={`/journeys/${d.slug}/`}>{d.title}</Link></h3>
        <p className="meta"><span>{d.durationLabel}</span><span>{d.destinations.slice(0, 4).join(' · ')}</span></p>
        <p className="muted small">{d.summary}</p>
        <p className="small">{d.priceLabel ? <strong>{d.priceLabel}</strong> : <em>Bespoke programme — price on enquiry</em>}</p>
        <span className="link-arrow" style={{ color: 'var(--gold-deep)' }} aria-hidden="true">View programme</span>
      </div>
    </article>
  );
}
