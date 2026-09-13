# Shoot Recorder Pro

A responsive, local-first photography shoot recorder for Model, Wedding, Landscape, Street & Night, Wildlife, Sports, Product and Property work.

## Run locally

The app has no build step or external dependencies. From this folder, start any static web server, for example:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`. Opening `index.html` directly also works in most browsers, but a local server gives consistent IndexedDB and download behaviour.

## Windows desktop app

Install the desktop dependencies and run the native Windows wrapper:

```powershell
npm install
npm start
```

Create the Windows installer with:

```powershell
npm run dist
```

Create a standalone portable executable that requires no installation with:

```powershell
npm run portable
```

The desktop app uses the faithful 1600 × 900 layout (minimum 1200 × 675) and stores
its private browser database under `%LOCALAPPDATA%\Shoot Recorder Pro\Data`.
The interface scales uniformly from its 1600-pixel reference width while accounting
for the recorder's complete content height. It recalculates when the window is resized,
maximised, or moved between displays, and keeps a small vertical gutter to prevent an
unwanted page scrollbar.

## Data and privacy

Records are stored locally in IndexedDB. Selected images are compressed in the browser and embedded in JSON backups. Older records without a category are treated as Model records, and version-2 image records remain readable. The app performs no network requests and never transmits wildlife location data.

Reusable manual-entry fields provide searchable, field-specific lists. New values can be added or remembered when a shoot is saved, unwanted values can be removed, and the lists are included in JSON backups.

See [FIELD_GUIDE.md](FIELD_GUIDE.md) for every category field and dropdown option.

## Native C# edition

The non-Electron Windows edition is in `Native/`. Its C# WinForms/WebView2 host embeds
the existing interface to preserve the established layout and behaviour. Run
`Native/SingleExe/build.ps1` to create the numbered, single-file Windows release.

The current release is `dist/Shoot Recorder C# 001.exe`. Future builds increment the
three-digit suffix so release files remain easy to identify.
