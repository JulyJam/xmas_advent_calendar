export type Lang = 'en' | 'pt';
export type Version = 'kids' | 'adults';
export type Localized = Record<Lang, string>;

export const LANGS: Lang[] = ['en', 'pt'];
export const VERSIONS: Version[] = ['kids', 'adults'];

const en = {
  appTitle: 'Cozy Storybook Advent',
  appTagline: 'Twenty-five little doors until Christmas',
  chooseLanguage: 'Choose your language',
  chooseVersion: 'Who is playing?',
  chooseTheme: 'Pick a storybook world',
  kids: 'Kids',
  adults: 'Adults',
  kidsBlurb: 'Big buttons, picture clues, no timers and no way to lose.',
  adultsBlurb: 'Bigger puzzles, trickier words, trivia and best scores.',
  comingSoon: 'Coming soon',
  start: 'Open the calendar',
  back: 'Back',
  next: 'Next',
  close: 'Close',
  theme: 'Theme',
  language: 'Language',
  version: 'Version',
  stars: 'stars',
  changeTheme: 'Change theme',
  changeThemeNote: 'A new theme reshuffles the words, pictures and colors in every game. Your stars stay.',
  door: 'Door',
  locked: 'This door opens on December {day}.',
  lockedDays: 'Come back in {n} days!',
  lockedOneDay: 'Come back tomorrow!',
  beforeDecember: 'The first door opens on December 1. Get cozy and come back soon!',
  today: 'Today',
  playAgain: 'Play again',
  wellDone: 'Well done!',
  youEarned: 'You earned {n} of 3 stars.',
  backToCalendar: 'Back to the calendar',
  gameComingSoon: 'This little game is still being wrapped. Come back in a few days!',
  // Memory
  memoryTitle: 'Memory match',
  memoryHelp: 'Turn over two cards at a time and find all the matching pairs.',
  moves: 'Moves',
  pairs: 'Pairs',
  // Word search
  wordSearchTitle: 'Word search',
  wordSearchHelp: 'Find the hidden words. Tap the first letter, then the last letter, or drag across.',
  wordSearchHelpDiag: 'Words hide across, down, diagonally and even backwards.',
  found: 'Found',
  // Unscramble
  unscrambleTitle: 'Unscramble the words',
  unscrambleHelp: 'Tap the letters in the right order to spell the word.',
  hint: 'Hint',
  undo: 'Undo',
  clear: 'Clear',
  word: 'Word',
  // Snowman
  snowmanTitle: 'Save the snowman',
  snowmanHelp: 'Guess the secret word one letter at a time before the snowman melts.',
  snowmanLost: 'Oh no, the snowman melted! The word was {word}.',
  snowmanKidsOut: 'The sun came out! The word was {word}. Great try!',
  tryAnother: 'Try another word',
  clue: 'Clue',
  // Quiz
  quizTitle: 'Holiday quiz',
  quizHelp: 'Pick the right answer.',
  question: 'Question',
  correct: 'Correct!',
  notQuite: 'Not quite. The answer is {answer}.',
  finish: 'Finish',
  score: 'Score',
};

export type StringKey = keyof typeof en;

const pt: Record<StringKey, string> = {
  appTitle: 'Calendário do Advento Aconchegante',
  appTagline: 'Vinte e cinco portinhas até o Natal',
  chooseLanguage: 'Escolha o idioma',
  chooseVersion: 'Quem vai jogar?',
  chooseTheme: 'Escolha um mundo encantado',
  kids: 'Crianças',
  adults: 'Adultos',
  kidsBlurb: 'Botões grandes, dicas com figuras, sem cronômetro e sem perder.',
  adultsBlurb: 'Quebra-cabeças maiores, palavras mais difíceis, curiosidades e recordes.',
  comingSoon: 'Em breve',
  start: 'Abrir o calendário',
  back: 'Voltar',
  next: 'Avançar',
  close: 'Fechar',
  theme: 'Tema',
  language: 'Idioma',
  version: 'Versão',
  stars: 'estrelas',
  changeTheme: 'Trocar o tema',
  changeThemeNote: 'Um tema novo embaralha as palavras, figuras e cores de todos os jogos. Suas estrelas continuam.',
  door: 'Porta',
  locked: 'Esta porta abre no dia {day} de dezembro.',
  lockedDays: 'Volte daqui a {n} dias!',
  lockedOneDay: 'Volte amanhã!',
  beforeDecember: 'A primeira porta abre em 1º de dezembro. Fique à vontade e volte logo!',
  today: 'Hoje',
  playAgain: 'Jogar de novo',
  wellDone: 'Muito bem!',
  youEarned: 'Você ganhou {n} de 3 estrelas.',
  backToCalendar: 'Voltar ao calendário',
  gameComingSoon: 'Este joguinho ainda está sendo embrulhado. Volte em alguns dias!',
  memoryTitle: 'Jogo da memória',
  memoryHelp: 'Vire duas cartas por vez e encontre todos os pares.',
  moves: 'Jogadas',
  pairs: 'Pares',
  wordSearchTitle: 'Caça-palavras',
  wordSearchHelp: 'Encontre as palavras escondidas. Toque na primeira letra e depois na última, ou arraste.',
  wordSearchHelpDiag: 'As palavras aparecem na horizontal, vertical, diagonal e até de trás para frente.',
  found: 'Encontradas',
  unscrambleTitle: 'Desembaralhe as palavras',
  unscrambleHelp: 'Toque nas letras na ordem certa para formar a palavra.',
  hint: 'Dica',
  undo: 'Desfazer',
  clear: 'Limpar',
  word: 'Palavra',
  snowmanTitle: 'Salve o boneco de neve',
  snowmanHelp: 'Adivinhe a palavra secreta, uma letra por vez, antes que o boneco derreta.',
  snowmanLost: 'Ah não, o boneco derreteu! A palavra era {word}.',
  snowmanKidsOut: 'O sol apareceu! A palavra era {word}. Ótima tentativa!',
  tryAnother: 'Tentar outra palavra',
  clue: 'Dica',
  quizTitle: 'Quiz de Natal',
  quizHelp: 'Escolha a resposta certa.',
  question: 'Pergunta',
  correct: 'Certo!',
  notQuite: 'Quase! A resposta é {answer}.',
  finish: 'Concluir',
  score: 'Pontos',
};

const tables: Record<Lang, Record<StringKey, string>> = { en, pt };

export type T = (key: StringKey, vars?: Record<string, string | number>) => string;

export function translator(lang: Lang): T {
  return (key, vars) => {
    let text = tables[lang][key];
    if (vars) for (const [k, v] of Object.entries(vars)) text = text.replaceAll(`{${k}}`, String(v));
    return text;
  };
}
