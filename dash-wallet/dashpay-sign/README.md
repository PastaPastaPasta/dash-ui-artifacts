# dash-wallet: `dashpay://sign`

| | |
| --- | --- |
| Before | `428314f95428189d6ee9879cf8b4d589e4cacefa`, the base on `feat/kotlin-sdk-phase-2`, with its SDK `5.2.0-int05-20261214.014846-1` |
| After | `24612784ab9688684f9d9e2ac9a77c3cd8d2318c`, the PR head, with SDK `5.2.0-int09-20261222.203254-1` |
| Build | `_testNet3` debug, x86_64, API 36 emulators |
| Wallets | two testnet wallets made for tests: `dwmcompare37` (`CiSEwh7YJgLpZigfNoV2LGyrzk3s6m2W7Yb56fQP2ofh`) and `dwsigntest4827` (`ESm7w951dxrzPPizqd3b97DNDf7CQ49sMCLT3PBMWey8`) |

`before/`, `after/` and `recording/` are a Pixel 6 (1080x2400) and the real app on testnet with real links. `small/` is a
720x1280 screen at 320 dpi; "largest text" is font scale 2.0.

**Files with `fixture` in the name are not fully live.** Those states cannot be forced on testnet, so a capture-only build of
the same commit made up the SDK's answer. The review and the signature in them are real. That code is not in the PR.

The clock and the status bar icons are Android's demo mode, so the offline captures show no network icon instead of the
airplane. `before/01-before-light` uses the second wallet and the same kind of transfer link, pasted in the wallet: before this
change Android does not offer the wallet for such a link at all. The recording was trimmed at both ends and scaled down.

## Transactions on testnet

All succeeded, and the balances of the sender and the recipient match to the credit.

| Capture | Transaction |
| --- | --- |
| `03-*-light`, `04-already-done-light` | `6C7D11B52F95F2AC0FDDAEDD22C674EC6FC58EE7A738732AA52B87B0C4E6D245` |
| `03-*-dark` | `84D5D3B0080CC7A390C0F1DA9704D6E6F7CFA96B7BE1B899BCD37E09FEB03304` |
| `recording/transfer.*` | `CB857BD2BCCE7B745422F07F7F40A7EFA133A631E138DC663B52305FE2C8FDC3` |
| `05-document-*` | `8A23F4724E179E7F01572A363F28F8F0751DD40510DB8E2E79B582ECE692191B` |
| `07-identity-update-*` | `03245F0E2B240B7D519E178DAAFEBEAABC1DF19CE406A6E178D6B8CE62D608E4` |
| `29-fixture-*` | `C0500CB9970A618636BA3902D20F340BF183FE0841ED5976966C9D44C5CC0238` |
| `30-fixture-*` | `97FCC2C7F9F0F5F6F59E28D98C9469BFB6211AD9E9B0856E1A36420E279E3F9F` |
| `36-fixture-*` | `F26BDA29CFCC4A12ADB6C3CFD07E7BA779F2728BD3B535B335637205A0F9DA92` |
| `37-fixture-*` | `ACF4308BA77035A85E23AC73CEA1BD683523ECF99BD7385E9A0D0B07C4ECDE63` |
| Offline, first run | `A1FCAE2B55AC328950FC715A65265D032331AC1C5F8DCBEA4F2A8F8E773CBBD4` |
| Offline, second run | `B6E1EA554B30BD1557877ED97B127249CD92ED8D4855A6F03EAAFF52C98AB392` |

## Images

`-end` is the same sheet scrolled to its end, where Approve becomes available.

| Images | State | `ac` in the return link |
| --- | --- | --- |
| `recording/transfer.*` | Link, sheet, PIN, waiting, done, back in the browser, the same link again | `ok` |
| `01-before` | The link before this change | |
| `02-request-transfer*` | A credit transfer | |
| `03-*` | PIN, waiting, confirmed, the address the browser opened | `ok` |
| `04-already-done` | The same link again: no PIN, nothing sent | `ok` |
| `05-document*` | A document batch (a DPNS preorder), approved | |
| `06-key-added*`, `07-identity-update*` | An identity update that adds a key; the second one approved | |
| `07-real-not-confirmed` | The emulator's Wi-Fi dropped during row 7. Opening the link again gave "Done" | |
| `08-adds-master*`, `09-disables-key*`, `10-disables-master*` | Adds a MASTER key; disables a key; disables the MASTER key (all denied) | |
| `11-unknown-disabled-key` | Names a key the identity does not have | `failed` |
| `12-key-limits*`, `13-new-contract*`, `14-contract-update*` | Requests the summary does not cover, shown as decoded fields (all denied) | |
| `15-fee-increase*` | A fee raised by 10% | |
| `16-declined-*` | After Deny | `declined` |
| `17-scanned*` | Pasted instead of opened as a link: no return link | |
| `18-expired`, `19-too-far-ahead` | Expired; valid for longer than an hour | `stale` |
| `20-wrong-network` | A mainnet request in a testnet wallet | `failed` |
| `21-malformed` | Truncated. A leftover byte, a signed one, padding and bad base64 look the same | `invalid` |
| `22-unsupported-*` | An unknown type; an unknown version | `unsupported` |
| `23-another-identity*` | An identity that is not in this wallet; `-pasted` has no website to name | `failed` |
| `24-fixture-other-identity` | Another identity of this wallet is active | `failed` |
| `25-fixture-no-key` | No key may sign it | `failed` |
| `26-fixture-could-not-check` | The review could not be made | `failed` |
| `27-fixture-did-not-sign` | The key did not sign | `failed` |
| `28-fixture-key-changed*` | The key changed after the review: it is shown again | |
| `29-fixture-*` | No result after 20 seconds; "Check again"; the link opened again; done | `pending`, then `ok` |
| `30-fixture-*`, `31-fixture-*` | No node took it; "Try again" sends it; or give up | `ok`; `failed` |
| `32-fixture-not-enough-credits` | Too few credits | `failed` |
| `33-fixture-out-of-date` | A used nonce | `stale` |
| `34-fixture-refused`, `35-fixture-refused-after-closing` | Refused by Platform; the refusal came after the sheet was closed | `failed` |
| `36-fixture-*` | The app was killed while sending; the same link looks up the result | `ok` |
| `38-*` | Offline while waiting, "Check again" while offline, online again. `38-sdk-log.txt` is what the SDK logged for the offline check | `pending`, then `ok` |
| `39-update-app-*` | A `dashpay://` verb this version does not know | |
| `small/*` | The same screens on the small screen | |

Some files have identical pixels because the screens are the same: 30 and 31 "Not sent", 29, 30, 36 and 38 "Done", both of 22,
05 and 07 "Done", 38 offline before and after "Check again", the top of 02 and 17, and 34 and 35.
