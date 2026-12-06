# radar PR #65: reward windows for young evonodes

Platform rewards card on `/mn/<protx>?tab=platform`, 1280×900 at 2×, light, UTC, en-US, live mainnet data read on 2026-12-06 around 14:45 (before) and 15:00 (after) UTC.

- **before/**: production explorer.dashhq.org, build `9e3ac95e1bc4`. main at `196f9fe7` has no changes to the masternode page or Radar schemas beyond that build.
- **after/**: PR head `d6cb4aa8`, a production build served through the real edge Worker against the same live backends.

| File | Evonode | Reward record | What changes |
|---|---|---|---|
| young-platform-rewards.png | a4fefee3…2b89 | 17 days | 30/90/365-day rows gone; "Since 18 Nov (17 days)"; turns "since 18 Nov"; rank line says it isn't ranked over 30 days yet |
| example-platform-rewards.png | 360b604f…540f | 42 days | 90/365-day rows gone; 30-day row kept; lifetime row "Since 24 Oct (42 days)" instead of "Since epoch 34" |
| full-platform-rewards.png | d353cdca…7eff | over a year | nothing (no regression) |

Live values (balances, "read N min ago", next block) moved slightly between the two captures.

## Live after deploy

- **live-after/**: production explorer.dashhq.org after deploying main `0b420442` (radar-web version `c49c9a3a-1d57-47f9-bf4f-8566e5e4570e`; the previous version was `525dd7a9-f464-47dd-b3a8-b9b91a4b7b67`). Same nodes and capture settings, about 15:20 UTC.
