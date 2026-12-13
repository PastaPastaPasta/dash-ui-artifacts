# Trezor pairing, Receive and Send

Fixture captures for [DashPay Desktop #2238](https://github.com/PastaPastaPasta/dashwallet-desktop/pull/2238). Each PNG places the light theme on the left and dark on the right. Captured with Chromium in the pinned Playwright image, at 1100 × 820 and 2× scale. Some images crop to a single control or sheet.

- Base `462b352a8ee32e990d4b93186461467a3ee2523d` uses the watch-only fixture. It supports only Model T.
- Prior revision `e8e30c32c3068cd125655d174ea0eb8c13d6cab4` shows the previous Model One experience.
- Head `f397f5a4874e71fdbe3dabad2051f25a40506b1a` uses the paired Trezor fixture. The address comparison was captured while the device response was held. The earlier versions showed it after approval.

The Home and Activity cases simulate unavailable Platform activity and unfinished transfers. The diagnostics use simulated device errors. Payment outcomes use the fixture broadcaster. The emulators ran separately with disposable test profiles.

| State | Base | Prior revision | Head |
|---|---|---|---|
| Connect a Trezor | [462b352a8](base/connect.png) | [e8e30c32c](prior/connect.png) | [f397f5a48](head/connect.png) |
| Model One PIN | — | [e8e30c32c](prior/pin.png) | [f397f5a48](head/pin.png) |
| Two PIN positions entered | — | [e8e30c32c](prior/entered.png) | [f397f5a48](head/entered.png) |
| Compare the first address | [462b352a8](base/compare.png) | [e8e30c32c](prior/compare.png) | [f397f5a48](head/compare.png) |
| Home with unavailable Platform services | [462b352a8](base/home.png) | [e8e30c32c](prior/home.png) | [f397f5a48](head/home.png) |
| Activity with unavailable Platform services | [462b352a8](base/activity.png) | [e8e30c32c](prior/activity.png) | [f397f5a48](head/activity.png) |
| Receive address actions | [462b352a8](base/card.png) | [e8e30c32c](prior/card.png) | [f397f5a48](head/card.png) |
| Receive and request form | [462b352a8](base/receive.png) | [e8e30c32c](prior/receive.png) | [f397f5a48](head/receive.png) |
| Await device verification | [462b352a8](base/waiting.png) | [e8e30c32c](prior/waiting.png) | [f397f5a48](head/waiting.png) |
| Address verified | [462b352a8](base/verified.png) | [e8e30c32c](prior/verified.png) | [f397f5a48](head/verified.png) |
| Check a saved payment request | [462b352a8](base/request.png) | [e8e30c32c](prior/request.png) | [f397f5a48](head/request.png) |
| Send form | [462b352a8](base/send.png) | [e8e30c32c](prior/send.png) | [f397f5a48](head/send.png) |
| Choose a wallet on Model One | — | [e8e30c32c](prior/hidden.png) | [f397f5a48](head/hidden.png) |
| Right-to-left layout and top-left focus | — | — | [f397f5a48](head/rtl.png) |
| Incorrect PIN | — | — | [f397f5a48](head/wrongPin.png) |
| Hidden passphrases differ | — | — | [f397f5a48](head/retryHidden.png) |
| Open a hidden wallet for a message | — | — | [f397f5a48](head/reopen.png) |
| Hidden passphrase over 50 bytes | — | — | [f397f5a48](head/length.png) |
| Protect the local wallet | [462b352a8](base/local.png) | — | [f397f5a48](head/local.png) |
| Setup complete | [462b352a8](base/ready.png) | — | [f397f5a48](head/ready.png) |
| DashPay identity guidance | [462b352a8](base/join.png) | — | [f397f5a48](head/join.png) |
| Account mismatch | [462b352a8](base/mismatch.png) | — | [f397f5a48](head/mismatch.png) |
| Enter a payment | [462b352a8](base/form.png) | — | [f397f5a48](head/form.png) |
| Advanced options | [462b352a8](base/advanced.png) | — | [f397f5a48](head/advanced.png) |
| Review the payment | [462b352a8](base/review.png) | — | [f397f5a48](head/review.png) |
| Unlock during payment | — | — | [f397f5a48](head/sendPin.png) |
| Select a wallet during payment | — | — | [f397f5a48](head/sendWallet.png) |
| Await payment approval | — | — | [f397f5a48](head/approve.png) |
| Cancel and review again | — | — | [f397f5a48](head/cancel.png) |
| Payment sent | — | — | [f397f5a48](head/paid.png) |
| View transaction ID | — | — | [f397f5a48](head/receipt.png) |
| Broadcast result unknown | — | — | [f397f5a48](head/none.png) |
| Local storage refusal | — | — | [f397f5a48](head/notDispatched.png) |
| Rescan required | — | — | [f397f5a48](head/rescan.png) |
| No device | [462b352a8](base/error-missing.png) | — | [f397f5a48](head/error-missing.png) |
| Firmware information | [462b352a8](base/error-firmware.png) | — | [f397f5a48](head/error-firmware.png) |
| Unexpected response | [462b352a8](base/error-protocol.png) | — | [f397f5a48](head/error-protocol.png) |
| Unsupported operation | [462b352a8](base/error-unsupported.png) | — | [f397f5a48](head/error-unsupported.png) |
| Device cancellation | [462b352a8](base/error-cancelled.png) | — | [f397f5a48](head/error-cancelled.png) |
| Unsupported model | — | — | [f397f5a48](head/error-model.png) |
| Unsupported firmware version | — | — | [f397f5a48](head/error-version.png) |
| Backup incomplete | — | — | [f397f5a48](head/error-backup.png) |
| Universal firmware required | — | — | [f397f5a48](head/error-universal.png) |
| Strict safety checks required | — | — | [f397f5a48](head/error-safety.png) |
| Device setup incomplete | — | — | [f397f5a48](head/error-notReady.png) |
| PIN check timeout | — | — | [f397f5a48](head/error-pinTimeout.png) |
| Device passphrase mismatch | — | — | [f397f5a48](head/error-passphraseMismatch.png) |
| Invalid entry | — | — | [f397f5a48](head/error-invalidInput.png) |
