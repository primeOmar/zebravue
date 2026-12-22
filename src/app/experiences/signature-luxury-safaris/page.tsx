import DivisionPage from '@/components/DivisionPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Signature Luxury Safaris — Private Kenya & Tanzania Safari Itineraries',
  path: '/experiences/signature-luxury-safaris/',
  description: 'Bespoke luxury Kenya safaris and private Kenya and Tanzania itineraries: Serengeti, Ngorongoro, the Maasai Mara, photographic, honeymoon and Zanzibar combinations.',
});

export default function Page() {
  return (
    <DivisionPage
      division="safari"
      heroTitle="Signature Luxury Safaris"
      lede="Private and premium wildlife, cultural, photographic, beach and multi-destination journeys, tailored throughout."
      imageBrief="Private safari moment — wildlife at a respectful distance, premium vehicle"
      intro={[
        'Our Signature Luxury Safaris are designed for travellers who value privacy, comfort and expertise. They suit private families, couples and specialist travel advisors planning for their clients.',
        'We shape each journey around your interests and pace. We work with quality suppliers and expert guides, and we are committed to responsible wildlife practice.',
      ]}
      themesTitle="Ways to travel"
      themes={[
        { title: 'Private Serengeti safari', text: 'Private guiding through one of Africa’s great wildlife landscapes.' },
        { title: 'Kenya–Tanzania grand circuit', text: 'Two countries and their celebrated ecosystems combined in one journey.' },
        { title: 'Ngorongoro & Serengeti expedition', text: 'The highlands and the plains of northern Tanzania.' },
        { title: 'Private photographic safari', text: 'Time, light and positioning planned with photographers in mind.' },
        { title: 'Honeymoon & anniversary safari', text: 'Privacy, romance and unhurried days for a special occasion.' },
        { title: 'Zanzibar & safari', text: 'Wildlife followed by heritage and the Indian Ocean.' },
      ]}
      blocks={[
        { title: 'What sets these journeys apart', items: ['Itineraries personalised to you', 'Privacy and an unhurried pace', 'Quality suppliers and expert guides', 'Responsible wildlife practice'] },
        { title: 'What to tell us', items: ['Who is travelling, including ages if children are travelling', 'Preferred dates and flexibility', 'Interests, such as photography, culture or the coast', 'Comfort preferences and an indicative budget'] },
      ]}
      notice="Wildlife sightings depend on nature and season and are never guaranteed. Named lodges are confirmed only once availability and supplier agreements are in place."
      formVariant="bespoke"
      formTitle="Design your private safari"
    />
  );
}
