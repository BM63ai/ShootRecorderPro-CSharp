# Shoot Recorder Pro 1.0.3 — Native Windows build

This edition replaces Electron and Node.js with a small C# Windows host using the
installed Microsoft Edge WebView2 runtime. The 1.0.3 HTML, CSS, JavaScript, images,
layout, IndexedDB model, backup format, and responsive scaling rules are unchanged.

Run `build.ps1` in PowerShell. Output is created in `bin\Release`. It uses the same
`%LOCALAPPDATA%\Shoot Recorder Pro\Data\WebView2` profile location. Existing 1.0.3
records can be moved safely using the app's unchanged Export Backup and Import Backup
commands; Electron and WebView2 profile databases must not share one live directory.
