import { type Rng, randomInt, shuffle } from '../lib/rng';

export interface Placement {
  word: string;
  row: number;
  col: number;
  dr: number;
  dc: number;
}

export interface Puzzle {
  size: number;
  grid: string[][];
  placements: Placement[];
}

const STRAIGHT: Array<[number, number]> = [
  [0, 1],
  [1, 0],
];
const ALL: Array<[number, number]> = [
  [0, 1],
  [1, 0],
  [1, 1],
  [-1, 1],
  [0, -1],
  [-1, 0],
  [-1, -1],
  [1, -1],
];

/** Places words (already in grid letters) and fills the rest with letters. Words that don't fit are skipped. */
export function buildPuzzle(rng: Rng, words: string[], size: number, diagonals: boolean): Puzzle {
  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
  const placements: Placement[] = [];
  const dirs = diagonals ? ALL : STRAIGHT;
  const longestFirst = [...words].sort((a, b) => b.length - a.length);

  for (const word of longestFirst) {
    if (word.length > size) continue;
    let placed = false;
    for (let attempt = 0; attempt < 300 && !placed; attempt++) {
      const [dr, dc] = dirs[Math.floor(rng() * dirs.length)];
      const row = randomInt(rng, 0, size - 1);
      const col = randomInt(rng, 0, size - 1);
      const endR = row + dr * (word.length - 1);
      const endC = col + dc * (word.length - 1);
      if (endR < 0 || endR >= size || endC < 0 || endC >= size) continue;
      let fits = true;
      for (let i = 0; i < word.length && fits; i++) {
        const cell = grid[row + dr * i][col + dc * i];
        if (cell && cell !== word[i]) fits = false;
      }
      if (!fits) continue;
      for (let i = 0; i < word.length; i++) grid[row + dr * i][col + dc * i] = word[i];
      placements.push({ word, row, col, dr, dc });
      placed = true;
    }
  }

  const filler = shuffle(rng, [...new Set(words.join('') + 'AEIOURSTLNMCDP')]).join('');
  for (const row of grid) {
    for (let c = 0; c < size; c++) if (!row[c]) row[c] = filler[Math.floor(rng() * filler.length)];
  }
  return { size, grid, placements };
}

/** The cells on a straight line between two cells, or null when they don't line up. */
export function lineCells(r1: number, c1: number, r2: number, c2: number): Array<[number, number]> | null {
  const dr = Math.sign(r2 - r1);
  const dc = Math.sign(c2 - c1);
  const len = Math.max(Math.abs(r2 - r1), Math.abs(c2 - c1));
  if (r1 !== r2 && c1 !== c2 && Math.abs(r2 - r1) !== Math.abs(c2 - c1)) return null;
  return Array.from({ length: len + 1 }, (_, i) => [r1 + dr * i, c1 + dc * i] as [number, number]);
}

/** The placement a selected line spells, read either way. */
export function matchSelection(puzzle: Puzzle, cells: Array<[number, number]>, found: Set<string>): Placement | null {
  for (const p of puzzle.placements) {
    if (found.has(p.word) || p.word.length !== cells.length) continue;
    const forward = cells.every(([r, c], i) => r === p.row + p.dr * i && c === p.col + p.dc * i);
    const last = cells.length - 1;
    const backward = cells.every(([r, c], i) => r === p.row + p.dr * (last - i) && c === p.col + p.dc * (last - i));
    if (forward || backward) return p;
  }
  return null;
}
