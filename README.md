# ♟ Chess Puzzles ♟

Chess puzzles – over 500 challenges. Solve mate-in-1, mate-in-2 and material-winning puzzles, earn points for speed, and track your progress.

🔗 **Play online:** https://anubitso.github.io/chess-puzzles/

## Features

- Three puzzle types: mate in 1, mate in 2, and win material
- Timed scoring: solve in under 10 seconds for a legendary 20 points, within 1 minute for 10 points, and 5 points after that
- Progress and best scores are saved in the browser
- Hints, reset, board flip and keyboard shortcuts
- Filters: all, unsolved, solved, and by puzzle type
- Languages: English, فارسی, Русский, 中文
- Board colour themes: classic, green & white, orange & white, blue & white, light gray & white
- Installable as an app (PWA) on Android, Windows and other platforms, and works offline

## Installing as an app

1. Open the link above in Chrome or Edge.
2. Click the install icon in the address bar, or choose **Install app** / **Add to Home screen** from the browser menu.

## Running locally

The game uses ES features and a service worker, so open it through a local server instead of directly from the file system:

```bash
git clone https://github.com/anubitso/chess-puzzles.git
cd chess-puzzles
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Project structure

```
chess-puzzles/
├── index.html        Page structure
├── manifest.json     PWA manifest (name, icons, colours)
├── sw.js             Service worker (offline support)
├── css/
│   └── style.css     Styles and board themes
├── js/
│   ├── chess.js      chess.js chess engine/rules library (third-party)
│   ├── puzzles.js    Puzzle data
│   └── app.js        Game logic, translations, timer, scoring
└── icons/            App icons
```

## Adding or editing puzzles

Puzzles are stored in `js/puzzles.js`. Each puzzle has a stable `id`; keep it unique and never reuse an id, because saved progress is stored by id.

## Version history

See [CHANGELOG.md](CHANGELOG.md).

## Credits

- Chess rules and move generation: [chess.js](https://github.com/jhlywa/chess.js) by Jeff Hlywa, licensed under the BSD 2-Clause License (included in `js/chess.js`).
- Chess piece symbols: Unicode characters.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
