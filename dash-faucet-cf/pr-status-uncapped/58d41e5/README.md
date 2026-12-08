# dash-faucet-cf: status and copy for uncapped dash.org sign-ins

- Before: exact base `7f92597dc7cb3660c8fe7c7d66c4ef4304222207` (origin/master, PR #26 merge)
- After: PR head `58d41e5fd288501e266cac80b8a34f4a9dd7eb87`
- Fixture (synthetic, same for both): Playwright serves each revision's `public/` with a mocked `/api/status`
  (live-like testnet values: balance 6,793.67, signedInMax 100, uncappedMax 5000, masternode 1000–1010,
  uncappedDomain dash.org) and a mocked `/api/me` (signed out, or `dev@dash.org` with `uncapped: true, maxAmount: 5000`).
- Viewports: desktop 1280×900 @2x, phone 390×844 @3x; light and dark via prefers-color-scheme.

| File | Shows |
|---|---|
| `*/home-signed-out-*` | Amount hint and the API key card (card is hidden below 900px by existing CSS) |
| `*/home-dashorg-*` | Signed-in dash.org hint with 1005 entered |
| `*/keys-dashorg-*` | Keys page note for a dash.org sign-in |

**Superseded** by `../7855491/` (keys-page note gained the admin-limit clause).
