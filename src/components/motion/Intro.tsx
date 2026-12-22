'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Logo from '@/components/Logo';

/**
 * Opening moment, once per browser session: the logo resolves out of black, a gold sheen
 * passes across it, then the curtain parts onto the page. ~2.5s from navigation; click/key skips.
 * Shown only when the <head> script set `html.intro-active` (JS on, motion allowed, first visit
 * this session). A CSS failsafe removes it after 6s if anything goes wrong.
 */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || !html.classList.contains('intro-active')) return;

    html.style.overflow = 'hidden';
    const finish = () => {
      html.style.overflow = '';
      try { sessionStorage.setItem('zv-intro', '1'); } catch {}
      html.classList.remove('intro-active');
      window.dispatchEvent(new Event('zv:intro-done'));
    };
    // The logo's entrance and sheen are CSS animations that start at first paint (no wait for JS);
    // this timeline only parts the curtain, once the logo has had its moment (~1.8s after navigation).
    const hold = Math.max(0.1, 1.8 - performance.now() / 1000);
    const tl = gsap.timeline({ onComplete: finish, delay: hold });
    tl.to('.intro__brand', { autoAlpha: 0, y: -24, duration: 0.45, ease: 'power2.in' })
      .to('.intro__panel--top', { yPercent: -100, duration: 0.85, ease: 'expo.inOut' }, 0.25)
      .to('.intro__panel--bottom', { yPercent: 100, duration: 0.85, ease: 'expo.inOut' }, 0.25);

    const skip = () => tl.progress(1);
    el.addEventListener('click', skip);
    window.addEventListener('keydown', skip, { once: true });
    return () => { el.removeEventListener('click', skip); window.removeEventListener('keydown', skip); if (tl.progress() < 1) tl.progress(1); tl.kill(); html.style.overflow = ''; };
  }, []);

  return (
    <div ref={root} className="intro" aria-hidden="true">
      <div className="intro__panel intro__panel--top" />
      <div className="intro__panel intro__panel--bottom" />
      <div className="intro__brand">
        <div className="intro__logo">
          <Logo variant="intro" />
          <span className="intro__sheen" />
        </div>
        <span className="intro__rule" />
      </div>
    </div>
  );
}
