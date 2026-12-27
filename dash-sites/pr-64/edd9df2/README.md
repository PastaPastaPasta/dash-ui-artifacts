# PR #64 builder comparison

Captured 2026-12-27 UTC with Chromium, clean browser storage, locale `en-US`, and the same initial template gallery state.

## Provenance

- **Revised builder:** PR head `edd9df2e59729c43f4299b824a2963800d3d63d5`, built locally from the PR branch after rebasing onto current `main`.
- **Live builder:** `https://dash.site/new`, GitHub Pages deployment `9fbee912316bdfe13242e96aba35e136ec15dd49`.
- **Desktop viewport:** 1440 × 900 CSS pixels.
- **Phone viewport:** 390 × 844 CSS pixels.
- **Themes:** `prefers-color-scheme: light` and `dark`.

The `revised-*.png` captures have the new “Have an AI build or manage your site?” explanation expanded so the added visitor guidance is visible. The `revised-default-*.png` captures show the normal collapsed initial state. Live has no equivalent explanation, so its captures use the normal initial state.

## Comparison

| View | Revised builder | Live `/new` |
| --- | --- | --- |
| Desktop light | [revised](revised-desktop-light.png) | [live](live-desktop-light.png) |
| Desktop dark | [revised](revised-desktop-dark.png) | [live](live-desktop-dark.png) |
| Phone light | [revised](revised-phone-light.png) | [live](live-phone-light.png) |
| Phone dark | [revised](revised-phone-dark.png) | [live](live-phone-dark.png) |

The redesign is better for the requested goal. It gets visitors to a starting point faster with templates, keeps the header consistent with live, and now explains how an AI agent can build, publish, update, or remove a site while the visitor approves sign-in and publishing. The live builder explains more of its four-step publishing process on the first screen, so that remains a strength of the live version.

The default revised captures are included for the normal collapsed state. [Checksums](SHA256SUMS) cover every PNG in this directory.
