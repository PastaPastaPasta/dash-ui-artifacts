# DashPay Desktop: hardware recovery and live signing checks

Before: 8563768342b8cfe29f89515c1421e0868dc3b682
After: 7dbb551fe2b332814dd54b3732d8ce88d057e113

Captured on Chromium in the pinned Playwright Docker image with testnet fixtures. Light on the left, dark on the right. Baseline pairing expiry uses the previous mismatch response; the new fixture advances the pairing age to ten minutes. For the signing comparison the fixture withdraws eligibility after loading the transaction and before pressing Sign. All paths, addresses and device responses are synthetic.
