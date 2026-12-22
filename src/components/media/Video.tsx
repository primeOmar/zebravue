'use client';
import { useEffect, useRef, useState } from 'react';
import type { Media } from '@/lib/media';

/**
 * Ambient background video: muted, looping, inline. Loads only when near the viewport,
 * pauses off-screen, and shows the still poster only for prefers-reduced-motion.
 * Decorative by default (aria-hidden) — the surrounding section carries the meaning.
 */
export default function Video({ media, eager = false, className = '' }: { media: Media; eager?: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | undefined>(eager ? media.video : undefined);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return; }
    const el = ref.current;
    if (!el || !media.video) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSrc(media.video);
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    }, { rootMargin: '50% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [media.video]);

  if (still || !media.video) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`media-fill ${className}`} src={media.poster} alt="" aria-hidden="true" loading={eager ? 'eager' : 'lazy'} />;
  }
  return (
    <video
      ref={ref}
      className={`media-fill ${className}`}
      src={src}
      poster={media.poster}
      style={media.position ? { objectPosition: media.position } : undefined}
      muted
      loop
      playsInline
      autoPlay={eager}
      preload={eager ? 'auto' : 'none'}
      aria-hidden="true"
    />
  );
}
