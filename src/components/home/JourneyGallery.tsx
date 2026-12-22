'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import MediaFill from '@/components/media/MediaFill';
import ImageSlot from '@/components/ImageSlot';
import { divisions } from '@/lib/site';
import { media, journeyCovers } from '@/lib/media';
import type { JourneyCardData } from '@/components/JourneyCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Sample journeys as a gallery of tall photographic cards.
 * Desktop + motion: the section pins and vertical scroll drives the row sideways.
 * Otherwise: a native, swipeable scroll-snap row.
 */
export default function JourneyGallery({ journeys, intro, outro }: { journeys: JourneyCardData[]; intro: React.ReactNode; outro: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const el = root.current!;
      const track = el.querySelector<HTMLElement>('.jg__track')!;
      el.classList.add('is-pinned');
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      // Each card's photo drifts slightly against the motion of the row (depth).
      gsap.utils.toArray<HTMLElement>('.jg__img', el).forEach((img) => {
        gsap.fromTo(img, { xPercent: -8 }, {
          xPercent: 8, ease: 'none',
          scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        });
      });
      return () => el.classList.remove('is-pinned');
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="jg" aria-labelledby="journeys-h">
      <div className="jg__track">
        <div className="jg__intro">{intro}</div>
        {journeys.map((j, i) => {
          const cover = journeyCovers[j.slug];
          return (
            <article key={j.slug} className="jg__card">
              <div className="jg__media">
                <div className="jg__img">
                  {cover ? <MediaFill media={media[cover]} tall sizes="(min-width: 1024px) 30vw, 80vw" /> : <ImageSlot brief={j.destinations.slice(0, 2).join(' / ')} />}
                </div>
              </div>
              <div className="jg__body">
                <p className="jg__n">{String(i + 1).padStart(2, '0')}</p>
                <p className="jg__div">{divisions[j.division].name}</p>
                <h3><Link href={`/journeys/${j.slug}/`}>{j.title}</Link></h3>
                <p className="jg__meta">{j.durationLabel} · {j.destinations.slice(0, 3).join(' · ')}</p>
                <p className="jg__price">{j.priceLabel ?? 'Bespoke — price on enquiry'}</p>
              </div>
            </article>
          );
        })}
        <div className="jg__outro">{outro}</div>
      </div>
    </section>
  );
}
