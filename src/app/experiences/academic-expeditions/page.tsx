import DivisionPage from '@/components/DivisionPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Academic Expeditions — Educational Tours & Field Trips in Kenya and East Africa',
  path: '/experiences/academic-expeditions/',
  description: 'Academic field trips and educational tours in Kenya and East Africa for universities, researchers and student groups: political studies, human origins, conservation, heritage, climate and Swahili culture.',
});

export default function Page() {
  return (
    <DivisionPage
      division="academic"
      heroTitle="Academic Expeditions"
      lede="Educational, research and field-based journeys for universities, colleges, researchers, visiting scholars and student groups."
      imageBrief="Field study group in an East African landscape (licensed, consented)"
      intro={[
        'East Africa is an exceptional classroom. It offers political history and regional integration, some of the most significant sites in the study of human origins, living conservation challenges and rich cultural heritage.',
        'Our Academic Expeditions are built around clear learning objectives, with substantive content and appropriate facilitation, together with the group logistics an institution needs.',
      ]}
      themesTitle="Learning themes"
      themes={[
        { title: 'East African Political Studies', text: 'Governance, regional integration and contemporary political themes.' },
        { title: 'Archaeology & Human Origins', text: 'Field learning connected to the landscapes of human origins, including Olduvai Gorge.' },
        { title: 'Wildlife Conservation Study', text: 'Conservation practice and the relationship between people and wildlife.' },
        { title: 'African History & Heritage', text: 'Heritage sites and histories explored responsibly and respectfully.' },
        { title: 'Climate & Sustainability Field School', text: 'Climate and sustainability themes studied in the field.' },
        { title: 'Swahili Language & Culture', text: 'An introduction to Swahili language and coastal culture.' },
      ]}
      blocks={[
        { title: 'Field-school format', items: ['Learning objectives agreed with your faculty', 'A balance of field activities, sessions and reflection', 'Group logistics, accommodation and transport coordination', 'Responsible, respectful visits to heritage and community sites'] },
        { title: 'What to tell us', items: ['Institution, course and academic level', 'Learning outcomes you want to achieve', 'Dates, group size and supervising staff', 'Budget parameters and any accessibility needs'] },
      ]}
      notice="Facilitators, credentials and any partner institutions are confirmed to you in writing for each programme. We do not imply accreditation or institutional partnership unless it is documented."
      formVariant="institutional"
      formTitle="Plan an academic programme"
    />
  );
}
