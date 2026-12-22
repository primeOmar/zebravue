import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import Pending from '@/components/Pending';
import { site, STAGING } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'About Us',
  path: '/about/',
  description: 'ZEBRAVUE EXPEDITIONS LTD. is a Kenya-registered specialist in East African journeys that combine premium hospitality with diplomacy, academic knowledge, culture and exceptional safari experiences.',
});

const values = [
  ['Knowledge', 'Journeys with real substance, informed by history, culture, governance and conservation.'],
  ['Discretion', 'A personal, confidential service for private clients, delegations and executives.'],
  ['Cultural respect', 'Respect for the communities, heritage and landscapes we visit.'],
  ['Honesty', 'Clear, accurate information. We never overstate access, sightings or credentials.'],
  ['Personal service', 'Every journey is designed individually and supported attentively.'],
  ['Responsibility', 'Responsible wildlife practice and care in choosing suppliers.'],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="About Zebravue" title="A travel house with intellectual and institutional depth" lede="We design considered, high-quality journeys across East Africa for travellers and institutions looking for more than a conventional holiday." crumbs={[{ label: 'About' }]} />
      <section className="section">
        <div className="wrap split">
          <div><p className="eyebrow">Our story</p><h2>Built in Kenya, looking across East Africa</h2></div>
          <div className="prose">
            <p>{site.legalName} is a company registered in Kenya and a new venture, built to grow step by step. We serve inbound travellers coming to Kenya and East Africa, as well as Kenya-based clients travelling abroad.</p>
            <p>We set out to create something different from a generic safari listing: a specialist house that brings premium hospitality together with diplomacy and international relations, academic knowledge, culture, conferences and distinctive safari experiences.</p>
            <p>Kenya is our home market. Journeys across Kenya and Tanzania, and in time the wider region, are central to how we will grow, and we add each new service only once we can deliver it properly and lawfully.</p>
            {STAGING && <p><Pending label="CLIENT TO SUPPLY: founding story details (optional) — no dates or claims until approved" /></p>}
          </div>
        </div>
      </section>
      <section className="section section--dark">
        <div className="wrap grid grid--2">
          <div className="pillar"><p className="eyebrow">Mission</p><h3>To design journeys that connect place, people, knowledge, culture, wildlife and exceptional hospitality, with accuracy, care and discretion.</h3></div>
          <div className="pillar"><p className="eyebrow">Vision</p><h3>To be a trusted East African travel house for travellers and institutions who value substance as much as comfort.</h3></div>
        </div>
        <div className="wrap"><p className="small" style={{ marginTop: '2rem' }}><Pending label="CLIENT TO APPROVE: mission & vision wording" /></p></div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head"><p className="eyebrow">Values</p><h2>How we work</h2></div>
          <div className="grid grid--3 pillars">{values.map(([t, d]) => <div key={t} className="pillar"><h3>{t}</h3><p className="muted">{d}</p></div>)}</div>
        </div>
      </section>
      <section className="section section--sand">
        <div className="wrap split">
          <div><p className="eyebrow">Service philosophy</p><h2>From enquiry to proposal</h2></div>
          <ol className="steps">
            <li><strong>You tell us what you have in mind:</strong> your purpose, dates, group and preferences.</li>
            <li><strong>We listen and qualify</strong> your requirements, then check feasibility with our suppliers.</li>
            <li><strong>We prepare a tailored proposal</strong> with a clear itinerary, inclusions, price and terms.</li>
            <li><strong>We refine it with you</strong> until it is right, before anything is confirmed.</li>
          </ol>
        </div>
      </section>
      {STAGING && (
        <section className="section">
          <div className="wrap">
            <p className="eyebrow">Leadership</p><h2>Our team</h2>
            <p><Pending label="CLIENT TO SUPPLY: approved director names, roles, biographies and photos — section hidden on public site until supplied" /></p>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
