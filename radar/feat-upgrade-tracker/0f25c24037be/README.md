# Radar upgrade tracker

The comparison covers PastaPastaPasta/radar at base `f4c2c08e2735d10f67be10efb835a3bfff198cb2` and feature head `0f25c24037beb10df578f2f37b81a15d475d46ea`. Both use production builds in clean Chromium contexts with English, UTC, 1440 × 940 and 390 × 850 viewports at 2× density.

The home action strip and the titles on /v24 and /protocol show the three entry points. The paired images use the same Radar mainnet responses for activation, platform and summary at 2026-12-13 18:33:18 UTC. The remaining shell feeds are live and may differ.

The new /upgrades page has no previous screen. Light captures use the 18:37:41 UTC mainnet snapshot at Core 2,588,179 and Platform 493,112, showing the projected activation dates. The GIF follows the desktop filters for pending milestones, masternodes and keys.

Dark captures use testnet data at 18:33:18 UTC. The testnet scan is a replay of one local Worker pass through Core 1,578,010 and Platform 740,747. The resulting delay warning is expected while historical data loads. The first-use detail shows the v4 coinbase `ab22dcb7082a94cbf8c11091dc3f4ac3aea5aee150177137791da2b33108bacc` in block 1,578,000 and the first covering ChainLock in block 1,578,001.

| Mainnet | Testnet |
| --- | --- |
| ![Desktop](after/tracker-1440-light.png) | ![Desktop](after/tracker-1440-dark.png) |
| ![Phone](after/tracker-390-light.png) | ![Phone](after/tracker-390-dark.png) |

![Filter walkthrough](after/flow.gif)
![First uses on testnet](after/first-use.png)

| Entry point | Before, exact base | After, full head |
| --- | --- | --- |
| home-1440-dark | ![Before](before/home-1440-dark.png) | ![After](after/home-1440-dark.png) |
| home-1440-light | ![Before](before/home-1440-light.png) | ![After](after/home-1440-light.png) |
| home-390-dark | ![Before](before/home-390-dark.png) | ![After](after/home-390-dark.png) |
| home-390-light | ![Before](before/home-390-light.png) | ![After](after/home-390-light.png) |
| protocol-1440-dark | ![Before](before/protocol-1440-dark.png) | ![After](after/protocol-1440-dark.png) |
| protocol-1440-light | ![Before](before/protocol-1440-light.png) | ![After](after/protocol-1440-light.png) |
| protocol-390-dark | ![Before](before/protocol-390-dark.png) | ![After](after/protocol-390-dark.png) |
| protocol-390-light | ![Before](before/protocol-390-light.png) | ![After](after/protocol-390-light.png) |
| v24-1440-dark | ![Before](before/v24-1440-dark.png) | ![After](after/v24-1440-dark.png) |
| v24-1440-light | ![Before](before/v24-1440-light.png) | ![After](after/v24-1440-light.png) |
| v24-390-dark | ![Before](before/v24-390-dark.png) | ![After](after/v24-390-dark.png) |
| v24-390-light | ![Before](before/v24-390-light.png) | ![After](after/v24-390-light.png) |
