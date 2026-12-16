import { describe, expect, it } from 'vitest';
import { THEMES } from '../src/themes';
import { gridLetters } from '../src/lib/text';
import { wordSearchSetup } from '../src/games/WordSearch';

const ready = THEMES.filter((t) => t.ready);

describe.each(ready.map((t) => [t.id, t] as const))('theme %s', (_, theme) => {
  for (const lang of ['en', 'pt'] as const) {
    for (const version of ['kids', 'adults'] as const) {
      it(`has enough ${lang} ${version} words and questions`, () => {
        const words = theme.words[lang][version];
        const longest = wordSearchSetup(version, 2);
        expect(words.filter((w) => gridLetters(w.word).length <= longest.size).length).toBeGreaterThanOrEqual(longest.count + 2);
        expect(new Set(words.map((w) => gridLetters(w.word))).size).toBe(words.length);
        const quiz = theme.quiz[lang][version];
        expect(quiz.length).toBeGreaterThanOrEqual(8);
        for (const q of quiz) expect(q.options.length).toBeGreaterThanOrEqual(version === 'kids' ? 3 : 4);
        const snowmanPool = words.filter((w) => {
          const n = gridLetters(w.word).length;
          return version === 'kids' ? n >= 3 && n <= 6 : n >= 6;
        });
        expect(snowmanPool.length).toBeGreaterThanOrEqual(5);
      });
    }
  }
  it('has 12 picture pieces for the biggest memory game', () => {
    expect(theme.pieces.length).toBeGreaterThanOrEqual(12);
  });
});
