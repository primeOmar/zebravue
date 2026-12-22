'use client';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Fades/slides its direct children in as they enter the viewport. */
export default function Reveal({ children, className = '', as: Tag = 'div' }: { children: React.ReactNode; className?: string; as?: 'div' | 'section' }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(root.current!.children, {
        autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: 'top 82%' },
      });
    });
    return () => mm.revert();
  }, { scope: root });
  return <Tag ref={root as React.RefObject<HTMLDivElement>} className={className}>{children}</Tag>;
}
