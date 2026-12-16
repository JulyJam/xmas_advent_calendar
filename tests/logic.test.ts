import { describe, expect, it } from 'vitest';
import { createRng, mixSeed, shuffle } from '../src/lib/rng';
import { gridLetters } from '../src/lib/text';
import { daysUntil, isToday, isUnlocked } from '../src/lib/unlock';
import { recordResult } from '../src/lib/storage';
import { buildPuzzle, lineCells, matchSelection } from '../src/games/wordsearch-logic';
import { memoryStars } from '../src/games/Memory';
import { quizStars } from '../src/games/Quiz';
import { scramble } from '../src/games/Unscramble';

describe('seeded randomness', () => {
  it('repeats for the same seed and differs for another', () => {
    const a = shuffle(createRng(42), [1, 2, 3, 4, 5, 6, 7, 8]);
    const b = shuffle(createRng(42), [1, 2, 3, 4, 5, 6, 7, 8]);
    const c = shuffle(createRng(43), [1, 2, 3, 4, 5, 6, 7, 8]);
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
  });
  it('mixes seeds per door', () => {
    expect(mixSeed(1, 3, 'en')).not.toBe(mixSeed(1, 4, 'en'));
  });
});

describe('daily unlock', () => {
  it('opens door N at local midnight on December N, 2026', () => {
    expect(isUnlocked(16, new Date(2026, 11, 15, 23, 59))).toBe(false);
    expect(isUnlocked(16, new Date(2026, 11, 16, 0, 0))).toBe(true);
    expect(isUnlocked(25, new Date(2026, 11, 16))).toBe(false);
    expect(isUnlocked(1, new Date(2027, 0, 3))).toBe(true);
  });
  it('preview opens everything', () => {
    expect(isUnlocked(25, new Date(2026, 10, 1), true)).toBe(true);
  });
  it('knows today and days left', () => {
    expect(isToday(16, new Date(2026, 11, 16, 13))).toBe(true);
    expect(daysUntil(17, new Date(2026, 11, 16, 13))).toBe(1);
    expect(daysUntil(25, new Date(2026, 11, 16, 0))).toBe(9);
  });
});

describe('progress', () => {
  it('keeps the best result', () => {
    let p = recordResult({}, 3, 2);
    p = recordResult(p, 3, 1);
    expect(p[3].stars).toBe(2);
    p = recordResult(p, 3, 3);
    expect(p[3].stars).toBe(3);
  });
});

describe('word helpers', () => {
  it('strips accents for grids', () => {
    expect(gridLetters('Laço')).toBe('LACO');
    expect(gridLetters('xícara')).toBe('XICARA');
    expect(gridLetters('CHÁ')).toBe('CHA');
  });
  it('scrambles into a different order', () => {
    const rng = createRng(1);
    for (const w of ['CAT', 'YARN', 'KITTEN']) {
      const s = scramble(w, rng);
      expect(s.join('')).not.toBe(w);
      expect([...s].sort().join('')).toBe([...w].sort().join(''));
    }
  });
});

describe('word search', () => {
  it('places words that can be found both ways', () => {
    const words = ['WHISKERS', 'KITTEN', 'CANDLE', 'WREATH', 'TEACUP', 'MITTENS'];
    for (let seed = 0; seed < 50; seed++) {
      const puzzle = buildPuzzle(createRng(seed), words, 11, true);
      expect(puzzle.placements.length).toBeGreaterThanOrEqual(5);
      for (const p of puzzle.placements) {
        const end: [number, number] = [p.row + p.dr * (p.word.length - 1), p.col + p.dc * (p.word.length - 1)];
        const cells = lineCells(p.row, p.col, end[0], end[1])!;
        expect(cells.map(([r, c]) => puzzle.grid[r][c]).join('')).toBe(p.word);
        expect(matchSelection(puzzle, cells, new Set())?.word).toBe(p.word);
        expect(matchSelection(puzzle, [...cells].reverse(), new Set())?.word).toBe(p.word);
      }
    }
  });
  it('rejects lines that are not straight', () => {
    expect(lineCells(0, 0, 1, 2)).toBeNull();
  });
});

describe('stars', () => {
  it('scores memory and quiz', () => {
    expect(memoryStars('kids', 8, 40)).toBe(3);
    expect(memoryStars('adults', 8, 12)).toBe(3);
    expect(memoryStars('adults', 8, 30)).toBe(1);
    expect(quizStars(5, 5)).toBe(3);
    expect(quizStars(3, 5)).toBe(2);
    expect(quizStars(1, 5)).toBe(1);
  });
});
