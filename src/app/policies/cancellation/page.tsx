import PolicyPage from '@/components/PolicyPage';
import Pending from '@/components/Pending';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Cancellation, Amendment & Refund Policy', path: '/policies/cancellation/', description: 'Cancellation, amendment and refund policy for journeys arranged by ZEBRAVUE EXPEDITIONS LTD.' });

export default function Page() {
  return (
    <PolicyPage title="Cancellation, Amendment & Refund Policy">
      <p>Cancellation and amendment terms must reflect our supplier contracts and applicable law. The specific terms for your journey will be stated in your proposal.</p>
      <h2>Cancellation by you</h2>
      <p><Pending label="OPERATIONS / FINANCE TO SUPPLY: cancellation charge schedule" /></p>
      <h2>Amendments</h2>
      <p><Pending label="OPERATIONS TO SUPPLY: amendment process and fees" /></p>
      <h2>Cancellation or changes by us</h2>
      <p><Pending label="OPERATIONS TO SUPPLY: policy for changes/cancellation by the company, incl. force majeure" /></p>
      <h2>Refunds</h2>
      <p><Pending label="FINANCE TO SUPPLY: refund method and timelines" /></p>
    </PolicyPage>
  );
}
