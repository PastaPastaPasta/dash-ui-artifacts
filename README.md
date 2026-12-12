# DashPay Desktop: hardware recovery and live signing checks

Before: 5c7ce2930cc6b80506a72a81befbadf5bfcd5079
After: 5f86fde140b33004411a1c7b7e07e74e61fd3d72

Captured on Chromium in the pinned Playwright Docker image with testnet fixtures. Light on the left, dark on the right. Baseline pairing expiry uses the previous mismatch response; the new fixture advances the pairing age to ten minutes. For the signing comparison the fixture withdraws eligibility after loading the transaction and before pressing Sign. All paths, addresses and device responses are synthetic.
