# dashwallet-ios#1767: `dashpay://sign`

| | |
| --- | --- |
| Before | `b68a85aef425304409256e0d6b7c118267f69240`, the base on `develop`, with platform `e432ee2c334e96e866d47617c9db77b23d29753f` |
| After | `48dad878f2d4195e0b6213747a2e31937b61c521`, with platform `94fd4f64f7f8a9dba7c8cf9542f34c265b62840d` |
| Later | Of the commits after `48dad878f2`, only two change a screen shown here: `06f230c8d6` (`after/app-update-*`) and `c68bb8178f` (see `after/malformed-*`) |
| Kept from before | `3951d9439fdca7e1876cb2bc6111677303ec6264` with platform `b41fc3896bf8df16978756f13c4421ef3952df34`, for the screens the later commits do not change: `result/sending-dark`, `closed-while-sending-*`, `reopened-while-sending-*`, `pending-*`, `rejected-*`, `document-confirmed-*`, and `small/` except `other-identity*` and `update*` |
| Build | scheme `dashpay`, Debug, iOS 27.0 simulator |
| Wallet | one throwaway testnet wallet with two identities made for this: `sign-demo-main-8b8e` (`8BLMZXJrKyfDE3M9ZbGYBwoVuFFygpYmrpTGmoHaZEmD`) and `sign-demo-second-8b8e` (`FgTwRfzVNMFVXUq8Pu4xcDLepqME7CrKY3mTuKzWEop5`) |

`before/`, `after/`, `result/` and `recording/` are an iPhone 17 (402 pt) and the live app against testnet with real
links. `before/link-*` and `after/transfer-*` were opened with a link to the same kind of transfer. The page the recording
starts from is a local one with one such link; `yap.pr` is only the return address.

**`fixture/` is not live.** Those three states cannot be forced on testnet, so a capture-only build of the same commit
stood in for the SDK's answer. That code is not in the PR. Post-quantum keys come with a later protocol version; on
testnet the wallet answers such a request with "unsupported".

`small/` is an iPhone SE (375 pt) with the system text size at "accessibility large". Text from the app's component
library has a fixed size, as on every screen of the app; the decoded fields and ids scale.

## Transactions on testnet

| Request | Transaction | Block |
| --- | --- | --- |
| The recorded transfer | `9782041ba7aa92ebc83374f47b50419016f1fdbb53ae606e7954931edefaf586` | 819896 |
| Identity update (`after/update-*`, `result/update-confirmed-*`) | `f6aa49deb2be1611bd018d2a44d556bc2a742730e2b841f342cd589a7223812b` | 819898 |
| Transfer, app killed while sending (`result/confirmed-after-kill-light`) | `3f5cca317ee53c273a66ff8a703d8283d1c2a2fe5c2d7bc6221c08e51841c730` | 819899 |
| Document batch, on the earlier commit (`result/document-confirmed-*`) | `1905e33685e5dd290eda0644ed47da28a1ec5cf412d9591c96a0af1724d44119` | 819801 |
| Transfer on `c68bb8178f` (no image) | `7d8221110c609525280351d869398b890393a1067f5293e512a389c2a37ea96e` | |

## Images

