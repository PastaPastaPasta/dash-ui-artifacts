# Forge sign-in on testnet, December 10, 2026

DashPay for Android 12.1.0 completed an App Connect v2 sign-in to Forge using the published testnet APK, package `hashengineering.darkcoin.wallet_test`, version code 12010004. Its SHA-256 matched the GitHub release digest, `ff1ce9a7fbb5451a4e14f396629c1ee6898eff3d28b7309b163c7d22d215ca9b`. [Wallet release](https://github.com/dashpay/dash-wallet/releases/tag/v12.1.0)

The Android emulator received the deep link from released `dg 0.3.2` (`c33b7bc4a11e`). The approval screen showed Dash Forge, the test identity, a 0.25 DASH cap, and an expiry 180 days later. After approval, the terminal confirmed the same identity and stored key 44. [Wallet approval](approval.png)

Selected output from `dg --network testnet doctor` and `dg --network testnet auth status`:

~~~text
  ✓ protocol         protocol version 15 (from a proof-verified response)
Network:  testnet
Identity: G1SAVd3dfdjNHJo2YmaNmhKThEa9kPVcwefCpeinC8ce
Key:      #44 limited — 0.25 (≈ $7.20 on mainnet) of 0.25 DASH (≈ $7.20 on mainnet) left, expires in 180 days
Origin:   your DashPay wallet (App Connect)
~~~

## Web comparisons

Left is Forge `0caaecfd1387e234ca0c0cd62d1d66ddd429a9de`. Right is `5a4e02207f3b629122b10ea74d9e90a0f30ce3b5`. Both use the same testnet component fixtures with protocol 15, no prior browser session, passkey support, and an empty repository. The captures show the production sign-in sheet, the wallet request's expanded Details, and the empty repository's expanded install instructions. The chain response and browser request terms in these web screenshots are fixture data. The Android approval above used the live network.

| Viewport | Light | Dark |
|---|---|---|
| 390 px | [Comparison](web-390-light.png) | [Comparison](web-390-dark.png) |
| 1280 px | [Comparison](web-1280-light.png) | [Comparison](web-1280-dark.png) |
