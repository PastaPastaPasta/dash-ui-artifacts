# DashHQ Radar: My nodes

PastaPastaPasta/dash-nodes, `feat/node-watchlist`. Before: `b0ca44bd89f62217d86aab1d978a6cb0e042c380` (exact main). After: `2f470550c3215bcad63febae6d8ec97609a47f4b` (tested tree). Playwright served each revision's web files in isolated Chromium contexts at 1440×900 light and 390×844 dark, 2× pixels. Screenshots focus on changed controls. The 1× GIF shows starring two nodes and opening the dashboard.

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
