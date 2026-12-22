'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Destination panel: a giant name drifts across the frame as you scroll past the image. */
export default function DestinationBand({ name, href, summary, places, children, flip = false }: {
  name: string; href: string; summary: string; places: string[]; children: React.ReactNode; flip?: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.db__name', { xPercent: flip ? -12 : 12 }, {
        xPercent: flip ? 6 : -6, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.fromTo('.db__media', { scale: 1.12 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <article ref={root} className={`db${flip ? ' db--flip' : ''}`}>
      <p className="db__name" aria-hidden="true">{name}</p>
      <div className="wrap db__grid">
        <div className="db__frame"><div className="db__media">{children}</div></div>
        <div className="db__copy">
          <h3>{name}</h3>
          <p className="muted">{summary}</p>
          <p className="db__places">{places.join(' · ')}</p>
          <Link className="link-arrow" href={href}>Explore {name}</Link>
        </div>
      </div>
    </article>
  );
}
