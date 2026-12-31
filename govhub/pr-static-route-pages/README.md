# govhub: direct loads of the app's pages answer HTTP 200

- Before: `a77eb2ba` build with only `index.html` and `404.html` (what GitHub Pages serves today). After: `3c73a0b96bd6fdb4a22c87cdd1ce879c6a2abd23`.
- Both were served by a local server that follows GitHub Pages' lookup (file, then `file.html`, then `404.html` with HTTP 404).
- Demo data (`?network=mainnet&fixtures=1`), clock fixed at 2026-12-31T15:00Z, headless Chromium, 1280x800 and 390x844, light and dark.
- `sheet-*.png` pair the screens; `full/` has every page at full resolution.
