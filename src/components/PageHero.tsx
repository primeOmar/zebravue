import Link from 'next/link';
import ImageSlot from './ImageSlot';

type Crumb = { label: string; href?: string };

export default function PageHero({ eyebrow, title, lede, crumbs = [], image, imageAlt, imageBrief = 'Editorial East African landscape', children }: {
  eyebrow?: string; title: string; lede?: string; crumbs?: Crumb[]; image?: string; imageAlt?: string; imageBrief?: string; children?: React.ReactNode;
}) {
  return (
    <section className="hero hero--page">
      <div className="hero__media"><ImageSlot src={image} alt={imageAlt} brief={imageBrief} eager /></div>
      <div className="wrap hero__inner">
        {crumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              {crumbs.map((c, i) => (
                <li key={c.label}>{c.href && i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
