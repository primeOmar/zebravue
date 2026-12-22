/** Runs `cb` once the logo intro has finished (or immediately if it is not playing). */
export function afterIntro(cb: () => void): () => void {
  if (typeof document === 'undefined') return () => {};
  if (!document.documentElement.classList.contains('intro-active')) { cb(); return () => {}; }
  const on = () => cb();
  window.addEventListener('zv:intro-done', on, { once: true });
  return () => window.removeEventListener('zv:intro-done', on);
}
