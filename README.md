# 🎄 Cozy Storybook Advent Calendar 2026

A cute, cozy Christmas advent calendar for the web. Twenty-five little doors, one for each day from December 1 to December 25, and behind every door a quick mini game (1 to 3 minutes) that rewards you with a star and a sticker.

The whole calendar looks like a vintage picture book: hand-painted gouache scenes, colored-pencil details, paper texture, warm amber light and soft snowy blues.

> 🚧 **Status:** in development. The calendar is planned to be playable by December 19, 2026 and finished by December 23, 2026.

## ✨ Features

- **25 doors, 25 mini games.** Memory match, word search, falling-gift catcher, unscramble, sliding puzzle, holiday quiz, maze, rhythm tapping, a 2048-style gift merge, a sleigh dash and more, built from about 12 reusable game engines.
- **Kids and Adults versions.** Kids get short words, big buttons, no timers and no way to lose. Adults get bigger grids, timers, trivia and best scores.
- **English and Portuguese.** Every label, word list, clue and quiz question exists in both languages. Word games use words written natively in each language, so grids and anagrams always work.
- **Four storybook themes.** Pick one for your calendar and every game fills itself with that theme's pictures, words and colors:

  | Theme | Who you'll meet |
  | --- | --- |
  | 🐈 Cozy Cats | A ginger cat, a scarf-wearing tabby and calico, a tuxedo kitten |
  | 🍪 Gingerbread Bakery | The little gingerbread baker |
  | 🦊 Forest Friends | Fox, rabbit, hedgehog, mouse postman, deer and squirrel |
  | 🎅 Santa's Workshop | Santa and two busy elves |

- **A fresh shuffle on every theme change.** Switching the theme reshuffles the words, pictures, order and colors in every game. Between changes, everything stays put.
- **Daily unlocks on your own clock.** Door N opens at midnight on December N in your own time zone. Missed a day? Past doors stay open for catch-up.
- **No accounts, no server.** Progress, stickers and settings are saved in your browser, separately for the Kids and Adults versions.
- **Gentle on everyone.** Quiet mode and reduced-motion settings are respected.

## 🛠️ Tech stack

| Layer | Choice |
| --- | --- |
| App | [Vite](https://vitejs.dev/), TypeScript, [Preact](https://preactjs.com/) |
| Games | Plain DOM and SVG, with HTML canvas for the action games |
| Text | One English and one Portuguese strings file; word lists live in each theme pack |
| Art and sound | Painted scenes and cut-outs as WebP, CSS door animations, Web Audio jingles |
| Fonts | [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [Jost](https://fonts.google.com/specimen/Jost), bundled with the site |
| Saving | Browser local storage |
| Hosting | Static site, planned for Cloudflare Pages (free plan) |

## 🚀 Getting started

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/JulyJam/xmas_advent_calendar.git
cd xmas_advent_calendar
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

During development, add `?preview=all` to the address to open every door without waiting for its date.

To make a production build in `dist/`:

```bash
npm run build
```

To run the tests:

```bash
npm test
```

## 🧩 How it fits together

Each game engine knows nothing about themes, languages or versions. It only asks for what it needs ("8 pictures", "6 words of 4 to 8 letters") from the **content pack** it is given, and a seeded random picker chooses them. The seed changes only when the player picks a new theme.

A content pack holds:

- the theme's name, mascot and five-color palette
- 3 painted scenes and about 16 painted cut-outs for the games
- word lists with short clues, per language and per version
- quiz questions and answers, per language and per version
- an ornament style and pattern

Each game engine is a Preact component that receives the pack, the seed, the language and version, and an `onFinish(stars)` callback, so new games and new themes plug in independently. A new theme is one pack file plus its art folder.

| Where | What |
| --- | --- |
| `src/doors.ts` | Which game sits behind each of the 25 doors, and at which level |
| `src/games/` | The game engines (Memory, Word search, Unscramble, Snowman, Quiz so far) |
| `src/themes/` | Theme packs and their art (`src/themes/art/<theme>/`) |
| `src/i18n.ts` | English and Portuguese interface text |
| `src/lib/` | Seeded randomness, daily unlock rules and browser saving |
| `scripts/extract_art.py` | Cuts the style guide's scene strips into single WebP scenes |
| `tests/` | Unit tests for the unlock rules, puzzles, scoring and theme content (`npm test`) |

## 🗓️ Roadmap

- [x] **Calendar shell** (by Dec 18): door grid, unlock logic, saving, start screen, English and Portuguese, one theme, first 4 engines
- [ ] **All 25 doors** (by Dec 20): the remaining 8 engines, Kids and Adults tuning, stars and stickers
- [ ] **All four themes** (by Dec 22): art, word lists and quizzes in both languages and versions
- [ ] **Polish and launch** (by Dec 23): sounds, animations, phone layout, reduced motion, the Christmas Day gift door, deploy

## 📜 License

This project uses two licenses, one for the code and one for the creative content.

- **Code** (everything under `src/`, config and build files) is released under the [MIT License](LICENSE).
- **Art, theme writing and sounds** (the painted scenes and cut-outs, theme packs, word lists, clues, quiz questions and the style guide) are released under [Creative Commons Attribution-NonCommercial 4.0](https://creativecommons.org/licenses/by-nc/4.0/) ([LICENSE-ASSETS](LICENSE-ASSETS)). You can share and adapt them for non-commercial use, with credit.
- **Fonts** (Playfair Display and Jost) keep their own [SIL Open Font License 1.1](https://openfontlicense.org/).

The four storybook worlds and their characters are original to this project.

---

Made with ❤️ and a lot of cocoa for Christmas 2026 and beyond. Feliz Natal! 🎁 xoxo &#64;juholiv.tech
