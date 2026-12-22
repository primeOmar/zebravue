import Pending from './Pending';
import { site, whatsappLink, STAGING } from '@/lib/site';

/** Renders only verified contact details. Unconfirmed items show a staging marker, or nothing in public. */
export default function ContactDetails({ showAddress = true }: { showAddress?: boolean }) {
  const c = site.contact;
  const wa = whatsappLink('Hello Zebravue, I would like to enquire about a journey.');
  const rows: { k: string; node: React.ReactNode | null; pending: string }[] = [
    { k: 'Email', node: c.email && <a href={`mailto:${c.email}`}>{c.email}</a>, pending: 'CLIENT TO SUPPLY: business email' },
    { k: 'Telephone', node: c.phone && <a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a>, pending: 'CLIENT TO SUPPLY: telephone' },
    { k: 'WhatsApp', node: wa && <a href={wa} target="_blank" rel="noopener">Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>, pending: 'CLIENT TO SUPPLY: WhatsApp number' },
  ];
  if (showAddress) rows.push({ k: 'Office', node: c.address && <span>{c.address}</span>, pending: 'PENDING: office address — publish only after confirmation' });
  const visible = rows.filter((r) => r.node || STAGING);
  if (!visible.length) return null;
  return (
    <ul className="contact-list">
      {visible.map((r) => (
        <li key={r.k}><span className="contact-list__k">{r.k}</span>{r.node || <Pending label={r.pending} />}</li>
      ))}
    </ul>
  );
}
