# Trezor pairing, Receive and Send

Fixture captures for [DashPay Desktop #2238](https://github.com/PastaPastaPasta/dashwallet-desktop/pull/2238). Each PNG places the light theme on the left and dark on the right. Captured with Chromium in the pinned Playwright image, at 1100 × 820 and 2× scale. Some images crop to a single control or sheet.

- Base `462b352a8ee32e990d4b93186461467a3ee2523d` uses the watch-only fixture. It supports only Model T.
- Prior revision `e8e30c32c3068cd125655d174ea0eb8c13d6cab4` shows the previous Model One experience.
- Head `5fd1e67bdf0d0fa29371250eb8d3d73b926fb3e7` uses the paired Trezor fixture. The address comparison was captured while the device response was held. The earlier versions showed it after approval.

The Home and Activity cases simulate unavailable Platform activity and unfinished transfers. The diagnostics use simulated device errors. Payment outcomes use the fixture broadcaster. The emulators ran separately with disposable test profiles.

| State | Base | Prior revision | Head |
|---|---|---|---|
| Connect a Trezor | [462b352a8](base/connect.png) | [e8e30c32c](prior/connect.png) | [5fd1e67bd](head/connect.png) |
| Model One PIN | — | [e8e30c32c](prior/pin.png) | [5fd1e67bd](head/pin.png) |
| Two PIN positions entered | — | [e8e30c32c](prior/entered.png) | [5fd1e67bd](head/entered.png) |
| Compare the first address | [462b352a8](base/compare.png) | [e8e30c32c](prior/compare.png) | [5fd1e67bd](head/compare.png) |
| Home with unavailable Platform services | [462b352a8](base/home.png) | [e8e30c32c](prior/home.png) | [5fd1e67bd](head/home.png) |
| Activity with unavailable Platform services | [462b352a8](base/activity.png) | [e8e30c32c](prior/activity.png) | [5fd1e67bd](head/activity.png) |
| Receive address actions | [462b352a8](base/card.png) | [e8e30c32c](prior/card.png) | [5fd1e67bd](head/card.png) |
| Receive and request form | [462b352a8](base/receive.png) | [e8e30c32c](prior/receive.png) | [5fd1e67bd](head/receive.png) |
| Await device verification | [462b352a8](base/waiting.png) | [e8e30c32c](prior/waiting.png) | [5fd1e67bd](head/waiting.png) |
| Address verified | [462b352a8](base/verified.png) | [e8e30c32c](prior/verified.png) | [5fd1e67bd](head/verified.png) |
| Check a saved payment request | [462b352a8](base/request.png) | [e8e30c32c](prior/request.png) | [5fd1e67bd](head/request.png) |
| Send form | [462b352a8](base/send.png) | [e8e30c32c](prior/send.png) | [5fd1e67bd](head/send.png) |
| Choose a wallet on Model One | — | [e8e30c32c](prior/hidden.png) | [5fd1e67bd](head/hidden.png) |
| Right-to-left layout and top-left focus | — | — | [5fd1e67bd](head/rtl.png) |
| Incorrect PIN | — | — | [5fd1e67bd](head/wrongPin.png) |
| Hidden passphrases differ | — | — | [5fd1e67bd](head/retryHidden.png) |
| Open a hidden wallet for a message | — | — | [5fd1e67bd](head/reopen.png) |
| Hidden passphrase over 50 bytes | — | — | [5fd1e67bd](head/length.png) |
| Protect the local wallet | [462b352a8](base/local.png) | — | [5fd1e67bd](head/local.png) |
| Setup complete | [462b352a8](base/ready.png) | — | [5fd1e67bd](head/ready.png) |
| DashPay identity guidance | [462b352a8](base/join.png) | — | [5fd1e67bd](head/join.png) |
| Account mismatch | [462b352a8](base/mismatch.png) | — | [5fd1e67bd](head/mismatch.png) |
| Enter a payment | [462b352a8](base/form.png) | — | [5fd1e67bd](head/form.png) |
| Advanced options | [462b352a8](base/advanced.png) | — | [5fd1e67bd](head/advanced.png) |
| Review the payment | [462b352a8](base/review.png) | — | [5fd1e67bd](head/review.png) |
| Unlock during payment | — | — | [5fd1e67bd](head/sendPin.png) |
| Select a wallet during payment | — | — | [5fd1e67bd](head/sendWallet.png) |
| Await payment approval | — | — | [5fd1e67bd](head/approve.png) |
| Cancel and review again | — | — | [5fd1e67bd](head/cancel.png) |
| Payment sent | — | — | [5fd1e67bd](head/paid.png) |
| View transaction ID | — | — | [5fd1e67bd](head/receipt.png) |
| Broadcast result unknown | — | — | [5fd1e67bd](head/none.png) |
| Local storage refusal | — | — | [5fd1e67bd](head/notDispatched.png) |
| Rescan required | — | — | [5fd1e67bd](head/rescan.png) |
| No device | [462b352a8](base/error-missing.png) | — | [5fd1e67bd](head/error-missing.png) |
| Firmware information | [462b352a8](base/error-firmware.png) | — | [5fd1e67bd](head/error-firmware.png) |
| Unexpected response | [462b352a8](base/error-protocol.png) | — | [5fd1e67bd](head/error-protocol.png) |
| Unsupported operation | [462b352a8](base/error-unsupported.png) | — | [5fd1e67bd](head/error-unsupported.png) |
| Device cancellation | [462b352a8](base/error-cancelled.png) | — | [5fd1e67bd](head/error-cancelled.png) |
| Unsupported model | — | — | [5fd1e67bd](head/error-model.png) |
| Unsupported firmware version | — | — | [5fd1e67bd](head/error-version.png) |
| Backup incomplete | — | — | [5fd1e67bd](head/error-backup.png) |
| Universal firmware required | — | — | [5fd1e67bd](head/error-universal.png) |
| Strict safety checks required | — | — | [5fd1e67bd](head/error-safety.png) |
| Device setup incomplete | — | — | [5fd1e67bd](head/error-notReady.png) |
| PIN check timeout | — | — | [5fd1e67bd](head/error-pinTimeout.png) |
| Device passphrase mismatch | — | — | [5fd1e67bd](head/error-passphraseMismatch.png) |
| Invalid entry | — | — | [5fd1e67bd](head/error-invalidInput.png) |
