import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Responsible Travel',
  path: '/responsible-travel/',
  description: "Zebravue's approach to responsible travel in East Africa: wildlife ethics, community respect, cultural consent, environmental practice and supplier expectations.",
});

const principles = [
  ['Wildlife ethics', 'We encourage viewing that keeps a respectful distance, follows park rules and guide instructions, and never chases, crowds or baits animals. Sightings depend on nature and season, so we never guarantee them.'],
  ['Community respect', 'Cultural experiences should be welcomed by the communities who host them, be fairly arranged, and be conducted with respect for local customs and dignity.'],
  ['Cultural consent', 'Please ask before photographing people, follow local guidance at sacred and heritage sites, and dress and behave in the way your hosts would expect.'],
  ['Environmental practice', 'We aim to reduce waste, use resources carefully and avoid unnecessary travel within itineraries. We also encourage travellers to leave places as they found them.'],
  ['Supplier expectations', 'We expect suppliers to operate lawfully and safely, to treat their staff fairly, and to share our commitment to wildlife and community welfare. We carry out due diligence before we work with them.'],
  ['Honest information', 'Being responsible also means being accurate: clear inclusions, realistic itineraries and no promises that are not ours to make.'],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Responsible travel" title="Travelling with respect for wildlife, people and place" lede="The landscapes and communities of East Africa are the heart of every journey we design. These are the principles we plan by." crumbs={[{ label: 'Responsible Travel' }]} />
      <section className="section">
        <div className="wrap grid grid--2" style={{ rowGap: '3.5rem' }}>
          {principles.map(([t, d], i) => <div key={t}><p className="eyebrow">{String(i + 1).padStart(2, '0')}</p><h2>{t}</h2><p className="muted">{d}</p></div>)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
