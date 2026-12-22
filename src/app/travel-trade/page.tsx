import PageHero from '@/components/PageHero';
import EnquiryForm from '@/components/EnquiryForm';
import Pending from '@/components/Pending';
import { site } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Travel Trade & Partners — Kenya Ground Handling',
  path: '/travel-trade/',
  description: 'A Kenya and East Africa ground partner for overseas travel agencies and tour operators: ground handling, bespoke programmes and contracting enquiries.',
});

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Travel trade" title="Your ground partner in Kenya and East Africa" lede="For overseas travel agencies and tour operators looking for a Kenya-based destination management partner." crumbs={[{ label: 'Travel Trade' }]} />
      <section className="section">
        <div className="wrap grid grid--3 pillars">
          <div className="pillar"><h3>Ground handling</h3><p className="muted">Arrival support, transfers, guiding and on-ground coordination for your clients.</p></div>
          <div className="pillar"><h3>Bespoke programmes</h3><p className="muted">Private safaris and specialist diplomatic, academic and MICE programmes, prepared for your clients.</p></div>
          <div className="pillar"><h3>Contracting</h3><p className="muted">Contracting and net-rate discussions with partners, handled directly.</p></div>
        </div>
        <div className="wrap"><p className="notice"><strong>Working with us:</strong> we deliver Tanzania services through appropriately licensed local partners. Credentials and licensing details are shared during contracting. <Pending label="VERIFY: licence status before any public claim" /></p></div>
      </section>
      <section className="section section--sand" id="enquire">
        <div className="wrap wrap--narrow">
          <p className="eyebrow">Partner enquiry</p>
          <h2>Start a partnership conversation</h2>
          <EnquiryForm variant="trade" shortName={site.shortName} />
        </div>
      </section>
    </>
  );
}
