import PolicyPage from '@/components/PolicyPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Privacy & Data Protection Notice', path: '/policies/privacy/', description: 'How ZEBRAVUE EXPEDITIONS LTD. collects, uses and protects personal data submitted through this website.' });

export default function Page() {
  return (
    <PolicyPage title="Privacy & Data Protection Notice">
      <p>This notice explains how ZEBRAVUE EXPEDITIONS LTD. (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal data collected through this website. We aim to comply with the Data Protection Act, 2019 (Kenya) and other laws that apply.</p>
      <h2>What we collect</h2>
      <p>When you submit an enquiry, we collect only what we need to respond: your name, email address, phone or WhatsApp number (optional), country of residence, organisation and role (for institutional and trade enquiries), travel dates, group size, interests, an indicative budget (optional) and your message.</p>
      <h2>Why we use it</h2>
      <ul>
        <li>To respond to your enquiry and prepare a proposal, on the basis of your consent and steps taken at your request before any contract.</li>
        <li>To keep a record of our correspondence with you.</li>
      </ul>
      <p>We do not sell your personal data, and we do not use it for marketing unless you separately agree to that.</p>
      <h2>Who processes it</h2>
      <p>Enquiry forms are processed by our website hosting and form provider, and enquiry emails are delivered to our business inbox. If you go ahead with a journey, relevant details are shared with the suppliers needed to deliver it, such as accommodation and transport providers, and only to the extent necessary.</p>
      <h2>International transfers</h2>
      <p>Some of our service providers may store data outside Kenya. Where this happens, we take steps to ensure appropriate safeguards are in place.</p>
      <h2>How long we keep it</h2>
      <p>We keep enquiry data only for as long as needed for the purposes above, after which it is deleted or anonymised.</p>
      <h2>Your rights</h2>
      <p>You may ask to access, correct or delete your personal data, object to or restrict its processing, or withdraw your consent. You may also complain to the Office of the Data Protection Commissioner (Kenya).</p>
      <h2>Security</h2>
      <p>We use HTTPS, restricted account access and reputable service providers to protect your data. If a breach occurs, we follow a defined escalation process.</p>
    </PolicyPage>
  );
}
