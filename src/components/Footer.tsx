import Link from 'next/link';
import Logo from './Logo';
import ContactDetails from './ContactDetails';
import Pending from './Pending';
import { site, divisions } from '@/lib/site';

const labels: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn', youtube: 'YouTube', tiktok: 'TikTok' };

export default function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => !!url) as [string, string][];
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo variant="footer" />
            <p className="tagline">{site.tagline}</p>
            <p className="site-footer__pos">Considered, high-quality journeys across East Africa, designed from Kenya.</p>
          </div>
          <nav aria-label="Experiences">
            <h2 className="site-footer__h">Experiences</h2>
            <ul>
              {Object.values(divisions).map((d) => <li key={d.href}><Link href={d.href}>{d.name}</Link></li>)}
              <li><Link href="/journeys/">Sample Journeys</Link></li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="site-footer__h">Company</h2>
            <ul>
              <li><Link href="/about/">About</Link></li>
              <li><Link href="/destinations/">Destinations</Link></li>
              <li><Link href="/inbound-travel/">Inbound Travel</Link></li>
              <li><Link href="/outbound-travel/">Outbound Travel</Link></li>
              <li><Link href="/travel-trade/">Travel Trade</Link></li>
              <li><Link href="/responsible-travel/">Responsible Travel</Link></li>
              <li><Link href="/faqs/">FAQs</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className="site-footer__h">Contact</h2>
            <ContactDetails showAddress={false} />
            {socials.length > 0 ? (
              <ul className="site-footer__social">
                {socials.map(([k, url]) => <li key={k}><a href={url} target="_blank" rel="noopener">{labels[k]}<span className="sr-only"> (opens in a new tab)</span></a></li>)}
              </ul>
            ) : <Pending label="CLIENT TO SUPPLY: social links" />}
            <div><Link className="btn btn--gold site-footer__cta" href="/contact/#enquire">Enquire Now</Link></div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>&copy; {new Date().getFullYear()} {site.legalName} {site.jurisdiction}.{site.registrationNumber && ` Company No. ${site.registrationNumber}.`}</p>
          <nav aria-label="Policies">
            <ul>
              <li><Link href="/policies/privacy/">Privacy</Link></li>
              <li><Link href="/policies/terms-of-use/">Terms of Use</Link></li>
              <li><Link href="/policies/booking-terms/">Booking Terms</Link></li>
              <li><Link href="/policies/cancellation/">Cancellation &amp; Refunds</Link></li>
              <li><Link href="/policies/cookies/">Cookies</Link></li>
              <li><Link href="/policies/accessibility/">Accessibility</Link></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
