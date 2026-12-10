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

## Live web sign-in on protocol 15

The static testnet build of Forge commit `79f736746c3a71bc4870902f462f89737f7e1743` signed in with the same released DashPay 12.1.0 testnet APK. A fresh Pixel 7 browser context at 390 CSS pixels opened the sign-in sheet. Its **Open in wallet** link delivered the request to the emulator. DashPay displayed **Dash Forge**, the expected test identity, a maximum of **0.05 DASH**, and a **March 10, 2027** expiry.

After approval, Forge verified the wallet response for the expected identity. The browser confirmed the identity, stored the grant, and reloaded Settings. **This browser’s key** showed **#45**, **Your Dash wallet (App Connect)**, **0.05 DASH of 0.05 DASH** remaining and the same expiry. The earlier terminal grant was key #44 and had different limits.

| Wallet approval | Browser Settings after reload |
|---|---|
| <img src="review-wallet-approval.png" width="260" alt="DashPay approval screen for Dash Forge"> | <img src="review-browser-key.png" width="340" alt="Settings shows the wallet origin, key number, budget, expiry and Forge scope"> |

The current wallet Details explain that the Android testnet APK installs beside the store app. The quick-start explains how to sign in without an Android phone. [Wallet Details, light](review-details-light.png) · [Wallet Details, dark](review-details-dark.png) · [Quick-start step 3](review-quick-start-copy.png)
