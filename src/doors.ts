import type { GameDefinition } from './games/types';
import { memoryGame } from './games/Memory';
import { wordSearchGame } from './games/WordSearch';
import { unscrambleGame } from './games/Unscramble';
import { snowmanGame } from './games/Snowman';
import { quizGame } from './games/Quiz';

export interface DoorPlan {
  door: number;
  /** Null until the door's game engine is built. */
  game: GameDefinition | null;
  level: 1 | 2;
}

const plan: Array<[GameDefinition | null, 1 | 2]> = [
  [memoryGame, 1], // 1 Memory match
  [wordSearchGame, 1], // 2 Word search
  [null, 1], // 3 Catch the falling gifts
  [unscrambleGame, 1], // 4 Unscramble
  [null, 1], // 5 Odd one out
  [null, 1], // 6 Sliding puzzle
  [snowmanGame, 1], // 7 Save the snowman
  [null, 1], // 8 Pop the ornaments
  [quizGame, 1], // 9 Holiday quiz
  [null, 1], // 10 Color sequence
  [null, 1], // 11 Decorate the tree
  [memoryGame, 2], // 12 Memory match, more pairs
  [null, 1], // 13 Sort into sacks
  [null, 1], // 14 Maze
  [null, 1], // 15 Stack the presents
  [wordSearchGame, 2], // 16 Word search with diagonals
  [null, 1], // 17 Emoji riddle
  [null, 1], // 18 Jingle tap
  [null, 1], // 19 I spy
  [null, 1], // 20 Mini crossword
  [null, 1], // 21 Merge the gifts
  [null, 1], // 22 Sleigh dash
  [quizGame, 2], // 23 Holiday quiz, hard
  [null, 1], // 24 Christmas Eve gauntlet
  [null, 1], // 25 Christmas Day gift
];

export const DOORS: DoorPlan[] = plan.map(([game, level], i) => ({ door: i + 1, game, level }));
