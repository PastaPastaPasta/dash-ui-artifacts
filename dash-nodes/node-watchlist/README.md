# DashHQ Radar: My nodes

PastaPastaPasta/dash-nodes PR #48, `feat/node-watchlist`. Before: `5a6ec010a872341a6d7da01beed7e5d98c546e71` (exact main). After: `d64439130576920cfa25d87d88f14051df556f0b` (rebased head). Playwright served each revision's web files in isolated Chromium contexts at 1440×900 light and 390×844 dark, 2× pixels. Screenshots focus on changed controls. The 1× GIF shows starring two nodes and opening the dashboard.

Both use a frozen clock (Unix 1797059180) and the same synthetic ten-evonode fixture based on the Radar JSON schema. ProTx IDs are SHA-256 of `demo0` through `demo9` (UTF-8), respectively 192.0.2.1 through 192.0.2.10. The third is unreachable. Amounts are synthetic. The network selector labels the UI, not live funds.

| View | Before — exact base | After — full PR head |
|---|---|---|
| List, desktop | ![](before-light-list.png) | ![](after-light-list.png) |
| List, phone | ![](before-dark-list.png) | ![](after-dark-list.png) |
| Platform, desktop | ![](before-light-platform.png) | ![](after-light-platform.png) |
| Platform, phone | ![](before-dark-platform.png) | ![](after-dark-platform.png) |
| Evonode, desktop | ![](before-light-detail.png) | ![](after-light-detail.png) |
| Evonode, phone | ![](before-dark-detail.png) | ![](after-dark-detail.png) |
| Paste hashes | New | ![](after-light-add.png) ![](after-dark-add.png) |
| Compare nodes | New | ![](after-light-watch.png) ![](after-dark-watch.png) |

![Two-node flow](watch.gif)
