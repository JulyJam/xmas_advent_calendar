import { useState } from 'preact/hooks';
import type { Lang, T } from '../i18n';
import { DOOR_COUNT, isToday, isUnlocked } from '../lib/unlock';
import type { Progress } from '../lib/storage';
import type { ThemePack } from '../themes/types';

/** A fixed scattered order, like a paper advent calendar. */
export const DOOR_LAYOUT = [7, 19, 3, 24, 12, 15, 1, 22, 9, 17, 10, 25, 5, 20, 2, 21, 13, 8, 16, 6, 14, 4, 18, 11, 23];

interface Props {
  pack: ThemePack;
  progress: Progress;
  now: Date;
  previewAll: boolean;
  lang: Lang;
  t: T;
  onOpen: (door: number) => void;
}

export function Calendar({ pack, progress, now, previewAll, lang, t, onOpen }: Props) {
  const [opening, setOpening] = useState<number | null>(null);
  const reduceMotion = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  const open = (door: number) => {
    if (opening) return;
    if (reduceMotion || !isUnlocked(door, now, previewAll)) {
      onOpen(door);
      return;
    }
    setOpening(door);
    setTimeout(() => {
      setOpening(null);
      onOpen(door);
    }, 450);
  };

  return (
    <div class="calendar" aria-label={t('appTitle')}>
      {DOOR_LAYOUT.slice(0, DOOR_COUNT).map((door, i) => {
        const unlocked = isUnlocked(door, now, previewAll);
        const today = isToday(door, now);
        const result = progress[door];
        const scene = pack.scenes[door % pack.scenes.length];
        const col = i % 5;
        const row = Math.floor(i / 5);
        const classes = ['door', unlocked ? 'unlocked' : 'locked', today ? 'today' : '', result ? 'done' : '', opening === door ? 'opening' : '']
          .filter(Boolean)
          .join(' ');
        return (
          <button
            key={door}
            class={classes}
            onClick={() => open(door)}
            aria-label={`${t('door')} ${door}${today ? `, ${t('today')}` : ''}${result ? `, ${result.stars} ★` : ''}`}
          >
            <span
              class="door-scene"
              aria-hidden="true"
              style={{
                backgroundImage: `url(${scene.src})`,
                backgroundPosition: `${col * 25}% ${row * 25}%`,
              }}
            />
            <span class="door-panel" aria-hidden="true">
              <span class="door-number">{door}</span>
              {!unlocked && <span class="door-lock">❄</span>}
              {result && (
                <span class="door-stars">
                  {'★'.repeat(result.stars)}
                  <span class="dim">{'★'.repeat(3 - result.stars)}</span>
                </span>
              )}
              {today && !result && <span class="door-today">{t('today')}</span>}
            </span>
            <span class="sr-only">{scene.label[lang]}</span>
          </button>
        );
      })}
    </div>
  );
}
