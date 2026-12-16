import type { ComponentType } from 'preact';
import type { Lang, StringKey, T, Version } from '../i18n';
import type { ThemePack } from '../themes/types';

export interface GameProps {
  pack: ThemePack;
  /** Seed for this door; it changes only when the theme changes. */
  seed: number;
  lang: Lang;
  version: Version;
  /** 1 for the first appearance of a game in December, 2 for its harder return. */
  level: 1 | 2;
  t: T;
  /** Called once with 1 to 3 stars when the game is won. */
  onFinish: (stars: number) => void;
}

export interface GameDefinition {
  id: string;
  title: StringKey;
  help: StringKey;
  component: ComponentType<GameProps>;
}
