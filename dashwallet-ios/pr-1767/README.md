# dashwallet-ios#1767: `dashpay://sign`

| | |
| --- | --- |
| Before | `b68a85aef425304409256e0d6b7c118267f69240`, the base on `develop` |
| After | `e8f5eaf1de2571a53f47e24ed7b71fce6c2b2195`, the head these images were taken from |
| SDK, before | platform `e432ee2c334e96e866d47617c9db77b23d29753f` |
| SDK, after | platform `28c65d3915cf7377c6c81d1884d82567654d0ea5` |
| Build | scheme `dashpay`, Debug, iOS 27.0 simulator |
| Wallet | one throwaway testnet wallet with two identities made for this: `sign-demo-main-8b8e` and `sign-demo-second-8b8e` |

Every image here is the live app against testnet, with real links; no fixture was used.
`before/` and `after/` are an iPhone 17 (402 pt), and `after/transfer-*` was opened with the same link as `before/`.
`small/` is an iPhone SE (375 pt) with the system text size at "accessibility large". Text from the
app's component library has a fixed size there, as on every screen of the app; the decoded fields and ids scale.

**Still to come:** the screens after a request is sent (confirmed, already done, pending, not sent,
balance too low, out of date, refused by Platform) and the recording of a whole transfer. They will be taken
with the SDK commit that comes out of the review of dashpay/platform#7346.

| Images | State |
| --- | --- |
| `before/before-*` | The link before this change |
| `after/transfer-*`, `transfer-details-*` | The same link: a credit transfer, and the rest of its sheet |
| `after/document-*`, `document-read-*` | A document batch: Approve is offered once the decoded fields were read to the end |
| `after/update-*`, `update-details-*` | An identity update that adds a key, signed by the master key |
| `after/master-change-*` | An identity update that turns the master key off (shown, not approved) |
| `after/fee-*` | A fee raised by 50% |
| `after/other-identity-*` | Another identity of this wallet has to sign |
| `after/not-held-*` | An identity that is not in this wallet |
| `after/expired-*`, `expiry-too-far-ahead-*` | The expiry has passed; more than an hour ahead |
| `after/wrong-network-*` | A mainnet request in a testnet wallet |
| `after/malformed-*` | Base64 with padding, a leftover byte, a padded integer, a missing byte |
| `after/unsupported-*` | An unknown type; an unknown version |
| `after/already-signed-*` | A transition that carries a signature |
| `after/pin-*`, `pin-cancelled-*` | The PIN prompt; the sheet after it was cancelled |
| `after/another-request-*` | A second request while one is on screen |
| `after/declined-return-*` | After Deny: whether to return to the app |
