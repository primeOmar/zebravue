'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import MediaFill from '@/components/media/MediaFill';
import type { Media } from '@/lib/media';
import { afterIntro } from '@/lib/intro';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type HeroSlide = { key: string; word: string; sub?: string; tab: string; kicker: string; text: string; href: string; cta: string; media: Media };

const DUR = 7; // seconds each slide holds before advancing
const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Full-screen hero carousel.
 * Transition: the next frame opens through horizontal blinds while it settles from a slow zoom;
 * the big word leaves upward and the next one rises letter by letter. A progress line under each tab
 * shows the time left. Autoplay pauses with the pause button, on keyboard focus, off-screen and in
 * background tabs. Swipe on touch, arrow keys when focused. Reduced motion: no autoplay, instant cuts.
 * No JS: the first slide shows as a normal hero.
 */
export default function HeroCarousel({ slides, title, label }: { slides: HeroSlide[]; title: string; label: string }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const api = useRef<{ go: (i: number) => void; step: (d: number) => void; hold: (p: boolean) => void } | null>(null);
  const n = slides.length;

  useGSAP((_, contextSafe) => {
    const el = root.current!;
    const slideEls = gsap.utils.toArray<HTMLElement>('.hc__slide', el);
    const bars = gsap.utils.toArray<HTMLElement>('.hc__bar', el);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const held = { user: false, focus: false, offscreen: false, hidden: document.hidden };
    let cur = 0;
    let busy = false;
    let timer: gsap.core.Tween | null = null;
    let drift: gsap.core.Tween | null = null;
    const letters = (s: HTMLElement) => s.querySelectorAll('.hc__l');
    const fades = (s: HTMLElement) => s.querySelectorAll('.hc__fade');

    gsap.set(slideEls, { autoAlpha: 0, zIndex: 0 });
    gsap.set(slideEls[0], { autoAlpha: 1, zIndex: 1 });

    const isHeld = () => held.user || held.focus || held.offscreen || held.hidden;
    const sync = () => { if (timer) { if (isHeld()) timer.pause(); else timer.resume(); } };

    const startDrift = contextSafe!((i: number) => {
      drift?.kill();
      drift = gsap.fromTo(slideEls[i].querySelector('.hc__media'), { scale: 1.16 }, { scale: 1, duration: DUR + 2.5, ease: 'power2.out' });
    });
    const textIn = contextSafe!((i: number, delay = 0) => {
      const s = slideEls[i];
      gsap.timeline({ delay })
        .fromTo(letters(s), { yPercent: 115 }, { yPercent: 0, duration: 1.25, ease: 'expo.out', stagger: 0.045 })
        .fromTo(fades(s), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out', stagger: 0.08 }, 0.35);
    });
    const textOut = contextSafe!((i: number) => {
      const s = slideEls[i];
      gsap.to(letters(s), { yPercent: -115, duration: 0.6, ease: 'power3.in', stagger: 0.02 });
      gsap.to(fades(s), { autoAlpha: 0, y: -12, duration: 0.4, ease: 'power2.in' });
    });

    const runTimer = contextSafe!(() => {
      timer?.kill();
      gsap.set(bars, { scaleX: 0 });
      if (reduce) return;
      timer = gsap.fromTo(bars[cur], { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: 'none', onComplete: () => go((cur + 1) % slideEls.length) });
      sync();
    });

    const go = contextSafe!((to: number) => {
      if (busy || to === cur) return;
      const from = cur;
      const a = slideEls[from], b = slideEls[to];
      cur = to;
      setActive(to);
      timer?.kill();
      gsap.set(bars, { scaleX: 0 });

      if (reduce) {
        gsap.set(a, { autoAlpha: 0, zIndex: 0 });
        gsap.set(b, { autoAlpha: 1, zIndex: 1 });
        return;
      }
      busy = true;
      textOut(from);
      gsap.set(letters(b), { yPercent: 115 });
      gsap.set(fades(b), { autoAlpha: 0 });
      gsap.set(b, { autoAlpha: 1, zIndex: 2, '--p': 0 });
      b.classList.add('is-entering');
      startDrift(to);
      gsap.to(b, {
        '--p': 1, duration: 1.3, ease: 'power3.inOut',
        onComplete: () => {
          b.classList.remove('is-entering');
          gsap.set(b, { zIndex: 1 });
          gsap.set(a, { autoAlpha: 0, zIndex: 0 });
          busy = false;
          runTimer();
        },
      });
      textIn(to, 0.6);
    });

    api.current = {
      go,
      step: (d: number) => go((cur + d + slideEls.length) % slideEls.length),
      hold: (p: boolean) => { held.user = p; sync(); },
    };

    // Opening: the first word rises once the logo intro has cleared, then the clock starts.
    let undo = () => {};
    if (!reduce) {
      gsap.set(letters(slideEls[0]), { yPercent: 115 });
      gsap.set(fades(slideEls[0]), { autoAlpha: 0 });
      undo = afterIntro(() => { textIn(0, 0.1); startDrift(0); runTimer(); });

      // Scroll away: the frame sinks slightly and the interface fades
      gsap.to('.hc__stage', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hc__ui', { autoAlpha: 0, y: 30, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: '40% top', scrub: true } });
    }
    ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (self) => { held.offscreen = !self.isActive; sync(); } });

    const onVis = () => { held.hidden = document.hidden; sync(); };
    const onFocus = () => {
      const a = document.activeElement;
      held.focus = !!a && el.contains(a) && a.matches(':focus-visible');
      sync();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); api.current?.step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); api.current?.step(-1); }
    };
    let x0: number | null = null;
    const onDown = (e: PointerEvent) => { if (e.pointerType !== 'mouse') x0 = e.clientX; };
    const onUp = (e: PointerEvent) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) api.current?.step(dx < 0 ? 1 : -1);
    };
    document.addEventListener('visibilitychange', onVis);
    el.addEventListener('focusin', onFocus);
    const onOut = () => setTimeout(onFocus);
    el.addEventListener('focusout', onOut);
    el.addEventListener('keydown', onKey);
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointerup', onUp);
    return () => {
      undo();
      document.removeEventListener('visibilitychange', onVis);
      el.removeEventListener('focusin', onFocus);
      el.removeEventListener('focusout', onOut);
      el.removeEventListener('keydown', onKey);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointerup', onUp);
      api.current = null;
    };
  }, { scope: root });

  const togglePause = () => { const p = !paused; setPaused(p); api.current?.hold(p); };

  return (
    <section ref={root} className="hc" aria-roledescription="carousel" aria-label={label}>
      <h1 className="sr-only">{title}</h1>
      <div className="hc__stage">
        {slides.map((s, i) => (
          <div
            key={s.key} className="hc__slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${s.tab}`}
            aria-hidden={i !== active} inert={i !== active}
          >
            <div className="hc__media"><MediaFill media={s.media} eager={i === 0} /></div>
            <div className="hc__veil" />
            <div className="wrap hc__copy">
              <p className="hc__kicker hc__fade"><span>{pad(i + 1)}</span>{s.kicker}</p>
              <p className="hc__word">
                <span aria-hidden="true">{s.word.split('').map((l, k) => <span key={k} className="hc__l">{l}</span>)}</span>
                <span className="sr-only">{s.word}</span>
              </p>
              {s.sub && <p className="hc__sub hc__fade">{s.sub}</p>}
              <p className="hc__text hc__fade">{s.text}</p>
              <Link className="hc__cta hc__fade" href={s.href}>{s.cta}<span aria-hidden="true" className="hc__arrow" /></Link>
            </div>
          </div>
        ))}
      </div>

      <div className="hc__ui">
        <div className="wrap hc__ui-inner">
          <ol className="hc__tabs">
            {slides.map((s, i) => (
              <li key={s.key}>
                <button type="button" className={`hc__tab${i === active ? ' is-active' : ''}`} aria-current={i === active ? 'true' : undefined} onClick={() => api.current?.go(i)}>
                  <span className="hc__n">{pad(i + 1)}</span>
                  <span className="hc__t">{s.tab}</span>
                  <span className="hc__track" aria-hidden="true"><span className="hc__bar" /></span>
                </button>
              </li>
            ))}
          </ol>
          <div className="hc__ctrl">
            <span className="hc__count" aria-hidden="true"><b>{pad(active + 1)}</b> / {pad(n)}</span>
            <button type="button" className="hc__btn" aria-label="Previous slide" onClick={() => api.current?.step(-1)}><span className="hc__chev hc__chev--l" /></button>
            <button type="button" className="hc__btn" aria-label="Next slide" onClick={() => api.current?.step(1)}><span className="hc__chev" /></button>
            <button type="button" className="hc__btn" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} aria-pressed={paused} onClick={togglePause}>
              <span className={paused ? 'hc__play' : 'hc__pause'} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
