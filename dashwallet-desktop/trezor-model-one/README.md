# Trezor Model One support in DashPay Desktop

The before images come from `73bc378f0129e3756d07ad78b245cc9b71e1a173` on main. The after images and the [pairing sequence](pairing.gif) come from `e8e30c32c3068cd125655d174ea0eb8c13d6cab4` on feat/trezor-model-one-dash.

The captures use the pinned Playwright Chromium container, a 1100 × 820 desktop window and the fixture backend. Each PNG pairs native-resolution crops in light and dark. The GIF sequences six light-theme frames from connection to address comparison.

The no-wallet fixture shows onboarding and the new Model One prompts. The Home fixture clears simulated Platform and Shielded funds before pairing. The address book comparison shows the result of entering Studio in Add note and broadcasting the payment. The base uses Tools and the new revision uses direct Send. The paired account sends 0.5 tDASH with device approval. The before images show the earlier public-key workflow. The standalone public-key fixture covers manual export, Tools and Receive. The Tools review uses the fixture's two-input unsigned PSBT with a 1.50000000 tDASH recipient. All addresses, entries and messages are synthetic. The individual connection error examples inject the listed hardware reason into the fixture IPC response to show the renderer text. On the base, the cancelled verification also uses a fixture error. On the head it uses the Cancel button on the PIN grid.

The [hardware test output](emulators.txt) covers separate runs against the official firmware emulators over loopback. Physical USB and Model One 1.15.0 remain release checks.

| State | Before (main) | After (PR) |
| --- | --- | --- |
| Finish pairing | [Light and dark](before/ready.png) | [Light and dark](after/ready.png) |
| Home after pairing | [Light and dark](before/home.png) | [Light and dark](after/home.png) |
| Enter a Dash payment | [Light and dark](before/form.png) | [Light and dark](after/form.png) |
| Review the amount and fee | [Light and dark](before/review.png) | [Light and dark](after/review.png) |
| Prepare the payment | — | [Light and dark](after/preparing.png) |
| Await approval on Trezor | — | [Light and dark](after/waiting.png) |
| Unlock Model One during Send | — | [Light and dark](after/sendPin.png) |
| Open the paired wallet during Send | — | [Light and dark](after/sendWallet.png) |
| Check the signed payment | — | [Light and dark](after/checking.png) |
| Cancel and retry from the same review | — | [Light and dark](after/retry.png) |
| Payment sent | — | [Light and dark](after/paid.png) |
| View the transaction ID | — | [Light and dark](after/receipt.png) |
| Check Activity after a lost broadcast reply | — | [Light and dark](after/uncertain.png) |
| Paired account in Settings | [Light and dark](before/wallet.png) | [Light and dark](after/wallet.png) |
| Remove the local account | [Light and dark](before/remove.png) | [Light and dark](after/remove.png) |
| DashPay identity guidance | [Light and dark](before/join.png) | [Light and dark](after/join.png) |
| Advanced coin and export options | [Light and dark](before/advanced.png) | [Light and dark](after/advanced.png) |
| Unsupported Shielded destination | [Light and dark](before/nonCore.png) | [Light and dark](after/nonCore.png) |
| Address book after a payment labelled Studio | [Light and dark](before/saved.png) | [Light and dark](after/saved.png) |
| Rescan needed before submission | — | [Light and dark](after/rescan.png) |
| Storage refused the payment before submission | — | [Light and dark](after/local.png) |
| Payment from the remaining Trezor account after closing another wallet | — | [Light and dark](after/fallback.png) |
| Switch accounts during submission | — | [Light and dark](after/warning.png) |
| Connect a Trezor | [Light and dark](before/connect.png) | [Light and dark](after/connect.png) |
| Firmware information | [Light and dark](before/firmware.png) | [Light and dark](after/firmware.png) |
| No device | [Light and dark](before/missing.png) | [Light and dark](after/missing.png) |
| Unsupported operation | [Light and dark](before/unsupported.png) | [Light and dark](after/unsupported.png) |
| Compare the first address | [Light and dark](before/confirm.png) | [Light and dark](after/confirm.png) |
| Send from a watch-only wallet | [Light and dark](before/send.png) | [Light and dark](after/send.png) |
| Check the PSBT before signing | [Light and dark](before/sign.png) | [Light and dark](after/sign.png) |
| Switch to Information during PSBT reanalysis | [Light and dark](before/switch.png) | [Light and dark](after/switch.png) |
| Blank PIN grid | — | [Light and dark](after/pin.png) |
| Arabic locale with keyboard focus on the first device position, at top left | — | [Light and dark](after/arabic.png) |
| Two PIN positions entered | — | [Light and dark](after/masked.png) |
| Incorrect PIN | — | [Light and dark](after/wrongPin.png) |
| PIN countdown exceeds the session limit | — | [Light and dark](after/pinTimeout.png) |
| Choose a standard or hidden wallet | — | [Light and dark](after/choose.png) |
| Confirm the hidden wallet | — | [Light and dark](after/hidden.png) |
| Passphrases differ | — | [Light and dark](after/mismatch.png) |
| Passphrase too long | — | [Light and dark](after/length.png) |
| Verify a receive address | — | [Light and dark](after/verify.png) |
| Cancel verification | [Light and dark](before/cancel.png) | [Light and dark](after/cancel.png) |
| Verify a payment request | — | [Light and dark](after/reopen.png) |
| Open a hidden wallet to sign a message | — | [Light and dark](after/message.png) |
| Wrong account for message signing | — | [Light and dark](after/account.png) |
| Unsupported model | — | [Light and dark](after/model.png) |
| Unsupported version | — | [Light and dark](after/version.png) |
| Incomplete backup | — | [Light and dark](after/backup.png) |
| Universal firmware required | — | [Light and dark](after/universal.png) |
| Device setup incomplete | — | [Light and dark](after/notReady.png) |
| Strict safety checks required | — | [Light and dark](after/safety.png) |
| Invalid entry | — | [Light and dark](after/invalidInput.png) |
| Device reply withheld after a mismatch | — | [Light and dark](after/passphraseMismatch.png) |
| Unexpected device response | [Light and dark](before/protocol.png) | [Light and dark](after/protocol.png) |
