# dashwallet-ios#1767: `dashpay://sign`

| | |
| --- | --- |
| Before | `b68a85aef425304409256e0d6b7c118267f69240`, the base on `develop`, with platform `e432ee2c334e96e866d47617c9db77b23d29753f` |
| After | `3951d9439fdca7e1876cb2bc6111677303ec6264`, the PR head, with platform `b41fc3896bf8df16978756f13c4421ef3952df34` |
| Build | scheme `dashpay`, Debug, iOS 27.0 simulator |
| Wallet | one throwaway testnet wallet with two identities made for this: `sign-demo-main-8b8e` (`8BLMZXJrKyfDE3M9ZbGYBwoVuFFygpYmrpTGmoHaZEmD`) and `sign-demo-second-8b8e` (`FgTwRfzVNMFVXUq8Pu4xcDLepqME7CrKY3mTuKzWEop5`) |

`before/`, `after/`, `result/` and `recording/` are an iPhone 17 (402 pt) and the live app against testnet with real
links. `before/link-*` and `after/transfer-*` were opened with the same link.

**`fixture/` is not live.** Those two answers cannot be forced on testnet, so a capture-only build of the same commit
stood in for the SDK's answer. That code is not in the PR.

`small/` is an iPhone SE (375 pt) with the system text size at "accessibility large". Text from the app's component
library has a fixed size, as on every screen of the app; the decoded fields and ids scale.

## Transactions on testnet

| Request | Transaction | Block |
| --- | --- | --- |
| The recorded transfer | `dad3a020369c8728d808b7be2bb7125a35b9c7fc4bfaacc818f6b85978504a04` | 819797 |
| Document batch (`result/document-confirmed-*`) | `1905e33685e5dd290eda0644ed47da28a1ec5cf412d9591c96a0af1724d44119` | 819801 |
| Identity update (`result/update-confirmed-*`) | `5078b36ce289e8d801b11435503a552cdd806322dda6c1ac9e15f9220d579f35` | 819802 |
| Transfer, app killed while sending (`result/confirmed-after-kill-light`) | `4465daf3f125258958355803b1de49ec52e546624c6c5a4683c1eb5290a83f52` | 819825 |

## Images

| Images | State |
| --- | --- |
| `recording/transfer.*` | A whole transfer: link, sheet, PIN, sent, confirmed, back to the app |
| `before/link-*` | The link before this change |
| `after/transfer-*`, `transfer-details-*` | The same link, and the rest of its sheet |
| `after/document-*`, `document-read-*` | A document batch: Approve is offered once the decoded fields were read to the end |
| `after/update-*`, `update-details-*` | An identity update that adds a key, signed by the master key |
| `after/master-change-*` | An identity update that turns the master key off (shown, not approved) |
| `after/fee-*` | A fee raised by 50% |
| `after/other-identity-*`, `not-held-*` | Another identity of this wallet has to sign; one that is not in this wallet |
| `after/expired-*`, `expiry-too-far-ahead-*`, `wrong-network-*` | Expired; more than an hour ahead; a mainnet request in a testnet wallet |
| `after/malformed-*`, `already-signed-*`, `unsupported-*` | Bytes the wallet refuses |
| `after/pin-*`, `pin-cancelled-*`, `another-request-*`, `declined-return-*` | The PIN; cancelled; a second request while one is on screen; after Deny |
| `result/confirmed-*`, `returned-to-app`, `already-done-*` | Confirmed; back in the browser; the same link again |
| `result/sending-*`, `closed-while-sending-*`, `reopened-while-sending-*`, `pending-*` | Waiting; the sheet closed meanwhile; the link opened again; no proved result after about 50 seconds |
| `result/stale-*`, `insufficient-*`, `rejected-*` | A used nonce; too few credits, and the link opened again; refused by Platform |
| `result/confirmed-after-kill-*` | The app was killed while sending; the same link sent the same bytes |
| `result/not-sent-reopened-*`, `not-sent-retried-*` | A request left "not sent" by the fixture, opened in the PR's build, then sent for real |
| `fixture/could-not-check-*`, `not-sent-*` | Platform cannot be read; nothing reached it |
