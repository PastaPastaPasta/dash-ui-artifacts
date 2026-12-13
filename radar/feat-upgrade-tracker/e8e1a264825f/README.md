# Upgrade tracker review checks

These isolated Chromium captures compare the original feature commit `0f25c240` with `e8e1a264`. Both production builds use a 1220 × 900 viewport, light mode and UTC. The [original desktop and mobile walkthrough](../0f25c24037be) shows the normal mainnet and testnet views.

The vote and remaining block counts were set to one in replayed Radar data to exercise the singular forms. Both languages were also checked with two votes and two blocks.

| Language | Original feature | After review |
| --- | --- | --- |
| Portuguese | ![Before](before-pt-one.png) | ![After](after-pt-one.png) |
| English | ![Before](before-en-one.png) | ![After](after-en-one.png) |

With Radar's testnet tip held at 740,732 and the journal through 740,747, the first block after activation used to disappear from the Confirmed filter. The revised page preserves the link to testnet block 740,733 and its recorded time of 2026-11-25 19:47:47.424 UTC.

![First block after activation under Confirmed](after-confirmed.png)
