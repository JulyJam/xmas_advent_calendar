import { cozyCats } from './cozy-cats';
import { forestFriends, gingerbreadBakery, santasWorkshop } from './placeholders';
import type { ThemePack } from './types';

export const THEMES: ThemePack[] = [cozyCats, gingerbreadBakery, forestFriends, santasWorkshop];

export function themeById(id: string): ThemePack {
  return THEMES.find((t) => t.id === id && t.ready) ?? cozyCats;
}
