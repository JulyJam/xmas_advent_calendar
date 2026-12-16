import { useEffect, useMemo, useState } from 'preact/hooks';
import { createRng, shuffle } from '../lib/rng';
import { gridLetters } from '../lib/text';
import type { GameDefinition, GameProps } from './types';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function SnowmanArt({ melt, palette }: { melt: number; palette: string[] }) {
  // melt goes from 0 (whole) to 1 (a puddle with a hat).
  const body = 1 - melt * 0.75;
  return (
    <svg class="snowman-art" viewBox="0 0 200 220" role="img" aria-hidden="true">
      <ellipse cx="100" cy="205" rx={30 + melt * 60} ry={6 + melt * 6} fill="#DCE3EC" />
      <g style={{ transform: `scaleY(${body})`, transformOrigin: '100px 205px', transition: 'transform 600ms ease' }}>
        <circle cx="100" cy="165" r="40" fill="#FFFDF7" stroke="#B9BEC9" stroke-width="2" />
        <circle cx="100" cy="105" r="30" fill="#FFFDF7" stroke="#B9BEC9" stroke-width="2" />
        <circle cx="100" cy="58" r="22" fill="#FFFDF7" stroke="#B9BEC9" stroke-width="2" />
        <circle cx="100" cy="98" r="3" fill="#4A3B30" />
        <circle cx="100" cy="112" r="3" fill="#4A3B30" />
        <circle cx="100" cy="158" r="3.5" fill="#4A3B30" />
        <circle cx="92" cy="54" r="2.5" fill="#4A3B30" />
        <circle cx="108" cy="54" r="2.5" fill="#4A3B30" />
        <path d="M100 60 L118 64 L100 66 Z" fill="#D9853B" />
        <path d="M92 68 Q100 73 108 68" stroke="#4A3B30" stroke-width="2" fill="none" stroke-linecap="round" />
        <path d="M76 80 Q100 90 124 80 L124 88 Q100 98 76 88 Z" fill={palette[1]} />
        <path d="M112 86 L120 112 L110 112 L106 88 Z" fill={palette[1]} />
        {melt < 0.6 && (
          <>
            <path d="M72 100 L40 82 M48 86 L42 74" stroke="#7A5638" stroke-width="3" stroke-linecap="round" />
            <path d="M128 100 L160 82 M152 86 L158 74" stroke="#7A5638" stroke-width="3" stroke-linecap="round" />
          </>
        )}
      </g>
      <g
        style={{
          transform: `translate(0px, ${melt * 120}px) rotate(${melt * -14}deg)`,
          transformOrigin: '100px 40px',
          transition: 'transform 600ms ease',
        }}
      >
        <rect x="80" y="18" width="40" height="22" rx="3" fill={palette[0]} />
        <rect x="72" y="38" width="56" height="6" rx="3" fill={palette[0]} />
        <rect x="80" y="30" width="40" height="5" fill={palette[2]} />
      </g>
    </svg>
  );
}

function Snowman({ pack, seed, version, lang, t, onFinish }: GameProps) {
  const kids = version === 'kids';
  const lives = kids ? 8 : 6;
  const order = useMemo(() => {
    const rng = createRng(seed);
    const pool = pack.words[lang][version].filter((e) => {
      const n = gridLetters(e.word).length;
      return kids ? n >= 3 && n <= 6 : n >= 6;
    });
    return shuffle(rng, pool);
  }, [pack, seed, lang, version]);

  const [attempt, setAttempt] = useState(0);
  const [guessed, setGuessed] = useState<Set<string>>(new Set());
  const entry = order[attempt % order.length];
  const secret = gridLetters(entry.word);
  const wrong = [...guessed].filter((l) => !secret.includes(l)).length;
  const won = secret.split('').every((l) => guessed.has(l));
  const lost = !won && wrong >= lives;

  useEffect(() => {
    if (!won) return;
    const timer = setTimeout(() => onFinish(kids ? 3 : wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1), 900);
    return () => clearTimeout(timer);
  }, [won]);

  const guess = (letter: string) => {
    if (won || lost || guessed.has(letter)) return;
    setGuessed(new Set(guessed).add(letter));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const letter = gridLetters(e.key);
      if (letter.length === 1) guess(letter);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const nextWord = () => {
    setAttempt(attempt + 1);
    setGuessed(new Set());
  };

  return (
    <div class="snowman">
      <SnowmanArt melt={Math.min(wrong / lives, 1)} palette={pack.palette} />
      <p class="clue">
        {t('clue')}: {entry.clue}
      </p>
      <div class="answer-slots" aria-live="polite">
        {secret.split('').map((letter, i) => (
          <span key={i} class="slot">
            {guessed.has(letter) || lost ? letter : ''}
          </span>
        ))}
      </div>
      {lost ? (
        <div class="game-message">
          <p>{t(kids ? 'snowmanKidsOut' : 'snowmanLost', { word: entry.word })}</p>
          {kids ? (
            <button class="btn" onClick={() => onFinish(1)}>
              {t('finish')}
            </button>
          ) : (
            <button class="btn" onClick={nextWord}>
              {t('tryAnother')}
            </button>
          )}
        </div>
      ) : (
        <div class="keyboard">
          {ALPHABET.map((letter) => (
            <button
              key={letter}
              class={`key ${guessed.has(letter) ? (secret.includes(letter) ? 'hit' : 'miss') : ''}`}
              disabled={guessed.has(letter) || won}
              onClick={() => guess(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export const snowmanGame: GameDefinition = {
  id: 'snowman',
  title: 'snowmanTitle',
  help: 'snowmanHelp',
  component: Snowman,
};
