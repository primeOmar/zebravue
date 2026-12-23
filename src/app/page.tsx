import Link from 'next/link';
import HeroCarousel, { type HeroSlide } from '@/components/home/HeroCarousel';
import Statement from '@/components/home/Statement';
import DivisionChapters, { type Chapter } from '@/components/home/DivisionChapters';
import DestinationBand from '@/components/home/DestinationBand';
import Reveal from '@/components/home/Reveal';
import MediaFill from '@/components/media/MediaFill';
import { toCardData } from '@/components/JourneyCard';
import JourneyGallery from '@/components/home/JourneyGallery';
import Marquee from '@/components/home/Marquee';
import ContactDetails from '@/components/ContactDetails';
import { site, divisions, whatsappLink } from '@/lib/site';
import { media } from '@/lib/media';
import { getDestinations, getJourneys, priceLabel } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: `${site.legalName} | ${site.tagline}`,
  absoluteTitle: true,
  path: '/',
  description: 'ZEBRAVUE EXPEDITIONS LTD. designs bespoke journeys across Kenya and East Africa: diplomatic journeys, academic expeditions, MICE and executive travel, and signature luxury safaris.',
});

const heroSlides: HeroSlide[] = [
  {
    key: 'brand', word: 'ZEBRAVUE', sub: 'Expeditions', tab: 'Kenya & East Africa', kicker: 'Kenya & East Africa',
    text: 'Journeys across East Africa that go beyond the ordinary.', href: '/contact/#enquire', cta: 'Plan your journey',
    media: media.heroZebra,
  },
  {
    key: 'luxury', word: 'LUXURY', tab: divisions.safari.name, kicker: divisions.safari.name,
    text: divisions.safari.summary, href: divisions.safari.href, cta: 'Discover luxury safaris',
    media: media.heroLioness,
  },
  {
    key: 'diplomacy', word: 'DIPLOMACY', tab: divisions.diplomatic.name, kicker: divisions.diplomatic.name,
    text: divisions.diplomatic.summary, href: divisions.diplomatic.href, cta: 'Discover diplomatic journeys',
    media: media.nairobiSkyline,
  },
  {
    key: 'knowledge', word: 'KNOWLEDGE', tab: divisions.academic.name, kicker: divisions.academic.name,
    text: divisions.academic.summary, href: divisions.academic.href, cta: 'Discover academic expeditions',
    media: media.heroLeopard,
  },
];

const chapters: Chapter[] = [
  {
    key: 'diplomatic', name: divisions.diplomatic.name, href: divisions.diplomatic.href,
    summary: divisions.diplomatic.summary,
    specs: [['For', 'Missions, delegations, international organisations'], ['Focus', 'Governance · regional integration · heritage'], ['Access', 'Arranged through official channels only']],
    media: media.nairobiCity, brief: 'Nairobi, institutional setting',
  },
  {
    key: 'academic', name: divisions.academic.name, href: divisions.academic.href,
    summary: divisions.academic.summary,
    specs: [['For', 'Universities, researchers, student groups'], ['Format', 'Field school · seminars · site visits'], ['Themes', 'Human origins · conservation · history']],
    media: media.baobabGiraffes, brief: 'Field study in an East African landscape',
  },
  {
    key: 'mice', name: divisions.mice.name, href: divisions.mice.href,
    summary: divisions.mice.summary,
    specs: [['For', 'Corporations, associations, organisers'], ['Scope', 'Transfers · accommodation · venue support'], ['Extensions', 'Conference-to-safari · coast']],
    media: media.aboveClouds, brief: 'Executive travel',
  },
  {
    key: 'safari', name: divisions.safari.name, href: divisions.safari.href,
    summary: divisions.safari.summary,
    specs: [['For', 'Private travellers, families, couples'], ['Style', 'Private · photographic · multi-destination'], ['Promise', 'Expert guides, responsible practice']],
    media: media.lionGrass, brief: 'Private safari at dusk',
  },
];

