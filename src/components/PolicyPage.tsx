import Link from 'next/link';
import PageHero from './PageHero';
import Pending from './Pending';
import { site } from '@/lib/site';

export default function PolicyPage({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Policies" title={title} crumbs={[{ label: 'Policies', href: '/policies/' }, { label: title }]} />
      <section className="section">
        <div className="wrap wrap--narrow prose">
          {!site.policiesApproved && <p><Pending label="DRAFT — legal review required before launch (Kenya data-protection & consumer law)" /></p>}
          <p className="small muted">{updated ? `Last updated: ${updated}` : <Pending label="Set 'last updated' date on approval" />}</p>
          {children}
          <h2>Contact</h2>
          <p>Questions about this policy can be sent to {site.legalName}{' '}
            {site.contact.email ? <>at <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></> : <>through our <Link href="/contact/">contact page</Link></>}.</p>
        </div>
      </section>
    </>
  );
}
