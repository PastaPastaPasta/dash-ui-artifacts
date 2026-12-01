# dashpay/dashwallet-ios#1555 — DashConnect fast link open UI proof

- **PR**: https://github.com/dashpay/dashwallet-ios/pull/1555
- **Before (base)**: `55b4120124e5480f0d6f2301f86f8f66267416de` (`develop`)
- **After (PR head)**: `f0cac84d0decc77164f75148ff2c360ec733c801` (`perf/dashconnect-fast-link-open`)
- **Platform SDK (`.platform-ref`)**: `7ffa0d2e0c501f57f98bc56e113e0d911867ecc7`
- **Simulator**: iPhone 17 (iOS 26.5), identical testnet QA wallet fixture (`qaios20342`, identity `3JRCkNS…GNhPJ`), freshly cold-launched before each recording
- **Test link**: fresh v2 `dashpay://connect` testnet link for Yappr (`EWR695MsqPUuW8EnTbYzD4KybNQD5n7CUDWydJYNg63F`, callback `https://yap.pr/connect`)

## Measured timings (CFR 60 fps frame analysis)

| Metric | Before (`55b412012`) | After (`f0cac84d0`) | Improvement |
| --- | ---: | ---: | ---: |
| Link open → loading feedback | None (idle screen) | Immediate (`0.00 s`) | Instant feedback |
| Link open → approval sheet begins rising | `1.70 s` | `0.27 s` | **6.3× faster** |
| Link open → approval sheet settled | `2.22 s` | `0.78 s` | **2.8× faster** (includes ~0.50 s native iOS sheet rise) |

## Files & SHA-256

```
deaab2eab955e80effb57f11d723f3d2501f2e86d3db6d130ad7253c1ace8fb3  before-after-side-by-side.mp4
d18223af19665faf7052e6ff522af607388d776111a8fc18f7271b6fddcc22fc  before-after-side-by-side.gif
38f76fdb5f2dbec104e8ccebc6689f8df3228245ef6426ea43b3d6f41f659be7  side-by-side-loading.png
c8ff885e9689dd9df02c5373cb0ba41e7455bc83f3b85850d3940d748f924cc9  side-by-side-1s.png
98054e3968a1433d5cbc696ad3a2917c702a426cf50d4bd66aec0128b6194392  comparison/before/before-sheet.png
e9210fc683d13a6086bc788f5773dd2956305ee9b19bf96482dc45a4eb74319a  comparison/after/after-sheet.png
```
