import DivisionPage from '@/components/DivisionPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'MICE & Executive Travel — Conferences, Retreats & Incentive Travel in Kenya',
  path: '/experiences/mice-executive-travel/',
  description: 'Conference and corporate retreat travel in Kenya: MICE support, delegate transfers, accommodation coordination, incentive travel, executive travel and post-conference safari extensions.',
});

export default function Page() {
  return (
    <DivisionPage
      division="mice"
      heroTitle="MICE & Executive Travel"
      lede="Support for meetings, incentives, conferences and exhibitions, as well as corporate retreats, executive travel and post-event extensions."
      imageBrief="Executive retreat or conference setting, refined and uncluttered"
      intro={[
        'Nairobi hosts regional and international meetings throughout the year, and Kenya offers memorable settings for retreats and incentive travel. We support organisers, corporations and associations with the travel and ground arrangements around an event.',
        'Every proposal states exactly what is included, such as planning, transfers, accommodation coordination, venue support, activities and on-ground assistance, so you can see what you are commissioning.',
      ]}
      themesTitle="How we can support your event"
      themes={[
        { title: 'Conference support', text: 'Travel and ground arrangements around conferences, meetings and exhibitions.' },
        { title: 'Delegate transfers', text: 'Coordinated arrival, departure and in-event transfers for delegates and speakers.' },
        { title: 'Executive leadership retreats', text: 'Focused retreats that combine working sessions with time in remarkable settings.' },
        { title: 'Incentive travel', text: 'Reward journeys for high-performing teams, designed around your programme.' },
        { title: 'Conference-to-safari extensions', text: 'Short safari, cultural or coastal extensions after the event.' },
        { title: 'Nairobi–Arusha programmes', text: 'Cross-border programmes linking Kenya and Tanzania.' },
      ]}
      blocks={[
        { title: 'Services we coordinate', items: ['Programme planning and scheduling', 'Accommodation coordination', 'Venue support', 'Group ground handling and on-ground assistance'] },
        { title: 'What to tell us', items: ['Event name, dates and location', 'Number of delegates and their arrival points', 'Services you need from us', 'Any extension or incentive elements'] },
      ]}
      notice="Proposals set out precisely what is and is not included. Any third-party services, such as venues or flights, are clearly identified."
      formVariant="institutional"
      formTitle="Request a MICE or executive travel proposal"
    />
  );
}
