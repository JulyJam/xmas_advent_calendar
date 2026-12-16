import type { Lang, Localized, Version } from '../i18n';

export interface WordEntry {
  /** The word as written, accents included. Grids use it without accents. */
  word: string;
  clue: string;
}

export interface QuizQuestion {
  q: string;
  /** The first option is the right answer; games shuffle the options. */
  options: string[];
}

/** A picture the games can show: a painted scene, or a crop of one. */
export interface Picture {
  src: string;
  /** Background zoom and position for a crop, as CSS values. Omit for the whole picture. */
  size?: string;
  position?: string;
  label: Localized;
}

export interface ThemePack {
  id: string;
  ready: boolean;
  name: Localized;
  tagline: Localized;
  /** Five colors from the style guide, darkest accents first. */
  palette: [string, string, string, string, string];
  cover: string;
  scenes: Picture[];
  /** Pictures for matching and spotting games. Painted cut-outs replace these crops later. */
  pieces: Picture[];
  words: Record<Lang, Record<Version, WordEntry[]>>;
  quiz: Record<Lang, Record<Version, QuizQuestion[]>>;
}
