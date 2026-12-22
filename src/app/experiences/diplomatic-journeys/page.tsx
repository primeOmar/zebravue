import DivisionPage from '@/components/DivisionPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Diplomatic Journeys — Diplomatic Travel Experiences in East Africa',
  path: '/experiences/diplomatic-journeys/',
  description: 'Curated diplomatic travel experiences in Kenya and East Africa on international relations, governance, regional integration, history and cultural exchange, for missions, delegations and institutions.',
});

export default function Page() {
  return (
    <DivisionPage
      division="diplomatic"
      heroTitle="Diplomatic Journeys"
      lede="Curated travel and learning on diplomacy, international relations, governance, regional integration, history and cultural exchange."
      imageBrief="Nairobi skyline / institutional setting, understated and editorial"
      intro={[
        'Nairobi is a regional centre for diplomacy and international organisations, which makes Kenya a natural setting for learning about East Africa’s place in the world. Our Diplomatic Journeys are designed for diplomatic missions, government delegations, international organisations, diplomacy schools and development institutions.',
        'We coordinate each programme with discretion, accuracy and cultural awareness, paying careful attention to protocol, timing and the needs of your delegation.',
      ]}
      themesTitle="Example programme themes"
      themes={[
        { title: 'Nairobi Diplomatic Experience', text: 'An introduction to Nairobi as a regional centre for diplomacy and international organisations.' },
        { title: 'East African Regional Integration', text: 'Themes of regional cooperation and integration explored across the region.' },
        { title: 'Diplomacy & Heritage Journey', text: 'History, heritage and cultural exchange alongside contemporary international relations.' },
        { title: 'African Governance Experience', text: 'A learning programme on governance in an East African context.' },
        { title: 'Diplomatic Retreat', text: 'Focused sessions, executive accommodation and a private safari for leadership groups.' },
      ]}
      blocks={[
        { title: 'How we work with institutions', items: ['Programme design around your delegation’s objectives', 'Careful coordination of timing, logistics and protocol', 'Executive accommodation and ground transport coordination', 'Cultural context and briefings appropriate to the group'] },
        { title: 'What to tell us', items: ['Organisation and purpose of the programme', 'Preferred dates and group size', 'Learning or meeting objectives', 'Any protocol, security or accessibility requirements'] },
      ]}
      notice="Institutional visits and meetings are requested through official channels and included only once confirmed in writing by the host. We do not promise or imply access, endorsement or official status."
      formVariant="institutional"
      formTitle="Request an institutional programme"
    />
  );
}
