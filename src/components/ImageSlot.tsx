import { STAGING } from '@/lib/site';

/**
 * Image slot. Pass `src` once a licensed/owned image is supplied (record it in
 * ASSET_REGISTER.md). Until then a tonal panel is shown; the shot-list label is
 * visible on staging only.
 */
export default function ImageSlot({ src, alt = '', brief, light = false, eager = false }: {
  src?: string; alt?: string; brief: string; light?: boolean; eager?: boolean;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element -- swap for next/image once final assets/hosting are set
    return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
  }
  return (
    <div className={`imgslot ${light ? 'tonal-light imgslot--light' : 'tonal'}`} role="presentation">
      {STAGING && <span className="imgslot__label">Image needed: {brief}</span>}
    </div>
  );
}
