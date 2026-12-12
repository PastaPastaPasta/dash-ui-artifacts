# DashPay Desktop: hardware recovery and live signing checks

Before: f6e3f3dca373cffe78d82795aec405e0e57f27e6
After: b73f208d8f52ce0ce8baa965b106622164acb47b

Captured on Chromium in the pinned Playwright Docker image with testnet fixtures. Light on the left, dark on the right. Baseline pairing expiry uses the previous mismatch response; the new fixture advances the pairing age to ten minutes. For the signing comparison the fixture withdraws eligibility after loading the transaction and before pressing Sign. All paths, addresses and device responses are synthetic.
