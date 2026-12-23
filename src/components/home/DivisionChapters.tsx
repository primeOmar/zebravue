'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import MediaFill from '@/components/media/MediaFill';
import ImageSlot from '@/components/ImageSlot';
import type { Media } from '@/lib/media';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type Chapter = {
  key: string;
  name: string;
  href: string;
  summary: string;
  specs: [string, string][];
  media?: Media;
  brief: string;
};

/**
 * The four divisions as pinned, full-bleed chapters (scroll advances the chapter).
 * Base markup is a plain stack of sections (no JS / reduced motion); JS adds `is-pinned`
 * and layers them, crossfading media and copy as the reader scrolls.
 */
export default function DivisionChapters({ chapters }: { chapters: Chapter[] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const n = chapters.length;

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const el = root.current!;
      el.classList.add('is-pinned');
      const media = gsap.utils.toArray<HTMLElement>('.ch__media', el);
      const copy = gsap.utils.toArray<HTMLElement>('.ch__copy', el);
      gsap.set(copy.slice(1), { autoAlpha: 0 });
      gsap.set(media.slice(1), { clipPath: 'ellipse(150% 0% at 50% 100%)' });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el, start: 'top top', end: `+=${(n - 1) * 110}%`, pin: '.ch__stage', scrub: 0.5,
          snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.6 }, ease: 'power1.inOut', delay: 0.1 },
          onUpdate: (self) => setActive(Math.round(self.progress * (n - 1))),
        },
      });
      tl.to('.ch__progress-fill', { scaleY: 1, duration: n - 1 }, 0);
      for (let i = 1; i < n; i++) {
        const at = i - 0.6;
        // Next photograph sweeps up over the last on a curved edge (a clean cut, never a muddy double exposure)
        tl.to(copy[i - 1], { autoAlpha: 0, y: -30, duration: 0.25 }, at)
          .to(media[i - 1], { yPercent: -12, duration: 0.6, ease: 'power1.in' }, at)
          .to(media[i], { clipPath: 'ellipse(150% 160% at 50% 100%)', duration: 0.6, ease: 'power2.inOut' }, at)
          .fromTo(media[i].querySelector('.media-fill, .imgslot'), { scale: 1.25 }, { scale: 1, duration: 0.6, ease: 'power2.out' }, at)
          .fromTo(copy[i], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3 }, at + 0.3);
      }
      return () => el.classList.remove('is-pinned');
    });
    return () => mm.revert();
  }, { scope: root });

  const pad = (i: number) => String(i + 1).padStart(2, '0');

  return (
    <section ref={root} className="ch" aria-labelledby="ch-title">
      <h2 id="ch-title" className="sr-only">Our four signature divisions</h2>
      <div className="ch__stage">
        {chapters.map((c, i) => (
          <article key={c.key} className="ch__item" aria-labelledby={`ch-${c.key}`}>
            <div className="ch__media">
              {c.media ? <MediaFill media={c.media} /> : <ImageSlot brief={c.brief} />}
              <div className="ch__shade" />
            </div>
            <div className="wrap ch__copy">
              <p className="ch__index"><span>{pad(i)}</span> / {pad(n - 1)}</p>
              <p className="eyebrow">Signature division</p>
              <h3 id={`ch-${c.key}`}>{c.name}</h3>
              <p className="ch__summary">{c.summary}</p>
              <dl className="ch__specs">
                {c.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <Link className="btn btn--ghost" href={c.href}>Discover {c.name}</Link>
            </div>
          </article>
        ))}

        <nav className="ch__rail" aria-label="Divisions">
          <div className="ch__progress"><span className="ch__progress-fill" /></div>
          <ol>
            {chapters.map((c, i) => (
              <li key={c.key} className={i === active ? 'is-active' : undefined}>
                <Link href={c.href}><span>{pad(i)}</span> {c.name}</Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
