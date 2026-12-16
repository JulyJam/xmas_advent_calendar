import type { Localized } from '../i18n';
import type { Picture } from './types';

/** Four zoomed corners of each scene, used as card faces until painted cut-outs arrive. */
export function quadrantCrops(scenes: Array<{ src: string; label: Localized }>): Picture[] {
  const corners = ['0% 0%', '100% 0%', '0% 100%', '100% 100%'];
  return scenes.flatMap((scene) =>
    corners.map((position) => ({ src: scene.src, size: '200%', position, label: scene.label })),
  );
}
