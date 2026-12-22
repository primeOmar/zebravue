import PolicyPage from '@/components/PolicyPage';
import Pending from '@/components/Pending';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Booking Terms & Conditions', path: '/policies/booking-terms/', description: 'Booking terms and conditions for journeys arranged by ZEBRAVUE EXPEDITIONS LTD.' });

export default function Page() {
  return (
    <PolicyPage title="Booking Terms & Conditions">
      <h2>Enquiries are not bookings</h2>
      <p>A website enquiry is a request for information and a proposal. It is not a confirmed booking. A booking is confirmed only when you accept a written proposal and these terms and complete the steps they require, and we confirm the booking in writing.</p>
      <h2>Proposals and prices</h2>
      <p>Each proposal states the services included and excluded, the price, its currency and basis (for example per person or per group, with occupancy assumptions), how long it is valid, and any variables that could change it.</p>
      <h2>Payments</h2>
      <p><Pending label="OPERATIONS / FINANCE TO SUPPLY: deposit, balance due dates, accepted payment methods" /></p>
      <h2>Third-party services</h2>
      <p>Some services are provided by third parties, such as airlines, lodges and partner operators. Your proposal identifies these services, and they may also be subject to the third party&rsquo;s own terms.</p>
      <h2>Travel documents, visas and health</h2>
      <p>You are responsible for holding a valid passport, visas, and health documentation. Entry decisions rest with the authorities.</p>
      <h2>Insurance</h2>
      <p>We strongly recommend comprehensive travel insurance, including medical and evacuation cover, from the time of booking.</p>
      <h2>No guarantees</h2>
      <p>We cannot guarantee wildlife sightings, weather, flight punctuality, visas, border admission or institutional access that has not been confirmed in writing.</p>
    </PolicyPage>
  );
}
