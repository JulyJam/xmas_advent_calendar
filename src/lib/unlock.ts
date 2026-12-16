/** Door N opens at local midnight on December N of the calendar year. */

export const CALENDAR_YEAR = 2026;
export const DOOR_COUNT = 25;

export function unlockDate(door: number, year = CALENDAR_YEAR): Date {
  return new Date(year, 11, door, 0, 0, 0, 0);
}

export function isUnlocked(door: number, now: Date, previewAll = false): boolean {
  return previewAll || now.getTime() >= unlockDate(door).getTime();
}

export function isToday(door: number, now: Date): boolean {
  return now.getFullYear() === CALENDAR_YEAR && now.getMonth() === 11 && now.getDate() === door;
}

/** Whole days until the door opens (0 when already open). */
export function daysUntil(door: number, now: Date): number {
  const ms = unlockDate(door).getTime() - now.getTime();
  return ms <= 0 ? 0 : Math.ceil(ms / 86_400_000);
}

export function previewFromUrl(search: string): boolean {
  return new URLSearchParams(search).get('preview') === 'all';
}
