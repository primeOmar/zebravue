import Link from 'next/link';
import { site, whatsappLink } from '@/lib/site';

export default function CtaBand({
  title = 'Begin a conversation about your journey',
  text = 'Share your dates, interests and the experience you have in mind. We will respond with considered next steps — every programme is prepared individually.',
  primary = { label: 'Enquire about a bespoke programme', href: '/contact/#enquire' },
}: { title?: string; text?: string; primary?: { label: string; href: string } }) {
  const wa = whatsappLink('Hello Zebravue, I would like to plan a journey.');
  return (
    <section className="section section--dark cta-band">
      <div className="wrap wrap--narrow">
        <p className="tagline">{site.tagline}</p>
        <hr className="rule rule--center" />
        <h2>{title}</h2>
        <p className="lede">{text}</p>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Link className="btn btn--gold" href={primary.href}>{primary.label}</Link>
          {wa && <a className="btn btn--ghost" href={wa} target="_blank" rel="noopener">WhatsApp us<span className="sr-only"> (opens in a new tab)</span></a>}
        </div>
      </div>
    </section>
  );
}
