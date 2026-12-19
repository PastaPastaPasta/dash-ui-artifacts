# DashHQ Radar: My nodes — Next paid & Platform network averages

## Provenance

- **Repository:** `PastaPastaPasta/dash-nodes`
- **Before (exact base `main`):** `b70e6b826cade501749e32f04b29d93a525fd2c6`
- **After (PR head `feat/watchlist-next-paid-averages`):** `a86c56ae6f9cf38999762f26d9322ef55472c4af`
- **Fixture:** Synthetic testnet dataset (RFC 5737 IPs `192.0.2.0/24` and `198.51.100.0/24`, synthetic 64-hex ProTx hashes): 5 watched nodes (1 enabled Regular, 3 enabled Evo including 1 PoSe-revived, 1 PoSe-banned Regular) plus 55 enabled background nodes (17 Evo, 38 Regular) forming a 59-node Core payment queue and 20-evonode Platform average.
- **Capture settings:** Headless Chromium, `@2x` DPR, desktop `1440×820` (plus `1280×800` overflow check) and mobile `390×844`, dark and light color schemes.

## Captures

| File | Description |
| --- | --- |
| `comparison/before/my-nodes-dark-desktop.png` | Base `My nodes` table (dark, 1440 px) |
| `comparison/after/my-nodes-dark-desktop.png` | Updated `My nodes` table with `Next paid` column (dark, 1440 px) |
| `comparison/before/my-nodes-light-desktop.png` | Base `My nodes` table (light, 1440 px) |
| `comparison/after/my-nodes-light-desktop.png` | Updated `My nodes` table with `Platform 30d` network average hover tooltip (light, 1440 px) |
| `comparison/after/hover-platform-30d-dark.png` | `Platform 30d` hover tooltip showing 30d, this-epoch, and last-epoch network averages + deltas (dark, 1440 px) |
| `comparison/after/hover-last-epoch-dark.png` | `Last epoch` hover tooltip showing last-epoch block count & earnings network averages + deltas (dark, 1440 px) |
| `comparison/after/hover-next-paid-dark.png` | `Next paid` hover tooltip on a PoSe-revived evonode showing queue position, target block, and revival height note (dark, 1440 px) |
| `comparison/before/my-nodes-dark-mobile.png` | Base `My nodes` mobile cards (dark, 390 px) |
| `comparison/after/my-nodes-dark-mobile.png` | Updated `My nodes` mobile cards with `next paid` and compact network averages (dark, 390 px) |
| `comparison/before/my-nodes-light-mobile.png` | Base `My nodes` mobile cards (light, 390 px) |
| `comparison/after/my-nodes-light-mobile.png` | Updated `My nodes` mobile cards with `next paid` and compact network averages (light, 390 px) |
