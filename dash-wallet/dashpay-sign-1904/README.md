# dash-wallet: `dashpay://sign`, the story of dash-wallet#1904

The state of dashpay/dash-wallet#1893 with the criteria of dashpay/dash-wallet#1904. The screens of the PR before that are
in [`dashpay-sign`](../dashpay-sign).

| | |
| --- | --- |
| Commit | `d687f35a0d2adb6c6313945f20d20f316d4bbacd`, SDK `5.2.0-int09-20261222.203254-1` |
| Build | `_testNet3` debug, x86_64, API 36 emulator, 1080x2400 |
| Wallet | a shared testnet wallet made for tests, identity `dwmcompare37` (`CiSEwh7YJgLpZigfNoV2LGyrzk3s6m2W7Yb56fQP2ofh`) |
| Requests | real links, built with `@dashevo/evo-sdk` for that identity |

Every image but `12-*` and `13-*` is the real app on testnet, nothing in it is made up. `12-*` is the app's own card drawn by a test
with made-up balances, because a top-up that gets lost cannot be produced at will. `13-*` is the app's own card drawn by a test,
not captured on a device. The clock and the status bar are Android's demo mode.
`small` is a 720x1280 screen at 320 dpi with font scale 2.0, cropped to that screen. `-end` is the same sheet scrolled to its
end, where Approve becomes available.

| Images | State |
| --- | --- |
| `01-shortfall-*` | Proposed design: the identity's balance is too low. The sheet says how much is missing and offers the balances that can pay it |
| `02-critical-*` | Proposed design: adds a MASTER key (denied) |
| `03-high-*` | Proposed design: changes a data contract (denied) |
| `04-another-request` | A `connect` link arrived while this sheet was open |
| `05-topping-up`, `06-sending`, `07-done` | One approval with one PIN: top-up from Core, then the request |
| `08-home` | The rows of three such approvals |
| `09-another-identity`, `10-update-app` | Ross's dialogs. The second is now also reached by a link |
| `11-small-*` | The shortfall on the small screen with the largest text |
| `12-top-up-may-repeat-*` | An earlier top-up has no result yet: a warning, and no balance is preselected (added after `746f07513`) |
| `13-critical-key-without-contract-*` | A transfer or CRITICAL key that is not bound to a contract, whatever its budget or expiry: new text (added after `385dd05ac`) |

## Transactions on testnet

| Request | Top-up | Request |
| --- | --- | --- |
| 0.002 DASH, paid from Core (the images 05 to 07) | `a2e9406e55e0094286857538e669fd83c53568935e521e110cbf80aec13f1516` | `6394dbf1c9dc0c47e0a8e137a229d0e08b3095dde2df6a658fb4c39f11c5fd0b` |
| 0.021 DASH, paid from Shielded, on an earlier build of the same change | shielded activity `c715b3574ae3cd520f2aa2081dae1e867c661d62ef753fb1b2ce38d1186f3f60` | `491e2ac75b53eac56e5b23788b53f684d7cbe86a62ffbe3bb47083d33a424d29` |
| 0.021 DASH, paid from Core, on an earlier build of the same change | `4f2824a78c9303c1e5e1e89a6ed2a9f57e8cba13399b99a118368f931aff997f` | `f52b0727497634595d336b896b1fdf740f1c4762305af986d1d1db64401c67ff` |
