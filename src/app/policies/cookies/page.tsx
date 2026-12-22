import PolicyPage from '@/components/PolicyPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Cookie Notice', path: '/policies/cookies/', description: 'How the ZEBRAVUE EXPEDITIONS LTD. website uses cookies.' });

export default function Page() {
  return (
    <PolicyPage title="Cookie Notice">
      <p>At present, this website does not set non-essential cookies or use tracking for analytics or advertising.</p>
      <p>If we introduce analytics or other non-essential cookies in future, we will update this notice and ask for your consent before setting them, through a cookie preference tool.</p>
    </PolicyPage>
  );
}
