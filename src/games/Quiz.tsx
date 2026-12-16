import { useMemo, useState } from 'preact/hooks';
import { createRng, pick, shuffle } from '../lib/rng';
import type { GameDefinition, GameProps } from './types';

export function quizStars(correct: number, total: number): number {
  if (correct === total) return 3;
  if (correct / total >= 0.6) return 2;
  return 1;
}

function Quiz({ pack, seed, version, level, lang, t, onFinish }: GameProps) {
  const kids = version === 'kids';
  const questions = useMemo(() => {
    const rng = createRng(seed);
    const pool = pack.quiz[lang][version];
    const count = Math.min(kids ? 4 : 5, pool.length);
    // Level 2 starts from the other end of the shuffled pool, so the hard quiz repeats as little as possible.
    const ordered = shuffle(rng, pool);
    const chosen = level === 2 ? ordered.slice(-count) : ordered.slice(0, count);
    return chosen.map((q) => {
      const options = pick(rng, q.options, kids ? 3 : 4);
      if (!options.includes(q.options[0])) options[0] = q.options[0];
      return { q: q.q, answer: q.options[0], options: shuffle(rng, options) };
    });
  }, [pack, seed, lang, version, level]);

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const current = questions[index];
  const last = index === questions.length - 1;

  const choose = (option: string) => {
    if (picked) return;
    setPicked(option);
    if (option === current.answer) setCorrect((c) => c + 1);
  };

  const next = () => {
    if (last) {
      onFinish(kids ? 3 : quizStars(correct, questions.length));
      return;
    }
    setIndex(index + 1);
    setPicked(null);
  };

  return (
    <div class="quiz">
      <p class="game-status">
        {t('question')} {index + 1} / {questions.length}
        {!kids && (
          <>
            {' · '}
            {t('score')}: {correct}
          </>
        )}
      </p>
      <h3 class="quiz-question">{current.q}</h3>
      <div class="quiz-options">
        {current.options.map((option) => {
          const state = !picked ? '' : option === current.answer ? 'right' : option === picked ? 'wrong' : 'dim';
          return (
            <button key={option} class={`quiz-option ${state}`} onClick={() => choose(option)} disabled={!!picked}>
              {option}
            </button>
          );
        })}
      </div>
      {picked && (
        <div class="game-message" aria-live="polite">
          <p>{picked === current.answer ? t('correct') : t('notQuite', { answer: current.answer })}</p>
          <button class="btn" onClick={next}>
            {last ? t('finish') : t('next')}
          </button>
        </div>
      )}
    </div>
  );
}

export const quizGame: GameDefinition = {
  id: 'quiz',
  title: 'quizTitle',
  help: 'quizHelp',
  component: Quiz,
};
