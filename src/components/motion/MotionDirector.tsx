'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { afterIntro } from '@/lib/intro';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Site-wide entrance choreography, applied on every route so all pages share one motion language:
 *  - section headings rise line by line from behind a mask
 *  - eyebrow rules draw in, ledes fade up
 *  - framed images open with a vertical wipe
 *  - [data-curve] sections rise with an arched top edge that flattens on scroll
 * Elements opt out with [data-no-anim]. Nothing is hidden unless this runs (no-JS / reduced motion = static page).
 */
const HEADINGS = 'main h2:not(.sr-only), .page-hero h1, .hero h1';
const SKIP = '.hc, .ch__stage, .jg__track, [data-no-anim], .site-footer';

export default function MotionDirector() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ctx: gsap.Context | undefined;
    const splits: SplitText[] = [];
    let cancelled = false;

    const run = async () => {
      await document.fonts.ready;
      if (cancelled) return;
      ctx = gsap.context(() => {
        const free = (el: Element) => !el.closest(SKIP);

        gsap.utils.toArray<HTMLElement>(HEADINGS).filter(free).forEach((h) => {
          const split = SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
          splits.push(split);
          gsap.from(split.lines, {
            yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09,
            scrollTrigger: { trigger: h, start: 'top 88%', once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>('main .eyebrow').filter(free).forEach((e) => {
          e.dataset.anim = '';
          ScrollTrigger.create({ trigger: e, start: 'top 90%', once: true, onEnter: () => e.classList.add('is-in') });
        });

        gsap.utils.toArray<HTMLElement>('main .section-head .lede, main .page-hero .lede').filter(free).forEach((p) => {
          gsap.from(p, { autoAlpha: 0, y: 24, duration: 1, ease: 'power3.out', delay: 0.15, scrollTrigger: { trigger: p, start: 'top 90%', once: true } });
        });

        gsap.utils.toArray<HTMLElement>('main .db__frame, main [data-reveal-img]').filter(free).forEach((f) => {
          gsap.fromTo(f, { clipPath: 'inset(18% 8% 18% 8%)' }, {
            clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
            scrollTrigger: { trigger: f, start: 'top 95%', end: 'top 35%', scrub: 0.6 },
          });
        });

        // Curved edges: a light section arches up over the photograph before it as it rises
        gsap.utils.toArray<HTMLElement>("main [data-curve]").forEach((sec) => {
          // Flat at rest, arches as it starts to rise, flat again once it has arrived (never covers a resting hero)
          gsap.timeline({ scrollTrigger: { trigger: sec, start: "top bottom", end: "top 20%", scrub: 0.4 } })
            .fromTo(sec, { "--curve": 0 }, { "--curve": 1, ease: "power1.out", duration: 0.35 })
            .to(sec, { "--curve": 0, ease: "power1.inOut", duration: 0.65 });
        });
      });
      ScrollTrigger.refresh();
    };

    // Wait for the route's own client components to mount, and for the intro to clear.
    let undo = () => {};
    const t = window.setTimeout(() => { undo = afterIntro(run); }, 60);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      undo();
      ctx?.revert();
      splits.forEach((s) => s.revert());
    };
  }, [path]);

  return null;
}
