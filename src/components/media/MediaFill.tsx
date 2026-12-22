import Image, { getImageProps } from 'next/image';
import Video from './Video';
import type { Media } from '@/lib/media';

/**
 * Fills its positioned parent with a clip or a photo.
 * Clips → <Video>. Photos → next/image (responsive AVIF/WebP), with an optional
 * 9:16 portrait crop served below 700px; `tall` swaps in the 4:5 gallery crop. Decorative by default; pass `describe` to expose alt text.
 */
export default function MediaFill({ media, eager = false, sizes = '100vw', describe = false, tall = false }: {
  media: Media; eager?: boolean; sizes?: string; describe?: boolean; tall?: boolean;
}) {
  if (media.video) return <Video media={media} eager={eager} />;
  if (tall && media.tall) media = { ...media, poster: media.tall, portrait: undefined, position: undefined };

  const alt = describe ? media.alt : '';
  const style = media.position ? { objectPosition: media.position } : undefined;

  if (media.portrait && media.width && media.height) {
    const common = { alt, sizes, quality: 85 };
    const { props: { srcSet: wide } } = getImageProps({ ...common, src: media.poster, width: media.width, height: media.height });
    const { props: { srcSet: narrow, ...img } } = getImageProps({
      ...common, src: media.portrait, width: 1440, height: 2560,
      ...(eager ? { fetchPriority: 'high' as const } : {}),
    });
    return (
      <picture>
        <source media="(min-width: 700px)" srcSet={wide} />
        <source media="(max-width: 699px)" srcSet={narrow} />
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img {...img} loading={eager ? 'eager' : 'lazy'} className="media-fill" style={style} aria-hidden={describe ? undefined : true} />
      </picture>
    );
  }

  return (
    <Image
      className="media-fill" src={media.poster} alt={alt} fill sizes={sizes} style={style} quality={85}
      aria-hidden={describe ? undefined : true}
      {...(eager ? { preload: true, fetchPriority: 'high' as const } : {})}
    />
  );
}
