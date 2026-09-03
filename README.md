# Shoot Recorder Pro

A responsive, local-first photography shoot recorder for Model, Wedding, Landscape, Street & Night, Wildlife, Sports, Product and Property work.

## Run locally

The app has no build step or external dependencies. From this folder, start any static web server, for example:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`. Opening `index.html` directly also works in most browsers, but a local server gives consistent IndexedDB and download behaviour.

## Data and privacy

Records are stored locally in IndexedDB. Selected images are compressed in the browser and embedded in JSON backups. Older records without a category are treated as Model records, and version-2 image records remain readable. The app performs no network requests and never transmits wildlife location data.

Reusable manual-entry fields provide searchable, field-specific lists. New values can be added or remembered when a shoot is saved, unwanted values can be removed, and the lists are included in JSON backups.

See [FIELD_GUIDE.md](FIELD_GUIDE.md) for every category field and dropdown option.
