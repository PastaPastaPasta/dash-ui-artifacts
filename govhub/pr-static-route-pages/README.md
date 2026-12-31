# govhub: direct loads of the app's pages answer HTTP 200

- After: `3c73a0b96bd6fdb4a22c87cdd1ce879c6a2abd23`. Before: the same build without the new route files, so only `index.html` and `404.html`. Its `index.html` is byte-identical to the one live at gov.dashhq.org, deployed from the base `a77eb2b37e79e5133acafe91857d518103f3c356`.
- Both were served by a local server that follows GitHub Pages' lookup (file, then `file.html`, then `404.html` with HTTP 404).
- Demo data (`?network=mainnet&fixtures=1`), clock fixed at 2026-12-31T15:00Z, headless Chromium, 1280x800 and 390x844, light and dark.
- `sheet-*.png` pair the screens; `full/` has every page at full resolution.
