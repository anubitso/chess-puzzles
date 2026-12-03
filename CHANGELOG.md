# Changelog

## V5.4

- Added a 30-second limit before the Hint button can be used on each puzzle. The button is disabled until then.
- Added Japanese, Korean and Spanish languages.
- Added new board colours: pink & white and pink & purple.
- Various fixes and improvements.

> **Note:** If you already opened the game, you may not see the new version right away. Press **Ctrl+F5** (or clear the site data and reload) to load the latest version.

## V5.3

### Added
- Settings panel opened by a square gear button: language, board colours and game mode in one place. On desktop the button sits above the progress bar on the right.
- Game modes: **Normal** (no timer, no points) and **Challenge** (timer and points, the previous behaviour). The choice is saved.
- Three new board themes: dark gray & light gray, dark brown & dark yellow, dark green & light green.

### Changed
- The language and board colour options were moved out of the top bar into the settings panel.

## V5.2

### Fixed
- Returning to an already solved puzzle no longer restarts the timer; its previous result is shown instead.
- Replaying an already solved puzzle no longer changes its score.
- Next button colour now matches the other side buttons.

### Added
- Board colour themes in the language menu: classic, green & white, orange & white, blue & white, light gray & white. The selected theme is saved.
- Progressive Web App support: installable on Android, Windows and other platforms, with offline support.
- Solve times are stored per puzzle so solved puzzles show their result.

### Changed
- Split the single HTML file into `index.html`, `css/style.css` and `js/` files (`chess.js`, `puzzles.js`, `app.js`).

## V5.1
- Language selector moved to the top bar.
- Timer chip and scoring tiers (legendary, on time, overtime).
- Score box in the level selection window.

## V5.0
- Initial public version with puzzles, hints, filters and progress tracking.
