'use client';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type Segment = { text: string; accent?: boolean };

/** Large editorial statement; words brighten one by one as the reader scrolls. */
export default function Statement({ eyebrow, segments, children }: { eyebrow: string; segments: Segment[]; children?: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.st__w', { opacity: 0.14 }, {
        opacity: 1, ease: 'none', stagger: 0.08,
        scrollTrigger: { trigger: '.st__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="st section" data-curve>
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <p className="st__text">
          {segments.flatMap((s, i) => [
            ...(i > 0 ? [' '] : []),
            ...s.text.split(/(\s+)/).map((w, j) =>
              /^\s+$/.test(w) ? w : <span key={`${i}-${j}`} className={`st__w${s.accent ? ' st__w--accent' : ''}`}>{w}</span>,
            ),
          ])}
        </p>
        {children}
      </div>
    </section>
  );
}
