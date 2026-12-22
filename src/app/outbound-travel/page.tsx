import PageHero from '@/components/PageHero';
import EnquiryForm from '@/components/EnquiryForm';
import Pending from '@/components/Pending';
import { site } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Outbound Travel from Kenya',
  path: '/outbound-travel/',
  description: 'Tailor-made outbound travel arrangements for Kenya-based travellers, with clear information on which services are arranged by Zebravue and which by third parties.',
});

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Outbound travel" title="Travelling from Kenya, arranged with care" lede="Tailor-made travel arrangements for Kenya-based individuals, families, organisations and groups heading abroad." crumbs={[{ label: 'Outbound Travel' }]} />
      <section className="section">
        <div className="wrap split">
          <div><p className="eyebrow">Our approach</p><h2>Tailor-made, and clear about who does what</h2></div>
          <div className="prose">
            <p>Tell us where you would like to go, when, and who is travelling. We will respond with a tailored proposal that clearly separates the services we arrange ourselves from those provided by third parties, such as airlines or overseas suppliers.</p>
            <p>We only offer outbound destinations and services that we can supply lawfully and responsibly.</p>
            <p><Pending label="CLIENT TO CONFIRM: outbound destinations & services currently offered" /></p>
            <p className="notice">Visa and entry decisions rest with the authorities of the destination country. We can share guidance, but we cannot guarantee visas or admission at the border.</p>
          </div>
        </div>
      </section>
      <section className="section section--sand" id="enquire">
        <div className="wrap wrap--narrow">
          <p className="eyebrow">Outbound enquiry</p>
          <h2>Tell us about your trip</h2>
          <p className="muted">Please include the destination, dates, number of travellers and any requirements in your message.</p>
          <EnquiryForm variant="general" defaultDirection="outbound" shortName={site.shortName} />
        </div>
      </section>
    </>
  );
}
