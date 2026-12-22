'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import JourneyCard, { type JourneyCardData } from './JourneyCard';
import { divisions } from '@/lib/site';

type F = { q: string; division: string; country: string; duration: string; style: string };
const empty: F = { q: '', division: '', country: '', duration: '', style: '' };

export default function JourneyFilters({ journeys }: { journeys: JourneyCardData[] }) {
  const [f, setF] = useState<F>(empty);
  const styles = useMemo(() => [...new Set(journeys.flatMap((j) => j.travelStyle))].sort(), [journeys]);

  // Allow deep links such as /journeys/?division=safari (read directly; keeps the page static)
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setF((cur) => ({ ...cur, division: p.get('division') ?? '', country: p.get('country') ?? '', style: p.get('style') ?? '' }));
  }, []);

  const results = journeys.filter((j) => {
    const [lo, hi] = f.duration ? f.duration.split('-').map(Number) : [0, 999];
    const text = `${j.title} ${j.summary} ${j.destinations.join(' ')}`.toLowerCase();
    return (!f.q || text.includes(f.q.toLowerCase().trim()))
      && (!f.division || j.division === f.division)
      && (!f.country || (j.countries as string[]).includes(f.country))
      && (!f.style || j.travelStyle.includes(f.style))
      && (!f.duration || (j.durationMinDays <= hi && j.durationMaxDays >= lo));
  });
  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <>
      <form className="filters" role="search" aria-label="Filter journeys" onSubmit={(e) => e.preventDefault()}>
        <div className="field"><label htmlFor="f-q">Search</label><input id="f-q" type="search" value={f.q} onChange={set('q')} /></div>
        <div className="field"><label htmlFor="f-div">Division</label>
          <select id="f-div" value={f.division} onChange={set('division')}>
            <option value="">All divisions</option>
            {Object.entries(divisions).map(([k, d]) => <option key={k} value={k}>{d.name}</option>)}
          </select></div>
        <div className="field"><label htmlFor="f-dest">Destination</label>
          <select id="f-dest" value={f.country} onChange={set('country')}>
            <option value="">Kenya &amp; Tanzania</option><option>Kenya</option><option>Tanzania</option>
          </select></div>
        <div className="field"><label htmlFor="f-dur">Duration</label>
          <select id="f-dur" value={f.duration} onChange={set('duration')}>
            <option value="">Any length</option><option value="1-6">Up to 6 days</option><option value="7-10">7–10 days</option><option value="11-99">11 days or more</option>
          </select></div>
        <div className="field"><label htmlFor="f-style">Travel style</label>
          <select id="f-style" value={f.style} onChange={set('style')}>
            <option value="">Any style</option>{styles.map((s) => <option key={s}>{s}</option>)}
          </select></div>
      </form>
      <p className="muted small" aria-live="polite">{results.length} programme concept{results.length === 1 ? '' : 's'}</p>
      <div className="grid grid--3">{results.map((j) => <JourneyCard key={j.slug} journey={j} />)}</div>
      {results.length === 0 && (
        <p className="notice">No concepts match those filters, but we design bespoke programmes. <Link href="/contact/#enquire">Tell us what you have in mind.</Link></p>
      )}
    </>
  );
}
