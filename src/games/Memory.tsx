import { useEffect, useMemo, useState } from 'preact/hooks';
import { createRng, pick, shuffle } from '../lib/rng';
import type { GameDefinition, GameProps } from './types';
import { PictureTile } from './shared';

interface Card {
  key: number;
  pair: number;
}

export function pairCount(version: GameProps['version'], level: 1 | 2): number {
  if (version === 'kids') return level === 1 ? 6 : 8;
  return level === 1 ? 8 : 12;
}

export function memoryStars(version: GameProps['version'], pairs: number, moves: number): number {
  if (version === 'kids') return 3;
  if (moves <= Math.ceil(pairs * 1.6)) return 3;
  if (moves <= Math.ceil(pairs * 2.3)) return 2;
  return 1;
}

function Memory({ pack, seed, version, level, lang, t, onFinish }: GameProps) {
  const pairs = Math.min(pairCount(version, level), pack.pieces.length);
  const { pictures, deck } = useMemo(() => {
    const rng = createRng(seed);
    const pictures = pick(rng, pack.pieces, pairs);
    const cards: Card[] = pictures.flatMap((_, pair) => [
      { key: pair * 2, pair },
      { key: pair * 2 + 1, pair },
    ]);
    return { pictures, deck: shuffle(rng, cards) };
  }, [pack, seed, pairs]);

  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open.map((i) => deck[i]);
    const timer = setTimeout(
      () => {
        if (a.pair === b.pair) setMatched((m) => new Set(m).add(a.pair));
        setOpen([]);
      },
      a.pair === b.pair ? 350 : 900,
    );
    return () => clearTimeout(timer);
  }, [open, deck]);

  useEffect(() => {
    if (matched.size === pairs) {
      const timer = setTimeout(() => onFinish(memoryStars(version, pairs, moves)), 500);
      return () => clearTimeout(timer);
    }
  }, [matched, pairs]);

  const flip = (index: number) => {
    if (open.length === 2 || open.includes(index) || matched.has(deck[index].pair)) return;
    if (open.length === 1) setMoves((m) => m + 1);
    setOpen([...open, index]);
  };

  return (
    <div class="memory">
      <p class="game-status">
        {t('pairs')}: {matched.size} / {pairs}
        {version === 'adults' && (
          <>
            {' · '}
            {t('moves')}: {moves}
          </>
        )}
      </p>
      <div class={`memory-grid cards-${deck.length}`}>
        {deck.map((card, i) => {
          const faceUp = open.includes(i) || matched.has(card.pair);
          return (
            <button
              key={card.key}
              class={`memory-card ${faceUp ? 'up' : ''} ${matched.has(card.pair) ? 'matched' : ''}`}
              onClick={() => flip(i)}
              aria-label={faceUp ? pictures[card.pair].label[lang] : `${i + 1}`}
              aria-pressed={faceUp}
            >
              <span class="memory-inner">
                <span class="memory-back" aria-hidden="true" />
                <PictureTile picture={pictures[card.pair]} lang={lang} class="memory-face" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const memoryGame: GameDefinition = {
  id: 'memory',
  title: 'memoryTitle',
  help: 'memoryHelp',
  component: Memory,
};