export default function Home() {
  const journeys = getJourneys();
  const destinations = getDestinations();
  const wa = whatsappLink('Hello Zebravue, I would like to plan a journey.');

  return (
    <>
      <HeroCarousel slides={heroSlides} label="Zebravue highlights" title={`${site.legalName}: journeys across East Africa that go beyond the ordinary`} />

      <Statement
        eyebrow="A specialist East African travel house"
        segments={[
          { text: 'We design journeys with' },
          { text: 'substance', accent: true },
          { text: 'as well as comfort, bringing together premium hospitality, diplomacy, academic knowledge, culture, conferences and' },
          { text: 'distinctive safari experiences.', accent: true },
        ]}
      >
        <div className="st__foot">
          <p className="muted">Based in Kenya, planning across Kenya and Tanzania, and growing across East Africa step by step. Every programme is prepared individually, never pulled from a catalogue.</p>
          <Link className="link-arrow" href="/about/">About Zebravue</Link>
        </div>
      </Statement>

      <Marquee words={['Luxury', 'Diplomacy', 'Knowledge']} label={site.tagline} />

      <DivisionChapters chapters={chapters} />

      <section className="section dest-intro" data-curve aria-labelledby="dest-h">
        <div className="wrap section-head">
          <p className="eyebrow">Destinations</p>
          <h2 id="dest-h">Kenya at home. <em>Tanzania</em> alongside.</h2>
          <p className="lede">We begin with the places we know best, and add more of East Africa as each one is ready.</p>
        </div>
        {destinations.map((d, i) => (
          <DestinationBand key={d.slug} name={d.title} href={`/destinations/${d.slug}/`} summary={d.summary} places={d.places.slice(0, 8)} flip={i % 2 === 1}>
            <MediaFill media={d.country === 'Kenya' ? media.elephantPlains : media.riverElephants} sizes="(min-width: 900px) 60vw, 100vw" />
          </DestinationBand>
        ))}
      </section>

      <section className="section section--champagne" aria-labelledby="why-h">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Why Zebravue</p>
            <h2 id="why-h">What shapes <em>every</em> journey we design</h2>
          </div>
          <Reveal className="grid grid--4 pillars">
            <div className="pillar"><p className="pillar__n">01</p><h3>Purpose, not packages</h3><p className="muted">Each programme starts from your objectives: learning, convening, celebrating or exploring.</p></div>
            <div className="pillar"><p className="pillar__n">02</p><h3>Knowledge and context</h3><p className="muted">History, governance, culture and conservation, with facilitation appropriate to the group.</p></div>
            <div className="pillar"><p className="pillar__n">03</p><h3>Discretion and care</h3><p className="muted">A personal, discreet service for private travellers, delegations and executive groups.</p></div>
            <div className="pillar"><p className="pillar__n">04</p><h3>Honest information</h3><p className="muted">Clear inclusions and terms. We never promise access, sightings or approvals that are not ours to give.</p></div>
          </Reveal>
        </div>
      </section>

      <JourneyGallery
        journeys={journeys.map((j) => toCardData(j, priceLabel(j)))}
        intro={<>
          <p className="eyebrow">Sample journeys</p>
          <h2 id="journeys-h">Programme concepts to <em>start</em> the conversation</h2>
          <p className="muted">Concepts for discussion, not fixed departures. Itineraries and prices are prepared individually on enquiry.</p>
        </>}
        outro={<>
          <p className="jg__outro-k">Every programme is bespoke</p>
          <Link className="btn btn--gold" href="/journeys/">View all sample journeys</Link>
          <Link className="link-arrow" href="/contact/#enquire">Or describe your own</Link>
        </>}
      />

      <section className="closing" aria-labelledby="closing-h">
        <div className="closing__media"><MediaFill media={media.palmSunset} /></div>
        <div className="closing__shade" />
        <div className="wrap closing__inner">
          <p className="tagline">{site.tagline}</p>
          <h2 id="closing-h">Begin a conversation about <em>your</em> journey</h2>
          <p className="lede">Share your dates, interests and the experience you have in mind. We will reply with considered next steps.</p>
          <div className="btn-row">
            <Link className="btn btn--gold" href="/contact/#enquire">Enquire about a bespoke programme</Link>
            {wa && <a className="btn btn--ghost" href={wa} target="_blank" rel="noopener">WhatsApp us<span className="sr-only"> (opens in a new tab)</span></a>}
          </div>
          <div className="closing__contact"><ContactDetails showAddress={false} /></div>
        </div>
      </section>
    </>
  );
}
