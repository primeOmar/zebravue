import PolicyPage from '@/components/PolicyPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Website Terms of Use', path: '/policies/terms-of-use/', description: 'Terms governing use of the ZEBRAVUE EXPEDITIONS LTD. website.' });

export default function Page() {
  return (
    <PolicyPage title="Website Terms of Use">
      <p>These terms govern your use of this website, which is operated by ZEBRAVUE EXPEDITIONS LTD., a company registered in Kenya.</p>
      <h2>Information on this website</h2>
      <p>This website is a marketing and enquiry channel. Sample journeys are programme concepts, not confirmed departures. Descriptions, seasons and practical information are provided in good faith, may change, and are confirmed in your written proposal.</p>
      <h2>No booking through the website</h2>
      <p>Submitting an enquiry does not create a booking or contract. Bookings are governed by our Booking Terms &amp; Conditions and your written proposal.</p>
      <h2>Intellectual property</h2>
      <p>The content, logo, design and images on this website belong to us or are used under licence, and may not be reproduced without permission.</p>
      <h2>Third-party links</h2>
      <p>We are not responsible for the content of external websites linked from this site.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Kenya.</p>
    </PolicyPage>
  );
}
