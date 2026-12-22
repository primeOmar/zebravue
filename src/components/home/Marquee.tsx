'use client';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * A slow, endless band of engraved display capitals. Scrolling pushes it faster (and in the
 * scroll direction), then it eases back to its idle drift. Decorative — the words are the tagline.
 */
export default function Marquee({ words, label }: { words: string[]; label: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const track = root.current!.querySelector<HTMLElement>('.mq__track')!;
      let x = 0, dir = -1, boost = 0;
      const idle = 0.035; // % of track width per frame
      const tick = (_t: number, dt: number) => {
        const f = dt / 16.67;
        x += (idle + boost) * dir * f;
        boost *= Math.pow(0.92, f);
        if (x <= -50) x += 50;
        if (x > 0) x -= 50;
        gsap.set(track, { xPercent: x });
      };
      gsap.ticker.add(tick);
      const st = ScrollTrigger.create({
        trigger: root.current, start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity();
          dir = v < 0 ? 1 : -1;
          boost = Math.min(Math.abs(v) / 4000, 0.6);
        },
      });
      return () => { gsap.ticker.remove(tick); st.kill(); };
    });
    return () => mm.revert();
  }, { scope: root });

  const run = (
    <span className="mq__run">
      {words.map((w) => <span key={w} className="mq__item">{w}<span className="mq__star" aria-hidden="true">✦</span></span>)}
    </span>
  );
  return (
    <div ref={root} className="mq" role="img" aria-label={label}>
      <div className="mq__track" aria-hidden="true">{run}{run}{run}{run}</div>
    </div>
  );
}
