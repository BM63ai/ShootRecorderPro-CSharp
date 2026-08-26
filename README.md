# Shoot Recorder Mobile

Mobile-first HTML version of Shoot Recorder for GitHub Pages.

## Files

- `index.html` is the main launch file.
- `style.css` contains the portrait mobile layout.
- `script.js` contains the preserved Shoot Recorder app logic.
- `icon.svg`, `icon-192.png`, `icon-512.png`, and `apple-touch-icon.png` provide the app icon.

## GitHub Pages

Enable Pages from:

`Settings -> Pages -> Deploy from a branch -> main -> / root`

The published app will be available at:

`https://BM63ai.github.io/ShootRecorderMobile/`

## Data

The app stores records locally in the browser using IndexedDB. This repository does not include private databases, exported backups, or real shoot data.

Selected shoot images are compressed in the browser and embedded directly in JSON backups as Base64 image data. This avoids relying on temporary blob URLs or local phone file paths. Older folder-reference backups are still read for compatibility, but new exports use embedded image data.
