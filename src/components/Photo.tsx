import { photos, photoUrl, type PhotoKey } from '../content/images.ts';

const WIDTHS = [400, 640, 960, 1280, 1800, 2400];

type Props = { photo: PhotoKey; sizes: string; className?: string; priority?: boolean; decorative?: boolean };

/** Responsive photo in logo blue and white. The parent sets the box, so nothing shifts while it loads. */
export function Photo({ photo, sizes, className = '', priority = false, decorative = false }: Props) {
  return (
    <span className="photo absolute inset-0">
      <img
        src={photoUrl(photo, 960)}
        srcSet={WIDTHS.map((w) => `${photoUrl(photo, w)} ${w}w`).join(', ')}
        sizes={sizes}
        alt={decorative ? '' : photos[photo].alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={`absolute inset-0 size-full object-cover ${className}`}
      />
    </span>
  );
}
