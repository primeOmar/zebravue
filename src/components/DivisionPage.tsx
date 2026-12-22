import JourneyCard, { toCardData } from './JourneyCard';
import PageHero from './PageHero';
import EnquiryForm from './EnquiryForm';
import { divisions, site, type Division } from '@/lib/site';
import { getJourneys, priceLabel } from '@/lib/content';

export type DivisionContent = {
  division: Division;
  heroTitle: string;
  lede: string;
  imageBrief: string;
  intro: string[];
  themesTitle: string;
  themes: { title: string; text: string }[];
  blocks: { title: string; items: string[] }[];
  notice: string;
  formVariant: 'institutional' | 'bespoke';
  formTitle: string;
};

export default function DivisionPage(p: DivisionContent) {
  const d = divisions[p.division];
  const related = getJourneys().filter((j) => j.division === p.division);
  return (
    <>
      <PageHero eyebrow={d.name} title={p.heroTitle} lede={p.lede} imageBrief={p.imageBrief} crumbs={[{ label: 'Experiences', href: '/experiences/' }, { label: d.name }]} />
      <section className="section">
        <div className="wrap split">
          <div><p className="eyebrow">Overview</p><h2>Who this is for</h2><p className="muted">{d.audience}</p></div>
          <div className="prose">{p.intro.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
      </section>
      <section className="section section--sand">
        <div className="wrap">
          <div className="section-head"><p className="eyebrow">Themes</p><h2>{p.themesTitle}</h2></div>
          <div className="grid grid--3 pillars">{p.themes.map((t) => <div key={t.title} className="pillar"><h3>{t.title}</h3><p className="muted">{t.text}</p></div>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid grid--2">
          {p.blocks.map((b) => <div key={b.title}><h3>{b.title}</h3><ul className="ticks">{b.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
        </div>
        <div className="wrap"><p className="notice"><strong>Please note:</strong> {p.notice}</p></div>
      </section>
      {related.length > 0 && (
        <section className="section section--sand">
          <div className="wrap">
            <div className="section-head"><p className="eyebrow">Sample programmes</p><h2>Programme concepts</h2><p className="lede">Concepts for discussion, not fixed departures. Every programme is designed with you.</p></div>
            <div className="grid grid--3">{related.map((j) => <JourneyCard key={j.slug} journey={toCardData(j, priceLabel(j))} />)}</div>
          </div>
        </section>
      )}
      <section className="section section--dark" id="enquire">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Enquire</p>
            <h2>{p.formTitle}</h2>
            <p className="lede">Tell us about your group, dates and objectives. We will reply with considered next steps, which may be a discovery call, a concept note or a proposal.</p>
          </div>
          <div className="form-panel"><EnquiryForm variant={p.formVariant} shortName={site.shortName} /></div>
        </div>
      </section>
    </>
  );
}
