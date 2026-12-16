import type { Lang, Version } from '../i18n';

const PREFIX = 'advent2026';

export interface Settings {
  lang: Lang;
  version: Version;
  theme: string;
  /** Changes only when the theme changes, so games keep their details until then. */
  seed: number;
  sound: boolean;
}

export interface DoorResult {
  stars: number;
  completedAt: string;
}

export type Progress = Record<number, DoorResult>;

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(`${PREFIX}:${key}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(`${PREFIX}:${key}`, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the calendar still works for this visit */
  }
}

export function loadSettings(): Settings | null {
  return read<Settings>('settings');
}

export function saveSettings(settings: Settings): void {
  write('settings', settings);
}

/** Progress is kept per version, so a kid and an adult on one device don't share stars. */
export function loadProgress(version: Version): Progress {
  return read<Progress>(`progress:${version}`) ?? {};
}

export function saveProgress(version: Version, progress: Progress): void {
  write(`progress:${version}`, progress);
}

/** Keeps the best star count when a door is replayed. */
export function recordResult(progress: Progress, door: number, stars: number, now = new Date()): Progress {
  const previous = progress[door];
  if (previous && previous.stars >= stars) return progress;
  return { ...progress, [door]: { stars, completedAt: now.toISOString() } };
}
