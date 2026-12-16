import { useEffect, useMemo, useState } from 'preact/hooks';
import { createRng, pick, shuffle } from '../lib/rng';
import { gridLetters } from '../lib/text';
import type { GameDefinition, GameProps } from './types';

export function scramble(word: string, rng: () => number): string[] {
  const letters = word.split('');
  for (let i = 0; i < 10; i++) {
    const mixed = shuffle(rng, letters);
    if (mixed.join('') !== word) return mixed;
  }
  return letters.reverse();
}

function Unscramble({ pack, seed, version, lang, t, onFinish }: GameProps) {
  const kids = version === 'kids';
  const rounds = useMemo(() => {
    const rng = createRng(seed);
    const pool = pack.words[lang][version].filter((e) => {
      const n = gridLetters(e.word).length;
      return kids ? n >= 3 && n <= 6 : n >= 5;
    });
    return pick(rng, pool, kids ? 3 : 5).map((entry) => ({
      entry,
      letters: scramble(gridLetters(entry.word), rng),
    }));
  }, [pack, seed, lang, version]);

  const [round, setRound] = useState(0);
  const [chosen, setChosen] = useState<number[]>([]);
  const [hints, setHints] = useState(0);
  const [hintShown, setHintShown] = useState(kids);
  const [shake, setShake] = useState(false);
  const [solved, setSolved] = useState(false);

  const current = rounds[round];
  const answer = gridLetters(current.entry.word);
  const guess = chosen.map((i) => current.letters[i]).join('');

  useEffect(() => {
    if (guess.length !== answer.length) return;
    if (guess === answer) {
      setSolved(true);
      const timer = setTimeout(() => {
        setSolved(false);
        if (round + 1 < rounds.length) {
          setRound(round + 1);
          setChosen([]);
          setHintShown(kids);
        } else {
          onFinish(kids ? 3 : hints === 0 ? 3 : hints <= 2 ? 2 : 1);
        }
      }, 900);
      return () => clearTimeout(timer);
    }
    setShake(true);
    const timer = setTimeout(() => {
      setShake(false);
      setChosen([]);
    }, 600);
    return () => clearTimeout(timer);
  }, [guess]);

  const showHint = () => {
    if (hintShown) return;
    setHintShown(true);
    setHints((h) => h + 1);
  };

  return (
    <div class="unscramble">
      <p class="game-status">
        {t('word')} {round + 1} / {rounds.length}
      </p>
      <p class={`clue ${hintShown ? '' : 'hidden'}`}>
        {hintShown ? current.entry.clue : '·  ·  ·'}
      </p>
      <div class={`answer-slots ${shake ? 'shake' : ''} ${solved ? 'solved' : ''}`} aria-live="polite">
        {answer.split('').map((_, i) => (
          <span key={i} class="slot">
            {solved ? current.entry.word.length === answer.length ? current.entry.word[i].toUpperCase() : answer[i] : guess[i] ?? ''}
          </span>
        ))}
      </div>
      <div class="letter-tiles">
        {current.letters.map((letter, i) => (
          <button
            key={`${round}-${i}`}
            class="letter-tile"
            disabled={chosen.includes(i) || solved}
            onClick={() => setChosen([...chosen, i])}
          >
            {letter}
          </button>
        ))}
      </div>
      <div class="game-actions">
        <button class="btn quiet" onClick={() => setChosen(chosen.slice(0, -1))} disabled={!chosen.length || solved}>
          {t('undo')}
        </button>
        <button class="btn quiet" onClick={() => setChosen([])} disabled={!chosen.length || solved}>
          {t('clear')}
        </button>
        {!kids && (
          <button class="btn quiet" onClick={showHint} disabled={hintShown}>
            {t('hint')}
          </button>
        )}
      </div>
    </div>
  );
}

export const unscrambleGame: GameDefinition = {
  id: 'unscramble',
  title: 'unscrambleTitle',
  help: 'unscrambleHelp',
  component: Unscramble,
};
