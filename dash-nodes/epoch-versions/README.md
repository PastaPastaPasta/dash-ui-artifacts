# DashHQ Radar · My nodes: versions and last epoch

Before: `PastaPastaPasta/dash-nodes` at `fd236308630f86195f650d05ff5be8ca3ecce6e2`. After: `2c95c4d943ec71e04080d9f66b51b0abab625745`. Both use the unmodified web files from those trees, with network requests intercepted in isolated Chromium contexts. Captures are cropped at 2×, from 1440 × 920 light and 390 × 920 dark viewports. The sorting GIF uses 1× desktop frames.

The `/masternodes?watch=1` fixture uses 10 synthetic mainnet entries at `192.0.2.1:9999` through `192.0.2.10:9999`. Each ProTx is its two-digit decimal index (`01` through `10`) repeated 32 times. Entry 04 is regular. Time starts at 2026-12-12 07:06:20 UTC, Core tip 2587366. All run Core 24.0.5; Evos report Drive 5.1.0. In Evo order, finalized epoch 86 has 17, 0, 1, 13, 11, 12, 15, 16 and 14 proposals, versus 2 through 10 this epoch. Both sides use the same fixture except that only the new API includes DAPI (5.1.1 through 5.1.9, missing on 03). All balances and rewards are synthetic.

| View | Before — exact base | After — full PR head |
| --- | --- | --- |
| Desktop watchlist: Core, DAPI, Drive and proposed blocks | ![Before](before-light-watch.png) | ![After](after-light-watch.png) |
| Mobile watchlist: both epochs and version labels | ![Before](before-dark-watch.png) | ![After](after-dark-watch.png) |
| Desktop `/api` Platform response description | ![Before](before-light-api.png) | ![After](after-light-api.png) |
| Mobile `/api` Platform response description | ![Before](before-dark-api.png) | ![After](after-dark-api.png) |

After: default order, then last epoch ascending, then DAPI descending.

![Sorting My nodes](sort.gif)
