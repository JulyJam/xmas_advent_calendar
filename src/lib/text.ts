/** Letters used inside word grids: uppercase, without accents (Ç becomes C, Ã becomes A). */
export function gridLetters(word: string): string {
  return word
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
}