| Images | State |
| --- | --- |
| `recording/transfer.*` | A whole transfer: link, sheet, PIN, sent, confirmed, back to the app |
| `before/link-*` | The link before this change |
| `after/app-update-*` | A `dashpay://` link this version does not know (`dashpay://future?v=3`). Dark is on `06f230c8d6`; light is from a build just before that commit, with the same dialog view |
| `after/transfer-*`, `transfer-details-*` | The same link, and the rest of its sheet |
| `after/document-*`, `document-read-*` | A document batch: Approve is offered once the decoded fields were read to the end |
| `after/update-*`, `update-key-*`, `update-details-*` | An identity update that adds a key, signed by the master key: the top of the sheet, the key's type, public key and read-only flag, and the rest |
| `after/master-change-*` | An identity update that turns the master key off (shown, not approved) |
| `after/fee-*` | A fee raised by 50% |
| `after/other-identity-*`, `not-held-*` | Another identity of this wallet has to sign; one that is not in this wallet |
| `after/expired-*`, `expiry-too-far-ahead-*`, `wrong-network-*` | Expired; more than an hour ahead; a mainnet request in a testnet wallet |
| `after/malformed-*`, `already-signed-*`, `unsupported-*` | Bytes the wallet refuses. All but `unsupported-*` are on `c68bb8178f`, which changed their text |
| `after/key-already-held-light` | A request that adds a key the identity already holds: refused before the PIN, on `c68bb8178f` with platform `b6c35cbc73c9dc5ebb8813e9e14e7a5d8640da56` |
| `after/pin-*`, `pin-cancelled-*`, `another-request-*`, `declined-return-*` | The PIN; cancelled; a second request while one is on screen; after Deny |
| `result/confirmed-*`, `returned-to-app`, `already-done-*` | Confirmed; back in the browser; the same link again |
| `result/sending-*`, `closed-while-sending-*`, `reopened-while-sending-*`, `pending-*` | Waiting; the sheet closed meanwhile; the link opened again; no proved result after about 50 seconds |
| `result/stale-*`, `insufficient-*`, `rejected-*` | A used nonce; too few credits (the same link with another identity active asks to switch first, then shows the balance again); refused by Platform |
| `result/confirmed-after-kill-*` | The app was killed while sending; the same link sent the same bytes |
| `fixture/could-not-check-*`, `not-sent-*`, `long-key-*` | The wallet cannot learn what the key to turn off is; nothing reached Platform; a post-quantum key, shortened, with a button that copies all of it |

## The sign request story (dashwallet-ios#1812)

The folder [`story-1812`](story-1812/) holds the sheet as it is from commit `549691089` on, all in the live app on testnet. It replaces the approval sheets under `after/`, `small/` and `recording/`, which show the layout before it; the results and the app-update dialog did not change.

| File | What it shows |
| --- | --- |
| `transfer-light`, `transfer-dark` | An ordinary request |
| `transfer-sender-signer-light` | The same, further down: who asks, who signs, how long it stays valid |
| `critical-key-*`, `critical-master-key-*` | Critical: a key without limits, a master key (proposed design) |
| `high-username-*` | High: a username given away (proposed design) |
| `top-up-*`, `topping-up-light` | A balance too low: the balances that can pay the top-up, and the top-up running (proposed design) |
| `top-up-none-*` | No balance can pay it |
| `another-identity-*` | The identity is not in this wallet (Ross's design) |
| `switch-identity-dark` | Another identity of this wallet |
| `document-light`, `withdrawal-light` | Kinds whose decoded fields have to be read before Approve |
| `key-with-limits-light` | An added key with a budget and an expiry |
| `pasted-code-light` | A code pasted into the Send screen's address field |
| `cannot-read-light` | A malformed request |
| `home-rows-light`, `home-sent-light` | What the requests moved, on Home |
| `connections-dark` | The help line on Connections |

## After the second review (2026-12-30)

The folder [`review-2`](review-2/) holds the screens that changed with it, in the live app on testnet, on `b2e06f1057`. `critical-key-*` replaces the images of that name in `story-1812`.

| File | What it shows |
| --- | --- |
| `critical-key-*` | Critical: a key that works with every contract. This one has a spending limit and an expiry |
| `key-limits-light`, `key-limits-expiry-light` | New limits of a key, next to the ones it has; the second image is further down |
| `key-limits-fields-light` | The decoded fields of the same request, read to the end: Approve is offered |
| `key-limits-dark` | A request that leaves the expiry as it is |
| `contested-name-light` | Registering a username that others may vote on: what it can set aside at most, on `e7ebda3f89` |
| `home-withdrawal-light` | A withdrawal to the wallet's own address after its payout: one row, on `e7ebda3f89` |
| `another-request-dark` | A second request while one is on screen |
