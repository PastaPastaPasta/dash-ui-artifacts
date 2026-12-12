# DashPay Desktop: hardware recovery and live signing checks

Before: 72dcbe36f2a90e29c0178e087060c1d398158e9a
After: e3d64913a2f3825595f98d1a314251608518409d

Captured on Chromium in the pinned Playwright Docker image with testnet fixtures. Light on the left, dark on the right. Baseline pairing expiry uses the previous mismatch response; the new fixture advances the pairing age to ten minutes. For the signing comparison the fixture withdraws eligibility after loading the transaction and before pressing Sign. All paths, addresses and device responses are synthetic.
