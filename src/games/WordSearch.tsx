import { useEffect, useMemo, useState } from 'preact/hooks';
import { createRng, pick } from '../lib/rng';
import { gridLetters } from '../lib/text';
import type { GameDefinition, GameProps } from './types';
import { buildPuzzle, lineCells, matchSelection } from './wordsearch-logic';

type Cell = [number, number];

export function wordSearchSetup(version: GameProps['version'], level: 1 | 2) {
  if (version === 'kids') return level === 1 ? { size: 7, count: 5, diagonals: false } : { size: 8, count: 6, diagonals: false };
  return level === 1 ? { size: 9, count: 6, diagonals: false } : { size: 11, count: 9, diagonals: true };
}

function WordSearch({ pack, seed, version, level, lang, t, onFinish }: GameProps) {
  const setup = wordSearchSetup(version, level);
  const { puzzle, display } = useMemo(() => {
    const rng = createRng(seed);
    const entries = pick(rng, pack.words[lang][version], setup.count + 2).filter(
      (e) => gridLetters(e.word).length <= setup.size,
    );
    const words = entries.slice(0, setup.count);
    const puzzle = buildPuzzle(rng, words.map((e) => gridLetters(e.word)), setup.size, setup.diagonals);
    const placed = new Set(puzzle.placements.map((p) => p.word));
    const display = words.filter((e) => placed.has(gridLetters(e.word)));
    return { puzzle, display };
  }, [pack, seed, lang, version, level]);

  const [found, setFound] = useState<Set<string>>(new Set());
  const [foundCells, setFoundCells] = useState<Set<string>>(new Set());
  const [start, setStart] = useState<Cell | null>(null);
  const [hover, setHover] = useState<Cell | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    setFound(new Set());
    setFoundCells(new Set());
    setStart(null);
  }, [puzzle]);

  useEffect(() => {
    if (display.length > 0 && found.size === display.length) {
      const timer = setTimeout(() => onFinish(3), 600);
      return () => clearTimeout(timer);
    }
  }, [found, display]);

  const preview = start && hover ? lineCells(start[0], start[1], hover[0], hover[1]) : start ? [start] : null;
  const previewKeys = new Set((preview ?? []).map(([r, c]) => `${r},${c}`));

  const tryLine = (a: Cell, b: Cell) => {
    const cells = lineCells(a[0], a[1], b[0], b[1]);
    if (!cells) return;
    const hit = matchSelection(puzzle, cells, found);
    if (hit) {
      setFound((f) => new Set(f).add(hit.word));
      setFoundCells((s) => {
        const next = new Set(s);
        cells.forEach(([r, c]) => next.add(`${r},${c}`));
        return next;
      });
    }
  };

  const cellAt = (x: number, y: number): Cell | null => {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    const r = el?.dataset.row;
    const c = el?.dataset.col;
    return r !== undefined && c !== undefined ? [Number(r), Number(c)] : null;
  };

  const onDown = (cell: Cell, e: PointerEvent) => {
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    if (start && (start[0] !== cell[0] || start[1] !== cell[1])) {
      tryLine(start, cell);
      setStart(null);
      setHover(null);
      return;
    }
    setStart(cell);
    setHover(cell);
    setDragging(true);
  };

  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    const cell = cellAt(e.clientX, e.clientY);
    if (cell) setHover(cell);
  };

  const onUp = (e: PointerEvent) => {
    if (!dragging) return;
    setDragging(false);
    const cell = cellAt(e.clientX, e.clientY);
    if (start && cell && (cell[0] !== start[0] || cell[1] !== start[1])) {
      tryLine(start, cell);
      setStart(null);
      setHover(null);
    }
  };

  return (
    <div class="wordsearch">
      {setup.diagonals && <p class="game-note">{t('wordSearchHelpDiag')}</p>}
      <div
        class="ws-grid"
        style={{ gridTemplateColumns: `repeat(${puzzle.size}, 1fr)` }}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={() => setDragging(false)}
      >
        {puzzle.grid.map((row, r) =>
          row.map((letter, c) => {
            const key = `${r},${c}`;
            return (
              <button
                key={key}
                class={`ws-cell ${foundCells.has(key) ? 'found' : ''} ${previewKeys.has(key) ? 'selecting' : ''}`}
                data-row={r}
                data-col={c}
                onPointerDown={(e) => onDown([r, c], e as unknown as PointerEvent)}
                aria-label={letter}
              >
                {letter}
              </button>
            );
          }),
        )}
      </div>
      <p class="game-status">
        {t('found')}: {found.size} / {display.length}
      </p>
      <ul class="ws-words">
        {display.map((e) => (
          <li key={e.word} class={found.has(gridLetters(e.word)) ? 'done' : ''}>
            {e.word}
          </li>
        ))}
      </ul>
    </div>
  );
}

export const wordSearchGame: GameDefinition = {
  id: 'word-search',
  title: 'wordSearchTitle',
  help: 'wordSearchHelp',
  component: WordSearch,
};
