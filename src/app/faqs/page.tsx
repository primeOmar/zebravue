import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { getFaqs } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'FAQs',
  path: '/faqs/',
  description: 'Frequently asked questions about enquiries, custom itineraries, payments, cancellation, visas, insurance, accessibility, safety and outbound travel with Zebravue Expeditions.',
});

export default function Page() {
  const faqs = getFaqs();
  const cats = [...new Set(faqs.map((f) => f.category))];
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) };
  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow="FAQs" title="Frequently asked questions" crumbs={[{ label: 'FAQs' }]} />
      <section className="section">
        <div className="wrap wrap--narrow">
          {cats.map((c) => (
            <div key={c} style={{ marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '1.9rem' }}>{c}</h2>
              <div className="faq">
                {faqs.filter((f) => f.category === c).map((f) => (
                  <details key={f.id}><summary>{f.question}</summary><div className="faq__a"><p>{f.answer}</p></div></details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Have a question we haven't answered?" text="Ask us directly and we will be glad to help." primary={{ label: 'Contact us', href: '/contact/#enquire' }} />
    </>
  );
}
