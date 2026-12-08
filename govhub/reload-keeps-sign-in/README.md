# govhub #111: a reload stays signed in; closing the tab still signs out

Live **https://gov.dashhq.org** after #111 merged (`5b91595`) and the Pages CD deployed it (bundle `index-CZwO3_Fr.js`). Testnet profile, signed in by pasting the testnet QA identity `syncmove7q2x.dash`'s HIGH key into the sign-in sheet's password field. The key appears in no capture.

For each viewport (1440×900 desktop and 390×844 phone, 2x, light and dark), the header is captured three times:

1. `1-signed-in-*`: right after signing in. The avatar and `syncmove7q2x.dash` are shown.
2. `2-after-refresh-*`: after `page.reload()`, which Navigation Timing reports as `type: reload`. The header still shows the avatar and name.
3. `3-new-tab-*`: after closing that tab, the only one, and opening a new tab. The header shows **Sign in**, and the new tab has no kept copy in sessionStorage.

Captured 2026-12-08 with Playwright (Chromium), run locally so the key never left the machine.

| File | sha256 (first 16) |
|---|---|
| `gov-live/1-signed-in-desktop-dark.png` | 8bba2f2219cadc30 |
| `gov-live/1-signed-in-desktop-light.png` | b3bfcba80fae2c1c |
| `gov-live/1-signed-in-phone-dark.png` | ae8dbadb834a5e3b |
| `gov-live/1-signed-in-phone-light.png` | 83067aa7273b7c81 |
| `gov-live/2-after-refresh-desktop-dark.png` | 8bba2f2219cadc30 |
| `gov-live/2-after-refresh-desktop-light.png` | b3bfcba80fae2c1c |
| `gov-live/2-after-refresh-phone-dark.png` | ae8dbadb834a5e3b |
| `gov-live/2-after-refresh-phone-light.png` | 83067aa7273b7c81 |
| `gov-live/3-new-tab-desktop-dark.png` | d96ff68ba2d5b183 |
| `gov-live/3-new-tab-desktop-light.png` | 0c782285464d7f45 |
| `gov-live/3-new-tab-phone-dark.png` | 9e7c81e53af1ec34 |
| `gov-live/3-new-tab-phone-light.png` | e60f1a89f4d93bcf |
