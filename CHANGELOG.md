# Changelog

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
