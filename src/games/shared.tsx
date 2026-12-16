import type { Picture } from '../themes/types';
import type { Lang } from '../i18n';

export function PictureTile({ picture, lang, class: className }: { picture: Picture; lang: Lang; class?: string }) {
  return (
    <div
      class={`picture ${className ?? ''}`}
      role="img"
      aria-label={picture.label[lang]}
      style={{
        backgroundImage: `url(${picture.src})`,
        backgroundSize: picture.size ?? 'cover',
        backgroundPosition: picture.position ?? 'center',
      }}
    />
  );
}

export function StarRow({ count, total = 3 }: { count: number; total?: number }) {
  return (
    <span class="star-row" aria-label={`${count} / ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} class={i < count ? 'star on' : 'star'} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}
