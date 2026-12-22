import PolicyPage from '@/components/PolicyPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Accessibility Statement', path: '/policies/accessibility/', description: 'Accessibility statement for the ZEBRAVUE EXPEDITIONS LTD. website.' });

export default function Page() {
  return (
    <PolicyPage title="Accessibility Statement">
      <p>We want this website to be usable by as many people as possible. It is designed with reference to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. It uses semantic headings, supports keyboard navigation with visible focus, provides labelled forms and descriptive links, and aims for sufficient colour contrast.</p>
      <h2>Feedback</h2>
      <p>If you have difficulty using any part of this website, or need information in another format, please contact us and we will do our best to help.</p>
      <h2>Accessibility on your journey</h2>
      <p>Please tell us about any access requirements when you enquire. We will be honest about what each supplier and location can and cannot accommodate.</p>
    </PolicyPage>
  );
}
