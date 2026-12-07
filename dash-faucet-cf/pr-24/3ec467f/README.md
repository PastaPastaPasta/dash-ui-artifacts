# dash-faucet-cf PR #24: home-page reserve runway

- **Source:** PastaPastaPasta/dash-faucet-cf at PR head `3ec467f8a700dbf6bc11c761d65ce155de3d91ad`. `public/` was exported with `git archive` at that SHA.
- **Fixture:** `/api/status` is mocked with the two states in `fixtures.json`. Each is the live testnet status from 2026-12-07, with the PR's limits and runway fields overlaid:
  - **healthy:** 5,000 tDASH at 130 tDASH a day, so 38.4 days.
  - **short:** 800 tDASH at the same rate, so 6.1 days and `reserveWarning: low_runway`.
- **Requests:** `/api/me` answers 401 (signed out), and every external request is blocked.
- **Capture:** `capture.mjs` (Playwright and Chromium). Desktop is 1440×1000 at 1x; phone is 390×844 at 2x. Each is taken with `prefers-color-scheme` light and dark.
- **What they show:** the Testnet faucet reserve card reads "About N days left at the past week's rate". The healthy state keeps the neutral tone. The short state switches the card to the warn tone (top edge and balance). "Up to 25 tDASH per request" reflects the new public maximum.
