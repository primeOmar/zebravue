import PageHero from '@/components/PageHero';
import ContactDetails from '@/components/ContactDetails';
import ContactTabs from '@/components/ContactTabs';
import { site, whatsappLink } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Contact & Enquire',
  path: '/contact/',
  description: 'Enquire about a bespoke journey, institutional or MICE programme, or travel trade partnership with ZEBRAVUE EXPEDITIONS LTD.',
});

export default function Page() {
  const wa = whatsappLink('Hello Zebravue, I would like to enquire about a journey.');
  return (
    <>
      <PageHero eyebrow="Contact" title="Plan your journey" lede="Choose the enquiry that fits best and tell us what you have in mind. We will acknowledge your enquiry and reply with considered next steps." crumbs={[{ label: 'Contact' }]} />
      <section className="section" id="enquire">
        <div className="wrap split">
          <aside>
            <p className="eyebrow">Get in touch</p>
            <h2>Speak with our team</h2>
            <ContactDetails />
            {wa && <a className="btn btn--outline" href={wa} target="_blank" rel="noopener">Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>}
            <p className="notice">An enquiry is not a confirmed booking. Any proposal, price and terms will be sent to you separately for review.</p>
          </aside>
          <ContactTabs shortName={site.shortName} />
        </div>
      </section>
    </>
  );
}
