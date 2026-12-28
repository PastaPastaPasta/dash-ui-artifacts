# PR #64 run 5 builder comparison

Captured 2026-12-28 UTC with Chromium, clean browser storage, locale `en-US`, and the same initial template gallery state.

## Provenance

- **Revised builder:** PR head `47dce9bea8f55d44191db777e9e006fdc7012dcb`, built locally from the PR branch after rebasing onto current `main`.
- **Live builder:** `https://dash.site/new`, GitHub Pages deployment `9fbee912316bdfe13242e96aba35e136ec15dd49`.
- **Desktop viewport:** 1440 × 900 CSS pixels.
- **Phone viewport:** 390 × 844 CSS pixels.
- **Themes:** `prefers-color-scheme: light` and `dark`.

Revised captures show the new AI-management explanation expanded so the added guidance is visible. Live captures show its normal initial state.

| View | Revised builder | Live `/new` |
| --- | --- | --- |
| Desktop light | [revised](revised-desktop-light.png) | [live](live-desktop-light.png) |
| Desktop dark | [revised](revised-desktop-dark.png) | [live](live-desktop-dark.png) |
| Phone light | [revised](revised-phone-light.png) | [live](live-phone-light.png) |
| Phone dark | [revised](revised-phone-dark.png) | [live](live-phone-dark.png) |

The revised hero uses the live-style `yourname.dash` treatment and states that the site is stored on Dash Platform, paid for once, and opened at `yourname.dash.site`. “Choose a template” is the only filled primary action. Start blank, import site, and open existing are neutral.

[Checksums](SHA256SUMS) cover every PNG in this directory.
