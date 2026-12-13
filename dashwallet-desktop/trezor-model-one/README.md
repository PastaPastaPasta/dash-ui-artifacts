# Trezor pairing, Receive and Send

Fixture captures for [DashPay Desktop #2238](https://github.com/PastaPastaPasta/dashwallet-desktop/pull/2238). Each PNG places the light theme on the left and dark on the right. Captured with Chromium in the pinned Playwright image, at 1100 × 820 and 2× scale. Some images crop to a single control or sheet.

- Base `ca96bd07c28dc77858743c4ef337fa3ec7f659de` uses the watch-only fixture. It supports only Model T.
- Prior revision `e8e30c32c3068cd125655d174ea0eb8c13d6cab4` shows the previous Model One experience.
- Head `93043f2e543ee5e20257383d72bafac243c93da3` uses the paired Trezor fixture. The address comparison was captured while the device response was held. The earlier versions showed it after approval.

The Home and Activity cases simulate unavailable Platform activity and unfinished transfers. The diagnostics use simulated device errors. Payment outcomes use the fixture broadcaster. The emulators ran separately with disposable test profiles.

| State | Base | Prior revision | Head |
|---|---|---|---|
| Connect a Trezor | [ca96bd07c](base/connect.png) | [e8e30c32c](prior/connect.png) | [93043f2e5](head/connect.png) |
| Model One PIN | — | [e8e30c32c](prior/pin.png) | [93043f2e5](head/pin.png) |
| Two PIN positions entered | — | [e8e30c32c](prior/entered.png) | [93043f2e5](head/entered.png) |
| Compare the first address | [ca96bd07c](base/compare.png) | [e8e30c32c](prior/compare.png) | [93043f2e5](head/compare.png) |
| Home with unavailable Platform services | [ca96bd07c](base/home.png) | [e8e30c32c](prior/home.png) | [93043f2e5](head/home.png) |
| Activity with unavailable Platform services | [ca96bd07c](base/activity.png) | [e8e30c32c](prior/activity.png) | [93043f2e5](head/activity.png) |
| Receive address actions | [ca96bd07c](base/card.png) | [e8e30c32c](prior/card.png) | [93043f2e5](head/card.png) |
| Receive and request form | [ca96bd07c](base/receive.png) | [e8e30c32c](prior/receive.png) | [93043f2e5](head/receive.png) |
| Await device verification | [ca96bd07c](base/waiting.png) | [e8e30c32c](prior/waiting.png) | [93043f2e5](head/waiting.png) |
| Address verified | [ca96bd07c](base/verified.png) | [e8e30c32c](prior/verified.png) | [93043f2e5](head/verified.png) |
| Check a saved payment request | [ca96bd07c](base/request.png) | [e8e30c32c](prior/request.png) | [93043f2e5](head/request.png) |
| Send form | [ca96bd07c](base/send.png) | [e8e30c32c](prior/send.png) | [93043f2e5](head/send.png) |
| Choose a wallet on Model One | — | [e8e30c32c](prior/hidden.png) | [93043f2e5](head/hidden.png) |
| Right-to-left layout and top-left focus | — | — | [93043f2e5](head/rtl.png) |
| Incorrect PIN | — | — | [93043f2e5](head/wrongPin.png) |
| Hidden passphrases differ | — | — | [93043f2e5](head/retryHidden.png) |
| Open a hidden wallet for a message | — | — | [93043f2e5](head/reopen.png) |
| Hidden passphrase over 50 bytes | — | — | [93043f2e5](head/length.png) |
| Protect the local wallet | [ca96bd07c](base/local.png) | — | [93043f2e5](head/local.png) |
| Setup complete | [ca96bd07c](base/ready.png) | — | [93043f2e5](head/ready.png) |
| DashPay identity guidance | [ca96bd07c](base/join.png) | — | [93043f2e5](head/join.png) |
| Account mismatch | [ca96bd07c](base/mismatch.png) | — | [93043f2e5](head/mismatch.png) |
| Enter a payment | [ca96bd07c](base/form.png) | — | [93043f2e5](head/form.png) |
| Advanced options | [ca96bd07c](base/advanced.png) | — | [93043f2e5](head/advanced.png) |
| Review the payment | [ca96bd07c](base/review.png) | — | [93043f2e5](head/review.png) |
| Unlock during payment | — | — | [93043f2e5](head/sendPin.png) |
| Select a wallet during payment | — | — | [93043f2e5](head/sendWallet.png) |
| Await payment approval | — | — | [93043f2e5](head/approve.png) |
| Cancel and review again | — | — | [93043f2e5](head/cancel.png) |
| Payment sent | — | — | [93043f2e5](head/paid.png) |
| View transaction ID | — | — | [93043f2e5](head/receipt.png) |
| Broadcast result unknown | — | — | [93043f2e5](head/none.png) |
| Local storage refusal | — | — | [93043f2e5](head/notDispatched.png) |
| Rescan required | — | — | [93043f2e5](head/rescan.png) |
| No device | [ca96bd07c](base/error-missing.png) | — | [93043f2e5](head/error-missing.png) |
| Firmware information | [ca96bd07c](base/error-firmware.png) | — | [93043f2e5](head/error-firmware.png) |
| Unexpected response | [ca96bd07c](base/error-protocol.png) | — | [93043f2e5](head/error-protocol.png) |
| Unsupported operation | [ca96bd07c](base/error-unsupported.png) | — | [93043f2e5](head/error-unsupported.png) |
| Device cancellation | [ca96bd07c](base/error-cancelled.png) | — | [93043f2e5](head/error-cancelled.png) |
| Unsupported model | — | — | [93043f2e5](head/error-model.png) |
| Unsupported firmware version | — | — | [93043f2e5](head/error-version.png) |
| Backup incomplete | — | — | [93043f2e5](head/error-backup.png) |
| Universal firmware required | — | — | [93043f2e5](head/error-universal.png) |
| Strict safety checks required | — | — | [93043f2e5](head/error-safety.png) |
| Device setup incomplete | — | — | [93043f2e5](head/error-notReady.png) |
| PIN check timeout | — | — | [93043f2e5](head/error-pinTimeout.png) |
| Device passphrase mismatch | — | — | [93043f2e5](head/error-passphraseMismatch.png) |
| Invalid entry | — | — | [93043f2e5](head/error-invalidInput.png) |
